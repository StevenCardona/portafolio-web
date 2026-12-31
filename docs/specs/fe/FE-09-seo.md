# FE-09 — SEO

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-09-seo` |
| Depends on | FE-08 |
| Repos touched | this repo |

## Goal

Every page is ready to be found and shared: unique titles and descriptions per locale, canonical and hreflang alternates, sitemap and robots, structured data for Steven and each case, and a designed Open Graph image per page — with Lighthouse SEO at 100.

## Scope

**In:** everything in [`../../context/seo.md`](../../context/seo.md): `buildMetadata` complete for home, case and lab pages; `sitemap.ts` with alternates; `robots.ts`; JSON-LD (`Person`, with `worksFor` (current timeline entry) and `alumniOf` (education entries) from `getTimeline()`; `WebSite`; `CreativeWork`/`SoftwareApplication`; `BreadcrumbList`) through `JsonLd`; OG images with `next/og` for home and each case (fonts bundled); install the `seo` skill; title and description texts approved by Steven (KB 08 §1).
**Out:** Search Console (FE-11), backlinks, content marketing.

## Tasks

- [ ] 1. Metadata per page type + tests (alternates contain both locales and x-default).
- [ ] 2. Sitemap + robots.
- [ ] 3. JSON-LD builders + tests (valid shape).
- [ ] 4. OG image templates (home, case) in both locales.
- [ ] 5. Titles/descriptions copy (es/en) approved.
- [ ] 6. Validate: Lighthouse SEO, Rich Results Test (on a preview URL or with the HTML pasted), an OG preview tool.

## Acceptance criteria

- [ ] AC1 — Lighthouse SEO 100 on home, a case and the lab page, in both locales.
- [ ] AC2 — `/sitemap.xml` lists every page in both locales with `xhtml:link` alternates; `/robots.txt` points to it.
- [ ] AC3 — Each page's `<head>` has canonical, `hreflang` es, en and x-default (Playwright assertion).
- [ ] AC4 — Rich Results Test shows `Person` on the home and `CreativeWork`/`SoftwareApplication` on a case with no errors (screenshot).
- [ ] AC5 — OG image renders at 1200 × 630 for home and each case, in both locales (files checked).

## Follow-ups

## Close-out
