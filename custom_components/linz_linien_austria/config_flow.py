"""Config flow for Linz Linien Austria.

Three-step flow:
    1. ``user`` — type a search query.
    2. ``pick`` — choose one of the matching stops.
    3. ``settings`` — set scan interval, limit and onward stops.

The flow performs a real STOPFINDER + DM probe before saving so the
``test-before-configure`` Quality-Scale rule is satisfied.
"""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_SCAN_INTERVAL
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)

from .api import (
    EfaApiError,
    fetch_departures,
    search_stops,
)
from .const import (
    CONF_LIMIT,
    CONF_LINES,
    CONF_SEARCH_QUERY,
    CONF_SHOW_STOP_SEQUENCE,
    CONF_STOP_ID,
    CONF_STOP_NAME,
    DEFAULT_LIMIT,
    DEFAULT_SCAN_INTERVAL,
    DOMAIN,
    MAX_POLL_SECONDS,
    MIN_POLL_SECONDS,
    USER_AGENT,
)

_LOGGER = logging.getLogger(__name__)


def _settings_schema(
    defaults: Mapping[str, Any],
    *,
    extra: Mapping[Any, Any] | None = None,
) -> vol.Schema:
    """Build the shared scan-interval / departure-limit schema.

    The config-flow's ``settings`` and ``reconfigure`` steps consume the
    base shape; the options flow passes ``extra`` to splice in its
    line-filter selector without re-declaring the two number selectors.
    """
    fields: dict[Any, Any] = {
        vol.Required(
            CONF_SCAN_INTERVAL,
            default=defaults.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL),
        ): NumberSelector(
            NumberSelectorConfig(
                min=MIN_POLL_SECONDS,
                max=MAX_POLL_SECONDS,
                step=5,
                unit_of_measurement="s",
                mode=NumberSelectorMode.BOX,
            )
        ),
        vol.Required(
            CONF_LIMIT,
            default=defaults.get(CONF_LIMIT, DEFAULT_LIMIT),
        ): NumberSelector(
            NumberSelectorConfig(
                min=1,
                max=30,
                step=1,
                mode=NumberSelectorMode.BOX,
            )
        ),
        vol.Optional(
            CONF_SHOW_STOP_SEQUENCE,
            default=defaults.get(CONF_SHOW_STOP_SEQUENCE, False),
        ): BooleanSelector(),
    }
    if extra:
        fields.update(extra)
    return vol.Schema(fields)


@callback
def _save_and_reload(hass: HomeAssistant, entry: ConfigEntry, **changes: Any) -> None:
    """Write the entry and have it reloaded exactly once.

    The update listener from __init__.py reloads after a write, so a reload
    from here next to it would be a second one. It stays quiet in two cases:

    - The setup had failed: the listener exists only after a successful one.
      The flow would say "successful" while the entry waits for its next
      retry or, after a setup error, stays down. Look for the listener
      before the write, whose reload removes it.
    - Nothing changed: HA calls no listener. Saving still reloads, so a
      loaded entry gets a fresh start too.
    """
    has_listener = bool(entry.update_listeners)
    changed = hass.config_entries.async_update_entry(entry, **changes)
    if not (has_listener and changed):
        hass.config_entries.async_schedule_reload(entry.entry_id)


class LinzLinienAustriaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Linz Linien Austria."""

    # Bump VERSION + extend async_migrate_entry when entry.data shape changes
    # in a non-additive way (renames, removals, type changes). MINOR_VERSION
    # bumps for additive changes that older releases can still load.
    # Tracks the config-entry schema, NOT the integration release version.
    #
    # v2 (0.7.0): CONF_LINES keys moved from "<line>:<destination text>" to
    # "<line>:<H|R>". See __init__.py::async_migrate_entry.
    VERSION = 2
    MINOR_VERSION = 1

    def __init__(self) -> None:
        """Initialise transient state held across the multi-step flow."""
        self._search_query: str = ""
        self._candidates: list[dict[str, Any]] = []
        self._selected_stop: dict[str, Any] | None = None

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: ConfigEntry,
    ) -> LinzLinienAustriaOptionsFlow:
        """Return the options flow handler."""
        return LinzLinienAustriaOptionsFlow()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Step 1 — type a search query, see suggested stops."""
        errors: dict[str, str] = {}
        if user_input is not None:
            query = str(user_input.get(CONF_SEARCH_QUERY, "")).strip()
            if len(query) < 2:
                errors[CONF_SEARCH_QUERY] = "search_too_short"
            else:
                session = async_get_clientsession(self.hass)
                try:
                    candidates = await search_stops(
                        session, query, user_agent=USER_AGENT, limit=10
                    )
                except EfaApiError as err:
                    _LOGGER.warning("Stop search failed: %s", err)
                    errors["base"] = "cannot_connect"
                else:
                    if not candidates:
                        errors[CONF_SEARCH_QUERY] = "no_results"
                    else:
                        self._search_query = query
                        self._candidates = candidates
                        return await self.async_step_pick()

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema({vol.Required(CONF_SEARCH_QUERY): TextSelector()}),
            errors=errors,
            description_placeholders={"example": "Hauptbahnhof"},
        )

    async def async_step_pick(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Step 2 — select one of the matched stops."""
        errors: dict[str, str] = {}
        if user_input is not None:
            stop_id = str(user_input.get(CONF_STOP_ID, ""))
            self._selected_stop = next(
                (c for c in self._candidates if c["stop_id"] == stop_id), None
            )
            if self._selected_stop is None:
                errors["base"] = "no_results"
            else:
                # Test-before-configure: probe the DM endpoint, so a stop
                # the search lists but the departure monitor doesn't answer
                # for never becomes an entry.
                session = async_get_clientsession(self.hass)
                try:
                    await fetch_departures(
                        session,
                        self._selected_stop["stop_id"],
                        user_agent=USER_AGENT,
                        limit=1,
                    )
                except EfaApiError as err:
                    _LOGGER.warning("DM probe failed: %s", err)
                    errors["base"] = "cannot_connect"
                else:
                    await self.async_set_unique_id(
                        f"stop_{self._selected_stop['stop_id']}"
                    )
                    self._abort_if_unique_id_configured(reload_on_update=False)
                    return await self.async_step_settings()

        options = [
            SelectOptionDict(
                value=c["stop_id"],
                label=_format_candidate_label(c),
            )
            for c in self._candidates
        ]
        return self.async_show_form(
            step_id="pick",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_STOP_ID): SelectSelector(
                        SelectSelectorConfig(
                            options=options,
                            mode=SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
            errors=errors,
            description_placeholders={"query": self._search_query},
        )

    async def async_step_settings(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Step 3 — configure scan interval and departure limit."""
        assert self._selected_stop is not None  # guarded by step_pick
        if user_input is not None:
            stop = self._selected_stop
            data = {
                CONF_STOP_ID: stop["stop_id"],
                CONF_STOP_NAME: stop["name"],
                CONF_SCAN_INTERVAL: int(user_input[CONF_SCAN_INTERVAL]),
                CONF_LIMIT: int(user_input[CONF_LIMIT]),
                CONF_SHOW_STOP_SEQUENCE: bool(
                    user_input.get(CONF_SHOW_STOP_SEQUENCE, False)
                ),
            }
            return self.async_create_entry(title=stop["name"], data=data)

        return self.async_show_form(
            step_id="settings",
            data_schema=_settings_schema({}),
            description_placeholders={"stop_name": self._selected_stop["name"]},
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Reconfigure scan interval and limit on an existing entry.

        We deliberately do NOT allow changing the stop here — that would
        require recomputing the unique_id and re-creating entities. Users
        who want a different stop should add a new config entry.
        """
        entry = self._get_reconfigure_entry()
        if user_input is not None:
            new_data = {
                **entry.data,
                CONF_SCAN_INTERVAL: int(user_input[CONF_SCAN_INTERVAL]),
                CONF_LIMIT: int(user_input[CONF_LIMIT]),
                CONF_SHOW_STOP_SEQUENCE: bool(
                    user_input.get(CONF_SHOW_STOP_SEQUENCE, False)
                ),
            }
            # The options flow writes the same three keys to entry.options,
            # and every reader merges options over data. Drop its copies so
            # this write is the one that counts; the line filter, which
            # only options holds, stays.
            new_options = {
                key: value
                for key, value in entry.options.items()
                if key not in _RECONFIGURE_KEYS
            }
            _save_and_reload(self.hass, entry, data=new_data, options=new_options)
            return self.async_abort(reason="reconfigure_successful")

        # Prefill from the merged view, the same values the entities use.
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=_settings_schema({**entry.data, **entry.options}),
        )


# The settings both reconfigure and the options flow can write.
_RECONFIGURE_KEYS = (CONF_SCAN_INTERVAL, CONF_LIMIT, CONF_SHOW_STOP_SEQUENCE)


def _format_candidate_label(candidate: dict[str, Any]) -> str:
    """Build the dropdown label for one search hit."""
    name = candidate.get("name") or "—"
    place = candidate.get("place") or ""
    if place and place not in name:
        return f"{name} ({place})"
    return str(name)


class LinzLinienAustriaOptionsFlow(OptionsFlow):
    """Options flow — adjust scan interval, limit, line filter."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Show / save options for an existing entry."""
        config = {**self.config_entry.data, **self.config_entry.options}

        if user_input is not None:
            options = {
                CONF_SCAN_INTERVAL: int(user_input[CONF_SCAN_INTERVAL]),
                CONF_LIMIT: int(user_input[CONF_LIMIT]),
                CONF_LINES: list(user_input.get(CONF_LINES) or []),
                CONF_SHOW_STOP_SEQUENCE: bool(
                    user_input.get(CONF_SHOW_STOP_SEQUENCE, False)
                ),
            }
            _save_and_reload(self.hass, self.config_entry, options=options)
            return self.async_create_entry(data=options)

        lines_field = {
            vol.Optional(
                CONF_LINES,
                default=config.get(CONF_LINES) or [],
            ): SelectSelector(
                SelectSelectorConfig(
                    options=_line_filter_options(self.config_entry),
                    multiple=True,
                    custom_value=True,
                    mode=SelectSelectorMode.DROPDOWN,
                )
            ),
        }
        return self.async_show_form(
            step_id="init",
            data_schema=_settings_schema(config, extra=lines_field),
        )


def _line_filter_options(entry: ConfigEntry) -> list[SelectOptionDict]:
    """Build the line-filter dropdown from the live coordinator's roster.

    Values are the canonical ``"<line>:<H|R>"`` filter keys; labels spell
    the direction out as ``"2 → solarCity"`` so the user isn't asked to
    know what H and R mean. The roster covers every line in the current
    timetable period, so rush-hour and seasonal routes are offered even
    when nothing of theirs is departing right now.

    Best-effort: if the coordinator hasn't fetched yet (an entry that isn't
    loaded, or still waits for its first poll) the user gets an empty
    dropdown and can still type a raw key via ``custom_value=True``.
    """
    coordinator = getattr(entry, "runtime_data", None)
    if coordinator is None or coordinator.data is None:
        return []
    out: list[SelectOptionDict] = []
    for item in coordinator.data.get("served_lines") or []:
        line = str(item.get("line") or "").strip()
        dir_code = str(item.get("dir_code") or "").strip()
        if not line or not dir_code:
            continue
        destination = str(item.get("destination") or "").strip()
        out.append(
            SelectOptionDict(
                value=f"{line}:{dir_code}",
                label=f"{line} → {destination}" if destination else line,
            )
        )
    return out
