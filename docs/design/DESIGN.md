# Design system

Status: **approved by Steven on 2026-12-31 (third version)** — open [`wireframes/index.html`](wireframes/index.html). It is the reference for the build. Tokens: [`shared/tokens.css`](shared/tokens.css). English texts and the 404 page are made during development. Experience contract: [`../context/knowledge-base/06-experiencia-inmersiva.md`](../context/knowledge-base/06-experiencia-inmersiva.md).

## 1. Direction (agreed, D-15)

- **Cinematic and editorial.** It feels like a premium product page (Apple, high-end hardware launches), not like a template. Big type, generous negative space, deliberate rhythm.
- **Dark only (D-41).** There is no light theme and no theme toggle.
- **From night to dawn (D-30).** The background goes from `--night` in the hero to `--before-dawn` in Contact, one step per section. The pictures are crops of the same studio scene in one fixed layer (`.scenery`) that dissolves with the scroll. Sections are transparent and never start or end in a hard line (D-39).
- Every token and project colour is checked for contrast (AA), also over the pictures.
- **One site accent, many project accents.** The site has one restrained accent for interactive details; each of the ten featured projects brings its own accent and surface in its chapter and on its page.
- **One family with range:** Archivo (variable, SIL OFL). Wide and heavy for headings, normal width for reading. JetBrains Mono (SIL OFL) only for code and file names.
- **Texture, not decoration:** a subtle static grain over the background; depth from light and scale, not from shadows and glass.
- **One menu (D-35):** a side bar of icons on the right, at the bottom on phones. No header.
- **Every button has an icon;** technologies are badges with a semi-transparent background.
- **Real work is the hero of every chapter:** real captures, or the product's own design marked as such. The AI picture is only the room.

## 2. References (moodboard, collected in FE-00)

| Reference | Take from it |
| --- | --- |
| Apple product pages (scrollytelling, exploded views) | The object that opens in layers; text that appears on the sides at each beat |
| `DEV/AntiGravtiy Award Winning Website.pdf` | Seamless background between canvas and page; sticky canvas with story beats |
| `DEV/GEMINI.md` presets "Midnight Luxe" and "Vapor Clinic" | Palette and typography pairings to compare |
| `DEV/hero-*.gif`, `DEV/screencapture-*.png` (frill.co, juuno.co, screenshotone) | Hero composition, product framing, section rhythm |
| `DEV/landings-ai/landing-1` (Azura, own work) | GSAP patterns already used by Steven |
| Awwwards portfolio and GSAP categories | Horizontal galleries, type-driven layouts |

## 3. What the build takes from here

| Item | Where |
| --- | --- |
| Home and project page, with the real scroll and motion | [`wireframes/home.html`](wireframes/home.html), [`wireframes/project.html`](wireframes/project.html) |
| Colours, type, spacing and motion tokens | [`shared/tokens.css`](shared/tokens.css) |
| Fonts (Archivo and JetBrains Mono, SIL OFL) | `shared/fonts/` |
| Studio pictures and project captures | `wireframes/assets/studio/`, `wireframes/assets/projects/` |
| Texts and data (Spanish) | `wireframes/assets/data.js`, `details.js`, `profile.js` |
| Social images | Drawn by code: [`../context/seo.md`](../context/seo.md) §2 |
| Icons | `src/app/icon.svg` (browser) and `src/app/apple-icon.png` (iPhone home screen) |

## 4. Never the typical AI look

A design review rejects any of these:

- Purple-to-blue (or pink) gradients, gradient text everywhere, neon glows on every element.
- Glassmorphism cards as the default container.
- Emoji as icons; rocket/lightbulb/brain stock illustrations.
- Everything centred; symmetric three-card feature grids as the main layout.
- Inter/Roboto/system font as the only typeface.
- Generic copy ("passionate developer crafting innovative solutions").
- Floating blobs, particle fields, "glitch" effects, auto-playing loops with no purpose.
- Stock photos of laptops and people coding.

## 5. Tokens

Source of truth: [`shared/tokens.css`](shared/tokens.css). The site has them in `src/app/globals.css`, mapped to Tailwind with `@theme inline`. From FE-01 a change is made there.

| Token | Value | Use |
| --- | --- | --- |
| `--night` → `--night-soft` → `--blue-hour` → `--blue-late` → `--before-dawn` | `#080A0F` · `#0B101B` · `#101A2C` · `#17203A` · `#241F35` | Page background, in scroll order |
| `--surface` · `--surface-raised` | `#131B2A` · `#1B2538` | Diagram boxes, menus |
| `--text` · `--text-muted` | `#F3EEE6` · `#A9B3C1` | Reading, secondary text |
| `--accent` · `--on-accent` | `#F0A24B` · `#1A1006` | The only site accent: the light of the lamp |

Each featured project has a background and an accent (`color` in `wireframes/assets/data.js`). All text pairs pass WCAG AA (checked 2026-12-31 on every page).

## 6. Rules for code (apply once tokens exist)

- No hex colours in components: tokens only; project colours through `--chapter` / `--chapter-accent`, mapped from content (frontend/architecture §7).
- Every interactive element has hover, focus-visible, active and disabled states; the focus ring is always visible, on every project surface too.
- Components use only semantic tokens (`bg-background`, `text-foreground`…).
- Type sizes only from the scale; line length of body text 60–75 characters.
- Motion durations and eases only from the motion tokens.
