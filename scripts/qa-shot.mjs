/**
 * Görsel QA: headless Edge + CDP ile tema/dil/genişlik seçip ekran görüntüsü alır.
 * Gereksinim: `npx next start -p 3210` ve
 *   msedge --headless=new --remote-debugging-port=9222 --user-data-dir=.qa/profile about:blank
 * Kullanım: node scripts/qa-shot.mjs <theme> <lang> <width> <out.png> [clipY] [clipH]
 * Örnek:    node scripts/qa-shot.mjs dark tr 1440 docs/plans/shot-dark.png 0 1600
 */
// Kullanım: node scripts/qa-shot.mjs <theme> <lang> <width> <out.png>
import { writeFileSync } from "node:fs";

const [theme = "dark", lang = "tr", width = "1440", out = "docs/plans/shot.png", clipY = "0", clipH = "0"] =
  process.argv.slice(2);

const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const msgId = ++id;
    pending.set(msgId, { resolve, reject });
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });

ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  }
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await new Promise((r) => ws.addEventListener("open", r));
await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: Number(width),
  height: 900,
  deviceScaleFactor: 1,
  mobile: Number(width) < 700,
});

// Tema/dil tercihini yaz, sonra sayfayı yenile.
await send("Page.navigate", { url: "http://127.0.0.1:3210/" });
await sleep(1500);
await send("Runtime.evaluate", {
  expression: `localStorage.setItem('pf-theme','${theme}');localStorage.setItem('pf-lang','${lang}');`,
});
await send("Page.reload", { ignoreCache: true });
await sleep(2000);

// Tüm .reveal öğelerini aç, lazy görselleri tetiklemek için sayfayı gez.
await send("Runtime.evaluate", {
  expression: `(async () => {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
    return 'ok';
  })()`,
  awaitPromise: true,
});

// Tam sayfa yüksekliğini ölç.
const { result } = await send("Runtime.evaluate", {
  expression: `JSON.stringify({
      height: document.documentElement.scrollHeight,
      theme: document.documentElement.dataset.theme,
      width: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      images: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
    })`,
  returnByValue: true,
});
const meta = JSON.parse(result.value);
await sleep(600);

const y = Number(clipY);
const h = Number(clipH) || Math.min(1600, meta.height - y);
const shot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y, width: Number(width), height: h, scale: 1 },
});
writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log(
  `${out} · ${meta.theme}/${lang} · ${meta.width}px · clip ${y}+${h} · sayfa ${meta.height} · yatay taşma: ${meta.overflow} · yüklenmemiş görsel: ${meta.images}`,
);
ws.close();
