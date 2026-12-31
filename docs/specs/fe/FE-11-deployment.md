# FE-11 — Deployment

| Field | Value |
| --- | --- |
| Status | Draft |
| Branch | `spec/fe-11-deployment` |
| Depends on | FE-10; P-5 (domain) |
| Repos touched | this repo; Vercel project; domain DNS |

## Goal

The portfolio is public on its own domain with HTTPS, security headers and correct caching, indexed by Google in both languages, with a simple release and rollback routine — version `v1.0.0`.

## Scope

**In:** confirm the host against deployment §3 (Vercel proposed; D-12); Vercel project linked to the GitHub repo (Steven logs in; production branch `main`, previews for PRs); `NEXT_PUBLIC_SITE_URL`; custom domain + `www` redirect; verify headers and caching in production; release PR `dev → main`, tag `v1.0.0`; Google Search Console (Steven verifies the domain), sitemap submitted; production Lighthouse run; update every featured repo's README "Portafolio" link and `homepageUrl` of the portfolio repo; install `deploy-to-vercel` skill only if useful.
**Out:** analytics (backlog #6).

## Tasks

- [ ] 1. Host decision recorded in `decisions.md` (supersedes D-12 if it changes).
- [ ] 2. Vercel project + env var + domain (Steven's account actions guided by the agent).
- [ ] 3. Release PR and tag (with OK).
- [ ] 4. Production checks: pages, locales, sitemap, robots, OG, headers (`curl -I`), cache headers on `/sequences` and `/media`.
- [ ] 5. Search Console + sitemap.
- [ ] 6. README links across repos.
- [ ] 7. Rollback rehearsal: promote the previous deployment, then back.

## Acceptance criteria

- [ ] AC1 — `https://<domain>` and `https://<domain>/en` serve the site; `www` redirects; HTTP redirects to HTTPS.
- [ ] AC2 — Production headers match deployment §4; `/sequences/*` and `/media/*` are cached long-term.
- [ ] AC3 — Lighthouse on production: mobile Performance ≥ 90, desktop ≥ 95, Accessibility and SEO 100.
- [ ] AC4 — Search Console shows the sitemap processed with both locales discovered.
- [ ] AC5 — `main` tagged `v1.0.0`; rollback rehearsal done (notes in close-out).

## Follow-ups

## Close-out
