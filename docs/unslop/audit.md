# Mupltec Redesign — Read-Only Audit (branch `unslop-redesign`)

Auditor output for downstream design/build agents. Scope: current working tree only (`src/`, `public/`, config, docs). No files changed except this report. Working tree was clean on branch `unslop-redesign` at audit time.

**Hard constraints for downstream work**
- Keep the site bilingual EN/AR. `LangSwitcher` sets `documentElement.lang/dir` and swaps text via `data-en`/`data-ar` and placeholders via `data-placeholder-en`/`data-placeholder-ar`.
- WhatsApp behaviour is **FROZEN**: number, URLs, prefilled messages, message builders, validation used by the forms, handlers, redirects and tracking payloads must stay byte-for-byte identical. See §6.
- Do not remove `data-en`/`data-ar` attributes or the element structure JS reads. See §7.

---

## 1. Stack & files

| Item | Details |
|---|---|
| Build | Vite 5 (`vite.config.js`), root `src/`, publicDir `public/`, output `dist/`, dev port `8080`, `open: true`; plugin `vite-plugin-svgr` + custom `blogVisibility()` |
| Styles | SCSS via `sass`; entry `src/styles/main.scss` → `@use tokens, base, components, layout, animations` |
| JS | Vanilla ES modules; entry `src/js/main.js`, initialised on `DOMContentLoaded` |
| HTML | 10 static pages in `src/` (no framework, no templating/partials) |
| Images | Plain JPG/PNG in `src/images/` and `public/` (no AVIF/WebP, no `srcset`/`<picture>` anywhere) |
| Fonts | Google Fonts import in `base.scss`: Cormorant Garamond (display), Inter (body), IBM Plex Sans Arabic (AR override) |
| Hosting config | `netlify.toml`: build `npm run build`, publish `dist`, SPA redirect, cache headers |
| Scripts | `dev` (vite), `build`, `preview`, `lint:css` (stylelint --fix), `lint:js` (eslint --fix), `format` (prettier), `check` |
| Node | `>=20`; local node v24.17.0, npm 12.2.3 |
| Blog switch | `vite.config.js`: `SHOW_BLOG = false` strips every element carrying `data-blog-link` / `data-blog-section` from served/built HTML. Journal/Article pages still build but are orphaned from nav/footer/sitemap. |

**Tracked structure (key paths)**
- `src/index.html`, `about.html`, `services.html`, `portfolio.html`, `products.html`, `case-study.html`, `contact.html`, `booking.html`, `journal.html`, `article.html`
- `src/styles/`: `main.scss`, `tokens.scss`, `base.scss`, `components.scss`, `layout.scss`, `animations.scss`
- `src/js/`: `main.js`, `utils/breakpoints.js`, `components/{Nav,HeroSlider,LangSwitcher,ScrollReveal,Lightbox,PortfolioFilter,BeforeAfterSlider,ContactForm,BookingForm,WhatsAppButton,Tracking}.js`
- `src/images/`: `brand/`, `projects/`, `team/`, `archive/` + `manifest.json`
- `public/`: `favicon.png`, `images/brand/mupltec-logo.png`, `og/*.jpg`, `robots.txt`, `site.webmanifest`, `sitemap.xml`
- Prior docs (all claims should be treated as unverified; see §3): `README.md`, `FINAL_DELIVERABLE.md`, `assessment-a.md`, `docs/handoff-report.md`, `src/index.html critique.md`, `.impeccable/critique/*.md`

**Current design tokens (`src/styles/tokens.scss`)**
- Colours: `$c-black #111111`, `$c-white #FFFFFF`, `$c-stone #D8D6D0`, `$c-neutral #77746E`, `$c-ink #1B1A18`, `$c-graphite #45423E`, `$c-fog #A9A6A0`, `$c-stone-soft #E7E5E0`, `$c-mist #F4F3F0`, **`$c-paper #FCFBFA` (page background — light)**, surface aliases; black is used for dark sections/footer.
- Type: `$ff-display: 'Cormorant Garamond'`, `$ff-body: 'Inter'`, `$ff-arabic: 'IBM Plex Sans Arabic'`; fluid clamps `$fs-display clamp(2.75rem,6.5vw,5.5rem)`, `$fs-hero clamp(2.5rem,5.5vw,4.5rem)`.
- Grid/spacing: 8px base + φ tokens (`$gr-space-1..7`, `$golden-font-00..5`, `$ratio-major 61.8%`), `$max-w 1240px`, `$nav-h 72px`.
- Radii are all `0` except `$radius-full 9999px`; sharp corners, hairline borders, minimal shadows.
- Theme-color meta is `#111111`; manifest background `#FCFBFA`.

---

## 2. Current pages & real content inventory

All pages share: skip-link, `<nav class="nav">`, mobile `.nav__mobile`, main, 4-column footer, floating WhatsApp button (injected by JS), 2 logos (nav + footer). Nav links: About, Services, Projects, Products, Journal (stripped by `SHOW_BLOG=false`), Contact; language switcher EN/AR. Footer: tagline, Facebook/Instagram icons, Index links (Home, About, Services, Projects, Products, Journal, Contact, Book an Appointment), Services links, Contact (Doha, Qatar / Lebanon / WhatsApp / hello@mupltec.com), "Write to us" CTA, copyright `© 2026 Mupltec. All rights reserved.`, `Doha, Qatar · Beirut, Lebanon`.

| Page | File | Sections / real content (EN) | Notes |
|---|---|---|---|
| Home | `src/index.html` | Hero slider (3 slides: "Luxury interior design & fit-out, built to endure." / "Villa Doha — timeless residential interiors" / "Majlis Doha — the heart of the Qatari home"); Intro "The Studio" statement + facts (Established 2008, Studios Doha · Beirut, Sectors Residential · Commercial · Hospitality, Scope Design to fit-out); Featured project "Villa Doha, West Bay" (Location West Bay, Doha; Category Residential Villa; Scope Full Design & Fit-Out; **Timeline 10 months**); Selected Works 4 cards (Villa Living Room, Majlis, Hotel Deluxe Room, Spa Suite); 5 service rows (Interior Design, Furniture Fitting, Design Consultation, Renovations, Utility Contracting); Products strip (GRP Water Tanks, Smart Wall Covering, Modular Building Blocks); Process "How It Works" 3 steps; Trust strip quote + "Since 2008…" line; CTA band; lightbox | Body `class="home page-home"`; hero h1 only on slide 1; slides 2–3 use `<p class="hero-slider__title">`; hero has 3 equal-weight CTAs |
| About | `src/about.html` | Page header "About Mupltec"; "Our Story" 3 paragraphs (founded 2008, Doha/Qatar + Lebanon, residential/commercial, natural materials), "Explore Our Services" button; Team "The People Behind Mupltec": Nabil Murr (Founder, photo `team-founder.jpg`), Ahmed Hassan (Lead Designer), Sara Farouk (Project Manager) — no photos for the latter two; CTA band | Team bios are short, unsourced; only founder image |
| Services | `src/services.html` | Header "Services"; 5 service detail cards: 01 Interior Design (5 features), 02 Furniture Fitting (4), 03 Interior Design Consultation (5, includes **"Email follow-up (30 days)"**), 04 Renovations (4), 05 Utility Contracting (3); each has "Enquire" → `contact.html`; CTA band | No pricing, no durations, no photos; "Email follow-up" contradicts WhatsApp-only delivery narrative |
| Portfolio | `src/portfolio.html` | Header "Projects"; filter buttons All/Residential/Commercial/Hospitality (`.filter-btn[data-filter]`); 10 project cards: Villa Hallway, Villa Living Room, Majlis, Villa Grand, Villa Hallway 2, Interior Living (Residential); Beauty Lounge Reception, Service Interior (Commercial); Hotel Deluxe Room, Spa Suite (Hospitality); all `data-lightbox`; CTA band "Have a space in mind?"; lightbox | Card names/alt descriptions generic; no project descriptions, years, locations beyond city |
| Products | `src/products.html` | Header "Products"; 3 cards: GRP Water Tanks, Smart Wall Covering, Modular Building Blocks ("Specialist Product · Qatar", "Enquire"); CTA band "Specify Mupltec products for your project" | Cards use unrelated interior photos (see §4); no specs, sizes, prices, datasheets |
| Case Study | `src/case-study.html` | Hero "Villa Doha" (West Bay, Doha, Qatar; Residential Villa; Full Design & Fit-Out; Timeline 10 months); Before & After slider (`project-villa-hallway.jpg` vs `project-villa-doha.jpg`); narrative Brief / Concept / Materials (5 items) / Outcome; "Detail Shots" gallery of 6 images; CTA band; lightbox | Gallery images are other projects' photos re-captioned as villa details (see §4); case study has no date/client/area/budget |
| Contact | `src/contact.html` | Header "Contact"; form `#contact-form` (Name*, Email*, Phone, Project Location, Category*, Service*, Budget optional 4 bands, Project Description*, submit `#contact-submit` "Send Message" + `#contact-whatsapp` "Send on WhatsApp", status `#contact-status`); aside: Studios (Doha · Beirut), WhatsApp +974 6643 3809 (wa.me link), Email hello@mupltec.com, Appointments → booking.html, Social Instagram/Facebook, Languages English · Arabic; footer | Both buttons open WhatsApp; no backend/email sent |
| Booking | `src/booking.html` | Header "Book an Appointment"; form `#booking-form` with honeypot (`data-honeypot` hidden "Website"), Name*, Phone*, Service*, Preferred Date*, Preferred Time*, Notes, submit `#booking-submit`, status `#booking-status`; aside Studios/WhatsApp/Email/Social/Languages; footer | Native date/time inputs; date min = today; validation & WhatsApp builder in JS |
| Journal (hidden) | `src/journal.html` | Header "Journal"; single card "The 2026 Guide to Luxury Interior Design in Qatar", tag Luxury Design, excerpt, "Dec 2026 · 6 min read", "Read article" → `article.html`; CTA band | Page builds and is directly reachable; nav/footer links stripped (`data-blog-link`), excluded from sitemap |
| Article (hidden) | `src/article.html` | Hero image `project-luxury-home.jpg`; label "Journal · Luxury Design"; title "The 2026 Guide to Luxury Interior Design in Qatar"; meta "Mupltec · Dec 1, 2026 · 6 min read"; intro; 4 short sections (Tradition and Modern Comfort / Materials That Age Well / Light and Privacy / Conclusion); back to Journal; discuss project | ~350 words total; dates are in the future relative to the 2008/since copy but current date is Dec 2026, so "Dec 2026" is current-magazine style; content unverified |

**What is genuinely in the repo vs claimed**
- Real: logo `mupltec-logo.png` (500×127), favicon (50×50), project/team photos, the 10 pages, WhatsApp flows, EN/AR attribute system, sitemap/robots on `https://mupltec.com`, JSON-LD Organization (name, url, logo, image, Doha/Qatar address, telephone `+97466433809`, sameAs FB/IG, foundingDate 2008, priceRange `$$$$`).
- Prior docs claim AVIF/WebP conversion, `srcset`, 32 optimized images, 99+ Lighthouse scores, 185/185 and 65/65 automated QA passes (`FINAL_DELIVERABLE.md:16,21-22,86,91,93,126`; `docs/handoff-report.md:20,221,311`). **None of the AVIF/WebP/`srcset`/`<picture>` work exists in the tree** (verified: zero occurrences; all images are JPG/PNG). No Playwright/Puppeteer installed in `node_modules`, so the QA pass claims cannot be reproduced with repo tooling. Treat those numbers as historical claims, not facts.
- `assessment-a.md` is **unreliable**: it asserts "The Arabic translations are professional and culturally appropriate" while multiple Arabic strings are corrupted/mixed Latin (§4), misquotes the hero ("built to endures"), and says the mobile menu is "functional but limited by aria-hidden" while also scoring it P0 Critical elsewhere. Do not use it as a source of truth.
- `docs/handoff-report.md` does correctly list known gaps (testimonials, logos, verified stats, full addresses, form delivery/CRM, analytics IDs + privacy policy, native Arabic review, FAQ decision, brand direction, real performance data) — see `docs/handoff-report.md:179-192`.

---

## 3. Missing / unverified info (flag; do not invent)

1. **Team identities** — Nabil Murr, Ahmed Hassan, Sara Farouk and their roles/bios (`about.html:137-155`) plus founder photo (`team-founder.jpg`) have no source in repo; the founder portrait file is generic and may not be the real person.
2. **Testimonial** — `index.html:393-396` "Mupltec transformed our villa into a timeless residence…" attributed to "Villa Doha client": anonymous, no permission/date/source.
3. **Project facts** — "Villa Doha" location "West Bay", "Timeline 10 months", materials list, "Villa Grand", "Villa Hallway 2", "Spa Suite — Beirut" etc. are unverified. No project names/dates/areas/clients.
4. **Product facts** — GRP Water Tanks / Smart Wall Covering / Modular Building Blocks have no specs, suppliers, certifications, images of the actual products, or pricing.
5. **Contact details** — only city-level addresses (no street/floor), no opening hours, no confirmed direct phone beyond the WhatsApp number, email `hello@mupltec.com` appears without source; social URLs `https://www.facebook.com/mupltec/`, `https://www.instagram.com/mupltec/` unverified.
6. **Domain/brand naming** — `https://mupltec.com` canonicals/JSON-LD/sitemap/robots assume this domain. Arabic brand name is inconsistent ("مؤسسة مو", "شركة مؤسسة مو", "Mo", "Mupltec"), and likely wrong/literal; needs native owner confirmation.
7. **Metrics** — "Since 2008", "6 min read", "Dec 2026 / Dec 1, 2026", service claims ("3D visualizations", "Weekly site visits", "Email follow-up (30 days)") are copy not backed by data. No customer counts, awards, certifications, project totals, FAQ (live site reportedly has 5 FAQs).
8. **Legal/analytics** — no privacy policy, no cookie/consent, no GA4/GTM/Meta IDs. `Tracking.js` only pushes to `dataLayer`/`gtag`/`fbq` if present; events currently go nowhere.
9. **Performance** — no real Lighthouse/CWV data; no responsive images, no AVIF/WebP, no preload for hero, no `srcset`.
10. **Arabic copy** — not native-reviewed; contains corrupted/mixed strings and awkward literal translations (see §4). Must be flagged for client Arabic review.

---

## 4. Slop audit (file:line)

### 4.1 Bugs that break rendering / a11y

| # | Finding | Location |
|---|---|---|
| 1 | **LangSwitcher destroys inner markup**: `el.textContent = ...` on any element with `data-en`/`data-ar`. The trust-strip `<blockquote data-en data-ar>` wraps `<p>` + `<cite>`, so on load the quote replaces all children and the `<cite>Villa Doha client</cite>` disappears. Same pattern affects `<meta ... data-en data-ar>` (sets textContent, not `content`; harmless but dead attributes). | `LangSwitcher.js:29-34`; `index.html:393-396` |
| 2 | **HeroSlider duplicate dots container**: HTML already has `.hero-slider__dots` (`index.html:150`) but JS creates a second one and inserts it before the track (`HeroSlider.js:118-131`). `this.dots` is queried before creation (`HeroSlider.js:14`) → empty NodeList, so `_updateDots()` never toggles the JS dots; dot click handlers are bound twice (`HeroSlider.js:40-45` no-op, `139-146`). Result: two dot groups, wrong active state. | `HeroSlider.js:14,40-45,118-131,139-146,204-208`; `index.html:149-153` |
| 3 | **HeroSlider duplicate event listeners**: `keydown`, `mouseenter/mouseleave`, `focusin/focusout`, `visibilitychange` each bound twice (blocks at 48–77 and 149–166), causing double slide advance per click/key. | `HeroSlider.js:48-77,149-166` |
| 4 | **HeroSlider counter wiped**: `_updateCounter()` assigns `counter.textContent = "01"`, deleting the inner `.hero-slider__current`/`.hero-slider__total` spans (`01 / 03` becomes `01`). Called in `_init` via `_update`. | `HeroSlider.js:198-201`; `index.html:151` |
| 5 | **HeroSlider pause button text only** (`❚❚`/`▶`) with `aria-label="Pause autoplay"` never updating to "Play"; pause click toggles `aria-pressed` on state; `_startAutoplay` on mouseleave/visibilitychange restarts even after user paused. | `HeroSlider.js:80-95,210-221`; `index.html:152` |
| 6 | **Mobile menu a11y**: `.nav__mobile` has permanent `aria-hidden="true"`; `Nav.js` toggles `.active` on toggle/menu but never updates `aria-hidden`. Menu links also carry `active` class in markup for the current page on some pages. | `index.html:101`; `Nav.js:41-55` |
| 7 | **Trust strip blockquote duplicated**: blockquote has `data-en/data-ar` and repeats the same quote on a child `<p>` with slightly different Arabic ("Mo" vs "مو"); nested duplicate data attrs. | `index.html:393-396` |
| 8 | **Lightbox has no focus trap** despite comment; `Keyboard` is global document keydown; no `Escape`/arrow if lightbox lacks `#lightbox`; no `aria-modal`; `src` starts as data-GIF. | `Lightbox.js:3,70-85`; `index.html:419-424` |
| 9 | **PortfolioFilter leaves inline styles on hidden cards** (`position:absolute; visibility:hidden`) and uses `setTimeout` 350/400ms; repeated rapid clicks race. Filter uses `card.style.*` but not `.hidden` CSS class only. | `PortfolioFilter.js:33-62` |
| 10 | **BeforeAfterSlider not keyboard accessible** (only mouse/touch/click); handle is a `<div>` without role/aria; `beforeImg` only gets `clip-path`, no `alt` state update. | `BeforeAfterSlider.js:27-30,49-61`; `case-study.html:123-130` |
| 11 | **Meta `data-en`/`data-ar` are dead**: LangSwitcher only sets `textContent`, never `content` on `<meta name="twitter:*">`. | `LangSwitcher.js:29-34`; `index.html:29-30` |

### 4.2 Broken / corrupted Arabic & content bugs

| # | Finding | Location |
|---|---|---|
| 12 | Trust-strip Arabic is mangled and mixes Latin: `"موّلت مؤسسة مو فيلتنا لتصبح Résidence خالدة…"` (means "Mupltec funded our villa…") and second version uses `"Mo"` + `Résidence`. | `index.html:393-394` |
| 13 | Portfolio Arabic names mix Latin fragments: `"رواق الفilla"` (Villa Hallway), `"غرفة معيشة الفVilla"` (Villa Living Room), `"الفilla الكبرى"` (Villa Grand), `"رواق الفilla 2"`, `"غرفة فندق دeluxe"` (Hotel Deluxe Room). | `portfolio.html:111,120,138,147,187` |
| 14 | Products Arabic name has mangled characters: `"كتل البناء المودלית"` (compare home `index.html:352` `"كتل البناء المودولية"`). | `products.html:122` |
| 15 | Brand name Arabic inconsistent/wrong: `"مؤسسة مو"` ("Mo Foundation") and `"شركة مؤسسة مو"` across copy; also `"مؤسسة Mo"`. Needs owner-approved Arabic brand name. | `about.html:101,102,112,131,139`; `contact.html:98`; `index.html:163,393-394`; `services.html:112,123` etc. |
| 16 | "Interior Design" Arabic typo `"التصميم الداخلي"` vs `"الديكور الداخلي"` variance; plural/translation drift (e.g. `النسبية` for "proportions", `"مؤسسة مو"`). | `about.html:112,131,147`; `services.html:112` |
| 17 | Products cards use unrelated project photos: GRP Water Tanks → `project-interior-living.jpg`, Smart Wall Covering → `project-majlis-doha.jpg`, Modular Building Blocks → `project-service-interior.jpg`. | `products.html:99,109,119` |
| 18 | Case-study "Villa Doha" gallery reuses other project images with invented captions: hotel room ("Detail — brass sconce and walnut"), spa ("Detail — linen upholstery"), interior living ("Detail — courtyard view"), beauty lounge ("Detail — entry console"). | `case-study.html:180-190` |
| 19 | Same image is "Villa Hallway" in portfolio but "Villa Doha" hero/case-study/featured: `project-villa-doha.jpg` labelled `alt="Villa Hallway — Mupltec"` + name "Villa Hallway". | `portfolio.html:106-111`; `index.html:194-198`; `case-study.html:84-87` |
| 20 | "Villa Hallway 2" card reuses `project-villa-hallway.jpg` alt "Villa Hallway 2"; no distinct project identity. | `portfolio.html:142-147` |
| 21 | Feature list promises "Email follow-up (30 days)" while site has no email path (handoff: "no email path remains"). | `services.html:155` |
| 22 | Contact "Send Message" button is not send-message: both submit buttons open WhatsApp; primary label misleads. | `contact.html:182-188`; `ContactForm.js:233-257` |
| 23 | Footer email inconsistency: `index.html` uses `mailto:hello@mupltec.com` (`index.html:476`), all other pages render it as plain `<span>` with no link (`contact.html:278`, `booking.html:239`, `about.html:226`, etc.). | see files |
| 24 | CTA label inconsistency: home uses `WhatsApp Us ↗` / `WhatsApp ↗` (`index.html:413,475`), every other page uses `WhatsApp Us` / `WhatsApp` without arrow. | `index.html` vs `about.html:170,224`, etc. |
| 25 | Hero CTA row has 3 equal-weight buttons (Book an Appointment / Get in Touch / View Projects) — dilutes primary action; reference calls for one primary pill + quiet link. | `index.html:120-124` |
| 26 | Copy claims "Luxury interior design & fit-out, built to endure." plus "Since 2008… Our longevity is your guarantee…" — marketing claim, unverified. | `index.html:118,398` |

### 4.3 Structural / duplication / meta slop

| # | Finding | Location |
|---|---|---|
| 27 | Footer (≈60 lines) copy-pasted in all 10 pages; nav/mobile nav also copy-pasted. No partial/include. Any footer/nav change must be applied 10× (and blog links hidden at build only). | `index.html:428-486`; `about.html:177-235`; `contact.html:230-288`; etc. |
| 28 | Inline `style="aspect-ratio: …"` on most images (index 7, portfolio 12, case-study 11, products 5, about 3, article 3, journal 3, services 2, contact 2) instead of utility classes; width/height attrs often don't match intrinsic (`width="400" height="300"` on 625×650 images). | e.g. `portfolio.html:108,117,126,135,144,153,164,173,184,193`; `case-study.html:124-125,175-190`; `products.html:99,109,119` |
| 29 | `og:image:width/height` meta doesn't match real files: `project-villa-doha.jpg` declared 1200×630 (`contact.html:18-19`, `about.html:18-19`, `case-study.html:18-19`) / 1200×800 (`portfolio.html:18-19`) but file is 625×650; `project-interior-living.jpg` is 300×300 used as 1200×630 OG on contact (`contact.html:17-19`). | `public/og` files copied from low-res sources |
| 30 | 17 unused archive images (~20 MB, several 2 MB PNGs) kept in `src/images/archive/`; old brand `nm-monogram.svg` still present. Not copied to `dist` but bloats repo. | `src/images/archive/**`; `manifest.json:28-51` |
| 31 | `public/og/project-interior-living.jpg` is 300×300; `public/og/project-villa-doha.jpg`, `project-majlis-doha.jpg`, `project-service-interior.jpg` are 625×650/625×500 — below the declared 1200×630 OG size. | `public/og/*` |
| 32 | Theme-color `#111111` vs manifest background `#FCFBFA` and light page background — header/status-bar colour mismatched with actual page. | `index.html:10`; `public/site.webmanifest` |
| 33 | Sitemap includes booking/contact/case-study/services/portfolio/about/products but omits journal/article while those pages still build and are publicly reachable by direct URL (no noindex). | `public/sitemap.xml`; `journal.html`; `article.html`; `vite.config.js` |
| 34 | No `lastmod` change strategy (hardcoded 2026-12-19), no FAQ schema, no LocalBusiness schema with street address. | `sitemap.xml`; `index.html:46-74` |
| 35 | Nav active state relies on `window.location.pathname.split('/').pop()`; on `/` or clean URLs (Netlify SPA redirect) it defaults to `index.html`; `.html` links everywhere make clean URLs/canonical mismatch. | `Nav.js:58-65`; canonicals `https://mupltec.com/*.html` |
| 36 | `SHOW_BLOG=false` hides only nav/footer links; journal/article HTML still contain full nav/footer with Journal link (not tagged in-page) and CTA band; stripping plugin removes links but pages are still indexable if linked externally. | `vite.config.js`; `journal.html:75`; `article.html:72` |
| 37 | Hero slider binds `mouseenter` pause + `visibilitychange` resume, but `_startAutoplay()` on `mouseleave` restarts after dot click pause; manual pause not sticky. | `HeroSlider.js:68-77,144,149-169` |
| 38 | Contact aside and booking aside are nearly identical (Studios/WhatsApp/Email/Social/Languages); booking aside omits Appointments row while contact has it — fine but duplicated markup. | `contact.html:196-224`; `booking.html:161-185` |
| 39 | The current site is a **light** paper palette with dark sections (`$c-paper #FCFBFA`), while the reference is near-black; header `theme-color` says dark. A full visual retune/inversion is implied by the redesign, but no design tokens exist for it yet. | `tokens.scss:10-21`; `index.html:77` |
| 40 | `index.html:151` counter has `aria-live="polite"` on wrapper that JS overwrites; combined with bug #4 screen readers announce only "01". | `index.html:151`; `HeroSlider.js:198-201` |
| 41 | `<h1>` on home lives inside slide 1 only; slides 2/3 use `<p>` titles — fine for one h1 but the slide 2/3 titles look identical and have no heading semantics; on other pages page-header h1 exists. | `index.html:118,130,140` |
| 42 | Contact form has two `type="submit"` buttons; Enter key implicitly submits with first (`Send Message`), so `channel` is `whatsapp_primary`; the "* Send on WhatsApp" button yields `whatsapp_secondary`. Not a bug but must be preserved. | `contact.html:182-188`; `ContactForm.js:241-243` |
| 43 | Invalid HTML/nested interactive risk: portfolio card `<figure>` has `data-lightbox` click handler and nested `<a>` link inside `figcaption`; clicking link bubbles to figure `click` (Lightbox `e.preventDefault()` only in its handler on figure; anchor click could both navigate and open lightbox). | `portfolio.html:106-113`; `Lightbox.js:24-33` |
| 44 | `src/index.html` has `body class="home page-home"` (extra `home` class unused by JS; only `page-home` matters). | `index.html:42`; `Nav.js:14` |
| 45 | Case study `style="background-image:url('/images/projects/project-villa-doha.jpg')"` inline; no alt/accessible fallback for hero bg. | `case-study.html:84` |

---

## 5. Reference screenshot notes

File: `C:\Users\mohamed\OneDrive\Images\Screenshots\Capture d'écran 2026-12-22 132115.png`

- Near-black background, full-bleed; very generous negative space.
- Off-white serif headline centered in upper-middle: **"A creative studio for modern brands"** (title case, large display serif, single/two-line).
- Muted grey narrow sub-line centered beneath the headline (small, low-contrast sans).
- One white pill CTA + one quiet text link beside/below (primary pill + secondary ghost/link).
- Minimal header: logo left; small text links right: **Work / About / Contact**.
- Horizontal strip of large cropped project photographs below the hero, full-bleed/edge-cropped, edge-to-edge with tight gaps (image-led, no card chrome).
- Small pill bottom-left (cookie/chat/notification style) — likely floating control/WhatsApp; bottom-left.
- Overall: dark editorial, restrained typography, image-first, fewer nav items, single clear CTA — the opposite of the current light-paper Mupltec layout (7 nav links, 3 hero CTAs, many text sections, light `#FCFBFA` background). Redesign should plan an inversion to near-black, centered serif hero, 3-item header, single pill CTA + quiet link, and a full-width image strip.

---

## 6. WhatsApp baseline — EXACT (do not change)

### 6.1 Number & shared defaults
- Number everywhere: **`97466433809`** (`WhatsAppButton.js:8`, `ContactForm.js:9`, `BookingForm.js:11`, JSON-LD telephone `+97466433809` in `index.html:61`).
- Default message: `Hello, I'd like to inquire about your services and book an appointment`
- Floating URL computed as `` `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}` ``; `encodeURIComponent` leaves `'` unencoded, so literal URL is:
  `https://wa.me/97466433809?text=Hello%2C%20I'd%20like%20to%20inquire%20about%20your%20services%20and%20book%20an%20appointment`
- Tooltip texts: `{ en: 'Chat with us', ar: 'تواصل معنا' }`; aria labels: `{ en: 'Chat with us on WhatsApp', ar: 'تواصل معنا عبر واتساب' }` (`WhatsAppButton.js:10-11`).

### 6.2 Floating button (`src/js/components/WhatsAppButton.js`)
- Guard: skips if `.wa-float` already exists (line 25).
- Creates `<a class="wa-float" href=WHATSAPP_URL target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-location="floating_button">` with SVG glyph + `<span class="wa-float__tooltip" aria-hidden="true">` (lines 27-34).
- Appends to `document.body` (line 51). `MutationObserver` on `documentElement.lang` updates `aria-label`/tooltip text (lines 39-49).

### 6.3 Contact form (`src/js/components/ContactForm.js`)
- Header line constant: `New Project Inquiry — Mupltec` (line 10).
- Payload fields collected (trimmed): `name`, `email`, `phone`, `category`, `location`, `service`, `budget`, `description` from `#contact-message` (lines 124-137).
- Message lines (joined with `\n`, then `encodeURIComponent`):
  1. `New Project Inquiry — Mupltec`
  2. `${label(name)}: ${name}`
  3. `${label(email)}: ${email}`
  4. if phone: `${label(phone)}: ${phone}`
  5. if category: `${label(category)}: ${selected option text}` (fallback value)
  6. if location: `${label(location)}: ${location}`
  7. if service: `${label(service)}: ${selected option text}` (fallback value)
  8. if budget: `${label(budget)}: ${selected option text}` (fallback value)
  9. blank line `''`
  10. `${label(message)}:` then the description on next line.
  - `label(field)` = textContent of `.form-group .form-label` with trailing `*` removed/trimmed, else `field.name` (lines 139-143).
- URL: `` `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}` `` (line 165).
- Validation (lines 82-122):
  - name required (`Please enter your name.` / AR `الرجاء إدخال اسمك.`)
  - email required + `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - phone optional; if present `/^\+?[\d\s().-]{6,}$/`
  - category required, service required, message required (message: `Please describe your project.`)
  - errors set on field `.error`, `aria-invalid="true"`, error element `#error-<suffix>` gets text + `.visible`; first invalid focused.
  - error suffix = `field.id.replace('contact-', '')` → `error-name`, `error-email`, `error-phone`, `error-category`, `error-location`, `error-service`, `error-budget`, `error-message`.
- Submit handler: `form.addEventListener('submit', e => { e.preventDefault(); this._handleSubmit(e.submitter) })` (lines 70-73).
  - `channel = submitter === #contact-whatsapp ? 'whatsapp_secondary' : 'whatsapp_primary'` (line 241).
  - `trackEvent('contact_form_submit', { channel })` (line 243).
  - `window.open(waUrl, '_blank', 'noopener,noreferrer')` (line 247).
  - Success state: `status.innerHTML` cleared, adds `.form-status--error` false, `.form-status__title` = `Your WhatsApp message is ready` (AR `رسالة واتساب جاهزة للإرسال`), `.form-status__text` = `WhatsApp has opened in a new tab with your project details filled in. Press send there to deliver it to us. If it did not open, use the button below.`, `.form-status__actions` with link `Open WhatsApp` (`href=waUrl`, `target="_blank"`, `rel="noopener noreferrer"`, class `btn btn--sm btn--primary`), plus `Send another message` button (class `btn btn--ghost btn--sm`) when `hideForm`; `form.hidden = true`; status `.visible`; scrollIntoView (smooth unless reduced-motion) (lines 249-257, 174-222).
  - `_reset`: hide status, unhide form, `form.reset()`, clear field errors, focus name (lines 224-231).
- Note: both submit buttons (`#contact-submit` default, `#contact-whatsapp`) trigger the same validation and WhatsApp URL.

### 6.4 Booking form (`src/js/components/BookingForm.js`)
- Exports: `WHATSAPP_NUMBER = '97466433809'`, `MESSAGE_TITLE = 'New Appointment Request 📅'`, `WEBSITE_NAME = 'Mupltec'` (lines 11-13).
- Constants: `MESSAGE_DIVIDER = '━━━━━━━━━━━━━━'`, `PHONE_PATTERN = /^\+?\d{7,15}$/`, `SUBMIT_COOLDOWN_MS = 2500` (lines 14-16).
- Date min = today local `YYYY-MM-DD` set on `#booking-date` (lines 60-65).
- Validation (lines 108-155):
  - name required (`Please enter your name.` / `الرجاء إدخال اسمك.`)
  - phone normalized with `value.trim().replace(/[\s().-]/g, '')`; required (`Please enter your phone number.` / `الرجاء إدخال رقم هاتفك.`); must match `PHONE_PATTERN`; error `Please enter a valid phone number (7–15 digits, optional +).` / AR `الرجاء إدخال رقم هاتف صحيح (7–15 رقماً، مع + اختياري).`
  - service required (`Please select a service.` / `الرجاء اختيار الخدمة.`)
  - date required (`Please choose a preferred date.` / `الرجاء اختيار التاريخ المفضل.`), and if `< date.min`: `Please choose today or a future date.` / `الرجاء اختيار تاريخ اليوم أو تاريخ لاحق.`
  - time required (`Please choose a preferred time.` / `الرجاء اختيار الوقت المفضل.`); regex `/^([01]\d|2[0-3]):[0-5]\d/`; else `Please enter a valid time.` / `الرجاء إدخال وقت صحيح.`
  - Error elements: `#booking-error-{name,phone,service,date,time,notes}`; fields get `.error`, `aria-invalid="true"`.
- Collection (lines 171-182): name trim, phone trim (raw, not normalized), service = selected `<option>` textContent trim, date formatted `DD/MM/YYYY`, time `HH:MM` 24h, notes trim.
- Message builder `_buildMessage` (lines 184-199): lines joined with `\n`:
  ```
  New Appointment Request 📅
  ━━━━━━━━━━━━━━
  Name: <name>
  Phone: <phone>
  Service: <service>
  Date: <DD/MM/YYYY>
  Time: <HH:MM>
  [Notes: <notes> only if notes non-empty]
  ━━━━━━━━━━━━━━
  ```
- URL: `` `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` `` (line 203).
- Submit flow (`_handleSubmit`, lines 228-254):
  - if `_isSubmitting` return; if honeypot `[data-honeypot]` value trim !== '' silently return.
  - clear errors, validate.
  - `trackEvent('booking_submit', { service: data.service, website: WEBSITE_NAME })` (line 241) — note `service` is the selected option's English/current-language display text (e.g. `Interior Design`), not the value.
  - `_lockSubmit()` disables `#booking-submit` (or first `[type=submit]`), sets `aria-busy="true"`, releases after `2500ms` (lines 206-226).
  - `window.open(url, '_blank', 'noopener,noreferrer')`.
  - `form.reset()` immediately, clear errors, `_showSuccess(url)`.
- Success (`_showSuccess`, lines 256-301):
  - `form.hidden = true`; status cleared; title = `Thank you! Please press Send in WhatsApp to confirm your appointment request.` / AR `شكراً لك! اضغط إرسال في واتساب لتأكيد طلب الموعد.`; text = `WhatsApp has opened in a new tab with your request ready to send. If it did not open, use the button below.` / AR `فُتح واتساب في تبويب جديد مع طلبك جاهزاً للإرسال. إذا لم يُفتح، استخدم الزر أدناه.`
  - actions: `Open WhatsApp` link (`href=url`, target `_blank`, rel `noopener noreferrer`, class `btn btn--primary btn--sm`, aria-label `${'Open WhatsApp'} — Mupltec`), `Book another appointment` button (`btn btn--ghost btn--sm`).
  - status `.visible`, scrollIntoView smooth/auto (reduced-motion).
- `_reset` (lines 303-313): clears status, unhides form, resets, clears errors, `_releaseSubmit()`, focuses name.

### 6.5 Tracking payloads
- `trackEvent(event, params)` (`Tracking.js:8-21`): drops `undefined`/`null`/`''` values; pushes `{ event, ...params }` to `window.dataLayer` (creating array if needed); forwards `window.gtag('event', event, clean)` if function; `window.fbq('trackCustom', event, clean)` if function.
- Click delegation (`Tracking.js:23-36`): on click closest `[data-track]`, sends `event = dataset.track`, params `{ cta_location: dataset.trackLocation, cta_text: textContent trim/collapse slice(0,80), cta_target: href || undefined }`.
- Portfolio filter: `trackEvent('portfolio_filter', { filter })` (`PortfolioFilter.js:23`).
- Contact submit: `contact_form_submit` `{ channel }`; booking submit: `booking_submit` `{ service, website: 'Mupltec' }` (see above).

### 6.6 Static `wa.me` links in HTML (19 total; exact hrefs)
Base default URL above is referenced as **[DEFAULT]**. All have `target="_blank" rel="noopener noreferrer"`.

| File:line | Context | Message text (decoded) | `data-track` / location |
|---|---|---|---|
| `src/index.html:413` | CTA band "WhatsApp Us ↗" | [DEFAULT] | `whatsapp_click` / `cta_band` |
| `src/index.html:475` | Footer "WhatsApp ↗" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/about.html:170` | CTA band "WhatsApp Us" | `Hello, I'd like to talk about an interior design project.` | `whatsapp_click` / `cta_band` |
| `src/about.html:224` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/services.html:192` | CTA band "WhatsApp Us" | `Hello, I'd like to inquire about your interior design services.` | `whatsapp_click` / `cta_band` |
| `src/services.html:246` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/portfolio.html:210` | CTA band "WhatsApp Us" | `Hello, I'd like to discuss a project similar to your portfolio.` | `whatsapp_click` / `cta_band` |
| `src/portfolio.html:272` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/products.html:137` | CTA band "WhatsApp Us" | `Hello, I'd like to inquire about Mupltec products for my project.` | `whatsapp_click` / `cta_band` |
| `src/products.html:191` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/case-study.html:203` | CTA band "WhatsApp Us" | `Hello, I'd like to discuss an interior design project.` | `whatsapp_click` / `cta_band` |
| `src/case-study.html:265` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/contact.html:203` | Aside "WhatsApp" `+974 6643 3809` (adds `dir="ltr"`) | [DEFAULT] | `whatsapp_click` / `contact_aside` |
| `src/contact.html:277` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/booking.html:168` | Aside "WhatsApp" `+974 6643 3809` (adds `dir="ltr"`) | `Hello, I'd like to book an appointment with Mupltec.` | `whatsapp_click` / `booking_aside` |
| `src/booking.html:238` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/journal.html:121` | CTA band "WhatsApp Us" | [DEFAULT] | `whatsapp_click` / `cta_band` |
| `src/journal.html:175` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |
| `src/article.html:202` | Footer "WhatsApp" | [DEFAULT] | `whatsapp_click` / `footer` |

Encoded hrefs use `%2C%20`, `%2C%20I'd%20like...` with apostrophe literal (see files for exact strings). Params on page CTAs: each CTA band also has `data-en="WhatsApp Us" data-ar="تواصل عبر واتساب"` except index (`WhatsApp Us ↗`). Booking aside has no `data-en/data-ar`.

Other WhatsApp-adjacent links:
- `contact.html:182` `#contact-submit` `type=submit`, `data-track="contact_submit" data-track-location="contact_form"`; `contact.html:186` `#contact-whatsapp` `type=submit`, `data-track="contact_whatsapp" data-track-location="contact_form"`.
- `contact.html:211` / footer booking links `data-track="booking_click"`, locations `contact_aside` / `footer`.

---

## 7. JS DOM contract (selectors/ids/classes/data-attrs per component)

Initialisation order in `main.js:18-51` (inside `DOMContentLoaded`): LangSwitcher → Tracking → HeroSlider → Nav → ScrollReveal → Lightbox → PortfolioFilter → BeforeAfterSlider → ContactForm → BookingForm → WhatsAppButton.

| Component | Required DOM / hooks | Behaviour/classes it adds | Notes |
|---|---|---|---|
| **LangSwitcher** (`LangSwitcher.js`) | `[data-en]`, `[data-ar]`, `[data-placeholder-en]`, `[data-placeholder-ar]`, `.lang-switcher`, `.lang-btn[data-lang="en|ar"]` | Sets `documentElement.dir` (`rtl`/`ltr`), `.lang` (`ar`/`en`), `body.classList.toggle('lang-ar', isAr)`; `.lang-btn.active`, `aria-pressed`; persists `localStorage['mupltec-lang']` | Uses `textContent` for swap (destroys children — see §4 #1); on init immediately applies saved/default `en`, so markup is rewritten on load. `.lang-switcher` must exist for click binding. |
| **Tracking** (`Tracking.js`) | `[data-track]`, `[data-track-location]` anywhere; `href` optional | Document click listener; pushes to `window.dataLayer`; calls `gtag`/`fbq` if present | No IDs hardcoded |
| **HeroSlider** (`HeroSlider.js`) | `.hero-slider`, `.hero-slider__track`, `.hero-slider__slide`, `.hero-slider__pause`, `.hero-slider__counter`, `.hero-slider__dot[data-index]` (existing), `.hero-slider__dots` (HTML container) | Adds inline `track.style.transform = translateX(±current*100%)`; creates second `.hero-slider__dots` before track; dots get `.hero-slider__dot`, `.active`; pause `aria-pressed` and text `❚❚`/`▶`; autoplay 6000ms; requires ≥2 slides to init | Counter element textContent overwritten; duplicates listed §4 #2–#5. Slides use `--hero-bg: url(...)` inline style + `.hero-slider__bg`. |
| **Nav** (`Nav.js`) | `.nav`, `.nav__toggle`, `.nav__mobile`, `.nav__link`, `body.page-home` | Home: toggles `.nav--solid` / `.nav--transparent` after `scrollY > 80`; other pages: always `.nav--solid`. Toggle `.active` on toggle+menu, sets toggle `aria-expanded`, `document.body.style.overflow = 'hidden'` when open, `.nav__link.active` for current pathname last segment (fallback `index.html`) | `.nav__mobile` stays `aria-hidden="true"` (bug). Mobile nav is a sibling of `.nav`, not inside it. |
| **ScrollReveal** (`ScrollReveal.js`) | `.reveal` elements (any) | Adds `.revealed` when intersecting (threshold 0.1, rootMargin `0px 0px -60px 0px`, once); reduced motion adds `.revealed` to all immediately | CSS lives in `animations.scss` (`.reveal` opacity 0 / translateY 24px; `.revealed` visible; variants `--fade/--left/--right/--scale`, `[data-stagger='1..6']`) |
| **Lightbox** (`Lightbox.js`) | `#lightbox` with `.lightbox__image`, `.lightbox__close`, `.lightbox__prev`, `.lightbox__next`; triggers `[data-lightbox]` (value = image URL; inner `<img>` alt used) | Adds `.active` + `aria-hidden=false`, locks body scroll; open/close/next/prev; click backdrop closes; keys Esc/Arrow while active | All `[data-lightbox]` elements on page collected in DOM order; triggers must not navigate (but cards contain links — see #43). |
| **PortfolioFilter** (`PortfolioFilter.js`) | `.filter-btn[data-filter]`, `.project-card[data-category]` | Sets `.active` on clicked button; hides non-matching cards by inline styles + `.hidden` after 350ms; clears inline styles on matches after 400ms; track `portfolio_filter` | Only initialises when both lists non-empty (portfolio page) |
| **BeforeAfterSlider** (`BeforeAfterSlider.js`) | `.ba-slider`, `.ba-slider__before`, `.ba-slider__handle` (optional `.ba-slider__after`, `.ba-slider__circle` in HTML) | Sets `beforeImg.style.clipPath = inset(0 X% 0 0)`, `handle.style.left = X%`; initial 50%; mouse/touch drag + click; cursor `ew-resize` | No keyboard/ARIA; case-study only |
| **ContactForm** (`ContactForm.js`) | `#contact-form`, `#contact-status`, `#contact-name`, `#contact-email`, `#contact-phone`, `#contact-category` (select), `#contact-location`, `#contact-service` (select), `#contact-budget` (select), `#contact-message` (textarea), `#contact-whatsapp` (submit), error divs `#error-{name,email,phone,category,location,service,budget,message}`; labels inside `.form-group .form-label`; status markup classes `.form-status__title`, `.form-status__text`, `.form-status__actions` | `.error` + `aria-invalid` on invalid fields; error divs `.visible`; status `.visible`, toggles `.form-status--error`; hides form on success; `channel` based on submitter (`#contact-whatsapp` → `whatsapp_secondary`, else `whatsapp_primary`) | Label text (minus `*`) is embedded in the WhatsApp message → changing labels changes message content (frozen). Do not remove `.form-group`/`.form-label` wrappers. |
| **BookingForm** (`BookingForm.js`) | `#booking-form`, `#booking-status`, `#booking-name`, `#booking-phone`, `#booking-service` (select), `#booking-date` (date), `#booking-time` (time), `#booking-notes` (textarea), `#booking-submit` (or first `[type=submit]`), `[data-honeypot]`, error divs `#booking-error-{name,phone,service,date,time,notes}` | Sets `#booking-date.min` to today; `.error` + `aria-invalid`; error `.visible`; submit disabled + `aria-busy="true"` for 2500ms; hides form on success; status `.visible` with `.form-status__title/__text/__actions`; `input/change` clears field error | Service option **textContent** is sent; changing option labels changes WhatsApp message. `.hp-field` wrapper + `aria-hidden="true"` on honeypot must stay. |
| **WhatsAppButton** (`WhatsAppButton.js`) | Appends `.wa-float` to `document.body`; internal `.wa-float__tooltip`; guard `.wa-float` | Fixed link with SVG; dataset `track=whatsapp_click`, `trackLocation=floating_button`; observes `documentElement[lang]` | Styling in `components.scss` (`.wa-float`, `.wa-float__tooltip`, RTL left positioning, pulse ring) |
| **LangSwitcher target markup contract** | Every translatable text node needs `data-en`/`data-ar` on the element whose entire text should swap; placeholders use `data-placeholder-en`/`data-placeholder-ar` on inputs/textarea. Elements must not have translatable child elements inside a `data-en` element (textContent wipes them). | — | Many trans tags on current pages expose exactly this shape. |

**Page-specific DOM IDs/classes used by JS or tests**
- Home: `body.home.page-home`; `.hero-slider*`; `#lightbox`; `.wa-float`.
- Contact: `#contact-form`, `#contact-status`, `#error-*`, `#contact-submit`, `#contact-whatsapp`.
- Booking: `#booking-form`, `#booking-status`, `#booking-error-*`, `#booking-submit`, `.hp-field`, `[data-honeypot]`.
- Portfolio: `.filter-btn[data-filter]`, `.project-card[data-category]`, `[data-lightbox]`.
- Case study: `.ba-slider`, `.ba-slider__before`, `.ba-slider__after`, `.ba-slider__handle`, `.ba-slider__circle`, `[data-lightbox]` gallery items.
- All pages: `.nav`, `.nav__toggle`, `.nav__mobile`, `.nav__link`, `.lang-switcher`, `.lang-btn[data-lang]`, `.reveal`, `#lightbox` (home, portfolio, case-study), `.wa-float` (injected).

**Scroll/sticky wiring constraints for a redesign**
- `Nav.js` toggles `nav--solid`/`nav--transparent` on body `.page-home` based on `window.scrollY > 80`; the home nav starts `nav--transparent` (`index.html:77`). If the new hero is dark or the nav becomes solid, update classes/CSS while keeping this contract intact or (if changing JS) preserve all selectors.
- `.reveal` starts `opacity: 0; transform: translateY(24px)` (`animations.scss:10-16`); anything without `.revealed` stays invisible unless ScrollReveal runs, and `<noscript>` un-hides `.reveal` (`index.html:40` only — check other pages have the same noscript; keep it).
- Language switch flips `dir`; `HeroSlider` observes `documentElement[dir]` to re-position track; `WhatsAppButton` observes `documentElement[lang]` for aria/tooltip. CSS RTL rules rely on `html[lang="ar"]` / `body.lang-ar` (see `base.scss`/`components.scss`).

---

## 8. Images inventory (real dimensions/sizes via sharp)

All active images are **plain JPG/PNG**; zero `.webp`, `.avif`, `<picture>`, or `srcset` in `src/` (verified). Every referenced `/images/...` path exists.

### Active `src/images/`
| File | Format | Dimensions | Size | Used on |
|---|---|---|---|---|
| `brand/mupltec-logo.png` | PNG | 500×127 | 11.4 KB | all pages nav+footer (2 imgs/page) |
| `brand/favicon-mupltec.png` | PNG | 50×50 | 1.9 KB | favicon (public copy) |
| `brand/nm-monogram.svg` | SVG | — | 253 B | **unused** old monogram |
| `team/team-founder.jpg` | JPEG | 625×650 | 203.0 KB | about (displayed 400×400 1:1 via CSS) |
| `projects/hero-home.jpg` | JPEG | 1200×700 | 198.8 KB | index hero slide 1 (`--hero-bg`), `og/hero-home.jpg` copy |
| `projects/project-villa-doha.jpg` | JPEG | 625×650 | 82.2 KB | index hero slide 2 + featured, portfolio "Villa Hallway", case-study hero/before-after/gallery; og copy |
| `projects/project-majlis-doha.jpg` | JPEG | 625×650 | 133.4 KB | index hero slide 3 + works card, portfolio, products card 2, case-study gallery, og copy |
| `projects/project-villa-living.jpg` | JPEG | 625×650 | 89.9 KB | index works card, portfolio |
| `projects/project-villa-grand.jpg` | JPEG | 625×650 | 84.0 KB | portfolio |
| `projects/project-villa-hallway.jpg` | JPEG | 625×650 | 103.0 KB | portfolio "Villa Hallway 2", case-study "Before" |
| `projects/project-hotel-deluxe.jpg` | JPEG | 625×650 | 141.8 KB | index works, portfolio, case-study gallery "brass sconce" |
| `projects/project-spa.jpg` | JPEG | 625×650 | 154.9 KB | index works, portfolio, case-study gallery "linen upholstery" |
| `projects/project-beauty-lounge.jpg` | JPEG | 625×650 | 93.3 KB | portfolio, case-study gallery "entry console" |
| `projects/project-service-interior.jpg` | JPEG | 625×500 | 118.0 KB | portfolio, products card 3; og copy |
| `projects/project-interior-living.jpg` | JPEG | **300×300** | 68.2 KB | portfolio, products card 1, case-study gallery, og copy (low-res) |
| `projects/project-luxury-home.jpg` | JPEG | 1200×600 | 119.0 KB | journal card, article hero; og copy |

### `public/`
| File | Dimensions | Size | Notes |
|---|---|---|---|
| `favicon.png` | 50×50 | 1.9 KB | only icon; manifest lists 50×50 only |
| `images/brand/mupltec-logo.png` | 500×127 | 11.4 KB | copy of src logo |
| `og/hero-home.jpg` | 1200×700 | 198.8 KB | og:image index (declared 1200×700 — matches) |
| `og/project-luxury-home.jpg` | 1200×600 | 119.0 KB | og journal/article |
| `og/project-villa-doha.jpg` | 625×650 | 82.2 KB | used as 1200×630/800 OG (mismatch) |
| `og/project-majlis-doha.jpg` | 625×650 | 133.4 KB | products og (declared 1200×630) |
| `og/project-service-interior.jpg` | 625×500 | 118.0 KB | services og (declared 1200×630) |
| `og/project-interior-living.jpg` | 300×300 | 68.2 KB | contact og (declared 1200×630) — too small |

### Archived (unused, not in dist; repo bloat ≈ 20 MB)
- `archive/root/`: `hero.png` 1408×768 2.03 MB; `cafe-lumiere.png` 1408×768 2.02 MB; `hero.png` etc; `residence-aster.png` 2.01 MB; `villa-meridian.png` 2.23 MB; `testimonials-bg.png` 1.63 MB; `philosophy-icons.png` 1.58 MB; `philosophy-icons-clean.png` 1.09 MB; `icon-light.png` 373 KB; `icon-materials.png` 392 KB; `icon-timeless.png` 352 KB.
- `archive/projects/`: `hero-home-2.jpg` 1200×400 153 KB; `hero-banner.jpg` 1200×300 102 KB; `project-majlis-evening.jpg` 625×650 105 KB; `project-consultation.jpg` 300×300 78 KB; `project-execution.jpg` 300×300 89 KB; `project-renovation.jpg` 300×300 66 KB; `project-qatar-studio.jpg` 318×159 11 KB.
- `src/images/manifest.json` documents roles/usage and recommendations (WebP/AVIF, width/height, preload, srcset) — recommendations only, not implemented.

**Image asset risks**: low-res 300×300 and 625×650 originals shown in large hero/editorial crops and case-study 3:2/OG slots; declared `width`/`height` attributes (400×300, 600×400) don't match intrinsic ratios; no LQIP/preload; 3 product images and 3+ case-study gallery images are wrong subjects; `hero-home.jpg` and `og/hero-home.jpg` duplicate full size.

---

## 9. Build & tooling

Commands (`package.json`):
- `npm run dev` — Vite dev server at `http://localhost:8080`, opens browser.
- `npm run build` — Vite build to `dist/` (10 HTML inputs: index, about, portfolio, services, products, contact, booking, case-study, journal, article), `sourcemap: true`, `minify: esbuild`, `emptyOutDir: true`.
- `npm run preview` — preview production build.
- `npm run lint:css` — stylelint `src/styles/**/*.scss --fix`; `npm run lint:js` — eslint `src/js/**/*.js --fix`; `npm run check` runs both (note both use `--fix` and mutate files).
- `npm run format` — prettier over `src/**/*.{html,scss,js,json,md}`.

Observed environment:
- `dist/` exists (untracked) with built pages, hashed assets, `.map` files, copied `public/` files; appears generated by `vite build` with current tree. Rebuild after any change.
- `node_modules` has `vite`, `sass`, `sharp`, `vite-plugin-svgr`; **no Playwright/Puppeteer**. Node v24.17.0, npm 12.2.3.
- `netlify.toml`: `command = "npm run build"`, `publish = "dist"`, SPA-style redirect, cache headers (per prior summary; not re-read this pass).
- Vite `root: src`, `publicDir: ../public` (copied to dist root); `src/images` files are bundled as hashed assets only when referenced (dist includes referenced project images under `dist/assets/`); `src/images/archive` is never emitted.
- Blog stripping plugin (`vite.config.js:12-70`) regex-parses HTML at `transformIndexHtml`; when `SHOW_BLOG=false` it removes `data-blog-link` / `data-blog-section` elements. Nav/footer Journal links carry `data-blog-link`. Keep this attribute when editing nav/footer or the toggle breaks. Journal/Article pages themselves are still emitted to `dist/` (orphaned, reachable by URL).
- All paths in HTML/JS are absolute root paths (`/images/...`, `/js/main.js`, `/styles/main.scss`), fine for Netlify root deploy; not fine if deployed under a sub-path.
- `npm run check` will auto-fix files — do not run in a read-only audit context; for downstream edits expect stylelint/eslint configs at repo root (not inspected here).

**Audit caveats / risks for downstream**
- Do not change any `.js` contract in §6/§7 without re-checking every page's markup; ContactForm/BookingForm/WhatsAppButton are frozen.
- Rebuilding for a near-black redesign means editing `tokens.scss` (`$c-paper`, surfaces, overlays, `theme-color`, manifest background) and checking `base.scss`/`components.scss`/`layout.scss`/`animations.scss` for hardcoded light colours/shadows/contrast (not exhaustively audited line-by-line).
- All 10 pages duplicate nav/footer/head; every global change must be applied to all 10 files (or a build-time partial introduced carefully without touching the JS DOM contract).
- Fixing the broken Arabic strings requires owner/native review; do not simply machine-translate. The frozen-form label text is embedded in WhatsApp messages, so changing `.form-label` copy changes the outbound message (must not happen).
- Prior QA/performance claims in repo docs are not reproducible with current tree/tooling (no AVIF/WebP/srcset, no browser test harness). Treat as historical only.
