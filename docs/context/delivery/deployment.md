# Environments and deployment

Where the portfolio runs: Vercel's free plan, project `stevencardona` (D-12, D-50).

---

## 1. Environments

| Environment | Runs | When |
| --- | --- | --- |
| Local | `npm run dev` (port 3004) and `next start` for production checks | From FE-01 |
| CI | Build, tests, e2e, Lighthouse on GitHub Actions | From FE-01 |
| Preview | Vercel, for every branch that is pushed; only Steven can open it, with his Vercel session | From FE-09 |
| Production | Vercel, branch `main`: <https://stevencardona.vercel.app>; custom domain when there is one (P-5) | FE-09 |

## 2. Configuration

| Variable | Where | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `.env.local` / Vercel project settings | `http://localhost:3004` locally; the production URL in Vercel |

That is the only variable. No secrets exist at runtime. `.env.example` lists it without a value.

## 3. Hosting requirements (checked in FE-09)

- Prerendered pages served from a CDN; `src/proxy.ts` supported; image optimisation available for `next/image` (or images pre-sized if the host lacks it).
- Custom domain with HTTPS; `www` → apex redirect (or the reverse).
- Cache: `/_next/static` for a year (Next.js); `/media` for a day, and a week more while the new file arrives (`next.config.ts`), because a picture can change without changing its name.
- Free for this traffic. Vercel Hobby, checked on 2027-01-01: 100 GB of transfer, 1,000,000 requests and 5,000 image transformations a month, 100 deployments a day, Node 26 by default. Over the limit the site is paused, never charged. Alternatives if needed: Cloudflare Pages, Netlify.
- Optional, privacy-friendly analytics (Vercel Web Analytics) only if the user asks — not planned.

## 4. Security headers

Set in `next.config.ts` → `headers()`:

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'`; `script-src 'self' 'unsafe-inline'`; `style-src 'self' 'unsafe-inline'`; `img-src 'self' data: blob:`; `font-src`, `connect-src`, `media-src` `'self'`; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'none'`. Inline scripts are allowed because prerendered pages cannot carry a nonce (Next.js docs); the site shows no user text. A video host is added to `frame-src` with the first demo video |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` (production) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `X-Frame-Options` | `DENY` |

Other rules: external links with `rel="noopener noreferrer"`; `npm audit` clean (no high/critical).

## 5. Release steps (from FE-09)

1. Release PR `dev → main` approved by the user.
2. Vercel builds `main` and deploys; check the production URL: home, a project page, es and en, sitemap, robots, social image.
3. Lighthouse on production (mobile and desktop) recorded in the release notes.
4. Rollback: `vercel ls stevencardona --prod` shows the versions, and `vercel rollback <address of the version> --yes` puts one back in seconds. While it is rolled back, new changes on `main` are not published: `vercel promote <address of the good version> --yes` ends it.
