"""Tests for the Lovelace JS module registrar (`JSModuleRegistration`).

Covers what the integration lifecycle does not exercise on its own:
yaml-mode skip, version mismatch update, already-registered RuntimeError,
the stored resource list being read before anything is registered, and the
unregister paths.
"""

from __future__ import annotations

import asyncio
import importlib.util
import sys
from http import HTTPStatus
from types import ModuleType, SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.linz_linien_austria import card_registration
from custom_components.linz_linien_austria.card_registration import (
    JSMODULES,
    URL_BASE,
    JSModuleRegistration,
)
from custom_components.linz_linien_austria.const import CARD_VERSION, DOMAIN
from custom_components.linz_linien_austria.parser import _parse_dm

from .conftest import BASE_ENTRY_DATA, EXAMPLE_DM_RESPONSE


def _make_lovelace(
    *,
    resource_mode: str = "storage",
    items: list[dict[str, Any]] | None = None,
) -> SimpleNamespace:
    """Build a fake Lovelace data object with async resource methods."""
    resources = SimpleNamespace(
        async_get_info=AsyncMock(),
        async_items=MagicMock(return_value=items or []),
        async_create_item=AsyncMock(),
        async_update_item=AsyncMock(),
        async_delete_item=AsyncMock(),
    )
    return SimpleNamespace(resource_mode=resource_mode, resources=resources)


def _install_lovelace(hass: HomeAssistant, lovelace: Any) -> None:
    hass.data["lovelace"] = lovelace


# ---------------------------------------------------------------------------
# init
# ---------------------------------------------------------------------------


async def test_init_pulls_lovelace_from_hass_data(hass: HomeAssistant) -> None:
    """Constructor reads `hass.data['lovelace']`."""
    lovelace = _make_lovelace()
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)
    assert reg.lovelace is lovelace


async def test_init_handles_missing_lovelace(hass: HomeAssistant) -> None:
    """No `lovelace` key in `hass.data` is permitted (lovelace not yet loaded)."""
    hass.data.pop("lovelace", None)
    reg = JSModuleRegistration(hass)
    assert reg.lovelace is None


# ---------------------------------------------------------------------------
# async_register — early-exit when http is unavailable
# ---------------------------------------------------------------------------


async def test_register_path_skips_when_http_missing(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
) -> None:
    """In test envs `http` may not be loaded — must not crash."""
    _install_lovelace(hass, _make_lovelace())
    reg = JSModuleRegistration(hass)
    # Force the http guard to trigger.
    object.__setattr__(hass, "http", None)
    await reg.async_register_path()  # must not raise


async def test_async_register_full_flow_in_storage_mode(
    hass: HomeAssistant,
) -> None:
    """End-to-end happy path: storage mode → static path + module registered."""
    lovelace = _make_lovelace(resource_mode="storage", items=[])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    fake_http = SimpleNamespace(async_register_static_paths=AsyncMock())
    object.__setattr__(hass, "http", fake_http)

    await reg.async_register_path()
    await reg.async_register()

    fake_http.async_register_static_paths.assert_awaited_once()
    lovelace.resources.async_create_item.assert_awaited_once()


async def test_async_register_yaml_mode_skips_resources(
    hass: HomeAssistant,
) -> None:
    """YAML mode → static path is registered but resources are not touched."""
    lovelace = _make_lovelace(resource_mode="yaml", items=[])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    fake_http = SimpleNamespace(async_register_static_paths=AsyncMock())
    object.__setattr__(hass, "http", fake_http)

    await reg.async_register_path()
    await reg.async_register()

    fake_http.async_register_static_paths.assert_awaited_once()
    lovelace.resources.async_create_item.assert_not_awaited()


async def test_is_storage_mode_falls_back_to_legacy_mode_attr(
    hass: HomeAssistant,
) -> None:
    """HA ≤ 2026.1 only ships ``mode`` (not ``resource_mode``).

    Constructing a fake LovelaceData without ``resource_mode`` proves
    the helper reads ``mode`` when present. SimpleNamespace excludes any
    attr it isn't given, so the production `getattr(..., None)` chain
    falls through to ``mode``.
    """
    legacy = SimpleNamespace(
        mode="storage",
        resources=SimpleNamespace(
            async_items=MagicMock(return_value=[]),
            async_create_item=AsyncMock(),
            async_update_item=AsyncMock(),
            async_delete_item=AsyncMock(),
        ),
    )
    _install_lovelace(hass, legacy)
    reg = JSModuleRegistration(hass)
    assert reg._is_storage_mode() is True


async def test_is_storage_mode_returns_false_when_neither_attr_present(
    hass: HomeAssistant,
) -> None:
    """If a future HA version renames the field again, fail closed.

    Returning False keeps the registrar from attempting storage-only
    mutations on a collection that may not support them.
    """
    weird = SimpleNamespace(
        resources=SimpleNamespace(
            async_items=MagicMock(return_value=[]),
            async_create_item=AsyncMock(),
            async_update_item=AsyncMock(),
            async_delete_item=AsyncMock(),
        )
    )
    _install_lovelace(hass, weird)
    reg = JSModuleRegistration(hass)
    assert reg._is_storage_mode() is False


# ---------------------------------------------------------------------------
# async_register_path
# ---------------------------------------------------------------------------


async def test_register_path_registers_static_path(hass: HomeAssistant) -> None:
    """Happy path: the `www/` directory is registered under URL_BASE."""
    _install_lovelace(hass, _make_lovelace())
    reg = JSModuleRegistration(hass)

    fake_http = SimpleNamespace(async_register_static_paths=AsyncMock())
    object.__setattr__(hass, "http", fake_http)

    await reg.async_register_path()

    fake_http.async_register_static_paths.assert_awaited_once()
    config = fake_http.async_register_static_paths.call_args.args[0][0]
    assert config.url_path == URL_BASE
    assert config.path.endswith("/www")


async def test_register_path_swallows_runtime_error(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
) -> None:
    """Re-registering the same path raises RuntimeError; must be swallowed."""
    _install_lovelace(hass, _make_lovelace())
    reg = JSModuleRegistration(hass)

    fake_http = SimpleNamespace(
        async_register_static_paths=AsyncMock(side_effect=RuntimeError("dup"))
    )
    object.__setattr__(hass, "http", fake_http)

    await reg.async_register_path()  # must not raise


# ---------------------------------------------------------------------------
# _async_load_resources
#
# HA reads the stored resource list when a client first asks for it, so at
# the end of a start it usually isn't loaded. These two tests run against
# HA's own collection, with the read made slow enough to overlap.
# ---------------------------------------------------------------------------

CARD_URL = f"{URL_BASE}/{JSMODULES[0]['filename']}"


def _stored_lovelace(
    hass: HomeAssistant, hass_storage: dict[str, Any], *urls: str
) -> ResourceStorageCollection:
    """Install HA's own resource collection over a stored, still unread list."""
    hass_storage["lovelace_resources"] = {
        "version": 1,
        "minor_version": 1,
        "key": "lovelace_resources",
        "data": {
            "items": [
                {"id": f"id{index}", "url": url, "type": "module"}
                for index, url in enumerate(urls)
            ]
        },
    }
    resources = ResourceStorageCollection(hass, MagicMock())
    read = resources.store._async_load

    async def _slow_read() -> Any:
        await asyncio.sleep(0.01)
        return await read()

    resources.store._async_load = _slow_read  # type: ignore[method-assign]
    _install_lovelace(
        hass, SimpleNamespace(resource_mode="storage", resources=resources)
    )
    fake_http = SimpleNamespace(async_register_static_paths=AsyncMock())
    object.__setattr__(hass, "http", fake_http)
    return resources


def _sibling_registration(monkeypatch: pytest.MonkeyPatch, url_base: str) -> ModuleType:
    """Load card_registration.py a second time, as another integration would."""
    name = f"{card_registration.__name__}_sibling"
    spec = importlib.util.spec_from_file_location(name, card_registration.__file__)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    monkeypatch.setitem(sys.modules, name, module)
    spec.loader.exec_module(module)
    monkeypatch.setattr(module, "URL_BASE", url_base)
    return module


async def test_register_loads_the_stored_list(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first page opened after an update already gets the new URL."""
    resources = _stored_lovelace(
        hass, hass_storage, f"{CARD_URL}?v=0.0.0", "/other/card.js?v=1"
    )

    await JSModuleRegistration(hass).async_register()

    assert [item["url"] for item in resources.async_items()] == [
        f"{CARD_URL}?v={CARD_VERSION}",
        "/other/card.js?v=1",
    ]


async def test_register_keeps_a_sibling_update(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Two integrations registering at the same moment both keep their URL."""
    sibling = _sibling_registration(monkeypatch, "/sibling")
    sibling_url = f"/sibling/{JSMODULES[0]['filename']}"
    resources = _stored_lovelace(
        hass, hass_storage, f"{CARD_URL}?v=0.0.0", f"{sibling_url}?v=0.0.0"
    )

    await asyncio.gather(
        JSModuleRegistration(hass).async_register(),
        sibling.JSModuleRegistration(hass).async_register(),
    )

    assert [item["url"] for item in resources.async_items()] == [
        f"{CARD_URL}?v={CARD_VERSION}",
        f"{sibling_url}?v={CARD_VERSION}",
    ]


# ---------------------------------------------------------------------------
# _async_register_modules — three branches
# ---------------------------------------------------------------------------


async def test_register_modules_creates_new(hass: HomeAssistant) -> None:
    """No existing resources → create a fresh one with the current version."""
    lovelace = _make_lovelace(items=[])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg._async_register_modules()

    lovelace.resources.async_create_item.assert_awaited_once()
    payload = lovelace.resources.async_create_item.call_args.args[0]
    assert payload["res_type"] == "module"
    expected_url = f"{URL_BASE}/{JSMODULES[0]['filename']}?v={CARD_VERSION}"
    assert payload["url"] == expected_url
    lovelace.resources.async_update_item.assert_not_awaited()


async def test_register_modules_updates_when_version_changed(
    hass: HomeAssistant,
) -> None:
    """Existing resource at the same path with an older version → update."""
    stale_url = f"{URL_BASE}/{JSMODULES[0]['filename']}?v=0.0.1-old"
    lovelace = _make_lovelace(items=[{"id": "res-1", "url": stale_url}])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg._async_register_modules()

    lovelace.resources.async_update_item.assert_awaited_once()
    item_id, payload = lovelace.resources.async_update_item.call_args.args
    assert item_id == "res-1"
    assert payload["url"].endswith(f"?v={CARD_VERSION}")
    lovelace.resources.async_create_item.assert_not_awaited()


async def test_register_modules_noop_when_version_matches(
    hass: HomeAssistant,
) -> None:
    """Existing resource at the same path with the same version → no calls."""
    current_url = f"{URL_BASE}/{JSMODULES[0]['filename']}?v={CARD_VERSION}"
    lovelace = _make_lovelace(items=[{"id": "res-1", "url": current_url}])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg._async_register_modules()

    lovelace.resources.async_create_item.assert_not_awaited()
    lovelace.resources.async_update_item.assert_not_awaited()


async def test_register_modules_ignores_resources_outside_url_base(
    hass: HomeAssistant,
) -> None:
    """Resources owned by other integrations must be left alone."""
    other_url = "/other_integration/some-card.js?v=9.9"
    lovelace = _make_lovelace(items=[{"id": "other-1", "url": other_url}])
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg._async_register_modules()

    lovelace.resources.async_create_item.assert_awaited_once()  # ours, fresh
    lovelace.resources.async_update_item.assert_not_awaited()


# ---------------------------------------------------------------------------
# URL helpers
# ---------------------------------------------------------------------------


def test_get_path_strips_query() -> None:
    reg = JSModuleRegistration(hass=MagicMock(data={}))
    assert reg._get_path("/foo/bar.js?v=1.2.3") == "/foo/bar.js"
    assert reg._get_path("/foo/bar.js") == "/foo/bar.js"


def test_get_version_parses_v_param() -> None:
    reg = JSModuleRegistration(hass=MagicMock(data={}))
    assert reg._get_version("/foo/bar.js?v=1.2.3") == "1.2.3"
    assert reg._get_version("/foo/bar.js") == "0"
    # Query string present but not v= → fall back to 0.
    assert reg._get_version("/foo/bar.js?other=x") == "0"


# ---------------------------------------------------------------------------
# async_unregister
# ---------------------------------------------------------------------------


async def test_unregister_skips_when_no_lovelace(hass: HomeAssistant) -> None:
    """Lovelace not loaded → unregister is a no-op."""
    hass.data.pop("lovelace", None)
    reg = JSModuleRegistration(hass)
    await reg.async_unregister()  # must not raise


async def test_unregister_skips_yaml_mode(hass: HomeAssistant) -> None:
    """YAML mode owns its resources via files; we must not touch them."""
    lovelace = _make_lovelace(
        resource_mode="yaml",
        items=[{"id": "x", "url": URL_BASE + "/foo.js"}],
    )
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg.async_unregister()
    lovelace.resources.async_delete_item.assert_not_awaited()


async def test_unregister_storage_mode_deletes_owned_resources(
    hass: HomeAssistant,
) -> None:
    """Storage mode → delete every resource whose URL starts with our card URL."""
    card_url = f"{URL_BASE}/{JSMODULES[0]['filename']}"
    lovelace = _make_lovelace(
        items=[
            {"id": "ours-1", "url": f"{card_url}?v=1.0"},
            {"id": "ours-2", "url": f"{card_url}?v=2.0"},  # stale duplicate
            {"id": "other", "url": "/other/foo.js"},
        ]
    )
    _install_lovelace(hass, lovelace)
    reg = JSModuleRegistration(hass)

    await reg.async_unregister()

    deleted_ids = sorted(
        c.args[0] for c in lovelace.resources.async_delete_item.call_args_list
    )
    assert deleted_ids == ["ours-1", "ours-2"]


async def test_the_bundle_is_served_while_ha_is_starting(
    hass: HomeAssistant, hass_client_no_auth: ClientSessionGenerator
) -> None:
    """HA's web server answers before the started event, so the path must too.

    The resource of the last run already sends every dashboard to the bundle,
    and a page asks for it once: a 404 leaves the card out until a reload.
    """
    hass.set_state(CoreState.starting)
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_client_no_auth()

    response = await client.get(f"{URL_BASE}/{JSMODULES[0]['filename']}")

    assert response.status == HTTPStatus.OK


async def test_an_entry_added_after_the_last_one_brings_the_card_back(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Without a restart: `async_setup` doesn't run a second time."""

    async def _add() -> MockConfigEntry:
        entry = MockConfigEntry(domain=DOMAIN, data=dict(BASE_ENTRY_DATA))
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        return entry

    assert await async_setup_component(hass, "http", {})
    resources = _stored_lovelace(hass, hass_storage)
    with patch(
        "custom_components.linz_linien_austria.coordinator.fetch_departures",
        AsyncMock(return_value=_parse_dm(EXAMPLE_DM_RESPONSE)),
    ):
        first = await _add()
        registered = [item["url"] for item in resources.async_items()]
        assert registered

        await hass.config_entries.async_remove(first.entry_id)
        await hass.async_block_till_done()
        assert resources.async_items() == []

        await _add()
    assert [item["url"] for item in resources.async_items()] == registered
