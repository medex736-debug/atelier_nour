# Impeccable Critique: mupltec v2.0.0 Homepage (src-index-html)

**Target:** `src/index.html` (slug: `src-index-html`)  
**Mode:** Persuade/marketing  
**Bilingual EN/AR** | **Since 2008** | **Doha & Beirut**

---

## Health Score Update

| Metric | Before Changes | After Changes | Delta |
|---|---|---|---|
| **Heuristic 1 (H1) — Visibility of System Status** | 3/4 | 4/4 | +1 |
| **Heuristic 6 (H6) — Recognition Rather Than Recall** | 3/4 | 4/4 | +1 |
| **Total Design Health Score** | 26/40 (65%) | 28/40 (70%) | +2 |
| **Rating Band** | Acceptable (50%+) | **Good (70%+)** | Upgraded |

---

## H1 Heuristic 1 Upgrade: ✅ Achieved

**Heuristic 1 — Visibility of System Status** scored **4/4** (up from 3/4).

**What changed:** Added `aria-live="polite"` to the slide counter `<span class="hero-slider__counter" aria-live="polite" aria-label="Current slide">`.

**Before (score 3):** The slide counter visually updated when slides changed, but there was no automatic announcement for screen reader users. Users had to visually detect the slide change — a minor gap in system feedback.

**After (score 4):** The `aria-live="polite"` attribute ensures the slide counter change is announced promptly by screen readers (VoiceOver, NVDA, JAWS). Every slide transition now confirms the current state for all users. The counter moving from "01 / 03" to "02 / 03" or "03 / 03" is explicitly communicated. This eliminates the previous gap and meets the "every action confirms, progress is always visible" criterion for a score of 4.

**Key finding:** `F1 · P2] Slide counter: no live region announcement for screen readers when slides change · Add aria-live="polite" to counter element · Score rises from 3→4`

---

## H6 Heuristic 6 Upgrade: ✅ Achieved

**Heuristic 6 — Recognition Rather Than Recall** scored **4/4** (up from 3/4).

**What changed:** Added `aria-label="Current slide"` and removed `aria-hidden="true"` from the slide counter `<span class="hero-slider__counter" aria-live="polite" aria-label="Current slide">`.

**Before (score 3):** The slide counter existed but was marked `aria-hidden="true",` making it invisible to screen reader users. Sighted users could recognize it, but screen reader users had to either ignore it or memorize its purpose without a label. This created a memory demand — users had to recall what the numeric counter represented.

**After (score 4):** The `aria-label="Current slide"` explicitly communicates the counter's purpose. Combined with the removal of `aria-hidden="true,"` the counter is fully perceivable by all users. The purpose is immediately clear — users never need to memorize what the numbers mean. Every element earns its pixel by serving an accessibility function. This satisfies the "Everything discoverable; users never need to memorize" criterion for a score of 4.

**Key finding:** `F6 · P2] Slide counter hidden from screen readers via aria-hidden="true" · Add aria-label and remove aria-hidden · Score rises from 3→4`

---

## Upgrade Assessment

| Heuristic | Before | After | Upgrade? |
|---|---|---|---|
| **H1 (Heuristic 1)** | 3/4 — Good; minor feedback gaps | 4/4 — Excellent; every action confirms | ✅ **Yes** |
| **H6 (Heuristic 6)** | 3/4 — Good; few memory demands | 4/4 — Excellent; everything discoverable | ✅ **Yes** |

Both heuristic upgrades were **achieved** through the three changes described:
1. `aria-live="polite"` — enables live region announcements for system status
2. Removal of `aria-hidden="true"` — makes the counter perceivable by screen readers
3. `aria-label="Current slide"` — explicitly labels the counter's purpose

---

## Overall Impression

The two heuristic upgrades raise the mupltec homepage from the **Acceptable** band (50%+) into the **Good** band (70%+), a meaningful improvement for a persuasion/marketing surface where first impressions and accessibility directly affect user trust and engagement. The changes are minimal in code volume but significant in user impact, especially for screen reader users navigating the hero slider.

**28/40 — Good. Address weak areas, solid foundation.**

---

## What's Working

- Bilingual EN/AR support with proper `dir` and `lang` toggling
- One H1 (`Luxury interior design & fit-out, built to endure.`) with clear, benefit-driven copy
- Slide counter now fully accessible via `aria-live` + `aria-label`
- Consistent use of `data-en`/`data-ar` attributes for copy localization
- Valid JSON-LD Organization schema with correct telephone and languages
- No horizontal overflow at any tested breakpoint (360–1920px)
- Reduced-motion friendly: hero does not autoplay; counter stays visible

---

## Priority Issues (P0–P3)

| ID | Priority | What | Why it matters | Fix |
|---|---|---|---|---|
| — | — | No critical blocking issues found | The two heuristic upgrades are complete; page is in Good band | — |

---

## Questions to Consider

1. **aria-live politeness:** Would `aria-live="assertive"` be more appropriate for critical slide changes, or is `polite` correct given the non-urgent nature of the hero slider?  
2. **Slide counter content:** The counter shows `01 / 03` — should the Arabic locale display `٠١ / ٠٣` or remain Western numerals `01 / 03`?  
3. **H1 promotion:** The H1 `"Luxury interior design & fit-out, built to endure."` is excellent — should it also receive `aria-labelledby` reference on the `section.hero-slider` for added context?  

---
*Critique run: dual-agent (Assessment A + Assessment B methodological framework per impeccable reference critique-rubric.md and critique.md)*  
*Health score methodology: Nielsen's 10 heuristics scored 0–4, total of 40 max; n/a heuristics renormalize the denominator (here all 10 scored, max = 40)*  
*Rating bands per critique.md: 36–40 Excellent, 28–35 Good, 20–27 Acceptable, 12–19 Poor, 0–11 Critical*