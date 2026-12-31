# Assets — Pipeline

How images, videos and frame sequences are prepared, named, sized and checked. What each asset is and who makes it: [`../knowledge-base/07-assets-con-ia.md`](../knowledge-base/07-assets-con-ia.md). Budgets: [`../knowledge-base/08-seo-y-rendimiento.md`](../knowledge-base/08-seo-y-rendimiento.md) §2.

Status: planned (scripts in AS-01).

---

## 1. Folders

```text
assets-src/                         NOT in git (.gitignore): originals as delivered
  hero/  image-a.png  image-b.png  hero-v3.mp4
  projects/<slug>/  raw-recording.mp4  raw-shots/*.png
public/
  sequences/hero/
    desktop/0001.webp … 0150.webp    1920 px wide
    mobile/0001.webp … 0075.webp     960 px wide
    poster.avif                       first frame, 1920 px (also used on mobile with srcset 960)
    poster-mobile.avif
    final.avif                        last frame (reduced motion, plan B, sharing)
  media/projects/<slug>/
    preview.mp4  preview.webm         6–10 s loop, no audio
    preview-poster.avif
    cover.avif                        used by lab cards and OG fallback
    shots/01.avif …                   case study screenshots
  icons/tech/<id>.svg                 technologies missing from Simple Icons
  cv/                                 optional CV PDFs
```

Originals stay out of git (they are large and can be regenerated); only optimised outputs are committed.

## 2. Tools

| Tool | Use | Install |
| --- | --- | --- |
| ffmpeg | Frames, video transcoding, posters | `winget install Gyan.FFmpeg` (GH-01) |
| sharp (npm, dev dependency) | AVIF/WebP conversion and resizing in scripts | `npm install -D sharp` (AS-01) |
| OBS Studio | Screen recordings when a scripted recording is not practical | `winget install OBSProject.OBSStudio` (AS-02) |
| Playwright (`recordVideo`) | Scripted, repeatable app recordings | already a dev dependency (FE-01) |

## 3. Hero sequence

### 3.1 Extract (script `npm run assets:frames -- <video> <name>`)

The script wraps these steps (shown here so they can be run by hand too):

```bash
# 1. Inspect: resolution, duration, fps, frame count
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames,duration -of csv=p=0 assets-src/hero/hero-v3.mp4

# 2. Desktop frames: choose fps so the total is ~120–150 frames (fps = frames / duration)
ffmpeg -i assets-src/hero/hero-v3.mp4 -vf "fps=<fps>,scale=1920:-2:flags=lanczos" -c:v libwebp -quality 75 -compression_level 6 public/sequences/hero/desktop/%04d.webp

# 3. Mobile frames: half the frames, 960 px
ffmpeg -i assets-src/hero/hero-v3.mp4 -vf "fps=<fps/2>,scale=960:-2:flags=lanczos" -c:v libwebp -quality 72 public/sequences/hero/mobile/%04d.webp
```

Then `sharp` writes `poster.avif`, `poster-mobile.avif` (first frame) and `final.avif` (last frame), and the script prints the total weight of each folder.

### 3.2 Rules

- Background of every frame must match the site token exactly; the script samples the four corners of the first and last frames and **fails if they differ from `hero.json → background`** by more than a small tolerance (then adjust with a colour filter or regenerate).
- Remove a watermark only by cropping the whole sequence consistently (never per frame); if it cannot be cropped without losing the object, the clip is rejected.
- Quality is tuned down until the budget fits (≤ 5 MB desktop, ≤ 2 MB mobile); never above budget.
- Frame count and folder names are written to `content/sections/hero.json` by hand after checking.

## 4. Images

| Kind | Format | Width(s) | Max weight |
| --- | --- | --- | --- |
| Hero poster | AVIF (q≈55) | 1920 / 960 | 80 KB / 40 KB |
| Preview poster | AVIF | 1280 | 80 KB |
| Cover | AVIF | 1200 | 150 KB |
| Screenshot | AVIF | 1600 (next/image generates smaller sizes) | 150 KB |
| Tech icon | SVG (optimised, `currentColor`) | — | 4 KB |

Screenshots are real captures at 1440 × 900 (desktop) or 390 × 844 (mobile), without personal data or system bars.

## 5. Videos

```bash
# Preview loop (6–10 s), H.264 MP4 + WebM (VP9), no audio, 1280 px, 30 fps
ffmpeg -i raw.mp4 -ss <start> -t <duration> -an -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -profile:v high -crf 28 -preset slow -movflags +faststart -pix_fmt yuv420p preview.mp4
ffmpeg -i raw.mp4 -ss <start> -t <duration> -an -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libvpx-vp9 -crf 38 -b:v 0 preview.webm
ffmpeg -i preview.mp4 -frames:v 1 -q:v 2 preview-poster.png   # then sharp → AVIF
```

- ≤ 1.5 MB per format; loop seamlessly (start and end on a similar frame, or fade the last 0.3 s).
- Full demo videos (1–3 min) go to YouTube (unlisted) or Vimeo and are referenced by URL in `demo`; they are never committed.

## 6. Weight check (`npm run assets:check`)

Walks `public/sequences` and `public/media`, compares each file and folder with the table of knowledge base 08 §2, prints a report and exits with an error if anything is over budget. Runs in CI (FE-01 adds the step once the script exists).
