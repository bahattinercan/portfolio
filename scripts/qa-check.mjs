/**
 * Kabul kontrolü: kabul ölçütlerini (font, radius, ölçü, glow, nav, tema/dil) tarayıcıda ölçer.
 * Aynı ön koşullar: next start -p 3210 + headless Edge (9222).
 * Kullanım: node scripts/qa-check.mjs
 */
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
await send("Runtime.enable");
await send("Page.enable");
await send("Page.navigate", { url: "http://127.0.0.1:3210/" });
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(1200);
await send("Runtime.evaluate", {
  expression:
    "localStorage.setItem('pf-theme','dark');localStorage.setItem('pf-lang','tr');",
});
await send("Page.reload", { ignoreCache: true });
await sleep(2000);

const evaluate = async (expression, awaitPromise = false) => {
  const { result, exceptionDetails } = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise,
  });
  if (exceptionDetails) throw new Error(JSON.stringify(exceptionDetails));
  return result.value;
};

const report = await evaluate(`(async () => {
  await document.fonts.ready;
  const cs = (sel) => getComputedStyle(document.querySelector(sel));
  const out = {};

  out.fontFamily = cs("body").fontFamily;
  out.fontLoaded400 = document.fonts.check('400 15px "JetBrains Mono"');
  out.fontLoaded700 = document.fonts.check('700 15px "JetBrains Mono"');
  out.bodySize = cs("body").fontSize;
  out.bodyLineHeight = cs("body").lineHeight;
  out.cardRadius = cs(".card").borderRadius;
  out.buttonRadius = cs(".btn").borderRadius;
  out.chipRadius = cs(".chip").borderRadius;
  out.headings = document.querySelectorAll(".h2 .prompt").length;
  out.tags = document.querySelectorAll(".tag").length;

  // Glow'lu (gölgeli) öğe sayısı — görünür olanlar.
  out.glow = [...document.querySelectorAll("body *")].filter((el) => {
    const s = getComputedStyle(el).boxShadow;
    if (!s || s === "none") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && el.offsetParent !== null;
  }).length;

  // En uzun gövde paragrafı ölçüsü (ch) — okunurluk sınırı 68ch.
  const longP = [...document.querySelectorAll("p, .howto-item p")]
    .map((p) => {
      const fs = parseFloat(getComputedStyle(p).fontSize);
      return { w: p.getBoundingClientRect().width, fs };
    })
    .filter((x) => x.fs >= 15)
    .map((x) => x.w / (x.fs * 0.6))
    .sort((a, b) => b - a)[0];
  out.longestParagraphCh = Math.round(longP);

  // Aktif nav: #isler'e kaydır (animasyonsuz, ölçüm kaymasın).
  document.documentElement.style.scrollBehavior = "auto";
  document.getElementById("isler").scrollIntoView();
  window.dispatchEvent(new Event("scroll"));
  await new Promise((r) => setTimeout(r, 500));
  const active = document.querySelector('.navlinks a[aria-current="true"]');
  out.activeNav = active ? active.textContent.trim() : null;

  // Tema düğmesi: koyu -> açık -> koyu.
  const themeBtn = [...document.querySelectorAll(".tgl")][1];
  const before = document.documentElement.dataset.theme;
  themeBtn.click();
  await new Promise((r) => setTimeout(r, 200));
  out.themeToggle = before + "->" + document.documentElement.dataset.theme;
  themeBtn.click();
  await new Promise((r) => setTimeout(r, 200));

  // Dil düğmesi: TR -> EN -> TR.
  const langBtn = [...document.querySelectorAll(".tgl")][0];
  const langBefore = document.documentElement.lang;
  langBtn.click();
  await new Promise((r) => setTimeout(r, 300));
  out.langToggle = langBefore + "->" + document.documentElement.lang;
  langBtn.click();
  await new Promise((r) => setTimeout(r, 300));

  // TR diakritik: font bu glifleri içeriyor mu?
  out.turkishGlyphs = document.fonts.check('400 15px "JetBrains Mono"', "şğıİÖÜç");
  window.scrollTo(0, 0);
  return out;
})()`, true);

console.log(JSON.stringify(report, null, 2));
ws.close();
