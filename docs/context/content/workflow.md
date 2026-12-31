# Content — Workflow (how to maintain the portfolio)

Recipes for changing what the portfolio shows **without touching components**. Shapes and rules: [`architecture.md`](architecture.md). After any change: `npm run build` (it validates everything) and look at the page with `npm run dev`.

---

## Change a link, a text or the stack of a project

1. Open `content/projects/<slug>/project.json`.
2. Edit the field (`links.repo`, `tagline.es`, `stack`…).
3. `npm run build`. If something is wrong, the error names the file and the field.

## Switch a demo from video to a live URL (or back)

```jsonc
// before
"demo": { "kind": "video", "url": "https://youtu.be/abc123" }
// after the project is hosted
"demo": { "kind": "live", "url": "https://prepwise.example.com" }
```

The chapter and the case study change their button from **Ver video** to **Ver demo** on the next build. To hide the button: `"demo": { "kind": "none" }`.

## Add a lab project (practice app)

1. Create `content/projects/<slug>/project.json` with `"group": "lab"` (copy another lab project as a starting point).
2. Put its image in `public/media/projects/<slug>/cover.avif` (≤ 150 KB; see [`../assets/pipeline.md`](../assets/pipeline.md) §4).
3. `"showOnHome": true` if it should appear in the home selection (maximum 6; the build warns if there are more).
4. Make sure its repo follows the README standard ([`../knowledge-base/04-github-y-repositorios.md`](../knowledge-base/04-github-y-repositorios.md) §7).

## Add a featured project (new chapter + case study)

1. Create `content/projects/<slug>/project.json` with `"group": "product"` or `"client"`, `"featured": true` and a free `order`.
2. Write `case.es.mdx` and `case.en.mdx` with the headings of knowledge base 05 §3.
3. Record the preview and screenshots ([`../knowledge-base/07-assets-con-ia.md`](../knowledge-base/07-assets-con-ia.md) §4) and put them in `public/media/projects/<slug>/`; run `npm run assets:check`.
4. Choose `theme.accent` and `theme.surface`; the build checks contrast.
5. Add the project to the table of knowledge base 03 §2.
6. `npm run build`, then check the gallery and the case study at desktop and 360 px.

The gallery is built from the data, so a seventh chapter needs no code. If the number of chapters changes a lot (more than 8), review the gallery's scroll length with an agent (it is a setting, not a rewrite).

## Reorder the gallery

Change `order` in the `project.json` files. Orders must be unique among featured projects.

## Add a learning repo

Add an entry to `content/learning.json` (`name`, `repo`, `technologies`, `description`).

## Add a technology

1. Add it to `content/stack.json` with a unique `id` and a `category`.
2. Icon: `si:<slug>` if it exists on simpleicons.org; otherwise put an SVG in `public/icons/tech/<id>.svg` and use `local:<id>.svg`.
3. Use its `id` in the projects' `stack`.

## Change contact links, CV or the manifesto

`content/site.json`. CV PDFs go in `public/cv/` and are referenced by file name.

## Change a button or menu label

`messages/es.json` and `messages/en.json` (same key in both; a test fails if one is missing).

## Change the hero labels or their timing

`content/sections/hero.json` → `layers[].label`, `technologies`, `beat` (scroll range 0–1). Check the result in the browser: the beat must match the moment the layer separates in the sequence.

## What needs a spec (code)

A new section, a new effect, a new page, a new field in a schema, a new kind of demo or preview. Write it in the phase 2 backlog of [`../../specs/README.md`](../../specs/README.md) and ask for a spec.
