# Content — Workflow (how to maintain the portfolio)

Recipes for changing what the portfolio shows **without touching components**. Shapes and rules: [`architecture.md`](architecture.md). After any change: `npm run build` (it validates everything) and look at the page with `npm run dev`. Every text needs its Spanish and its English version.

---

## Change a link, a text or the technologies of a project

1. Open `content/projects/<slug>/project.json`.
2. Edit the field (`repo`, `tagline.es`, `stack`…).
3. `npm run build`. If something is wrong, the error names the file and the field.

## Give a project its demo

```jsonc
"demo": { "kind": "none" }                                          // no button
"demo": { "kind": "video", "url": "https://youtu.be/abc123" }       // Ver video
"demo": { "kind": "live", "url": "https://prepwise.example.com" }   // Ver demo
```

Without the field, the site uses the website written in the GitHub repository, if there is one.

## Add a project

1. Copy the folder of a similar project in `content/projects/` and rename it: the folder name is its address.
2. Choose its `group`: `product`, `client`, `lab` or `learning`. Client projects always have `"repo": null`.
3. Put its capture in `public/media/projects/<slug>/` ([`../assets/pipeline.md`](../assets/pipeline.md) §4). Without a capture, write `"cover": null` and the card shows its name.
4. To make it featured, add `"featured": true`, its `status`, `tagline`, colours (`theme`), and the `page` and `details` fields in place of `summary`. That creates its chapter and its page.
5. `npm run build`.

## Reorder the projects

Change `order`. It must be unique among all projects.

## Add a technology

Add it to `content/stack.json` with a unique `id` and an `area`, and use its `id` in the projects' `stack`. The filter counts it by itself.

## Add a CV or a certificate

1. Copy the PDF or image to `public/documents/cv/` or `public/documents/certificates/`. Check that it shows no ID number or address.
2. Add its object to `content/documents.json` ([`architecture.md`](architecture.md) §3.6).

## Add a role or a study

The time in a role that has not ended is counted until the day of the last build.

In `content/timeline.json`, add the role to the `roles` of its company, newest first, or a new company to `career`. Studies go in `education`.

## Change contact links

`content/site.json`.

## Change a button or menu label

`messages/es.json` and `messages/en.json` (same key in both; a test fails if one is missing).

## What needs a spec (code)

A new section, a new effect, a new page, a new field in a schema. Write it in the phase 2 backlog of [`../../specs/README.md`](../../specs/README.md) and ask for a spec.
