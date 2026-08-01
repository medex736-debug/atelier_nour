# ATELIER NOUR — Concept Website

A complete, multi-page portfolio website for **Atelier Nour**, a fictional boutique interior and architectural design studio.

> **This is a concept/demo project.** All client names, testimonials, project details, team members, and milestones are fictional. No real business or individuals are represented.

---

## About the Project

This website was built as a production-quality portfolio piece — the kind of site a boutique design studio would actually commission. It demonstrates:

- Clean, minimal design with a warm neutral palette
- Fully responsive layout (mobile, tablet, desktop)
- Smooth scroll-reveal animations
- Interactive client-side features (no backend required)
- Accessible, semantic HTML
- Vanilla HTML/CSS/JS — no frameworks

## Pages

| Page | File | Features |
|------|------|----------|
| Home | `index.html` | Hero, press marquee, philosophy, projects grid, services overview, testimonials carousel, CTA |
| Portfolio | `portfolio.html` | JS-based filtering (All/Residential/Commercial), lightbox modal with keyboard navigation |
| Case Study | `case-study.html` | Project narrative, meta row, interactive before/after image slider |
| Services | `services.html` | Detailed service tiers, interactive price estimator with live calculation |
| About | `about.html` | Origin story, team grid, scroll-animated milestones timeline |
| Booking | `booking.html` | Interactive calendar widget, time slot selection, multi-step booking form with validation |
| Journal | `journal.html` | Article grid with categories and dates |
| Article | `article.html` | Clean reading typography template |
| Contact | `contact.html` | Validated contact form, Google Maps embed, studio details |

## Design System

- **Colors**: Warm beige (#E8DFD3), matte black (#1A1815), brass accent (#A67C52), ivory (#FAF7F2)
- **Typography**: Playfair Display (headings) + Inter (body)
- **Spacing**: 8px base grid with CSS custom properties
- **Animations**: IntersectionObserver-based scroll reveals, prefers-reduced-motion support

## Getting Started

No build tools required. Simply open any `.html` file in a browser:

```bash
# From the project directory:
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

Or use a local server for the best experience:

```bash
# Using Python:
python -m http.server 8000

# Using Node.js:
npx serve .

# Then visit http://localhost:8000
```

## Technical Details

- **CSS**: Custom properties design system, responsive grid layouts, CSS animations
- **JavaScript**: Vanilla ES5-compatible, no dependencies
  - `nav.js` — Sticky navigation with scroll-based transparency
  - `scroll-reveal.js` — IntersectionObserver animations
  - `portfolio.js` — Filter + lightbox
  - `case-study.js` — Before/after slider (mouse + touch, clip-path based)
  - `services.js` — Price estimator (base rate × multiplier calculation)
  - `booking.js` — Calendar widget + multi-step booking flow
  - `contact.js` — Client-side form validation

## Images

All images are AI-generated placeholders for demonstration purposes. They are stored in the `images/` directory.

## Disclaimer

This is a fictional studio created for portfolio demonstration purposes. Any resemblance to real businesses, projects, or individuals is entirely coincidental. All pricing shown is illustrative and not connected to real services.
