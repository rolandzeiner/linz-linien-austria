"""Linz Linien Austria integration."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components.websocket_api import async_register_command
from homeassistant.components.websocket_api.connection import ActiveConnection
from homeassistant.components.websocket_api.decorators import (
    async_response,
    websocket_command,
)
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, Platform
from homeassistant.core import CoreState, Event, HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.storage import Store
from homeassistant.util.hass_dict import HassKey

from .alerts import (
    async_refresh_alerts,
    async_start_alerts_refresh,
    async_stop_alerts_refresh,
)
from .card_registration import JSModuleRegistration
from .const import (
    CARD_VERSION,
    CONF_LINES,
    CONF_LINES_LEGACY,
    DOMAIN,
    ENTRY_COUNT_KEY,
    LINES_AT_STOP_STORAGE_KEY_PREFIX,
    LINES_AT_STOP_STORAGE_VERSION,
)
from .coordinator import LinzLinienAustriaConfigEntry, LinzLinienAustriaCoordinator
from .migration import _remap_line_keys, _try_fetch_roster
from .outage import async_clear_outage

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Set once the last entry has taken the card's dashboard resource with it.
_CARD_WITHDRAWN: HassKey[bool] = HassKey(f"{DOMAIN}_card_withdrawn")

PLATFORMS: list[Platform] = [Platform.SENSOR]


@websocket_command({vol.Required("type"): "linz_linien_austria/card_version"})
@async_response
async def _websocket_card_version(
    hass: HomeAssistant,
    connection: ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the bundled card version so the frontend can detect mismatches.

    The frontend bundle hard-codes ``CARD_VERSION`` at build time. When HA
    updates the integration but the user is still running a tab that
    cached the old bundle, this probe lets the card surface a reload
    banner instead of silently misbehaving.
    """
    connection.send_result(msg["id"], {"version": CARD_VERSION})


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up the Linz Linien Austria component (domain-level init).

    Card registration runs once per HA process — not per config entry. The
    bundle is served at once; while HA is still starting up, the resource
    waits for ``EVENT_HOMEASSISTANT_STARTED``, so the work on the resource
    list doesn't hold up the start. Lovelace is set
    up before this runs (``after_dependencies`` in manifest.json), and
    ``JSModuleRegistration`` takes its handle right here.
    """
    hass.data.setdefault(DOMAIN, {})

    # WS commands registered here survive integration removal — HA's
    # websocket_api has no public deregister hook. Same caveat as the
    # static path registration in card_registration.py: pragmatic given
    # the API surface, harmless in practice (a stray handler that no
    # caller invokes once the bundle is gone). Behaviour on duplicate
    # registration is HA core internal; we never reach that branch
    # since `async_setup` only runs once per HA startup.
    async_register_command(hass, _websocket_card_version)

    registration = JSModuleRegistration(hass)
    # Right away: HA's web server answers before the started event, and the
    # resource of the last run already sends every dashboard to the bundle.
    await registration.async_register_path()

    async def _register_card(_event: Event | None = None) -> None:
        await registration.async_register()

    if hass.state == CoreState.running:
        await _register_card()
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _register_card)

    return True


async def async_migrate_entry(
    hass: HomeAssistant, entry: LinzLinienAustriaConfigEntry
) -> bool:
    """Migrate a config entry to the current schema version.

    v1 → v2: rewrite ``CONF_LINES`` filter keys from
    ``"<line>:<destination text>"`` to ``"<line>:<H|R>"``, and delete the
    orphaned ``lines_at_stop`` Store file (superseded by the upstream
    ``servingLines`` roster).

    The remap needs the stop's line roster, which costs one DM request.
    That request must never be allowed to fail the migration: up to HA
    2026.9 any exception here, ``ConfigEntryNotReady`` included, puts the
    entry in ``MIGRATION_ERROR``, where nothing retries it before the next
    restart.

    So the fetch is best-effort. When it succeeds (the overwhelmingly
    common case) the filter is fully remapped before setup continues.
    When it fails, the legacy keys are parked in ``CONF_LINES_LEGACY``
    and the coordinator finishes the job on its first successful poll,
    where a failure is an ordinary retry. Either way the entry reaches
    v2 and stays loadable.
    """
    if entry.version > 2:
        # Downgrade from a future version — nothing sensible to do.
        return False
    if entry.version == 2:
        return True

    new_data = {**entry.data}
    new_options = {**entry.options}
    legacy_lines = [str(x) for x in (entry.data.get(CONF_LINES) or []) if x]
    legacy_option_lines = [str(x) for x in (entry.options.get(CONF_LINES) or []) if x]

    if legacy_lines or legacy_option_lines:
        roster = await _try_fetch_roster(hass, entry)
        if roster is not None:
            if legacy_lines:
                new_data[CONF_LINES] = _remap_line_keys(
                    legacy_lines, roster, entry.title
                )
            if legacy_option_lines:
                new_options[CONF_LINES] = _remap_line_keys(
                    legacy_option_lines, roster, entry.title
                )
        else:
            # Park the originals for the coordinator to heal. Clearing
            # the live keys is deliberate: a v1 key matches nothing under
            # v2, so leaving them in place would filter every departure
            # away until the first poll. An unfiltered stop for one tick
            # is the better failure.
            _LOGGER.info(
                "Line roster unavailable while migrating %s; the line filter "
                "will be remapped on the next successful update",
                entry.title,
            )
            if legacy_lines:
                new_data[CONF_LINES] = []
                new_data[CONF_LINES_LEGACY] = legacy_lines
            if legacy_option_lines:
                new_options[CONF_LINES] = []
                new_options[CONF_LINES_LEGACY] = legacy_option_lines

    # The Store file is per-entry and nothing reads it any more.
    legacy_store: Store[dict[str, Any]] = Store(
        hass,
        LINES_AT_STOP_STORAGE_VERSION,
        f"{LINES_AT_STOP_STORAGE_KEY_PREFIX}.{entry.entry_id}",
    )
    await legacy_store.async_remove()

    hass.config_entries.async_update_entry(
        entry, data=new_data, options=new_options, version=2, minor_version=1
    )
    return True


async def async_setup_entry(
    hass: HomeAssistant, entry: LinzLinienAustriaConfigEntry
) -> bool:
    """Set up Linz Linien Austria from a config entry."""
    if hass.data.pop(_CARD_WITHDRAWN, False):
        # async_setup, which registers the card, runs once per HA start.
        await JSModuleRegistration(hass).async_register()

    domain_data = hass.data.setdefault(DOMAIN, {})

    coordinator = LinzLinienAustriaCoordinator(hass, entry)

    # While Home Assistant is still starting, the first poll is NOT awaited.
    # Every poll takes a slot in the 15 s domain cooldown, so with N stops
    # the last entry's first refresh only returns after (N - 1) × 15 s, and
    # HA's bootstrap waits for every entry: awaiting it would hold the whole
    # startup for ~45 s with four stops. Deferred, the entities appear at
    # once (with no departures yet) and fill in as the queue drains; the
    # same requests go out, just off the boot path.
    #
    # Outside startup (adding a stop, an options-save reload, a retry) setup
    # awaits the first refresh: there is no queue to speak of, and its
    # ConfigEntryNotReady is the user's feedback that the stop is
    # unreachable right now.
    defer_first_refresh = hass.state is not CoreState.running

    if not defer_first_refresh:
        # Raises ConfigEntryNotReady on fetch failure. This is the only call
        # that runs the coordinator's `_async_setup` hook (none today): the
        # deferred path's `async_refresh` skips it, so a hook added later
        # must be called there too.
        #
        # On this path the entry count and the alerts task below start ONLY
        # after the first refresh succeeds. If it raises ConfigEntryNotReady,
        # HA never calls async_unload_entry, so anything done before it would
        # never be undone: the counter would drift up on every retry and the
        # alerts task would never stop on the last entry's failure cascade.
        await coordinator.async_config_entry_first_refresh()

    # Domain-wide alerts refresh — start lazily when the first entry
    # comes up. The initial fetch is deliberately NOT awaited. Alerts
    # are best-effort decoration on top of departures (see
    # alerts.py::async_fetch_alerts), and awaiting them here would put a
    # second domain-cooldown slot on the critical path between the
    # first successful poll and the sensor platform, so the entry that
    # fetched first would be the last to publish entities.
    #
    # Not awaiting is also what makes the "first entry" guard hold: the
    # check and the increment run in one uninterrupted block. With an
    # await in between, a second entry could reach the check while the
    # first was still suspended and had not yet incremented, so on a cold
    # start *every* entry would fire its own ADDINFO fetch, each queued
    # behind the whole cooldown backlog: six slots for three entries.
    #
    # Background task rather than `async_create_task`: the fetch can sit
    # in the cooldown queue for a while, and unload should cancel it
    # rather than block on it. Losing it costs nothing — the 5-minute
    # tick refills the cache, and `get_alerts_for_lines` reads an
    # unpopulated cache as "no alerts". The trade: coordinators copy the
    # cache only when they poll, and this fetch starts after the first
    # entry's first poll, so with a cold cache a stop's first poll carries
    # an empty `alerts` list and alerts appear with its next poll.
    #
    # While HA is starting the fetch waits for this entry's deferred first
    # poll instead (`_async_deferred_first_refresh`). Started here, it would
    # take the first cooldown slot and delay every stop's first departures
    # by 15 s. On that path nothing above can raise ConfigEntryNotReady, so
    # setup returns True and async_unload_entry later brings the counter
    # back down.
    first_entry = not domain_data.get(ENTRY_COUNT_KEY)
    if first_entry:
        if not defer_first_refresh:
            entry.async_create_background_task(
                hass, async_refresh_alerts(hass), f"{DOMAIN}_initial_alerts"
            )
        async_start_alerts_refresh(hass)
    domain_data[ENTRY_COUNT_KEY] = (domain_data.get(ENTRY_COUNT_KEY) or 0) + 1

    entry.runtime_data = coordinator

    # Register a device explicitly so the Devices panel shows the entry
    # even before any entity reports state.
    dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        name=entry.title,
        manufacturer="LINZ AG LINIEN",
        model="EFA Echtzeit",
        configuration_url=(
            "https://www.linzag.at/portal/de/privatkunden/unterwegs/linzmobil/"
        ),
    )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))

    if defer_first_refresh:
        # After the platforms, so the result lands in a sensor that is
        # already subscribed; interval polling starts when the sensor
        # subscribes, as on the awaited path. A failure is an ordinary
        # failed tick (unavailable sensor, backoff), not a setup retry.
        # A background task because bootstrap and `hass.async_start` wait
        # on plain tasks but not on background ones (a plain task would put
        # the cooldown queue back on the boot path), and because unload
        # cancels a poll still waiting in the queue instead of blocking on it.
        entry.async_create_background_task(
            hass,
            _async_deferred_first_refresh(hass, coordinator, with_alerts=first_entry),
            f"{DOMAIN}_first_refresh_{entry.entry_id}",
        )
    return True


async def _async_deferred_first_refresh(
    hass: HomeAssistant,
    coordinator: LinzLinienAustriaCoordinator,
    *,
    with_alerts: bool,
) -> None:
    """Run a boot-time first poll, then the first entry's alerts fetch.

    Alerts are decoration and must never hold up departures. By the time
    this poll returns, the other stops' first polls are usually already
    waiting on the first-come-first-served cooldown lock, so the alerts
    fetch queues behind them too, as on the awaited path.
    `async_refresh` handles its own failures, so the alerts fetch runs
    either way; an unload cancels both.
    """
    await coordinator.async_refresh()
    if with_alerts:
        await async_refresh_alerts(hass)


async def _async_reload_entry(
    hass: HomeAssistant, entry: LinzLinienAustriaConfigEntry
) -> None:
    """Reload the config entry when its data or options are updated.

    Two saves never get here, and the config flow reloads for them itself
    (``_save_and_reload``): an entry whose setup failed has no listener, and
    a write that changes nothing calls none.
    """
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(
    hass: HomeAssistant, entry: LinzLinienAustriaConfigEntry
) -> bool:
    """Unload a config entry."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        domain_data = hass.data.setdefault(DOMAIN, {})
        remaining = max(0, (domain_data.get(ENTRY_COUNT_KEY) or 1) - 1)
        domain_data[ENTRY_COUNT_KEY] = remaining
        if remaining == 0:
            async_stop_alerts_refresh(hass)
    return unloaded


async def async_remove_entry(
    hass: HomeAssistant, entry: LinzLinienAustriaConfigEntry
) -> None:
    """Drop the Lovelace resource once the last entry of this domain is gone.

    The card resource is registered once globally per integration, so reloading or
    removing a single entry must not remove it; only when no other entries of this
    domain remain do we unregister.

    No per-entry persisted state is left to clean up: the ``lines_at_stop`` Store
    this used to remove is gone as of entry schema v2 (``async_migrate_entry``
    deletes any file left behind by v1).

    The entry's own Repairs issue goes every time, before that guard: nothing
    else clears it once the coordinator is gone, and it would keep warning
    about a stop nobody tracks any more.
    """
    ir.async_delete_issue(hass, DOMAIN, f"rate_limited_{entry.entry_id}")
    remaining = [
        e
        for e in hass.config_entries.async_entries(DOMAIN)
        if e.entry_id != entry.entry_id
    ]
    if remaining:
        return
    # Nothing is left to report an outage for.
    async_clear_outage(hass)
    registration = JSModuleRegistration(hass)
    await registration.async_unregister()
    hass.data[_CARD_WITHDRAWN] = True
