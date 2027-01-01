# AS-01 — Hero sequence

| Field | Value |
| --- | --- |
| Status | Done |
| Branch | `spec/as-01-hero-sequence` |
| Depends on | GH-01 (ffmpeg installed); FE-00 for the final background colour (can start with the proposed `#0A0A0B`) |
| Repos touched | this repo |

> **Concept changed on 2026-12-31 (D-30).** Steven rejected the object that opens in layers. The hero is now a still night studio cut into layers. The first version is recorded in the close-out; its frames and its sources (`assets-src/hero/`) were deleted at Steven's request.

## Goal

The night studio picture (with the person, empty, and at dawn), cut into light layers that the hero camera can enter.

## Tasks

- [x] 1. Generate the three pictures with free credits; prompts in knowledge base 07 §3.
- [x] 2. Cut the layers: studio with transparent monitors, person, dawn, three section backgrounds.
- [x] 3. Prove the camera on desktop and phone in `docs/design/wireframes/home.html`.
- [x] 4. Steven approves the scene.
- [x] 5. FE-03: move the cutting script to `scripts/` and the final files to `public/media/studio/`, with a smaller size for phones.

## Acceptance criteria

- [x] AC1 — Steven approves the scene in the wireframe.
- [x] AC2 — No recognisable city, face, text or logo in the pictures.
- [x] AC3 — Hero layers weigh ≤ 0.5 MB (studio 0.31 MB + person 0.05 MB).
- [x] AC4 — No source picture inside `public/`.

## Performance and accessibility

With reduced motion the scene is still and the captions are listed below it.

## Follow-ups

## Close-out

2026-12-31. Steven approved the scene with the third version of the wireframes. FE-03 cuts it with `scripts/buildStudioImages.mjs` into AVIF: 195 KB on desktop and 78 KB on phones for the two layers. The backgrounds and the dawn picture are cut in FE-07, which uses them.

### First version, discarded

**Progress (2026-12-23)**

- Image A: two candidates in `assets-src/hero/`, both 1344×756 from Gemini.
  - `A-1.png`: upright slab; object 51 % of the height. Rejected: the layers would separate toward the camera.
  - `A-2.png`: **chosen**. Flat slab seen from slightly above; object rows 280–502 (29 % of the height), cols 445–900, centred. Corners RGB 10–13 (≈ `#0C0C0C`), uniform; no text, floor or shadow.
- Background token: the frames measure ≈ `#0C0C0C`–`#0D0D0D`, not `#0A0A0B`. FE-00 sets the hero stage background from the final frames.
- Measured with ffmpeg: `crop=40:40:<x>:<y>,scale=1:1:flags=area,format=rgb24` for corners; `lut=y='if(gt(val,28),255,0)'` + `scale=1:H` / `scale=W:1` for the bounding box.
- Image B: `B-1.png` **chosen** (Gemini, delivered as JPEG 1344×756, converted to PNG with ffmpeg). Four layers: glass interface panel, circuit board, data-cylinder tray, glowing core base. Stack rows 134–638 (67 % of the height), cols 442–904: same width and horizontal position as A-2 (445–900). Corners RGB 10–13, same as A-2.

**Progress (2026-12-31)** — video, frames and stills produced; waiting for Steven's review (AC1) before closing.

- Tools: Higgsfield CLI, free plan with 10 one-off credits. Kling MCP is connected but its account has 0 credits, so nothing was generated there. On the free plan Kling 3.0, Seedance 2.0 Mini and Seedance 2.6 Flash were rejected (paid plan required, no charge); **Wan 2.7 at 720p was accepted**.
- Clip: `assets-src/hero/hero-v1-wan27.mp4` (1280×720, 30 fps, 150 frames, 7.5 credits), start = A-2, end = B-1. Upscaled to `hero-v1-wan27-1080p.mp4` (`bytedance_video_upscale`, 1080p, preset `aigc`, 1.01 credits). 1.49 credits left. No watermark found, also with the contrast raised 9×.
- Prompt: "Locked-off static camera, studio product shot. The closed dark glass and brushed graphite device separates into its four rigid layers, which glide apart along a perfectly vertical axis at a slow, even, continuous speed until they reach the exploded view of the last frame. The glass lid rises, the circuit board and the cylinder tray emerge beneath it, the base sinks slightly as its cool light fades in gradually. Every part stays rigid, sharp and keeps its exact shape and horizontal position. Constant soft rim lighting, uniform seamless matte black background, clean empty frame around the object."
- Movement ends around frame 118: only the first 120 frames are used.
- **Background token: `#0B0B0B`.** The `lutrgb` floor flattens the video noise. Left and right edges of the sampled frames and stills decode to 11,11,11 (isolated WebP pixels differ by up to 3 on mobile).
- Mobile frames are a 3:4 crop around the object (960×1280): a 16:9 frame with cover fit would cut the object on a phone.

| Output | Result | Budget |
| --- | --- | --- |
| `desktop/` | 120 frames, 1920×1080, 3.71 MB | ≤ 150, ≤ 5 MB |
| `mobile/` | 61 frames, 960×1280, 1.64 MB | ≤ 75, ≤ 2 MB |
| `poster.avif` · `poster-mobile.avif` · `final.avif` | 9.5 KB · 9.7 KB · 47.6 KB | ≤ 80 KB · ≤ 40 KB · — |

```bash
H=assets-src/hero/hero-v1-wan27-1080p.mp4; O=public/sequences/hero
F="format=rgb24,lutrgb=r='max(val,14)-2':g='max(val,14)-2':b='max(val,14)-2'"
M="crop=810:1080:555:0,scale=960:-2:flags=lanczos"
ffmpeg -i $H -vf "trim=end_frame=120,$F" -c:v libwebp -quality 82 -compression_level 6 $O/desktop/%04d.webp
ffmpeg -i $H -vf "trim=end_frame=120,select='not(mod(n\,2))+eq(n\,119)',$F,$M" -fps_mode passthrough -c:v libwebp -quality 74 -compression_level 6 $O/mobile/%04d.webp
# stills: frame 0 → poster (crf 12), frame 0 + $M → poster-mobile (crf 14), frame 119 → final (crf 14)
ffmpeg -i $H -vf "select=eq(n\,0),$F" -frames:v 1 -c:v libaom-av1 -still-picture 1 -crf 12 -cpu-used 4 -pix_fmt yuv420p $O/poster.avif
```

- Re-running the frame commands gave byte-identical files (120 desktop, 61 mobile). No MP4 inside `public/`.
- Checked with a scroll preview at 1440×900 and 390×844: no visible frame edges, no console errors.
- Rights (Higgsfield Terms, updated 2026-12-16, read 2026-12-31): §4.4 does not restrict commercial use of outputs and makes no free/paid distinction; §5.5 forbids removing provenance markings.
