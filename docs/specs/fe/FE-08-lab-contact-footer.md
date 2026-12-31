# FE-08 — Lab, learning, contact and footer

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-08-lab-contact-footer` |
| Depends on | FE-07, GH-04, GH-05 (final repo links) |
| Repos touched | this repo |

## Goal

The home is complete: a compact lab selection and a learning row that show breadth without competing with the featured projects, a full lab page with filters, a strong contact close and a finished footer and 404.

## Scope

**In:**

- `LabSection`: up to 6 `LabCard`s (`showOnHome: true`, sorted by `order`): cover, name, one-line summary, stack, links (repo, live/video); hover shows preview if any; reveal entrance (GSAP `Reveal` or CSS `animation-timeline: view()` behind `@supports`).
- `LearningRow`: chips per learning repo (technology + link).
- "Ver todo" link to `/laboratorio` · `/en/lab`.
- `LabScreen` (full page): all lab projects, the non-featured client projects (Ancestral Wisdom Journeys, Sanar Raíces: label "Cliente", demo only, never a code link) and learning repos, filter by technology and group (state in the URL search params so a filtered view can be shared), empty state when a filter has no results.
- `ContactSection`: "Hablemos" with line reveal, primary email button (`MagneticButton`, pointer fine only), LinkedIn, GitHub, CV (es/en) — only fields present in `site.json`. The CV button appears only once the CV version without the phone number exists (P-9); the phone is never shown (D-24).
- `SiteFooter` final content (KB 05 §4) including the link to this repo.
- `not-found.tsx` styled with a link home in the current locale.

**Out:** contact form (backlog #1).

## Tasks

- [ ] 1. Lab card + section + learning row.
- [ ] 2. Lab page with filters (URL state) + tests for filtering.
- [ ] 3. Contact section + magnetic button.
- [ ] 4. Footer + 404.
- [ ] 5. Reduced-motion and mobile checks.
- [ ] 6. Measure.

## Acceptance criteria

- [ ] AC1 — Home shows at most 6 lab cards; the build warns if more than 6 have `showOnHome: true`.
- [ ] AC2 — Lab page filters by technology and group; the URL reflects the filter; reload keeps it; empty state appears for a filter with no results.
- [ ] AC3 — Every lab and learning link resolves (Playwright link check against the content URLs, HEAD requests allowed to fail only with an explicit allow-list).
- [ ] AC4 — Contact shows only confirmed channels; email button opens `mailto:`; magnetic effect absent on touch and reduced motion.
- [ ] AC5 — 404 renders in both locales with a working link home.
- [ ] AC6 — Lighthouse mobile ≥ 90 on home and lab page; Accessibility 100.

## Follow-ups

## Close-out
