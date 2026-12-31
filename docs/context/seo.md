# SEO — Implementation

How the SEO goals of [`knowledge-base/08-seo-y-rendimiento.md`](knowledge-base/08-seo-y-rendimiento.md) §1 are built. Helpers live in `src/shared/seo/`.

Status: planned (base metadata in FE-01, complete in FE-09).

---

## 1. Metadata per page

Every page exports `generateMetadata` that calls `buildMetadata({ locale, page, project? })`, which returns:

| Field | Home | Case study | Lab page |
| --- | --- | --- | --- |
| `title` | `site.json` name + role | `<Project> — <caseStudy label> · <name>` | `<Lab label> · <name>` |
| `description` | tagline | project `seo.description` or `summary` | messages |
| `alternates.canonical` | `/` or `/en` | `/proyectos/<slug>` or `/en/projects/<slug>` | `/laboratorio` or `/en/lab` |
| `alternates.languages` | `es`, `en`, `x-default` (= es) | same | same |
| `openGraph` | type `website`, locale `es_CO` / `en_US`, image | type `article`, image of the project | image |
| `twitter` | `summary_large_image` | same | same |
| `robots` | index, follow | index, follow | index, follow |

- `metadataBase` = the production URL from `NEXT_PUBLIC_SITE_URL` (the only environment variable; defaults to `http://localhost:3004` in development).
- Title template in the root layout: `%s · Steven Cardona`.

## 2. Open Graph images

- `app/[locale]/opengraph-image.tsx` (home) and `app/[locale]/projects/[slug]/opengraph-image.tsx` (cases), generated at build with `next/og` (`ImageResponse`), 1200 × 630.
- Design: dark surface, project accent, project name in the display font, Steven's name small; fonts loaded from `public/fonts` for the image renderer.

## 3. Sitemap and robots

- `app/sitemap.ts`: home, lab page and every featured case, in both locales, each entry with `alternates.languages`; `lastModified` = build date.
- `app/robots.ts`: allow all, `sitemap: <site>/sitemap.xml`.

## 4. Structured data (JSON-LD)

Rendered by `shared/seo/JsonLd.tsx` (a `<script type="application/ld+json">` with `JSON.stringify` of a typed object — the only `<script>` content allowed, never user text).

| Page | Types |
| --- | --- |
| Home | `Person` (name, jobTitle, url, image, `sameAs`: GitHub, LinkedIn, `worksFor` and `alumniOf` from `timeline.json`, `address`: Cali, Colombia), `WebSite` (name, url, `inLanguage`) |
| Case study | `CreativeWork` (name, description, author → Person, dateCreated = year, url, image, `inLanguage`, `keywords` = stack names); `SoftwareApplication` instead when `status` is `live` and `demo.kind` is `live` |
| All | `BreadcrumbList` on case and lab pages |

Validated with Google's Rich Results Test in FE-09 (evidence in the close-out).

## 5. HTML and content rules

- One `<h1>` per page; headings in order.
- `lang` on `<html>` from the locale.
- Every image has `alt` from content; decorative images `alt=""`.
- Internal links are real `<a href>` (next-intl `Link`), so crawlers follow the gallery chapters to the cases.
- No text rendered only in canvas: the hero's labels are DOM.

## 6. After deploy (FE-11)

- Google Search Console: verify the domain, submit `sitemap.xml`, check both locales are indexed.
- Check hreflang with an hreflang validator and the coverage report.
