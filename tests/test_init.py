"""Lifecycle tests for the integration's __init__ module.

Covers:

* setup → unload happy path
* `async_remove_entry` only unregisters the Lovelace resource when the
  LAST config entry is removed (otherwise the card resource stays so
  the surviving entry's UI keeps working), and always deletes the
  removed entry's own Repairs issue
* `async_unload_entry` decrements the entry-count and stops the
  domain-wide alerts refresh on transition to zero
"""

from __future__ import annotations

import asyncio
import logging
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.helpers import issue_registry as ir
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.linz_linien_austria.api import EfaTimeoutError
from custom_components.linz_linien_austria.const import (
    CARD_VERSION,
    CONF_STOP_ID,
    CONF_STOP_NAME,
    DOMAIN,
    ENTRY_COUNT_KEY,
)
from custom_components.linz_linien_austria.parser import _parse_dm

from .conftest import BASE_ENTRY_DATA, EXAMPLE_DM_RESPONSE


def _make_entry(
    *, stop_id: str = "60501720", title: str = "Linz/Donau, Hauptbahnhof"
) -> MockConfigEntry:
    return MockConfigEntry(
        domain=DOMAIN,
        data={**BASE_ENTRY_DATA, CONF_STOP_ID: stop_id, CONF_STOP_NAME: title},
        options={},
        title=title,
        unique_id=f"stop_{stop_id}",
    )


async def test_setup_unload_round_trip(hass: HomeAssistant) -> None:
    """A normal entry sets up to LOADED and unloads cleanly."""
    entry = _make_entry()
    parsed = _parse_dm(EXAMPLE_DM_RESPONSE)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        return_value=parsed,
    ):
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        assert entry.state is ConfigEntryState.LOADED

        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()
        assert entry.state is ConfigEntryState.NOT_LOADED


async def test_remove_entry_unregisters_card_when_last(
    hass: HomeAssistant,
) -> None:
    """Removing the LAST entry triggers the card resource teardown."""
    entry = _make_entry()
    parsed = _parse_dm(EXAMPLE_DM_RESPONSE)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        return_value=parsed,
    ):
        entry.add_to_hass(hass)
        await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

    with patch(
        "custom_components.linz_linien_austria."
        "card_registration.JSModuleRegistration.async_unregister",
        new_callable=AsyncMock,
    ) as unregister:
        assert await hass.config_entries.async_remove(entry.entry_id)
        await hass.async_block_till_done()

    unregister.assert_awaited_once()


async def test_remove_entry_keeps_card_when_others_remain(
    hass: HomeAssistant,
) -> None:
    """Removing one of two entries must NOT touch the shared card resource."""
    entry_a = _make_entry(stop_id="60501720", title="Linz, Hauptbahnhof")
    entry_b = _make_entry(stop_id="60501070", title="Linz, Hauptplatz")

    parsed = _parse_dm(EXAMPLE_DM_RESPONSE)
    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        return_value=parsed,
    ):
        # add_to_hass kicks off async_setup_entry already; explicit
        # async_setup() second call would trip OperationNotAllowed.
        entry_a.add_to_hass(hass)
        await hass.config_entries.async_setup(entry_a.entry_id)
        entry_b.add_to_hass(hass)
        await hass.config_entries.async_setup(entry_b.entry_id)
        await hass.async_block_till_done()

    with patch(
        "custom_components.linz_linien_austria."
        "card_registration.JSModuleRegistration.async_unregister",
        new_callable=AsyncMock,
    ) as unregister:
        assert await hass.config_entries.async_remove(entry_a.entry_id)
        await hass.async_block_till_done()

    unregister.assert_not_awaited()


async def test_remove_entry_deletes_its_repair_issue(hass: HomeAssistant) -> None:
    """The removed entry's issue goes, even while other entries remain."""
    entry_a = _make_entry(stop_id="60501720", title="Linz, Hauptbahnhof")
    entry_b = _make_entry(stop_id="60501070", title="Linz, Hauptplatz")
    for entry in (entry_a, entry_b):
        entry.add_to_hass(hass)
        ir.async_create_issue(
            hass,
            DOMAIN,
            f"rate_limited_{entry.entry_id}",
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key="rate_limited",
            translation_placeholders={"entry_title": entry.title},
        )

    assert await hass.config_entries.async_remove(entry_a.entry_id)
    await hass.async_block_till_done()

    registry = ir.async_get(hass)
    assert registry.async_get_issue(DOMAIN, f"rate_limited_{entry_a.entry_id}") is None
    assert registry.async_get_issue(DOMAIN, f"rate_limited_{entry_b.entry_id}")


async def test_ws_card_version_returns_bundled_version(
    hass: HomeAssistant,
) -> None:
    """The WS handler must round-trip the integration's CARD_VERSION constant.

    Frontend uses the response to decide whether to flip the
    version-mismatch banner; if this command ever stops returning the
    canonical string, every running tab silently misbehaves on
    integration upgrade.

    Spinning up the real WS server inside the test fixture leaks the
    aiohttp listener thread past `verify_cleanup`. Drive the inner
    handler directly instead — same code path, no transport.
    """
    from unittest.mock import MagicMock

    from custom_components.linz_linien_austria import _websocket_card_version

    connection = MagicMock()

    # `websocket_command` wraps the function in a synchronous registrar
    # and `async_response` exposes the original coroutine on
    # `__wrapped__`. Drive the inner coroutine directly so we exercise
    # the same code path the live WS server would.
    handler = _websocket_card_version.__wrapped__  # type: ignore[attr-defined]
    await handler(hass, connection, {"id": 7, "type": "x/card_version"})

    connection.send_result.assert_called_once_with(7, {"version": CARD_VERSION})


async def test_failed_first_refresh_does_not_drift_entry_count(
    hass: HomeAssistant,
) -> None:
    """A first-refresh failure must not bump ENTRY_COUNT_KEY.

    Regression guard for the audit fix: previously the counter was
    bumped (and the alerts task started) BEFORE
    ``async_config_entry_first_refresh()``. A
    ``ConfigEntryNotReady`` raise from the first refresh skips
    ``async_unload_entry`` entirely, so on every flapping retry the
    counter would drift up and the alerts task would never stop on
    the last entry's failure cascade. Both stay quiet now.
    """
    entry = _make_entry()
    entry.add_to_hass(hass)

    # Drive setup through hass.config_entries — calling
    # `async_setup_entry` directly here would put the coordinator's
    # `async_config_entry_first_refresh` into a state HA 2026.x
    # rejects (it must run from SETUP_IN_PROGRESS, which only the
    # config-entries machinery transitions through).
    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        side_effect=EfaTimeoutError("boom"),
    ):
        await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

    assert entry.state is ConfigEntryState.SETUP_RETRY
    domain_data = hass.data.get(DOMAIN, {})
    # Counter must be 0 (or absent) — the bump is gated on a
    # successful first refresh now.
    assert (domain_data.get(ENTRY_COUNT_KEY) or 0) == 0


async def test_setup_uses_no_deprecated_ha_api(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
) -> None:
    """HA reports deprecated API use to the logger, not via warnings.

    `frame.report_usage` logs through `_LOGGER.warning`
    (homeassistant/helpers/frame.py:393) and never calls `warnings.warn`,
    so pytest.ini's `error::DeprecationWarning` cannot see it.

    Superseded as a *net* on 2026-08-29 by the `no_deprecated_ha_api`
    autouse fixture in conftest.py, which makes this assertion after every
    test and matches both of HA's message shapes — where this one sees only
    "Detected that custom integration ...", the lenient tier that misses any
    deprecated call made from a test file. Kept deliberately: it exercises a
    full entry setup, and a named test states the intent where an autouse
    fixture is easy to miss. The fixture is the real coverage; this is a
    readable anchor for it.
    """
    caplog.set_level(logging.WARNING)
    entry = _make_entry()
    parsed = _parse_dm(EXAMPLE_DM_RESPONSE)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        return_value=parsed,
    ):
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        await entry.runtime_data.async_refresh()
        await hass.async_block_till_done()

    assert "Detected that custom integration" not in caplog.text


async def test_setup_does_not_wait_on_the_alerts_fetch(hass: HomeAssistant) -> None:
    """A stalled ADDINFO fetch must not hold up the sensor platform.

    Alerts are decoration on top of departures, and the fetch takes its
    own slot in the 15 s domain-cooldown queue. Awaiting it in
    ``async_setup_entry`` put that slot between the first successful
    poll and ``async_forward_entry_setups``, so the entry that polled
    first was the last to publish entities — three stops took ~45 s to
    all appear after a restart. It runs as a background task now.

    Stalling the refresh forever is what makes this a real assertion:
    on the awaited version setup never returns and the entity never
    exists.
    """
    never = asyncio.Event()

    async def _stalled(_hass: HomeAssistant) -> None:
        await never.wait()

    entry = _make_entry()
    entry.add_to_hass(hass)

    with (
        patch(
            "custom_components.linz_linien_austria.coordinator.fetch_departures",
            new_callable=AsyncMock,
            return_value=_parse_dm(EXAMPLE_DM_RESPONSE),
        ),
        patch(
            "custom_components.linz_linien_austria.async_refresh_alerts",
            side_effect=_stalled,
        ),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        assert entry.state is ConfigEntryState.LOADED
        assert hass.states.get("sensor.linz_donau_hauptbahnhof_next_departure")

        # Unload cancels the still-pending background task. Without it
        # the never-set Event outlives the test.
        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()


# Bootstrap sets entries up while the state is still `not_running`;
# `starting` follows in `hass.async_start`. Both count as startup.
@pytest.mark.parametrize("core_state", [CoreState.not_running, CoreState.starting])
async def test_startup_does_not_wait_on_the_first_refresh(
    hass: HomeAssistant, core_state: CoreState
) -> None:
    """During HA startup the first poll must not hold up setup.

    Every poll takes a slot in the 15 s domain cooldown, so with four
    stops an awaited first refresh would return ~45 s into the boot, and
    HA's bootstrap waits on every entry's setup. While starting, setup
    publishes the entity at once and polls in the background.

    The stalled fetch is what makes this a real assertion: if setup
    awaited the first refresh it would never return and the entity would
    never exist.
    """
    never = asyncio.Event()

    async def _stalled(*_args: object, **_kwargs: object) -> None:
        await never.wait()

    hass.set_state(core_state)
    entry = _make_entry()
    entry.add_to_hass(hass)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        side_effect=_stalled,
    ):
        assert await asyncio.wait_for(
            hass.config_entries.async_setup(entry.entry_id), timeout=5
        )
        assert entry.state is ConfigEntryState.LOADED
        state = hass.states.get("sensor.linz_donau_hauptbahnhof_next_departure")
        assert state is not None
        assert state.state == "unknown"

        # Unload cancels the poll still waiting on the stalled fetch.
        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()
    hass.set_state(CoreState.running)


async def test_startup_deferred_refresh_fills_the_sensor(
    hass: HomeAssistant,
) -> None:
    """At startup the first poll still runs and fills the sensor."""
    hass.set_state(CoreState.starting)
    entry = _make_entry()
    entry.add_to_hass(hass)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        return_value=_parse_dm(EXAMPLE_DM_RESPONSE),
    ) as fetch:
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        assert fetch.await_count == 1
        state = hass.states.get("sensor.linz_donau_hauptbahnhof_next_departure")
        assert state is not None
        assert state.attributes["departures_count"] > 0

        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()
    hass.set_state(CoreState.running)


async def test_startup_failed_first_refresh_is_a_failed_tick(
    hass: HomeAssistant,
) -> None:
    """A deferred first poll that fails leaves the entry loaded.

    It cannot raise ConfigEntryNotReady, so it behaves like any other
    failed poll: entry LOADED, sensor unavailable. Because setup
    succeeded, async_unload_entry runs on unload and brings the entry
    counter back to 0.
    """
    hass.set_state(CoreState.starting)
    entry = _make_entry()
    entry.add_to_hass(hass)

    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        new_callable=AsyncMock,
        side_effect=EfaTimeoutError("boom"),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        assert entry.state is ConfigEntryState.LOADED
        state = hass.states.get("sensor.linz_donau_hauptbahnhof_next_departure")
        assert state is not None
        assert state.state == "unavailable"
        assert hass.data[DOMAIN][ENTRY_COUNT_KEY] == 1

        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()
    assert hass.data[DOMAIN][ENTRY_COUNT_KEY] == 0
    hass.set_state(CoreState.running)


async def test_startup_first_poll_goes_before_the_alerts_fetch(
    hass: HomeAssistant,
) -> None:
    """At boot the first entry's alerts fetch waits for its first poll.

    Both take a slot in the 15 s domain cooldown. Started during setup,
    the alerts fetch would take the first slot and delay every stop's
    first departures by 15 s.
    """
    calls: list[str] = []

    async def _departures(*_args: object, **_kwargs: object) -> object:
        calls.append("departures")
        return _parse_dm(EXAMPLE_DM_RESPONSE)

    async def _alerts(_hass: HomeAssistant) -> bool:
        calls.append("alerts")
        return True

    hass.set_state(CoreState.starting)
    entry = _make_entry()
    entry.add_to_hass(hass)

    with (
        patch(
            "custom_components.linz_linien_austria.coordinator.fetch_departures",
            side_effect=_departures,
        ),
        patch(
            "custom_components.linz_linien_austria.async_refresh_alerts",
            side_effect=_alerts,
        ),
    ):
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done(wait_background_tasks=True)
        assert calls == ["departures", "alerts"]

        assert await hass.config_entries.async_unload(entry.entry_id)
        await hass.async_block_till_done()
    hass.set_state(CoreState.running)
