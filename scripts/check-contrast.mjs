#!/usr/bin/env node
/**
 * WCAG kapısı — app/globals.css içindeki token'lardan iki temayı da ölçer.
 * Bağımlılık yok. Kullanım: node scripts/check-contrast.mjs
 * Eşikler: gövde/yumuşak metin ≥ 4.5:1 · accent üstü metin ≥ 4.5:1 ·
 *          dekoratif etiket (ink-faint) ≥ 3.0:1
 */
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

/** İlk eşleşen bloğun içeriğini döndürür. */
function block(selector) {
  const i = css.indexOf(selector + " {");
  if (i === -1) throw new Error(`CSS bloğu bulunamadı: ${selector}`);
  const start = css.indexOf("{", i) + 1;
  const end = css.indexOf("}", start);
  return css.slice(start, end);
}

function tokens(selector) {
  const out = {};
  for (const m of block(selector).matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim();
  }
  return out;
}

const toRgb = (value) => {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (!hex) throw new Error(`Desteklenmeyen renk: ${value}`);
  const n = parseInt(hex[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const [x, y] = [luminance(toRgb(a)), luminance(toRgb(b))];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** [ön plan, arka plan, eşik, açıklama] */
const checks = [
  ["ink", "bg", 4.5, "gövde metni"],
  ["ink", "surface", 4.5, "kart metni"],
  ["ink-soft", "bg", 4.5, "açıklama metni"],
  ["ink-soft", "surface-2", 4.5, "panel açıklaması"],
  ["accent-ink", "accent", 4.5, "buton metni"],
  ["accent", "bg", 3, "vurgu metni / çizgi"],
  ["ink-faint", "bg", 3, "dekoratif etiket"],
  ["warn", "bg", 4.5, "uyarı etiketi"],
  ["danger", "bg", 4.5, "hata etiketi"],
];

let failed = 0;
for (const [name, selector] of [
  ["koyu", ":root"],
  ['açık', '[data-theme="light"]'],
]) {
  // Açık tema yalnız ezer; eksik token'ları :root'tan devralır.
  const t = { ...tokens(":root"), ...(selector === ":root" ? {} : tokens(selector)) };
  console.log(`\n${name} tema`);
  for (const [fg, bg, min, label] of checks) {
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failed += 1;
    console.log(
      `  ${ok ? "PASS" : "FAIL"}  ${label.padEnd(22)} ${t[fg]} / ${t[bg]} = ${r.toFixed(2)}:1  (min ${min})`,
    );
  }
}

if (failed) {
  console.error(`\n${failed} kontrast kontrolü başarısız.`);
  process.exit(1);
}
console.log("\nKontrast kapısı temiz.");
