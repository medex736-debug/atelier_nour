# MUPLTEC — Interior Design & Fit-Out Website

A premium, bilingual (English / Arabic RTL) website for **Mupltec**, a luxury interior design and fit-out studio in Doha, Qatar and Beirut, Lebanon. Built with Vite, SCSS and vanilla JavaScript.

> The previous Atelier Nour concept site has been replaced in the working tree by this Mupltec design. See `docs/handoff-report.md` for the full engagement report, audit findings, Golden Ratio tokens, QA results and pre-launch checklist.

---

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
```

Requires Node.js 20+.

## Project structure

```
├── public/                     Static assets copied to dist root
│   ├── favicon.png             Official Mupltec favicon (50×50)
│   ├── images/brand/           Official Mupltec logo
│   ├── og/                     Social share images (1200×630 / 1200×700)
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── src/
│   ├── *.html                  Pages (see below)
│   ├── images/                 Source images, brand assets and manifest
│   ├── js/
│   │   ├── main.js             Entry point — initialises only active components
│   │   ├── components/         Nav, HeroSlider, LangSwitcher, ContactForm,
│   │   │                       BookingForm, WhatsAppButton, Tracking, etc.
│   │   └── utils/
│   └── styles/
│       ├── tokens.scss         Palette, type, spacing, Golden Ratio tokens
│       ├── base.scss           Reset, typography, Arabic/RTL, buttons
│       ├── components.scss     Nav, hero, cards, forms, footer, floating WhatsApp
│       ├── layout.scss         Page layouts and section grids
│       ├── animations.scss     Reveal and motion rules
│       └── main.scss           Sass entry point
├── docs/handoff-report.md      Engagement report and pre-client checklist
├── vite.config.js
└── package.json
```

## Pages

| Page | File |
|---|---|
| Home | `src/index.html` |
| About | `src/about.html` |
| Services | `src/services.html` |
| Projects / Portfolio | `src/portfolio.html` |
| Products | `src/products.html` |
| Case Study — Villa Doha | `src/case-study.html` |
| Contact | `src/contact.html` |
| Book an Appointment (WhatsApp) | `src/booking.html` |
| Journal (hidden while `SHOW_BLOG = false`) | `src/journal.html` |
| Article (hidden while `SHOW_BLOG = false`) | `src/article.html` |

## Key behaviour

- **Language** — EN / AR toggle switches `lang` and `dir` (RTL), persists in `localStorage` (`mupltec-lang`), and swaps copy via `data-en` / `data-ar` attributes.
- **WhatsApp** — `WhatsAppButton.js` injects the floating button on every page; target number is `97466433809`. The booking form (`booking.html`) and contact form (`contact.html`) validate and open WhatsApp with prefilled messages in a new tab, with a visible “Open WhatsApp” fallback link if the popup is blocked. No email path and no backend are used.
- **Appointment form** — requires Name, Phone (optional `+`, 7–15 digits), Service, Date and Time; optional Notes are omitted when empty. It builds a formatted message (`New Appointment Request 📅`, dividers, `DD/MM/YYYY` date, 24-hour `HH:MM` time, EN/AR labels), URL-encodes all input, skips bots via a hidden honeypot, locks the submit button briefly against double submits, then shows `Thank you! Please press Send in WhatsApp to confirm your appointment request.` and resets the form.
- **Blog visibility** — controlled by `SHOW_BLOG` in `vite.config.js`. When `false`, the Vite plugin strips `data-blog-link` and `data-blog-section` from the built HTML; the page files, styles and content remain intact. Set `SHOW_BLOG = true` to re-enable.
- **Golden Ratio** — `--phi: 1.618`, `--space-1…7`, `--font-size-00…5`, `--ratio-major: 61.8%`, `--ratio-minor: 38.2%` in `tokens.scss`. Deliberate exceptions are documented in `docs/handoff-report.md`.
- **Tracking** — privacy-safe `dataLayer` / `gtag` / `fbq` hooks via `Tracking.js` and `data-track` attributes. No analytics IDs are hardcoded.
- **Accessibility & motion** — skip link, semantic landmarks, focus-visible states, reduced-motion support, no autoplay when `prefers-reduced-motion` is set.

## Design system

- **Palette** — Deep Black `#111111`, Pure White `#FFFFFF`, Stone Grey `#D8D6D0`, Neutral Grey `#77746E` plus tonal steps in `tokens.scss`. No accent colour; hierarchy comes from contrast, scale and whitespace.
- **Typography** — Cormorant Garamond (display), Inter (body), IBM Plex Sans Arabic (Arabic). Fluid clamp scale with Golden Ratio anchors (h2 max 42px, h3 max 26px, body 16px, body line-height 1.618).
- **Layout** — 1240px max content width, sharp corners, hairline borders, Golden Ratio splits (61.8 / 38.2) on intro, featured, contact and process sections.

## Documentation

See `docs/handoff-report.md` for:

1. Audit summary table (issue, severity, status)
2. Design-match assessment before / after
3. Golden Ratio token set, usage map and exceptions
4. Conversion improvements and data still needed from the client
5. Click paths from every page to WhatsApp or booking
6. QA evidence, files changed and manual checklist before sending to the client
