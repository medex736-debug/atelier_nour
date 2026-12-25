# Unslop redesign — working plan (internal)

Branch: `unslop-redesign` (from `MUPLTEC`). Nothing built or committed yet.

## Agent status
- [x] Auditor → `docs/unslop/audit.md`
- [x] Design lead → `docs/unslop/design.md`
- [x] Content/conversion → `docs/unslop/content.md`
- [x] User approval of plan (approved: "yes continue")
- [~] Builder implementing in `src/` (running)
- [ ] Reviewer verifies WhatsApp parity, mobile/desktop, screenshots
- [ ] Final report

## Plan shown to user
- Direction: near-black `#0D0C0B` gallery wall, off-white `#F2EFE9`, hairline dividers, Instrument Serif centred display + Inter; AR = Amiri + IBM Plex Sans Arabic, logical properties, no letter-spacing. One off-white pill + one quiet link. Minimal nav (Projects, Services, About, Contact + EN/AR; Products in footer).
- Home: static centred hero → 6-image full-bleed project strip → 5 service rows → 4 real process steps → studio facts (no anonymous testimonial) → 6 FAQ → contact CTA. Slider, intro, featured, works grid, products strip removed.
- Inner pages: restyled dark; portfolio 8 cards; products text-only; case study title + photo, no before/after slider, no invented gallery captions; services drops "Email follow-up (30 days)"; contact note clarifies form sends via WhatsApp.
- Fixes: corrupted AR strings, lightbox button data-en/ar, mobile menu aria-hidden, stale active links, wrong/low-res images, .reveal removed, dark theme-color/manifest, meta titles/descriptions, consistent mailto.
- Frozen: WhatsAppButton/ContactForm/BookingForm/Tracking JS untouched; all wa.me hrefs, number, prefilled texts, form ids/names/options/labels, tracked button texts, data-track attrs, validation unchanged.
- Default decisions pending user: audience-first hero headline; no testimonial; no before/after; 8 project cards; no home products strip; keep "Send Message" label.
- Owner confirms needed: 2008/Doha-Beirut, Villa Doha facts, renders vs photos, AR brand + native review, email/social, testimonial, FAQ, product photos/specs, address/hours.
