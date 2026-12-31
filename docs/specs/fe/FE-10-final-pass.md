# FE-10 — Final pass

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-10-final-pass` |
| Depends on | FE-09 |
| Repos touched | this repo |

## Goal

The whole site meets every budget of knowledge base 08 and every rule of DESIGN.md, enforced by CI from now on: performance, accessibility, responsive behaviour at every width, cross-browser behaviour, copy in both languages, and a design review against the banned "AI look".

## Scope

**In:**

- Lighthouse CI job in GitHub Actions with assertions = KB 08 §2–§3 budgets (home, a case, lab page; mobile and desktop presets).
- Accessibility audit: keyboard walk-through of every page, screen reader smoke test (NVDA on Windows) of home and one case, contrast check of every text on every project accent, in both colour schemes.
- Responsive review at 360, 390, 768, 1024, 1280, 1440, 1920 px, in dark and light.
- Cross-browser: Chrome, Edge, Firefox, Safari (iOS Safari through a real iPhone or BrowserStack free tier if available; otherwise WebKit in Playwright) — motion, video, fonts, sequence.
- Copy review es/en with Steven (tone of KB 02 §7; no generic words; no typos).
- Design review against DESIGN.md §4 and `web-design-guidelines`.
- CSP tightened (nonces) if feasible without breaking static generation; otherwise documented why not.
- Remove anything unused (dead code, unused messages keys, unused icons, unused dependencies — `npx knip` or equivalent once).

**Out:** new features.

## Tasks

- [ ] 1. Lighthouse CI config + job.
- [ ] 2. Accessibility audit and fixes.
- [ ] 3. Responsive and cross-browser review and fixes.
- [ ] 4. Copy review.
- [ ] 5. Design review.
- [ ] 6. CSP.
- [ ] 7. Cleanup.

## Acceptance criteria

- [ ] AC1 — Lighthouse CI passes in GitHub Actions with the budgets as assertions (job link in close-out).
- [ ] AC2 — Keyboard-only and NVDA walk-throughs complete with no blocker (notes in close-out).
- [ ] AC3 — No horizontal overflow and no overlapping text at any of the listed widths (screenshots set).
- [ ] AC4 — Works in the four browsers listed (checklist with versions).
- [ ] AC5 — Steven approves the copy in both languages.
- [ ] AC6 — Design review checklist (DESIGN.md §4) signed by Steven.
- [ ] AC7 — No unused dependency or export reported by the cleanup tool.

## Follow-ups

## Close-out
