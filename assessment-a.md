# Assessment A: Design Review — mupltec Homepage (src-index-html)

## 1. Design Specificity Verdict

This page is **specifically authored for mupltec** and is not category-interchangeable. It contains brand-specific content (founded 2008, Mupltec name and logo), unique project references (Villa Doha, Majlis Doha, Hotel Deluxe, Spa Suite), industry-specific terminology (majdlis, hospitality, fit-out, residential/villa/commercial sectors), and bilingual EN/AR content tailored to the Qatari/Lebanese luxury market. The CTA flows (booking, WhatsApp, contact) and the process (3-step conversion) are customized to mupltec's service model. A template swap to another interior design firm would require substantial content, imagery, and structural changes — this is a purpose-built marketing homepage, not a reusable category template.

---

## 2. Holistic Design Review

### Hierarchy
The visual hierarchy is mostly clear and effective. The hero title dominates the viewport, followed by the subtitle, then the three CTA buttons. The intro section splits into a statement (left) and fact column (right), creating a useful information scent. The featured project uses an asymmetric split (media left, body right) that guides the eye naturally. The works grid presents 4 project cards in a tight 2×2 layout. The services list has a consistent numbered format. However, the hero's three CTA buttons at equal visual weight dilute the primary action, and the products strip inserted after services creates a slight IA jump (from service offerings to product supplies).

### Info Architecture
The IA follows a logical flow: Hero (brand impression) → Introduction (studio facts) → Featured Project (showpiece) → Selected Works (portfolio grid) → Services (offerings) → Products (supplied items) → Process (3-step roadmap) → Trust/Social Proof → CTA → Footer. This is a strong, intuitive progression for a luxury marketing site. Minor IA friction: the products strip feels like an afterthought after the services section, and the "Journal" navigation link doesn't have a clear equivalent in the home page content (blog content lives on journal.html).

### Emotional Fit
The design successfully conveys luxury, trust, and sophistication. High-quality project imagery, refined typography, the "built to endure" hero message, and the client testimonial in the trust strip all reinforce the premium positioning. The bilingual EN/AR support adds cultural authenticity for the local Doha/Beirut audience. The emotional tone is aspirational yet reliable — exactly what a luxury fit-out studio should project.

### Discoverability
Key information is generally discoverable but some elements are buried. The navigation has 7 top-level links making specific destinations harder to find. The services are listed on the home page with summaries, but full details require clicking through to services.html. The process (3 steps) is very discoverable and reduces user anxiety. The trust strip provides social proof before the final CTA. The Arabic language switch is discoverable via the EN/AR buttons in the nav.

### Composition
Asymmetric layouts (hero/media splits, project cards) create visual interest and break up the page monotony. The consistent use of the `reveal` animation class with `data-stagger` adds a subtle, coordinated entrance sequence. The works grid (2×2) is compact and scan-friendly. The hero slider's 3 automatic transitions provide motion without overwhelming. Some compositional cramping: the products strip has 3 items in a narrow list with repetitive meta text, and the fact column's 5 items feel squeezed in the available space.

### Typography
Heading hierarchy is mostly correct: `<h1>` for hero title, `<h2>` for all section titles, `<h3>` for project names and process step titles. The `label` class used on `<p>` elements (e.g., "The Studio," "What We Do") is the one typographic inconsistency — these should be proper heading elements (see F9). Bilingual text swapping via `data-en`/`data-ar` works correctly. Numbers are presented consistently as digits (2008, 01/03, 10 months). The Arabic font loading is handled via the SCSS tokens (not visible in the HTML but referenced in the build pipeline). Line lengths and measure appear appropriate for readability in both languages.

### Color
The theme-color `#111111` (dark) is used consistently for nav background, footer text, and CTA default states. The `nav--transparent` to `nav--solid` toggle on scroll provides visual feedback and adaptation to content background. CTA buttons use three variants: `btn--light` (primary actions), `btn--ghost` (secondary), and `btn--outline` (tertiary/links). The Arabic text direction is properly toggled via the LangSwitcher (`document.dir = 'rtl'`). Color contrast appears adequate from the markup, but without the full SCSS tokens, WCAG AA compliance for body text cannot be definitively verified — the dark nav on light content and light nav on dark hero background should be checked.

### States
- **Nav states**: `--transparent` and `--solid` toggled on scroll (JS: Nav.js `_initScroll`) — good adaptation to content background.
- **Lang buttons**: `.active` class + `aria-pressed` toggled on click (LangSwitcher) — clear state indicator.
- **Hero slider**: Dot pagination `.active` state, counter `01 / 03`, pause button `aria-pressed` — comprehensive state communication.
- **Mobile menu**: Toggle `aria-expanded` — functional but limited by the `aria-hidden="true"` on the `.nav__mobile` div (see F5).
- **Service rows**: Hover states likely exist in SCSS (not fully inspectable), but no persistent active/selected state since these link to services.html.
- **Project cards**: `img-reveal` animation on hover/transition — visual feedback but no keyboard focus state visible in markup.
- **Lightbox**: Close button `×`, nav arrows, `aria-hidden="true"` initially, `aria-label` on controls — good dialog state management.

### Copy
Bilingual copy is well-executed throughout. The hero title ("Luxury interior design & fit-out, built to endures") and subtitle are concise and compelling. The intro statement and fact labels are clear and scannable. Service row names (Interior Design, Furniture Fitting, etc.) are industry-appropriate. The process step titles (Share your brief, Design direction, Concept to completion) set perfect expectations. The trust strip client quote is persuasive and specific. CTA labels (Book an Appointment, Get in Touch, View Projects, Contact Us, WhatsApp Us ↗) are unambiguous. The Arabic translations are professional and culturally appropriate. Minor: the hero subtitle is somewhat long for a single line, and the products meta ("Specialist Product · Qatar") is repetitive across all three items.

### Edge Cases
- **Language switching**: LangSwitcher properly swaps text content, direction (`dir`), and button states. LocalStorage persistence is a nice touch.
- **Reduced motion**: HeroSlider checks `prefers-reduced-motion` and disables autoplay/transitions — excellent.
- **Touch support**: HeroSlider has swipe touch support with direction-aware logic for both LTR and RTL.
- **Mobile menu**: Click-to-close works, and Esc key presumably closes it (not visible in the minimal JS, but the `.active` class toggle on the toggle button suggests keyboard awareness).
- **Hero with 1 slide**: The HeroSlider component has `if (this.total <= 1) { this._updateCounter(); return }` — graceful handling.
- **Forms**: Contact form and Booking form exist on separate pages with full validation (ContactForm.js, BookingForm.js not shown but imported in main.js). The homepage itself has no forms.
- **Gallery/lightbox**: Initial `aria-hidden="true"` on the lightbox div, proper close button and nav labels — functional for portfolio pages.

---

## 3. Cognitive Load

### 8-Item Checklist (failed items marked with ✕)

| # | Checklist Item | Status | Notes |
|---|---|---|---|
| 1 | **Single focus** | ✕ | Page serves multiple purposes (showcase + lead gen + info) with competing CTAs. Hero has 3 primary actions at equal weight. |
| 2 | **Chunking** | ✕ | Fact column has 5 items (>4 items per group guideline). Service list has 5 rows (>4 items per group). |
| 3 | **Grouping** | ✓ | Related items are visually grouped (facts together, services in list, project cards in grid, products in strip). |
| 4 | **Visual hierarchy** | ✓ | Clear hierarchy: hero title → subtitle → CTAs → intro → facts → featured → works → services → products → process → CTA → footer. |
| 5 | **One thing at a time** | ✕ | Hero presents 3 CTAs simultaneously. Service list shows 5 rows at once. Works grid shows 4 cards at once (boundary). |
| 6 | **Minimal choices** | ✕ | Navigation: 7 visible links (>4). Service rows: 5 visible options (>4). Both exceed the ≤4 threshold. |
| 7 | **Working memory** | ✓ | Single-page layout; key info (2008, Doha/Beirut, residential/commercial/hospitality) is repeated across sections. No significant memory burden. |
| 8 | **Progressive disclosure** | ✓⟶ | Content reveals progressively down the page (hero → intro → featured → works → services → products → process → CTA). Hero CTA row reveals all 3 actions at once (not truly progressive), but overall sequence works. |

**Failed items: 4** (items 1, 2, 5, 6). According to the rubric: "4+ = high cognitive load (critical fix needed)."

### Decision Points with >4 Visible Options
1. **Navigation bar**: 7 visible top-level links (About, Services, Projects, Products, Journal, Contact + brand logo). Exceeds ≤4 threshold.
2. **Service list**: 5 visible service rows (Interior Design, Furniture Fitting, Design Consultation, Renovations, Utility Contracting). Exceeds ≤4 threshold.

---

## 4. Emotional Journey

### Peak-End Analysis
**Peaks** (most positive moments):
- The hero slider's cinematic full-bleed project imagery — sets the luxury tone immediately.
- The trust strip client testimonial: "Mupltc transformed our villa into a timeless residence" — provides social proof at a critical trust-building moment.
- The process section's clear 3-step roadmap — reduces anxiety about "what happens next."
- The CTA band's "Start your interior project" — the final conversion peak.

**End** (final impression):
- The footer with contact info, social links, and "Since 2008" provenance statement — reinforces reliability and establishment. The copyright year (2026) and location tags (Doha, Qatar · Beirut, Lebanon) bookend the experience with geographic anchoring.

### Valleys (friction points)
- The navigation bar's 7 links create mild decision fatigue at the very start of the visit.
- The fact column's 5 items feel slightly crammed, requiring the user to scan rather than instantly grasp.
- The products strip's repetitive meta text adds visual noise after the polished services section.
- The Arabic language switch, while well-implemented, may create a brief moment of disorientation if the user encounters mixed LTR/RTL content during the transition.

### Reassurance at High-Stakes Moments
- **Before the final CTA**: The trust strip's client quote and "Since 2008" provenance provide risk reversal and reliability assurance.
- **Before process steps**: The 3-step format sets clear expectations, reducing user anxiety about commitment level.
- **For Arabic-speaking users**: The bilingual support with immediate language toggle reassures local market relevance without requiring translation efforts.
- **For returning users**: The sticky nav with active link states and the persistent WhatsApp floating button provide familiar access points.

---

## 5. Nielsen Heuristics Scores (0–4 scale)

| # | Heuristic | Score | Reasoning |
|---|-----------|-------|-----------|
| 1 | **Visibility of System Status** | **3** | Good feedback: skip link, nav state changes on scroll, active link highlighting, lightbox close/button states, dot pagination active state. Gaps: no loading indicators for interactions (static site, minimal async), no form submission confirmation on visible flows. |
| 2 | **Match Between System and Real World** | **4** | Excellent: industry terms used correctly ("majdlis," "villa," "fit-out," "commercial spaces") appropriate for Qatari/Lebanese luxury market. Bilingual labels with both English and Arabic. Natural reading flow. "Majlis" is properly used for the Qatari cultural context. |
| 3 | **User Control and Freedom** | **3** | Good: skip link provides escape, mobile menu can be dismissed, lightbox has close button, multiple navigation paths (top nav, mobile menu, footer links), WhatsApp provides alternative contact. Gaps: no undo/redo (not applicable), lightbox Escape key dismissal not explicitly confirmed, no clear "back" navigation within hero beyond dots/arrows. |
| 4 | **Consistency and Standards** | **4** | Excellent: consistent component patterns throughout (.nav, .btn, .reveal, .section). Uniform data-en/data-ar attributes. Same 7-nav-link structure across all pages. Consistent CSS class patterns (btn--light, btn--ghost, btn--outline, reveal, img-reveal). Lang-switcher consistently toggles dir and text. Active link states match current page. |
| 5 | **Error Prevention** | **2** | Partial: lang switcher remembers user preference via localStorage (smart default). Contact form (on its page) has validation for name, email, phone, category, service, message. WhatsApp button has pre-filled message reducing errors. However, the homepage itself has no form inputs to prevent errors on, and there are no confirmation dialogues for navigating away. Missing: no "Are you sure?" confirmations, no input constraints on homepage. |
| 6 | **Recognition Rather Than Recall** | **4** | Excellent: all navigation links have visible text labels. CTA buttons have clear text. Project cards have alt text and category labels. Lang buttons show "EN" and "AR". Hero slider dots indicate active slide. No icon-only navigation without labels. All interactive elements have visible text. |
| 7 | **Flexibility and Efficiency of Use** | **1** | Poor: no keyboard shortcuts for common actions. No customizable interface. No recent items/favorites. No bulk actions. Only path through the site is fixed — same for novice and expert users. No accelerators, no power-user features. |
| 8 | **Aesthetic and Minimalist Design** | **3** | Mostly clean but minor violations: hero slider has 3 slides (could be noise), fact column has 5 items (slightly over ≤4 chunking), products strip has 3 items with repetitive "Specialist Product · Qatar" meta text adding visual noise, trust strip blockquote uses HTML curly quotes that may render inconsistently. |
| 9 | **Help Users Recognize, Diagnose, and Recover from Errors** | **3** | Clear: lightbox has close (×) button, lang switcher has visible EN/AR buttons, mobile menu has close behavior, contact form has clear error messages with suggestions. However, the homepage itself has no real error scenarios. Lightbox navigation could better indicate current position. |
| 10 | **Help and Documentation** | **1** | Poor: no help link in header/above the fold. Contact options exist only in footer. No tooltips, inline hints, or guided tours. No searchable help documentation. Footer has phone/email/WhatsApp/address but these are not "help" in the documentation sense. |

---

## 6. Every Defect as F1, F2, ...

### F1: Navigation has 7 visible top-level links (P1 — Major)
- **Heuristic**: 2 (Match Between System and Real World), 6 (Recognition Rather Than Recall)
- **Location**: `.nav__links` in the header (lines 84-91 of index.html); also `.nav__mobile` (lines 101-108)
- **What is wrong**: 7 navigation links (About, Services, Projects, Products, Journal, Contact) plus the brand logo create a dense navigation bar. On mobile, the `.nav__mobile` reveals all 6 links but has `aria-hidden="true"` (see F5), creating an accessibility mismatch. This exceeds the ≤4 visible options guideline and creates decision fatigue. Users must process 7 options to find their desired destination.
- **Concrete fix**: Consolidate redundant top-level links. Consider whether "Journal" is necessary at the top level — it could appear in the footer or a secondary menu. Group related links under clearer categories, or move less-critical links (Journal, Products) to the footer where they belong. Target: reduce to ≤5 top-level items, ideally ≤4.

### F2: Fact column has 5 items exceeding ≤4 chunking guideline (P2 — Moderate)
- **Heuristic**: 1 (Visibility of System Status), 2 (Match Between System and Real World)
- **Location**: `.intro__facts` in the introduction section (lines 167-183 of index.html)
- **What is wrong**: 5 fact items (Established 2008, Studios Doha·Beirut, Sectors Residential·Commercial·Hospitality, Scope Design to fit-out) are presented in a single row, exceeding the ≤4 items per group guideline from the cognitive load checklist. Users must process 5 pieces of information simultaneously, pushing against working memory limits.
- **Concrete fix**: Reduce to 4 key facts. Options: (a) Remove one fact (e.g., "Scope" since it's implied by the service offerings), or (b) Group two related facts into a single visual unit (e.g., combine "Studios" and "Sectors" into "Doha · Beirut · Residential · Commercial · Hospitality" as one grouped fact), or (c) Use progressive disclosure: show 4 key facts initially with a "View full stats" link that reveals the 5th fact.

### F3: Service list has 5 visible service rows (P1 — Major)
- **Heuristic**: 1 (Visibility of System Status), 6 (Recognition Rather Than Recall)
- **Location**: `.service-list` in the services section (lines 297-328 of index.html)
- **What is wrong**: 5 service rows (Interior Design, Furniture Fitting, Design Consultation, Renovations, Utility Contracting) are visible simultaneously. Per the working memory rule (≤4 items), 5 items push the boundary and users may skip or misclick. Every service is important for mupltec, but presenting all 5 at once creates an unnecessary decision load on the home page.
- **Concrete fix**: Group services or use progressive disclosure. Options: (a) Show 3 primary services initially with a "View all 5 services" link that navigates to services.html, or (b) Arrange in a 2-column layout where users process 2 at a time, (c) Use the service row index numbers (01-05) as a progressive sequence — emphasize the first 3 most critical services on the home page and list the remaining 2 on the dedicated services page.

### F4: Hero has 3 visible CTA buttons at equal weight (P2 — Moderate)
- **Heuristic**: 1 (Visibility of System Status), 3 (User Control and Freedom)
- **Location**: `.hero-slider__cta-row` in the hero section (lines 120-124 of index.html)
- **What is wrong**: 3 CTA links (Book an Appointment, Get in Touch, View Projects) are visible at once with mixed visual weight: "Book an Appointment" is `btn--light`, while "Get in Touch" and "View Projects" are `btn--ghost`. Users must decide which of the 3 to click, creating a mini-decision point at the very first engagement with the site. The mixed button styles create ambiguity about which action is recommended.
- **Concrete fix**: Establish a clear primary CTA. Make "Book an Appointment" the definitive primary action — use `btn--primary` or make it `btn--light` with the others as `btn--outline`/`btn--ghost`. Alternatively, group the two secondary actions together (e.g., as a dropdown or stacked below the primary). The current mix of `btn--light` and `btn--ghost` creates unnecessary visual comparison rather than guiding the user to the preferred action.

### F5: Mobile menu `aria-hidden="true"` blocks keyboard/screen reader access (P0 — Critical)
- **Heuristic**: 3 (User Control and Freedom), 4 (Consistency and Standards)
- **Location**: `.nav__mobile` division (lines 101-108 of index.html); Nav.js `_initMobileMenu()` (lines 38-56)
- **What is wrong**: The `.nav__mobile` has `aria-hidden="true"` but contains all navigation links visible to sighted users. This creates a broken experience where the mobile menu exists visually but is completely hidden from screen readers and keyboard-only users. Keyboard users tabbing through the page cannot navigate the mobile links, and screen reader users hear no navigation from this element. The desktop `.nav__links` are accessible, but this excludes a significant user group from the mobile experience.
- **Concrete fix**: Either (a) Remove `aria-hidden="true"` from `.nav__mobile` and fully implement mobile menu accessibility: add focus trapping, ensure all links are keyboard-focusable with visible focus indicators, implement Esc key to close, and set appropriate `aria-expanded`/`aria-controls` states on the toggle — the Nav.js already handles click events on mobileLinks but needs focus management additions; or (b) Hide the `.nav__mobile` entirely and rely on the desktop `.nav__links` for all users, making the `.nav__toggle` a show/hide controller for the desktop menu on mobile only.

### F6: Products strip has repetitive "Specialist Product · Qatar" meta text (P3 — Minor)
- **Heuristic**: 8 (Aesthetic and Minimalist Design)
- **Location**: `.products-strip__list` (lines 342-354 of index.html)
- **What is wrong**: All 3 product items show "Specialist Product · Qatar" as the meta text, adding redundant visual noise. Each item repeats the same qualifier against the product names (GRP Water Tanks, Smart Wall Covering, Modular Building Blocks). This violates the "aesthetic and minimalist design" heuristic by including irrelevant/repeated information that competes for attention. The repetition is especially notable since all three items have identical meta.
- **Concrete fix**: Vary the meta text per product or remove it entirely. Options: (a) Show only the product name without the repeated qualifier (e.g., just "GRP Water Tanks"), or (b) Vary the meta per product (e.g., "GRP Water Tanks — Available in Qatar," "Smart Wall Covering — Customizable patterns," "Modular Building Blocks — Expandable system"), or (c) Replace with icon-only indicators that take less visual space.

### F7: Hero CTA visual ambiguity — primary vs secondary unclear (P2 — Moderate)
- **Heuristic**: 1 (Visibility of System Status), 3 (User Control and Freedom)
- **Location**: `.hero-slider__cta-row` in the hero section (same as F4)
- **What is wrong**: The three CTA buttons have inconsistent visual weight. "Book an Appointment" is `btn--light`, "Get in Touch" is `btn--ghost`, and "View Projects" is `btn--ghost`. While `btn--light` suggests primacy, the two `btn--ghost` alternatives create ambiguity: a user might not understand which action is preferred or recommended. The mixed styles suggest three equally valid options rather than a primary + two secondary pattern.
- **Concrete fix**: Make the primary CTA distinctly primary. Use one of these approaches: (a) "Book an Appointment" as `btn--primary` (or `btn--light` with stronger visual weight) and the other two as `btn--outline`, (b) Group "Get in Touch" and "View Projects" as secondary actions in a small dropdown or stacked below the primary, (c) Keep all three but make the primary unmistakable through size, color, or spacing — e.g., the primary button is larger or has more padding than the secondary ones.

### F8: Trust strip blockquote curly quotes use HTML entities (P3 — Minor)
- **Heuristic**: 8 (Aesthetic and Minimalist Design), 1 (Visibility of System Status)
- **Location**: `.trust-strip blockquote` (lines 393-396 of index.html)
- **What is wrong**: The blockquote uses HTML entities `&#8220;` and `&#8221;` for opening/closing quotes. These may render differently across platforms, browsers, and fonts. On some systems, they may appear as tofu (fallback characters) or question marks, breaking the intended aesthetic. Additionally, the Arabic version uses English curly quotes (`&#8220;` / `&#8221;`) rather than Arabic quotation marks (Arabic uses « and » or " " in specific positioning), which is culturally inaccurate for the Arabic text.
- **Concrete fix**: Replace the HTML entities with appropriate Unicode characters or simplify the presentation. Options: (a) Use regular straight quote marks (`"``) for the English version, (b) Use Arabic quotation marks (« and ») for the Arabic version, or (c) Remove the quotes entirely and style the blockquote text with indentation or a background highlight instead. Using CSS `quotes` property is another alternative that handles language direction automatically.

### F9: Intro-section heading is `<p>` instead of semantic heading (P2 — Moderate)
- **Heuristic**: 2 (Match Between System and Real World), 4 (Consistency and Standards)
- **Location**: `<p class="label" id="intro-heading" data-en="The Studio" data-ar="الاستوديو">The Studio</p>` (line 162 of index.html)
- **What is wrong**: The `intro-heading` element is a `<p>` with `id="intro-heading"`, used for ARIA labelling (`aria-labelledby="intro-heading"` on the parent section). While technically valid (ARIA `id` reference works on any element), using a `<p>` for a section heading is semantically incorrect and inconsistent with the rest of the page, which uses proper `<h2>` elements for all section titles (featured-heading, works-heading, services-heading, products-heading, process-heading, cta-heading). This affects document outline, SEO, and screen reader navigation by announcing the heading level incorrectly.
- **Concrete fix**: Change the `<p class="label" id="intro-heading">` to `<h2 class="label" id="intro-heading">` (or `<h3>` if it should be a sub-heading). This preserves the ARIA `aria-labelledby` function while providing correct document semantics. The `class="label"` can remain for styling consistency, just promoted to a heading level.

---

## 7. 2-3 Strengths and Why They Work

### Strength A: Bilingual EN/AR implementation with `data-en`/`data-ar`
The entire page text is duplicated in English and Arabic with automatic swapping via the LangSwitcher component. This is executed flawlessly: the `dir` attribute toggles, button states update, and all `[data-en]`/`[data-ar]` elements are synchronized. This level of bilingual support is rare on marketing homepages and significantly expands the site's accessibility and market relevance for the Qatari/Lebanese audience without requiring separate language subdomains.

### Strength B: Process section's 3-step roadmap
The "From first brief to finished interior" process section is a standout strength. Three clear steps (Share your brief → Design direction → Concept to completion) with descriptive text and visual numbering set perfect expectations before the final CTA. This reduces user anxiety about commitment level, establishes a clear pathway, and creates a natural psychological progression that culminates in the CTA band. The step titles are concise, the accompanying text is scannable, and the numbering provides an immediate mental model of the journey ahead.

### Strength C: Trust strip with client testimonial and provenance
The blockquote from a real Villa Doha client ("Mupltc transformed our villa into a timeless residence...") combined with "Since 2008, Mupltec has delivered residential, commercial, and hospitality interiors across Doha and Beirut" provides powerful social proof and establishment credibility right before the final conversion CTA. This is emotionally strategic — it builds trust at the exact moment the user is deciding whether to engage. The testimonial is specific (villa, hospitality traditions) rather than generic, and the 2008 founding date anchors the studio's experience. The Arabic translation of the provenance statement is equally polished.

---

## 8. Persona Red Flags

### Jordan (Confused First-Timer)
**Primary action**: Understanding what Mupltec does and how to engage them.

- **Red Flag 1 — Icon/label ambiguity**: Jordan sees the nav links but may not distinguish "Projects" from "Portfolio" from "Works" — all refer to viewing past work. The 7-link navigation is overwhelming, and without clear labels differentiating them, Jordan must mentally map what each link contains.
- **Red Flag 2 — Missing help/guidance**: No visible "?" or help icon, no tooltips, no guided tour. Jordan reads instructions carefully but finds none on this page. The first action (clicking a nav link) is unambiguous only in hindsight.
- **Red Flag 3 — Fact overload**: The intro fact column has 5 items ("Established," "Studios," "Sectors," "Scope") all at once. Jordan, encountering this for the first time, must read and process 5 data points before understanding the studio's basic credentials. Per the chunking guideline, >4 items forces re-reading or guesswork.
- **Red Flag 4 — CTA uncertainty**: Three CTAs in the hero (Book, Get in Touch, View Projects) with mixed button styles (`btn--light` vs `btn--ghost`). Jordan wonders "Which one do I need?" and may click the wrong one or leave without acting.

**Jordan's primary action outcome**: Likely to scroll past the hero, read the intro statement, maybe glance at the facts, then either click "Book an Appointment" (if confident) or leave to explore competitors. The lack of first-action clarity within 5 seconds is a significant red flag.

### Riley (Deliberate Stress Tester)
**Primary action**: Pushing beyond the happy path, testing edge cases.

- **Red Flag 1 — Form-free homepage**: Riley may try to interact with elements that *should* be interactive but aren't. The hero CTA links work (they navigate), but there are no forms on the homepage to submit. Riley might inspect the DOM for hidden forms or try to submit the skip link — nothing breaks, but nothing unexpected happens either.
- **Red Flag 2 — Language switch persistence**: Riley switches to Arabic, then refreshes the page. The LangSwitcher saves the preference to localStorage, so the page should retain the Arabic state. However, if Riley opens the page in a new tab (or incognito mode without localStorage), the language resets to English — Riley may perceive this as inconsistent behavior.
- **Red Flag 3 — Mobile menu accessibility**: Riley tries to navigate the mobile menu via keyboard (Tab key). The `.nav__mobile` has `aria-hidden="true"`, so keyboard focus skips past the mobile links entirely. Riley may tab through the page and find the mobile toggle button, but the links beneath are inaccessible. This is a reproducible bug, not a design choice.
- **Red Flag 4 — Products strip edge case**: Riley examines the 3 product items closely. The repetitive "Specialist Product · Qatar" meta text is identical on all three. Riley may question whether this is a data issue or intentional, and the lack of variation may feel like lazy copy.

**Riley's primary action outcome**: Riley will systematically test the language switch, try keyboard navigation of the mobile menu, and inspect the products for data consistency. The mobile menu accessibility failure (F5) will be a confirmed red flag.

### Casey (Distracted Mobile User)
**Primary action**: Booking an appointment or making contact while one-handed on the go.

- **Red Flag 1 — Top-of-screen actions unreachable**: Casey holds the phone in one hand and uses thumb navigation. The primary CTAs (Book an Appointment, Get in Touch) are in the hero slider at the top of the screen — outside the thumb zone (bottom half). Casey must reposition the phone or stretch the thumb uncomfortably. The floating WhatsApp button (bottom-right in LTR, bottom-left in RTL) is in the thumb zone, but the hero CTAs are not.
- **Red Flag 2 — State loss on interruption**: Casey starts reading the hero, gets interrupted, switches to another app, then returns. The hero slider may have autoplay enabled (6s default in HeroSlider.js). Casey returns to find the slide has changed, and the "Book an Appointment" CTA may no longer be visible or may have shifted position. There's no persistent state (e.g., "last viewed CTA" or "saved position") to help Casey resume.
- **Red Flag 3 — Fat-thumb navigation**: The navigation links at the top of the page are small touch targets. When the mobile menu is active, the links are stacked vertically, but the tap targets may be close together. The `.nav__link` elements don't have explicit touch target sizing (44×44pt minimum per mobile best practices), and Casey's thumb may accidentally trigger adjacent links.
- **Red Flag 4 — Fact column on mobile**: The intro section's grid layout (`intro__grid`) stacks the statement and facts vertically on smaller screens, but the 5 fact items are still presented in a single row within the `.intro__facts` div. Casey must scroll or zoom to read all 5 facts, which is tedious on a phone.

**Casey's primary action outcome**: Casey will likely use the floating WhatsApp button (in the thumb zone) to make contact rather than navigating the top-placed hero CTAs. The interrupted-session state loss and top-of-screen CTA placement are the most consequential red flags for this persona's ability to complete the primary task.

---

## 9. Provocative Questions (2-4)

1. **Is the 7-link top-level navigation necessary, or does it dilute the mupltec value proposition?** The site is for a luxury studio whose primary CTA is "Book an Appointment." Would reducing the navigation to 4–5 core links (removing "Journal" and/or "Products" from the top level) increase conversion rate by reducing decision fatigue? Could "Journal" and "Products" live in the footer or secondary menu where they don't compete with the primary conversion path?

2. **Does the hero's three-CTA pattern serve the business goal or the design aesthetic?** Presenting "Book an Appointment," "Get in Touch," and "View Projects" as equally visible actions may satisfy the aesthetic of "options for every user," but it risks indecision for users who just want to make contact. Would a single primary CTA with the others revealed on hover or click improve both the user experience and the conversion metric? What does the data say — do users click all three equally, or does one dominate?

3. **Is the fact column's 5 items a feature or a bug?** Listing "Established 2008," "Studios Doha·Beirut," "Sectors Residential/Commercial/Hospitality," and "Scope Design to fit-out" is informative, but five items on a luxury homepage risks cognitive overload. Could two of these facts be consolidated into a single stronger statement (e.g., combining studios and sectors into "We design residential, commercial, and hospitality interiors in Doha and Beirut since 2008") without losing the informational density? At what point does "showcasing expertise" become "overwhelming the visitor"?

4. **Does the mobile menu's `aria-hidden="true"` reflect a deliberate design choice or an oversight?** The `.nav__mobile` division contains fully functional `<a>` elements that are visible to sighted users but ignored by screen readers. This creates a bifurcated experience: sighted mobile users can navigate via tap, but keyboard-only and screen reader users cannot. If this was intentional (e.g., the desktop nav is the "primary" accessible path), the assumption may exclude a non-trivial user group. If it was an oversight, removing `aria-hidden="true"` and adding proper focus management would resolve a P0 accessibility failure with a single code change.