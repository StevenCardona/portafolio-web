# FE-07 — Career, studies and contact

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-07-career-studies-contact` |
| Depends on | FE-06 |
| Repos touched | this repo |

## Goal

The home is complete, from the night of the hero to the dawn of "Hablemos", over one continuous background.

## Scope

**In:** `CareerSection` grouped by company, with dates and computed time, and a line that draws with the scroll; `StudiesSection` with education and certificate cards; `ContactSection` with email, WhatsApp, LinkedIn, GitHub and both CVs; the background of the whole page checked join by join.
**Out:** contact form.

## Tasks

- [ ] 1. Grouping by company and time computation, with unit tests.
- [ ] 2. Career.
- [ ] 3. Studies and certificates.
- [ ] 4. Contact.
- [ ] 5. Continuous background over the whole home (`Scenery`, moved here from FE-03: the hero does not use it).
- [ ] 6. Phone and reduced motion; measure.

## Acceptance criteria

- [ ] AC1 — Consecutive roles in one company share one line; dates and time are right in both languages (test).
- [ ] AC2 — A new role or certificate needs only data.
- [ ] AC3 — Both CVs download; WhatsApp and email open with the right address (Playwright).
- [ ] AC4 — No visible cut between sections and no empty space over a third of the screen (captures at 1440 and 390 px).
- [ ] AC5 — Text over the pictures passes AA contrast.
- [ ] AC6 — Lighthouse mobile ≥ 90 on the complete home.

## Follow-ups

## Close-out
