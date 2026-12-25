# Mupltec Redesign — Design Direction (agent 2/5)

Read-only design output for the **Copy agent** (fills `[COPY: EN …]`, rewrites corrupted AR) and the **Builder**. Frozen contracts: audit §6 (WhatsApp) and §7 (JS DOM) — those names/DOM shapes stay; everything else may change. Every new leaf `[data-en]` needs a matching `data-ar` on the **same element** (never inside it). `[PENDING owner]` = never ship invented content.

## 1. Art direction

- **One dark gallery wall.** Every page near-black (`#0D0C0B`), full-bleed, off-white type, photography as the only colour. Sections separate by air and 1px warm hairlines — no alternating light/dark bands, no tinted panels.
- **Editorial serif, centred, unhurried.** *Instrument Serif* large, tight leading, centred hero/page headers, wide margins, one short narrow supporting line. No highlighted words, uppercase eyebrows or italic accent words.
- **Image-led, no card chrome.** Full-bleed strip of tall crops under the hero; elsewhere photos sit directly on the background with a hairline caption. No rounded image cards, shadows, overlays, badges.
- **One action per screen.** One solid off-white pill (WhatsApp, existing `wa.me` links) plus one quiet underlined link; everything else is a plain link. Hierarchy = contrast + scale + whitespace. No accent colour, gradients, glows, glass blur.
- **Rejects:** light paper palette, hero slider, 3 equal CTAs, uppercase tracked labels, icon-in-a-box rows, identical 3-up card grids, fade-in on every section, emoji, vague claims, audit §4 leftovers (light overrides, grayscale hovers, gradient scrims).

## 2. Design tokens

### 2.1 `tokens.scss` — remap existing names (one edit turns legacy rules dark)

```scss
// Warm near-black monochrome. No accent colour.
$c-black: #0D0C0B; $c-white: #F2EFE9; $c-stone: #2A2825; $c-neutral: #A8A29A;
$c-ink: #F2EFE9; $c-graphite: #C9C4BA; $c-fog: #8A857D;
$c-stone-soft: #171614; $c-mist: #121110; $c-paper: #0D0C0B;
$c-surface: #171614; $c-surface-alt: #121110; $c-surface-dark: #0D0C0B;
$c-text: #F2EFE9; $c-text-muted: #A8A29A; $c-text-soft: #8A857D; $c-text-inverted: #0D0C0B;
$c-border: rgba(242,239,233,.14);        // hairlines only
$c-border-strong: #6A665F;               // 3.17:1 on surface — inputs, outline buttons
$c-border-dark: rgba(242,239,233,.14);
$c-danger: #F29A8A; $c-focus: #F2EFE9;   // error 9.0:1
$c-overlay: rgba(13,12,11,.45); $c-overlay-strong: rgba(13,12,11,.72);
```
Shadows only: `0 2px 8px rgba(0,0,0,.35)` / `0 8px 28px rgba(0,0,0,.45)` / `0 16px 48px rgba(0,0,0,.55)` (last one: `.wa-float` and lightbox controls only).

### 2.2 Typography

```scss
$ff-display: 'Instrument Serif', 'Iowan Old Style', Georgia, serif;
$ff-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
$ff-arabic-display: 'Amiri', Georgia, serif;
$ff-arabic-body: 'IBM Plex Sans Arabic', 'Inter', sans-serif;
```
`base.scss` font import (replaces line 9):
```scss
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&display=swap');
```
Fluid scale — `--fs-hero: clamp(2.75rem,7.4vw,6.5rem)` `lh .98 ls -.02em`; `--fs-display: clamp(2.25rem,5.4vw,4.5rem)` `lh 1`; `--fs-h1: clamp(2.5rem,6vw,5rem)` `lh 1`; `--fs-h2: clamp(1.875rem,3.6vw,3.25rem)` `lh 1.05 ls -.015em`; `--fs-h3: clamp(1.5rem,2.4vw,2.125rem)` `lh 1.15`; `--fs-h4: clamp(1.25rem,1.8vw,1.5rem)` `lh 1.2`; `--fs-lead: clamp(.9375rem,1.05vw,1.0625rem)` `lh 1.6`; `--fs-body: 1rem` `lh 1.6`; `--fs-small: .875rem` `lh 1.55`; `--fs-xs: .75rem` `lh 1.4`.

Rules: display weight `400` only (Instrument Serif has one weight — never fake bold); body `400`/`500` (no 300 on dark, no 600). Negative tracking only: `-.02em` hero/h1/display, `-.015em` h2, `-.01em` h3/h4, `0` elsewhere — **no positive tracking anywhere**. `h1..h4 { font-family: var(--ff-display); font-weight: 400; line-height: var(--lh-heading); letter-spacing: var(--ls-tight); text-wrap: balance; }`

```scss
html[lang='ar'] {
  --ff-display: var(--ff-arabic-display); --ff-body: var(--ff-arabic-body);
  --fs-hero: clamp(2.5rem, 6.4vw, 5.5rem);        // Amiri reads smaller
  * { letter-spacing: 0 !important; text-transform: none !important; }
  h1, h2, h3, h4 { line-height: 1.35; font-weight: 400; }
  p, li, .btn, .nav__link { line-height: 1.8; }
}
```

### 2.3 Layout, radii, motion

- Keep the 8px `--sp-1…9` names/values; retune `--section-py: clamp(4.5rem,10vw,9rem)`, `--section-py-compact: clamp(3rem,6vw,5rem)`.
- `--max-w: 1280px`, `--max-w-wide: 1440px`, `--max-w-narrow: 640px`; container padding-inline `clamp(1.25rem,5vw,3rem)`; `--nav-h: 72px` (64px <768px).
- `--radius-pill: 9999px` (buttons, chips, lang toggle, wa-float, social); `--radius-input: 2px` (inputs, status panel); images `0`. Keep legacy `$radius-sm/md/lg/xl: 0`.
- `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-in-out: cubic-bezier(.45,0,.55,1)`, `--dur-fast: .2s`, `--dur-med: .4s`, `--dur-slow: .9s`.
- `:root { color-scheme: dark }` (native selects, date/time pickers, scrollbars); `body { background: var(--c-paper); color: var(--c-text) }`; `::selection { background: var(--c-white); color: var(--c-black) }`.
- `theme-color` → `#0D0C0B` in all 10 pages; `public/site.webmanifest` `background_color`/`theme_color` → `#0D0C0B`.

### 2.4 Contrast (WCAG AA)

`#F2EFE9` on `#0D0C0B` **16.9:1** (AAA) · on `#171614` **15.8:1** · `#A8A29A` on `#0D0C0B` **7.7:1** · on `#171614` **7.1:1** · `#8A857D` on `#0D0C0B` **5.3:1** (AA, 13px+ labels only) · on `#171614` **4.95:1** · `#0D0C0B` on `#F2EFE9` pill **16.9:1** · `#F29A8A` error **9.0:1** · `#6A665F` input border on surface **3.17:1** (non-text) · focus ring `#F2EFE9` **16.9:1**. Never `#8A857D` on `#2A2825` (3.4:1) — placeholders only.

## 3. Components

Global focus: `:focus-visible { outline: 2px solid var(--c-focus); outline-offset: 3px }` — no `outline: none` without a replacement.

### 3.1 Nav (both states dark; no JS change)

DOM unchanged: `.nav` > `.nav__inner` > brand / `.nav__links` / `.nav__actions`; `.nav__mobile` stays a **sibling** of `.nav`.

```scss
.nav { position: fixed; inset-block-start: 0; inset-inline: 0; height: var(--nav-h);
  z-index: calc(var(--z-nav) + 2); display: flex; align-items: center;
  background: transparent; border-bottom: 1px solid transparent;
  transition: background-color .3s var(--ease-out), border-color .3s var(--ease-out); }
.nav--transparent { background: transparent; border-bottom-color: transparent; }
.nav--solid { background: var(--c-paper); border-bottom-color: var(--c-border); }
.nav__inner { display: flex; align-items: center; gap: 1.5rem; width: 100%;
  max-width: var(--max-w-wide); margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 2.5rem); }
.nav__links { display: none; align-items: center; gap: clamp(1rem, 2.2vw, 1.75rem);
  margin-inline-start: auto; }
.nav__actions { display: flex; align-items: center; gap: .75rem; }
.nav__logo-img { height: 30px; width: auto; filter: brightness(0) invert(1); opacity: .95; }
.nav__link { font-size: .875rem; font-weight: 400; letter-spacing: 0; text-transform: none;
  color: var(--c-text); opacity: .72; padding-block: .5rem; }
.nav__link:hover, .nav__link.active { opacity: 1; }
```
- Language toggle: pill, `height: 32px`, `border: 1px solid var(--c-border-strong)`, `border-radius: var(--radius-pill)`; `.lang-btn { padding: 0 .625rem; font-size: .75rem; letter-spacing: 0 }`; `.lang-btn.active { background: var(--c-white); color: var(--c-black) }` (same in both nav states).
- Toggle: 40×40 hit area, 18×1.5px bars `var(--c-white)`, gap 5px.
- ≥768px: `.nav__links { display: flex }`, `.nav__toggle { display: none }`.
- **Mobile menu** `.nav__mobile`: fixed inset 0, `background: var(--c-paper)`, `padding: calc(var(--nav-h) + 2rem) clamp(1.25rem,6vw,2rem) calc(2rem + env(safe-area-inset-bottom))`, flex column, `opacity:0; visibility:hidden` → `.active { opacity:1; visibility:visible }` (`.3s`). Links: Instrument Serif `clamp(1.75rem,7vw,2.5rem)`, `padding-block:.875rem`, `border-bottom: 1px solid var(--c-border)`, `.active` underlined (not italic). Menu CTA at the bottom: `.nav__mobile .btn { margin-top: auto; align-self: flex-start }` with the DEFAULT `wa.me` href and `data-track-location="mobile_menu"`.
- **Markup fix:** delete `aria-hidden="true"` from `.nav__mobile` in all 10 pages (CSS `visibility:hidden` already hides it from AT when closed; audit #6 otherwise makes the open menu unreachable). Also delete stale `class="nav__link active"` — `Nav.js` sets it.

### 3.2 Buttons

```scss
.btn { display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
  min-height: 48px; padding: 0 1.75rem; border: 1px solid transparent;
  border-radius: var(--radius-pill); font-size: .875rem; font-weight: 500;
  letter-spacing: 0; text-transform: none; line-height: 1; white-space: nowrap; cursor: pointer;
  transition: background-color .2s var(--ease-out), color .2s var(--ease-out), border-color .2s var(--ease-out); }
.btn--lg { min-height: 52px; padding-inline: 2rem; font-size: .9375rem; }
.btn--sm { min-height: 38px; padding-inline: 1.125rem; font-size: .8125rem; }
.btn--primary, .btn--light { background: var(--c-white); color: var(--c-black); border-color: var(--c-white); }
.btn--primary:hover, .btn--light:hover { background: #fff; border-color: #fff; }
.btn--primary:active, .btn--light:active { background: #DCD7CD; border-color: #DCD7CD; }
.btn--outline { background: transparent; color: var(--c-text); border-color: var(--c-border-strong); }
.btn--outline:hover { background: rgba(242,239,233,.07); border-color: var(--c-text); }
.btn--ghost { background: transparent; color: var(--c-text); border-color: transparent;
  padding-inline: 0; min-height: 44px; position: relative; }
.btn--ghost::after { content:''; position:absolute; inset-inline:0; bottom:9px; height:1px;
  background: currentColor; transform: scaleX(0); transform-origin: inline-start;
  transition: transform .3s var(--ease-out); }
.btn--ghost:hover::after, .btn--ghost:focus-visible::after { transform: scaleX(1); }
.btn[disabled], .btn.is-loading { opacity: .45; pointer-events: none; }
```
`.btn--light` must read as the same light pill (all CTA bands are dark now); delete the old `.cta-band .btn--outline` inversions. `.arrow-link`: 14px/500, no uppercase/tracking, `text-decoration: underline; text-underline-offset: 4px`; `html[dir='rtl'] .arrow-link__icon { transform: scaleX(-1) }`.

### 3.3 Section header / page header

```scss
.section-header { text-align: center; margin-bottom: clamp(2.5rem, 6vw, 4.5rem); }
.section-header__kicker, .label { display: block; font-size: .8125rem; font-weight: 500;
  letter-spacing: 0; text-transform: none; color: var(--c-fog); margin-bottom: .875rem; }
.section-header__title { font-size: var(--fs-h2); font-weight: 400; line-height: 1.05;
  letter-spacing: -.015em; max-width: 22ch; margin-inline: auto; }
.section-header__desc { font-size: 1rem; color: var(--c-text-muted); line-height: 1.65;
  max-width: 52ch; margin: 1rem auto 0; }
.section-header--start { text-align: start; }
.section-header--start .section-header__title,
.section-header--start .section-header__desc { margin-inline: 0; }
.page-header { padding-block: calc(var(--nav-h) + clamp(3.5rem,9vw,7rem)) clamp(2.5rem,6vw,4.5rem);
  text-align: center; border-bottom: 1px solid var(--c-border); }
.page-header__title { font-size: var(--fs-h1); max-width: 20ch; margin-inline: auto; }
.page-header__desc { margin: 1.25rem auto 0; max-width: 50ch; color: var(--c-text-muted); }
.page-header--article { border-bottom: none; padding-bottom: 0; }
```

### 3.4 Project strip (home, replaces the slider)

```html
<ul class="project-strip" aria-label="[COPY: EN Selected projects]">
  <li class="project-strip__item"><a class="project-strip__link" href="portfolio.html">
    <img src="/images/projects/project-villa-doha.jpg" width="625" height="650"
         alt="[COPY: EN descriptive alt]" loading="eager" decoding="async">
    <span class="project-strip__caption">
      <span class="project-strip__name" data-en="Villa Doha" data-ar="[COPY: AR]">Villa Doha</span>
      <span class="project-strip__meta" data-en="Residential · West Bay, Doha · Full Design &amp; Fit-Out" data-ar="[COPY: AR]">…</span>
    </span></a></li><!-- ×6 -->
</ul>
```

```scss
.project-strip { display: flex; gap: 8px; margin: 0; padding: 0; list-style: none;
  overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory;
  scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.project-strip::-webkit-scrollbar { display: none; }
.project-strip__item { flex: 0 0 76%; scroll-snap-align: start; }
@media (min-width: 768px) { .project-strip__item { flex: 0 0 clamp(260px, 27vw, 360px); } }
.project-strip__link { display: block; overflow: hidden; }
.project-strip__link img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover;
  background: var(--c-stone); transition: transform .9s var(--ease-out); }
.project-strip__link:hover img { transform: scale(1.03); }
.project-strip__caption { display: flex; flex-direction: column; gap: .25rem; padding-top: .75rem; }
.project-strip__name { font-family: var(--ff-display); font-size: 1.125rem; line-height: 1.2; }
.project-strip__meta { font-size: .75rem; color: var(--c-fog); }
```
No `data-lightbox` (strip is navigation, keyboard-usable). Only repo facts in captions: project name + `Residential · Doha`-style category; scope string only for Villa Doha. **Never** `project-interior-living.jpg` (300×300) in the strip.

### 3.5 Project card (portfolio, case-study gallery)

```scss
.project-card__media { overflow: hidden; background: var(--c-stone); aspect-ratio: 4 / 5; }
.project-card__media img { width: 100%; height: 100%; object-fit: cover;
  transition: transform .9s var(--ease-out); }
.project-card:hover .project-card__media img { transform: scale(1.03); }
.project-card__meta { display: flex; flex-direction: column; align-items: flex-start;
  gap: .25rem; padding-top: .875rem; }
.project-card__name { font-family: var(--ff-display); font-size: var(--fs-h4); font-weight: 400;
  line-height: 1.2; letter-spacing: -.01em; }
.project-card__category { font-size: .75rem; color: var(--c-fog); white-space: normal; }
```
Delete `.works__grid` offsets and odd/even ratio rules. Meta = room type (from the name), location, scope **only where the repo has it**.

### 3.6 Service list / service detail

```scss
.service-list { border-top: 1px solid var(--c-border); }
.service-row { display: grid; grid-template-columns: 2.25rem minmax(0,1fr) 1.5rem;
  align-items: baseline; gap: .25rem 1.25rem; padding-block: clamp(1.25rem,2.6vw,1.875rem);
  border-bottom: 1px solid var(--c-border); color: var(--c-text); }
@media (min-width: 768px) { .service-row { grid-template-columns: 3rem minmax(0,1.05fr) minmax(0,1.4fr) 1.5rem;
  align-items: start; } }
.service-row__index { font-size: .8125rem; font-variant-numeric: tabular-nums;
  color: var(--c-fog); letter-spacing: 0; }
.service-row__name { font-family: var(--ff-display); font-size: clamp(1.5rem,2.8vw,2.25rem);
  font-weight: 400; line-height: 1.1; letter-spacing: -.01em; }
.service-row__desc { display: none; font-size: .9375rem; color: var(--c-text-muted); max-width: 52ch; }
@media (min-width: 768px) { .service-row__desc { display: block; } }
.service-row__arrow { color: var(--c-fog); transition: transform .3s var(--ease-out); }
.service-row:hover .service-row__arrow { transform: translateX(6px); }
html[dir='rtl'] .service-row__arrow { display: inline-block; transform: scaleX(-1); }
```
Delete the light-theme hover (black fill + padding shift). Services page card → editorial row (no box, no hover fill):
```scss
.services-detail-grid { display: grid; grid-template-columns: 1fr; }
.service-detail-card { display: grid; grid-template-columns: 1fr; gap: .75rem 1.5rem;
  padding-block: clamp(1.75rem,3.5vw,2.75rem); border-top: 1px solid var(--c-border); background: transparent; }
.service-detail-card:last-child { border-bottom: 1px solid var(--c-border); }
@media (min-width: 900px) { .service-detail-card {
  grid-template-columns: minmax(0,1fr) minmax(0,1.4fr); column-gap: clamp(2rem,6vw,6rem);
  grid-template-areas: "tier feat" "name feat" ". action"; }
  .service-detail-card__tier { grid-area: tier; } .service-detail-card__name { grid-area: name; }
  .service-detail-card__features { grid-area: feat; }
  .service-detail-card__action { grid-area: action; align-self: start; } }
.service-detail-card__tier { font-size: .8125rem; letter-spacing: 0; text-transform: none;
  color: var(--c-fog); font-variant-numeric: tabular-nums; }
.service-detail-card__name { font-family: var(--ff-display); font-size: clamp(1.75rem,3vw,2.5rem);
  font-weight: 400; line-height: 1.05; margin: 0; }
.service-detail-card__feature { font-size: .9375rem; color: var(--c-text-muted); }
.service-detail-card__feature::before { content: '—'; color: var(--c-fog); }
```

### 3.7 Process / trust / FAQ

- **Process**: page bg, `border-top: 1px solid var(--c-border)`; `process__inner` grid `minmax(0,1fr) minmax(0,1.618fr)` gap `clamp(2.5rem,7vw,7rem)` ≥1024px. Steps are **stacked hairline rows**, not 3 cards:
```scss
.process__steps { display: grid; grid-template-columns: 1fr; gap: 0; }
.process__step { display: grid; grid-template-columns: 2.5rem minmax(0,1fr); gap: .25rem 1.25rem;
  padding-block: clamp(1.25rem,2.4vw,1.75rem); border-top: 1px solid var(--c-border); }
.process__num { grid-column: 1; font-size: .8125rem; letter-spacing: 0; color: var(--c-fog); }
.process__step-title { grid-column: 2; font-family: var(--ff-display);
  font-size: clamp(1.5rem,2.4vw,1.875rem); font-weight: 400; line-height: 1.15; }
.process__text { grid-column: 2; font-size: .9375rem; color: var(--c-text-muted); max-width: 56ch; }
```
Keep the three real steps already in `index.html` (Share your brief / Design direction / Concept to completion); invent no durations.
- **Trust**: statement left, facts right; `grid-template-columns: 1fr` → `minmax(0,1fr) minmax(0,1fr)` gap `clamp(2.5rem,7vw,6rem)` ≥900px; `.trust { padding-block: var(--section-py); border-top: 1px solid var(--c-border) }`; `.trust__title { font-size: var(--fs-h2); max-width: 20ch }`; `.trust__text { margin-top: 1.25rem; color: var(--c-text-muted); max-width: 44ch }`.
```scss
.fact { display: flex; justify-content: space-between; align-items: baseline; gap: 1.5rem;
  padding-block: 1rem; border-top: 1px solid var(--c-border); }
.fact:last-child { border-bottom: 1px solid var(--c-border); }
.fact__label { font-size: .8125rem; color: var(--c-fog); letter-spacing: 0; }
.fact__value { font-size: .9375rem; color: var(--c-text); text-align: end; }
```
Facts = only the four in the repo: `Established 2008`, `Studios Doha · Beirut`, `Sectors Residential · Commercial · Hospitality`, `Scope Design to fit-out`. Delete `.intro*` from home and `layout.scss`.
  **Testimonial `[PENDING owner]`**: the existing quote is anonymous and its AR is corrupted (audit #12) — omit until a sourced quote is approved. When approved: two separate leaves in a `<figure>` — `blockquote.trust__quote-text[data-en][data-ar]` and `figcaption.trust__quote-cite[data-en][data-ar]`. No nested `data-en`.
- **FAQ** (native `<details>`; answers `[PENDING owner]` — omit the section rather than ship filler):
```html
<div class="faq__list"><details class="faq__item">
  <summary class="faq__q"><span data-en="[COPY: EN question]" data-ar="[COPY: AR]">…</span></summary>
  <p class="faq__a" data-en="[COPY: EN answer]" data-ar="[COPY: AR]">…</p>
</details></div>
```
```scss
.faq__list { border-top: 1px solid var(--c-border); }
.faq__item { border-bottom: 1px solid var(--c-border); }
.faq__q { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem;
  padding-block: 1.25rem; cursor: pointer; list-style: none; font-family: var(--ff-display);
  font-size: clamp(1.25rem,2vw,1.5rem); line-height: 1.25; }
.faq__q::-webkit-details-marker { display: none; }
.faq__q::after { content: '+'; font-family: var(--ff-body); font-size: 1.375rem;
  color: var(--c-fog); transition: transform .25s var(--ease-out); }
.faq__item[open] .faq__q::after { transform: rotate(45deg); }
.faq__a { margin: 0 0 1.5rem; max-width: 60ch; font-size: .9375rem; line-height: 1.75;
  color: var(--c-text-muted); }
```
Answers limited to repo facts (services, cities, scope, how to start) — no prices, timelines or counts.

### 3.8 CTA band + footer

`.cta-band`: page bg, `border-top: 1px solid var(--c-border)`, `padding-block: clamp(5rem,13vw,10rem)`, `text-align:center`; title `var(--fs-display)`, `max-width:18ch; margin-inline:auto`; desc `margin:1.25rem auto 0; max-width:46ch; color: var(--c-text-muted)`; actions `margin-top:2.25rem; justify-content:center; gap:1rem 1.75rem`. On every page **swap classes only**: WhatsApp anchor → `.btn--light` (solid pill), Contact/Booking anchor → `.btn--ghost`. Keep hrefs, `data-track`, `data-track-location`, labels byte-identical.

`.footer`: page bg, `border-top: 1px solid var(--c-border)`, `padding-block: clamp(3.5rem,7vw,5.5rem) 2rem`; grid `1.4fr 1fr 1fr 1fr` gap 2.5rem ≥768px; `.footer__logo-img { height: 32px }`; `.footer__tagline { color: var(--c-text-muted); font-size:.875rem; max-width:30ch }`; `.footer__heading { font-family: var(--ff-body); font-size:.8125rem; font-weight:500; letter-spacing:0; text-transform:none; color: var(--c-fog) }`; `.footer__links { gap:.625rem }`; `.footer__link { font-size:.875rem; color: var(--c-text-muted); width: fit-content }` hover `var(--c-text)`; social = 40px circles, 1px `var(--c-border)`; `.footer__bottom { border-top:1px solid var(--c-border); padding-top:1.5rem; font-size:.75rem; color: var(--c-fog); flex-direction:row; justify-content:space-between }` ≥768px. Make the email a `mailto:` link in **all 10 footers** (audit #23).

### 3.9 Forms (restyle only)

```scss
.form-label { display: block; font-size: .8125rem; font-weight: 500; letter-spacing: 0;
  text-transform: none; color: var(--c-text-muted); margin-bottom: .5rem; }
.form-input, .form-select, .form-textarea { width: 100%; min-height: 48px; padding: .75rem 1rem;
  background: var(--c-surface); color: var(--c-text); border: 1px solid var(--c-border-strong);
  border-radius: var(--radius-input); font-size: .9375rem; line-height: 1.4;
  transition: border-color .2s, background-color .2s; }
.form-input::placeholder, .form-textarea::placeholder { color: var(--c-fog); }
.form-input:focus, .form-select:focus, .form-textarea:focus {
  outline: 2px solid var(--c-focus); outline-offset: 2px;
  border-color: var(--c-text); background: #1A1816; }
.form-input.error, .form-select.error, .form-textarea.error,
.form-input[aria-invalid='true'], .form-select[aria-invalid='true'],
.form-textarea[aria-invalid='true'] { border-color: var(--c-danger); }
.form-error { color: var(--c-danger); font-size: .8125rem; margin-top: .375rem; }
.form-textarea { min-height: 148px; resize: vertical; }
.form-group { margin-bottom: 1.25rem; }
.form-row { gap: 0 1.25rem; }
.form-select { appearance: none; padding-inline-end: 2.5rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23A8A29A' stroke-width='1.5'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 1rem center; }
html[dir='rtl'] .form-select { background-position: left 1rem center; }
.form-select option { background: var(--c-surface); color: var(--c-text); }
::-webkit-calendar-picker-indicator { filter: invert(1); opacity: .65; }
.form-status { background: var(--c-surface); border: 1px solid var(--c-border-strong);
  border-radius: var(--radius-input); padding: clamp(1.5rem,3vw,2rem); }
.form-status__title { font-size: var(--fs-h3); }
.form-status__text { color: var(--c-text-muted); font-size: .9375rem; }
.form-status__actions { gap: .75rem 1rem; margin-top: 1.25rem; }
.form-status--error { border-color: var(--c-danger); }
```
Do **not** touch ids, names, option values/order, `.form-group`/`.form-label` wrappers, `#error-*`/`#booking-error-*`, `.hp-field`, `[data-honeypot]`, or any label/option text — they are embedded in the WhatsApp message (audit §6.3/§6.4).

### 3.10 Floating WhatsApp (CSS only)

```scss
.wa-float { position: fixed;
  inset-inline-end: calc(clamp(1rem,2.5vw,1.75rem) + env(safe-area-inset-right, 0px));
  inset-block-end: calc(clamp(1rem,2.5vw,1.75rem) + env(safe-area-inset-bottom, 0px));
  z-index: calc(var(--z-nav) - 10); display: inline-flex; align-items: center;
  justify-content: center; width: 52px; height: 52px; border-radius: var(--radius-pill);
  background: #25D366; color: #fff; box-shadow: var(--shadow-lg); }
@media (min-width: 768px) { .wa-float { width: 56px; height: 56px; } }
.wa-float svg { width: 26px; height: 26px; }
.wa-float::before { display: none; }   /* kill the pulse ring */
.wa-float__tooltip { position: absolute; inset-block-start: 50%;
  inset-inline-end: calc(100% + 10px); transform: translateY(-50%);
  padding: .4rem .75rem; border-radius: var(--radius-pill); background: var(--c-surface);
  border: 1px solid var(--c-border-strong); color: var(--c-text); font-size: .75rem; }
@media (hover: none) { .wa-float__tooltip { display: none; } }
```
Logical properties replace the `right`/`left` + RTL overrides. Keep `z-index` below nav/mobile menu/lightbox. 52px mobile, bottom corner, never over a CTA (footer always leaves scroll room below the forms). Global focus ring applies on green.

### 3.11 Lightbox, before/after, filters

- Lightbox: `background: rgba(10,9,8,.96)`; image `max-width:90vw; max-height:84vh; object-fit:contain; box-shadow:none`; controls 44×44 circles, `background: var(--c-surface)`, `border:1px solid var(--c-border-strong)`, hover `background: var(--c-white); color: var(--c-black)`; prev/next `inset-inline-start/end:1rem`; close `inset-block-start:1rem; inset-inline-end:1rem`. **Markup fix:** remove `data-en`/`data-ar` from `.lightbox__close`, `.lightbox__prev`, `.lightbox__next` (LangSwitcher replaces their textContent, turning `×`/`‹`/`›` into "Close"/"Previous"/"Next"); keep `aria-label` English and the glyph as the button's only text.
- Before/after: `.ba-slider { aspect-ratio: 4 / 3; background: var(--c-surface) }`, both images `position:absolute; inset:0; width:100%; height:100%; object-fit:cover`, `.ba-slider__before { clip-path: inset(0 50% 0 0) }`; handle 1px `var(--c-white)`; circle 44px `var(--c-white)`/`var(--c-black)` with `0 2px 10px rgba(0,0,0,.4)`. JS clips from the left in both directions — leave it (RTL limitation, JS frozen).
- Filters: `.portfolio-filters { justify-content:center; gap:.5rem; margin-bottom: clamp(2rem,5vw,3.5rem) }`; `.filter-btn { min-height:38px; padding:0 1.125rem; border:1px solid var(--c-border); border-radius: var(--radius-pill); font-size:.8125rem; font-weight:500; letter-spacing:0; text-transform:none; color: var(--c-text-muted); background: transparent }`; `:hover { color: var(--c-text); border-color: var(--c-border-strong) }`; `.active { background: var(--c-white); border-color: var(--c-white); color: var(--c-black) }`.

## 4. Homepage wireframe

`<body class="home page-home">` stays. Remove `.hero-slider` markup (HeroSlider then no-ops); delete `.intro`, `.featured`, `.works`, `.products-strip` from `index.html`. Order: hero → strip → services → process → trust → FAQ → contact CTA → footer.

**1. Hero** — static, centred, text only (no background image, no `hero-home.jpg` preload).
```
[ nav 72px, transparent over bg ]
        ( 3.5–7rem air )
   H1   [COPY: EN one sentence — what we do, for whom, where]
        ( 1.25–2rem )
   p    [COPY: EN short narrow line ≤46ch]
        ( 1.75–2.75rem )
  ( WhatsApp pill )   ( quiet link: See projects )
```
`.hero` > `.hero__inner` > `h1.hero__title` + `p.hero__sub` + `div.hero__actions`; all three are leaves with `data-en`/`data-ar`. Primary = DEFAULT `wa.me` URL, `data-track="whatsapp_click" data-track-location="hero"`; secondary = `portfolio.html`, `data-track-location="hero"`, `.btn--ghost`.
```scss
.hero { background: var(--c-paper); text-align: center;
  padding-block: calc(var(--nav-h) + clamp(3.5rem,9vh,7rem)) clamp(2.5rem,7vh,5rem); }
.hero__title { font-size: var(--fs-hero); line-height: .98; letter-spacing: -.02em;
  max-width: 18ch; margin-inline: auto; }
.hero__sub { margin: clamp(1.25rem,2.5vw,2rem) auto 0; max-width: 46ch;
  font-size: var(--fs-lead); line-height: 1.6; color: var(--c-text-muted); }
.hero__actions { margin-top: clamp(1.75rem,3.5vw,2.75rem); display: flex; flex-wrap: wrap;
  align-items: center; justify-content: center; gap: 1rem 1.75rem; }
```
Mobile: title min 44px, buttons wrap (never full-width). Arabic: `max-width: 22ch`, `lh 1.35`.

**2. Projects strip** — full-bleed, 6 items, 8px gaps, edges cropped (§3.4), then centred `.project-strip__foot` arrow link to `portfolio.html`.

| # | File (intrinsic) | Caption meta |
|---|---|---|
| 1 | `project-villa-doha.jpg` (625×650) | Residential · West Bay, Doha · Full Design & Fit-Out |
| 2 | `project-villa-living.jpg` (625×650) | Residential · Doha |
| 3 | `project-majlis-doha.jpg` (625×650) | Residential · Qatar |
| 4 | `project-hotel-deluxe.jpg` (625×650) | Hospitality · Doha |
| 5 | `project-spa.jpg` (625×650) | Hospitality · Beirut |
| 6 | `project-beauty-lounge.jpg` (625×650) | Commercial · Doha |

Items 1–2 `loading="eager"`, 3–6 `loading="lazy"`, all `decoding="async"` with `width="625" height="650"`. Mobile: 76vw snap items; RTL scrolls naturally (flex follows `direction`).

**3. Services** — `.section` > `.container` > centred `.section-header` + `.service-list` (5 rows, §3.6). No images, no boxes. Desktop 4-column rows; mobile index + name + arrow.

**4. How we work** — `.process` (§3.7): left title + `[COPY: EN one-line intro]`; right 3 stacked hairline rows with the existing real steps.

**5. Trust** — `.trust` (§3.7): statement + 4 repo facts. Testimonial omitted `[PENDING owner]`.

**6. FAQ** — `.faq` (§3.7), max 5 `<details>`, answers `[PENDING owner]`; omit the section if answers are not approved.

**7. Contact CTA** — `.cta-band` (§3.8) centred: WhatsApp pill (exact `index.html` href, `data-track-location="cta_band"`) + quiet link to `contact.html` (or `booking.html`). Title/desc `[COPY: EN]`.

Footer structure unchanged (audit §6 hrefs kept), restyled §3.8. `#lightbox` stays at the end of `<main>` with the icon-label fix.

## 5. Inner pages

Common: centred `.page-header` with **no `.reveal`**, `.section` spacing, `.cta-band` at the end, same nav/footer. Remove `reveal` from above-the-fold sections everywhere.

- **contact.html**: `.contact-grid` → `minmax(0,1.5fr) minmax(0,1fr)`, `gap: clamp(2.5rem,6vw,5rem)`, `align-items:start`; aside `position:sticky; top: calc(var(--nav-h) + 2rem)` ≥1024px. `.contact-form__title` serif `clamp(1.75rem,3vw,2.25rem)`; notes muted. Keep form markup untouched (§3.9). Aside rows hairline; labels 13px `--c-fog`, values 15px; links underlined `underline-offset:4px`. Both submit buttons keep ids; `#contact-submit` primary pill, `#contact-whatsapp` outline pill. Keep the "Sending opens WhatsApp…" note.
- **booking.html**: same grid/aside; `#booking-form` inherits dark styles; keep `type="date"/"time"` (dark via `color-scheme`), `.hp-field`, `#booking-status`.
- **portfolio.html**: centred chips + grid 3 cols (2 at 768–1023, 1 below), uniform `4 / 5` media, `align-items:start`, gap `clamp(2rem,4vw,3.5rem) clamp(1rem,2.5vw,2rem)`. Keep `.project-card[data-category]`, `data-lightbox`, `.filter-btn[data-filter]`; delete odd/even ratio rules and `.works` offsets. Corrupted AR names (audit #13) fixed by copy; do not rename projects.
- **services.html**: `.services-detail-grid` → stacked editorial rows (§3.6); drop "Email follow-up (30 days)" (audit #21); "Enquire" → `.btn--outline .btn--sm`.
- **about.html**: story `max-width:640px`, `p` 17px muted `lh 1.75`; remove `drop-cap` class + CSS (black first-letter invisible on dark); founder image `aspect-ratio:4/5; object-fit:cover`, no grayscale filter/hover; person rows hairline, role 13px `--c-fog` no uppercase. Team data unverified (audit §3) — keep, flag to owner.
- **products.html**: photos cannot be fixed (audit #17) → **photo-free typographic rows**, `[PENDING owner: real product photos]`:
```html
<div class="products-page-grid"><article class="product">
  <p class="product__meta" data-en="Specialist Product · Qatar" data-ar="[COPY: AR]">…</p>
  <h2 class="product__name" data-en="GRP Water Tanks" data-ar="[COPY: AR]">…</h2>
  <a class="btn btn--outline btn--sm" href="contact.html" data-track="product_enquiry" data-track-location="products">…</a>
</article></div>
```
```scss
.products-page-grid { display: grid; grid-template-columns: 1fr; border-top: 1px solid var(--c-border); }
@media (min-width: 768px) { .products-page-grid { grid-template-columns: repeat(3, 1fr);
  column-gap: clamp(1.5rem,4vw,3.5rem); } }
.product { padding-block: clamp(1.5rem,3vw,2.25rem); border-bottom: 1px solid var(--c-border); }
.product__meta { font-size: .75rem; color: var(--c-fog); }
.product__name { font-family: var(--ff-display); font-size: clamp(1.5rem,2.4vw,2rem);
  font-weight: 400; line-height: 1.1; margin: .5rem 0 1.25rem; }
```
Delete all product `<img>`s. Home has no products section. Fix AR product name (`كتل البناء المودولية`) via copy.
- **case-study.html**: replace the 72vh background hero with a centred title block + full-bleed photo (`<div class="case-hero__media"><img src="/images/projects/project-villa-doha.jpg" width="625" height="650" alt="…" fetchpriority="high" decoding="async"></div>` after the title). `.case-hero { position:static; height:auto; background:none; display:block; padding-block: calc(var(--nav-h) + clamp(3.5rem,8vw,6rem)) clamp(2rem,4vw,3rem); text-align:center }`; `.case-hero__content { position:static; max-width:none; padding:0; color: var(--c-text) }`; `.case-hero__title { font-size: var(--fs-h1); max-width:20ch; margin-inline:auto }`; `.case-hero__label { color: var(--c-fog); letter-spacing:0; text-transform:none }`; `.case-hero__media { width:100%; max-height:70vh; overflow:hidden; background: var(--c-stone) }`; `.case-hero__media img { width:100%; aspect-ratio:16/10; object-fit:cover }` (625px source — accept softness ≥1440). `.case-meta` 2/4 cols hairline top+bottom, labels 13px `--c-fog`; `.case-narrative` 2 cols, `h3` serif with hairline top, `p` 15px muted `lh 1.75`; `.case-materials` hairline rows. Gallery: 3 cols (2 tablet), `1/1` crops, 8px gap, **no invented captions**; only images actually of Villa Doha (`project-villa-doha.jpg`, `project-villa-hallway.jpg`) until the owner confirms the rest (audit #18).
- **journal/article** (build-stripped): token remap only; keep `.journal-card*` and `data-blog-link`.

## 6. Motion, accessibility, RTL

- **Motion**: no scroll reveals. Delete every `class="reveal"`, `reveal--*`, `data-stagger`, `img-reveal` from HTML (keep the `.reveal` CSS and ScrollReveal JS as a no-op safety net, and keep `<noscript>` in all 10 heads). Keep only hover transitions (image `scale(1.03)` `.9s`, buttons `.2s`), nav underline `.3s`, `<details>` icon rotate `.25s`, lightbox/mobile-menu fades `.3s`. No hero load animation (protects LCP).
- `prefers-reduced-motion`: keep the global duration override in `base.scss`; move `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)`; keep the `animations.scss` block minus `waPulse` (deleted).
- Focus: global `:focus-visible` ring; `.wa-float`, `.btn`, `.nav__link`, `summary`, inputs and lightbox controls inherit it.
- Mobile menu: remove permanent `aria-hidden` (§3.1); closed state is `visibility:hidden`; scroll lock and `aria-expanded` are already in `Nav.js`. Residual (JS frozen): no focus trap, no Escape-to-close.
- Images: `project-interior-living.jpg` is 300×300 — portfolio only, never >360px wide or full-bleed. Real alt on every image; strip/cards are links with text.
- RTL checklist: logical properties everywhere (`margin-inline`, `padding-inline`, `inset-inline-*`, `border-inline-*`, `text-align:start`); delete `left`/`right` overrides for `.wa-float`; arrows `scaleX(-1)`; FAQ `+` on the inline-end via flex; filters/strip/grids flow from the right natively; `letter-spacing:0` + `text-transform:none` forced under `html[lang='ar']`; Amiri `lh 1.35` headings, `1.8` body; `01` numerals stay as text.
- Meta: `<title>` keeps `data-en`/`data-ar`; `theme-color` → `#0D0C0B`; remove `data-en`/`data-ar` from `<meta>` tags (dead, audit #11); leave `og:image` as `hero-home.jpg` and drop the false `og:image:width/height` unless a real 1200-wide file is used.

## 7. Builder notes

**Order**
1. `tokens.scss` — colour remap, fonts, scale, radii, motion, `color-scheme`.
2. `base.scss` — font import, body/headings, Arabic override, focus, skip link, `.label`, buttons, `.arrow-link`, reduced motion.
3. `components.scss` — nav + mobile menu, strip/card, service list/detail, forms, footer, lightbox, BA slider, filters, page/section headers, CTA band, `.wa-float`.
4. `layout.scss` — `.hero`, strip foot, `.process`, `.trust`/`.facts`, `.faq`, `.portfolio-grid`, `.services-detail-grid`, `.about-story`/`.people`, `.products-page-grid`/`.product`, `.case-*`, `.contact-grid`; delete `.intro`, `.featured`, `.works`, `.products-strip`, `.works__grid` offsets, drop-cap.
5. `animations.scss` — remove `waPulse`; keep reveal/reduced-motion blocks.
6. `index.html` — section rewrite (§4), mobile-menu `aria-hidden` removal + menu CTA, lightbox icon labels, remove `.reveal`, remove slider markup.
7. Other 9 pages — shared nav/footer patch (10×), page-header `reveal` removal, per-page items §5.
8. `theme-color` in 10 heads + `public/site.webmanifest`.

**Pitfalls**
- Never rename/remove: `#contact-*`, `#booking-*`, `#error-*`, `#booking-error-*`, `.form-group`, `.form-label`, `.form-error`, `.form-status*`, `.hp-field`, `[data-honeypot]`, `.filter-btn[data-filter]`, `.project-card[data-category]` (portfolio), `.ba-slider*`, `.nav*`, `.lang-switcher`, `.lang-btn[data-lang]`, `.reveal`, `#lightbox`/`.lightbox__*`, `body.page-home`, the initial `.nav--transparent` on home. `.wa-float` is JS-injected — CSS only.
- Form label/option text, ids, names, order = WhatsApp payload. Styling only.
- Every `wa.me` href, `data-track`, `data-track-location`, `data-blog-link` byte-identical. New tracking locations additive only (`hero`, `mobile_menu`, `products`).
- `data-en` elements are leaves — no children, no nested `data-en` (why testimonial and lightbox buttons are restructured).
- Keep `<noscript>` in every head; keep `.nav__mobile` a sibling of `.nav`; keep `data-placeholder-en/ar`.
- `.btn--light` and `.btn--outline` are used in JS-rendered `form-status__actions` — both must work on dark.
- First two strip images: no `loading="lazy"`; every `<img>` gets correct `width`/`height`.

## 8. Deliberately not doing

No accent colour, gradients, glows, glass, textures; no hero video/slider/parallax; no scroll-triggered animation; no new sections (awards, metrics, client logos, pricing, team expansion) — missing facts are omitted, not invented; no AVIF/WebP/`srcset` pipeline and **no JS changes** (so no lightbox focus trap, no keyboard BA slider, no menu Escape — flagged follow-ups); no nav restructure beyond styling (Products stays, Journal stays build-stripped).

