# FE-05 — Project gallery

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-05-project-gallery` |
| Depends on | FE-04, AS-02 (previews; posters-only fallback allowed with a follow-up) |
| Repos touched | this repo |

## Goal

The centrepiece: the six featured projects pass horizontally as full-screen chapters while the section stays pinned — giant parallax names, real previews in device frames that play only when centred, colours that blend from project to project, a clickable chapter indicator — and on mobile and reduced motion they become stacked chapters that read just as well. Everything comes from `content/`.

## Scope

**In:**

- `ProjectGallery` (client wrapper, motion.md §6) around server-rendered `ProjectChapter`s (ordered list markup).
- `ProjectChapter`: number/total, group badge, status badge, giant name, tagline, summary, `DeviceFrame` (laptop/phone) with `PreviewVideo`, `TechList` (max 8 + "+N"), buttons from data: **Ver caso** (link to the case; until FE-06 the route renders a placeholder), **Ver demo** / **Ver video** (`DemoButton` by `demo.kind`; video opens `VideoDialog` with the YouTube-nocookie embed loaded on open), **Código** (only if `links.repo`).
- Unblock chapter: architecture preview (`preview.kind = architecture`) — a static SVG of its layers until FE-06 animates it.
- Section intro title ("Proyectos") moving left as the first chapter arrives.
- Accent blending between chapters (CSS variables on the section).
- `ChapterIndicator` (`01 / 06 · Name`, progress bar, click to jump).
- Keyboard: focus into an off-screen chapter scrolls it to centre.
- Mobile/tablet stacked variant; reduced-motion variant (posters with play buttons).

**Out:** case study pages (FE-06).

## Tasks

- [ ] 1. Chapter markup + view model (`toChapterViewModel`) + tests for button rules (live/video/none, repo null).
- [ ] 2. Device frames (CSS, no images) for laptop and phone.
- [ ] 3. `PreviewVideo` (lazy source, play/pause by visibility, poster).
- [ ] 4. `VideoDialog` (Radix dialog, focus trap, Escape closes, embed loads on open).
- [ ] 5. Horizontal pin + chapter inner motion with `containerAnimation`.
- [ ] 6. Accent blending.
- [ ] 7. Indicator + jump + keyboard focus handling.
- [ ] 8. Mobile and reduced-motion variants.
- [ ] 9. Measure.

## Acceptance criteria

- [ ] AC1 — Desktop: the section pins, chapters move horizontally with the scroll, inner motion of KB 06 §2.3 visible (screen recording vs storyboard).
- [ ] AC2 — Only the centred chapter's video plays (DevTools Media panel); previews load only when within one viewport (network waterfall).
- [ ] AC3 — Button rules: AskAI shows Ver video, Asdeoccidente shows Ver demo, client projects (Asdeoccidente, Ecuestriando) and any project with `links.repo: null` show no Código (unit tests + visual check).
- [ ] AC4 — Indicator click jumps to the right chapter; Tab through all chapter buttons keeps the focused chapter on screen.
- [ ] AC5 — Adding a seventh featured project in content (temporary fixture) adds a chapter with no code change; removing it restores six.
- [ ] AC6 — Mobile 390 px: stacked chapters, no horizontal scroll anywhere (`document.documentElement.scrollWidth === innerWidth`).
- [ ] AC7 — Reduced motion: stacked, no autoplay, posters with play buttons (Playwright).
- [ ] AC8 — Lighthouse mobile ≥ 90 on the home; no new CLS.
- [ ] AC9 — In light mode, each chapter uses its `theme.light` colours; switching the theme in the middle of the gallery repaints the current colours at once, with no jump in the scroll position (recording).

## Performance and accessibility

Video dialog accessible (labelled, focus returns to the button on close). Record the bytes loaded after scrolling the whole gallery.

## Follow-ups

## Close-out
