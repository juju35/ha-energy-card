// ---------------------------------------------------------------------------
// Power flow
// ---------------------------------------------------------------------------
import { FLOW_MIN_W } from "./brands-integrations.js";
import { levelClass, valid, watts } from "./helpers.js";
import { sumOf } from "./forecast-savings.js";

/**
 * Live powers of a system, in watts: solar (≥ 0), grid (+ import / − export), battery (+ discharge / − charge), home
 * (≥ 0), each null when unknown. The missing one of grid and home is worked out from the others.
 */
export const powersOf = (hass, sys, config) => {
  const r = sys.roles;
  const s = (role) => hass.states[r[role]];
  const signed = (role, dirRole, negWord, invert, meter) => {
    let v = watts(s(role), meter);
    if (v !== null) {
      v *= (sys.sign[role] ?? 1) * (invert ? -1 : 1);
      const dir = s(dirRole);
      if (valid(dir)) v = Math.abs(v) * (String(dir.state).toLowerCase().startsWith(negWord) ? -1 : 1);
      return v;
    }
    return null;
  };
  const pair = (plus, minus, meter) => {
    const a = watts(s(plus), meter);
    const b = watts(s(minus), meter);
    return a === null && b === null ? null : Math.abs(a ?? 0) - Math.abs(b ?? 0);
  };
  // An integration with no total of its own (EcoFlow, Zendure): its solar is the sum of its panel inputs.
  const own = r.solar ? watts(s("solar")) : sumOf((sys.strings || []).map((id) => watts(hass.states[id])));
  const solarW = sumOf([own, ...(sys.extra || []).map((x) => watts(hass.states[x.solar]))]);
  const solar = solarW === null ? null : Math.max(0, solarW);
  let grid = signed("grid", "grid_dir", "export", config.invert_grid, true);
  if (grid === null) grid = pair("grid_import", "grid_export", true);
  let battery = signed("battery", "battery_dir", "charg", config.invert_battery);
  if (battery === null) battery = pair("battery_discharge", "battery_charge");
  const homeW = watts(s("home"));
  // With other sources, the main inverter's own load reading misses what they produce: the home is what the balance
  // at the grid meter gives.
  let home = homeW === null || (sys.extra?.length && grid !== null) ? null : Math.abs(homeW);
  if (home === null && grid !== null) home = Math.max(0, (solar ?? 0) + grid + (battery ?? 0));
  if (grid === null && home !== null) grid = home - (solar ?? 0) - (battery ?? 0);
  return { solar, grid, battery, home };
};

/**
 * Split of the powers into the flows between the nodes: the sun serves the home first, then charges the battery,
 * and exports what is left; the grid covers the rest of the home and of the charge; the battery serves the home
 * (and exports beyond what the sun exports).
 */
export const flowsOf = ({ solar, grid, battery, home }) => {
  const S = solar ?? 0;
  const imp = Math.max(0, grid ?? 0);
  const exp = Math.max(0, -(grid ?? 0));
  const charge = Math.max(0, -(battery ?? 0));
  const discharge = Math.max(0, battery ?? 0);
  const solarToGrid = Math.min(S, exp);
  const solarToBattery = Math.min(S - solarToGrid, charge);
  const solarToHome = Math.max(0, Math.min(S - solarToGrid - solarToBattery, home ?? Number.POSITIVE_INFINITY));
  const gridToBattery = Math.max(0, Math.min(imp, charge - solarToBattery));
  const gridToHome = Math.max(0, imp - gridToBattery);
  const batteryToGrid = Math.max(0, Math.min(discharge, exp - solarToGrid));
  const batteryToHome = Math.max(0, discharge - batteryToGrid);
  return { solarToHome, solarToBattery, solarToGrid, gridToHome, gridToBattery, batteryToHome, batteryToGrid };
};

// Duration of one dot step along a flow: the more power, the faster. Every duration divides 3 s, so that a 3 s
// recording (README animations) loops without a jump.
export const flowSpeed = (w) => (w >= 3000 ? 0.75 : w >= 1000 ? 1 : w >= 300 ? 1.5 : 3);

// ---------------------------------------------------------------------------
// The illustrated header ("banner"): the title on the sky at the left, and at the right a house with solar panels
// on its roof, its home battery and the grid's pylon, linked by the live power flows (the colors of the flow
// diagram), over a 10 px lawn strip edge to edge. The sun (or the moon at night) feeds the panels while they
// produce. Drawn in a 200 × 80 picture anchored at the bottom right of the banner, above the strip.
// ---------------------------------------------------------------------------


// Sky positions of the stars (night).
export const EC_STARS = [[212, 12, 0.6], [222, 30, 0.5], [251, 8, 0.9], [279, 22, 0.6], [305, 7, 0.7], [338, 18, 0.8], [362, 30, 0.6], [392, 6, 0.8], [416, 24, 0.7]];

// The width of an element's whole text in fractional pixels, even while it is cut with an ellipsis (0 when hidden).
export const textWidth = (el) => {
  if (!el?.getClientRects?.().length || typeof document.createRange !== "function") return 0;
  const range = document.createRange();
  range.selectNodeContents(el);
  return range.getBoundingClientRect().width;
};

// Night picture: forced by illustration_theme, else Home Assistant's dark theme alone (a light theme keeps the day
// picture after sunset).
export const ecIsNight = (hass, config) => {
  const theme = config.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// One flow of the picture, drawn from where the power comes from to where it goes; `w` sets its speed.
export const ecFlow = (d, color, w) => `<path class="ec-flow" d="${d}" style="stroke:var(--ec-${color});animation-duration:${flowSpeed(w)}s"/>`;

// The sun or the moon, and a cloud: flat, without ids, so that two cards on a page never share one.
const skyCloud = (x, y, s, night, grey = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${grey ? (night ? "#46566d" : "#8b9aab") : night ? "#53678a" : "#fff"}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `<path d="M-22 5q3 2.6 6 2.6h42q3 0 4.4 -2.8M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6" fill="none" stroke="${grey ? (night ? "#2c394e" : "#66778b") : night ? "#33456a" : "#b7cfe6"}" stroke-width="1.5" stroke-linecap="round" opacity=".8"/></g>`;

// The picture, 230 × 80 (x 200 to 430): the house with its solar roof on the hills, the battery at its side, the pylon at the
// right. `s`: { solar, flows, hasBattery, hasGrid, soc, batteryState, gridDown, error, balcony, night }. `balcony`
// (plug-and-play solar): a building, its panels on the balcony's rail. A grid outage brings a storm.
export const ecSceneSvg = (s) => {
  const night = s.night;
  const k = (day, dark) => (night ? dark : day);
  const f = s.flows;
  const producing = s.solar !== null && s.solar >= FLOW_MIN_W;
  const stars = night ? `<g fill="#fff">${EC_STARS.map(([x, y, r], i) => `<circle class="ec-star${i % 3 ? "" : " tw"}" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>` : "";
  const flows = [];
  if (producing && !s.error) flows.push(ecFlow(s.balcony ? "M236 20Q268 4 300 19" : "M236 20Q290 12 326 39", "solar", s.solar));
  const toBattery = (f.solarToBattery || 0) + (f.gridToBattery || 0);
  const fromBattery = (f.batteryToHome || 0) + (f.batteryToGrid || 0);
  // The battery stands at the house's side, further right beside the wider building.
  const bx = s.balcony ? 376 : 364;
  if (s.hasBattery && toBattery >= FLOW_MIN_W) flows.push(ecFlow(`M${bx - 17} 68H${bx}`, "charge", toBattery));
  else if (s.hasBattery && fromBattery >= FLOW_MIN_W) flows.push(ecFlow(`M${bx} 68H${bx - 17}`, "battery", fromBattery));
  const imp = (f.gridToHome || 0) + (f.gridToBattery || 0);
  const exp = (f.solarToGrid || 0) + (f.batteryToGrid || 0);
  if (s.hasGrid && !s.gridDown && imp >= FLOW_MIN_W) flows.push(ecFlow(s.balcony ? "M396 38Q384 48 368 49" : "M392 40Q376 52 352 51", "grid", imp));
  else if (s.hasGrid && !s.gridDown && exp >= FLOW_MIN_W) flows.push(ecFlow(s.balcony ? "M368 49Q384 48 396 38" : "M352 51Q376 52 392 40", "export", exp));
  const level = 15 * (s.soc === null ? 0.6 : s.soc / 100);
  const battery = s.hasBattery
    ? `<g class="ec-batt ${s.batteryState}" transform="translate(${bx} 53)"><rect class="ec-batt-cap" x="5" y="-2" width="5" height="3" rx=".8"/><rect class="ec-batt-body" width="15" height="26" rx="2.5"/><rect class="ec-batt-in" x="3" y="4" width="9" height="15" rx="1.5"/><rect class="ec-batt-lvl ${levelClass(s.soc)}" x="3" y="${(19 - level).toFixed(2)}" width="9" height="${level.toFixed(2)}" rx="1.5"/><circle class="ec-batt-lvl ${levelClass(s.soc)}" cx="7.5" cy="22.4" r="1.1"/></g>`
    : "";
  const pylon = s.hasGrid
    ? `<g class="ec-pylon${s.gridDown ? " down" : ""}"><g class="ec-mast"><g transform="translate(404 80) scale(0.98)" stroke="${k("#6f7f91", "#8b9bb0")}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-8 0L-2.5 -44L0 -56L2.5 -44L8 0" stroke-width="1.7"/><path d="M-7 -8L5 -22M7 -8L-5 -22M-5 -22L3.6 -34M5 -22L-3.6 -34M-3.6 -34L2.5 -44M3.6 -34L-2.5 -44M-6 -15H6" stroke-width="1"/><path d="M-15 -43H15M-12 -33H12M-15 -43L-2 -48M15 -43L2 -48" stroke-width="1.5"/><path d="M-14 -43v4M14 -43v4M-11 -33v4M11 -33v4" stroke="${k("#3f8fb5", "#c4d0de")}" stroke-width="1.8"/></g></g>${
        s.gridDown ? '<path d="M389 37q-8 4 -8 14M430 30Q418 36 419 47" fill="none" stroke="#8b98a8" stroke-width="1.5" stroke-linecap="round"/><g class="ec-cut"><circle cx="404" cy="56" r="10" fill="#fff" stroke="#e5383b" stroke-width="2"/><path d="M400 52l8 8M408 52l-8 8" stroke="#e5383b" stroke-width="2.6" stroke-linecap="round"/></g>' : ""
      }</g>`
    : "";
  const alert = s.error ? '<g class="ec-alert" transform="translate(330 8) scale(1.6)"><path d="M0 12 L7 0 L14 12Z"/><path class="mark" d="M7 4v4.2M7 9.6v.6"/></g>' : "";
  const orb = night
    ? '<circle class="ec-halo" cx="228" cy="18" r="13" fill="#dfe8ff" opacity=".16"/><circle cx="228" cy="18" r="6" fill="#f1ecd2"/><circle cx="226" cy="16.5" r="1.4" fill="#d6cfae"/><circle cx="230" cy="19.6" r="1.7" fill="#d6cfae"/>'
    : '<circle class="ec-halo" cx="228" cy="18" r="14" fill="#ffd257"/><circle cx="228" cy="18" r="7.5" fill="#ffb91f"/><circle cx="226" cy="16" r="3.4" fill="#ffd96a" opacity=".8"/>';
  // A storm hides the sun or the moon and throws a flash.
  const sky = s.gridDown
    ? `<g class="ec-cloud">${skyCloud(238, 17, 0.9, night, true)}${skyCloud(300, 14, 0.8, night, true)}${skyCloud(404, 12, 0.8, night, true)}</g><path class="ec-flash" d="M258 26l-8 13h6l-4 11l12 -15h-7l5 -9Z" fill="#ffd257"/>`
    : `${orb}<g class="ec-cloud">${s.balcony ? skyCloud(270, 32, 0.5, night) : skyCloud(354, 17, 0.7, night)}${s.balcony ? "" : skyCloud(406, 14, 0.5, night)}</g>`;
  const home = s.balcony
    ? `<g class="ec-house"><rect x="286" y="0" width="88" height="80" fill="${k("#f4d6af", "#5c4d3c")}"/>
      <rect x="294" y="2" width="18" height="24" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.5" stroke="${k("#fff", "#a5b0bd")}" stroke-width="1.8"/>
      <path d="M303 2v24" stroke="${k("#fff", "#a5b0bd")}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="324" y="0" width="40" height="30" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.5" stroke="${k("#fff", "#a5b0bd")}" stroke-width="1.8"/>
      <path d="M344 0v30" stroke="${k("#fff", "#a5b0bd")}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect class="ec-rail" x="290" y="28" width="80" height="3.5" fill="${k("#b9a58a", "#3b3226")}" rx="1"/>
      <path d="M292 13V28M368 13V28M292 13H368" stroke="${k("#59636f", "#aeb8c4")}" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="293" y="14" width="25" height="15" fill="${k("#205ecc", "#193e87")}" rx="1" stroke="#cfe0ff" stroke-width=".9"/>
      <path d="M301.3 14v15M309.6 14v15M293 21.5h25" stroke="#9fc0ff" stroke-width="0.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="318" y="14" width="25" height="15" fill="${k("#205ecc", "#193e87")}" rx="1" stroke="#cfe0ff" stroke-width=".9"/>
      <path d="M326.3 14v15M334.6 14v15M318 21.5h25" stroke="#9fc0ff" stroke-width="0.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="343" y="14" width="25" height="15" fill="${k("#205ecc", "#193e87")}" rx="1" stroke="#cfe0ff" stroke-width=".9"/>
      <path d="M351.3 14v15M359.6 14v15M343 21.5h25" stroke="#9fc0ff" stroke-width="0.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="294" y="42" width="18" height="22" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.5" stroke="${k("#fff", "#a5b0bd")}" stroke-width="1.8"/>
      <rect x="330" y="42" width="20" height="38" fill="${k("#3f8f86", "#28584f")}" rx="1"/>
      <rect x="334" y="47" width="12" height="12" fill="${k("#bfe2f7", "#ffd86b")}" rx="0.5"/>
      <circle cx="347" cy="64" r="1.2" fill="#ffd257"/>
      <rect x="357" y="44" width="10" height="14" fill="#fff" rx="1.5" stroke="#8b98a8"/>
      <g transform="translate(362 51) scale(0.7)"><path d="M1.5 -7l-6 8h4l-1.5 6l6.5 -8.5h-4.2Z" fill="#ffb400"/></g>
      <path d="M366 30V44" stroke="#ff9f1a" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect class="ec-glint" x="294" y="14" width="4" height="15"/></g>`
    : `<g class="ec-house"><g transform="translate(242.06 19.28) scale(0.09)"><ellipse cx="863" cy="692" rx="470" ry="16" fill="#0b2239" opacity=".22"/><path d="M445 350L638 190L820 350V690H445Z" fill="${k("#446488", "#2b425e")}"/><path d="M820 345H1285V690H820Z" fill="${k("#3c597a", "#253953")}"/><path d="M820 345H1285V378H820Z" fill="#0c1f38" opacity=".3"/><path d="M445 420h375M445 480h375M445 560h375M445 620h375M820 420h465M820 560h465M820 620h465" stroke="#0c1f38" stroke-width="3" opacity=".13"/><path d="M676 82H772V190H730L676 160Z" fill="${k("#a4a4a4", "#767c86")}"/><rect x="661" y="45" width="126" height="38" rx="7" fill="${k("#a6a6a6", "#767c86")}"/><path d="M638 160H1085L1312 345V356H832Z" fill="${k("#fb5822", "#a63b16")}"/><path d="M700 212h440M765 270h447M812 322h465" stroke="#5c1500" stroke-width="3" opacity=".14"/><path d="M830 342H1312V357H830Z" fill="${k("#dd3a10", "#7a270b")}"/><path d="M414 345L638 163L834 340V357H820L638 197L446 357H414Z" fill="${k("#fb5822", "#a63b16")}"/><path d="M416 344L638 164L832 341" stroke="${k("#ff9a4a", "#d0662f")}" stroke-width="6" fill="none"/><path d="M756 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M820 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M948 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M1012 197h62l60 103h-62Z" fill="${k("#1a5acd", "#16387a")}" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="5"/><path d="M786 249H913M978 249H1105" stroke="${k("#cfe0ff", "#5b7fc0")}" stroke-width="4"/><circle cx="638" cy="286" r="25" fill="#ffe27a" stroke="#5a7796" stroke-width="5"/><rect x="531" y="412" width="210" height="138" rx="4" fill="${k("#a5680f", "#7a4b0b")}"/><rect x="543" y="423" width="85" height="118" fill="#ffe575"/><rect x="644" y="423" width="85" height="118" fill="#ffe575"/><path d="M543 482H729" stroke="${k("#a5680f", "#7a4b0b")}" stroke-width="5"/><path d="M555 536L616 440M656 536L719 440" stroke="#fff" stroke-width="9" opacity="0.4"/><rect x="1057" y="412" width="178" height="138" rx="4" fill="${k("#a5680f", "#7a4b0b")}"/><rect x="1069" y="423" width="69" height="118" fill="#ffe575"/><rect x="1154" y="423" width="69" height="118" fill="#ffe575"/><path d="M1069 482H1223" stroke="${k("#a5680f", "#7a4b0b")}" stroke-width="5"/><path d="M1081 536L1126 440M1166 536L1213 440" stroke="#fff" stroke-width="9" opacity="0.4"/><path d="M880 414H1010V668H880Z" fill="#1b3350"/><rect x="882" y="420" width="112" height="250" fill="#ffd45a" opacity="0.13"/><rect x="917" y="465" width="42" height="44" fill="#ffe680"/><circle cx="894" cy="556" r="8" fill="#e6c25a"/><rect x="855" y="669" width="177" height="21" rx="3" fill="#8593a3"/></g>
      <path class="ec-glint" d="M310 37h4l5.4 9.3h-4Z"/></g>`;
  return `<svg class="ec-scene${producing ? " producing" : ""}" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    ${stars}${sky}
    <path d="M0 74Q70 62 140 68T268 56T372 58T430 52V90H0Z" fill="${k("#b2daa4", "#214250")}"/>
    <path d="M0 82Q110 74 200 76T330 70T430 73V90H0Z" fill="${k("#85c366", "#1e4536")}"/>
    <g transform="translate(262 80) scale(0.85)"><ellipse cx="0" cy="0" rx="13" ry="2" fill="#0b2239" opacity=".2"/><path d="M-1.8 0L-1.2 -17H1.2L1.8 0Z" fill="${k("#6e4027", "#4a3020")}"/><g fill="${k("#8cbf34", "#305b3d")}"><circle cx="-8" cy="-22" r="8"/><circle cx="8" cy="-21" r="8.5"/><circle cx="-4" cy="-31" r="9"/><circle cx="6" cy="-32" r="8"/><circle cx="0" cy="-24" r="9"/></g><path d="M0 -14V-28M0 -20L-5 -25M0 -22L5 -27" stroke="${k("#6e4027", "#4a3020")}" stroke-width="1.3" stroke-linecap="round"/><g fill="none" stroke="${k("#d3ea7a", "#5c8f60")}" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M-10 -34a7 7 0 0 1 5 -4.5M3 -38a6 6 0 0 1 6 0M-14 -25a6 6 0 0 1 2 -3"/></g></g>
    ${pylon}${home}
    <g transform="translate(280 80) scale(0.7)" fill="${k("#73b22f", "#2b5539")}"><circle cx="-6" cy="-3.5" r="4.5"/><circle cx="0" cy="-6" r="5.5"/><circle cx="6.5" cy="-4" r="5"/><rect x="-10.5" y="-4" width="22" height="4" rx="2"/></g>
    ${battery}${flows.join("")}${alert}
  </svg>`;
};

// The banner's colors and animations, day and night.
export const EC_SCENE_STYLE = `
  .banner { position: relative; overflow: hidden; height: 90px; --ec-g: 10px; --ec-scene-w: min(calc((90px - var(--ec-g)) * 2.5), 38%);
            color: #0d2a45; background: linear-gradient(90deg, #f1f8ff 0%, #e2f1fd 34%, #b9def8 70%, #9fd0f3 100%); }
  .banner.night { color: #fff; background: linear-gradient(90deg, #1b2f52 0%, #15284a 36%, #0f1f3d 72%, #0a1830 100%); }
  .ec-scene { position: absolute; right: 0; bottom: var(--ec-g); height: calc(100% - var(--ec-g)); width: 230px; overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
  .ec-ground { position: absolute; left: 0; right: 0; bottom: 0; height: var(--ec-g);
               background: repeating-linear-gradient(90deg, #5aa83d 0 22px, #6cbb4c 22px 44px); }
  .night .ec-ground { background: repeating-linear-gradient(90deg, #1f4a2a 0 22px, #245433 22px 44px); }
  .htext { position: absolute; z-index: 1; left: 0; top: 0; bottom: var(--ec-g); right: var(--ec-scene-w); padding: 6px 8px 6px 12px;
           display: flex; align-items: center; gap: 10px; min-width: 0; box-sizing: border-box; }
  .htext .titles { display: flex; flex-direction: column; gap: 2px; }
  .banner .type-icon { background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px rgba(47,128,237,.18); }
  .banner.night .type-icon { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .banner .type-icon .logo { background: #fff; box-shadow: 0 0 0 1px rgba(13,42,69,.16), 0 1px 3px rgba(13,42,69,.18); }
  .banner .name { font-weight: 500; }
  .banner .sub { color: #3b5b78; }
  .banner.night .sub { color: rgba(255,255,255,.78); }
  .banner .chip { line-height: 16px; background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
  .banner.night .chip { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
  .banner .zoom { color: #33506b; background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7);
                  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
  .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .banner .zoom:hover { background: rgba(255,255,255,.75); }
  .banner.night .zoom:hover { background: rgba(255,255,255,.22); }
  /* Narrow card: no room for the picture beside the text, the sky and the lawn stay. */
  @container (max-width: 300px) { .ec-scene { display: none; } .htext { right: 36px; } }
  .ec-halo { opacity: .28; } .night .ec-halo { opacity: .16; }
  .producing .ec-halo { animation: ec-halo-pulse 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .ec-cloud { animation: ec-drift 4s ease-in-out infinite alternate; }
  .ec-star { opacity: .8; } .ec-star.tw { animation: ec-twinkle 3s ease-in-out infinite alternate; }
  .ec-glint { fill: #fff; opacity: 0; }
  .producing .ec-glint { animation: ec-glint 3s ease-in-out infinite; }
  .ec-batt-body { fill: #f4f6f8; stroke: #b9c4d0; } .night .ec-batt-body { fill: #aeb8c6; stroke: #79859a; }
  .ec-batt-cap { fill: #9aa3ae; }
  .ec-batt-in { fill: #dbe2e9; } .night .ec-batt-in { fill: #3b475a; }
  .ec-batt-lvl { fill: var(--c, var(--ec-ok)); }
  .ec-batt.charging .ec-batt-lvl { animation: ec-blink 1.5s ease-in-out infinite; }
  .ec-pylon.down .ec-mast { opacity: .55; } .ec-cut, .ec-flash { animation: ec-blink 1.6s ease-in-out infinite; }
  .ec-flow { fill: none; stroke-width: 2.4; stroke-linecap: round; stroke-dasharray: 0 5; animation: ec-dots linear infinite; }
  .ec-alert path { fill: var(--ec-crit); } .ec-alert .mark { fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }
  .ec-alert { animation: ec-blink 1.2s ease-in-out infinite; }
  @keyframes ec-dots { to { stroke-dashoffset: -10; } }
  @keyframes ec-halo-pulse { 0%, 100% { opacity: .2; transform: scale(1); } 50% { opacity: .45; transform: scale(1.18); } }
  @keyframes ec-drift { to { transform: translateX(4px); } }
  @keyframes ec-twinkle { from { opacity: .3; } to { opacity: 1; } }
  @keyframes ec-glint { 0%, 55% { opacity: 0; transform: translateX(0); } 70% { opacity: .55; } 85%, 100% { opacity: 0; transform: translateX(24px); } }
  @keyframes ec-blink { 50% { opacity: .45; } }
`;

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".ec-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
