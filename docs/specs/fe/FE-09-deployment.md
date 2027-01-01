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
- [ ] 2. Vercel project and variable.
- [ ] 3. Release with Steven's OK.
- [ ] 4. Production checks.
- [ ] 5. Search Console.
- [ ] 6. Rollback rehearsal.

## Acceptance criteria

- [ ] AC1 — Both languages answer over HTTPS at the public address.
- [ ] AC2 — Production headers match deployment §4; pictures and fonts are cached.
- [ ] AC3 — Lighthouse in production meets KB 08 §2.
- [ ] AC4 — Search Console accepts the sitemap.
- [ ] AC5 — Rollback rehearsed and written down.

## Follow-ups

## Close-out
