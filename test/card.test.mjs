import assert from "node:assert/strict";
import { test } from "node:test";
import { devices, entities, evening, night, outage, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

const ec = load();
// Values built inside the card's sandbox have another realm's prototypes: compared as plain data.
const plain = (v) => JSON.parse(JSON.stringify(v));

const withOverrides = (overrides = {}) => {
  const st = { ...states };
  for (const [id, o] of Object.entries(overrides)) st[id] = { ...st[id], ...o };
  return st;
};
const makeHass = (st = states) => {
  const calls = [];
  return { calls, entities, devices, states: st, language: "en", callService: (...a) => calls.push(a) };
};
const newCard = (hass, config = {}, Card = ec.EnergyCard) => {
  const card = new Card();
  card.setConfig({ collapsed: [], ...config });
  card.hass = hass;
  return card;
};
const click = (card, dataset) => card._onClick({ composedPath: () => [{ dataset }], stopPropagation() {} });
const powers = (integration, overrides, config = {}) => {
  const hass = makeHass(withOverrides(overrides));
  const { sys } = ec.findSystem(hass, { integration, ...config });
  return plain(ec.powersOf(hass, sys, config));
};

test("the known integrations are listed as systems, sorted by name, other integrations are not", () => {
  const m = ec.resolve(makeHass());
  assert.deepEqual(plain(m.systems.map((s) => [s.platform, s.name])), [
    ["anker_solix", "Anker SOLIX"],
    ["apsystems_ecu_reader", "APsystems"],
    ["apsystems_modbus", "APsystems"],
    ["ecoflow_cloud", "EcoFlow"],
    ["enphase_envoy", "Enphase"],
    ["foxess_modbus", "Fox ESS"],
    ["fronius", "Fronius"],
    ["huawei_solar", "Huawei FusionSolar"],
    ["solaredge", "SolarEdge"],
    ["powerwall", "Tesla Powerwall"],
  ]);
});

test("entities get their role from their translation key, by order of preference", () => {
  const m = ec.resolve(makeHass());
  const r = m.platforms.enphase_envoy.roles;
  assert.equal(r.solar, "sensor.envoy_production");
  assert.equal(r.grid, "sensor.envoy_net");
  assert.equal(r.soc, "sensor.encharge_niveau");
  assert.equal(r.reserve, "number.envoy_reserve");
  assert.equal(r.mode, "select.envoy_mode");
  assert.equal(r.grid_status, "binary_sensor.envoy_reseau");
  assert.equal(m.platforms.powerwall.roles.battery_capacity, "sensor.powerwall_capacite");
});

test("each integration's sign convention gives grid + import and battery + discharge", () => {
  // Enphase midday: exporting 1.65 kW, charging 2.1 kW.
  assert.deepEqual(powers("enphase_envoy"), { solar: 5200, grid: -1650, battery: -2100, home: 1450 });
  // Huawei: its meter is positive when exporting and its battery positive when charging.
  assert.deepEqual(powers("huawei_solar"), { solar: 3800, grid: -1200, battery: -900, home: 1700 });
  // Fronius: its load is negative while the home consumes.
  assert.deepEqual(powers("fronius"), { solar: 4100, grid: -2800, battery: null, home: 1300 });
  // SolarEdge: unsigned kW, read with the flow direction sensors.
  assert.deepEqual(powers("solaredge"), { solar: 2400, grid: -300, battery: -1200, home: 900 });
  assert.deepEqual(powers("solaredge", { "sensor.se_sens_reseau": { state: "import" }, "sensor.se_sens_stockage": { state: "discharge" } }), {
    solar: 2400,
    grid: 300,
    battery: 1200,
    home: 900,
  });
  // Tesla Powerwall in kW.
  assert.deepEqual(powers("powerwall"), { solar: 120, grid: 80, battery: 2100, home: 2300 });
  // invert_grid / invert_battery flip a meter wired the other way.
  assert.deepEqual(powers("enphase_envoy", {}, { invert_grid: true, invert_battery: true }), { solar: 5200, grid: 1650, battery: 2100, home: 1450 });
});

test("the missing one of grid and home is worked out from the others", () => {
  const hass = makeHass();
  const sys = { roles: { solar: "sensor.envoy_production", grid: "sensor.envoy_net", battery: "sensor.envoy_decharge" }, sign: {} };
  assert.equal(ec.powersOf(hass, sys, {}).home, 1450);
  const sys2 = { roles: { solar: "sensor.envoy_production", home: "sensor.envoy_consommation", battery: "sensor.envoy_decharge" }, sign: {} };
  assert.equal(ec.powersOf(hass, sys2, {}).grid, -1650);
});

test("the sun serves the home first, then charges the battery, and exports the rest", () => {
  assert.deepEqual(plain(ec.flowsOf({ solar: 5200, grid: -1650, battery: -2100, home: 1450 })), {
    solarToHome: 1450,
    solarToBattery: 2100,
    solarToGrid: 1650,
    gridToHome: 0,
    gridToBattery: 0,
    batteryToHome: 0,
    batteryToGrid: 0,
  });
  // Evening: the battery covers the home, the grid the rest.
  const f = plain(ec.flowsOf({ solar: 120, grid: 80, battery: 2100, home: 2300 }));
  assert.equal(f.solarToHome, 120);
  assert.equal(f.batteryToHome, 2100);
  assert.equal(f.gridToHome, 80);
  // Charging from the grid at night.
  const n = plain(ec.flowsOf({ solar: 0, grid: 3000, battery: -2500, home: 500 }));
  assert.equal(n.gridToBattery, 2500);
  assert.equal(n.gridToHome, 500);
});

test("the full card draws the header, the diagram, the battery, today's energy and the options", () => {
  const html = newCard(makeHass()).shadowRoot.innerHTML;
  assert.match(html, /class="name">Enphase</);
  assert.match(html, /chip clickable active"[^>]*title="Producing"/);
  assert.match(html, />5\.2 kW<\/text>/);
  assert.match(html, />Export<\/text>/);
  assert.match(html, /class="ring pulse"/, "charging ring");
  assert.match(html, /class="halo"/, "sun halo");
  // Three flows from the sun: home, battery, grid.
  assert.equal((html.match(/class="dash"/g) || []).length, 3);
  assert.match(html, /Charging · 2\.1 kW · full in 1 hr 44 min/);
  assert.match(html, /Reserve 20 %/);
  assert.match(html, />10\.1 kWh</);
  assert.match(html, /Produced[\s\S]*18\.4 kWh/);
  assert.match(html, /aria-label="Charge from grid"/);
  // The storage mode is a tag of the battery, not an option.
  assert.doesNotMatch(html, /class="option clickable" role="button" tabindex="0" data-entity="select\.envoy_mode"/);
});

test("today's self-consumption and self-sufficiency are worked out, the subtitle shows the self-sufficiency", () => {
  const html = newCard(makeHass(), { integration: "huawei_solar" }).shadowRoot.innerHTML;
  assert.match(html, /class="sub">(?:[^<]* · )?81 % self-sufficient today</);
  assert.match(html, /Self-consumption[\s\S]*60 %/);
});

test("without a battery the diagram is a triangle and the battery section is left out", () => {
  const html = newCard(makeHass(), { integration: "fronius" }).shadowRoot.innerHTML;
  assert.doesNotMatch(html, /data-section="battery"/);
  assert.match(html, /viewBox="0 -2 320 174"/);
  assert.match(html, /class="sub">(?:[^<]* · )?Running</);
  // The status pill right after the title (moved under the subtitle by _fitPill when it does not fit), in the icon's colour.
  assert.match(html, /class="title-row"><div class="name">[^<]+<\/div><span class="chip clickable active"[^>]*>.*Producing/s);
  assert.match(html, /logo-link type-icon active/);
});

test("evening and night: the battery, then the grid, cover the home", () => {
  const eve = newCard(makeHass(withOverrides(evening))).shadowRoot.innerHTML;
  assert.match(eve, /title="Not producing"/);
  assert.doesNotMatch(eve, /class="halo"/);
  assert.match(eve, /stroke:var\(--ec-battery\)/);
  const nig = newCard(makeHass(withOverrides(night))).shadowRoot.innerHTML;
  assert.match(nig, />Import<\/text>/);
  assert.match(nig, /stroke:var\(--ec-grid\);animation-duration:1\.5s/);
});

test("a grid outage is shown, and nothing flows from or to the grid", () => {
  const html = newCard(makeHass(withOverrides(outage)), { integration: "powerwall" }).shadowRoot.innerHTML;
  assert.match(html, /chip clickable crit"[^>]*title="Grid outage"/);
  assert.match(html, /class="outage"/);
  assert.doesNotMatch(html, /stroke:var\(--ec-grid\)/);
  assert.match(html, /empty in /);
});

test("a switch asks first, then turns on with the requested state shown at once", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "switch", entity: "switch.envoy_charge_reseau", label: "Charge from grid" });
  assert.match(card.shadowRoot.innerHTML, /Turn on Charge from grid\?/);
  assert.equal(hass.calls.length, 0);
  click(card, { action: "confirm_ok" });
  assert.deepEqual(plain(hass.calls), [["switch", "turn_on", { entity_id: "switch.envoy_charge_reseau" }]]);
  assert.match(card.shadowRoot.innerHTML, /class="toggle-btn on" role="switch" aria-checked="true" aria-label="Charge from grid"/);
});

test("Cancel leaves the switch as it is", () => {
  const hass = makeHass();
  const card = newCard(hass);
  click(card, { action: "switch", entity: "switch.envoy_reseau_actif", label: "Grid enabled" });
  assert.match(card.shadowRoot.innerHTML, /Turn off Grid enabled\?/);
  click(card, { action: "confirm_cancel" });
  assert.equal(hass.calls.length, 0);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /dialog-open/);
});

test("show_controls: false shows the switches' state without toggles", () => {
  const html = newCard(makeHass(), { show_controls: false }).shadowRoot.innerHTML;
  assert.doesNotMatch(html, /data-action="switch"/);
  assert.match(html, /<span class="val">Off<\/span>/);
});

test("sections fold on a click on their title, and back on a click elsewhere", () => {
  const card = newCard(makeHass(), { collapsed: undefined });
  card.connectedCallback();
  assert.match(card.shadowRoot.innerHTML, /data-section="options" aria-expanded="false"/);
  click(card, { action: "toggle_section", section: "options" });
  assert.match(card.shadowRoot.innerHTML, /data-section="options" aria-expanded="true"/);
  card._outside.tap({ composedPath: () => [] });
  assert.match(card.shadowRoot.innerHTML, /data-section="options" aria-expanded="false"/);
});

test("no rewrite under a press: an update is held until the click, which draws it at once, or the release", async () => {
  const card = newCard(makeHass(), { collapsed: undefined });
  const open = /data-section="options" aria-expanded="true"/;
  // Pressed: an update (here the section's state changed from elsewhere) does not rewrite the card under the pointer.
  card._onPress();
  card._toggled = new Map([["options", false]]);
  card._update();
  assert.doesNotMatch(card.shadowRoot.innerHTML, open, "held under the press");
  // Released without a click: drawn right after.
  card._onPressEnd();
  await new Promise((r) => setTimeout(r, 0));
  assert.match(card.shadowRoot.innerHTML, open);
  // The click itself draws at once.
  card._onPress();
  card._onPressClick({ detail: 1 });
  click(card, { action: "toggle_section", section: "options" });
  assert.doesNotMatch(card.shadowRoot.innerHTML, open);
  card._onPressEnd();
  await new Promise((r) => setTimeout(r, 0));
});

test("folding: a tap elsewhere (pointer), not a drag that ends outside; leaving the page folds back too", () => {
  const card = newCard(makeHass(), { collapsed: undefined });
  card.connectedCallback();
  const open = /data-section="options" aria-expanded="true"/;
  click(card, { action: "toggle_section", section: "options" });
  // A slider pressed in the card and released outside of it: nothing folds.
  card._outside.tap({ composedPath: () => [card] });
  assert.match(card.shadowRoot.innerHTML, open);
  // Left with the section open and back: folded.
  card.disconnectedCallback();
  card.connectedCallback();
  assert.doesNotMatch(card.shadowRoot.innerHTML, open);
  card.disconnectedCallback();
  const mini = newCard(makeHass(), {}, ec.EnergyMiniCard);
  mini.connectedCallback();
  click(mini, { action: "zoom" });
  assert.match(mini.shadowRoot.innerHTML, /class="flow"/);
  mini.disconnectedCallback();
  mini.connectedCallback();
  assert.doesNotMatch(mini.shadowRoot.innerHTML, /class="flow"/, "back compact");
  mini.disconnectedCallback();
});

test("entities set by hand replace or complete the roles, and alone are enough", () => {
  const hass = makeHass();
  const html = newCard(hass, { entities: { solar: "sensor.symo_pv", grid: "sensor.symo_reseau" } }).shadowRoot.innerHTML;
  assert.match(html, />4\.1 kW<\/text>/);
  assert.match(html, />1\.3 kW<\/text>/, "home worked out from the sun and the grid");
  const { sys } = ec.findSystem(hass, { integration: "enphase_envoy", entities: { home: "sensor.prise_puissance" } });
  assert.equal(sys.roles.home, "sensor.prise_puissance");
  assert.equal(sys.roles.solar, "sensor.envoy_production");
});

test("errors: no registries, no system, unknown integration", () => {
  assert.match(newCard({ states: {}, language: "en" }).shadowRoot.innerHTML, /registries are not available/);
  assert.match(newCard({ entities: {}, devices: {}, states: {}, language: "en" }).shadowRoot.innerHTML, /No solar or battery integration found/);
  assert.match(newCard(makeHass(), { integration: "nope" }).shadowRoot.innerHTML, /Integration not found: nope/);
});

test("an unknown integration's power sensors get a role from their name", () => {
  const ent = { ...entities, "sensor.inv_pv_power": { entity_id: "sensor.inv_pv_power", platform: "my_inverter", device_id: "x" }, "sensor.inv_grid_power": { entity_id: "sensor.inv_grid_power", platform: "my_inverter", device_id: "x" } };
  const st = { ...states, "sensor.inv_pv_power": { entity_id: "sensor.inv_pv_power", state: "1500", attributes: { device_class: "power", unit_of_measurement: "W" } }, "sensor.inv_grid_power": { entity_id: "sensor.inv_grid_power", state: "-500", attributes: { device_class: "power", unit_of_measurement: "W" } } };
  const hass = { entities: ent, devices, states: st, language: "en" };
  const { sys } = ec.findSystem(hass, { integration: "my_inverter" });
  assert.equal(sys.roles.solar, "sensor.inv_pv_power");
  assert.equal(sys.roles.grid, "sensor.inv_grid_power");
  assert.equal(sys.brand, "generic");
});

test("the card is only rebuilt when something it shows changed", () => {
  const hass = makeHass();
  const card = newCard(hass);
  const before = card.shadowRoot.innerHTML;
  card.shadowRoot.innerHTML = "sentinel";
  card.hass = { ...hass, states: { ...states, "sensor.prise_puissance": { state: "99", attributes: {} } } };
  assert.equal(card.shadowRoot.innerHTML, "sentinel");
  card.hass = { ...hass, states: withOverrides({ "sensor.envoy_production": { state: "5300" } }) };
  assert.notEqual(card.shadowRoot.innerHTML, before);
});

test("the mini card shows the sun, the home, the grid and the battery, and its detail button switches views", () => {
  const card = newCard(makeHass(), {}, ec.EnergyMiniCard);
  let html = card.shadowRoot.innerHTML;
  assert.equal((html.match(/class="stat clickable"/g) || []).length, 4);
  assert.match(html, /64 %<\/span><span class="k">Charging/);
  assert.match(html, /data-action="zoom"/);
  assert.deepEqual(plain(card.getGridOptions()), { columns: 6, min_columns: 6, rows: "auto" });
  click(card, { action: "zoom" });
  html = card.shadowRoot.innerHTML;
  assert.match(html, /class="flow"/);
  assert.deepEqual(plain(card.getGridOptions()), { columns: 12, min_columns: 9, rows: "auto" });
  card._unzoom.tap({ composedPath: () => [] });
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="flow"/);
});

test("the subtitle tells the live power only on the compact mini card, today's production where the diagram shows it", () => {
  const sub = (h) => h.match(/class="sub">([^<]*)</)?.[1];
  const full = sub(newCard(makeHass()).shadowRoot.innerHTML);
  assert.match(full, /^[\d.]+ kWh produced today/);
  assert.doesNotMatch(full, / kW( |$)/, "no live power: the diagram shows it");
  const mini = newCard(makeHass(), {}, ec.EnergyMiniCard);
  // With a solar forecast, the compact view adds today's production against it.
  assert.match(sub(mini.shadowRoot.innerHTML), /^[\d.]+ kW · [\d.]+ \/ [\d.]+ kWh forecast$/);
  assert.match(sub(newCard(makeHass(), { show_forecast: false }, ec.EnergyMiniCard).shadowRoot.innerHTML), /^[\d.]+ kW$/);
  click(mini, { action: "zoom" });
  assert.equal(sub(mini.shadowRoot.innerHTML), full);
  // The classic header keeps its subtitle (no power in it).
  assert.doesNotMatch(newCard(makeHass(), { illustration: false }).shadowRoot.innerHTML, /produced today/);
});

test("the editor offers the systems found and keeps the YAML minimal", () => {
  const ed = new ec.EnergyCardEditor();
  ed.setConfig({ type: "custom:energy-card" });
  ed.hass = makeHass();
  const form = ed._form;
  assert.deepEqual(plain(form.schema[0].selector.select.options.map((o) => o.value)), ["anker_solix", "apsystems_ecu_reader", "apsystems_modbus", "ecoflow_cloud", "enphase_envoy", "foxess_modbus", "fronius", "huawei_solar", "solaredge", "powerwall"]);
  assert.equal(form.data.integration, "enphase_envoy");
  const changes = [];
  ed.dispatchEvent = (ev) => changes.push(ev.detail.config);
  form.listeners["value-changed"]({ stopPropagation() {}, detail: { value: { type: "custom:energy-card", integration: "fronius", show_flow: true, collapsed: ["options"], entities: { solar: "" } } } });
  assert.deepEqual(plain(changes.at(-1)), { type: "custom:energy-card", integration: "fronius" });
  // A card without `integration`: the system the form shows for it (the card's own pick) is not written by another change.
  const auto = new ec.EnergyCardEditor();
  auto.setConfig({ type: "custom:energy-card" });
  auto.hass = makeHass();
  const sent = [];
  auto.dispatchEvent = (ev) => sent.push(ev.detail.config);
  auto._form.listeners["value-changed"]({ stopPropagation() {}, detail: { value: { type: "custom:energy-card", integration: "enphase_envoy", show_week: false } } });
  assert.deepEqual(plain(sent.at(-1)), { type: "custom:energy-card", show_week: false });
  auto._form.listeners["value-changed"]({ stopPropagation() {}, detail: { value: { type: "custom:energy-card", integration: "fronius", show_week: false } } });
  assert.deepEqual(plain(sent.at(-1)), { type: "custom:energy-card", integration: "fronius", show_week: false });
});

test("the mini card editor offers the full card's options its detail view uses", () => {
  const names = (schema) => schema.flatMap((s) => (s.schema ? names(s.schema) : [s.name]));
  const full = new ec.EnergyCardEditor();
  full.setConfig({ type: "custom:energy-card" });
  full.hass = makeHass();
  const mini = new ec.EnergyMiniCardEditor();
  mini.setConfig({ type: "custom:energy-mini-card" });
  mini.hass = makeHass();
  const miniNames = names(plain(mini._form.schema));
  for (const n of names(plain(full._form.schema))) assert.ok(miniNames.includes(n), n);
  assert.ok(miniNames.includes("zoom"));
  for (const n of ["show_flow", "show_week", "collapsed", "invert_grid", "invert_battery", "solar"]) assert.ok(miniNames.includes(n), n);
  const collapsed = plain(full._form.schema).find((s) => s.name === "collapsed");
  assert.deepEqual(collapsed.selector.select.options.map((o) => o.value), ["sources", "battery", "forecast", "today", "savings", "week", "options"]);
  assert.equal(mini._form.data.zoom, true);
});

test("both cards are registered for the card picker", () => {
  assert.deepEqual(plain(ec.window.customCards.map((c) => c.type)), ["energy-card", "energy-mini-card"]);
  for (const p of Object.keys(ec.PLATFORMS)) assert.ok(ec.BRANDS[ec.PLATFORMS[p]], p);
  for (const p of Object.keys(ec.KEYS)) assert.ok(ec.PLATFORMS[p], p);
});

test("last 7 days: production and consumption per day from one daily statistics query", async () => {
  const hass = makeHass();
  const calls = [];
  hass.callWS = (msg) => {
    calls.push(msg);
    const start = Date.parse(msg.start_time);
    const out = {};
    msg.statistic_ids.forEach((id, k) => {
      out[id] = Array.from({ length: 7 }, (_, i) => ({ start: start + i * 86400000 + 3600000, change: k === 0 ? 10 + i : 8 }));
    });
    return Promise.resolve(out);
  };
  const card = newCard(hass);
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].period, "day");
  assert.deepEqual(plain(calls[0].types), ["change"]);
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /data-section="week"/);
  assert.equal((html.match(/class="wday"/g) || []).length, 7);
  // 10 + 11 + … + 16 kWh produced, 7 × 8 consumed.
  assert.match(html, /91\.0 kWh/);
  assert.match(html, /56\.0 kWh/);
  // Short day names, not the narrow letters that repeat (T W T F S S M).
  const names = [...html.matchAll(/<span class="wlbl">([^<]*)<\/span>/g)].map((m) => m[1]);
  assert.equal(names.length, 7);
  assert.equal(new Set(names).size, 7);
  assert.ok(names.every((n) => n.length >= 2), names.join(" "));
  // A tapped day shows its own values instead of the totals; tapped again, the totals are back.
  const tap = (day) => card._onClick({ composedPath: () => [{ dataset: { action: "week_day", day: String(day) } }], stopPropagation() {} });
  tap(2);
  let after = card.shadowRoot.innerHTML;
  assert.match(after, /class="wday sel" data-action="week_day" data-day="2" aria-pressed="true"/);
  assert.match(after, /class="wwhen"/);
  assert.match(after, /12\.0 kWh/);
  assert.doesNotMatch(after, /91\.0 kWh<\/span>/);
  tap(2);
  after = card.shadowRoot.innerHTML;
  assert.doesNotMatch(after, /class="wwhen"/);
  assert.match(after, /91\.0 kWh/);
  // A day picked is dropped when the card leaves the page.
  tap(3);
  card.disconnectedCallback();
  card.connectedCallback();
  assert.doesNotMatch(card.shadowRoot.innerHTML, /class="wwhen"/);
  // Not queried again within the hour; hidden with show_week: false.
  card.hass = makeHass();
  card.hass.callWS = hass.callWS;
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(calls.length, 1);
  assert.doesNotMatch(newCard(makeHass(), { show_week: false }).shadowRoot.innerHTML, /data-section="week"/);
});

test("a card without integration shows the most complete system, not micro-inverters that only produce", () => {
  const hass = makeHass();
  assert.equal(ec.findSystem(hass, {}).sys.platform, "enphase_envoy");
  assert.equal(ec.EnergyCard.getStubConfig(hass).integration, "enphase_envoy");
});

test("APsystems ECU Reader: ECU totals, panel channels apart", () => {
  const p = ec.resolve(makeHass()).platforms.apsystems_ecu_reader;
  assert.equal(p.brand, "apsystems");
  assert.equal(p.roles.solar, "sensor.ecu_215000123456_current_power");
  assert.equal(p.roles.solar_today, "sensor.ecu_215000123456_today_energy");
  assert.equal(p.strings.length, 6);
  assert.equal(p.strings[0], "sensor.inverter_703000111111_power_ch_1");
});

test("APsystems Modbus: the ECU's total wins over its inverters' power of the same key", () => {
  const p = ec.resolve(makeHass()).platforms.apsystems_modbus;
  assert.equal(p.roles.solar, "sensor.ecu_r_power");
  assert.equal(p.roles.solar_today, "sensor.ecu_r_energy_today");
  assert.deepEqual(plain(p.strings), ["sensor.ds3_h_703000444444_dc_power_1"]);
});

test("Fox ESS Modbus: one-way kW powers of a hybrid inverter", () => {
  const r = ec.resolve(makeHass()).platforms.foxess_modbus.roles;
  assert.equal(r.solar, "sensor.foxess_pv_power_now");
  assert.equal(r.grid_export, "sensor.foxess_feed_in");
  assert.equal(r.battery_charge, "sensor.foxess_battery_charge");
  assert.equal(r.soc, "sensor.foxess_battery_soc");
  assert.equal(r.charge_today, "sensor.foxess_battery_charge_today");
  assert.equal(r.reserve, "number.foxess_min_soc_on_grid");
  assert.equal(r.mode, "select.foxess_work_mode");
  assert.deepEqual(powers("foxess_modbus"), { solar: 2100, grid: -2900, battery: -800, home: 400 });
});

test("solar_sources: the production of every source adds up, the home comes from the balance", () => {
  const config = { solar_sources: ["apsystems_ecu_reader"] };
  // Fox ESS 2.1 kW + APsystems 3.4 kW = 5.5 kW: 2.9 kW exported and 0.8 kW charged leave 1.8 kW for the home.
  assert.deepEqual(powers("foxess_modbus", {}, config), { solar: 5500, grid: -2900, battery: -800, home: 1800 });
  const card = newCard(makeHass(), { integration: "foxess_modbus", ...config });
  const d = card._today();
  assert.equal(Math.round(d.produced * 10) / 10, 25.3);
  // 25.3 produced + 1.4 imported − 12.8 exported + 1.9 discharged − 5.2 charged.
  assert.equal(Math.round(d.consumed * 10) / 10, 10.6);
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /data-section="sources"/);
  assert.match(html, /APsystems/);
  assert.doesNotMatch(html, /power_ch_1/);
});

test("show_strings: the power of each panel input under its source", () => {
  const card = newCard(makeHass(), { integration: "foxess_modbus", solar_sources: [{ integration: "apsystems_ecu_reader", name: "Garage roof" }], show_strings: true });
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /Garage roof/);
  for (const id of ["sensor.foxess_pv1_power", "sensor.foxess_pv2_power", "sensor.inverter_703000333333_power_ch_2"]) assert.match(html, new RegExp(`data-entity="${id}"`));
});

test("without solar_sources nor show_strings, no production section", () => {
  assert.doesNotMatch(newCard(makeHass(), { integration: "foxess_modbus" }).shadowRoot.innerHTML, /data-section="sources"/);
});

test("a CT2 clamp carries no role on its own, so it is never read as the grid", () => {
  const r = ec.resolve(makeHass()).platforms.foxess_modbus.roles;
  assert.equal(Object.values(r).includes("sensor.foxess_ct2_meter"), false);
  // Without it, the Fox ESS powers are unchanged.
  assert.deepEqual(powers("foxess_modbus"), { solar: 2100, grid: -2900, battery: -800, home: 400 });
});

test("solar_sources: a bare power sensor adds to the production (Fox ESS's CT2 reading a second inverter)", () => {
  const config = { solar_sources: ["sensor.foxess_ct2_meter"] };
  // Fox ESS 2.1 kW + CT2 2.0 kW = 4.1 kW: 2.9 kW exported and 0.8 kW charged leave 0.4 kW for the home.
  assert.deepEqual(powers("foxess_modbus", {}, config), { solar: 4100, grid: -2900, battery: -800, home: 400 });
  const html = newCard(makeHass(), { integration: "foxess_modbus", ...config }).shadowRoot.innerHTML;
  assert.match(html, /data-section="sources"/);
  assert.match(html, /data-entity="sensor\.foxess_ct2_meter"/);
});

test("solar_sources: a bare sensor source takes the name it is given", () => {
  const config = { solar_sources: [{ entity: "sensor.foxess_ct2_meter", name: "APsystems" }] };
  assert.match(newCard(makeHass(), { integration: "foxess_modbus", ...config }).shadowRoot.innerHTML, /APsystems/);
});

test("solar_sources: `power` reads an integration's real-time production from a chosen sensor, energy-today kept", () => {
  const config = { solar_sources: [{ integration: "apsystems_ecu_reader", power: "sensor.foxess_ct2_meter" }] };
  // APsystems' own 3.4 kW is replaced by the 2.0 kW clamp: Fox ESS 2.1 + 2.0 = 4.1 kW (−2.9 exported, −0.8 charged).
  assert.deepEqual(powers("foxess_modbus", {}, config), { solar: 4100, grid: -2900, battery: -800, home: 400 });
  const card = newCard(makeHass(), { integration: "foxess_modbus", ...config });
  // Energy-today still comes from APsystems, so the produced total is unchanged (25.3 kWh).
  assert.equal(Math.round(card._today().produced * 10) / 10, 25.3);
  const html = card.shadowRoot.innerHTML;
  assert.match(html, /APsystems/);
  assert.match(html, /data-entity="sensor\.foxess_ct2_meter"/);
});

test("the illustrated header shows the flows, follows the night and the status, and can be turned off", () => {
  const day = newCard(makeHass({ ...states, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: {} } })).shadowRoot.innerHTML;
  assert.match(day, /class="banner"/);
  assert.match(day, /ec-scene producing/);
  assert.match(day, /stroke:var\(--ec-solar\)/);
  assert.match(day, /type-icon active/);
  const sunDown = makeHass({ ...states, "sun.sun": { entity_id: "sun.sun", state: "below_horizon", attributes: {} } });
  assert.match(newCard(sunDown).shadowRoot.innerHTML, /class="banner"/, "light theme after sunset: day");
  sunDown.themes = { darkMode: true };
  assert.match(newCard(sunDown).shadowRoot.innerHTML, /class="banner night"/, "dark theme after sunset: night");
  assert.match(newCard(makeHass(), { illustration_theme: "night" }).shadowRoot.innerHTML, /class="banner night"/);
  const sunUp = makeHass({ ...states, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: {} } });
  sunUp.themes = { darkMode: true };
  assert.match(newCard(sunUp).shadowRoot.innerHTML, /class="banner night"/, "dark theme while the sun is up: night");
  assert.match(newCard(sunUp, { illustration_theme: "day" }).shadowRoot.innerHTML, /class="banner"/);
  const out = newCard(makeHass(withOverrides(outage)), { integration: "powerwall" }).shadowRoot.innerHTML;
  assert.match(out, /ec-pylon down/);
  assert.match(out, /type-icon crit/);
  // Two cards on a page: their gradients' ids differ.
  const ids = [newCard(makeHass()), newCard(makeHass())].map((c) => c.shadowRoot.innerHTML.match(/id="(ec-glow-\d+)"/)[1]);
  assert.notEqual(ids[0], ids[1]);
  const classic = newCard(makeHass(), { illustration: false }).shadowRoot.innerHTML;
  assert.doesNotMatch(classic, /class="banner/);
  assert.match(classic, /class="header"/);
});

test("last 7 days: the days are Home Assistant's, whatever the browser's time zone", async () => {
  // Midnight in Tokyo (UTC+9) and New York (UTC-5 / -4 with DST), whatever the zone the tests run in.
  assert.equal(ec.midnightOf("Asia/Tokyo", 2026, 11, 20), Date.UTC(2026, 10, 19, 15));
  assert.equal(ec.midnightOf("America/New_York", 2026, 11, 20), Date.UTC(2026, 10, 20, 5));
  assert.equal(ec.midnightOf("America/New_York", 2026, 3, 8), Date.UTC(2026, 2, 8, 5));
  assert.equal(ec.midnightOf("America/New_York", 2026, 3, 9), Date.UTC(2026, 2, 9, 4));
  assert.equal(ec.midnightOf("Asia/Tokyo", 2026, 12, 32), Date.UTC(2026, 11, 31, 15));
  assert.equal(ec.dayOf(Date.UTC(2026, 10, 19, 16), "Asia/Tokyo"), Date.UTC(2026, 10, 19, 15));
  const hass = makeHass();
  hass.config = { ...(hass.config || {}), time_zone: "Asia/Tokyo" };
  const calls = [];
  hass.callWS = (msg) => {
    calls.push(msg);
    const start = Date.parse(msg.start_time);
    const out = {};
    // The recorder's daily buckets start at Tokyo's midnight.
    for (const id of msg.statistic_ids) out[id] = Array.from({ length: 7 }, (_, i) => ({ start: start + i * 86400000, change: i + 1 }));
    return Promise.resolve(out);
  };
  const card = newCard(hass);
  await new Promise((r) => setTimeout(r, 10));
  const start = Date.parse(calls[0].start_time);
  const w = ec.wall(start, "Asia/Tokyo");
  assert.deepEqual([w.h, w.mi], [0, 0]);
  // Each bucket on its own day: 1 + 2 + … + 7 kWh produced.
  assert.match(card.shadowRoot.innerHTML, /28\.0 kWh/);
});

test("last 7 days: a failed query is tried again after 5 minutes, not an hour", async () => {
  const hass = makeHass();
  let n = 0;
  hass.callWS = () => {
    n++;
    return Promise.reject(new Error("recorder down"));
  };
  const card = newCard(hass);
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(n, 1);
  card._weekAt -= 4 * 60000;
  card._fetchWeek();
  assert.equal(n, 1);
  card._weekAt -= 2 * 60000;
  card._fetchWeek();
  assert.equal(n, 2);
});

test("logos: a logo of the built card comes from the preloaded set, any other src is used as it is", () => {
  const img = () => {
    const attrs = {};
    return { attrs, style: {}, setAttribute: (k, v) => (attrs[k] = v) };
  };
  const direct = img();
  ec.setLogo(direct, "data:image/png;base64,AAAA");
  assert.equal(direct.attrs.src, "data:image/png;base64,AAAA");
  ec.window.ENERGY_CARD_LOGOS = { sma: "data:image/png;base64,SMA" };
  const sma = img();
  ec.setLogo(sma, "logo:sma");
  assert.equal(sma.attrs.src, "data:image/png;base64,SMA");
  // Not loaded and no file to fetch it from (no script URL): hidden rather than an alt text in the badge.
  const fox = img();
  ec.setLogo(fox, "logo:foxess");
  assert.equal(fox.attrs.src, undefined);
  assert.equal(fox.style.visibility, "hidden");
  delete ec.window.ENERGY_CARD_LOGOS;
});

test("a Linky's apparent power (VA) gives the grid, never the production", () => {
  const st = (state, unit) => ({ state, attributes: { unit_of_measurement: unit } });
  const hass = { states: { "sensor.kit": st("400", "W"), "sensor.linky": st("1100", "VA"), "sensor.linky_inj": st("0", "VA"), "sensor.kit_va": st("400", "VA") } };
  const sys = { roles: { solar: "sensor.kit", grid_import: "sensor.linky", grid_export: "sensor.linky_inj" }, sign: {} };
  assert.deepEqual(plain(ec.powersOf(hass, sys, {})), { solar: 400, grid: 1100, battery: null, home: 1500 });
  const va = { roles: { solar: "sensor.kit_va", grid_import: "sensor.linky" }, sign: {} };
  assert.equal(ec.powersOf(hass, va, {}).solar, null);
});
