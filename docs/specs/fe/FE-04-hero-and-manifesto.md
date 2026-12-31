# FE-04 — Hero and manifesto

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-04-hero-and-manifesto` |
| Depends on | FE-02, FE-03, AS-01 (real frames; placeholder frames allowed with a follow-up to swap) |
| Repos touched | this repo |

## Goal

The opening of the site works exactly as the storyboard says: the name arrives letter by letter, the object opens into four labelled layers as you scroll, the closing line appears, the canvas closes in a circle onto the manifesto, whose words light up and whose three stats count up — on desktop, mobile and reduced motion, within budget.

## Scope

**In:**

- `HeroSection` (server markup: name, role, tagline, poster `<img>`, four layer labels and the closing line as DOM, scroll hint) + `HeroSequence` (client: `ScrollSequence` + hero timeline driven by `hero.json` beats).
- Beats of KB 06 §2.1: title exit 10–20 %, labels with SVG leader lines drawing in at their beats and sides, closing line 85–95 %, circle clip reveal 95–100 %.
- Mobile variant (KB 06 §3): lighter sequence, ~200 vh, labels below the object one at a time.
- The hero is a dark stage in both colour schemes (`.stage-dark`, D-26); in light mode the circle reveal opens onto the light manifesto.
- `ManifestoSection` + `WordReveal` (pinned ~150 vh) + three `StatCounter`s from `getSiteStats()` with localized labels.
- Reduced motion: final image + all labels visible; manifesto fully visible; stats show final values.
- Remove FE-02's debug listing.

**Out:** other sections.

## Tasks

- [ ] 1. Hero markup (semantic: `<h1>` name; labels as a list) and messages keys.
- [ ] 2. Hero timeline from `hero.json` (beats, sides, closing line).
- [ ] 3. Leader lines (SVG stroke animation).
- [ ] 4. Circle reveal transition into the manifesto.
- [ ] 5. Mobile variant.
- [ ] 6. Manifesto + stats.
- [ ] 7. Reduced-motion branches; Playwright assertions for them.
- [ ] 8. Tune beats with Steven in the browser (each change goes to `hero.json`, not code).
- [ ] 9. Measure.

## Acceptance criteria

- [ ] AC1 — Desktop: every beat of KB 06 §2.0–§2.2 happens in its range (screen recording in the close-out, matched against the FE-00 storyboard frames).
- [ ] AC2 — Changing a layer's `beat` in `hero.json` moves its label timing with no code change (demonstrated).
- [ ] AC3 — Mobile (390 px, touch emulation): native scroll, light sequence, labels readable one at a time.
- [ ] AC4 — Reduced motion: final hero image, all four labels, full manifesto, final stat values (Playwright).
- [ ] AC5 — Stats equal the values computed from content (unit test on `getSiteStats` + visible values).
- [ ] AC6 — Lighthouse mobile ≥ 90, LCP < 2.5 s (poster is the LCP element), CLS < 0.05; desktop ≥ 95.
- [ ] AC7 — Keyboard: Tab from the skip link reaches the header and then the next section without getting stuck in the pinned hero.

## Performance and accessibility

Record the frames loaded before first interaction (should be only the poster) and the total transferred after a full scroll.

## Follow-ups

## Close-out
