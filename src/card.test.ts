/**
 * @vitest-environment happy-dom
 *
 * Component tests for the departure card and its editor.
 *
 * The decorator check is the job a green build does not do on its own.
 * Rolldown lowers Lit's legacy decorators per tsconfig.json, and so does
 * vitest's Vite for these tests; nothing here runs the built bundle. It can
 * regress two ways, both with the build still green. The decorators stop
 * running: reading `elementProperties` back off the constructor catches
 * that. Or class fields overwrite Lit's accessors and the card stops
 * re-rendering: mounting a card catches that, through Lit's dev-mode check
 * or, failing that, the own-property assertion.
 *
 * `ha-card` is an HA element that does not exist here; happy-dom renders it
 * as an inert container, which is all these tests need.
 */
import { beforeAll, afterEach, describe, expect, it } from "vite-plus/test";

import type { HomeAssistant } from "./types";

type WindowWithCustomCards = Window & { customCards: Array<{ type: string }> };

/** Custom-element names recorded as the card module registers them. */
const registered: string[] = [];

beforeAll(async () => {
  // happy-dom keeps its registry private, so record names as they arrive.
  const realDefine = customElements.define.bind(customElements);
  customElements.define = (
    name: string,
    ctor: CustomElementConstructor,
    options?: ElementDefinitionOptions,
  ) => {
    registered.push(name);
    return realDefine(name, ctor, options);
  };
  await import("./linz-linien-austria-card");
});

afterEach(() => {
  document.body.replaceChildren();
});

type Card = HTMLElement & {
  hass: HomeAssistant;
  setConfig(config: unknown): void;
  updateComplete: Promise<boolean>;
};

const hass = (states: HomeAssistant["states"] = {}): HomeAssistant => ({
  states,
  language: "en",
});

async function mount(config: Record<string, unknown>, h: HomeAssistant): Promise<Card> {
  const el = document.createElement("linz-linien-austria-card") as Card;
  el.setConfig({ type: "custom:linz-linien-austria-card", ...config });
  el.hass = h;
  document.body.append(el);
  await el.updateComplete;
  return el;
}

const text = (el: Card): string => (el.shadowRoot?.textContent ?? "").replace(/\s+/g, " ").trim();

describe("registration", () => {
  it("defines the card and its editor", () => {
    expect(registered).toEqual(
      expect.arrayContaining(["linz-linien-austria-card", "linz-linien-austria-card-editor"]),
    );
  });

  it("offers the card in the card picker", () => {
    const cards = (window as unknown as WindowWithCustomCards).customCards;
    expect(cards.map((c) => c.type)).toContain("linz-linien-austria-card");
  });

  it("suggests the card for this integration's sensors only", () => {
    const entry = (
      window as unknown as {
        customCards: Array<{
          type: string;
          getEntitySuggestion(h: HomeAssistant, id: string): unknown;
        }>;
      }
    ).customCards.find((c) => c.type === "linz-linien-austria-card")!;
    const h: HomeAssistant = {
      ...hass(),
      entities: {
        "sensor.hbf": { platform: "linz_linien_austria" },
        "button.hbf": { platform: "linz_linien_austria" },
        "sensor.other": { platform: "demo" },
      },
    };
    expect(entry.getEntitySuggestion(h, "sensor.hbf")).toEqual({
      config: { type: "custom:linz-linien-austria-card", entity: "sensor.hbf" },
    });
    for (const id of ["button.hbf", "sensor.other", "sensor.gone"]) {
      expect(entry.getEntitySuggestion(h, id)).toBeNull();
    }
  });
});

describe("decorators", () => {
  const reactive = ["hass", "config", "_expandedStops"];

  it("keeps Lit's reactive properties through decorator lowering", () => {
    const ctor = customElements.get("linz-linien-austria-card") as unknown as {
      elementProperties: Map<PropertyKey, unknown>;
    };
    const props = [...ctor.elementProperties.keys()].map(String);
    for (const name of reactive) {
      expect(props).toContain(name);
    }
  });

  // The grid-cell rules in styles.ts select on the layout attribute; HA only
  // sets the property, so without reflect they never match (grid-cell.test.ts).
  it("reflects the layout HA sets, so the grid-cell styles can match", async () => {
    const ctor = customElements.get("linz-linien-austria-card") as unknown as {
      getPropertyOptions(name: string): { reflect?: boolean };
    };
    expect(ctor.getPropertyOptions("layout").reflect).toBe(true);
    const el = await mount({}, hass());
    (el as Card & { layout?: string }).layout = "grid";
    await el.updateComplete;
    expect(el.getAttribute("layout")).toBe("grid");
  });

  it("leaves a mounted card's reactive properties to Lit's accessors", async () => {
    // A class field would define an own property on the instance,
    // shadowing the accessor Lit put on the prototype.
    const el = await mount({}, hass());
    for (const name of reactive) {
      expect(Object.hasOwn(el, name)).toBe(false);
    }
  });
});

describe("card API", () => {
  it.each([null, "nope"])("rejects the config %j", (config) => {
    const el = document.createElement("linz-linien-austria-card") as Card;
    expect(() => el.setConfig(config)).toThrow("Invalid configuration");
  });

  it("accepts a config without an entity, as the card picker adds it", () => {
    const el = document.createElement("linz-linien-austria-card") as Card;
    expect(() => el.setConfig({ type: "custom:linz-linien-austria-card" })).not.toThrow();
  });
});

describe("empty states", () => {
  it("asks for an entity when none is picked", async () => {
    const el = await mount({}, hass());
    expect(text(el)).toContain("No entity selected.");
  });

  // Same warning and wording as HA's own cards (hui-warning), with the id
  // the user needs to go and look it up.
  it("names the picked entity in a warning when it is missing", async () => {
    const el = await mount({ entity: "sensor.gone" }, hass());
    const alert = el.shadowRoot!.querySelector("ha-alert");
    expect(alert?.getAttribute("alert-type")).toBe("warning");
    expect(alert?.textContent?.trim()).toBe("Entity not available: sensor.gone");
  });

  // An outage must not read as "No upcoming departures", which is what a quiet
  // stop says too: a dead API would look like a broken install.
  const unavailable = (): HomeAssistant =>
    hass({
      "sensor.hbf": {
        entity_id: "sensor.hbf",
        state: "unavailable",
        attributes: { friendly_name: "Linz Hauptbahnhof" },
      },
    });

  it("says it can't reach LINZ AG LINIEN when the sensor is unavailable", async () => {
    const el = await mount({ entity: "sensor.hbf" }, unavailable());
    const notice = el.shadowRoot!.querySelector(".empty");
    expect(notice?.querySelector(".empty-title")?.textContent?.trim()).toBe(
      "Can't reach LINZ AG LINIEN",
    );
    expect(notice?.getAttribute("role")).toBe("status");
    expect(text(el)).not.toContain("No upcoming departures");
  });

  it("shows the notice on a hero-only card too", async () => {
    const el = await mount({ entity: "sensor.hbf", max_departures: 0 }, unavailable());
    expect(text(el)).toContain("Can't reach LINZ AG LINIEN");
  });

  // Without max_departures the cap must not fall back to the departure count,
  // 0 on an empty stop, which hides the list and its empty row with it.
  it.each([
    ["set", { max_departures: 5 }],
    ["unset", {}],
  ])(
    "still says no departures for an available, empty stop (max_departures %s)",
    async (_, cap) => {
      const el = await mount(
        { entity: "sensor.hbf", ...cap },
        hass({
          "sensor.hbf": {
            entity_id: "sensor.hbf",
            state: "unknown",
            attributes: { stop_id: "60501160", stop_name: "Linz Hauptbahnhof", departures: [] },
          },
        }),
      );
      expect(text(el)).toContain("No upcoming departures");
      expect(text(el)).not.toContain("Can't reach");
    },
  );

  // After a restart each stop's first poll waits its turn in the 15 s
  // cooldown. Until it lands the sensor is `unknown` with a null `stop_id`,
  // the attributes it writes with no data, and the card mustn't call the
  // stop empty.
  it("says it is loading until the sensor's first poll lands", async () => {
    const el = await mount(
      { entity: "sensor.hbf" },
      hass({
        "sensor.hbf": {
          entity_id: "sensor.hbf",
          state: "unknown",
          attributes: { stop_id: null, stop_name: null, departures: [], departures_count: 0 },
        },
      }),
    );
    expect(text(el)).toContain("Loading departures…");
    expect(text(el)).not.toContain("No upcoming departures");
  });

  it("follows the card's language over Home Assistant's", async () => {
    const el = await mount({ language: "de" }, hass());
    expect(text(el)).toContain("Keine Entität ausgewählt.");
  });

  // A profile language switch hands the card a new hass whose states are
  // unchanged; the re-render gate must not skip it and keep the old text.
  it.each([
    ["no entity", {}, "Keine Entität ausgewählt."],
    ["a missing entity", { entity: "sensor.gone" }, "Entität nicht verfügbar: sensor.gone"],
  ])("repaints on a language switch with %s", async (_, config, german) => {
    const h = hass();
    const el = await mount(config, h);
    el.hass = { ...h, language: "de" };
    await el.updateComplete;
    expect(text(el)).toContain(german);
  });
});

describe("language of parts", () => {
  const departure = (direction: string, countdown: number, scheduled: string) => ({
    line: "2",
    direction,
    countdown,
    scheduled,
    is_realtime: true,
  });
  const stop = (): HomeAssistant =>
    hass({
      "sensor.hbf": {
        entity_id: "sensor.hbf",
        state: "3",
        attributes: {
          stop_name: "Linz Hauptbahnhof",
          departures: [
            departure("Universität", 3, "2026-10-23T10:00:00+02:00"),
            departure("Solarcity", 8, "2026-10-23T10:05:00+02:00"),
          ],
        },
      },
    });

  // WCAG 3.1.2: upstream German names keep a German voice on an English
  // dashboard; the card's own localised labels must not be tagged.
  it("marks upstream stop names and destinations as German", async () => {
    const el = await mount({ entity: "sensor.hbf" }, stop());
    const root = el.shadowRoot!;
    expect(root.querySelector(".title")?.getAttribute("lang")).toBe("de");
    for (const sel of [".hero-direction", ".row-direction"]) {
      const node = root.querySelector(sel);
      expect(node, sel).not.toBeNull();
      expect(node?.getAttribute("lang"), sel).toBe("de");
    }
  });

  it("leaves a user-entered title untagged", async () => {
    const el = await mount({ entity: "sensor.hbf", name: "Home stop" }, stop());
    expect(el.shadowRoot!.querySelector(".title")?.hasAttribute("lang")).toBe(false);
  });
});

describe("stub config", () => {
  it("picks a sensor that looks like one of this integration's stops", () => {
    const ctor = customElements.get("linz-linien-austria-card") as unknown as {
      getStubConfig(h?: HomeAssistant): Record<string, unknown>;
    };
    expect(ctor.getStubConfig()).toEqual({});
    const h = hass({
      "light.kitchen": { entity_id: "light.kitchen", state: "on", attributes: {} },
      "sensor.temp": { entity_id: "sensor.temp", state: "21", attributes: {} },
      "sensor.hbf": {
        entity_id: "sensor.hbf",
        state: "3",
        attributes: { stop_id: "at:44:41111", departures: [] },
      },
    });
    expect(ctor.getStubConfig(h)).toEqual({ entity: "sensor.hbf" });
    expect(ctor.getStubConfig(hass())).toEqual({});
  });

  it("prefers a stop no card shows yet, and one with departures among those", () => {
    const ctor = customElements.get("linz-linien-austria-card") as unknown as {
      getStubConfig(h: HomeAssistant, unused?: string[]): Record<string, unknown>;
    };
    const stop = (id: string, departures: unknown[]) => ({
      entity_id: id,
      state: "3",
      attributes: { stop_id: "60501720", departures },
    });
    const h = hass({
      "sensor.a": stop("sensor.a", []),
      "sensor.b": stop("sensor.b", [{ line: "2" }]),
      "sensor.c": stop("sensor.c", []),
      "sensor.d": stop("sensor.d", [{ line: "4" }]),
    });
    expect(ctor.getStubConfig(h)).toEqual({ entity: "sensor.b" });
    expect(ctor.getStubConfig(h, ["sensor.c", "sensor.d"])).toEqual({ entity: "sensor.d" });
    expect(ctor.getStubConfig(h, ["sensor.c"])).toEqual({ entity: "sensor.c" });
    // Every stop is on the dashboard already: a stop in use beats an empty card.
    expect(ctor.getStubConfig(h, ["light.kitchen"])).toEqual({ entity: "sensor.b" });
  });
});

describe("stops ahead", () => {
  it("opens a row's onward stops, colouring delays and marking the terminus", async () => {
    const trip = (direction: string, countdown: number) => ({
      line: "2",
      direction,
      countdown,
      scheduled: "2026-10-23T10:00:00+02:00",
      stops_ahead: [
        { name: "Taubenmarkt", arrival: "2026-10-23T10:02:00+02:00", delay_minutes: 2 },
        { name: "Hinsenkampplatz", arrival: "2026-10-23T10:05:00+02:00", delay_minutes: -1 },
        { name: direction, arrival: "2026-10-23T10:12:00+02:00" },
      ],
    });
    const el = await mount(
      { entity: "sensor.hbf", show_hero: false },
      hass({
        "sensor.hbf": {
          entity_id: "sensor.hbf",
          state: "3",
          attributes: { stop_name: "Hbf", departures: [trip("Universität", 3)] },
        },
      }),
    );
    const row = el.shadowRoot!.querySelector<HTMLElement>(".row-expandable")!;
    expect(row.getAttribute("aria-expanded")).toBe("false");
    row.click();
    await el.updateComplete;
    expect(row.getAttribute("aria-expanded")).toBe("true");
    const stops = [...el.shadowRoot!.querySelectorAll(".stops-ahead-stop")];
    expect(stops.map((s) => s.querySelector(".stops-ahead-name")?.textContent)).toEqual([
      "Taubenmarkt",
      "Hinsenkampplatz",
      "Universität",
    ]);
    expect(stops[0]?.querySelector(".stops-ahead-time")?.classList.contains("late")).toBe(true);
    expect(stops[1]?.querySelector(".stops-ahead-time")?.classList.contains("early")).toBe(true);
    expect(stops[2]?.classList.contains("terminus")).toBe(true);
  });
});

describe("card size", () => {
  const trip = (line: string, countdown: number) => ({
    line,
    direction: "Universität",
    countdown,
    scheduled: "2026-10-23T10:00:00+02:00",
  });
  const sized = (
    config: Record<string, unknown>,
    departures: unknown[],
    alerts: unknown[] = [],
  ) => {
    const el = document.createElement("linz-linien-austria-card") as Card & {
      getCardSize(): number;
    };
    el.setConfig({ type: "custom:linz-linien-austria-card", entity: "sensor.hbf", ...config });
    el.hass = hass({
      "sensor.hbf": { entity_id: "sensor.hbf", state: "3", attributes: { departures, alerts } },
    });
    return el.getCardSize();
  };
  const seven = [1, 3, 5, 7, 9, 11, 13].map((m, i) => trip(String(i + 1), m));
  const alert = {
    info_id: "a",
    title: "Umleitung",
    description: "",
    description_html: "",
    affected_lines: [],
    info_type: "lineInfo",
    priority: "normal",
  };

  // Rendered heights measured in a 525 px column, divided by 50.
  it.each<[string, Record<string, unknown>, number]>([
    ["header, alerts, hero and six rows (469 px)", { max_departures: 6 }, 10],
    ["hero only (204 px)", { max_departures: 0 }, 5],
    ["no header (417 px)", { max_departures: 6, hide_header: true }, 9],
    ["one row (254 px)", { max_departures: 1 }, 6],
  ])("follows what is shown: %s", (_, config, size) => {
    expect(sized(config, seven, [alert])).toBe(size);
  });

  it("counts an empty list as one row", () => {
    expect(sized({ show_hero: false }, [])).toBe(3);
  });
});

describe("fixed height", () => {
  const stop = () =>
    hass({
      "sensor.hbf": {
        entity_id: "sensor.hbf",
        state: "3",
        attributes: { stop_name: "Hbf", departures: [] },
      },
    });
  const fixed = async (layout: string | undefined, grid?: Record<string, unknown>) => {
    const el = (await mount(
      { entity: "sensor.hbf", ...(grid ? { grid_options: grid } : {}) },
      stop(),
    )) as Card & { layout?: string | undefined };
    el.layout = layout;
    await el.updateComplete;
    return el.shadowRoot!.querySelector("ha-card")!.classList.contains("fixed-height");
  };

  // The list scrolls inside a set height only where there is one: a sections
  // cell whose rows, stored by a resize, are a number.
  it.each<[string, string | undefined, Record<string, unknown> | undefined, boolean]>([
    ["a resized sections cell", "grid", { rows: 4 }, true],
    ["a sections cell on the auto default", "grid", undefined, false],
    ["a sections cell set back to auto", "grid", { rows: "auto" }, false],
    ["masonry", undefined, { rows: 4 }, false],
  ])("%s", async (_, layout, grid, expected) => {
    expect(await fixed(layout, grid)).toBe(expected);
  });
});
