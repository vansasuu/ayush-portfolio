# Portfolio: top 3 improvements (proposals, not built)

Written 2026-12-15 by Ryan after a read of `index.html`, `docs/WORK.md` and `docs/NOTES.md`.
Audience the site has to win: UK graduate software / AI recruiters and hiring engineers.
Ordered by impact per hour.

## 1. Turn the three lead projects into short case studies (highest impact)

**Now:** GearSync, SchemaAdvisor and the Kubernetes paper each get one line plus a stat.
GearSync has no number at all, and none of the three says what *you* did or decided.
"More work" rows are one-liners with no stack. A reviewer skimming for 30 seconds sees
claims, not evidence.

**Proposal:** an expandable row per lead project (no new page), four short lines each:
problem → what I built (my part) → one hard decision and why → result with evidence
(metric, test count, live link, paper). Add the stack as tags on the "More work" rows.
SchemaAdvisor already has the best material (8-stage pipeline, 173 ms, 65 tests); GearSync
needs a real number (users, Discord servers, setups tracked, uptime) — **Ayush to supply;
nothing gets invented.**

**Effort:** ~½ day: 2–3 h writing with Ayush's numbers, 1–2 h for the expand/collapse
markup in the existing row style. Low risk.

## 2. Recruiter-ready polish: education, link previews, availability

**Now:** the "Study" section is only the Gita line, and the site never says MSc Advanced
Computer Science at Sheffield (it's in `WORK.md`, not on the page). There are no Open Graph
/ Twitter card tags, so a link pasted into LinkedIn or Slack shows no image or summary.
"Next" says what you want but not when you're available or your right-to-work status.

**Proposal:**
- Study: one line under the quote: MSc Advanced Computer Science, University of Sheffield
  (+ Manipal degree and years). Keep the quote.
- Add `og:title`, `og:description`, `og:image` (a 1200×630 card from the hero) and
  `twitter:card` tags.
- Next: "Available from <month year> · <visa / right-to-work line>": **Ayush to confirm
  both**; both are common recruiter filters.

**Effort:** ~2–3 h including the OG image. Very low risk, no layout change.

## 3. "Ask about my work": a small Claude-powered chat

**Why:** the site says "AI engineer". A chat that answers questions about your projects,
strictly from your own docs, shows it instead of saying it, and it gives recruiters a
quick way to find what they need ("has he used Kubernetes?", "what was his part in SchemaAdvisor?").

**Shape:**
- Chat box in the "Next" section, 3 suggested questions, answers ≤ 80 words, each with a
  link to the project it came from.
- Grounded on a single facts file built from `WORK.md` / `CONTENT.md`; refuses anything
  outside it ("I don't know, email Ayush"). No invented facts, which is the same idea as
  SchemaAdvisor.
- GitHub Pages is static, so the API key can't ship in the page: a tiny Cloudflare Worker
  proxy (free tier) holds it, with a per-IP rate limit, a max-token cap and a daily spend cap.
  Model: `claude-haiku-5-5` (fast, cheap); expect pennies a month at portfolio traffic.

**Effort:** ~1–1.5 days: facts file 2 h, Worker + limits 3–4 h, UI in the site style 2–3 h,
testing tricky questions 1–2 h. Medium risk (abuse/cost, wrong answers), mitigated by the
caps and a fixed facts file. Do this after 1 and 2: the chat is only as good as the
write-ups it answers from.

## Needs from Ayush before building

1. GearSync numbers (and anything measurable for the other lead projects).
2. Degree details for the Study line; availability date and right-to-work wording.
3. Go/no-go on a Cloudflare account + Anthropic API key for proposal 3.
