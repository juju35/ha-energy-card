# ha-energy-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-energy-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-energy-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-energy-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-energy-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-energy-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-energy-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-energy-card)](https://github.com/juju35/ha-energy-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-energy-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/icon.svg" alt="Energy Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-energy-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/enphase.png" alt="Enphase" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/solaredge.png" alt="SolarEdge" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/fronius.png" alt="Fronius" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/huawei.png" alt="Huawei" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/sma.png" alt="SMA" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/tesla.png" alt="Tesla" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/growatt.png" alt="Growatt" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/apsystems.png" alt="APsystems" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/solax.png" alt="SolaX" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/goodwe.png" alt="GoodWe" width="56">&nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/foxess.png" alt="Fox ESS" width="56">
</p>

<p align="center">
  <a href="https://www.hoymiles.com"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/hoymiles.png" alt="Hoymiles" width="56"></a>&nbsp;&nbsp;
  <a href="https://www.ecoflow.com"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/ecoflow.png" alt="EcoFlow" width="56"></a>&nbsp;&nbsp;
  <a href="https://www.ankersolix.com"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/anker.png" alt="Anker SOLIX" width="56"></a>&nbsp;&nbsp;
  <a href="https://zendure.com"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/zendure.png" alt="Zendure" width="56"></a>&nbsp;&nbsp;
  <a href="https://www.marstekenergy.com"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/marstek.png" alt="Marstek" width="56"></a>&nbsp;&nbsp;
  <a href="https://beem.energy"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/beem.png" alt="Beem" width="56"></a>&nbsp;&nbsp;
  <a href="https://lixee.fr"><img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/lixee.png" alt="LiXee" width="56"></a>
</p>

Lovelace cards for Home Assistant to follow solar inverters and home batteries from **[Enphase](https://enphase.com)**, **[SolarEdge](https://www.solaredge.com)**, **[Fronius](https://www.fronius.com)**, **[Huawei](https://solar.huawei.com)** (SUN2000, LUNA2000), **[SMA](https://www.sma.de)**, **[Tesla](https://www.tesla.com/powerwall)** (Powerwall), **[Growatt](https://www.growatt.com)**, **[APsystems](https://apsystems.com)**, **[SolaX](https://www.solaxpower.com)**, **[GoodWe](https://www.goodwe.com)** and **[Fox ESS](https://www.fox-ess.com)**, plug-and-play balcony kits and batteries from **[Hoymiles](https://www.hoymiles.com)**, **[EcoFlow](https://www.ecoflow.com)**, **[Anker SOLIX](https://www.ankersolix.com)**, **[Zendure](https://zendure.com)**, **[Marstek](https://www.marstekenergy.com)** and **[Beem](https://beem.energy)** — and any other integration that provides power sensors: live power flow between the sun, the grid, the home and the battery, battery level and time to full or empty, today's energy, self-consumption and self-sufficiency, today's production against the solar forecast, what the panels save and earn, and the integration's switches.

The cards work on top of the integrations you already use — [Enphase Envoy](https://www.home-assistant.io/integrations/enphase_envoy/), [SolarEdge](https://www.home-assistant.io/integrations/solaredge/), [Fronius](https://www.home-assistant.io/integrations/fronius/), [Huawei Solar](https://github.com/wlcrs/huawei_solar), [SMA](https://www.home-assistant.io/integrations/sma/), [Tesla Powerwall](https://www.home-assistant.io/integrations/powerwall/), [Growatt](https://www.home-assistant.io/integrations/growatt_server/), [APsystems](https://www.home-assistant.io/integrations/apsystems/), [SolaX](https://www.home-assistant.io/integrations/solax/), [GoodWe](https://www.home-assistant.io/integrations/goodwe/), [APsystems ECU Reader](https://github.com/HAEdwin/homeassistant-apsystems_ecu_reader), [APsystems Modbus](https://github.com/christianvaes/homeassistant-apsystems_modbus), [Fox ESS Modbus](https://github.com/nathanmarlor/foxess_modbus), [Hoymiles Wi-Fi](https://github.com/suaveolent/ha-hoymiles-wifi), [Hoymiles Cloud](https://github.com/Philra94/homeassistant-hoymiles-cloud), [EcoFlow Cloud](https://github.com/tolwi/hassio-ecoflow-cloud), [Anker Solix](https://github.com/thomluther/ha-anker-solix), [Zendure](https://github.com/Zendure/Zendure-HA), [Marstek Local API](https://github.com/jaapp/ha-marstek-local-api), [Beem Energy](https://github.com/CharlesP44/Beem_Energy)… Entities are **discovered automatically** from the Home Assistant registries, whatever your Home Assistant language or entity ids, and each integration's sign conventions (a meter positive when exporting, a battery positive when charging, a load negative while consuming, unsigned powers with a direction sensor) are taken care of. Any role can also be set by hand.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-energy-card&category=plugin)

| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/enphase.png" alt="" width="20"> Enphase | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/huawei.png" alt="" width="20"> Huawei | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/tesla.png" alt="" width="20"> Tesla Powerwall |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card.png" alt="enphase card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-huawei.png" alt="huawei card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-powerwall.png" alt="powerwall card" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card.png" alt="enphase mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-huawei.png" alt="huawei mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-powerwall.png" alt="powerwall mini card" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/solaredge.png" alt="" width="20"> SolarEdge | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/fronius.png" alt="" width="20"> Fronius (no battery) |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-solaredge.png" alt="solaredge card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-fronius.png" alt="fronius card" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/foxess.png" alt="" width="20"> Fox ESS + <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/apsystems.png" alt="" width="20"> APsystems (`solar_sources`, `show_strings`) | Light |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-foxess.png" alt="fox ess and apsystems card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-foxess-light.png" alt="fox ess and apsystems card, light theme" width="400"> |

| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/anker.png" alt="" width="20"> Anker SOLIX (balcony kit) | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/hoymiles.png" alt="" width="16"> [Hoymiles Cloud](https://github.com/Philra94/homeassistant-hoymiles-cloud) (custom) | Hoymiles micro-inverters reachable only through the S-Miles app (no DTU, local port closed by a firmware update), HYT hybrids | PV power, battery power (signed by its flow direction) and level, production, grid import and export, battery charge and discharge today, the power of each panel input (`show_strings`, each micro-inverter's rather than the station's copy); its grid (total and per phase) and load powers, of undocumented sign, with `entities` |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/ecoflow.png" alt="" width="20"> EcoFlow PowerStream |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-anker.png" alt="anker solix card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-ecoflow-light.png" alt="ecoflow card" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-anker.png" alt="anker solix mini card" width="400"> | |

## Features

- Two cards: a full **Energy Card** (`custom:energy-card`) and a compact **Energy Mini Card** (`custom:energy-mini-card`)
- Live **power flow** between the sun, the grid, the home and the battery: dots move along the links that carry power, in the color of their source (Home Assistant's energy dashboard colors), faster with more power; the sun glows while it produces, the battery ring shows its level and pulses while it charges
- The flows are worked out the way the energy is used: the sun serves the home first, then charges the battery and exports the rest; the grid covers what is left; the battery serves the home
- Without a battery the diagram is a triangle; without solar panels (a battery alone), the grid, the home and the battery
- Grid outage (backup): the grid is crossed out, nothing flows from or to it, the status says so
- Battery: level with the backup reserve marked on its bar, charging or discharging power, time to full or to the reserve, mode, reserve and capacity
- Today: produced, consumed, imported, exported, charged and discharged energy, self-consumption and self-sufficiency (worked out from the others), self-sufficiency in the header
- Last 7 days: production and consumption bars per day, with the week's totals; tap a day for its own figures (tap again for the totals), from the recorder's statistics of the daily energy sensors
- Plug-and-play solar: balcony kits and batteries (Hoymiles, EcoFlow, Anker SOLIX, Zendure, Marstek, Beem) are systems like any other; their panels hang on the balcony of the header's house, and their switches and selects (zero feed-in, grid charging, work mode…) appear in the options
- Forecast: today's production against the forecast of [Forecast.Solar](https://www.home-assistant.io/integrations/forecast_solar/), [Solcast](https://github.com/BJReplay/ha-solcast-solar) or [Open-Meteo Solar Forecast](https://github.com/rany2/ha-open-meteo-solar-forecast) ("18.4 of 24.6 kWh"), with a mark for what was expected by now and the gap, what is still to come and tomorrow's forecast; the mini card shows "18.4 / 24.6 kWh forecast" in its subtitle
- Savings: today's self-consumed solar valued at your electricity price and the export at your feed-in tariff (EDF OA in France), this month and this year from the recorder's monthly statistics, and the payback of the installation; with an EDF Tempo colour sensor, the day's Tempo price, and a banner on red days
- Options: the integration's switches (charge from the grid, off-grid operation…) as toggles that ask for a confirmation, and its selects (storage or work mode) with their value
- Status chip: producing, not producing, battery charging or discharging, grid outage, inverter error
- Header icon of a solar panel with the brand logo as a badge, opening the brand's site, in the brand's color, readable in the light and dark themes
- The missing one of the grid and home powers is worked out from the others; powers in W, kW or MW and energies in Wh, kWh or MWh are all read
- Collapsible sections (options folded by default)
- Sections view: the full card takes 12 columns by default and at least 9, the mini card 6; narrow widths get their own layout (see [Screenshots](#screenshots))
- Detail button on the mini card (top right): it switches the mini card to the full card's content and back; a click anywhere outside the card brings the compact view back
- Click any value to open its Home Assistant history (more-info dialog)
- Visual editor in the dashboard UI for both cards (no YAML needed)
- Light and dark mode, English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek
- No external dependency: the brand logos ship with the card, and only the one of the integration shown is downloaded

## Supported integrations

| Integration | Brands | What the cards show |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/enphase.png" alt="" width="16"> [Enphase Envoy](https://www.home-assistant.io/integrations/enphase_envoy/) (core) | Enphase IQ Gateway, IQ Battery | Production, consumption, net grid power, battery power and level, available energy and capacity, reserve, storage mode, grid status, production and consumption today, charge-from-grid and grid switches |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/solaredge.png" alt="" width="16"> [SolarEdge](https://www.home-assistant.io/integrations/solaredge/) (core) | SolarEdge | Solar, consumption, grid and storage power with their flow direction, storage level, production, consumption, purchased and fed-in energy |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/fronius.png" alt="" width="16"> [Fronius](https://www.home-assistant.io/integrations/fronius/) (core) | Fronius Symo, Primo, GEN24 | PV, load, grid and battery power, battery level and capacity, minimum reserve, energy today, inverter state and error |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/huawei.png" alt="" width="16"> [Huawei Solar](https://github.com/wlcrs/huawei_solar) (custom) | Huawei SUN2000, LUNA2000 | Input power, load, power meter, battery power and level, yield, consumption, grid supply and feed-in today, battery charge and discharge today, rated capacity, backup reserve, working mode, device status, charge-from-grid switch |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/sma.png" alt="" width="16"> [SMA](https://www.home-assistant.io/integrations/sma/) (core) | SMA Sunny Boy, Sunny Tripower, Sunny Island | PV power, grid absorbed and supplied power, battery charge and discharge power, level and capacity, daily yield, status |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/tesla.png" alt="" width="16"> [Tesla Powerwall](https://www.home-assistant.io/integrations/powerwall/) (core) | Tesla Powerwall | Solar, load, site and battery power, charge, remaining energy and capacity, backup reserve, operation mode, grid status (outage), off-grid switch |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/growatt.png" alt="" width="16"> [Growatt](https://www.home-assistant.io/integrations/growatt_server/) (core) | Growatt | PV, load, grid import and export, battery charge and discharge power, level, and their energy today |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/apsystems.png" alt="" width="16"> [APsystems](https://www.home-assistant.io/integrations/apsystems/) (core) | APsystems EZ1 | Total power and production today |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/apsystems.png" alt="" width="16"> [APsystems ECU Reader](https://github.com/HAEdwin/homeassistant-apsystems_ecu_reader) (custom) | APsystems ECU-B, ECU-R, ECU-R-Pro, ECU-C with DS3, QS1, YC600… micro-inverters | Current power and energy today of the ECU, the ECU-C's grid and consumption CTs (phase A), the power of each inverter channel (`show_strings`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/apsystems.png" alt="" width="16"> [APsystems Modbus](https://github.com/christianvaes/homeassistant-apsystems_modbus) (custom) | APsystems ECU over Modbus TCP | Power and energy today of the ECU (its inverters' own power left aside), the DC power of each inverter input (`show_strings`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/solax.png" alt="" width="16"> [SolaX](https://www.home-assistant.io/integrations/solax/) (core) | SolaX | Power and battery level sensors, read by their name |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/goodwe.png" alt="" width="16"> [GoodWe](https://www.home-assistant.io/integrations/goodwe/) (core) | GoodWe | PV, house consumption, active (grid) and battery power, battery level, PV generation today, work mode |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/foxess.png" alt="" width="16"> [Fox ESS Modbus](https://github.com/nathanmarlor/foxess_modbus) (custom) | Fox ESS H1, H3, KH, AC1, AIO… | PV power, load, grid consumption and feed-in, battery charge and discharge power, battery level, solar, load, grid and battery energy today, minimum level on grid, work mode, inverter state, the power of each PV string (`show_strings`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/hoymiles.png" alt="" width="16"> [Hoymiles Wi-Fi](https://github.com/suaveolent/ha-hoymiles-wifi) (custom) | Hoymiles HMS-W micro-inverters, MS-A2 battery | AC power, battery level, energy today, work mode, the DC power of each panel input (`show_strings`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/ecoflow.png" alt="" width="16"> [EcoFlow Cloud](https://github.com/tolwi/hassio-ecoflow-cloud) (custom) | EcoFlow PowerStream, Delta, River | Solar input power (sum of the inputs on a PowerStream), battery power and level |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/anker.png" alt="" width="16"> [Anker Solix](https://github.com/thomluther/ha-anker-solix) (custom) | Anker SOLIX Solarbank, smart meter | Solar, home, grid and battery power, battery level and energy, solar, home, grid and battery energy today, its switches and selects |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/zendure.png" alt="" width="16"> [Zendure](https://github.com/Zendure/Zendure-HA) (custom) | Zendure SolarFlow, Hyper | Solar input, battery charge and discharge power, level, available and total energy, the power of each solar input (`show_strings`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/marstek.png" alt="" width="16"> [Marstek Local API](https://github.com/jaapp/ha-marstek-local-api) (custom) | Marstek Venus, Jupiter | Solar, grid and battery power, level, available and rated capacity, operating mode |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/beem.png" alt="" width="16"> [Beem Energy](https://github.com/CharlesP44/Beem_Energy) (custom) | Beem On, Beem Battery | Solar power and battery level (grid and battery power with `entities`) |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/hoymiles.png" alt="" width="16"> [OpenDTU](https://github.com/tbnobody/OpenDTU) / [AhoyDTU](https://github.com/lumapu/ahoy) (MQTT) | Hoymiles micro-inverters | Not discovered (MQTT entities carry no role): add their power with `solar_sources`, or set roles with `entities` |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/images/lixee.png" alt="" width="16"> [ZLinky TIC](https://lixee.fr) (ZHA / Zigbee2MQTT) | Linky meter | Not discovered: the grid with `entities` (apparent power in VA), today's import and export from its indexes through a daily utility meter |
| Any other | — | Power sensors read by their name (solar / PV, grid / meter, battery / storage, load / consumption), battery level by its device class, or every role set by hand with `entities` |

The forecast reads [Forecast.Solar](https://www.home-assistant.io/integrations/forecast_solar/) (core), [Solcast PV Forecast](https://github.com/BJReplay/ha-solcast-solar) (custom) or [Open-Meteo Solar Forecast](https://github.com/rany2/ha-open-meteo-solar-forecast) (custom); the savings' Tempo colour any sensor whose state is the day's colour (`Bleu`/`Blue`, `Blanc`/`White`, `Rouge`/`Red`), such as [RTE Tempo](https://github.com/hekmon/rtetempo).

Details in [Integrations](#integrations).

## Prerequisites

Home Assistant 2024.8 or later, with an integration providing power sensors for your solar inverter, your battery or your energy meter.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-energy-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to. The resource is `/local/community/ha-energy-card/energy-card.js`.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-energy-card` — Type: **Dashboard**
3. Open **Energy Card** and click **Install**
4. Clear your browser cache and refresh

### Manual

1. Download `energy-card.js`, the `energy-card.i18n.*.js` translation files and the `energy-card.logo.*.js` brand logos from the [latest release](https://github.com/juju35/ha-energy-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English; without the logo files, the header icon has no brand badge)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/energy-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Card types

| Card | Type |
|---|---|
| Energy Card | `custom:energy-card` |
| Energy Mini Card | `custom:energy-mini-card` |

### Visual editor

Both cards have a visual editor: add the card from the dashboard UI, pick the integration and the options. No YAML needed.

### Minimal

```yaml
type: custom:energy-card
```

```yaml
type: custom:energy-mini-card
```

Without `integration`, the cards show the most complete supported integration found (production, grid, home and battery), the first by name between equals — a roof system before a balcony kit.

### Full options

```yaml
type: custom:energy-card
integration: enphase_envoy    # integration domain (enphase_envoy, solaredge, fronius, huawei_solar, sma, powerwall…)
title: Solar                  # optional, defaults to the brand
show_flow: true
show_battery: true
show_today: true
show_options: true
show_controls: true           # toggles of the switches (false: their state only)
collapsed:                    # sections folded by default
  - options
entities:                     # optional, sets or replaces any role
  solar: sensor.pv_power
  grid: sensor.grid_power
  battery: sensor.battery_power
  soc: sensor.battery_level
  home: sensor.house_power
invert_grid: false            # true: the grid sensor is positive when exporting
invert_battery: false         # true: the battery sensor is positive when charging
show_forecast: true
forecast: sensor.energy_production_today   # optional, defaults to the forecast found
show_savings: true            # shown once a price is set
price_buy: 0.2516             # €/kWh, or a sensor
price_sell: 0.04              # feed-in tariff (EDF OA), or a sensor
tempo: sensor.rte_tempo_today # optional, EDF Tempo colour of the day
tempo_prices:                 # YAML only: price of each Tempo colour
  blue: 0.1296
  white: 0.1609
  red: 0.7562
system_cost: 9800             # optional, for the payback
language: en                  # optional, defaults to the Home Assistant language
```

```yaml
type: custom:energy-mini-card
integration: huawei_solar
zoom: true                    # detail button at the top right
```

Two installations on the same home — a hybrid inverter with its battery and AC-coupled micro-inverters, say — make one card: the main integration gives the grid and the battery, `solar_sources` adds the production of the others.

```yaml
type: custom:energy-card
integration: foxess_modbus          # hybrid inverter, battery and grid meter
solar_sources:
  - integration: apsystems_ecu_reader
    name: APsystems                 # optional, defaults to the brand
show_strings: true                  # power of each string and micro-inverter channel
```

A source can also be a single power sensor, for a second inverter that has no integration of its own but whose output is measured by a clamp of the main one — a Fox ESS CT2 meter reading AC-coupled APsystems micro-inverters, say:

```yaml
type: custom:energy-card
integration: foxess_modbus
solar_sources:
  - sensor.foxessmodbus_ct2_meter   # a bare power sensor, added to the production
  # or, to name it and give its energy-today sensor:
  # - entity: sensor.foxessmodbus_ct2_meter
  #   name: APsystems
  #   energy: sensor.apsystems_energy_today
```

When an integration's own production reading is wrong or too slow (a total off by a factor, a value that only refreshes every few minutes), a `power` sensor — a CT clamp, say — gives each source an accurate, real-time reading while the integration keeps naming it and providing the rest (`energy` overrides its energy-today too). The main integration takes the same override through `entities: { solar: … }`:

```yaml
type: custom:energy-card
integration: foxess_modbus
entities:
  solar: sensor.pv_clamp_foxess       # real-time production, Fox ESS keeps its energy-today
solar_sources:
  - integration: apsystems_ecu_reader
    power: sensor.pv_clamp_apsystems   # real-time production, APsystems keeps its energy-today
    # energy: sensor.apsystems_energy_today   # optional, to override its energy-today as well
```

A card can also be built from `entities` alone, without `integration` (a meter and a few sensors of different integrations, say).

A plug-and-play kit — a Hoymiles micro-inverter and its 2 or 4 panels plugged into a socket, say — with a Linky meter read by a [ZLinky TIC](https://lixee.fr) (ZHA or Zigbee2MQTT): the kit gives the production, the Linky the grid. Its apparent power (VA) is read as watts — a little above the active power, so the import and the home read slightly high — and the home is worked out from the two. Entity ids depend on ZHA or Zigbee2MQTT and on the name given to the device: the ones below are examples. The Linky's energy sensors are lifetime indexes, not today's energy: a daily [utility meter](https://www.home-assistant.io/integrations/utility_meter/) turns each into one, which also feeds the week, the month, the year and the savings. The export (`grid_export`, `export_today`) only exists in the Linky's standard mode with a producer contract.

```yaml
# configuration.yaml
utility_meter:
  linky_import_today:
    source: sensor.zlinky_current_summ_delivered   # the Linky's import index (EAST)
    cycle: daily
  linky_export_today:
    source: sensor.zlinky_current_summ_received    # injection index (EAIT, standard mode, producer)
    cycle: daily
```

```yaml
type: custom:energy-card
integration: hoymiles_wifi             # hoymiles_cloud if the kit is only reachable through the S-Miles app
show_strings: true                     # power of each panel input
entities:
  grid_import: sensor.zlinky_apparent_power   # SINSTS (PAPP in historic mode), in VA
  grid_export: sensor.zlinky_sinsti           # SINSTI, standard mode with a producer contract
  import_today: sensor.linky_import_today
  export_today: sensor.linky_export_today
price_buy: 0.2516
price_sell: 0.04
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `integration` | both | First supported integration | Integration domain to display (`enphase_envoy`, `solaredge`, `fronius`, `huawei_solar`, `sma`, `powerwall`, `growatt_server`, `apsystems`, `apsystems_ecu_reader`, `apsystems_modbus`, `solax`, `goodwe`, `foxess_modbus`, `hoymiles_wifi`, `hoymiles_cloud`, `ecoflow_cloud`, `anker_solix`, `zendure_ha`, `marstek_local_api`, `beem_energy`, or any other domain with power sensors) |
| `solar_sources` | both | — | Other production whose power adds to this system's: the sun shows the sum, the home and today's consumption come from the balance at the grid meter (the main inverter's own load reading misses what the others produce), and *Production by source* lists each one. Each entry is either another integration — a domain or `{integration, name}`, with an optional `power` sensor read instead of its real-time production (a CT clamp) and `energy` for its energy-today — or a single power sensor — an entity id or `{entity, name, energy}` (with an optional energy-today sensor) — for a second inverter measured by a clamp of the main one, like a Fox ESS CT2 meter |
| `title` | both | Brand name | Card title |
| `show_title` | both | `true` | Show the title in the header (e.g. `false` under a section heading of your own) |
| `show_subtitle` | both | `true` | Show the subtitle under the title |
| `illustration` | both | `true` | Illustrated header: a house with solar panels, its battery and the grid's pylon, with the live power flows, the sun or the moon and a lawn strip. The header icon's color gives the status (producing, battery in use, idle, low battery, error or grid outage). `false` keeps the classic header |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Day or night picture: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` forces it |
| `zoom` | mini | `true` | Detail button at the top right of the mini card: it shows the full card's content (with the same options, so `show_today`, `collapsed`… can be set on the mini card too, in YAML or in its visual editor) and switches back to the compact view; a click outside the card also brings the compact view back. `false` removes the button |
| `show_flow` | both | `true` | Power flow diagram |
| `show_sources` | both | `true` | *Production by source*: the power and energy today of each source, shown with `solar_sources` (or with `show_strings`) |
| `show_strings` | both | `false` | Under each source, the power of each panel input: PV strings of an inverter, channels of micro-inverters (APsystems ECU Reader and Modbus, Fox ESS Modbus, Huawei Solar, GoodWe) |
| `show_battery` | both | `true` | Battery section |
| `show_today` | both | `true` | Today's energy |
| `show_forecast` | both | `true` | Forecast section: today's production against the forecast, the gap to what was expected by now, what is still to come and tomorrow; on the compact mini card, "x / y kWh forecast" in the subtitle |
| `forecast` | both | Auto | The forecast to read: a sensor of a Forecast.Solar, Solcast or Open-Meteo Solar Forecast device (its device gives the rest), a list of them (their devices add up), or `false` to ignore the forecast; by default the first forecast integration found, all its devices added up (the planes of Forecast.Solar), and none for a plug-and-play balcony kit |
| `show_savings` | both | `true` | Savings section, shown once `price_buy` or `price_sell` is set: the self-consumed solar of today (never more than the home consumed) and the export valued, this month and this year (from the recorder's monthly statistics; past days at `price_buy`, or at the average Tempo price), the payback over the last 12 months once 90 days of statistics are in; a banner on EDF Tempo red days |
| `price_buy` | both | — | **YAML only**: electricity price per kWh, a number or a sensor |
| `price_sell` | both | — | **YAML only**: feed-in tariff per kWh (EDF OA…), a number or a sensor |
| `tempo` | both | — | EDF Tempo colour sensor: the day's price from `tempo_prices`, and a banner on red days |
| `tempo_prices` | both | — | **YAML only**: `{blue, white, red}` price per kWh of each Tempo colour |
| `system_cost` | both | — | Cost of the installation, for the payback in years |
| `show_week` | both | `true` | Production and consumption of each of the last 7 days (bars named by their short day, a day's figures on hover or when tapped) and their totals, from the daily change of the *today* energy sensors in the recorder's statistics (one query an hour) |
| `show_options` | both | `true` | Options: the integration's switches and selects |
| `show_controls` | both | `true` | Toggles of the switches; `false` shows their state only |
| `collapsed` | both | `[options]` | Sections folded by default, among `sources`, `battery`, `forecast`, `today`, `savings`, `week` and `options` (`[]` to unfold everything). Click a section title (or Tab to it and press Enter or Space) to fold or unfold it |
| `entities` | both | — | Entities set by hand, by role: `solar`, `home`, `grid` (+ import, − export), `grid_import`, `grid_export`, `battery` (+ discharge, − charge), `battery_charge`, `battery_discharge`, `soc`, `solar_today`, `home_today`, `import_today`, `export_today`, `charge_today`, `discharge_today`, `battery_energy`, `battery_capacity`, `reserve`, `mode`, `status`, `error`, `grid_status` |
| `invert_grid` | both | `false` | The grid sensor is positive when exporting |
| `invert_battery` | both | `false` | The battery sensor is positive when charging |
| `language` | both | Auto | Force language: `fr`, `en`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

## Screenshots

### Animations

The dots move along the links that carry power and settle when nothing flows. Each state plays its own animation, and every one of them honours `prefers-reduced-motion`.

Midday, the sun covers the home, charges the battery (its ring pulses) and exports the rest:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/sunny.gif" alt="sunny animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/sunny-dark.gif" alt="sunny animation dark" width="400"> |

In the evening, the battery takes over:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/evening-light.gif" alt="evening animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/evening.gif" alt="evening animation dark" width="400"> |

At night, the battery at its reserve, the grid covers the home:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/night.gif" alt="night animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/night-dark.gif" alt="night animation dark" width="400"> |

During a grid outage, the Powerwall and the last sun keep the home running, the grid is crossed out:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/outage-light.gif" alt="grid outage animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/outage.gif" alt="grid outage animation dark" width="400"> |

### Light and dark

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card.png" alt="card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-dark.png" alt="card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-huawei-light.png" alt="huawei card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-huawei.png" alt="huawei card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-fronius-light.png" alt="fronius card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-fronius.png" alt="fronius card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-solaredge.png" alt="solaredge card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-solaredge-dark.png" alt="solaredge card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-powerwall.png" alt="powerwall card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-powerwall-dark.png" alt="powerwall card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card.png" alt="mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-huawei-light.png" alt="huawei mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-huawei.png" alt="huawei mini card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-powerwall.png" alt="powerwall mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-powerwall-dark.png" alt="powerwall mini card dark" width="400"> |

### Forecast and savings

Today's production against the forecast, then what the panels saved and earned; on an EDF Tempo red day, a banner:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-savings.png" alt="forecast and savings" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-savings-dark.png" alt="forecast and savings dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-red-day-light.png" alt="tempo red day" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-red-day.png" alt="tempo red day dark" width="400"> |

### Plug-and-play solar

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-anker.png" alt="anker solix card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-anker-dark.png" alt="anker solix card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-ecoflow-light.png" alt="ecoflow card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-ecoflow.png" alt="ecoflow card dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-anker.png" alt="anker solix mini card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-anker-dark.png" alt="anker solix mini card dark" width="400"> |

### Mini card detail button

The detail button at the top right switches the mini card to the full card's content; a click anywhere outside brings the compact view back:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-zoom.png" alt="mini card zoomed" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoomed dark" width="400"> |

### Confirmation

Switches ask for a confirmation at the top of the card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-confirm.png" alt="confirmation popup" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-confirm-dark.png" alt="confirmation popup dark" width="400"> |

### Narrow widths

The full card at its minimum width (9 of 12 columns of a narrow Sections view) and the mini card at 6 columns of a phone's Sections view:

| Full card | Mini card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-narrow.png" alt="narrow card" width="238"> <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/card-narrow-dark.png" alt="narrow card dark" width="238"> | <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-narrow.png" alt="narrow mini card" width="170"> <img src="https://raw.githubusercontent.com/juju35/ha-energy-card/main/screenshots/mini-card-narrow-dark.png" alt="narrow mini card dark" width="170"> |

## How it works

### Integrations

The cards group the entities of an integration (its domain), whatever the device they belong to: an Enphase gateway and its batteries, a Huawei inverter, its battery and its meter make one system. Each entity gets a role (solar, home, grid, battery, battery level, today's energy, reserve, mode…) from its `translation_key`, mapped per integration; integrations without translation keys (GoodWe, APsystems ECU Reader, Fox ESS Modbus, EcoFlow Cloud) are read by the end of their entity ids. When a hub and the devices behind it share a key (an APsystems ECU and its inverters), the hub's entity wins. Power sensors the mapping leaves out are read by their name (`pv`, `solar`, `grid`, `meter`, `battery`, `storage`, `load`, `consumption`…), and a battery level by its `battery` device class. `entities` sets or replaces any role.

### Signs and units

The cards use one convention: grid positive when importing, battery positive when discharging. Integrations with the other convention are turned around (Huawei Solar's meter and battery, GoodWe's active power), unsigned powers are read with their direction sensor (SolarEdge's grid and storage flow directions), and a negative load (Fronius) is read as a consumption. `invert_grid` and `invert_battery` turn around a meter wired the other way. Powers in W, kW or MW (and, for the grid alone, a meter's apparent power in VA or kVA, such as a Linky's) and energies in Wh, kWh or MWh are converted; a sensor in the wrong kind of unit is ignored.

### Power flow

The flows between the nodes are worked out from the four powers: the sun serves the home first, then charges the battery, and exports what is left; the grid covers the rest of the home and of the charge; the battery serves the home, and exports beyond what the sun exports. When the integration gives no home power it is worked out from the others (sun + grid + battery), and the grid from the home the other way round.

### Today

Self-consumption is the share of the production used at home (produced − exported) / produced, self-sufficiency the share of the consumption not taken from the grid (consumed − imported) / consumed. When the integration gives no consumption, it is worked out from the production, the import and the export (and the battery's charge and discharge).

### Brands

The integration gives the logo of the header badge and the accent color of the card, lighter in the dark theme. Unknown integrations get the solar panel icon alone and an amber accent.

## Development

```bash
npm install
npm run build        # bundles src/energy-card.js into dist/energy-card.js, the logos of images/ into dist/energy-card.logo.<brand>.js
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests (node --test)
npm run screenshots  # renders the cards (and one GIF per animated state, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built file to the release, which is where the Marketplace installs it from.

### Releasing

1. Bump `version` in `package.json`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-energy-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `energy-card.js`

## Translations

The cards auto-detect the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European; also used for `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## Credits

Enphase, SolarEdge, Fronius, Huawei, FusionSolar, SMA, Tesla, Powerwall, Growatt, APsystems, SolaX and GoodWe are trademarks of their respective owners. The logos come from the [Home Assistant brands](https://github.com/home-assistant/brands) repository. This project is not affiliated with any of these companies.

## License

[MIT](https://github.com/juju35/ha-energy-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
