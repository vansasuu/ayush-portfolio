# Ayush Portfolio — v2 "Five Seasons"

One-page narrative portfolio for **Ayush Wange** — a story in five scenes
(Build, Wander, Study, Compete, Next) with one interactive set-piece: the
SchemaAdvisor 8-stage pipeline (SVG + CSS + IntersectionObserver only). Static
`index.html` + `style.css` + `src/main.js`. No external fonts, images, CDNs or
libraries.

## Run

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Layout

| Path | What |
|---|---|
| `index.html` | hero + five scenes, inline SVG set-piece, placeholders |
| `style.css` | forest palette, display/mono type, texture, motion + reduced-motion CSS |
| `src/main.js` | reveal, season ticker, pitch drift, set-piece lighting |
| `docs/BRIEF.md` | **binding v2 spec** (structure, palette, motion, hard requirements) |
| `docs/CONTENT.md` | source of truth for all facts |
| `docs/WORK.md` | verified projects + profile links |
| `docs/NOTES.md` | v2 contracts (structure, set-piece geometry, JS contract) |
| `shots/` | screenshots |

## Status

Verification run `2026-12-13` (headless Chrome 159, `python3 -m http.server 8080`).

- [x] Loads over a static server with **zero console errors and zero 404s** —
      no exceptions, no `console.error`, no failed/4xx resource requests.
- [x] **Favicon** is an inline SVG data-URI; no `/favicon.ico` request is made.
- [x] **SchemaAdvisor set-piece** lights all 8 stages in sequence on scroll
      (verified 8/8 lit after full scroll); legible with JS off and under
      `prefers-reduced-motion`.
- [x] **All links present and canonical** — GitHub, LinkedIn, LeetCode, CV
      (Google Drive), GearSync live (`gear-sync-eight.vercel.app`) + repo
      (`github.com/vansasuu/GearSync`), and `mailto:Ayushwange11@gmail.com`.
      No invented URLs. Reachability: GitHub/Drive/Vercel `200`; LinkedIn `999`
      and LeetCode `403` are bot-blocks (URLs are verbatim from `WORK.md`), not
      broken links.
- [x] **Five scenes present** (Build, Wander, Study, Compete, Next) and
      populated strictly from `CONTENT.md`/`WORK.md` — no invented facts.
- [x] Wander `[PLACE 01–03]` and the Gita line
      `[one line about the Gita — Ayush's words]` are clearly marked.
- [x] **Photo placeholder** — a marked `[add a photo of you]` slot renders in
      Build (`.photo-slot`, dashed frame, `photo · portrait` tag) and is empty of
      invented imagery, per `BRIEF.md` (non-negotiable 5), `NOTES.md` Contract 2
      (no photo in the hero), hard rule 8 and Known gaps.
- [x] **Hero** — `I build things that hold up under pressure.` is the largest
      type on the page; name/role line and GitHub · LinkedIn · LeetCode · CV
      links sit beneath it.
- [x] **390px** composed — no horizontal overflow; Wander strip scrolls within
      itself.
- [x] **1440px** editorial — no horizontal overflow; Build uses the two-column
      set-piece/report layout; content column capped ~1100px.
- [x] **Keyboard** — skip link is first focusable and targets `#main`
      (`tabindex="-1"`); visible `:focus-visible` outline; skip link becomes
      visible on focus.
- [x] **`prefers-reduced-motion`** — all motion disabled; every `[data-reveal]`
      revealed and every `.stage` lit immediately; nothing stays opacity-hidden.
- [x] **JS off** — no `html.js` class, so no reveal-hiding or stage dimming;
      full content is readable with zero JavaScript.

### Known gaps (from docs/NOTES.md)

- **Photo placeholder** — rendered in Build; awaiting a real portrait from Ayush
  (no `<img>`, no invented photo).
- **Wander places, Gita line** — real content pending from Ayush; render as
  marked placeholders.
- **GearSync numeric metric** — none in `WORK.md`, so its anchor is the `LIVE`
  status (documented decision).
- **CV is a Google Drive link** — external; a future 404 there is a content
  fix, not a build fix.
