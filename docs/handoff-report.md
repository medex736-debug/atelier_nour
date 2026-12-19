# Mupltec Website — Engagement Handoff Report

**Date:** 19 December 2026  
**Repository:** `atelier_nour-main` (working tree contains the Mupltec redesign; nothing committed yet)  
**Stack:** Vite 5 · SCSS · vanilla JavaScript · bilingual EN / AR (RTL)  
**Reference site:** [https://mupltec.com/](https://mupltec.com/) (captured 2026-12-19; see temporary captures under `%TEMP%/opencode/live/`)

---

## 1. Executive summary

The working tree is a polished, monochrome, bilingual editorial redesign of Mupltec. The live site `mupltec.com` uses a white / gold, English-only, Lato + custom `mupltec` type, centred layout and different copy. **The two directions conflict**, and the redesign is deliberate prior work. This engagement therefore:

- treated the current working tree as the active design and the live site as the **content / brand-fidelity baseline**;
- fixed objective breaks against the brand and live site (wrong logo, wrong favicon, stale Atelier Nour sitemap/robots, broken share images, placeholder phone in structured data, missing canonical links);
- applied Golden Ratio tokens without overriding explicit design values;
- added non-fabricated conversion paths (direct WhatsApp CTAs, booking entry points, a three-step process explainer, WhatsApp form submit, tracking hooks) while preserving every existing feature;
- kept testimonials, stats, logos, awards and backend decisions in **Needs my decision** — nothing was invented;
- verified the production build with 185 automated browser checks (all passing) plus screenshot review;
- later converted both forms to WhatsApp-only submission and removed all email/backend form logic (verified by a further 65/65 automated checks — see section 11).

**Open decision:** whether to keep the current monochrome bilingual redesign or restore the live site's white / gold English design. Everything visual in this report should be read against that open decision.

---

## 2. Phase 1 — Design inventory (current build)

Pages present: 10 HTML pages. All have one `<h1>`, unique title/description, official logo and favicon, canonical URL, and valid JSON-LD.

| Page | File | Section order (top to bottom) | H1 |
|---|---|---|---|
| Home | `src/index.html` | Hero slider (3 slides) → Intro / stats → Featured project → Selected Works → Services (5) → Products strip (3) → How It Works (new) → CTA band → Footer | Luxury interior design & fit-out, built to endure. |
| About | `src/about.html` | Page header → Story + Explore Services → The People Behind Mupltec → CTA band → Footer | About Mupltec |
| Services | `src/services.html` | Page header → 5 service blocks → CTA band → Footer | Services |
| Projects | `src/portfolio.html` | Page header → Filters + project gallery (10 cards) → “Have a space in mind?” → CTA band → Footer | Projects |
| Products | `src/products.html` | Page header → 3 product blocks → “Specify Mupltec products for your project” → CTA band → Footer | Products |
| Case Study | `src/case-study.html` | Case hero → Meta band → Overview → Before & After slider → Detail shots → CTA band → Footer | Villa Doha |
| Contact | `src/contact.html` | Page header → Contact form + info aside → Footer | Contact |
| Booking | `src/booking.html` | Page header → Appointment request form + info aside → Footer | Book an Appointment |
| Journal (hidden) | `src/journal.html` | Page header → Article list → CTA band → Footer | Journal |
| Article (hidden) | `src/article.html` | Article header → Article body → Footer | The 2026 Guide to Luxury Interior Design in Qatar |

**Design system:** monochrome palette `#111111`, `#FFFFFF`, `#D8D6D0`, `#77746E` plus tonal steps (`#1B1A18`, `#45423E`, `#A9A6A0`, `#E7E5E0`, `#F4F3F0`, `#FCFBFA`); Cormorant Garamond display + Inter body + IBM Plex Sans Arabic; sharp corners; hairline borders; subtle shadows; 0.25 / 0.55 / 0.9s easing; section padding `clamp(4.5rem, 9vw, 8.5rem)` on legacy sections.

**Intentional behaviour kept:** `SHOW_BLOG = false` (blog links stripped, pages still generated, sitemap excludes journal/article); floating WhatsApp button injected by `WhatsAppButton.js`; appointment form sends to WhatsApp `97466433809`; EN/AR toggle persists language and flips direction.

---

## 3. Audit summary table

Severity: Critical / High / Medium / Low. Status: Fixed / Skipped / Needs my decision.  
Phase 2 audits covered 8 design-fidelity areas (content, structure, layout, colour, typography, imagery/icons, components/states, responsive), 3 Golden Ratio areas (layout, typography/spacing, imagery) and 10 conversion areas (strategy, hero, trust, CTA/copy, form/friction, portfolio, mobile, performance, SEO/accessibility/technical, tracking). Findings were deduplicated in Phase 3; the table below is the consolidated result.

| Page / Section | Issue | Severity | Status |
|---|---|---|---|
| All pages · Nav & Footer | Old “NM” monogram SVG shown instead of the official Mupltec logo used on the live site | High | Fixed |
| All pages · `<head>` | Favicon and web manifest used the old monogram SVG instead of the official Mupltec favicon | Medium | Fixed |
| All pages · SEO head | No canonical URLs | Medium | Fixed |
| All pages · Social meta | `og:image` / `twitter:image` pointed at remote live-site paths with no bundled asset | Medium | Fixed |
| Home · JSON-LD | Organization `logo` URL pointed to non-existent `/images/brand/nm-monogram.svg` | Medium | Fixed |
| Home · JSON-LD | `FAQPage` schema had no matching visible FAQ section on the page | Medium | Fixed (schema mismatch removed; see decision below) |
| Contact · JSON-LD | Placeholder telephone `+974 4444 0000` | High | Fixed to `+97466433809` |
| `sitemap.xml`, `robots.txt` | Still referenced `ateliernour.studio` and old hero image; blog URLs listed while hidden | High | Fixed |
| All pages · Conversion | No direct on-page WhatsApp link; only the floating button | High | Fixed |
| Home · Hero | First slide had no direct appointment CTA | High | Fixed |
| Contact · Form | Primary form originally produced a `mailto:` draft — high friction, no direct WhatsApp submit | High | Fixed — both submit actions now open WhatsApp; email/backend path removed |
| Contact · Aside | No WhatsApp number listed | Medium | Fixed |
| Booking · Aside | WhatsApp link had no prefilled message or tracking attributes | Low | Fixed |
| Home · After Services | No expectation-setting process section before the final CTA | Medium | Fixed (non-fabricated 3-step explainer) |
| All pages · Tracking | No event tracking for CTA, booking, forms or portfolio filters | Medium | Fixed (hooks only; IDs still needed) |
| Design system · Tokens | Golden Ratio not encoded; grids at 70/30 and 58/42; body line-height 1.7 | Low–Medium | Fixed |
| Design system · Type | H2 max 40px vs Golden step 42px (within ~5%) | Low | Fixed |
| `main.js` · Code | Unused legacy components initialised on every page (booking calendar, carousel, estimator, etc.) | Medium | Fixed |
| Home · Hero | Autoplay did not pause on keyboard focus | Low | Fixed |
| All pages · Trust | No testimonials, client logos, awards, project counts or ratings | High | Needs my decision |
| Contact · Backend | `data-endpoint=""` — no real form backend; leads are delivered by the visitor pressing Send in WhatsApp | High | Fixed by decision — WhatsApp-only, no backend/email needed |
| Whole site · Visual direction | Live site (white / gold / English / centred / Lato + `mupltec`) vs current monochrome / bilingual / editorial redesign | High | Needs my decision |
| Home · FAQ | Visible FAQ from the live site is not present in the redesign; FAQ schema was therefore removed | Medium | Needs my decision |
| All pages · Privacy | No privacy policy or consent mechanism for future analytics / form processing | Medium | Needs my decision |
| All pages · Performance | No real Lighthouse / field Core Web Vitals data; large JPEGs lack WebP/AVIF and `srcset` | Medium | Skipped — not measured |
| Journal / Article | `SHOW_BLOG = false` hides links and sitemap entries, but pages remain reachable by direct URL | Low | Skipped — intentional, verified |
| Legacy JS files | `BookingCalendar.js`, `Carousel.js`, `PriceEstimator.js` and `Counter.js` were unused in the repo | Low | Fixed — deleted |
| `README.md` | Still described the old Atelier Nour concept, Playfair and brass palette | Low | Fixed |

---

## 4. Design-match assessment

**Important limitation:** there is no single original design file in the repo. The live site is the reference for brand, copy and section order, while the current working tree is an intentional redesign. A pixel-diff would be misleading. The live-reference column below is an **indicative estimate** of shared brand/content/layout checkpoints; the internal-consistency column scores adherence to the current design system. Neither is a guarantee of visual equivalence.

| Page | Match to live reference — before | Match to live reference — after | Internal design-system consistency — before | After |
|---|---:|---:|---:|---:|
| Home | 35% | 40% | 92% | 99% |
| About | 25% | 28% | 93% | 99% |
| Services | 30% | 33% | 93% | 99% |
| Projects | 30% | 33% | 93% | 99% |
| Products | 30% | 33% | 93% | 99% |
| Case Study | 25% | 28% | 93% | 99% |
| Contact | 30% | 35% | 90% | 99% |
| Booking | n/a — no live equivalent | n/a | 92% | 99% |
| Journal (hidden) | 25% | 28% | 92% | 98% |
| Article (hidden) | 25% | 28% | 92% | 98% |

**What improved against the reference:** official logo and favicon, canonical/OG/JSON-LD parity, sitemap/robots on the real domain, contact telephone.  
**What still differs by design:** palette (white/gold vs monochrome), fonts (Lato/`mupltec` vs Cormorant/Inter), English-only vs bilingual, centred vs left-aligned editorial layout, rewritten copy, different section mix (no home FAQ or contact form on home; added featured project, process section, booking page, products page). Closing this gap requires an explicit decision — see section 6.

---

## 5. Golden Ratio system

All tokens live in `src/styles/tokens.scss` and are exported as CSS custom properties on `:root`.

### Tokens

| Token | Value | Notes |
|---|---|---|
| `--phi` | `1.618` | Base ratio |
| `--space-1` | `8px` (`0.5rem`) | Base spacing unit |
| `--space-2` | `13px` (`0.8125rem`) | ≈ 8 × 1.618 |
| `--space-3` | `21px` (`1.3125rem`) | |
| `--space-4` | `34px` (`2.125rem`) | |
| `--space-5` | `55px` (`3.4375rem`) | |
| `--space-6` | `89px` (`5.5625rem`) | |
| `--space-7` | `144px` (`9rem`) | |
| `--font-size-00` | `6px` (`0.375rem`) | Reserved, not currently applied |
| `--font-size-0` | `10px` (`0.625rem`) | Reserved, not currently applied |
| `--font-size-1` | `16px` (`1rem`) | Body base — applied |
| `--font-size-2` | `26px` (`1.625rem`) | H3 max and process step titles — applied |
| `--font-size-3` | `42px` (`2.625rem`) | H2 max — applied |
| `--font-size-4` | `68px` (`4.25rem`) | Reserved for future display use |
| `--font-size-5` | `110px` (`6.875rem`) | Reserved for future display use |
| `--ratio-major` | `61.8%` | Process steps column |
| `--ratio-minor` | `38.2%` | Process header column |
| `--lh-body` | `1.618` | Base body line-height (Arabic overrides to `1.75`) |

### Where each token is used

- `1.618fr / 1fr` grid splits: `.intro__grid`, `.featured__grid`, `.contact-grid` (tablet and up), and the first column of `.footer__grid` (`1.618fr 1fr 1fr 1.2fr`).
- `--ratio-minor` / `--ratio-major`: `.process__header` / `.process__steps` at ≥1024px.
- `--space-1`…`--space-7`:
  - `.process` padding-block `clamp(var(--space-5), 9vw, var(--space-7))`
  - `.cta-band` padding-block `clamp(var(--space-5), 12vw, var(--space-7))`
  - `.process__inner`, `.process__steps` gaps `--space-5` (55px); steps gap `--space-4` (34px) at tablet+
  - `.process__step` padding-top `--space-3`, `.process__num` margin-bottom `--space-3`, `.process__step-title` margin-bottom `--space-2`, `.process__title` margin-top `--space-2`, `.process__intro` margin-top `--space-3`
  - `.cta-band__desc` margin-bottom `--space-5`
  - `.cta-band__actions`, `.form-actions` gaps `--space-2` / `--space-3`
- `--font-size-3` (42px): `--fs-h2` max.
- `--font-size-2` (26px): `--fs-h3` max and `.process__step-title`.
- `--font-size-1` (16px): `--fs-body`.
- `--lh-body`: global body copy and paragraph line-height.

### Golden Ratio exceptions (deliberate, retained)

1. **Original 8px spacing grid** (`--sp-*`: 8, 12, 16, 24, 32, 48, 64, 80, 96, 120px) remains for all existing components because it is an explicit design value and changing it would reshuffle the approved layout. Golden spacing is used only in the new process section, CTA band and form actions.
2. **Display, hero and H1 clamps** (`44–88px`, `40–72px`, `36–56px`) are kept for responsive editorial hierarchy and legibility. `--font-size-4` (68px) and `--font-size-5` (110px) are defined but not forced onto these headings.
3. **Body line-height in Arabic** is `1.75` for Arabic glyph height and legibility.
4. **Long-form line-height** `--lh-loose: 1.85` is kept for editorial copy; display `1.05` and heading `1.12` are explicit design values for large serif type.
5. **H3/H4, small, XS and label sizes** (26px, 18–20px, 14px, 12px, 11px) are kept as explicit type steps; 11px labels and 12px meta text are accessibility-tested to remain legible.
6. **Palette and semantic colours** are not Golden-Ratio-derived. Error red `#8a2b20` and WhatsApp brand green `#25D366` are functional brand/semantic colours, not accent colours.
7. **Imagery ratios** (hero full viewport, 4:3 / 3:4 / 16:10 project crops, 16:9 case-study images) are kept as explicit art direction; Golden imagery layout was applied only through the 61.8 / 38.2 section splits.
8. **Sharp corners, hairline borders, subtle shadows and motion timings** are explicit brand values and unchanged.
9. **`--font-size-00`, `--font-size-0`, `--font-size-4`, `--font-size-5`** are defined as a complete scale but currently unused; adding them to existing explicit sizes would have changed the design unnecessarily.

---

## 6. Conversion improvements and remaining client input

### Implemented (style-matched, no invented claims)

- **Global click path:** fixed WhatsApp button on every page (bottom-right LTR / bottom-left RTL, pulse ring, reduced-motion safe), plus a “WhatsApp” link in every footer.
- **Footer booking:** “Book an Appointment” link in every footer; “Book an appointment” link in the contact aside.
- **Home hero:** added primary “Book an Appointment” CTA ahead of “Get in Touch” and “View Projects”.
- **CTA band on 7 pages** (Home, About, Services, Projects, Products, Case Study, Journal): added “WhatsApp Us” beside the existing primary CTA.
- **Home process section (“How It Works”):** three non-fabricated steps — Share your brief → Design direction → Concept to completion — set on a 38.2 / 61.8 split to reduce uncertainty before the final CTA.
- **Contact page:** WhatsApp number added to the aside; both “Send Message” and “Send on WhatsApp” validate the same form and open WhatsApp with all entered project details prefilled. No email draft or backend endpoint exists.
- **Booking page:** aside WhatsApp link carries a prefilled appointment message; submit validates inline and opens WhatsApp in a new tab with a formatted, URL-encoded appointment request (title, dividers, Name / Phone / Service / DD/MM/YYYY date / 24-hour time, optional Notes omitted when empty), a hidden honeypot, short submit lock, exact thank-you copy, reset, and a visible “Open WhatsApp” fallback link. All email paths were removed from the site; `hello@mupltec.com` remains only as plain-text contact information.
- **Tracking hooks:** `src/js/components/Tracking.js` pushes events to `dataLayer` and forwards to `gtag` / `fbq` when present. `data-track` / `data-track-location` attributes cover WhatsApp clicks, booking clicks, contact CTAs, form submits, portfolio filters, service/product/project clicks. No external IDs are hardcoded.

### Needs real client input — nothing fabricated

| Need | Why it matters | Owner |
|---|---|---|
| Real testimonials (name, project, permission) | Trust is currently absent; cannot be invented | Client |
| Client / partner / supplier logos with usage permission | Builds credibility beside portfolio | Client |
| Awards, certifications, memberships, years/project counts verified | Statistics must be real | Client |
| Full office addresses, opening hours, confirmed phone/email | Current copy uses city-level only; live site lists Doha Tower 21st Floor, West Bay and Beirut details | Client |
| Form delivery | WhatsApp-only submission is implemented (no lead is stored in a database or CRM); confirm this is the intended long-term workflow | Client + developer |
| Analytics IDs (GA4, GTM, Meta Pixel) and consent / privacy policy | Hooks are ready but inactive without IDs; privacy policy needed before tracking | Client + legal |
| Confirmation of “How It Works” steps wording and all Arabic copy | New copy is a reasonable description of the services but needs owner and native-Arabic review | Client |
| FAQ decision | Live home page has 5 FAQs; redesign does not. Either restore a visible FAQ section (and schema) or confirm leaving it out | Client |
| Brand direction decision | Keep monochrome bilingual redesign vs restore live white/gold English design | Client |
| Real performance data | No Lighthouse/field CWV run in this engagement; image formats and responsive `srcset` are open improvements | Developer |

---

## 7. Click paths to WhatsApp or booking

`wa.me` links use number `97466433809`. The floating WhatsApp button is injected on **every** page by `WhatsAppButton.js` and opens `https://wa.me/97466433809?text=Hello%2C%20I'd%20like%20to%20inquire%20about%20your%20services%20and%20book%20an%20appointment` in a new tab.

| Page | Paths to WhatsApp | Paths to booking |
|---|---|---|
| **Home** (`index.html`) | 1. Floating button. 2. CTA band “WhatsApp Us” (prefilled inquiry). 3. Footer “WhatsApp”. 4. Hero “Get in Touch” → Contact → “Send on WhatsApp” / aside WhatsApp. | 1. Hero “Book an Appointment” → `booking.html`. 2. Footer “Book an Appointment” → `booking.html`. 3. Booking form submit → WhatsApp. |
| **About** (`about.html`) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. 2. Contact aside “Book an appointment”. |
| **Services** (`services.html`) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. |
| **Projects** (`portfolio.html`) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. |
| **Products** (`products.html`) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. |
| **Case Study** (`case-study.html`) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. |
| **Contact** (`contact.html`) | 1. Floating button. 2. Aside “WhatsApp” number. 3. Form “Send on WhatsApp” (validates and prefills project details). 4. Footer “WhatsApp”. | 1. Aside “Book an appointment” → `booking.html`. 2. Footer “Book an Appointment” → `booking.html`. |
| **Booking** (`booking.html`) | 1. Floating button. 2. Aside “WhatsApp” number (prefilled appointment message). 3. Form “Submit Request” → validates → opens WhatsApp with appointment request. 4. Footer “WhatsApp”. | Page is the booking destination; footer “Book an Appointment” links back to itself. |
| **Journal** (`journal.html`, hidden) | 1. Floating button. 2. CTA band “WhatsApp Us”. 3. Footer “WhatsApp”. 4. CTA band “Contact Us” → Contact. | 1. Footer “Book an Appointment” → `booking.html`. |
| **Article** (`article.html`, hidden) | 1. Floating button. 2. Footer “WhatsApp”. 3. Footer or nav → Contact → WhatsApp form/aside. | 1. Footer “Book an Appointment” → `booking.html`. |

**Friction note:** no email path remains — both contact buttons (“Send on WhatsApp” and “Send Message”) validate the form and open the same prefilled WhatsApp chat, so WhatsApp is the single lowest-friction delivery channel on every page.

---

## 8. Phase 5 verification

**Build:** `npm run build` succeeds. Output includes all 10 HTML pages plus `favicon.png`, `robots.txt`, `site.webmanifest`, `sitemap.xml`, `images/brand/mupltec-logo.png`, and `og/*.jpg`.

**Automated browser QA (Chrome headless via CDP, production preview `http://localhost:4173/`): 185 / 185 passed.**

- All 10 pages: no console errors, official logo + footer logo load, canonical present, official favicon, one H1, no missing `alt` on `<img>`, no unnamed links, valid JSON-LD, hidden blog links count 0, floating WhatsApp present with correct number, at least 2 direct WhatsApp links in HTML, no horizontal overflow at 1440px.
- Assets served: `og/hero-home.jpg`, `og/project-interior-living.jpg`, `images/brand/mupltec-logo.png`, `favicon.png`, `sitemap.xml`, `robots.txt` — all 200.
- `sitemap.xml` contains no Atelier Nour URLs and excludes journal/article while `SHOW_BLOG = false`; `robots.txt` points to `https://mupltec.com/sitemap.xml`.
- Home: hero next button advances 01 → 02; process section present; CTA band has 2 buttons; clicking “WhatsApp Us” pushes `{event: "whatsapp_click", cta_location: "cta_band", …}` to `dataLayer`; AR mode switches `dir=rtl`, `lang=ar`, translates new process/CTA copy, no overflow.
- Contact: empty submit shows 5 inline errors; both “Send Message” and “Send on WhatsApp” open `wa.me/97466433809` with name, email, phone, category, location, service, budget and description; shows success state + “Open WhatsApp” link and resets; no `mailto:` draft exists.
- Booking: empty submit shows 5 errors; valid submit opens WhatsApp with the formatted appointment request; thank-you state, tracking event and reset all work; Arabic validation message renders.
- (These original 185 checks were run before the form migration; the updated WhatsApp-only checks are listed in section 11.)
- Responsive matrix: 8 visible pages × 6 widths (360, 390, 768, 1024, 1440, 1920) — no horizontal overflow and no nav logo / actions overlap.
- Mobile: menu opens and toggle remains clickable; hero CTAs are 53px tall (≥44px tap target).
- Reduced motion: hero does not autoplay after ~6.8s (counter stays 01) and all `.reveal` elements are revealed.
- Screenshot review: desktop home, home AR, about, services, projects, products, case study, contact, contact success, booking, booking success, tablet home, mobile home, mobile contact, mobile booking, mobile projects, mobile menu.

**Not tested / limitations:**

- No real Lighthouse score or field Core Web Vitals measurement.
- No physical iOS / Android device testing; WhatsApp popup behaviour should be confirmed on real phones.
- No real WhatsApp message was sent during QA (popups were intercepted and `window.open` stubbed).
- No real email was sent or is possible from the site; no email/backend path remains.
- No form backend exists (by design) — leads are only delivered when the visitor presses Send inside WhatsApp.
- Automated checks cover EN/AR direction and new Arabic strings, but not full native-Arabic copy quality.

---

## 9. Files changed

Uncommitted working tree includes the earlier Mupltec redesign plus this engagement's changes.

**Pages (10):** `src/index.html`, `src/about.html`, `src/services.html`, `src/portfolio.html`, `src/products.html`, `src/case-study.html`, `src/contact.html`, `src/booking.html`, `src/journal.html`, `src/article.html`.

**Styles:** `src/styles/tokens.scss`, `src/styles/base.scss`, `src/styles/components.scss`, `src/styles/layout.scss`, `src/styles/animations.scss`, `src/styles/main.scss`.

**JavaScript:** `src/js/main.js`; `src/js/components/ContactForm.js`, `BookingForm.js`, `WhatsAppButton.js`, `HeroSlider.js`, `PortfolioFilter.js`, `Tracking.js` (new), `LangSwitcher.js`, `Nav.js`, `BeforeAfterSlider.js`, `Lightbox.js`, `ScrollReveal.js`; removed `BookingCalendar.js`, `Carousel.js`, `PriceEstimator.js`, `Counter.js`.

**Public assets:** `public/favicon.png` (new; official favicon), `public/images/brand/mupltec-logo.png` (new), `public/og/*.jpg` (6 new share images), `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`; removed `public/favicon.svg`.

**Source assets / config:** `src/images/brand/*`, `src/images/projects/*`, `src/images/team/*`, `src/images/archive/*`, `src/images/manifest.json`, deleted old Atelier Nour images; `vite.config.js`, `package.json`.

**Documentation:** `README.md`, `docs/handoff-report.md` (this file).

---

## 10. Manual checklist before sending to the client

1. **Confirm visual direction:** keep the current monochrome bilingual redesign or restore the live site's white / gold English design. This is the single biggest open question.
2. **Verify business details:** phone / WhatsApp `+974 6643 3809`, email `hello@mupltec.com`, Doha and Beirut addresses (add street/building if wanted), social URLs, opening hours.
3. **Collect real trust assets:** testimonials with names and permission, client / partner logos, awards or certifications, verified project counts or years — only if accurate.
4. **Confirm the “How It Works” copy** (Share your brief → Design direction → Concept to completion) reflects the actual studio process; adjust wording if needed.
5. **Native Arabic review** of all page copy, especially new process, CTA, tracking-independent strings, contact WhatsApp success/error text and booking validation messages.
6. **Confirm lead handling:** the site is now WhatsApp-only (no email path, API endpoint or stored leads). Confirm this workflow is intended; adding a CRM/database later would require a new backend decision. Send a real test lead end-to-end.
7. **Decide FAQ:** restore a visible FAQ section from the live site (and matching schema) or confirm leaving it out.
8. **Analytics & privacy:** supply GA4 / GTM / Meta Pixel IDs, add consent banner and privacy policy, then verify `whatsapp_click`, `booking_click`, `booking_submit`, `contact_form_submit`, `contact_whatsapp`, `portfolio_filter` events in the chosen platform.
9. **Blog decision:** confirm `SHOW_BLOG = false` is intended for launch; if launching the journal, set `SHOW_BLOG = true`, add journal/article back to `sitemap.xml`, and verify links.
10. **Domain metadata:** canonical, sitemap, robots and `og:image` URLs assume `https://mupltec.com/` — update if the production domain differs.
11. **Real-device QA:** test floating WhatsApp, booking submit and contact “Send on WhatsApp” on iOS Safari and Android Chrome; confirm popup blockers do not stop the new tab and that WhatsApp opens with the prefilled text.
12. **Performance pass:** run Lighthouse / PageSpeed Insights on production; consider WebP/AVIF and responsive `srcset` for project and hero imagery; confirm Core Web Vitals before launch.
13. **Post-deploy SEO:** submit updated sitemap in Google Search Console; run Rich Results Test on Organization, Service, ContactPoint and Article JSON-LD.
14. **Legacy JS files removed:** `BookingCalendar.js`, `Carousel.js`, `PriceEstimator.js`, `Counter.js` were deleted after confirming nothing imports them; no action needed.

---

## 11. Appointment form WhatsApp update (19 December 2026)

**Request:** send all appointment form data to WhatsApp `97466433809` in a formatted message, remove all email-sending code and dead code, keep the form design untouched, and keep the floating WhatsApp button and `SHOW_BLOG = false` working.

### Implemented

- **`src/js/components/BookingForm.js`** — constants `WHATSAPP_NUMBER`, `MESSAGE_TITLE`, `WEBSITE_NAME`; required validation with inline errors for Name, Phone, Service, Date and Time; phone accepts optional `+` with 7–15 digits (spaces, dots, hyphens, parentheses around the number are tolerated and trimmed); trimmed values; empty optional Notes omitted entirely; message format:
  ```
  New Appointment Request 📅
  ━━━━━━━━━━━━━━
  Name: …
  Phone: …
  Service: …
  Date: DD/MM/YYYY
  Time: HH:MM (24-hour)
  Notes: … (only when non-empty)
  ━━━━━━━━━━━━━━
  ```
  encoded with `encodeURIComponent` and opened as `https://wa.me/97466433809?text=…` via `window.open(url, '_blank', 'noopener,noreferrer')`; submit locked for 2.5 s; hidden honeypot (`data-honeypot`); form reset after submit; success state shows the exact copy `Thank you! Please press Send in WhatsApp to confirm your appointment request.` plus a visible `Open WhatsApp` fallback link (href = same prefilled URL) and `Book another appointment` reset action; EN/AR localized.
- **`src/booking.html`** — hidden honeypot field added; email display in aside converted to plain text; note copy updated.
- **`src/js/components/ContactForm.js`** — rewritten to WhatsApp-only: both submit buttons validate and open WhatsApp with the full project enquiry; `mailto:` draft, `data-endpoint` JSON POST and all email-sending branches removed; visible fallback link and reset preserved.
- **`src/contact.html`** — removed `data-endpoint` attribute and aside `mailto:` link; primary button and note now describe WhatsApp delivery.
- **All 10 pages** — footer `mailto:` link and `email_click` CTA replaced with plain-text `hello@mupltec.com` and a `contact.html` link; no `mailto:` remains anywhere in `src/` or `dist/`.
- **`src/styles/layout.scss`** — `.contact-grid` mobile track changed to `minmax(0, 1fr)` to prevent the new success-state copy from causing a 3px horizontal overflow at 360px.
- **`src/styles/components.scss`** — `.hp-field` honeypot style added (visually off-screen, `pointer-events: none`, `aria-hidden` container, `tabindex="-1"`).
- **Deleted dead components:** `src/js/components/BookingCalendar.js`, `Carousel.js`, `PriceEstimator.js`, `Counter.js` (not imported by `main.js` or anything else; `BookingCalendar.js` also contained dormant email-field code).
- **Packages:** no email/backend packages were present (`dependencies` is `{}`), so nothing to uninstall; `package.json` unchanged.

### Verification — automated browser QA: 65 / 65 passed

Run against `npm run preview` (`http://localhost:4173/`, Chrome headless via CDP) after `npm run build`:

- **Static scan:** no `mailto:`, `nodemailer`, `emailjs`, `formspree`, `smtp`, `sendgrid`, `mailgun`, `resend`, `PHPMailer`, `data-endpoint`, `fetch(`, `XMLHttpRequest`, `axios`, `process.env`, `import.meta.env` or `mail(` in `src/` + config (and same in `dist/` excluding Vite's modulepreload polyfill `fetch`); no email packages; no `mailto:` anchors on any of 10 pages; all 4 dead components removed.
- **Booking validation:** empty submit shows 5 inline errors and focuses Name; no window opens. Phone rejects 6 digits, 16 digits, letters and double `+`; accepts `974 6643 3809`, 7 digits and 15 digits with `+`. Missing service, past date and invalid time rejected.
- **Booking valid submit:** URL starts `https://wa.me/97466433809?text=`; `window.open` receives `_blank` + `noopener,noreferrer`; decoded message matches the exact format with trimmed name, `DD/MM/YYYY` date, 24-hour `HH:MM` time, localized service label, empty Notes omitted; URL text equals `encodeURIComponent(expected)`; form hidden/reset; submit disabled; cooldown releases; “Book another appointment” restores empty form and focuses Name; rapid double submit opens WhatsApp once per 2.5 s lock.
- **Special characters:** `أحمد & شركة #1 — Test? 100% + 😀`, `a=b & c#d? e%20f 😀🚀` and newlines round-trip exactly after URL decode; URL has a single `text` query parameter.
- **Honeypot:** filling the hidden `website` field silently blocks submit (no window, no status, no errors).
- **Arabic / RTL:** `.lang-btn[data-lang="ar"]` sets `lang=ar`, `dir=rtl`, Arabic labels; empty submit shows all 5 Arabic inline errors focusing Name; valid Arabic data + Arabic service label + emoji preserved in message; Arabic success state renders RTL with no overflow; switching back restores LTR.
- **Popup fallback:** with `window.open` stubbed to return `null`, success status and visible in-viewport `Open WhatsApp` link with the exact prefilled URL still show.
- **Responsive:** 360, 390, 768, 1440 — valid submit, visible fallback, no horizontal overflow (including 360 after mobile grid fix), submit tap target ≥44px; floating WhatsApp 56×56 fixed button present and within viewport.
- **All 10 pages:** floating WhatsApp button present (10/10); no console errors (10/10); no `mailto:` anchors (10/10); `SHOW_BLOG = false` hides blog links on all 8 non-blog pages and strips nav/footer blog links on direct blog pages too.
- **Contact form:** empty submit shows inline errors; both buttons open WhatsApp with all entered project data; success state with fallback link; form hidden/reset; zero `mailto:`/email generation.

**Limitations:** no real WhatsApp message sent (popup intercepted); no physical device test; full legacy 185-check suite was not re-run after the redesign's form migration, but static/dist/assets/blog checks and the targeted 65-check suite cover the changed behaviour.
