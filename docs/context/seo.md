# SEO — Implementation

How the SEO goals of [`knowledge-base/08-seo-y-rendimiento.md`](knowledge-base/08-seo-y-rendimiento.md) §1 are built. Helpers live in `src/shared/seo/`.

Status: base metadata in FE-01, complete in FE-08.

---

## 1. Metadata per page

Every page exports `generateMetadata`, which calls `buildMetadata()`:

| Field | Home | Project page |
| --- | --- | --- |
| `title` | name + role | `<Project> · Steven Cardona` |
| `description` | messages | the solution of the project (`page.solution`) |
| `alternates.canonical` | `/` or `/en` | `/proyectos/<slug>` or `/en/projects/<slug>` |
| `alternates.languages` | `es`, `en`, `x-default` (= es) | same |
| `openGraph` | type `website`, locale `es_CO` / `en_US`, image | type `article`, image of the project |
| `twitter` | `summary_large_image` | same |

`metadataBase` is the address in `NEXT_PUBLIC_SITE_URL`, the only environment variable (`http://localhost:3004` when it is missing).

## 2. Social images

Generated at build with `next/og`, 1200 × 630, one for the home and one per project: dark surface, the project's accent, its name in Archivo and Steven's name small.

## 3. Sitemap and robots

- `app/sitemap.ts`: home and every project page, in both languages, each with its alternates.
- `app/robots.ts`: allow all, and the address of the sitemap.

## 4. Structured data (JSON-LD)

Rendered by `shared/seo/JsonLd.tsx`, the only `<script>` with content, from a typed object, never user text.

| Page | Types |
| --- | --- |
| Home | `Person` (name, job title, address of the site, `sameAs`: GitHub and LinkedIn, `worksFor` and `alumniOf` from `timeline.json`), `WebSite` |
| Project page | `CreativeWork`, or `SoftwareApplication` when the project is live and has a demo; `BreadcrumbList` |

Validated with Google's Rich Results Test in FE-08.

## 5. HTML and content rules

- One `<h1>` per page; headings in order; `lang` from the locale.
- Every image has `alt` from content; decorative ones `alt=""`.
- Internal links are real `<a href>` elements, so search engines follow the gallery to the project pages.
- What the monitors of the studio show is HTML, not a picture.

## 6. After deploy (FE-09)

- Google Search Console: verify the site, submit `sitemap.xml`, check that both languages are indexed.
