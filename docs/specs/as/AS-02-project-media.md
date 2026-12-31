# AS-02 — Project media

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/as-02-project-media` |
| Depends on | AS-01 (same ffmpeg commands); each project runnable locally |
| Repos touched | this repo (media); the featured repos' `docs/media/` (README screenshots) |

## Goal

Every featured project has real, optimised media: a 6–10 s preview loop with poster, a cover, 3–6 screenshots for its case study, and — for projects with `demo: video` — a full demo video online. The same screenshots fill the README slots left by GH-02/GH-03.

## Scope

**In:**

| Project | Preview | Screenshots | Full demo video |
| --- | --- | --- | --- |
| CarLedger | Card photo → read data → vehicle with due dates (laptop) | 4–6 | Yes (YouTube unlisted) |
| AskAI | Question → visible steps → streamed answer (laptop) | 4–6 | Yes |
| PrepWise | Paste offer → parameters → question → feedback (laptop) | 4–6 | Yes |
| Asdeoccidente | Scroll home + inner page (laptop + phone) | 3–4 | No (live) |
| Ecuestriando | Scroll home (phone + laptop) | 3–4 | No (live) |
| Unblock | — (architecture diagram, FE-06) | 0–2 (design docs) | No |
| Lab and non-featured clients (KB 03 §3, §3.1) | Optional short hover clip if the app is visual | 1 cover each (1440 × 900), also used as its README image | No |

Recordings with Playwright `recordVideo` where the flow is scriptable (repeatable; scripts in the scratchpad), OBS otherwise; seed/demo data only; transcoding per pipeline §5; covers and screenshots per pipeline §4, all with ffmpeg; files saved in `public/media/projects/<slug>/`; a `public/media/projects/media.md` list with every file, its alt text (es/en) and the demo video URL. FE-02 turns that list into the `project.json` fields (D-28: no site code in phase 1).
**Out:** AI-generated screens (never); ambient images unless Steven provides them; narration editing beyond a simple cut.

## Decisions

- Running the .NET products locally needs their databases (Neon dev branches) and, for AskAI, the GPU models. Recording happens on Steven's machine with his `.env` files; the agent never prints or copies them.
- Full demo videos are recorded by Steven (his voice optional) following a 60–120 s script the agent writes per project; uploaded by Steven.

## Tasks

- [ ] 1. Recording scripts (Playwright) per product: clicks, waits, window size; demo data checklist (no real names, plates, IDs).
- [ ] 2. Run each project from its repo (README instructions — this also validates GH-02/GH-03 instructions).
- [ ] 3. Record previews; cut seamless loops; transcode MP4 + WebM; posters.
- [ ] 4. Screenshots (desktop 1440 × 900, mobile 390 × 844); AVIF; alt texts (es/en) in `media.md`.
- [ ] 5. Demo video scripts → Steven records and uploads → URLs in `media.md`.
- [ ] 6. Pick one hero screenshot per repo for its README; it is copied into the repo's `docs/media/` in GH-03 (with the README work).
- [ ] 7. Weight check of every file against the budget (`du`/`ffprobe` report in the close-out).

## Acceptance criteria

- [ ] AC1 — Each featured project (except Unblock) has `preview.mp4`, `preview.webm`, `preview-poster.avif`, `cover.avif` and the agreed screenshots, within the weights below (report in the close-out).
- [ ] AC2 — Previews loop without a visible jump (checked in the browser).
- [ ] AC3 — No recording or screenshot shows personal data, real documents or secrets (Steven reviews each file; recorded in close-out).
- [ ] AC4 — CarLedger, AskAI and PrepWise have a working demo video URL in `media.md`.
- [ ] AC5 — One README screenshot chosen per featured repo (published in GH-03).

## Performance and accessibility

Each preview ≤ 1.5 MB per format; screenshots ≤ 150 KB; every screenshot has meaningful alt text in both languages.

## Follow-ups

## Close-out
