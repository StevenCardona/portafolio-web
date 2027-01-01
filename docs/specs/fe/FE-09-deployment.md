# FE-09 — Deployment

| Field | Value |
| --- | --- |
| Status | In progress |
| Branch | `spec/fe-09-deployment` |
| Depends on | FE-08 |
| Repos touched | this repo; Vercel project |

## Goal

The portfolio is public with HTTPS on Vercel's free address, publishes itself with every change on `main`, and can go back to the previous version.

## Scope

**In:** Vercel project connected to GitHub (Steven signs in); `NEXT_PUBLIC_SITE_URL`; release PR `dev → main` and tag `v1.0.0`; checks in production; Google Search Console; link to the portfolio from the featured repositories, each with his OK.
**Out:** analytics; buying a domain (P-5): when there is one it is only a setting.

## Tasks

- [x] 1. Check Vercel's free plan again and record the date.
- [x] 2. Vercel project and variable.
- [x] 3. Release with Steven's OK.
- [x] 4. Production checks.
- [ ] 5. Search Console.
- [x] 6. Rollback rehearsal.

## Acceptance criteria

- [x] AC1 — Both languages answer over HTTPS at the public address.
- [x] AC2 — Production headers match deployment §4; pictures and fonts are cached.
- [ ] AC3 — Lighthouse in production meets KB 08 §2.
- [ ] AC4 — Search Console accepts the sitemap.
- [x] AC5 — Rollback rehearsed and written down.

## Follow-ups

- Search Console (AC4): Steven has to sign in with his Google account and send `sitemap.xml`.
- Phone speed (AC3): see it in PageSpeed Insights when its daily quota is free, and decide with that number.
- Share the link by WhatsApp and LinkedIn and look at the preview.
- The time in the current role is counted until the last deployment: decide whether the site builds itself once a month.
- Listen to the site with NVDA (FE-08, AC4).
- Link to the portfolio from the featured repositories, each with Steven's OK.

## Close-out

2027-01-01. The portfolio is public at <https://stevencardona.vercel.app>, released with pull request 1 and tag `v1.0.0`.

| AC | Evidence |
| --- | --- |
| AC1 | `/`, `/en` and the project pages answer 200 over HTTPS, and `http://` leads to `https://`. The browser tests ran against the public address: 158 passed; the other 4 expect `localhost:3004` as the canonical address |
| AC2 | The six headers of deployment §4 are there. `/_next/static` is kept a year and `/media` a day |
| AC3 | **Almost.** Desktop 100; accessibility, best practices and SEO 100. Phone: `/` 80, 84, 90, 93, 94, 98 and `/en` 78, 78, 89, 94, 94 from Steven's computer, where the blocking time goes from 150 to 990 ms between equal runs. On the computers of GitHub the limit of 90 passed every time |
| AC4 | Waiting for Steven's Google session |
| AC5 | `vercel rollback` put the previous version in 3 seconds and `vercel promote` restored the current one. Written in deployment §5 |

- **Also checked:** schema.org validator, 0 errors and 0 warnings on the home; social images, sitemap with 22 addresses, robots and 404 with the public address.
