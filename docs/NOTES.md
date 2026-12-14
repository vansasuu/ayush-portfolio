# Notes — Ayush Portfolio · v2 "Five Seasons"

## Goal

Rebuild the v1 page into **"Five Seasons"**, a one-page narrative portfolio for Ayush Wange.
Hero statement → five scenes (Build, Wander, Study, Compete, Next) → footer. One interactive
set-piece (the SchemaAdvisor 8-stage pipeline, SVG + CSS + IntersectionObserver only). Vanilla,
no external fonts/CDNs/libraries/images. Works with JS off and `prefers-reduced-motion`,
keyboard accessible, composed at 390px and 1440px, zero console errors and zero 404s.

**Binding inputs.** `docs/BRIEF.md` (approved 2026-12-13) wins on structure, motion, palette and
copy. `docs/CONTENT.md` + `docs/WORK.md` supply the facts and links. `docs/DIRECTION.md` supplies
the concept. Where a fact is missing, render a clearly-marked placeholder — never invent. This
document is the complete v2 contract: `index.html`, `style.css` and `src/main.js` are written
against it and must not deviate.

---

## Contract 1 — Structure, landmarks, headings, `data-season`

**Landmark order (top → bottom, exactly):** skip link → `<header>` (hero) → `<main>` (five
scenes) → `<footer>`. There is no `<nav>`; the only navigational aid is the skip link (the five
scenes are one continuous scroll, not tabbed pages).

**Heading hierarchy — one `<h1>` (the hero statement), one `<h2>` per scene, `<h3>` only inside
Build (set-piece + three match-report rows). No levels are skipped.**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#07130c" />
  <meta name="description" content="Ayush Wange — software & AI engineer in Sheffield. I build things that hold up under pressure." />
  <title>Ayush Wange — Software & AI Engineer</title>
  <!-- favicon: inline SVG data URI (see §6) — zero 404s -->
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2307130c'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23c9ff5a'/%3E%3C/svg%3E" />
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <!-- HERO (landmark: header) -->
  <header id="hero" aria-labelledby="hero-statement">
    <h1 id="hero-statement">I build things that hold up under pressure.</h1>
    <p class="mono-line">AYUSH WANGE · SOFTWARE &amp; AI ENGINEER · SHEFFIELD</p>
    <ul class="hero-links" aria-label="Profiles">
      <li><a href="https://github.com/vansasuu" target="_blank" rel="noopener noreferrer">GitHub</a></li>
      <li><a href="https://www.linkedin.com/in/ayush-wange-54b882252/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      <li><a href="https://leetcode.com/u/72puDL8WiH/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
      <li><a href="https://drive.google.com/file/d/1VHuDZXhS0TfERYXkqLus1t1StFBFVgIT/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV</a></li>
    </ul>
    <p class="scroll-cue" aria-hidden="true">scroll ↓</p>
    <p class="season-range" aria-hidden="true">01 — 05</p>
  </header>

  <!-- main: five scenes, each [data-season] -->
  <main id="main" tabindex="-1">

    <section id="build" data-season="01" aria-labelledby="build-h">
      <p class="scene-label">01</p>
      <h2 id="build-h">Build</h2>
      <p class="lede">I like building backend systems that are tested, containerised and observable — and using knowledge graphs to keep LLM output reliable.</p>

      <!-- SET-PIECE (see §3) -->
      <h3>SchemaAdvisor — natural language to PostgreSQL</h3>
      <p class="sub">Turns natural-language requirements into a validated PostgreSQL schema.</p>
      <svg class="pipeline" viewBox="0 0 480 1360" aria-hidden="true" focusable="false">…8 stages…</svg>
      <ol class="stage-list sr-only">…8 stages as text…</ol>

      <!-- MATCH REPORT ROWS (see §4) -->
      <article class="report" data-reveal>…GearSync…</article>
      <article class="report" data-reveal>…SchemaAdvisor…</article>
      <article class="report" data-reveal>…Kubernetes anomaly detection…</article>
    </section>

    <section id="wander" data-season="02" aria-labelledby="wander-h">
      <p class="scene-label">02</p>
      <h2 id="wander-h">Wander</h2>
      <p class="lede">Places, one line each.</p>
      <ul class="wander-strip" tabindex="0" aria-label="Places — placeholders">…3 × [PLACE 0N]…</ul>
    </section>

    <section id="study" data-season="03" aria-labelledby="study-h">
      <p class="scene-label">03</p>
      <h2 id="study-h">Study</h2>
      <p class="study-line">[one line about the Gita — Ayush's words]</p>
    </section>

    <section id="compete" data-season="04" aria-labelledby="compete-h">
      <p class="scene-label">04</p>
      <h2 id="compete-h">Compete</h2>
      <ul class="stats">
        <li class="stat" data-reveal><strong>45+</strong><span>players led</span></li>
        <li class="stat" data-reveal><strong>TOP 3</strong><span>India · CS:GO</span></li>
        <li class="stat" data-reveal><strong>2024–25</strong><span>captaincy · Manipal University Jaipur</span></li>
      </ul>
      <p class="lede">The habit is improvement under pressure — from captaining 45+ players to a top-3 finish in India.</p>
    </section>

    <section id="next" data-season="05" aria-labelledby="next-h">
      <p class="scene-label">05</p>
      <h2 id="next-h">Next</h2>
      <p class="lede">Looking for graduate software / AI engineering roles in the UK.</p>
      <ul class="contact-links" aria-label="Contact">
        <li><a href="mailto:Ayushwange11@gmail.com">Ayushwange11@gmail.com</a></li>
        <li><a href="https://drive.google.com/file/d/1VHuDZXhS0TfERYXkqLus1t1StFBFVgIT/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV</a></li>
        <li><a href="https://github.com/vansasuu" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="https://leetcode.com/u/72puDL8WiH/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
      </ul>
    </section>

  </main>

  <!-- FOOTER (landmark: footer) -->
  <footer id="footer">
    <p>Based in Sheffield · 2026</p>
  </footer>

  <!-- fixed texture + margin ticker (decorative, aria-hidden) -->
  <div class="pitch-lines" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>
  <div class="horizon" aria-hidden="true"></div>
  <div class="season-indicator" aria-hidden="true">
    <span class="season-current">01</span><span class="season-total">/05</span>
  </div>

  <script type="module" src="./src/main.js"></script>
</body>
</html>
```

**IDs / attributes the CSS and JS may rely on (exact, case-sensitive):**

| Selector | Kind | Purpose |
|---|---|---|
| `.skip-link` → `#main` | link | first focusable; `#main` has `tabindex="-1"` |
| `#hero`, `#hero-statement` | header / h1 | hero landmark + display statement |
| `#build`…`#next` + `[data-season="01".."05"]` | section | scene anchors + season ticker source |
| `#build-h`…`#next-h` | h2 | section labels (aria-labelledby) |
| `.scene-label` | mono label | "01"…"05" above each h2 |
| `.pipeline` | inline SVG | set-piece diagram |
| `.stage[data-stage="1".."8"]` | SVG `<g>` | set-piece stage nodes |
| `.stage-list.sr-only` | `<ol>` | accessible text equivalent of the diagram |
| `.report` | `<article>` | match-report rows (reveal + hover targets) |
| `.report-num` | mono number | "01"…"03" inside each report |
| `.metric` | mono value | anchored-right big metric |
| `.stat` | mono stat | Compete big numbers |
| `.wander-strip` | `<ul tabindex="0">` | horizontal placeholders; keyboard-scrollable |
| `.pitch-lines`, `.grain`, `.horizon` | fixed divs | texture (drift target = `.pitch-lines`) |
| `.season-indicator` / `.season-current` / `.season-total` | fixed div | margin ticker (JS writes `.season-current`) |

**A11y rules that always hold:** decorative texture layers and the SVG are `aria-hidden="true"`;
`.season-indicator` is `aria-hidden` (it duplicates `.scene-label`); no `aria-hidden` on anything
containing focusable links or content meant for readers. `[data-reveal]` and `.stage` animate
opacity/transform only — never `display:none`, `visibility`, or `aria-hidden` — so content is
always in the accessibility tree.

---

## Contract 2 — Hero (exact)

- `<h1>` = **"I build things that hold up under pressure."** — the largest type on the page,
  display serif, sentence case.
- Beneath it, one mono line: **`AYUSH WANGE · SOFTWARE & AI ENGINEER · SHEFFIELD`** (labels style,
  `.mono-line`).
- Links (in this order): **GitHub · LinkedIn · LeetCode · CV** — canonical URLs:
  - GitHub `https://github.com/vansasuu`
  - LinkedIn `https://www.linkedin.com/in/ayush-wange-54b882252/`
  - LeetCode `https://leetcode.com/u/72puDL8WiH/`
  - CV `https://drive.google.com/file/d/1VHuDZXhS0TfERYXkqLus1t1StFBFVgIT/view?usp=sharing`
- `.scroll-cue` (decorative): "scroll ↓".
- `.season-range` (decorative): "01 — 05".
- No phone number anywhere. No `<img>`. No photo in the hero (the photo placeholder lives in
  Build — see §7).

---

## Contract 3 — SchemaAdvisor set-piece (SVG + CSS + IntersectionObserver only)

No canvas, no libraries, no external assets. One inline `<svg class="pipeline">` plus one
`<ol class="stage-list sr-only">` accessible equivalent. The SVG is `aria-hidden="true"`.

### 3.1 The 8 stages (exact order and labels)

| `data-stage` | Label (exact, sentence case) |
|---|---|
| 1 | parse requirement |
| 2 | map to taxonomy |
| 3 | order tables |
| 4 | break cycles |
| 5 | GraphRAG retrieve |
| 6 | constrain LLM |
| 7 | validate live |
| 8 | emit schema |

Input node label: **`natural language`** · Output node label: **`validated PostgreSQL`** with
metric **`173 ms`**.

### 3.2 SVG geometry (viewBox `0 0 480 1360`)

```html
<svg class="pipeline" viewBox="0 0 480 1360" aria-hidden="true" focusable="false" role="presentation">
  <line class="flow-rail" x1="120" y1="120" x2="120" y2="1280" />
  <g class="io io-in">
    <circle class="io-ring" cx="120" cy="60" r="7" />
    <text class="io-label" x="150" y="64">natural language</text>
  </g>
  <!-- stage n: cy = 200 + (n-1)*150 -->
  <g class="stage" data-stage="1">
    <circle class="stage-ring" cx="120" cy="200" r="36" />
    <text class="stage-num" x="120" y="206" text-anchor="middle">01</text>
    <text class="stage-label" x="188" y="206">parse requirement</text>
  </g>
  <!-- … stages 2–8 at cy 350, 500, 650, 800, 950, 1100, 1250 … -->
  <g class="io io-out">
    <circle class="io-ring" cx="120" cy="1280" r="7" />
    <text class="io-label" x="150" y="1284">validated PostgreSQL</text>
    <text class="io-metric" x="150" y="1310">173 ms</text>
  </g>
</svg>
```

- Stage `cy` positions: **200, 350, 500, 650, 800, 950, 1100, 1250** (vertical, 150px apart).
- Ring `cx="120" r="36"`; number centred at `(120, cy+6)`; label left-aligned at `(188, cy+6)`.
- `.flow-rail`: vertical connector `stroke="var(--line)"` at ~40% opacity.
- Inline SVG inherits CSS custom properties, so fill/stroke use `var(--…)` (see §6). No inline
  `fill`/`stroke`/`font` attributes — all colours from CSS.

### 3.3 The lit state (`.is-lit`, added by JS)

- **Base (JS off / fallback):** `.stage { opacity: 1 }`, ring `stroke: var(--line)`, number
  `fill: var(--muted)`, label `fill: var(--body)`. Fully legible, no animation.
- **Dimmed (JS on, not yet lit):** `html.js .stage:not(.is-lit) { opacity: .2 }`.
- **Lit (JS on, stage entered viewport):** `.stage.is-lit { opacity: 1 }` with ring
  `stroke: var(--acid)`, number `fill: var(--acid)`, label `fill: var(--bone)`.
- Transitions (`opacity .5s`, `stroke .4s`, `fill .4s`) live **only** inside
  `@media (prefers-reduced-motion: no-preference)`.
- `.io-ring` = small `--clay` dot; `.io-metric` = big mono `--acid`.

### 3.4 Fallback (JS off · reduced motion · assistive tech)

- **JS off:** no `html.js` class → the dimming rule never applies; all 8 stages + input/output are
  visible at full opacity. The page is complete and readable.
- **Reduced motion:** JS lights every `.stage` immediately (no observer); CSS
  `@media (prefers-reduced-motion: reduce)` additionally forces `.stage { opacity: 1 }` and
  removes transitions.
- **Screen readers:** `<ol class="stage-list sr-only">` lists the 8 labels as `<li>` in order,
  prefaced by the visible h3. The `.sr-only` style must be the clip pattern (position absolute,
  1px clip), **not** `display:none`.

---

## Contract 4 — Build "match report" rows

Three `<article class="report" data-reveal>`, each: `.report-num` (01/02/03), an `<h3>`, a
mono `.tag`, a one/two-sentence description, optional link list, and a `.metric` anchored right.

| # | h3 | Tag | Description (verbatim/traceable) | Anchored metric | Secondary stat |
|---|---|---|---|---|---|
| 01 | GearSync | `Next.js · Discord ecosystem` | Full-stack platform + Discord bot ecosystem for gamers to track, showcase and compare their setups and peripherals. | `LIVE` (caption `deployed ↗`) | — (no numeric exists in docs) |
| 02 | SchemaAdvisor | `Neo4j graph · Claude · zCon Solutions` | An 8-stage pipeline that constrains LLM output with a knowledge graph to cut hallucinated tables, columns and invalid SQL. | `173ms` (caption `schema validation · live PostgreSQL`) | `65 tests · 12 modules` |
| 03 | Kubernetes anomaly detection | `co-author · Dec 2025` | Autoencoder-based framework securing Kubernetes clusters against novel multi-cloud attacks. | `0.90` (caption `ROC-AUC`) | `99% recall on DoS & brute-force` |

- Row 03 also renders the **full paper title** as a subline:
  *"Unsupervised ML-based Anomaly Detection for Containerised Multi-Cloud Environments"*.
- **Links, only these:** row 01 → `https://gear-sync-eight.vercel.app` (label "Live") and
  `https://github.com/vansasuu/GearSync` (label "Repo"). Rows 02/03 have no project URL (none
  exists) — no invented links.
- **Metrics decision (documented):** `173ms`, `0.90` and `65 tests` all render in the big mono
  `.metric` style. `173ms` and `65 tests` are both SchemaAdvisor facts (CONTENT.md), so they share
  row 02; `0.90` sits on row 03. GearSync anchors `LIVE` because WORK.md provides no numeric for
  it — that is its verifiable headline fact.
- `.metric` uses the display-mono size; anchor right on ≥700px, inline under the h3 below 700px.

---

## Contract 5 — Wander / Study / Compete / Next (exact copy)

**Wander (02).** Horizontal strip `.wander-strip` (`display:flex; overflow-x:auto; scroll-snap`)
with `tabindex="0"` so it is keyboard-scrollable. Exactly three items, each clearly a placeholder:

- `01 · [PLACE 01]` — *awaiting Ayush's words*
- `02 · [PLACE 02]` — *awaiting Ayush's words*
- `03 · [PLACE 03]` — *awaiting Ayush's words*

No coordinates are shown (would be invented); dashed `--line` borders and a `.tag` "PLACEHOLDER"
mark each item so it reads composed, not broken.

**Study (03).** Centered, generous vertical space, quietest block. One line only, verbatim
placeholder — **no scripture, no invented quote**:

> `[one line about the Gita — Ayush's words]`

**Compete (04).** Three `.stat` blocks (`.stat` = big mono number + caption):

- `45+` — *players led*
- `TOP 3` — *India · CS:GO*
- `2024–25` — *captaincy · Manipal University Jaipur*

Followed by one line (traceable to CONTENT.md "Striving to improve" + "under pressure"):
*"The habit is improvement under pressure — from captaining 45+ players to a top-3 finish in India."*
No football clichés beyond this (no balls, jerseys, "GOAL!").

**Next (05).** Led line *"Looking for graduate software / AI engineering roles in the UK."*
then contact links in this order: **Email** (`mailto:Ayushwange11@gmail.com`), **CV** (drive URL),
**GitHub** (profile URL), **LeetCode** (profile URL).

**Footer.** Exactly: **`Based in Sheffield · 2026`**.

---

## Contract 6 — Palette, type, texture, favicon

```css
:root {
  color-scheme: dark;

  /* canonical palette (BRIEF.md) */
  --forest: #07130c;              /* page ground                          */
  --moss:   #10231a;              /* raised surfaces                      */
  --bone:   #ece6d6;              /* primary text                         */
  --acid:   #c9ff5a;              /* one loud accent: links, numbers, lit */
  --clay:   #b4633a;              /* secondary accent, sparingly          */
  --line:   rgba(236,230,214,.14);/* hairline borders/dividers            */
  --body:   #c9c4b6;              /* running text colour                  */

  /* type */
  --font-display: ui-serif, Georgia, "Times New Roman", serif;
  --font-mono:    ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  --font-sans:    ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  --fs-display: clamp(2.6rem, 8vw, 6.5rem);
  --fs-h2:      clamp(2rem, 5vw, 3.4rem);
  --fs-h3:      clamp(1.25rem, 2.4vw, 1.6rem);
  --fs-metric:  clamp(2rem, 5vw, 3rem);
}
```

- **Display** (h1, h2, h3): `--font-display`, `--fs-display` for h1, sentence case,
  `line-height: .98`, `letter-spacing: -0.01em`. h2 uses `--fs-h2`, h3 uses `--fs-h3`.
- **Labels** (`.scene-label`, `.mono-line`, `.tag`, `.report-num`, `.season-*`): `--font-mono`,
  11px, `text-transform: uppercase`, `letter-spacing: .22em`, colour `var(--muted)` (derive
  `--muted` as `rgba(201,196,182,.72)`).
- **Body**: `--font-sans`, 17px / line-height 1.65, `max-width: 62ch`, colour `--body`.
- **Derived colours** (glows, rgba overlays) must be built from the six tokens above — no new
  hex values.
- **Texture (all fixed, `pointer-events:none`, `aria-hidden`):**
  1. `.pitch-lines` — pitch markings at **8% opacity** (`rgba(236,230,214,.08)`): a centre
     circle (border), halfway line, and two penalty-box corners, drawn with CSS borders/gradients.
     This is the element JS drifts (see §7).
  2. `.grain` — CSS-only film grain: two `repeating-linear-gradient` cross-hatch layers at ≤1.5%
     alpha, `mix-blend-mode: overlay`. No data-URI, no image.
  3. `.horizon` — fixed full-width 1px line at ~72vh with a faint `--clay`→transparent dusk glow
     above it (radial gradient).
- **Favicon** (exact, URL-encoded `#` → `%23`):

```html
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2307130c'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23c9ff5a'/%3E%3C/svg%3E" />
```

---

## Contract 7 — Motion (exactly these five, all vanilla)

`src/main.js` is a single ES module: no imports, no network, no globals, defensive (missing
nodes → return; zero console errors). First line adds `document.documentElement.classList.add('js')`.
It exposes four module-scoped functions called once on load:

```js
initReveal();       // [data-reveal] → .is-revealed
initSeasonTicker(); // [data-season] ↔ .season-indicator
initPitchDrift();   // scroll → rAF-throttled transform on .pitch-lines
initPipeline();     // .stage → .is-lit
```

**Motion 1 — scroll reveal.** `IntersectionObserver` over `[data-reveal]`
(`{ threshold: 0.15, rootMargin: '0px 0px -8% 0px' }`); on intersect add `.is-revealed` and
`unobserve`. CSS: `html.js [data-reveal]:not(.is-revealed) { opacity: 0; transform: translateY(28px); }`
→ `.is-revealed { opacity: 1; transform: none; }` with a 28px-rise + fade transition (only under
`no-preference`). **Stagger 60ms:** siblings sharing a parent get `transition-delay = siblingIndex * 60ms`,
capped 300ms.

**Motion 2 — season ticker.** Observe each `[data-season]` section (threshold around 0.5 / a
`rootMargin` band near viewport centre); when a scene is current, set
`.season-indicator .season-current` textContent to its `data-season` value ("01"…"05"). The hero's
`.season-range` ("01 — 05") is static and never changes.

**Motion 3 — project-row hover/focus (CSS only, no JS).** On `.report`:
`transform: translateY(-4px)` and `.report-num { color: var(--acid) }` triggered by both
`:hover` and `:focus-within` (so keyboard focus on an inner link matches hover).

**Motion 4 — pitch drift.** One `scroll` listener, rAF-throttled, setting
`transform: translateY(scrollY * -0.08px)` on `.pitch-lines` (slow counter-drift, capped for perf).
No layout thrash; transform only.

**Motion 5 — set-piece lighting.** `IntersectionObserver` over `.stage[data-stage]` (SVG `<g>`);
on intersect add `.is-lit` and `unobserve`. Optional progressive feel: a per-stage
`transition-delay` of `data-stage * 40ms` on `.is-lit`.

**Reduced motion (all five off).** On load, check
`window.matchMedia('(prefers-reduced-motion: reduce)')`; if true: add `.is-revealed` and `.is-lit`
to every target immediately, skip all observers, and skip the pitch-drift listener; also listen for
`change` and re-apply. CSS mirrors this with `@media (prefers-reduced-motion: reduce)` that strips
transitions/transforms.

**JS off.** No `html.js` → no reveal hiding, no stage dimming, no drift, `.season-current`
defaults to "01". The page is complete, legible, and keyboard-navigable with zero JavaScript.

---

## Hard rules (consolidated)

1. **Vanilla only** — HTML + CSS + one ES module. No frameworks, no libraries, no external
   fonts/CDNs/images. The only "image" anywhere is the inline SVG favicon data-URI.
2. **JS off** — every piece of content is visible; reveal/stage hiding is gated behind `html.js`
   and nothing is ever permanently hidden.
3. **`prefers-reduced-motion`** — disables all five motions; content stays static and visible.
4. **Keyboard** — skip link is the first focusable element; `#main` has `tabindex="-1"`;
   every `<a>` shows `:focus-visible { outline: 2px solid var(--acid); outline-offset: 3px; }`;
   hover effects are mirrored via `:focus-within`/`:focus-visible`.
5. **390px composed / 1440px editorial** — single column below 700px; at ≥900px Build uses a
   two-column grid (set-piece left, lede + report rows right); content column max ~1100px centered.
   `.wander-strip` scrolls horizontally (snap) on all widths.
6. **Zero console errors, zero 404s** — all links are the exact URLs above; the favicon is inline
   (no `/favicon.ico` request); no `url()` asset loads.
7. **Every claim traceable** to CONTENT.md / WORK.md; hero line and footer copy come from BRIEF.md.
8. **Placeholders stay marked** — `[PLACE 01…03]`, the Gita line, and the photo slot are visible
   placeholder markers, never replaced with invented content.
9. **No football clichés** beyond the pitch-as-ground texture; no balls, jerseys, or "GOAL!".

---

## Known gaps

- **Travel (Wander), Gita line (Study), photo:** no real content yet — all three render as
  explicitly-marked placeholders until Ayush supplies them.
- **GearSync numeric metric:** none exists in WORK.md, so its match-report anchor is the `LIVE`
  status (documented decision in §4).
- **CV is a Google Drive link** (external); if it 404s at some later date that is a content owner
  fix, not a build fix — the URL is used verbatim from WORK.md.

## Next

- [ ] hub-frontend: write `index.html` + `style.css` to Contracts 1–6 (skeleton, set-piece SVG, palette, texture).
- [ ] hub-engineer: write `src/main.js` to Contract 7 (`initReveal`/`initSeasonTicker`/`initPitchDrift`/`initPipeline`).
- [ ] hub-tester: static-server load with clean console; set-piece lights on scroll; all links resolve;
      five scenes present and populated; 390px/1440px composed; JS-off + reduced-motion pass.
- [ ] Await Ayush: Wander places, the Gita line, and a photo to replace the placeholders.
