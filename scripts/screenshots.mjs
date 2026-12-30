// Renders the cards with mock solar and battery data and saves the README screenshots.
// Usage: npm run build && npm run screenshots
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { devices, entities, states } from "./mock-states.mjs";
import { unchanged } from "./pixels.mjs";
import { gifs, shots } from "./screenshot-list.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
// One fixed instant, in UTC, for every capture: the week's days, the payback years and the months read never depend on
// the day the captures are taken (the comparison is exact).
const NOW = Date.parse("2026-11-28T12:00:00Z");

// Every capture is rendered to a temporary file and copied over screenshots/<file> only when its decoded pixels
// differ (scripts/pixels.mjs): a run that draws the same pictures changes no file, so the workflow commits nothing.
const work = mkdtempSync(join(tmpdir(), "ec-shots-"));
const keep = (fresh, name) => {
  const target = `${root}screenshots/${name}`;
  if (unchanged(fresh, target)) return console.log(`screenshots/${name} (unchanged)`);
  copyFileSync(fresh, target);
  console.log(`screenshots/${name}`);
};
const cardJs = readFileSync(`${root}dist/energy-card.js`, "utf8");
// The card is injected as content (no URL to fetch its logo files from): the logos are handed to it beforehand.
const logosJs = `window.ENERGY_CARD_LOGOS = ${JSON.stringify(
  Object.fromEntries(
    await Promise.all(
      readdirSync(`${root}dist`)
        .map((f) => f.match(/^energy-card\.logo\.(\w+)\.js$/))
        .filter(Boolean)
        .map(async ([f, brand]) => [brand, (await import(new URL(`../dist/${f}`, import.meta.url).href)).default]),
    ),
  ),
)};`;

// Every uncaught page error is collected here; the script exits non-zero when any occurred,
// so a card that throws on load cannot silently produce blank screenshots.
const pageErrors = [];

const THEMES = {
  light: {
    "--primary-background-color": "#e8eaed",
    "--secondary-background-color": "#ececec",
    "--card-background-color": "#ffffff",
    "--primary-text-color": "#212121",
    "--secondary-text-color": "#727272",
    "--divider-color": "rgba(0,0,0,.12)",
  },
  dark: {
    "--primary-background-color": "#111111",
    "--secondary-background-color": "#282828",
    "--card-background-color": "#1c1c1c",
    "--primary-text-color": "#e1e1e1",
    "--secondary-text-color": "#9b9b9b",
    "--divider-color": "rgba(225,225,225,.12)",
  },
};

// Minimal stand-in for Home Assistant's <ha-card>.
const HA_CARD = `customElements.define("ha-card", class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML =
      "<style>:host{display:block;background:var(--card-background-color);border-radius:12px;" +
      "border:1px solid var(--divider-color);color:var(--primary-text-color);overflow:hidden}</style><slot></slot>";
  }
});`;

const page_html = (theme, width) => `<!doctype html><html><head><meta charset="utf-8">
<style>
  :root { ${Object.entries(THEMES[theme]).map(([k, v]) => `${k}:${v};`).join("")} }
  body { margin: 0; padding: 16px; background: var(--primary-background-color); color: var(--primary-text-color);
         font-family: Roboto, "Segoe UI", Helvetica, Arial, sans-serif; width: ${width}px; }
</style></head><body><div id="root"></div></body></html>`;

// Opens a card on a fresh page (its script declares top-level names, which cannot be evaluated twice in one page)
// and mounts it with the mock hass; `overrides` patch the mock states for this shot only.
async function openCard(browser, { file, type, config, theme, width, overrides }) {
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1000, height: 2000 }, timezoneId: "UTC" });
  await page.clock.setFixedTime(NOW);
  page.on("pageerror", (err) => {
    console.error(`pageerror (${file}): ${err.message}`);
    pageErrors.push(`${file}: ${err.message}`);
  });
  await page.setContent(page_html(theme, width));
  await page.addScriptTag({ content: HA_CARD });
  await page.addScriptTag({ content: logosJs });
  await page.addScriptTag({ content: cardJs });
  await page.addScriptTag({ content: `window.allAnimations = ${allAnimations};` });
  await page.evaluate(
    ({ type, config, states, entities, devices, overrides, theme }) => {
      for (const [id, o] of Object.entries(overrides || {})) states[id] = { ...states[id], ...o };
      const el = document.createElement(type);
      el.setConfig({ type: `custom:${type}`, ...config });
      // Recorder mock for the last 7 days section: a week of daily production and consumption (kWh).
      const WEEK = { produced: [14.2, 9.8, 16.9, 21.0, 6.3, 15.7, 0], consumed: [11.5, 12.8, 10.9, 13.6, 14.9, 11.2, 0] };
      const callWS = async (msg) => {
        if (msg.type !== "recorder/statistics_during_period") return {};
        const start = Date.parse(msg.start_time);
        // The savings section: the last 12 months of production, export and home consumption (kWh), by calendar
        // month, the current month last (the production first, then the export and the home, by entity id).
        if (msg.period === "month") {
          const MONTHS = {
            produced: [210, 320, 480, 590, 680, 712, 731, 655, 512, 380, 240, 96],
            exported: [40, 90, 160, 230, 280, 300, 310, 260, 190, 110, 50, 12],
            consumed: [620, 540, 480, 410, 380, 360, 350, 370, 400, 470, 560, 240],
          };
          const first = new Date(start);
          const kind = (id, k) => (k === 0 ? "produced" : /export|injection/.test(id) ? "exported" : "consumed");
          return Object.fromEntries(
            msg.statistic_ids.map((id, k) => [
              id,
              Array.from({ length: 12 }, (_, i) => new Date(first.getFullYear(), first.getMonth() + i, 1))
                .filter((d) => d.getTime() <= NOW)
                .map((d) => ({ start: d.getTime(), change: MONTHS[kind(id, k)][d.getMonth()] })),
            ]),
          );
        }
        return Object.fromEntries(
          msg.statistic_ids.map((id, k) => [
            id,
            // Today: the card's own today sensor, so the last bar and the Today tiles agree.
            (k === 0 ? WEEK.produced : WEEK.consumed).map((change, i) => ({
              start: start + i * 86400000,
              change: i === 6 && Number.isFinite(Number(states[id]?.state)) ? Number(states[id].state) : change,
            })),
          ])
        );
      };
      el.hass = {
        states, entities, devices, language: "en", locale: { language: "en" }, themes: { darkMode: theme === "dark" }, callService: () => {}, callWS,
      };
      document.getElementById("root").appendChild(el);
    },
    { type, config, states, entities, devices, overrides, theme }
  );
  return page;
}


// Every animation of the page: those of the document and of every shadow root (document.getAnimations() leaves
// out the shadow trees; Element.getAnimations() would leave out those of ::before / ::after). The flow dots, the sun's halo and the battery ring are CSS animations in the card itself.
function allAnimations() {
  const out = new Set();
  const walk = (r) => {
    for (const a of r.getAnimations()) out.add(a);
    for (const el of r.querySelectorAll("*")) if (el.shadowRoot) walk(el.shadowRoot);
  };
  walk(document);
  return [...out];
}

// Deterministic text rendering: software rasterization, grayscale anti-aliasing and whole-pixel glyph positions.
// Otherwise Chromium may draw a few texts differently from one run to the next, and the exact pixel comparison would
// rewrite captures that look the same. --disable-partial-raster: a repaint redraws whole tiles, not only the changed
// area over the tile's previous content, so anti-aliased edges no longer depend on the frames drawn before.
const browser = await chromium.launch({
  args: ["--disable-lcd-text", "--disable-font-subpixel-positioning", "--disable-gpu", "--disable-partial-raster"],
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
});
for (const s of shots) {
  const page = await openCard(browser, s);
  for (const sel of s.clicks || []) {
    // A mouse click (detail 1), not .click(): a keyboard-like click would move the focus and show its ring.
    await page.evaluate(
      (sel) =>
        document
          .querySelector("#root")
          .firstElementChild.shadowRoot.querySelector(sel)
          .dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true, detail: 1 })),
      sel
    );
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(800);
  const box = await page.locator("#root").boundingBox();
  await page.screenshot({
    path: join(work, `${s.file}.png`),
    clip: { x: 0, y: 0, width: s.width + 32, height: Math.ceil(box.height) + 32 },
    animations: "disabled",
  });
  keep(join(work, `${s.file}.png`), `${s.file}.png`);
  await page.close();
}

// Records one animated state as a looping GIF (screenshots/<gif.file>.gif) — needs ffmpeg on PATH.
// Every animation is paused and stepped frame by frame, so the GIF is identical whatever the machine's speed.
async function makeGif(browser, gif, { fps = 20, seconds = 3 } = {}) {
  const page = await openCard(browser, gif);
  await page.waitForTimeout(300);
  const box = await page.locator("#root").boundingBox();
  const clip = { x: 0, y: 0, width: gif.width + 32, height: Math.ceil(box.height) + 32 };
  const dir = mkdtempSync(join(tmpdir(), "ec-frames-"));
  const frames = Math.round(fps * seconds);
  for (let i = 0; i < frames; i++) {
    const n = await page.evaluate(
      (t) => {
        const all = window.allAnimations();
        for (const a of all) {
          a.pause();
          a.currentTime = t;
        }
        return all.length;
      },
      (i * 1000) / fps,
    );
    // An animated state with no animation to step would record frames at the machine's speed again.
    if (!n) throw new Error(`${gif.file}: no animation found to step`);
    await page.screenshot({ path: join(dir, `f${String(i).padStart(3, "0")}.png`), clip });
  }
  await page.close();
  const out = join(work, `${gif.file}.gif`);
  // Halve the retina capture and build a per-clip palette: the colours stay clean and the file stays small. Both are
  // deterministic: the palette is computed from the stepped frames only, and Bayer dithering is an ordered pattern
  // (no random error diffusion), so the same frames give the same GIF.
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(dir, "f%03d.png"),
    "-vf", `scale=${clip.width}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4`,
    "-loop", "0", out,
  ]);
  rmSync(dir, { recursive: true });
  keep(out, `${gif.file}.gif`);
}

for (const g of gifs) await makeGif(browser, g);
await browser.close();
rmSync(work, { recursive: true });

if (pageErrors.length) {
  console.error(`\n${pageErrors.length} page error(s) while rendering:`);
  for (const e of pageErrors) console.error(`  ${e}`);
  process.exitCode = 1;
}
