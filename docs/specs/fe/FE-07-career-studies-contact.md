# FE-07 — Career, studies and contact

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/fe-07-career-studies-contact` |
| Depends on | FE-06 |
| Repos touched | this repo |

## Goal

The home is complete, from the night of the hero to the dawn of "Hablemos", over one continuous background.

## Scope

**In:** `CareerSection` grouped by company, with dates and computed time, and a line that draws with the scroll; `StudiesSection` with education and certificate cards; `ContactSection` with email, WhatsApp, LinkedIn, GitHub and both CVs; the background of the whole page checked join by join.
**Out:** contact form.

## Tasks

- [x] 1. Grouping by company and time computation, with unit tests.
- [x] 2. Career.
- [x] 3. Studies and certificates.
- [x] 4. Contact.
- [x] 5. Continuous background over the whole home (`Scenery`, moved here from FE-03: the hero does not use it).
- [x] 6. Phone and reduced motion; measure.

## Acceptance criteria

- [x] AC1 — Consecutive roles in one company share one line; dates and time are right in both languages (test).
- [x] AC2 — A new role or certificate needs only data.
- [x] AC3 — Both CVs download; WhatsApp and email open with the right address (Playwright).
- [x] AC4 — No visible cut between sections and no empty space over a third of the screen (captures at 1440 and 390 px).
- [x] AC5 — Text over the pictures passes AA contrast.
- [x] AC6 — Lighthouse mobile ≥ 90 on the complete home.

## Follow-ups

- Certificate files: Steven adds them later. Each card becomes a link when `file` has a value in `content/documents.json`.
- FE-09: the time in the current role is counted until the last build. Decide whether the site is built once a month on its own.
- FE-08: on a phone with CPU ÷ 4, the preparation of the motion right after the load is still one task of about 320 ms.

## Close-out

2027-01-01. The home is complete, from the night of the hero to the dawn of "Hablemos".

| AC | Evidence |
| --- | --- |
| AC1 | Unit tests of `countMonths` and `getCompanyPeriod`, and browser tests in both languages: one article and one line per company, with its dates and its time |
| AC2 | A temporary role and a temporary certificate added only in `content/`: the role joined its company and its time, and the card became a link. Removed afterwards |
| AC3 | Browser test, desktop and phone: both CVs download with their name; email and WhatsApp have the right address |
| AC4 | Captures of the six joins at 1440 and 390 px. The end of the hero was lighter than the gallery and now ends in the colour of the page |
| AC5 | Contrast measured on the real pixels behind 194 texts of the home, at 1440 and 390 px, and 63 of a project page: none below AA |
| AC6 | Lighthouse mobile without graphics card: 91, 100 and 96 in Spanish, 97 and 99 in English, CarLedger 99; accessibility, best practices and SEO 100; LCP 1.2 s; CLS 0; 524 KB |

- **Also checked** at 360, 820, 1366 × 650 and 1890 px, in both languages, and with reduced motion: no overflow and no errors in the console.
- **Different from the wireframe:** the certificates have no link until their file exists, and go two by two on tablets. The studies use a lighter grey.
- **Checks:** lint, types, 59 unit tests, build, `assets:check` and 150 browser tests green (4 desktop-only tests are skipped on phones).
