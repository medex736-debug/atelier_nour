# Mupltec — Content & Conversion Copy (EN / AR)

Agent 3 of 5. Read-only on `src/`. Every string below is paste-ready for `data-en` / `data-ar`.
`[CONFIRM]` = unverified claim kept in draft only; owner must confirm or it falls back to the safe line given in §5.
Arabic is my best MSA, but it is **not** native-reviewed and must be checked by the owner before launch (§5 P0-5).

**One brand rule, used throughout:** Arabic copy calls the studio "الاستوديو" or "نحن"; the Latin name appears as `موبليتك` only in page titles and the footer. This removes the "مؤسسة مو / شركة مؤسسة مو / Mo" mess without inventing a legal Arabic name.

---

## 1. Voice & message rules

- **English:** plain, specific, calm. Name the room, the city, the material, the service. 8–16 words per sentence. No adjectives doing the work of facts.
- **Arabic:** Modern Standard Arabic, short sentences, no literal calques. Use "،" "؛" "؟" and keep the em dash out of RTL lines where it reads as a hyphen.
- **Banned phrases:** luxury interiors of distinction, built to endure, timeless, enduring quality, "your vision, our expertise", "we bring your vision to life", "every detail", "bespoke" as a filler, "elevate", "curated selection", "transform your space".
- **No uppercase eyebrow labels, no highlighted words in headlines, no repeated message.** A section says one thing once.
- **Facts only.** No number, award, client, testimonial, price, duration, area, year or certification that is not already in the repo and confirmed. A render is not a photograph; say "visualisation" until real photography exists.
- **One action per screen.** WhatsApp is the primary action everywhere (existing `wa.me` links, unchanged). Secondary links are quiet text.

---

## 2. Homepage copy (planned order)

### 2.1 Hero — `<h1>` + `<p>` + pill CTA + quiet link

| Slot | EN | AR |
|---|---|---|
| `h1` | `Interiors for villas, majlis and hotels in Doha` | `تصميم داخلي للفيلات والمجالس والفنادق في الدوحة` |
| sub (`p`) | `Design and fit-out by one studio, from first concept to handover — in Doha and Beirut.` | `تصميم وتنفيذ من استوديو واحد، من الفكرة الأولى إلى التسليم — في الدوحة وبيروت.` |
| primary pill | `Chat on WhatsApp` | `تحدّث معنا على واتساب` |
| quiet link | `View projects` | `عرض المشاريع` |

Notes
- 8 words, hits what / for whom / where. Alternative if the owner wants the studio first: `An interior design and fit-out studio in Doha and Beirut` (loses the audience, keeps the calm noun-phrase shape of the reference).
- Pill keeps the existing default `wa.me` URL (`index.html:413` / `475`) verbatim. Quiet link → `portfolio.html`.
- Drop the other two hero CTAs (booking / contact) — they stay in nav, CTA band and footer.
- If the slider is kept: slide 1 only carries the `h1`; slides 2–3 reuse the card copy in §2.3 verbatim (no second set of claims), and the pause/dot controls keep their `aria-label`s.

### 2.2 Projects — intro line

| Slot | EN | AR |
|---|---|---|
| `h2` | `Selected work` | `أعمال مختارة` |
| intro `p` | `Living rooms, a majlis, an entrance hall, a hotel room, a spa suite and a commercial reception — in Doha and Beirut.` | `غرف معيشة ومجلس ومدخل فيلا وغرفة فندقية وجناح سبا واستقبال تجاري — في الدوحة وبيروت.` |

### 2.3 Project cards (names taken from what the images actually show)

Card text = name / `sector · city`. Scope is only shown where the repo states it (§2.4). Filenames from audit §8 so copy matches the asset.

| # | Image | EN name | AR name | meta EN | meta AR | Note |
|---|---|---|---|---|---|---|
| 1 | `project-villa-living.jpg` | `Villa living room` | `غرفة معيشة في فيلا` | `Residential · Doha` | `سكني · الدوحة` | image is a visualisation |
| 2 | `project-majlis-doha.jpg` | `Majlis` | `مجلس` | `Residential · Qatar` | `سكني · قطر` | |
| 3 | `project-villa-doha.jpg` | `Villa living room, formal` | `غرفة معيشة رسمية` | `Residential · Doha` | `سكني · الدوحة` | same image as the case study — see §2.4 |
| 4 | `project-villa-hallway.jpg` | `Villa entrance hall` | `مدخل فيلا` | `Residential · Doha` | `سكني · الدوحة` | double-height stair, stone feature wall |
| 5 | `project-villa-grand.jpg` | `Villa sitting room` | `صالة جلوس في فيلا` | `Residential · Doha` | `سكني · الدوحة` | replaces "Villa Grand" (a name with no source) |
| 6 | `project-hotel-deluxe.jpg` | `Hotel room` | `غرفة فندقية` | `Hospitality · Doha` | `ضيافة · الدوحة` | replaces "Hotel Deluxe Room" / `دeluxe` |
| 7 | `project-spa.jpg` | `Spa suite` | `جناح سبا` | `Hospitality · Beirut` | `ضيافة · بيروت` | Beirut is stated in the current card — `[CONFIRM]` |
| 8 | `project-beauty-lounge.jpg` | `Beauty salon reception` | `استقبال صالون تجميل` | `Commercial · Doha` | `تجاري · الدوحة` | the image shows a sign reading "BEAUTY FACTORY" — naming the client needs written permission `[CONFIRM]` |

**Remove from projects (two images are not interiors):**
- `project-service-interior.jpg` — a surveyor with a total station on a power line. Belongs to utility contracting at most; needs the owner's confirmation that it is their work. Do not caption it as an interior.
- `project-interior-living.jpg` — furniture sketches and a model chair on a desk. A studio/process image, not a project. Usable in "How a project runs", never in the project grid.

Delete the fabricated captions (`Detail — brass sconce`, `Detail — linen upholstery`, `Detail — courtyard view`, `Detail — entry console`) and the "Detail Shots" gallery on `case-study.html:180-190`: four of the six images are other projects.

### 2.4 Featured project (case study teaser)

| Slot | EN | AR |
|---|---|---|
| `h2` | `Villa Doha` | `فيلا الدوحة` |
| body | `A family villa designed around a majlis for receiving guests, with natural stone, walnut joinery and a plan that opens to the courtyard.` | `فيلا عائلية صُممت حول مجلس لاستقبال الضيوف، بحجر طبيعي ونجارة جوز وتخطيط ينفتح على الفناء.` |
| label | `Location` | `الموقع` |
| value | `Doha` `[CONFIRM: "West Bay" has no source]` | `الدوحة` |
| label | `Category` | `الفئة` |
| value | `Residential villa` | `فيلا سكنية` |
| label | `Scope` | `النطاق` |
| value | `Full design and fit-out` | `تصميم وتنفيذ كامل` |
| link | `Read the case study` | `اقرأ دراسة الحالة` |

- **Drop the `Timeline: 10 months` row** (`index.html:216-218`, `case-study.html:107-110`) until confirmed.
- Materials list (`travertine`, `walnut`, `linen & bouclé`, `brass`, `handwoven rugs`) is unverified — keep only with `[CONFIRM]`, otherwise cut the list.
- **The Before/After slider must not ship as-is:** `project-villa-hallway.jpg` is a finished visualisation of an entrance hall, not a "before". Either the owner supplies a real before photo or the slider is removed (`[CONFIRM]`, §5 P0-2).

### 2.5 Services — `<h2>` + intro + 5 rows

| Slot | EN | AR |
|---|---|---|
| `h2` | `What we do` | `ما نقوم به` |
| intro | `Five services, from a single consultation to a full design and fit-out.` | `خمس خدمات، من استشارة واحدة إلى تصميم وتنفيذ كامل.` |

| # | Name EN | Name AR | One sentence EN | One sentence AR |
|---|---|---|---|---|
| 01 | `Interior Design` | `التصميم الداخلي` | `Concept, space planning and finish specification for villas, apartments, majlis, hotels and restaurants.` | `المفهوم وتخطيط المساحات ومواصفات التشطيبات للفيلات والشقق والمجالس والفنادق والمطاعم.` |
| 02 | `Furniture Fitting` | `تنسيق الأثاث` | `Sourcing, fitting and installation of furniture, joinery, upholstery and soft furnishings.` | `توفير وتركيب الأثاث والنجارة والتنجيد والمفروشات.` |
| 03 | `Design Consultation` | `استشارات التصميم` | `A focused session on your space, with a mood board and a written brief you can build from.` | `جلسة مركّزة عن مساحتك، مع لوحة إلهام وموجز تصميم مكتوب يمكنك البناء عليه.` |
| 04 | `Renovations` | `التجديدات` | `Renovation and remodelling of existing interiors, including finishing and contractor coordination.` | `تجديد وإعادة تصميم المساحات القائمة، بما في ذلك التشطيب وتنسيق المقاولين.` |
| 05 | `Utility Contracting` | `مقاولات المرافق` | `Utility and infrastructure works across Doha and Qatar.` | `أعمال المرافق والبنية التحتية في الدوحة وجميع أنحاء قطر.` |

- Service **names are frozen** where they match the form `<option>` text (§6). Descriptions are free.
- The home products strip is not in the agreed order. Recommend removing it from the homepage (Products stays in nav and footer); if the owner wants it, one line only: `We also supply GRP water tanks, smart wall covering and modular building blocks.` / `نوفّر أيضاً خزانات مياه GRP وتكسية جدارية ذكية ووحدات بناء مودولية.`

### 2.6 How a project runs (4 steps, no invented durations)

| Slot | EN | AR |
|---|---|---|
| `h2` | `How a project runs` | `كيف يسير المشروع` |
| intro | `Four steps, whether it is one room or a whole villa.` | `أربع خطوات، سواء كان المشروع غرفة واحدة أو فيلا كاملة.` |

| # | Title EN | Text EN | Title AR | Text AR |
|---|---|---|---|---|
| 01 | `You tell us about the space` | `Send the location, the rooms involved and what you want to change, on WhatsApp or through the appointment form.` | `تخبرنا عن المساحة` | `أرسل الموقع والغرف المعنية وما ترغب في تغييره، عبر واتساب أو نموذج الموعد.` |
| 02 | `We visit and agree the scope` | `We look at the space, then confirm the service, the scope and the next step.` | `نعاين ونحدد النطاق` | `نعاين المساحة، ثم نحدد الخدمة والنطاق والخطوة التالية.` |
| 03 | `Design and materials` | `Concept, space planning, materials and finishes, reviewed with you as they develop.` | `التصميم والمواد` | `المفهوم وتخطيط المساحات والمواد والتشطيبات، نراجعها معك أثناء تطورها.` |
| 04 | `Fit-out and handover` | `One studio carries the design through to fit-out and handover.` | `التنفيذ والتسليم` | `استوديو واحد يوصل التصميم إلى التنفيذ والتسليم.` |

### 2.7 Trust — facts block, no quote

| Slot | EN | AR |
|---|---|---|
| `h2` | `The studio` | `الاستوديو` |
| body | `Mupltec is an interior design and fit-out studio. We work on villas, apartments, majlis, hotels, spas and commercial spaces, and we take a project from design through to fit-out.` `[CONFIRM: 2008, Doha · Beirut]` | `موبليتك استوديو للتصميم الداخلي والتنفيذ. نعمل على الفيلات والشقق والمجالس والفنادق والسبا والمساحات التجارية، ونرافق المشروع من التصميم إلى التنفيذ.` |
| fact labels | `Established` / `Based in` / `Sectors` / `Scope` | `التأسيس` / `المقر` / `القطاعات` / `النطاق` |
| fact values | `2008` `[CONFIRM]` / `Doha · Beirut` `[CONFIRM]` / `Residential · Commercial · Hospitality` / `Design to fit-out` | `2008` / `الدوحة · بيروت` / `سكني · تجاري · ضيافة` / `من التصميم إلى التنفيذ` |

**Testimonial policy (no invented text).** Delete the blockquote at `index.html:393-396` and the "Our longevity is your guarantee" line at `:398`. Do not replace them with another anonymous quote. Ship without a testimonial until the owner supplies a real quote with a name, a project reference and written permission. If a slot must exist before launch, use a fact line, not a quote:
`We have worked on residential and hospitality interiors in Doha and Beirut since 2008.` / `نعمل على مساحات سكنية وضيافة في الدوحة وبيروت منذ 2008.` — only after the 2008 date is confirmed.

### 2.8 Common questions

| # | Question EN | Answer EN | Question AR | Answer AR |
|---|---|---|---|---|
| 1 | `Where do you work?` | `Doha, Qatar and Beirut, Lebanon. Projects outside the two cities are possible — tell us the location in your message.` `[CONFIRM]` | `أين تعملون؟` | `في الدوحة، قطر وبيروت، لبنان. ويمكن تنفيذ مشاريع خارج المدينتين — أخبرنا بالموقع في رسالتك.` |
| 2 | `What do you design and build?` | `Villas, apartments, majlis, hotel rooms, spas, show suites, restaurants and commercial interiors — design, fit-out, renovations and furniture.` | `ماذا تصممون وتنفذون؟` | `فيلات وشقق ومجالس وغرف فندقية وأجنحة سبا وأجنحة عرض ومطاعم ومساحات تجارية — تصميماً وتنفيذاً وتجديداً وأثاثاً.` |
| 3 | `Do you work with existing buildings?` | `Yes. Renovation and remodelling of existing interiors is one of our five services, including finishing and contractor coordination. For furniture, our work is sourcing, fitting and installation.` | `هل تعملون على مبانٍ قائمة؟` | `نعم. تجديد المساحات القائمة وإعادة تصميمها إحدى خدماتنا الخمس، بما يشمل التشطيب وتنسيق المقاولين. أما الأثاث، فعملنا يتمثل في التوفير والتركيب.` |
| 4 | `How does a project start?` | `Send the location, the rooms and what you want to change — on WhatsApp or through the contact form. We review it and come back with the service, the scope and the next step.` | `كيف يبدأ المشروع؟` | `أرسل الموقع والغرف وما ترغب في تغييره — عبر واتساب أو نموذج التواصل. نراجع الطلب ونعود إليك بالخدمة والنطاق والخطوة التالية.` |
| 5 | `How do I book an appointment?` | `Use the appointment page: choose a service, a date and a time. The request opens in WhatsApp ready to send, and we confirm there.` | `كيف أحجز موعداً؟` | `استخدم صفحة الموعد: اختر الخدمة والتاريخ والوقت. يُفتح الطلب في واتساب جاهزاً للإرسال، ونؤكده هناك.` |
| 6 | `How do I reach you?` | `WhatsApp +974 6643 3809, or hello@mupltec.com. Both reach the studio directly.` `[CONFIRM email]` | `كيف أتواصل معكم؟` | `واتساب ‎+974 6643 3809، أو hello@mupltec.com. كلاهما يصل إلى الاستوديو مباشرة.` |

No prices, no lead times, no guarantees — the repo has none.

### 2.9 Contact CTA band

| Slot | EN | AR |
|---|---|---|
| `h2` | `Tell us about your space` | `أخبرنا عن مساحتك` |
| body | `Send the location, the rooms and what you want to change. We reply on WhatsApp.` | `أرسل الموقع والغرف وما ترغب في تغييره. نرد عليك عبر واتساب.` |
| primary | `Chat on WhatsApp` | `تحدّث معنا على واتساب` |
| secondary | `Contact us` | `تواصل معنا` |

### 2.10 Contact details block (aside)

| Label EN | Label AR | Value |
|---|---|---|
| `Studio` | `الاستوديو` | `Doha, Qatar · Beirut, Lebanon` / `الدوحة، قطر · بيروت، لبنان` `[CONFIRM: no street address or hours in repo]` |
| `WhatsApp` | `واتساب` | `+974 6643 3809` — unchanged link |
| `Email` | `البريد الإلكتروني` | `hello@mupltec.com` `[CONFIRM]` |
| `Appointments` | `المواعيد` | `Book an appointment` / `احجز موعداً` |
| `Social` | `وسائل التواصل` | `Instagram` / `Facebook` `[CONFIRM URLs]` |
| `Languages` | `اللغات` | `English · Arabic` / `الإنجليزية · العربية` |

---

## 3. Shared chrome copy

| Slot | EN | AR | Note |
|---|---|---|---|
| Nav: About | `About` | `عن الاستوديو` | link unchanged |
| Nav: Services | `Services` | `الخدمات` | |
| Nav: Projects | `Projects` | `المشاريع` | |
| Nav: Products | `Products` | `المنتجات` | |
| Nav: Contact | `Contact` | `تواصل` | |
| Nav aria-label | `Main navigation` | — | static EN attribute, no swap |
| Mobile menu | same labels as nav | same | keep `.nav__mobile`, `data-blog-link` untouched |
| Language toggle | `EN` / `AR` | same | keep `data-lang`, `.lang-btn` |
| Skip link | `Skip to content` | `تخطَّ إلى المحتوى` | `index.html:44` has no `data-ar` — add it |
| Footer tagline | `Interior design and fit-out in Doha and Beirut.` | `تصميم داخلي وتنفيذ في الدوحة وبيروت.` | replaces the "luxury interiors of distinction" line in all 10 files |
| Footer headings | `Index` / `Services` / `Contact` | `الفهرس` / `الخدمات` / `تواصل` | optional: `Index` → `Pages` / `الصفحات` |
| Footer contact | `Doha, Qatar` / `Lebanon` | `الدوحة، قطر` / `لبنان` | add street address + hours when supplied |
| Footer CTA | `Write to us` | `راسلنا` | → `contact.html` |
| Footer copyright | `© 2026 Mupltec. All rights reserved.` | — | static; update the year at build |
| Floating WhatsApp | — | — | **frozen in `WhatsAppButton.js`** — do not touch `aria-label` or tooltip |
| Lightbox | `Close` / `Previous` / `Next` | `إغلاق` / `السابق` / `التالي` | keep |

Footer email: `index.html:476` links it, every other page renders a `<span>`. Make it a `mailto:` everywhere (or nowhere) — one decision, applied 10×.

---

## 4. Inner pages

### 4.1 Page headers

| Page | `h1` EN | `h1` AR | Subtitle EN | Subtitle AR |
|---|---|---|---|---|
| About | `The studio` | `الاستوديو` | `An interior design and fit-out studio working in Doha and Beirut.` `[CONFIRM 2008]` | `استوديو للتصميم الداخلي والتنفيذ يعمل في الدوحة وبيروت.` |
| Services | `What we do` | `ما نقوم به` | `Five services across residential, commercial and hospitality interiors in Doha and Beirut.` | `خمس خدمات في المساحات السكنية والتجارية والضيافة في الدوحة وبيروت.` |
| Projects | `Projects` | `المشاريع` | `Living rooms, a majlis, an entrance hall, hotel and spa interiors, and a commercial reception.` | `غرف معيشة ومجلس ومدخل فيلا ومساحات فندقية وسبا واستقبال تجاري.` |
| Products | `Products` | `المنتجات` | `Products we supply alongside our interiors: GRP water tanks, smart wall covering and modular building blocks.` `[CONFIRM specs]` | `منتجات نوفّرها مع مشاريعنا: خزانات مياه GRP وتكسية جدارية ذكية ووحدات بناء مودولية.` |
| Case study | `Villa Doha` | `فيلا الدوحة` | — (meta band carries the facts) | — |
| Contact | `Contact` | `تواصل` | `Send your project details on WhatsApp, or book an appointment with the studio.` | `أرسل تفاصيل مشروعك عبر واتساب، أو احجز موعداً مع الاستوديو.` |
| Booking | `Book an appointment` | `احجز موعداً` | `Choose a service, a date and a time. Your request opens in WhatsApp ready to send.` | `اختر الخدمة والتاريخ والوقت. يُفتح طلبك في واتساب جاهزاً للإرسال.` |

### 4.2 High-value body fixes

- **`services.html:155` — remove `Email follow-up (30 days)`.** No email path exists; it contradicts a WhatsApp-only delivery. Leave the card with its other four features. If the owner insists on a follow-up promise, use `Follow-up after the session` / `متابعة بعد الجلسة` `[CONFIRM]`.
- **`services.html:166` — `Weekly site visits and reporting`** is an unverified operational promise `[CONFIRM]`; safe fallback: `Site supervision during fit-out` / `الإشراف على الموقع أثناء التنفيذ`.
- **`services.html:130` — `3D visualizations and renders`** is credible (the repo images are renders) and can stay.
- **Contact page clarity.** Keep the existing note under the buttons (`contact.html:190`) and make it the first thing above the form: `This form sends your details to us on WhatsApp. Nothing is emailed.` / `يرسل هذا النموذج تفاصيلك إلينا عبر واتساب. لا يُرسل أي بريد إلكتروني.` Do **not** rename the labels or buttons (§6) — see the open question in §5 P1-4.
- **`contact.html:108`** — `Tell us about your project` → `Tell us about the space` / `أخبرنا عن المساحة` (matches the CTA band, stops the duplicate "project").
- **`about.html` team block** — keep only with verified names, roles and photos `[CONFIRM]`; otherwise replace the section with the §2.7 facts block. Two of three people have no photo.
- **`products.html` images** — cards 1 and 3 currently show a chair-sketch photo and a surveyor photo. Remove the images (text-only cards) until real product photography exists; a wrong photo is worse than none.

### 4.3 Arabic fixes (old → new)

| File:line | Old | New |
|---|---|---|
| `index.html:118` | `تصميم داخلي وتشطيبات فاخرة، مصممة لتدوم.` | `تصميم داخلي للفيلات والمجالس والفنادق في الدوحة` |
| `index.html:130` | `فيلا الدوحة — ديكورات سكنية خالدة` | `فيلا الدوحة — غرفة معيشة` |
| `index.html:141` | `نسب تقليدية مع تطور معاصر.` | `نسب تقليدية بلمسة معاصرة.` |
| `index.html:163` | `تأسست مؤسسة مو عام 2008، وهي استوديو…` | `تأسس الاستوديو عام 2008، ويعمل في الدوحة وبيروت…` |
| `index.html:348` | `الجدار الذكي المغطى` | `تكسية جدارية ذكية` |
| `index.html:352` | `كتل البناء المودولية` | `وحدات بناء مودولية` |
| `index.html:393-394` | `موّلت مؤسسة مو فيلتنا لتصبح Résidence خالدة…` | delete the whole blockquote |
| `index.html:398` | `منذ عام 2008، قدمت مؤسسة مو… خبرتنا هي ضمانك…` | replace with §2.7 body |
| `about.html:101` | `عن شركة مؤسسة مو` | `الاستوديو` |
| `about.html:102` | `تأسست شركة مؤسسة مو عام 2008… فاخرة ذات تميز.` | `استوديو للتصميم الداخلي والتنفيذ يعمل في الدوحة وبيروت.` |
| `about.html:112` | `تأسست شركة مؤسسة مو عام 2008… النسبية المدروسة…` | `تأسس الاستوديو عام 2008… النسب المدروسة…` |
| `about.html:131` | `الأشخاص وراء شركة مؤسسة مو` | `الفريق` |
| `about.html:139` | `أسس شركة مؤسسة مو عام 2008…` | `أسّس الاستوديو عام 2008…` |
| `about.html:147` | `مع النسبية القطرية التقليدية` | `بالنسب القطرية التقليدية` |
| `services.html:112` | `تصمم شركة مؤسسة مو وتنفذ…` | `نصمّم وننفّذ…` |
| `services.html:123` | `الخدمة 01` | `خدمة 01` |
| `services.html:155` | `متابعة عبر البريد الإلكتروني (30 يومًا)` | remove |
| `portfolio.html:111` | `رواق الفilla` | `مدخل فيلا` |
| `portfolio.html:120` | `غرفة معيشة الفVilla` | `غرفة معيشة في فيلا` |
| `portfolio.html:138` | `الفilla الكبرى` | `صالة جلوس في فيلا` |
| `portfolio.html:147` | `رواق الفilla 2` | (card removed — duplicate identity) |
| `portfolio.html:156` | `المعيشة الداخلية` | (card removed — not a project image) |
| `portfolio.html:176` | `الخدمة الداخلية` | (card removed — not an interior) |
| `portfolio.html:187` | `غرفة فندق دeluxe` | `غرفة فندقية` |
| `products.html:87` | `كتل البناء المودولية` | `وحدات بناء مودولية` |
| `products.html:112` | `الجدار الذكي المغطى` | `تكسية جدارية ذكية` |
| `products.html:122` | `كتل البناء المودלית` | `وحدات بناء مودولية` |
| `contact.html:98` | `تتمركز مؤسسة مو في الدوحة، قطر وبيروت، لبنان.` | `الاستوديو في الدوحة، قطر وبيروت، لبنان.` |
| `case-study.html:144` | `لوحة ملموسة تتقدم في العمر بشكل جيد` | `لوحة ملمسية تزداد جمالاً مع الوقت` |
| `case-study.html:154` | `لحظات النحاس والبرونز` | `لمسات نحاسية وبرونزية` |
| `case-study.html:158` | `فيلا مضاءة جيدًا توازن…` | `فيلا غنية بالضوء توازن…` |
| all 10 pages (footer tagline) | `تأسست مؤسسة مو عام 2008… فاخرة ذات تميز.` | `تصميم داخلي وتنفيذ في الدوحة وبيروت.` |

Also standardise: `ديكورات داخلية` → `مساحات داخلية` or `تصميم داخلي` (currently used as the translation of "interiors" in a dozen places).

---

## 5. Missing information — ask the owner

Answers change copy, so ask before build where possible. "Fallback" is what ships if no answer arrives.

**P0 — blocks launch**
1. **Are the project images renders or photographs of built work?** They read as CGI. If renders: the copy must not imply completed builds, and a line is needed — `Visualisations from our design work.` / `تصورات من أعمالنا التصميمية.` Fallback: label them and remove "delivered/completed" wording. Risk: presenting renders as built projects is a credibility problem with exactly the clients being targeted.
2. **Villa Doha facts** — is it real, in West Bay, 10 months, with those five materials? If not: drop the Timeline row, the location becomes `Doha`, and the materials list goes. Fallback: §2.4 as marked.
3. **Before/After slider** — the "before" image is a finished render of an entrance hall. Supply a real before photo, or the slider is removed.
4. **Arabic brand name** — is `موبليتك` right, or is there an official Arabic name? Fallback: Arabic copy avoids the name and says `الاستوديو`; footer and titles use `موبليتك`.
5. **Native Arabic review** — the strings in §4.3 are mine, not a native editor's. Needs a native pass before launch.
6. **Email + social** — is `hello@mupltec.com` live, and are the Facebook/Instagram URLs the studio's own? Fallback: keep the email as text without `mailto:` if unverified, drop social icons from the footer.

**P1 — conversion blockers**
7. **Project list** — for each of the 8 cards: real project name, room type, city, scope (design only / design + fit-out), year. Needed for the "room type, location, scope when data exists" rule. Fallback: room type + city only.
8. **"Beauty Factory"** — is the salon a client, and do they permit being named? Fallback: `Beauty salon reception`, no name.
9. **Team** — real names, roles, photos, and permission. Fallback: remove the team section (two of three have no photo).
10. **Contact form button label** — `Send Message` opens WhatsApp, not an email. May I rename it `Send via WhatsApp`? It is frozen because the text is a tracked `cta_text`. Fallback: keep the label, rely on the note above the form.
11. **Established 2008 / Doha & Beirut / sectors / scope** — confirm all four fact rows. Fallback: remove the rows and keep the prose without dates or cities beyond the contact block.
12. **Products** — real photos, specs, sizes, supplier, certifications, MOQ. Fallback: text-only cards with the product name and an Enquire link.
13. **FAQ** — approve the six answers, especially `Where do you work?` (does the studio travel outside Doha/Beirut?).
14. **Opening hours + street address** — needed for the contact aside, the footer and LocalBusiness schema. Fallback: city only, no hours.

**P2 — polish**
15. **Products on the homepage** — keep the strip or drop it? Recommendation: drop.
16. **Testimonial** — a real quote with name, project and permission, or no testimonial section at all.
17. **Legal + analytics** — privacy policy link (needed because the forms collect name/email/phone), consent, GA4/Meta IDs. Fallback: no policy link until written.
18. **Nav depth** — 5 items + language toggle, or trim to Work / Studio / Contact like the reference? Recommendation: trim to Projects / Services / Studio / Contact.

---

## 6. Frozen strings — the Builder must not touch these

Every value below is embedded in a WhatsApp message, in validation, or in tracking. Both the `data-en` and the `data-ar` text are frozen: `ContactForm` sends the *currently displayed* label and option text, so the Arabic string is sent when the page is in Arabic.

**`.form-label` text in `#contact-form`** (`contact.html:114,119,127,132,140,150,164,176`)
`Full Name *` · `Email *` · `Phone` · `Project Location` · `Project Category *` · `Service of Interest *` · `Estimated Budget` · `Project Description *`
and their Arabic: `الاسم الكامل *` · `البريد الإلكتروني *` · `الهاتف` · `موقع المشروع` · `فئة المشروع *` · `الخدمة المطلوبة *` · `الميزانية التقديرية` · `وصف المشروع *`

**`.form-label` text in `#booking-form`** (`booking.html:109,114,121,135,140,147`)
`Full Name *` · `Phone *` · `Service *` · `Preferred Date *` · `Preferred Time *` · `Notes`
Arabic: `الاسم الكامل *` · `الهاتف *` · `الخدمة *` · `التاريخ المفضل *` · `الوقت المفضل *` · `ملاحظات`

**`#contact-category`** options + values: `Select a category` / `Residential` / `Commercial` / `Hospitality` — `""`, `residential`, `commercial`, `hospitality`
**`#contact-service`** options + values: `Select a service` / `Interior Design` / `Furniture Fitting` / `Interior Design Consultation` / `Renovations` / `Utility Contracting` — `""`, `interior-design`, `furniture-fitting`, `consultation`, `renovations`, `utility-contracting`
**`#contact-budget`** options + values: `Prefer to discuss` / `Up to QAR 100,000` / `QAR 100,000 – 250,000` / `QAR 250,000 – 500,000` / `Above QAR 500,000` — `""`, `under-100k`, `100k-250k`, `250k-500k`, `above-500k`
**`#booking-service`** options + values: identical to `#contact-service`

**Submit buttons:** `#contact-submit` = `Send Message` / `إرسال الرسالة`; `#contact-whatsapp` = `Send on WhatsApp` / `أرسل عبر واتساب`; `#booking-submit` = `Submit Request` / `إرسال الطلب`

**Also frozen:** every `wa.me` href and its prefilled text (19 links); `WhatsAppButton.js` tooltip + `aria-label`; the `Website` honeypot label and `[data-honeypot]`; all `#contact-*` / `#booking-*` ids, `name` attributes, `.form-group` / `.form-label` / `.form-status*` wrappers; `data-track` / `data-track-location` attributes; validation and error strings in `ContactForm.js` / `BookingForm.js`.

**Safe to rewrite (not sent anywhere):** placeholders on `#contact-name`, `#contact-phone`, `#contact-location`, `#contact-message`, `#booking-name`, `#booking-phone`, `#booking-notes`; the `contact-form__note` helpers; page headings, section copy, nav, footer, CTA band labels, aside contact rows.

---

## 7. Meta (EN / AR)

Arabic `meta` only takes effect after the `LangSwitcher` meta bug is fixed (audit §4 #11 — it sets `textContent`, not `content`). Until then the AR values are documentation.

| Page | Title EN | Desc EN | Title AR | Desc AR |
|---|---|---|---|---|
| Home | `Interior Design & Fit-Out in Doha — Mupltec` | `Interior design and fit-out studio in Doha and Beirut. Villas, majlis, hotels and commercial interiors, from concept to handover.` | `تصميم داخلي وتنفيذ في الدوحة — موبليتك` | `استوديو تصميم داخلي وتنفيذ في الدوحة وبيروت. فيلات ومجالس وفنادق ومساحات تجارية، من الفكرة إلى التسليم.` |
| About | `About the Studio — Mupltec` | `An interior design and fit-out studio working on villas, majlis, hotels and commercial interiors in Doha and Beirut.` | `عن الاستوديو — موبليتك` | `استوديو تصميم داخلي وتنفيذ يعمل على الفيلات والمجالس والفنادق والمساحات التجارية في الدوحة وبيروت.` |
| Services | `Interior Design, Fit-Out & Renovation — Mupltec` | `Five services: interior design, furniture fitting, design consultation, renovations and utility contracting in Doha, Qatar.` | `التصميم الداخلي والتنفيذ والتجديد — موبليتك` | `خمس خدمات: التصميم الداخلي وتنسيق الأثاث والاستشارات والتجديد ومقاولات المرافق في الدوحة، قطر.` |
| Projects | `Projects — Villas, Majlis, Hotels — Mupltec` | `Living rooms, a majlis, a villa entrance hall, a hotel room, a spa suite and a commercial reception in Doha and Beirut.` | `المشاريع — فيلات ومجالس وفنادق — موبليتك` | `غرف معيشة ومجلس ومدخل فيلا وغرفة فندقية وجناح سبا واستقبال تجاري في الدوحة وبيروت.` |
| Products | `Interior Products — Mupltec Qatar` | `GRP water tanks, smart wall covering and modular building blocks, supplied alongside our interior projects in Qatar.` | `منتجات داخلية — موبليتك قطر` | `خزانات مياه GRP وتكسية جدارية ذكية ووحدات بناء مودولية، نوفّرها مع مشاريعنا الداخلية في قطر.` |
| Case study | `Villa Doha — Residential Case Study — Mupltec` | `A family villa in Doha designed around a majlis, with natural stone, walnut joinery and a plan oriented to the courtyard.` | `فيلا الدوحة — دراسة حالة سكنية — موبليتك` | `فيلا عائلية في الدوحة صُممت حول مجلس، بحجر طبيعي ونجارة جوز وتخطيط موجّه نحو الفناء.` |
| Contact | `Contact the Studio — Mupltec` | `Send your project details on WhatsApp or by form. Studio in Doha, Qatar and Beirut, Lebanon.` | `تواصل مع الاستوديو — موبليتك` | `أرسل تفاصيل مشروعك عبر واتساب أو النموذج. الاستوديو في الدوحة، قطر وبيروت، لبنان.` |
| Booking | `Book an Appointment — Mupltec` | `Choose a service, date and time, and send your appointment request to the studio on WhatsApp.` | `احجز موعداً — موبليتك` | `اختر الخدمة والتاريخ والوقت، وأرسل طلب موعدك إلى الاستوديو عبر واتساب.` |

---

## 8. Copy decisions the user must approve

1. Hero headline: audience-first (`Interiors for villas, majlis and hotels in Doha`) vs studio-first (`An interior design and fit-out studio in Doha and Beirut`).
2. WhatsApp-only primary CTA on the first screen (no "Book" pill above the fold).
3. Eight project cards instead of ten — two images are not interiors.
4. No testimonial section until a real, attributed, permissioned quote exists.
5. `Send Message` → `Send via WhatsApp` (frozen label, so it is a question, not an edit).
6. Dropping the products strip from the homepage.
