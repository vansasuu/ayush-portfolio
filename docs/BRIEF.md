# BRIEF — v2 (approved 2026-12-13)

Rebuild `ayush-portfolio` from the current v1 into **"Five Seasons"**, a one-page narrative
portfolio. v1 is a football-themed resume; v2 is a story about a person, with one interactive
set-piece that proves he ships real systems.

Audience: UK graduate software / AI engineering recruiters who skim for 30 seconds.
Job: be remembered, then be checkable. Every claim traceable to `CONTENT.md` or `WORK.md`.

## Hero

- Display statement (largest type on the page): **"I build things that hold up under pressure."**
- Beneath, small mono: `AYUSH WANGE · SOFTWARE & AI ENGINEER · SHEFFIELD`
- Links: GitHub · LinkedIn · LeetCode · CV (from WORK.md). No phone.
- Scroll cue + season counter `01 — 05`.

## Scenes (in order)

**01 — BUILD.** The attention moment. A scroll-driven diagram of SchemaAdvisor:
natural language → 8-stage pipeline → validated PostgreSQL `173 ms`.
Stages: ① parse requirement ② map to taxonomy ③ order tables ④ break cycles
⑤ GraphRAG retrieve ⑥ constrain LLM ⑦ validate live ⑧ emit schema.
Then three "match report" rows: GearSync (live link, Next.js + Discord ecosystem),
SchemaAdvisor (above), the K8s anomaly-detection paper (`0.90 ROC-AUC`, `99% recall`).
Big mono metrics anchored right: `173ms`, `0.90`, `65 tests`.

**02 — WANDER.** Horizontal strip of places with coordinates and one line each.
No real content yet → render 3 clearly-marked placeholders: `[PLACE 01]` with
"awaiting Ayush's words". Must look composed, not broken.

**03 — STUDY.** The quietest block. One line, centered, generous space.
Placeholder: `[one line about the Gita — Ayush's words]`. Do not write scripture.

**04 — COMPETE.** Stat block: `45+` players led, `TOP 3 · INDIA` (CS:GO),
`2024–25` captaincy, Manipal University Jaipur. Short line on improving under pressure.

**05 — NEXT.** Invitation + contact: email, CV, GitHub, LeetCode. Footer with
`Based in Sheffield · 2026`.

## Visual system

```
--forest #07130c  --moss #10231a  --bone #ece6d6
--acid   #c9ff5a  --clay #b4633a  --line rgba(236,230,214,.14)
```
- Display: system serif (`ui-serif, Georgia, "Times New Roman"`), `clamp(2.6rem, 8vw, 6.5rem)`,
  line-height .98, sentence case.
- Labels: `ui-monospace`, 11px, uppercase, .22em tracking.
- Body: system sans 17px/1.65, max 62ch, `#c9c4b6`.
- Texture: pitch markings at 8% opacity, film grain (CSS only), fixed horizon.
- No external fonts, images, CDNs or libraries.

## Motion (exactly these)

1. Scroll reveal: 28px rise + fade, 60ms stagger, `IntersectionObserver`.
2. Season counter ticks 01→05 in the margin as scenes enter.
3. Project rows: number shifts to acid, row lifts 4px on hover/focus.
4. Pitch lines drift with scroll via one rAF-throttled transform.
5. Set-piece stages light up in sequence as they enter the viewport.
All disabled under `prefers-reduced-motion`; with JS off the page is complete and readable.

## Hard requirements

- The set-piece is mandatory; it may be SVG + CSS + IntersectionObserver only.
- Keyboard path through everything; visible focus; skip link.
- 390px must look composed; 1440px must feel editorial, not stretched.
- Zero console errors, zero 404s, no layout shift.
- Placeholders stay visibly marked — never invent travel, scripture or photos.
- Keep the existing favicon approach (inline SVG data URI).
