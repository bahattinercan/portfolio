# Plan · Cybercore ile tam yeniden tasarım

**Karar:** `C:/Orca/Command Center/Styles/styles/23-cybercore/` (style.md + tokens.json) ·
**Kapsam:** tam yeniden tasarım (yerleşim + bileşen yüzeyleri + token + tipografi) ·
**Hedef:** mevcut "GitHub koyu + yeşil accent" görünümünü, teknik kimliği olan terminal/HUD diline çevirmek.

Kaynak gerçek: `styles/23-cybercore/style.md` (§ Zorunlu kurallar, § Bileşen reçeteleri, § Tuzaklar),
`tokens.json` (`must` / `mustNot` / `components` / `motion` / `typography`), `kit/tokens.css` → `[data-style="cybercore"]`.

## 1. Tasarım kararları (ölçülmüş)

### 1.1 Koyu tema (stil paleti, aynen)

| Token | Değer | Ölçülen kontrast |
|---|---|---|
| `--bg` / `--bg-2` | `#05080a` / `#0a1014` | — |
| `--surface` / `--surface-2` | `#0a1014` / `#0f171c` | — |
| `--ink` | `#d7ffe9` | 18.53:1 |
| `--ink-soft` | `#86c9a6` | 10.44:1 (surface-2 üstünde 9.42:1) |
| `--ink-faint` | `#4d7a63` | 4.09:1 → **yalnız dekoratif etiket**, gövde metni değil |
| `--accent` / `--accent-ink` | `#33ff99` / `#05080a` | 15.21:1 |

### 1.2 Açık tema (stil dosyası eksik bırakıyor, burada tamamlanıyor)

style.md §Koyu mod yalnız 5 token veriyor; proje iki temalı ve 16 token gerekiyor. Türetilen ve **ölçülen** set:

| Token | Değer | Kontrast (bg `#f4fbf6` üstünde) |
|---|---|---|
| `--bg` / `--bg-2` | `#f4fbf6` / `#e9f3ed` | — |
| `--surface` / `--surface-2` | `#ffffff` / `#e6f0ea` | gövde 15.39:1 / 6.32:1 (ink-soft) |
| `--ink` | `#0b1a12` | 17.06:1 |
| `--ink-soft` | `#2f5f47` | 7.01:1 |
| `--ink-faint` | `#557061` | 5.15:1 (dekoratif) |
| `--accent` / `--accent-ink` | `#0b7743` / `#ffffff` | 5.62:1 (beyaz üstü) · 5.35:1 (bg üstü) |
| `--warn` / `--danger` | `#7a4b00` / `#b42318` | 7.05:1 / 6.25:1 |
| `--line` | `rgba(11,119,67,.28)` | — |
| glow | yok (style.md §Koyu mod) | — |

**Sapma (gerekçeli):** style.md açık varyant accent'i `#0f8a4d` → beyaz üstü **4.41:1**, playbook §7 "accent üstü ≥ 4.5:1" kapısını kırar. Bu yüzden `#0b7743` seçildi. Koyu temada sapma yok.

### 1.3 Tipografi

- Tek aile: **JetBrains Mono** (400/700), latin + latin-ext alt kümeleri **kendi sunucumuzdan** (`public/fonts/`, 4 × 7–22 KB woff2) → footer'daki "harici font yok" iddiası korunur, TR diakritikleri (ş/ğ/İ/ı) latin-ext kapsamında (`document.fonts.check(..., "şğıİÖÜç")` = true ile doğrulandı).
- **Kaynak düzeltmesi:** `Styles/kit/fonts` içindeki `jetbrains-mono-700-*.woff2` dosyaları 400 ile **birebir aynı** (md5 eşit), yani orada gerçek bold yok. Bu yüzden statik kesitler `@fontsource/jetbrains-mono@5.2.5` paketinden alındı.
- Ölçek: display 40px (mobil 24) / h2 22 / h3 16 / gövde **15px · 1.65** / etiket 11px · 500 · 0.08em. Ölçü **68ch** (ölçüldü: 68).
- Sans gövde yasak (style.md §Yasaklar).

### 1.4 İmza öğeleri (portfolyoya eşleme)

| İmza | Nerede |
|---|---|
| `~/bahattin` + `>` prompt öneki | nav markası + 6 bölüm başlığı (`aria-hidden` span; ekran okuyucu `>` duymaz) |
| `[ OK ]` / `[ WARN ]` log etiketleri | deneyim satırları, hero availability, açık tema/uyum rozetleri |
| HUD 1px çerçeve (`--line` %35) | kartlar, portre, iş kartı görselleri, iletişim paneli |
| ASCII blok çubuk (20 hücre) | yetenek yüzdeleri (segmentli HUD ölçer; `--w` ile dolar) |
| Renk kodu | yeşil = normal/OK, sarı = not, kırmızı = yok/eksik; **her zaman metin etiketiyle** |
| Scanline + grain %6 (statik) | `body::after`, `pointer-events:none`; animasyon yok → "akan log" yasağı ve strobe riski yok |
| Glow ≤ 3 öğe / ekran | yalnız: birincil CTA, portre çerçevesi, hover'daki kart |
| `$ mail` terminal satırı, `[ EOF ]` | iletişim bölümü, footer |

### 1.5 Diğer kararlar

- **Radius 0** (istisna `--radius-lg: 2px`). Kapsül/hap etiketler (`999px`) tamamen kalkar.
- **Yumuşak gölge yok**; `--shadow` = `0 0 10px rgba(51,255,153,.28)`, hover'da %20 artar. Ölçüldü: koyu temada glow'lu öğe **3** (2 birincil CTA + portre çerçevesi) → bütçe aşılmadı.
- **Hareket:** 90ms basma / 160–240ms geçiş `steps(4)`; `prefers-reduced-motion` → tüm geçiş ve reveal kapalı (mevcut davranış korunur).
- **Duotone tekniği:** `filter: grayscale(1) contrast(1.4) brightness(.82)` + `::after` accent multiply (%46). Saf filter ile (sepia + hue-rotate) beyaz zemin yıkandığı için katman tercih edildi; açık temada `screen` + %30 ile yumuşatılır.
- **Ölçülen sapma — ASCII blok glifleri:** `▓`/`░` (U+2591/2593) JetBrains Mono'nun latin/latin-ext alt kümelerinde **yok**; fallback font karışımı olurdu. Bu yüzden görsel olarak aynı, glif bağımlılığı olmayan **20 hücreli CSS segment ölçer** kullanıldı (`repeating-linear-gradient` + `--w`).
- **İş görselleri:** varsayılan `grayscale(.55)`, hover'da tam renk — ham duotone ekran görüntüsünü okunmaz yapıyor.
- **Nav aktif durumu:** `aria-current="true"` + `>` öneki; eşik 160px (yapışkan menü 56 + `scroll-padding-top` 76 + `scroll-margin-top` 72 → çapa atlayışında hedef bölüm de "geçmiş" sayılır).
- Dokunma hedefi ≥ 44px (40px görünen buton + padding), odak: 1px accent + `outline-offset: 2px`.

## 2. Dokunulacak dosyalar

| Dosya | İş | Boyut |
|---|---|---|
| `app/globals.css` | **Yeniden yazım** (870 satır): token bloğu, `@font-face`, mono ölçek, scanline/grain, HUD yüzeyler, ASCII çubuk, log listesi, tüm bileşen reçeteleri | ~2 katı |
| `components/Portfolio.tsx` | Hero prompt + spec paneli, bölüm başlıklarında `>` öneki, deneyim `[ OK ]` log satırı, ASCII yetenek çubukları, aktif nav (scroll-spy), iletişim terminal paneli, `[ EOF ]` footer | 484 satır |
| `components/Portrait.tsx` | HUD çerçeve + duotone + `[ İŞE AÇIK ]` rozeti | 33 satır |
| `app/layout.tsx` | font `preload` (`<link>`), `themeColor` `#05080a` / `#f4fbf6`; dil/tema bootstrap betiği **aynen korunur** | 85 satır |
| `content.ts` | **Yalnız ekleme:** `ui.spec` (Konum / Deneyim / Odak / Durum etiketleri), `ui.log` (`OK`/`WARN`/`EOF`) — değerler mevcut veriden, uydurma içerik yok | +25 satır |
| `public/fonts/*.woff2` | 4 yeni dosya (fontsource statik kesitler) | ~58 KB |
| `scripts/check-contrast.mjs` | Yeni: `globals.css`'ten token'ları okuyup iki temada WCAG kapısını ölçer (bağımlılık yok) | ~90 satır |
| `scripts/qa-shot.mjs` · `scripts/qa-check.mjs` | Yeni: headless Edge + CDP ile ekran görüntüsü ve kabul kontrolü (bağımlılık yok) | ~230 satır |
| `docs/plans/cybercore-redesign.md` | bu plan | — |

**Dokunulmayacak:** `public/` görselleri ve CV'ler, `content.ts` metin gövdesi, SEO metadata, dil/tema tercih mantığı, reveal gözlemcisi.

## 3. Fazlar

| Faz | İş | Çıktı |
|---|---|---|
| 0 | `npm ci` (node_modules yok), `git switch -c design/cybercore`, `kit/fonts`'ten 4 woff2 kopyala, baseline `npm run build` | temiz taban + geri dönüş noktası |
| 1 | Token + tipografi: `:root` / `[data-theme="light"]` tam set, `@font-face`, ölçek, radius/shadow, scanline+grain, focus | renk-tipografi omurgası |
| 2 | Bileşen katmanı: topbar/nav, hero, buton, kart, chip, ASCII çubuk, deneyim logu, iş kartı, vaka satırı, eğitim listesi, iletişim paneli, footer | CSS tamam |
| 3 | TSX: prompt başlıklar, hero spec paneli, scroll-spy aktif nav, `[ OK ]` etiketleri, ASCII çubuk işaretlemesi, portre HUD, `content.ts` eklemeleri | sayfa çalışır |
| 4 | Kapı: `scripts/check-contrast.mjs`, tsc, build, 1440/390 + koyu/açık headless ekran görüntüsü, gözle QA | kanıt |

## 4. Kabul ölçütü (ölçülebilir)

1. `grep -c "border-radius" app/globals.css` → yalnız `0`/`2px`/`var(--radius*)` değerleri; `999px` ve `20px` **yok**.
2. Tüm metin `--font-*` üzerinden mono; hiçbir yerde `sans-serif` yığını kalmadı (`-apple-system` grep → 0).
3. Gövde 15px/1.65, ölçü ≤ 68ch; 13px altı yalnız etiket katmanı.
4. Kontrast kapısı iki temada temiz: gövde ≥ 7:1, ink-soft ≥ 4.5:1, accent üstü ≥ 4.5:1, ink-faint yalnız dekoratif.
5. Glow'lu öğe sayısı ekran başına ≤ 3 (`grep -c "var(--shadow)"` ile sayılır).
6. İmza seti görünür: `>` öneki (6 başlık), `[ OK ]` (deneyim + hero), HUD çerçeve, ASCII çubuk, scanline.
7. Renk tek başına anlam taşımıyor: her durum renginin metin etiketi var.
8. İşlev korunur: dil TR/EN, tema koyu/açık + `localStorage`, FOUC gizleme, reveal animasyonu, CV linkleri, klavye odağı görünür, `aria-current` nav.
9. `npx tsc --noEmit` ve `npm run build` temiz; konsolda hata yok.
10. 1440 ve 390 px'te yatay taşma yok; TR diakritikler mono fontta doğru (ş ğ İ ı) render.

## 5. Doğrulama komutları

```bash
cd C:/Orca/portfolio
npm ci                                # node_modules yok (baseline'da doğrulandı)
npx tsc --noEmit                      # tip kapısı
npm run build                          # üretim derlemesi
node scripts/check-contrast.mjs        # WCAG kapısı (iki tema)

# Görsel QA + kabul kontrolü (headless Edge, CDP)
npx next start -p 3210 &
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new \
  --disable-gpu --hide-scrollbars --remote-debugging-port=9222 \
  --user-data-dir=.qa/profile about:blank &
node scripts/qa-check.mjs                                    # ölçülen kabul tablosu
node scripts/qa-shot.mjs dark  tr 1440 docs/plans/shot-dark-1440.png 0 1600
node scripts/qa-shot.mjs light tr 1440 docs/plans/shot-light-1440.png 0 1600
node scripts/qa-shot.mjs dark  en 390  docs/plans/shot-dark-390.png  0 1600
```

**Bilinen ön koşul:** `npm run lint` bugün kırık — `node_modules` yok **ve** Next 16'da `next lint` kaldırıldı. Bu yüzden kapı `tsc + build`; `package.json` lint betiğinin düzeltilmesi ayrı iş (bu plana dahil değil).

## 6. Riskler ve karşılıkları

| Risk | Karşılık |
|---|---|
| Mono gövde yorucu (style.md kendi uyarısı) | 15px/1.65, 68ch ölçü, 13px taban yasağı; uzun "Nasıl Çalışıyorum" bölümünde satır aralığı 1.7 |
| "Kod editörü teması" gibi kalma | prompt öneki + log etiketleri + HUD çerçeve üçlüsü zorunlu (style.md 3 saniye testi) |
| Glow abartısı → migren/klişe | ≤ 3 öğe, yalnız CTA/portre/hover; scanline statik |
| Ekran görüntüleri duotone'da okunmaz | iş görselleri `grayscale(.55)`, hover'da renk |
| Açık temada kontrast | `#0b7743` accent + `#2f5f47` ink-soft, `check-contrast.mjs` kapısı |
| Font FOUT / CLS | `font-display: swap` + latin alt kümesi preload |
| TR diakritik kırpılması | latin-ext dosyası + kabul ölçütü 10 |

## 7. Geri dönüş

- Çalışma dalı: `design/cybercore` (başlangıç `main`, çalışma ağacı temiz — yalnız `docs/` izlenmiyor).
- Geri dönüş: `git switch main && git branch -D design/cybercore` → site eski görünüme döner; `docs/plans/` ve `docs/design-style-shortlist/` izlenmediği için kaybolmaz.
- Faz bazlı commit: (1) token+font, (2) css bileşenler, (3) tsx, (4) kapı+ekran görüntüleri → tek faz geri alınabilir.

## 8. Uygulama sonucu (ölçülen)

`node scripts/qa-check.mjs` çıktısı (koyu tema, 1440×900):

| Kontrol | Ölçülen | Ölçüt |
|---|---|---|
| Gövde fontu | `"JetBrains Mono", ui-monospace, …` · 400/700 yüklü | tek aile mono |
| Gövde ölçüsü | 15px / 24.75px (1.65) | 15px / ≥1.6 |
| En uzun paragraf | **68ch** | ≤ 68ch |
| Kart / buton / çip radius | 2px / 0px / 0px | ≤ 2px |
| Prompt önekli başlık | 7 | 7 bölüm |
| Log etiketi (`[ OK ]` / `[ N/A ]` / `[ EOF ]`) | 10 | imza seti |
| Glow'lu öğe (görünür) | **3** | ≤ 3 |
| Aktif nav (`aria-current`) | `İşler` (#isler'e atlayınca) | doğru bölüm |
| Tema / dil düğmesi | dark→light · tr→en | işlev korunur |
| TR diakritik (`şğıİÖÜç`) | `true` | latin-ext yüklü |
| Kontrast kapısı | `node scripts/check-contrast.mjs` → temiz (iki tema 18/18 PASS) | §4.4 |
| Yatay taşma (1440 / 390) | yok | §4.10 |
| `tsc --noEmit` · `npm run build` | temiz | §4.9 |

Ekran görüntüleri: `docs/plans/shot-dark-1440.png` · `shot-light-1440.png` · `shot-dark-390.png`.
