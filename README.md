# ATELIER NOUR — Professional Portfolio Website

A premium, high-performance portfolio website for **Atelier Nour**, a boutique interior and architectural design studio. Built to production-grade standards with a modern build pipeline, refined design system, and full SEO/accessibility coverage.

> **Concept project.** All client names, testimonials, project details, team members, and milestones are fictional. No real business or individuals are represented.

---

## 🎯 Design Philosophy

Quiet luxury, timeless design. Warm neutral palette (ivory, beige, matte black) with a brass accent, Playfair Display headings paired with Inter body text, and an 8px spacing grid. Every interaction is deliberate — subtle hover lifts, glassmorphism navigation, scroll-reveal animations, and respects `prefers-reduced-motion`.

---

## 🏗️ Project Structure

```
atelier-nour/
├── public/                 # Static assets (copied to dist root)
│   ├── favicon.svg
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/                    # Source
│   ├── *.html              # 9 pages (entry points)
│   ├── styles/
│   │   ├── main.scss       # Entry point
│   │   ├── tokens.scss     # Design tokens + CSS custom properties
│   │   ├── base.scss       # Reset, typography, utilities, buttons
│   │   ├── components.scss # Nav, cards, forms, footer, lightbox
│   │   ├── layout.scss     # Page-specific layouts
│   │   └── animations.scss # Scroll reveal, keyframes, micro-interactions
│   ├── js/
│   │   ├── main.js         # Entry point — initializes all components
│   │   ├── components/     # Class-based UI components
│   │   │   ├── Nav.js
│   │   │   ├── ScrollReveal.js
│   │   │   ├── Carousel.js
│   │   │   ├── Lightbox.js
│   │   │   ├── PortfolioFilter.js
│   │   │   ├── BeforeAfterSlider.js
│   │   │   ├── PriceEstimator.js
│   │   │   ├── BookingCalendar.js
│   │   │   └── ContactForm.js
│   │   └── utils/
│   │       └── breakpoints.js
│   ├── images/             # Optimized project imagery
│   └── data/
├── dist/                   # Production build output
├── vite.config.js          # Vite build config (multi-page, cache busting)
├── package.json            # Scripts & devDependencies
├── netlify.toml            # Netlify deployment config
├── .eslintrc.json          # ESLint rules
├── .stylelintrc.json       # Stylelint rules (SCSS)
├── .prettierrc             # Code formatting
└── .github/workflows/deploy.yml   # CI/CD pipeline
```

---

## 📄 Pages

| Page | File | Key Features |
|------|------|--------------|
| Home | `index.html` | Hero, press marquee, philosophy, featured projects, services, testimonials carousel, CTA |
| Portfolio | `portfolio.html` | JS category filtering, image lightbox with keyboard nav |
| Case Study | `case-study.html` | Project narrative, meta row, before/after slider, gallery |
| Services | `services.html` | Three service tiers, live price estimator |
| About | `about.html` | Origin story, team grid, milestones timeline |
| Booking | `booking.html` | Calendar widget, time slots, multi-step booking flow |
| Journal | `journal.html` | Article grid with categories & dates |
| Article | `article.html` | Clean reading typography template |
| Contact | `contact.html` | Validated contact form, Google Maps, studio details |

---

## 🚀 Performance

- **Vite build** with esbuild minification + Sass compilation
- **Cache-busted assets** (hashed filenames for CSS, JS, images)
- **Font preload & preconnect** for Google Fonts
- **Native lazy loading** on all off-screen images
- **Critical CSS** inlined via single bundled stylesheet (36KB → 7KB gzipped)
- **Tree-shakable ES modules** (17KB JS → 5KB gzipped)

---

## ♿ Accessibility

- Skip-to-content link
- ARIA labels & landmarks (`nav`, `main`, `footer`, `dialog`)
- Focus-visible indicators
- `prefers-reduced-motion` support (disables animations)
- Semantic HTML5 + JSON-LD structured data
- Form validation with accessible error messages

---

## 🔍 SEO

- Open Graph + Twitter Card meta tags on every page
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, Article, Blog, ContactPoint
- `sitemap.xml` + `robots.txt`
- Canonical URLs, `theme-color`, descriptive `alt` text

---

## 🛠️ Development

```bash
# Install
npm install

# Dev server (localhost:8080)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint (CSS + JS)
npm run check

# Format
npm run format
```

---

## ☁️ Deployment

Ready for **Netlify** (see `netlify.toml`) or any static host. CI/CD via GitHub Actions (`.github/workflows/deploy.yml`) runs lint + build on every push to `main`.

- `npm run dev` — local development with hot reload
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build locally

---

## 📄 License

MIT. Concept/demo project.
