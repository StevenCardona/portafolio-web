# Assets — Pipeline

How images and videos are prepared, named, sized and checked. What each asset is and who makes it: [`../knowledge-base/07-assets-con-ia.md`](../knowledge-base/07-assets-con-ia.md). Budgets: [`../knowledge-base/08-seo-y-rendimiento.md`](../knowledge-base/08-seo-y-rendimiento.md) §2.

---

## 1. Folders

```text
assets-src/                         NOT in git: originals as delivered
  studio/                           the only lossless copy of the approved scene, and its prompts
public/
  media/studio/                     scene and person, in two sizes
  media/scenery/                    pictures of the background, the shelf and the dawn
  media/ai-tools/                   logos of the AI tools
  media/projects/<slug>/            captures; preview.mp4 + preview.webm + poster when they exist
  documents/cv/  documents/certificates/
  flags/
```

Originals stay out of git (they are large); only optimised outputs are committed.

## 2. Tools

| Tool | Use |
| --- | --- |
| sharp (npm) | Cut the studio layers, resize and convert. The build also reads with it the size of each capture (`getImageSize`) |
| ffmpeg (installed in GH-01) | Video loops and posters |
| Playwright (`recordVideo`) or OBS Studio | Recordings of the apps (AS-02) |

## 3. The studio

The scene has two layers in the pixels of the original (2576 × 1446): the room with its monitors made transparent, and the person. The monitors were generated in flat blue so a script can cut them. `scripts/buildStudioImages.mjs` cuts them from `assets-src/studio/` and writes each layer as AVIF in two sizes, large and phone.

If the scene is ever generated again, the monitor corners in the `Studio` code change with it.

## 4. Images

| Kind | Format | Width | Max weight |
| --- | --- | --- | --- |
| Studio layer | AVIF with transparency | 2576, and a smaller one for phones | 200 KB each |
| Logo | SVG; WebP at 256 if the SVG has filters, which are drawn again on every zoom | — | 10 KB |
| Background | AVIF, already blurred | 1280 | 80 KB |
| Dawn of the contact | AVIF | 2200, and 1500 for phones | 150 KB |
| Project capture | WebP or AVIF | 1440 (next/image makes the smaller ones) | 150 KB |
| Certificate | PDF, or WebP at 1600 | — | 1 MB |

Captures are real, at 1440 × 900 (desktop) or 390 × 844 (phone), without personal data or system bars. If a picture shows a design and not the working app, its text says so.

## 5. Videos

```bash
# Loop of 6–10 s, no audio, 1280 px, 30 fps
ffmpeg -i raw.mp4 -ss <start> -t <duration> -an -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 28 -preset slow -movflags +faststart -pix_fmt yuv420p preview.mp4
ffmpeg -i raw.mp4 -ss <start> -t <duration> -an -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 38 -b:v 0 preview.webm
```

- ≤ 1.5 MB per format, and it loops without a jump.
- Full demo videos go to YouTube (unlisted) or Vimeo and are referenced by address in `demo`; they are never committed.

## 6. Weight check (`npm run assets:check`, from FE-03)

Compares every file in `public/media` with §4 and §5 and fails if one is over its limit, or if its folder has none. Runs in CI. Limits: `scripts/checkMediaWeight.mjs`.
