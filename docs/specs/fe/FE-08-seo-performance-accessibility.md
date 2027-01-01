# FE-08 — SEO, performance and accessibility

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-08-seo-performance-accessibility` |
| Depends on | FE-07 |
| Repos touched | this repo |

## Goal

The finished site is easy to find, fast and usable by everyone, measured against the budget of [`../../context/knowledge-base/08-seo-y-rendimiento.md`](../../context/knowledge-base/08-seo-y-rendimiento.md) and kept that way by CI.

## Scope

**In:** everything in [`../../context/seo.md`](../../context/seo.md) (titles, sitemap, robots, structured data, social images); Lighthouse in CI with the budgets as limits; review at every width and in Chrome, Edge, Firefox and Safari (WebKit); keyboard and screen reader walk-through; reading both languages with Steven; removal of unused code and packages.
**Out:** new features.

## Tasks

- [ ] 1. Metadata, sitemap, robots and structured data.
- [ ] 2. Social images.
- [ ] 3. Lighthouse in CI.
- [ ] 4. Accessibility review and fixes.
- [ ] 5. Widths and browsers.
- [ ] 6. Texts with Steven.
- [ ] 7. Clean-up.

## Acceptance criteria

- [ ] AC1 — Lighthouse: SEO 100 and Accessibility 100 on the home and two project pages, in both languages; Performance ≥ 90 on phones and ≥ 95 on desktop.
- [ ] AC2 — The sitemap lists every page in both languages; structured data has no errors.
- [ ] AC3 — Each page has its social image of 1200 × 630.
- [ ] AC4 — Keyboard and NVDA walk-throughs end without blockers.
- [ ] AC5 — No overflow or overlapping text at 360, 390, 768, 1024, 1280, 1440 and 1920 px.
- [ ] AC6 — Steven approves the texts in both languages.

## Follow-ups

## Close-out
