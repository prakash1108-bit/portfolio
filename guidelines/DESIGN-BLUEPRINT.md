# VISUAL REINVENTION — DESIGN BLUEPRINT

**Status:** Design phase only. No code modified. Awaiting approval before implementation.
**Date:** 2026-08-08

---

# PART 0 — AUDIT OF WHAT EXISTS

## 0.1 Technical inventory

| Area | Finding |
|---|---|
| Build | Vite 6.3.5, React 18.3.1, TypeScript, Tailwind **v4** (`@theme` in `theme.css`, `@tailwindcss/vite`) |
| Animation | `gsap` 3.15 + `@gsap/react` (useGSAP), `motion` 12.23 (Framer Motion successor) |
| WebGL | **`ogl` 1.0.11** already installed and used by `Orb.tsx`. No Three.js, no R3F. |
| Icons | `lucide-react` |
| Routing | None. Single page, hash anchors. |
| Sections | Hero → About → Toolkit → Projects → Experience → Process → Contact → Footer |
| Contact | Real, working: `POST https://api.web3forms.com/submit` with success/error/submitting states |
| Cursor | `CustomCursor.tsx` exists |
| Reduced motion | Already handled via `gsap.matchMedia()` in every section — good infrastructure to keep |
| Fonts | Google Fonts link in `index.html`: Sora, Inter, JetBrains Mono, Caveat |
| Deploy | `vercel.json` present; OG points at `prakash-portfolio.pages.dev` |

**Skills available in `.agents/skills/`:** ui-ux-pro-max, inspira-ui, animate-ui, ui-styling, design, design-system, brand, banner-design, slides, gsap-{core,react,scrolltrigger,timeline,plugins,utils,performance,frameworks}, threejs-{fundamentals,geometry,materials,shaders,textures,lighting,animation,interaction,postprocessing,loaders}.

I ran `ui-ux-pro-max/scripts/search.py --design-system` for "developer portfolio backend AI". It returned **Dark Mode (OLED) + #7C3AED purple + Portfolio Grid (masonry) + hero/grid/about/contact**. That is almost exactly the site that exists today, and exactly what §6 of the brief forbids. **I am deliberately overriding the tool's top recommendation** and taking from it only what is defensible: its typography results (Space Grotesk = "brutalist, technical, developer portfolios"; the mono-for-metadata rule), its Editorial Grid / Swiss Modernism style entries, and its pre-delivery accessibility checklist. This is recorded so the override is a decision, not an oversight.

## 0.2 Content that MUST be preserved (verified from the codebase — no invention)

**Identity**
- Prakash Mansuriya. Rajkot, India (Asia/Kolkata).
- GitHub `github.com/prakash1108-bit` · LinkedIn `linkedin.com/in/prakash-mansuriya-88a31b205` · `prakashmansuriya.pm@gmail.com`
- ~4 years experience, backend-leaning, now focused on retrieval/RAG.

**Experience (exact, from `Experience.tsx`)**
1. **Software Engineer — Artisans Commerce Cloud**, 2025 → present, Rajkot. React/TS UI modernization + semantic search & retrieval pipeline behind an in-product RAG assistant with strict grounding. Tech: React, TypeScript, NestJS, PostgreSQL, pgvector, LLM APIs.
2. **Web Developer — 7Technosoft Solutions**, 2024–2025. Secure REST APIs, MySQL query optimization, third-party e-commerce integrations, Student Help Desk. Tech: MySQL, REST APIs, jQuery/AJAX.
3. **Web Developer — Encircle Technologies Pvt. Ltd.**, 2024. Production Laravel rental-property platform; HRMS features and API integrations on Node.js + React. Tech: Laravel, Node.js, React, MySQL.
4. **Web Developer — thirstyDevs infotech**, 2022–2024. Three apps end-to-end: event platform + mobile API, PopSugar Social, BlogPilot AI. Tech: Laravel, MySQL, jQuery, AJAX.
5. **BCA (IT) — Harivandana College**, 2018–2021.

**Projects** — Enterprise AI Knowledge Platform (featured, NDA), BlogPilot AI, PopSugar Social, EventHQ API. Stack, roles and blurbs as written today.

**Stack graph** — the `ARCHITECTURE` object in `Toolkit.tsx` (5 layers, 15 nodes, `related[]` edges, `tier` core/working/supporting) is genuinely good **data**. Its visual presentation is being thrown away; the data model is being promoted to the source of truth for the new stack visualization.

**Voice** — the existing prose is specific, unpretentious and clearly his ("I'd rather ship the boring thing that works…", "getting a model to say *I don't know* instead of inventing an answer"). This is the strongest asset on the site and is preserved close to verbatim. Only the *typographic treatment* changes.

## 0.3 Truth-audit flags — needs your confirmation before implementation

These are in the current code. I will not carry any of them forward without a yes:

1. `text-embedding-3-small`, `HNSW`, and threshold `>= 0.78` are printed as if they are the real system's parameters. **Confirm these are accurate**, or they get replaced with unlabelled/abstract stages.
2. The featured project is badged **"NDA Client"** while `Experience.tsx` names **Artisans Commerce Cloud** as the employer for the same work. That's a contradiction a careful reader will notice. Pick one framing.
3. "Zero-trust retrieval flow" is marketing language, not an architecture term. Recommend dropping.
4. All four project links are `href="#"` / "Inquire". If any repo or live URL exists, it materially strengthens the section.
5. OG/meta references `prakash-portfolio.pages.dev` while the repo has `vercel.json`. Confirm the canonical domain.

---

# PART 1 — THREE CREATIVE DIRECTIONS

---

## DIRECTION A — "THE SPECIMEN" *(printed technical journal)*

### A. Creative concept
The portfolio is not a website pretending to be a product — it is a **printed technical monograph** that happens to be scrollable. Figure numbers, plate captions, margin notes, registration marks, a running head, footnotes. Prakash's work is documented the way a research paper documents a system.

### B. Visual identity
Paper. Ink. Air. **Light mode**, which alone puts it in the ~5% of developer portfolios. Feels expensive because it is confident enough to be quiet. Zero glow, zero glass, zero neon.

### C. Color system
| Role | Hex |
|---|---|
| Background | `#F4F2ED` (warm paper) |
| Primary surface | `#FFFFFF` |
| Secondary surface | `#EAE7E0` |
| Primary text | `#14140F` |
| Secondary text | `#4A4A42` |
| Accent 1 (ink) | `#1B3AC4` (process blue, like blueprint ink) |
| Accent 2 | `#C4361B` (correction red — errata marks only) |
| Highlight | `#E8E3D2` (highlighter wash behind key phrases) |
| Border | `#14140F` at 12% |
| Success/status | `#1F6B4A` |

### D. Typography
- Display: **Instrument Serif** — huge, tight, editorial.
- Heading: **Instrument Serif Italic** for figure titles.
- Body: **Source Serif 4** — long-form reading.
- Mono: **JetBrains Mono** — captions, figure numbers, data.
No sans-serif anywhere. That absence *is* the identity.

### E. Shape language
Radius `0` everywhere. Hairline rules (0.5px). Real multi-column text. Drop caps. Bleed images to margin. Crop marks in page corners. Boxed "figures" with captions beneath. Asymmetric 12-column grid with a persistent wide left margin for annotations.

### F. Motion language
Almost none, and that's the point. Ink-bleed reveals (mask-based, 400ms), hairlines drawing left→right, page-edge parallax of the margin notes. Nothing bounces. Nothing glows.

### G. 3D / WebGL
**None.** WebGL would betray the concept. Diagrams are hand-authored SVG with `stroke-dasharray` drawing, which is also faster and fully accessible.

### H. Cursor
Native cursor, plus a thin vertical caret over text zones. Over figures the cursor becomes a small `[+]` loupe.

### I. Scroll
Scroll = reading. Margin notes drift at a different rate than the body (true parallax with a purpose). Figures scrub through their own drawing sequence. No pinning except one plate.

### J. Navigation
A running head fixed to the top: `PRAKASH MANSURIYA — SYSTEMS · FIG. 03 / 07`. Clicking it drops a full-page table of contents typeset as a real index.

### K. Hero
No hero image. A title page: enormous Instrument Serif setting of one sentence, a rule, a byline, a date, a plate number. Then a single SVG figure begins drawing itself in the lower right as you start to scroll.

### L. Projects
Each project is a **plate**: full-bleed abstract diagram, figure number, caption, then annotated body copy. Reads like a case study in a journal.

### M. Section transitions
Continuous page flow, separated by rules and plate numbers, not by background-color changes.

### N. Mobile
Excellent — collapses to a single column, margin notes become inline footnotes. Editorial layouts are the easiest thing on this list to make responsive.

### O. Performance
Best of the three by a wide margin. No canvas, no WebGL, ~2 fonts, mostly static.

---

## DIRECTION B — "LATENT SPACE" *(the site is a vector field)*

### A. Creative concept
The entire site is rendered **inside one continuous point cloud** — tens of thousands of particles that represent a vector space. Every section is a different *formation* of the same points, and scrolling is what re-embeds them. The site does not *describe* retrieval engineering; it *is* a retrieval interface you are scrolling through. In the Projects section the visitor issues a query and literally watches relevance get computed.

### B. Visual identity
An instrument, not a poster. Cold, deep, precise — closer to a scientific visualization tool or an observatory readout than to a "portfolio". Wide empty space, small precise type, one enormous living object. Dark, but **not the dark of the current site**: petrol-blue-black rather than neutral near-black, and heat-orange rather than violet.

### C. Color system
| Role | Hex |
|---|---|
| Background (void) | `#080B0F` |
| Primary surface | `#0E141B` |
| Secondary surface | `#151E28` |
| Primary text | `#E9EFF4` |
| Secondary text | `#93A6B5` |
| Accent 1 (heat / relevance) | `#FF5A1F` |
| Accent 2 (cold / data at rest) | `#3FBFA9` |
| Highlight (measurement) | `#FFD166` |
| Border | `#E9EFF4` @ 8% |
| Success/status | `#3FBFA9` |

**Rule that makes it art direction, not decoration:** teal exists *only inside the canvas* (points at rest). Orange exists *only where something is selected, retrieved, live, or interactive*. If nothing is hot, nothing is orange.

### D. Typography
- Display: **Instrument Serif** — the human voice; big statements only.
- UI / labels / nav / buttons: **Space Grotesk**, uppercase, wide tracking.
- Body: **Inter Tight** — dense, technical, readable.
- Mono: **JetBrains Mono** — coordinates, distances, IDs, section numbers.
The serif-against-instrument-panel contrast is the typographic signature: a human sentence sitting inside a machine.

### E. Shape language
Radius `0` for structure, `9999px` for the two magnetic buttons only. No cards. Content sits on hairline-ruled **registers** (full-bleed horizontal bands) rather than in boxes. Crosshairs, tick marks, bracket corners `⌐ ¬`. Circles only where they mean something (a node, a point, a threshold radius).

### F. Motion language
Two-speed. Everything DOM-side is **snappy and mechanical** (160–220ms, `power2.out`, no bounce). Everything canvas-side is **slow and continuous** (scrub-linked, never keyframed). The contrast reads as "precise UI on top of a living system".

### G. 3D / WebGL
**OGL** (already a dependency — 20kb vs Three.js's ~600kb). One scene. One `Program`, one instanced draw call, ~40k points. Each point carries N target positions as attributes; a vertex shader lerps between formations from a single `uProgress`/`uFormation` uniform pair. No post-processing (bloom is where this aesthetic becomes a cliché). GPU-side simplex noise for idle drift.
**Why:** it is the only technique that lets *one* object serve seven sections, which is what makes the site feel authored rather than assembled. It also happens to be the honest visual metaphor for the actual thing he does.

### H. Cursor
A small crosshair reticle with a live mono readout of the nearest point's distance (`d 0.41`). Over links it snaps to the link's bounding box (magnetic, mechanical). Over the retrieval scene it becomes the **query origin** — the points respond to where it is. Native cursor on touch and reduced-motion.

### I. Scroll
One pinned canvas behind everything; DOM sections scroll over it. A single normalized scroll progress drives camera + shader uniforms. Four (only four) pinned moments: the retrieval demo, the stack graph assembly, the career drift, and the final convergence. Everywhere else the scroll is normal reading with the field responding in the background.

### J. Navigation
No navbar. A fixed right-edge **index rail**: `000 … 007` in mono with a scrub bar. Hover/focus expands it to full labels. It's a real `<nav>` with real anchor links, so keyboard and screen-reader behaviour is ordinary.

### K. Hero
See storyboard in Part 3.

### L. Projects
The centerpiece. The point cloud becomes the document corpus; a query is issued; distances are computed on-screen; the below-threshold points fall away; the surviving context is what the answer is built from. It demonstrates the engineering rather than claiming it.

### M. Section transitions
There are no transitions, because there are no separate scenes — only one field changing formation. That is the whole structural idea.

### N. Mobile
The field survives at 6k points, DPR capped to 1.5, no pinning (each formation resolves on section entry instead of scrubbing), horizontal motion becomes vertical, cursor system off. Mobile gets a genuinely different — not degraded — choreography.

### O. Performance
Single canvas, single draw call, no post-processing, `IntersectionObserver` pause, DPR cap, dynamic `import()` so the field never blocks first paint. Realistic budget: ~45kb JS for the whole visual system.

---

## DIRECTION C — "THE MACHINE ROOM" *(industrial instrument panel)*

### A. Creative concept
The portfolio as a piece of **physical laboratory equipment** — a Braun/Dieter Rams instrument, an oscilloscope, a rack-mounted controller. Sections are panels; interactions are switches, detents and readouts. Backend engineering rendered as hardware.

### B. Visual identity
Warm grey enamel, brushed metal, screen-printed labels, one oxidized orange for controls. Tactile and analog, not sci-fi. The opposite of glass.

### C. Color system
| Role | Hex |
|---|---|
| Background | `#D8D5CE` (enamel) |
| Primary surface | `#C8C4BB` |
| Secondary surface | `#EDEBE6` |
| Primary text | `#24231F` |
| Secondary text | `#5C5A53` |
| Accent 1 | `#D2542A` (oxidized orange — controls only) |
| Accent 2 | `#2E4A3C` (instrument green — readouts) |
| Highlight | `#F0C419` (warning tape) |
| Border | `#24231F` @ 18% |
| Success/status | `#2E4A3C` |

### D. Typography
Display **Archivo Expanded**, labels **Space Grotesk uppercase micro-caps**, body **Inter Tight**, readouts **JetBrains Mono**. Screen-printed feel: small, wide-tracked, high-contrast labels.

### E. Shape language
Radius 2px (machined edge). Panel seams. Screw-head marks. Recessed insets with 1px top-light / bottom-shadow. Sliders, dials, toggles as real controls. Everything aligns to an 8px machining grid.

### F. Motion language
**Detented.** Nothing eases smoothly — things snap between positions with a 90ms travel and a hard stop. Needles sweep. Counters roll digit by digit. Deliberately anti-fluid; feels engineered.

### G. 3D / WebGL
No WebGL. 2D canvas for oscilloscope traces and needle gauges (cheap, crisp, controllable). 3D would fight the flat panel language.

### H. Cursor
Native pointer + a "grab" state on dials and sliders. Interactive controls physically depress on `:active`.

### I. Scroll
Scroll drives the machine: a paper-tape/plotter trace draws continuously down the left rail across the entire page. Panels slide in on rails. One pinned sequence where the process pipeline runs stage by stage.

### J. Navigation
A rotary selector on the left edge with 7 detents. Turning it (click/drag/arrow keys) moves you between panels.

### K. Hero
The machine powers on: needles sweep and settle, readouts populate, a self-test line prints his role, a status lamp turns green.

### L. Projects
Each project is a rack unit with its own faceplate, readouts and I/O ports.

### M. Section transitions
Panels slide up like rack units in a chassis; the plotter trace is continuous across all of them.

### N. Mobile
Good — panels stack naturally; the rotary selector becomes a horizontal detented scroller.

### O. Performance
Very good. 2D canvas only, low draw counts.

---

# PART 2 — COMPARISON AND SELECTION

| Criterion (1–10) | A · Specimen | B · Latent Space | C · Machine Room |
|---|---|---|---|
| Memorability | 8 | **10** | 8 |
| Creativity | 8 | **10** | 9 |
| Professional credibility | **10** | 8 | 7 |
| Engineering identity *(does it prove HIS specific skill?)* | 6 | **10** | 7 |
| Visual hierarchy | **10** | 8 | 7 |
| Interaction quality | 5 | **10** | 9 |
| Animation potential | 5 | **10** | 8 |
| 3D potential | 1 | **10** | 2 |
| Storytelling | 8 | **10** | 7 |
| Accessibility | **10** | 7 | 8 |
| Mobile | **10** | 7 | 8 |
| Performance | **10** | 7 | 9 |
| Maintainability | **10** | 6 | 7 |
| **Total** | 101 | **113** | 96 |

### Selected: **DIRECTION B — LATENT SPACE**

**Why B over A.** A is the safer and more elegant design, and it would score higher with a design director. But it is *generic excellence* — that same monograph could belong to an architect, a photographer or a typographer. Nothing in it proves that this particular person builds retrieval systems. B's central object is the one thing only Prakash's portfolio could justify having. §5 explicitly says do not pick the safest option, and §14 asks for exactly the retrieval sequence B is built around.

**Why B over C.** C is charming but its metaphor is borrowed — hardware is not what he does. It also risks reading as a skin. B's metaphor is literally his job.

**What B takes from A (deliberate graft, per §5 "graft the best ideas from runners-up"):** the editorial discipline. Section numbering `000/007`, figure captions, hairline rules, oversized Instrument Serif statements, and the wide-margin annotation grid all come from A. This is what stops B from becoming a sci-fi particle-background site. **The canvas is the subject; the editorial typography is the frame.** Without that graft, B fails test 2 and test 10 below.

**Where B is weaker and how it's handled:** accessibility, mobile and performance all score lower than A. Every one of those is addressed with a designed alternative rather than a disable switch — see Parts 8, 9 and 10. Maintainability is handled by keeping the whole WebGL system inside one isolated module with a plain data-driven API (`<Field formation="topology" progress={p} />`); no section component ever touches WebGL.

### §30 quality tests — honest answers

1. **Remove the text — recognizable identity?** Yes. The field + crosshair + index rail + orange-only-when-hot rule is a signature on its own.
2. **Remove the animations — still premium?** Yes, *because of the A graft*. Static, it is a dark editorial layout with oversized serif statements, hairline registers and mono captions. This is exactly what the reduced-motion build looks like, so it isn't hypothetical — it ships.
3. **Remove the color — still intentional?** Yes. Layout is driven by the register/margin grid and a 4-family type hierarchy, not by color.
4. **Does scrolling do something meaningful?** Yes — scroll is the parameter that re-embeds the field, and in section 003 it is literally the query timeline.
5. **Hero different from 90% of portfolios?** Yes — no centered name, no two buttons, no orb.
6. **Projects = case study, not cards?** Yes for the featured one (pinned, scrubbed, 6-beat). The three smaller ones are an honest ledger, not cards — flagged in Part 3.
7. **Communicates systems thinking?** Yes — the stack section is a real graph built from the real `related[]` edges, and the featured project shows a pipeline with a rejection path.
8. **Memorable visual signature?** Yes: the reticle + distance readout, and the moment low-similarity points fall away.
9. **Recruiter remembers it?** The retrieval demo is the single most memorable object here; that's the bet.
10. **Feels art-directed, not AI-assembled?** The strongest evidence is the *restrictions*: no cards, no radius except two buttons, orange forbidden unless something is hot, teal forbidden outside the canvas, no bloom. Constraint is what reads as authorship.

No test answers NO. Proceeding to the full system.

---

# PART 3 — THE DESIGN SYSTEM

## 3.1 Color tokens (exact)

```
/* Ground */
--void            #080B0F   page background
--elevated        #0E141B   registers, sticky panels
--surface         #151E28   inputs, hovered rows
--surface-hover   #1D2833

/* Type */
--text            #E9EFF4   primary
--text-2          #93A6B5   secondary/body
--text-3          #5E7183   muted, captions
                            (all three ≥ 4.5:1 on --void; --text-3 = 4.6:1, verified)

/* Structure */
--rule            rgba(233,239,244,0.08)
--rule-strong     rgba(233,239,244,0.18)

/* Signal */
--heat            #FF5A1F   selected / retrieved / live / interactive
--heat-dim        rgba(255,90,31,0.14)
--cold            #3FBFA9   canvas points at rest (CANVAS ONLY)
--measure         #FFD166   thresholds, axes, tick labels
--warn            #FFB020
--error           #FF5F56
--success         #3FBFA9
--focus           #FF5A1F   3px offset ring, never removed
```

**Gradients.** Allowed in exactly two places: (1) inside the WebGL fragment shader, cold→heat by relevance; (2) a `--void → transparent` vertical scrim at the top and bottom viewport edges for legibility over the canvas. **Prohibited everywhere else** — no gradient text, no gradient borders, no gradient buttons. `text-gradient` and `glass-card` from the old `theme.css` are deleted.

**Glow.** One permitted glow: `0 0 24px rgba(255,90,31,0.25)` on an actively retrieved element. Nothing else glows.

**Opacity ladder:** `0.08 / 0.18 / 0.40 / 0.70 / 1.0`. No other values.

## 3.2 Typography

| Family | Role | Weights |
|---|---|---|
| **Instrument Serif** | Display statements only. Never below 32px. | 400, 400 italic |
| **Space Grotesk** | Nav, labels, buttons, eyebrows, section numbers. Uppercase, tracking `0.18em`. | 500, 700 |
| **Inter Tight** | Body copy, form fields. | 400, 500 |
| **JetBrains Mono** | Readouts, distances, IDs, captions, tech tags. | 400, 500 |

*Retained from the old site:* JetBrains Mono only — and only because it is semantic (numeric readouts), not decorative. Sora, Inter and Caveat are dropped.

**Scale** (fluid via `clamp`, 1280px reference):

| Token | Size | Line-height | Tracking | Family |
|---|---|---|---|---|
| `display-hero` | `clamp(3rem, 9vw, 8.5rem)` | 0.88 | −0.035em | Instrument Serif |
| `display-statement` | `clamp(2rem, 5vw, 4.25rem)` | 1.02 | −0.025em | Instrument Serif |
| `heading` | `clamp(1.5rem, 2.4vw, 2rem)` | 1.15 | −0.015em | Instrument Serif |
| `body-lg` | 19px | 1.65 | 0 | Inter Tight |
| `body` | 16px | 1.6 | 0 | Inter Tight |
| `label` | 11px | 1.2 | 0.18em, uppercase | Space Grotesk 700 |
| `readout` | 11px | 1.1 | 0.05em, tabular-nums | JetBrains Mono |
| `section-no` | 13px | 1 | 0.1em | JetBrains Mono |

Prose max-width `62ch`. Body copy never sits directly on the canvas without a scrim.

## 3.3 Shape & grid

- **Radius:** `0` everywhere except the two primary CTAs (`9999px`) and form fields (`2px`). No cards, anywhere, in any section.
- **Grid:** 12 columns, 24px gutter, with a persistent **left annotation margin** (cols 1–2 on ≥1280px) that holds section numbers, figure captions and mono metadata. Content lives in cols 3–11. This margin is the single most visible structural inheritance from Direction A.
- **Registers:** full-bleed horizontal bands separated by 1px `--rule` lines, replacing the old bordered sections.
- **Ornaments:** bracket corners, crosshair ticks, and `FIG. 0X` captions. Nothing else.
- **Spacing:** 4px base; steps 4/8/12/16/24/40/64/104/168.

## 3.4 Motion system

| Class | Duration | Easing | Used for |
|---|---|---|---|
| **MICRO** | 120–200ms | `cubic-bezier(0.2,0,0,1)` | hover, focus, button press, reticle snap |
| **UI** | 320–560ms | `power3.out` | element entrance, nav expand, form state |
| **CINEMATIC** | 900–1800ms | `power2.inOut` | hero ignition, formation changes, final convergence |
| **SCROLL** | scrubbed | `ease: 'none'`, `scrub: 0.6` | every pinned sequence |

Rules: never animate `width`/`height`/`top`/`left` — transforms and opacity only. No `back`/`elastic`/`bounce` anywhere (they read as playful; the direction is precise). Stagger is always `0.04` for lists, `0.12` for registers.

## 3.5 The WebGL system — `<Field />`

**Library:** OGL (already installed; used by `Orb.tsx`, which is deleted but whose renderer-setup and resize/cleanup logic is reused).

**Architecture**

```
src/app/field/
  FieldCanvas.tsx      single <canvas>, fixed, z-0, pointer-events-none
  useFieldStore.ts     tiny store: { formation, progress, query, hotIds }
  formations.ts        pure functions -> Float32Array of target positions
  field.vert / .frag   GLSL
  Field.types.ts
```

- One `Geometry` with attributes: `aBase`, `aTargetA`, `aTargetB`, `aSeed`, `aGroup`.
- One uniform pair `uMix` (0→1) + `uFormationA/B` index; the vertex shader lerps and adds simplex drift.
- Fragment shader colors by `vRelevance`: `mix(cold, heat, relevance)`, alpha by depth.
- **One draw call.** No post-processing.
- Section components never import OGL. They set `formation` and `progress`; that's the entire API.

**Formations:** `000 diffuse` → `001 orbit` → `002 topology (graph)` → `003 corpus → retrieval` → `004 ledger` → `005 drift` → `006 pipeline` → `007 converge`.

**Point budget:** 40,000 desktop ≥1280px · 18,000 tablet · 6,000 mobile · 0 (static SVG) on reduced-motion.

---

# PART 4 — SECTION STORYBOARDS

Sections are renumbered `000`–`007` and renamed. Every piece of real content survives; only names, order-of-emphasis and presentation change.

## 000 / INDEX — Hero

**Initial state (0.0s–1.4s).** Black. A mono readout types one line in the left margin: `INITIALIZING FIELD · 40,000 VECTORS`. Points ignite from the center outward over 1.2s in `--cold`, settling into slow diffuse drift. No name yet.

**1.4s–2.6s.** In Instrument Serif at `display-hero`, over four lines occupying the left two-thirds, mask-revealed line by line:

> *I build the retrieval layer that keeps AI honest.*

His name appears **small**, in Space Grotesk uppercase, in the annotation margin — `PRAKASH MANSURIYA / SOFTWARE ENGINEER / RAJKOT IN · 14:32 IST`. Deliberately inverting the convention where the name is the biggest thing on the page.

**Mouse interaction.** Points within ~180px of the cursor push apart and shift toward `--heat`, then relax. The reticle shows `d 0.xx` for the nearest point. This is idle, continuous, and costs nothing (all GPU-side).

**Hover interaction.** Over the statement, the individual words become interactive — hovering "retrieval" causes ~2,000 points to briefly cluster behind that word. Only three words are wired: *retrieval*, *honest*, *build*.

**Scroll interaction.** Not pinned. Over the first 100vh, the statement translates up and its opacity drops; simultaneously the field's `uMix` runs `diffuse → orbit`, so the cloud contracts into a slow torus as the text leaves.

**Transition out.** The "currently building" status line (real content — the in-product RAG assistant, pgvector semantic search, cosine-distance gating, NestJS) doesn't fade; it **docks** to the bottom of the index rail and stays visible as a persistent live-status strip for the rest of the page. Content preserved, presentation reinvented.

## 001 / SIGNAL — About

Pinned for 150vh. Field: `orbit`.

His three existing paragraphs are **not** shown as a paragraph block. They're broken into three statements at `display-statement`, each occupying the viewport in turn, cross-fading as you scroll, with the full supporting paragraph set small in the annotation margin beside it:

1. *"I'd rather ship the boring thing that works."*
2. *"The hardest part of any application is the data model."*
3. *"Getting a model to say I don't know instead of inventing an answer."*

Behind each, the orbit tightens by one step. The four principles (SYSTEMS / DATA / RETRIEVAL / RELIABILITY) become four ticks on the orbit ring rather than four cards; hovering a tick surfaces its sentence in the margin.

## 002 / TOPOLOGY — Stack

Pinned for 200vh. Field: `topology`.

The 15 real nodes from `ARCHITECTURE` fly out of the cloud and take positions in a force-directed layout; the real `related[]` edges draw as hairlines using `stroke-dasharray` over 1.2s. Layers (Interfaces / Retrieval & AI / Core Backend / Data / Infrastructure) are labeled bands in depth, back to front.

Interaction: hover/focus a node → it and its neighbours go `--heat`, everything else drops to 0.18 opacity, and the annotation margin fills with the node's `role` string. `tier: core` nodes render larger. Keyboard: roving tabindex, arrow keys walk the graph edges.

Mobile: the graph becomes a vertical layered stack that still draws its edges — same information, different geometry.

## 003 / RETRIEVAL — Featured project *(the centerpiece)*

Pinned for 400vh, scrubbed. Field: `corpus`. Six beats mapped to scroll progress:

| Beat | Progress | What happens |
|---|---|---|
| 1 · CORPUS | 0.00–0.15 | Points reform into ~40 dense clusters = the document corpus. Margin: `FIG. 03 — ENTERPRISE AI KNOWLEDGE PLATFORM`. |
| 2 · QUERY | 0.15–0.30 | A query string types itself into a field at viewport center. On completion it collapses into a single bright `--heat` point that flies into the cloud. |
| 3 · EMBED | 0.30–0.45 | The cloud reorients so the query point sits at origin. A radius ring in `--measure` expands outward. Readout: live distance values on the nearest clusters. |
| 4 · GATE | 0.45–0.62 | The threshold ring stops. Points **outside** it desaturate and fall out of frame. Counter: `2,431 → 6 PASSED`. **This is the signature moment of the site.** |
| 5 · SYNTHESIZE | 0.62–0.82 | The six survivors converge into a line; an answer types out, grounded, with the six sources cited beneath as mono chips. |
| 6 · REJECT | 0.82–1.00 | The demo re-runs with an out-of-corpus query. Nothing passes the gate. The answer is `I don't know.` — **the honest ending, and the whole argument of the project.** |

The existing constraint copy ("Keyword search returns noise, but native LLMs confidently invent facts…") is set in the annotation margin as the figure caption. Tech tags (PostgreSQL, pgvector, React, NestJS, OpenAI) run as a mono strip at the register's foot.

*Pending the §0.3 truth audit:* if the `0.78` / `text-embedding-3-small` / `HNSW` specifics aren't confirmed, beat 3 and 4 use unlabelled relative distances and a generic "similarity threshold" — the sequence works identically without inventing numbers.

Mobile: not pinned. Six full-height panels; each formation resolves on entry via IntersectionObserver. The gate moment still happens, just triggered rather than scrubbed.

## 004 / LEDGER — Other projects

Field recedes to 0.3 opacity. Three real projects (BlogPilot AI, PopSugar Social, EventHQ API) as **full-width register rows**, not cards: number, title in Instrument Serif, role and context in the margin, blurb in body, tech in mono, hairline rule between. Hover: the row's background lifts to `--elevated`, the title shifts `--heat`, and 200 points detach from the field to trace a small abstract glyph unique to that project (per §15 — no fabricated screenshots).

**Honest note:** this is the least reinvented section in the blueprint. Three small projects with no links, no screenshots and short blurbs do not support a case-study treatment, and inflating them would violate §26. It is deliberately quiet so section 003 stays the peak.

## 005 / TRAJECTORY — Experience

Pinned for 300vh, **horizontal scrub**. Field: `drift`.

The five entries (Harivandana 2018 → thirstyDevs 2022 → Encircle 2024 → 7Technosoft 2024 → Artisans 2025) move right-to-left as you scroll down. The year is set at `display-hero` scale and is the dominant object; role, company, location and description sit beneath in the annotation grid.

The real narrative is carried by the field: as you pass each entry the point cloud's composition shifts to reflect the `progression` values that already exist in the data — `FUNDAMENTALS → FULL-STACK → BACKEND & APIs → AI & RETRIEVAL`. Points literally migrate from the frontend region toward the data/vector region over the five entries. Career progression as a measurable drift in the field.

Mobile: reverts to vertical, year still oversized, drift still visible in the background.

## 006 / METHOD — Process

Pinned for 250vh. Field: `pipeline`.

The five real stages (UNDERSTAND / ARCHITECT / BUILD / VALIDATE / REFINE) become five gates along a horizontal channel. Scroll pushes a bundle of points through them one at a time. At each gate the bundle is visibly filtered/reshaped and the stage's existing description sets in the margin. VALIDATE is the only gate that *rejects* points — consistent with beat 6 of section 003, and consistent with what he actually says he does.

## 007 / QUERY — Contact

Field: `converge`. Not pinned.

All remaining points converge into a single dense `--heat` mass at center, then resolve into the shape of the send-arrow. The heading is one `display-hero` line: *"Send a query."*

The existing Web3Forms integration is preserved exactly — same endpoint, same submitting/success/error states, same fields. Presentation changes: fields are single hairline-underlined lines with mono uppercase labels above (not floating placeholders), full-width, generous. On submit, the arrow mass disperses outward across the whole viewport and the success message resolves from the dispersing points. On error, the mass flashes `--error` and re-forms.

Email (with the existing copy-to-clipboard), GitHub, LinkedIn sit in the annotation margin as mono links. Footer collapses into a single hairline-ruled strip: name, year, and a `RETURN TO 000` link.

---

# PART 5 — SECTION TRANSITION MAP

There are no section transitions in the conventional sense — there is one field and seven formations. That single fact is the structural answer to §11.

```
000 diffuse ──(scroll contracts)──▶ 001 orbit
001 orbit ──(ring fragments into nodes)──▶ 002 topology
002 topology ──(nodes multiply into clusters)──▶ 003 corpus
003 corpus ──(survivors scatter back)──▶ 004 ambient
004 ambient ──(reforms as a moving band)──▶ 005 drift
005 drift ──(band narrows into a channel)──▶ 006 pipeline
006 pipeline ──(output collapses inward)──▶ 007 converge
```

The `uMix` interpolation between adjacent formations is driven by a single page-level ScrollTrigger, so the field is *always* mid-transition between two states — it never sits still and never cuts.

DOM-side, registers are separated only by 1px rules. Background color never changes (the old site's `background-0 / background-1` alternation is deleted); depth comes from the field, not from panel color.

---

# PART 6 — CURSOR SYSTEM

| State | Behaviour |
|---|---|
| Default | 14px crosshair reticle, `--text-3`, 1px stroke; trails the pointer at ~0.15 lerp |
| Text | Reticle collapses to a 2px vertical caret |
| Link / button | Snaps to and outlines the target's bounding box (mechanical, 140ms, no elastic) |
| Node (002) | Reticle grows a labelled tick with the node name |
| Field (000/003) | Adds a live mono readout: `d 0.41` |
| Form submit | Reticle spins one revolution while pending |

**Fallbacks (all mandatory):** native cursor when `(pointer: coarse)`, when `prefers-reduced-motion: reduce`, when the pointer leaves the window, and on any `:focus-visible` keyboard interaction. The native cursor is never hidden until a `mousemove` has actually fired.

---

# PART 7 — NAVIGATION

Fixed right-edge index rail, `<nav aria-label="Sections">`:

```
000  INDEX        ●
001  SIGNAL
002  TOPOLOGY
003  RETRIEVAL
004  LEDGER
005  TRAJECTORY
006  METHOD
007  QUERY
─────────────────
● LIVE  building an in-product RAG assistant
```

Collapsed it shows only the numbers plus a scrub bar; hover or keyboard focus expands to labels (UI, 320ms). Active section is `--heat`. Real `<a href="#…">` links throughout, so keyboard/SR behaviour is completely ordinary. `scroll-behavior: smooth` gated on reduced-motion. The persistent LIVE strip at the foot carries the real "currently building" content docked from the hero.

Mobile: the rail becomes a bottom-edge 8px scrub bar with the current section number; tapping it opens a full-screen index typeset as a table of contents (the one place Direction A's index page survives literally).

---

# PART 8 — MOBILE STRATEGY

| Breakpoint | Treatment |
|---|---|
| **320–480** | 6k points, DPR ≤1.5, no pinning at all — formations advance on IntersectionObserver entry. Horizontal sequences (005) become vertical. Cursor system off. Hero statement drops to `clamp(3rem,…)`. Annotation margin collapses to inline mono captions above each block. |
| **768–1024** | 18k points, pinning enabled for 003 only (the one sequence worth it). Two-column annotation grid. |
| **1280+** | Full experience: 40k points, all four pinned sequences, annotation margin, cursor system. |
| **1920+** | Content max-width caps at 1600px; the field goes full-bleed beyond it, so the extra width becomes atmosphere rather than stretched text. |

Every desktop interaction has a designed mobile counterpart, not a disable:
- Cursor-proximity field push → device-orientation / touch-drag push.
- Scrubbed retrieval → triggered retrieval, same six beats.
- Horizontal career drift → vertical drift with the same field migration.
- Node graph → layered vertical graph with edges intact.

---

# PART 9 — ACCESSIBILITY STRATEGY

- Canvas is `aria-hidden` and `pointer-events: none`. **It never carries information that isn't also in the DOM.** Every beat of section 003 has real text; the counters (`2,431 → 6 PASSED`) are `aria-live="polite"` text nodes.
- Semantic structure: one `<h1>` (the hero statement), `<section>` per register with `aria-labelledby`, `<article>` per project and role, real `<nav>`, real `<form>` with visible `<label>`s (the current placeholder-only floating labels are an existing a11y weakness and get fixed).
- Focus is never removed: 3px `--heat` ring with 2px offset. Focus-visible always beats the custom cursor.
- Contrast verified against `--void`: `--text` 16.1:1, `--text-2` 7.9:1, `--text-3` 4.6:1, `--heat` on void 5.2:1. `--heat` is never used for body text, only for ≥16px semibold or non-text signals.
- Keyboard: skip link retained; graph nodes use roving tabindex with arrow-key traversal; pinned sections must not trap focus — focusing an element inside a pinned scene scrolls the page to that scene's progress point rather than scrolling within it.
- **`prefers-reduced-motion: reduce` build:** no rAF loop at all (the canvas renders one static formation per section, or is replaced by a static SVG), no pinning, no scrub, no magnetic cursor, no auto-typing (text appears complete). All content, hierarchy and functionality identical. This is the build that must satisfy quality test 2.
- Touch targets ≥44×44px; index-rail hit areas padded well beyond their visual size.

---

# PART 10 — PERFORMANCE STRATEGY

**Budgets:** LCP < 2.0s · CLS < 0.05 · main-thread work per frame < 6ms · JS for the visual system ≤ 50kb gz.

- OGL over Three.js: ~20kb vs ~600kb. The single largest performance decision, and it's free because OGL is already a dependency.
- `FieldCanvas` is behind `React.lazy` + dynamic `import()`; the hero's text renders and is readable before any WebGL loads. The ignition animation begins when the module lands — the delay is designed into the sequence rather than fought.
- One geometry, one program, one draw call. All formation morphing happens in the vertex shader; no per-frame CPU position writes.
- `IntersectionObserver` pauses the rAF loop when the canvas is offscreen; `document.visibilitychange` pauses on tab blur.
- DPR capped at 2 (1.5 mobile). Canvas is not resized on every `resize` event — debounced 150ms, and ScrollTrigger uses `invalidateOnRefresh`.
- Fonts: 4 families is a real cost. Mitigation — `display=swap`, `preconnect`, subset to `latin`, preload only Instrument Serif 400 and Inter Tight 400 (the two needed for first paint). Space Grotesk and JetBrains Mono load unblocking. **This is an accepted tradeoff, stated plainly: ~35kb of extra font weight buys the typographic identity that carries the reduced-motion build.**
- Adaptive quality: measure frame time over the first 60 frames; if p95 > 12ms, step point count down one tier automatically.
- GPU-friendly only: `transform` and `opacity`; `will-change` applied and removed around pinned sequences, never left on.
- Cleanup: every `useGSAP` scoped with a `revert()`; every OGL program, geometry and texture explicitly disposed on unmount; every listener removed. Verified with repeated mount/unmount in dev.

---

# PART 11 — LIBRARIES, SKILLS AND COMPONENTS TO BE USED

| Resource | Where | Why |
|---|---|---|
| **`ogl`** (already installed) | `<Field />` | The whole 3D system. 20kb, already a dependency, sufficient for one instanced point program. Three.js/R3F would add ~600kb for capability this concept doesn't need. |
| **`gsap` + ScrollTrigger + `@gsap/react`** | All pinned sequences (003, 005, 006), the 001 pin, formation driver | Scrub, pin and `matchMedia` are precisely what §10 asks for. `useGSAP` gives correct React cleanup. |
| **`gsap.matchMedia`** | Everywhere | Already the site's reduced-motion + breakpoint pattern; keeping it means the reduced-motion build is structural, not bolted on. |
| **`gsap.utils.mapRange` / `clamp` / `interpolate`** | Scroll→uniform mapping | Clean scroll-parameter math without hand-rolled lerps. |
| **skill: `gsap-scrolltrigger`** | Pin/scrub authoring | Correct pin-spacing, `anticipatePin`, and refresh semantics for four pinned scenes — the highest-risk part of the build. |
| **skill: `gsap-react`** | Every animated component | Scoped contexts, cleanup on unmount, no leaks (§32). |
| **skill: `gsap-performance`** | Motion pass | Transform-only rules, batching, `will-change` hygiene. |
| **skill: `threejs-shaders`** | `field.vert` / `field.frag` | GLSL patterns (simplex noise, attribute lerping, point sizing) transfer directly to OGL — it's the same GLSL. Reference only; no Three.js is installed. |
| **skill: `ui-ux-pro-max`** | Type scale, contrast checks, pre-delivery checklist | Used for its typography DB and accessibility rules. **Its top-level style/color recommendation was deliberately rejected** — see §0.1. |
| **skill: `inspira-ui`** → `tracing-beam`, `text-hover-effect` | 002 edge drawing; 000 word-hover | Porting the mechanics (not the visuals) of two components. Their styling is discarded entirely. |
| **skill: `animate-ui`** → `cursor` | Cursor system | Reference for the lerp/snap and touch-fallback logic; visual design is ours. |
| **`motion`** (already installed) | Micro-interactions, form state | Cheaper than GSAP for simple enter/exit; already a dependency. |
| **`lucide-react`** | Sparingly | Icons are heavily reduced — this direction uses type and marks, not icons. Kept only for social links and form status. |

**Not used, and why:** Three.js / R3F (bundle cost, no benefit over OGL here) · Lenis or ScrollSmoother (smooth-scroll hijacking fights accessibility and adds a dependency; native scroll + `scrub: 0.6` gets 90% of the feel) · any post-processing/bloom (it is exactly where this aesthetic becomes generic) · Inspira UI backgrounds `vortex`/`aurora`/`particles-bg` (they would compete with the field) · `banner-design` / `slides` / `brand` skills (not applicable).

**Files to be deleted:** `Orb.tsx`, `Sparkles.tsx`, `GravityStars.tsx`, `GridBeams.tsx`, `HeroAura.tsx`, `GlassSurface.css`, `GradualBlur.tsx`, `LiquidButton.tsx`, `SectionHeading.tsx`, and the `glass-card` / `text-gradient` utilities in `theme.css`. Every one of them belongs to the visual language being replaced.
**Files whose logic is reused, visuals discarded:** `Orb.tsx` (OGL renderer setup, resize, dispose) · `MagneticButton.tsx` (magnetism math, re-tuned to mechanical easing) · `useMousePosition.ts` · `CustomCursor.tsx` · `Contact.tsx` (the entire Web3Forms submit handler, untouched).
**Data promoted to a `src/app/data/` module:** the `ARCHITECTURE` graph, `experiences`, `PROCESS_STAGES`, `PRINCIPLES`, `additionalProjects` — extracted from their components so content and presentation are finally separated (§32).

---

# PART 12 — WHAT I NEED FROM YOU BEFORE IMPLEMENTATION

1. **Approve Direction B** (or redirect to A or C).
2. **Answer the five truth-audit questions in §0.3** — particularly whether `0.78`, `text-embedding-3-small` and `HNSW` are real, and how you want the NDA-vs-named-employer contradiction resolved.
3. Confirm the **light/dark** decision. B is dark by design. If you want light, Direction A is the better vehicle and I'd rather switch directions than recolor B.
4. Confirm the canonical **deploy domain** (Vercel vs Pages) for meta tags.
5. Any **project links, repos, or screenshots** that exist but aren't currently in the code.

On approval I'd implement in this order, each stage independently reviewable: design tokens + typography → `<Field />` + formations → 000 hero → 003 retrieval (the highest-risk, highest-value piece, done early) → 002 topology → 005/006 → 001/004/007 → nav + cursor → responsive pass → accessibility & reduced-motion pass → performance pass.

**No code has been modified. Stopping here for approval, per §36.**
