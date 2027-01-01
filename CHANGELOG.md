# Changelog

## 1.12.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.11.1 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.11.0 - 2026-12-22

### Features
- The illustrated header is redrawn: a house with its solar roof on the hills, the battery at its side with its level, a pylon, and larger flows between them. Balcony solar gets a building with the panels on the balcony's rail and their micro-inverter.
- A grid outage brings a storm, fallen lines and a red cross on the pylon; an inverter fault stops the solar flow under the warning sign. The flows, their colours and speeds, the glinting panels and the charging battery are kept.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.10.0 - 2026-12-13

### Features
- **Hoymiles Cloud**: the [Hoymiles Cloud](https://github.com/Philra94/homeassistant-hoymiles-cloud) integration (`hoymiles_cloud`, S-Miles cloud) is discovered like any other, under the Hoymiles brand — for micro-inverters only reachable through the S-Miles app (no DTU, local port closed by a firmware update) and HYT hybrids. The station's PV power, battery power (signed by its flow direction when the cloud gives it unsigned) and level, today's production, grid import and export and battery charge and discharge are read, and each panel input with `show_strings` (each micro-inverter's, not the station's copy of them); its grid (total and per phase) and load powers, of undocumented sign, are left to `entities` (a Linky, say), and none of its other sensors is guessed from its name — its entity ids start with the station's name.

## 1.9.0 - 2026-12-13

### Features
- **Linky meter (ZLinky TIC)**: the grid's power sensors (`grid`, `grid_import`, `grid_export`) in VA or kVA — the apparent power of a meter that gives no active power, such as a Linky read by a ZLinky TIC — are read as watts instead of being ignored (the other roles still take W, kW or MW only), so they can give the grid of a plug-and-play kit (`entities: { grid_import, grid_export }`); the visual editor's grid field lists apparent power sensors too. The README shows a Hoymiles kit with a Linky, its daily utility meters for today's import and export, and the savings.

## 1.8.7 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load is fetched again a few times, with a growing delay.
- **Outlined buttons, as in the other ha-\* cards**: the Cancel and confirmation buttons of the switch popup are no longer filled — an outline on a see-through face, tinted lightly on hover; the confirmation is outlined in the accent color.

## 1.8.6 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.

## 1.8.5 - 2026-11-27

### Fixes
- Updates of Home Assistant no longer rewrite the whole card: it is brought up to date in place, so the page no longer jumps under you, the animations no longer start over and the focus, hover and inner scroll stay.

## 1.8.4 - 2026-11-27

### Fixes
- Idle states use the theme's secondary text colour (`--secondary-text-color`), like every ha-* card.

## 1.8.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/` (entry `src/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.8.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.8.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.8.0 - 2026-11-22

### Features
- Plug-and-play solar: Hoymiles Wi-Fi, EcoFlow Cloud, Anker Solix, Zendure, Marstek Local API and Beem Energy are supported like any other integration, with their brand logo and colour; their panels hang on the balcony of the header's house and on the power flow, and their switches and selects (zero feed-in, grid charging, work mode…) appear in the options.
- Forecast: a new section shows today's production against the Forecast.Solar, Solcast or Open-Meteo Solar Forecast forecast ("18.4 of 24.6 kWh"), with a mark for what was expected by now, the gap ahead or behind, what is still to come and tomorrow's forecast (`show_forecast`, `forecast`); the compact mini card shows "18.4 / 24.6 kWh forecast" in its subtitle.
- Savings: once `price_buy` or `price_sell` is set, a new section values today's self-consumed solar (never more than the home consumed) and the export (EDF OA feed-in tariff), this month and this year from the recorder's monthly statistics (past days at `price_buy`, or at the year's average Tempo price), and the payback of the installation over the last 12 months once 90 days of statistics are in (`system_cost`); with an EDF Tempo colour sensor (`tempo`, `tempo_prices`), today's price and a banner on red days. `price_buy`, `price_sell` and `tempo_prices` are YAML-only.
- Forecast: the planes of Forecast.Solar (one device each) add up; a balcony kit gets no forecast unless `forecast` is set, the home's forecast being its roof's.
- A card without `integration` now picks a roof system before a balcony kit as complete: on a home with both, such a card may show another system after the update — set `integration` to keep the one it showed.
- Marstek's grid is its documented `grid_power`; Hoymiles' phase total and Beem's grid and battery powers, of undocumented meaning or sign, are not read (set them with `entities`).

## 1.7.2 - 2026-11-20

### Fixes
- Last 7 days: a day picked in the week chart is dropped when the card leaves the page (another view, a conditional card hidden), like the folded sections and the popup, so the card comes back showing the week's totals.
- Last 7 days: the days are those of Home Assistant's time zone, as the recorder's daily statistics are, instead of the browser's: away from home (or with a browser set to another zone), each bar now holds its own day and the day names match.
- Visual editor: on a card without `integration`, the system the form shows (the one the card picks by itself) is no longer written to the YAML by the first change of another option.
- Last 7 days: a query that failed (recorder busy, connection lost) is tried again after 5 minutes instead of an hour.

### Performance
- The brand logos are no longer inlined in the card: each is in its own file next to it (`energy-card.logo.<brand>.js`) and only the logo of the integration shown is downloaded — the bundle goes from 172.5 KB to 125.5 KB.
- The roles guessed from the integration's unmapped sensors are guessed again only when one of those sensors changes, not on every state change of the home.

## 1.7.1 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.7.0 - 2026-11-17

### Features
- Animated illustrated header on the full and mini cards (90 px): a house with solar panels on its roof, its home battery (filled to its level) and the grid's pylon, linked by the live power flows in the flow diagram's colors, with the sun feeding the panels while they produce, the moon and lit windows at night, and a lawn strip at the bottom. The grid crossed out on an outage, an alert sign on an inverter error. Night after sunset (`sun.sun`) or with the dark theme, forced by `illustration_theme: day | night`; `illustration: false` keeps the classic header. Both options are in the visual editors.
- The header icon (now `mdi:flash`, with the integration's logo badge) is colored by the status: producing, battery in use, idle, low battery, error or grid outage.
- Status pill on the title line, right after the title, in the header icon's colour, only when the whole title and its whole label fit there, otherwise on its own line under the subtitle (then kept to one line), and only its dot when even that does not fit in the banner or the card is 200 px wide or less (measured on the rendered card, so that it fits in every language); the power that sat beside it now leads the subtitle. The mini card's detail button is a 24 px round glass button in the top right corner of the header.
- Night picture with the dark theme even while the sun is up
- No repeated power: where the flow diagram shows the live powers (full card, expanded mini card), the subtitle starts with today's production instead of repeating the solar power; the compact mini card keeps the live power in its subtitle.

## 1.6.0 - 2026-11-15

### Features
- A `solar_sources` integration entry can now take a `power` sensor, read as its real-time production instead of the integration's own, and an `energy` sensor for its energy-today. When an integration's instantaneous reading is wrong or too slow (a total off by a factor, a value refreshing only every few minutes), a CT clamp gives an accurate, real-time figure while the integration keeps naming the source and providing the rest. The main integration takes the same override through `entities: { solar: … }` (asked in #22).

## 1.5.0 - 2026-11-15

### Features
- `solar_sources` entries can now be a single power sensor, not only another integration: an entity id, or `{entity, name, energy}` with an optional energy-today sensor. This adds a second inverter measured by a clamp of the main one to the production — a Fox ESS CT2 meter reading AC-coupled APsystems micro-inverters, say (asked in #20).

### Fixes
- A CT2 clamp (Fox ESS's `ct2_meter`…) is no longer read as a grid meter by the name fallbacks: it measures a second source, so it carries no role of its own and is added to the production with `solar_sources`.

## 1.4.0 - 2026-11-14

### Features
- [APsystems ECU Reader](https://github.com/HAEdwin/homeassistant-apsystems_ecu_reader) (`apsystems_ecu_reader`), [APsystems Modbus](https://github.com/christianvaes/homeassistant-apsystems_modbus) (`apsystems_modbus`) and [Fox ESS Modbus](https://github.com/nathanmarlor/foxess_modbus) (`foxess_modbus`) are supported, with the Fox ESS logo (asked in juju35/ha-public-transport#4).
- `solar_sources`: the production of other integrations adds to the card's (micro-inverters next to a hybrid inverter); the home and today's consumption then come from the balance at the grid meter, and a new *Production by source* section (`show_sources`, foldable as `sources`) lists each source.
- `show_strings`: the power of each PV string or micro-inverter channel under its source.
- Without `integration`, the cards show the most complete integration (production, grid, home and battery) rather than the first by name.

## 1.3.2 - 2026-11-14

### Fixes
- Mini card visual editor: it now offers the full card's options that its detail view uses (title and subtitle, sections, controls, folded sections, signs and entities), not only the detail button.
- Visual editor: the folded sections can include *Last 7 days* (`week`), as in YAML.

## 1.3.1 - 2026-11-13

### Fixes
- Folding back on a tap elsewhere now works on iOS (Safari and the companion app): a tap on something that is not clickable sent no click to the page, so the unfolded sections, the confirmation and the detailed view of the mini card stayed open. The press and the release are caught instead; a slider dragged out of the card and a scroll do not fold anything.
- Leaving the card (another dashboard view, a conditional card hidden) brings it back in its default state: sections folded as configured, confirmation closed, mini card compact.
- Clicks lost under an update: Home Assistant updates the card several times a second, and an update that rewrote the card between the press and the release replaced the element pressed, so that the click landed on the card itself and did nothing. The card is no longer rewritten while a press is in progress; the pending update is drawn right after the click.
- Focus ring after a mouse click: the focus was put back on the clicked element after each update, which drew the focus ring. It is now kept across updates only for the keyboard.

## 1.3.0 - 2026-11-12

### Features
- `show_title` and `show_subtitle` options (also in the visual editor) hide the header's title and its subtitle, separately, for a card placed under a section heading of its own (asked in juju35/ha-vehicle-card#72).

## 1.2.2 - 2026-11-09

### Improvements
- Last 7 days: short day names (*Tue*, *Wed*…) instead of the letters that repeat (*T W T F S S M*), and a tapped day shows its own production and consumption in place of the week's totals (tap it again for the totals) — the hover tooltip didn't work on a phone.

## 1.2.1 - 2026-11-09

### Maintenance
- No code change: released again to check the installation from the Marketplace.

## 1.2.0 - 2026-11-09

### Features
- **Last 7 days**: a section with the production and consumption of each of the last 7 days as bars (the day's figures on hover) and the week's totals, from the daily change of the *today* energy sensors in the recorder's statistics (one query an hour). `show_week: false` hides it; `week` can be folded like the other sections.

## 1.1.1 - 2026-11-09

### Fixes
- Translations: the cards are defined once the page's language file has arrived (at most 1.5 s; Home Assistant builds a card when its element gets defined), so the first render is already translated instead of English then redrawn; until a language file is in, a missing text reads the English one wherever the card has no fallback of its own.

## 1.1.0 - 2026-11-09

### Performance
- **Translations load on demand**: the bundle keeps English only (155 KB → 123 KB) and each other language is its own `energy-card.i18n.<lang>.js` file next to it, fetched the first time a card needs it. Home Assistant loads every dashboard resource on every dashboard, so each page used to download and parse all 22 languages to use one. Until a language file has arrived (a few milliseconds), texts fall back to English, and the cards redraw once it is there.

### Maintenance
- Build: `scripts/i18n-split.mjs` splits the built bundle and rebuilds every table from the split files to check them (the build fails on any difference); `src/` keeps every language as before.
- Release: every file of `dist/` is attached. Manual installation copies the translation files too.

## 1.0.0 - 2026-11-09

### Features
- First release: a full **Energy Card** (`custom:energy-card`) and a compact **Energy Mini Card** (`custom:energy-mini-card`) for solar inverters and home batteries, whatever the integration.
- Known integrations read in depth: Enphase Envoy, SolarEdge, Fronius, Huawei Solar, SMA, Tesla Powerwall, Growatt, APsystems, SolaX and GoodWe, with each one's sign conventions; any other integration's power sensors read by their name, and every role settable by hand (`entities`, `invert_grid`, `invert_battery`).
- Animated power flow between the sun, the grid, the home and the battery, worked out the way the energy is used, faster with more power; triangle layout without a battery; grid outage shown.
- Battery level with the backup reserve, charging or discharging power, time to full or to the reserve, mode and capacity.
- Today's produced, consumed, imported, exported, charged and discharged energy, self-consumption and self-sufficiency.
- The integration's switches as toggles with a confirmation, its selects with their value.
- Visual editor for both cards, 22 languages, light and dark themes, narrow layouts for the Sections view.
