# DIRECTION — v2, after auditing 28 Awwwards portfolios

Method: fetched each site's HTML (28 of 31; viki-studio, fineacts and griflan-labs refused),
then read title/meta, headline copy, section count, canvas usage, font stacks, palette and
motion libraries. Canvas-led sites can't be judged visually from HTML — noted where relevant.

## What the best ones actually have in common

| Pattern | Evidence |
|---|---|
| **A statement, not a job title, as the hero** | "We shape how brands look, move, and show up" (Studio Finity) · "Great Design is a Force of Nature™" (Wolf&Whale) · "I evolve where design meets technology" (Muhammad Saad) · "Aus Geschichten werden Klangwelten" (Dominik Kostolnik) |
| **One metaphor the whole site obeys** | "a small research facility that keeps Georgi Valkov on file… walk the corridors" · "Kerago… a living constellation" · "Step inside my mind" |
| **Type scale with a cliff** | 164px (11 Production), 120px (Finity), 96px (Paragon) display type against 13–15px mono labels. No middle ground. |
| **2–3 colours, one of them loud** | off-white + near-black + a single accent: `#9cf59c`, `#ffc233`, `#DFFF57`, `#e6fe7f`, `#ffff1f`, `#00FFFF`. Acid greens and yellows dominate personal sites. |
| **Editorial rhythm, not cards** | 8–15 `<section>` blocks on studio sites, 2–6 on personal ones; almost no card grids, plenty of full-bleed image/statement blocks. |
| **One motion idea, repeated** | GSAP + Lenis on most (Chetwoods, Wolf&Whale, Cody Brown, Andrey Ubeyvolk); a few lean on Three.js (Georgi, niceunderground, ZUI_OS, Quang). |
| **The person is present** | first person, a face, a place, a practice — even the studios write "we" like a person. |

## What that means for Ayush

The current v1 fails the first test: it is a *football-themed resume*, not a concept. v2 should
be **"seasons of a person"** — the pitch is the ground, the forest is time, and the page moves
through chapters rather than listing sections.

### Copy spine

- Hero: a statement, e.g. **"I build things that hold up under pressure."**
  Name and role small, mono, underneath. (Football → pressure → systems that survive it.)
- The metaphor stays literal but quiet: pitch markings at low opacity, a horizon at dusk,
  grain, and a season counter that advances as you scroll.
- Chapters, numbered like a season:

| # | Chapter | Contents |
|---|---|---|
| 01 | **Build** | GearSync (live), SchemaAdvisor, the Kubernetes paper |
| 02 | **Wander** | travel — waiting on Ayush's places |
| 03 | **Study** | the Gita — one line from Ayush, nothing invented |
| 04 | **Compete** | captaincy, esports, the habit of improving |
| 05 | **Next** | contact, CV, GitHub, LeetCode |

### Design tokens

```
--forest   #07130c   page
--moss     #10231a   raised surfaces
--bone     #ece6d6   primary text
--acid     #c9ff5a   one loud accent (links, numbers, hover)
--clay     #b4633a   secondary accent, used sparingly
--line     rgba(236,230,214,0.14)
```

- Display: system serif (`ui-serif, Georgia, "Times New Roman"`) at `clamp(2.6rem, 8vw, 6.5rem)`,
  tight leading, sentence case.
- Labels: `ui-monospace` 11–12px, uppercase, 0.22em tracking.
- Body: system sans, 16–18px, max 62ch, colour `#c9c4b6`.
- No external fonts. No libraries.

### Motion (vanilla, cheap)

1. Scroll reveals with `IntersectionObserver`, 28px rise + fade, staggered 60ms.
2. A sticky "season" indicator in the margin that ticks 01→05.
3. One hover idea: project rows lift and shift their number to acid on hover.
4. Pitch lines drift slowly with `transform: translateY` tied to scroll (rAF-throttled).
5. `prefers-reduced-motion`: everything static, no observers.

### Rules

- Every claim traceable to `CONTENT.md` / `WORK.md`.
- No football clichés beyond the ground itself: no balls, no jerseys, no "GOAL!".
- One question per section answered; no section without a sentence of Ayush's own.
- Mobile first: 390px must feel composed, not stacked leftovers.

## Site-by-site notes (for reference)

- **Georgi Valkov** — fiction as navigation; canvas; one colour.
- **Studio Finity** — huge Suisse grotesque statement, Next.js, near-monochrome.
- **Wolf&Whale** — "Force of Nature™"; GSAP + Three + Webflow; the metaphor is the brand.
- **11 Production** — 164px type, orange accent, Lenis; almost no sections, pure statement.
- **Muhammad Saad** — "I evolve where design meets technology"; Next.js; restrained.
- **Baptiste Bouault** — AI engineer/CTO; five case studies; Graviton serif; yellow on navy.
- **ZUI_OS** — SYS.PORTFOLIO framing, Three.js, acid green; product designer.
- **Krupowies** — AI/ML engineer; system-ui; quiet off-white; proof that calm works.
- **Andrey Ubeyvolk** — Impact display, Nuxt + Lenis, concept-first.
- **Pradyumna** — designer/dev, GSAP + Three + Next, cream/near-black.
