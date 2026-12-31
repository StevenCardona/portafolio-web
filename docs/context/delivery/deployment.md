# Environments and deployment

Where the portfolio runs. Decision D-12: **local until FE-11**, then Vercel's free plan (proposed; confirmed in FE-11).

---

## 1. Environments

| Environment | Runs | When |
| --- | --- | --- |
| Local | `npm run dev` (port 3004) and `next start` for production checks | From FE-01 |
| CI | Build, tests, e2e, Lighthouse on GitHub Actions | From FE-01 |
| Preview | Vercel preview per pull request | From FE-11 (optional before, if the user wants to share progress) |
| Production | Vercel, branch `main`, custom domain (P-5) | FE-11 |

## 2. Configuration

| Variable | Where | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `.env.local` / Vercel project settings | `http://localhost:3004` locally; the production URL in Vercel |

That is the only variable. No secrets exist at runtime. `.env.example` lists it without a value.

## 3. Hosting requirements (checked in FE-11)

- Static output of Next.js served from a CDN; image optimisation available for `next/image` (or images pre-sized if the host lacks it).
- Custom domain with HTTPS; `www` → apex redirect (or the reverse).
- Long cache for `/_next/static`, `/sequences`, `/media` (immutable file names or a version folder when a sequence is regenerated).
- Free for this traffic. Vercel Hobby fits; alternatives if needed: Cloudflare Pages, Netlify.
- Optional, privacy-friendly analytics (Vercel Web Analytics) only if the user asks — not planned.

## 4. Security headers

Set in `next.config.ts` → `headers()`:

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'; img-src 'self' data: https://i.ytimg.com; media-src 'self'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com; script-src 'self' 'unsafe-inline'` (tightened with nonces if feasible in FE-10); `style-src 'self' 'unsafe-inline'`; `font-src 'self'`; `connect-src 'self'` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` (production) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `X-Frame-Options` | `DENY` |

Other rules: external links with `rel="noopener noreferrer"`; YouTube embeds through `youtube-nocookie.com`, loaded only when the user opens the video dialog; `npm audit` clean (no high/critical).

## 5. Release steps (from FE-11)

1. Release PR `dev → main` approved by the user.
2. Vercel builds `main` and deploys; check the production URL: home, a case, the lab page, es and en, sitemap, robots, OG image.
3. Lighthouse on production (mobile and desktop) recorded in the release notes.
4. Rollback: "Promote" the previous deployment in Vercel.
