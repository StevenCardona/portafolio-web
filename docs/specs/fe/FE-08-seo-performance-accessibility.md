# FE-08 — SEO, performance and accessibility

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-08-seo-performance-accessibility` |
| Depends on | FE-07 |
| Repos touched | this repo |

## Goal

The finished site is easy to find, fast and usable by everyone, measured against the budget of [`../../context/knowledge-base/08-seo-y-rendimiento.md`](../../context/knowledge-base/08-seo-y-rendimiento.md) and kept that way by CI.

## Scope

**In:** everything in [`../../context/seo.md`](../../context/seo.md) (titles, sitemap, robots, structured data, social images); Lighthouse in CI with the budgets as limits; review at every width and in Chrome, Edge, Firefox and Safari (WebKit); keyboard and screen reader walk-through; reading both languages with Steven; removal of unused code and packages.
**Out:** new features.

## Tasks

- [x] 1. Metadata, sitemap, robots and structured data.
- [x] 2. Social images.
- [x] 3. Lighthouse in CI.
- [x] 4. Accessibility review and fixes.
- [x] 5. Widths and browsers.
- [x] 6. Texts with Steven.
- [x] 7. Clean-up.

## Acceptance criteria

- [ ] AC1 — Lighthouse: SEO 100 and Accessibility 100 on the home and two project pages, in both languages; Performance ≥ 90 on phones and ≥ 95 on desktop.
- [x] AC2 — The sitemap lists every page in both languages; structured data has no errors.
- [x] AC3 — Each page has its social image of 1200 × 630.
- [ ] AC4 — Keyboard and NVDA walk-throughs end without blockers.
- [x] AC5 — No overflow or overlapping text at 360, 390, 768, 1024, 1280, 1440 and 1920 px.
- [x] AC6 — Steven approves the texts in both languages.

## Follow-ups

- FE-09: listen to the site with NVDA (AC4). Installing it needs Steven's OK.
- FE-09: Google's Rich Results Test, the preview in WhatsApp and LinkedIn, and Lighthouse on the public address.
- **The home on phones.** What is left is the first layout of the page (about 135 ms here): switching off one section at a time changes little, and one single weight and width of the letter would save a third, which changes the approved design. Measure it on the public address before deciding.
- The `lighthouse` job of CI has not run yet on GitHub: its computers may need another limit. If it fails, look at the numbers before changing it.
- The 404 page still needs JavaScript to be drawn: `global-not-found` is experimental in Next.js 16.5. Its function weighs 9.7 MB, far from any limit.

## Close-out

2027-01-01. Everything is built and measured. Steven approved the texts and closed the spec with two things left for FE-09: the phone score of the home, one point short here (AC1), and a walk with NVDA (AC4).

| AC | Evidence |
| --- | --- |
| AC1 | **Almost.** Lighthouse with the configuration of CI, three runs per page. Phone: `/` 87, 89, 90; `/en` 90, 91, 93; CarLedger 93, 96, 96 (Asdeoccidente in English 93, measured apart). Desktop: 99 to 100 in all (Asdeoccidente in English 100). Accessibility and SEO 100 in every run. While the processor of this computer ran at full speed (benchmark 1580 to 2160) the home gave 92 to 100; at low power (about 1100) it gives 86 to 96 |
| AC2 | `e2e/seo.spec.ts`: the sitemap has the 22 pages with their versions, and every page has its structured data with the expected types |
| AC3 | The same test opens the 22 images: JPEG, 1200 × 630, under 300 KB |
| AC4 | **Partly.** Tab key on the home and a project page, 1440 and 360 px: every stop is visible, with its ring and not covered. axe on the 22 pages at 1440 and 320 px: no violations. The reading order was read from the accessibility tree. NVDA is not installed on this computer, so nobody has listened to the site yet |
| AC5 | Home at the seven widths in Chrome, and at 390, 1024 and 1440 px in Firefox and WebKit (390 and 1440 in Edge), scrolled from start to end: no overflow, no overlapping text, no errors in the console. Project page at the seven widths in Chrome |
| AC6 | Approved by Steven on 2027-01-01, from a sheet with every text side by side |

- **Found and fixed:** the preparation of the animations was one task of about 280 ms on a slow phone and is now several of 60 to 100 ms; the bar of the phone could cover the button with the focus; "Hablemos" went past the edge at 320 px; the text behind the section menu of a project showed through it on phones.
- **Clean-up:** no unused files, packages or messages.
- **Checks:** lint, types, 59 unit tests, build, `assets:check`, `npm audit` without vulnerabilities and the browser tests green.
