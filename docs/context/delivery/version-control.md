# Version control and CI

How code moves from a branch to `dev` and `main`, in this repo and in the repositories the GH specs touch. The spec workflow itself is in [`../../../AGENTS.md`](../../../AGENTS.md) §5.

---

## 1. Repository

- Public GitHub repository `StevenCardona/portafolio-web` (D-13), created at the end of FE-01 with the user's OK. Public because the code is part of the portfolio.
- Default branch `main`. Lockfile (`package-lock.json`) always committed.
- Never committed: `.env*` (except `.env.example`), `node_modules/`, `.next/`, `coverage/`, `playwright-report/`, `test-results/`, `.lighthouseci/`, `assets-src/`. Before committing, `git status` must show every new source file.

## 2. Branches

```text
main  ◄── release PR ──  dev  ◄── PR per spec ──  spec/fe-04-project-gallery
```

| Branch | From → into | Use |
| --- | --- | --- |
| `main` | ← `dev` | Stable; what production serves (from FE-09) |
| `dev` | ← spec and small branches | Integration; always green |
| `spec/<prefix>-<nn>-<slug>` | `dev` → `dev` | One per spec: `spec/fe-03-hero`, `spec/as-01-hero-sequence` |
| `content/<slug>` | `dev` → `dev` | Content-only changes outside a spec (a new project, a link) |
| `fix/<slug>` · `docs/<slug>` · `chore/<slug>` | `dev` → `dev` | Small changes outside a spec |

GH specs have no branch in this repo unless they change these docs (`docs/gh-02-close-out`); their code changes happen in the target repo with that repo's branch rules.

## 3. Commits

[Conventional Commits](https://www.conventionalcommits.org), English, small and focused.

```text
<type>(<scope>): <imperative summary, lowercase, ≤ 72 chars>

<why, when it is not obvious>

Refs: FE-04
```

| Part | Values |
| --- | --- |
| `type` | `feat` · `fix` · `refactor` · `test` · `docs` · `chore` · `ci` · `perf` · `build` · `content` |
| `scope` | `hero` · `projects` · `skills` · `career` · `contact` · `layout` · `motion` · `content` · `seo` · `assets` · `i18n` · `docs` · `ci` |

Examples: `feat(projects): pin the gallery and move chapters horizontally` · `content(projects): switch prepwise demo to live` · `perf(hero): serve a smaller studio picture on phones`.

Commits made with an AI agent end with the agent's attribution line. Never rewrite history of `dev` or `main`; never force-push them.

## 4. Pull requests

- One PR per spec into `dev`, titled `FE-04 — Project gallery`.
- Body (`.github/pull_request_template.md`): summary, spec link, evidence per acceptance criterion, Definition of Done checklist, **screenshots or a short screen recording** (desktop + mobile) and the Lighthouse mobile result.
- Required: CI green, close-out written, the user's approval. Merge method: merge commit. Delete the branch after merging.
- Pushing, opening a PR and merging only with the user's explicit OK.

## 5. CI — GitHub Actions

`.github/workflows/ci.yml`, on pull requests into `dev` or `main` and on push to them.

| Job | Steps |
| --- | --- |
| `quality` | checkout → Node from `.nvmrc` → `npm ci` (cached) → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run build` (validates content) → `npm run assets:check` (from FE-03) |
| `audit` | `npm audit --audit-level=high` |
| `e2e` | build → `next start` → Playwright smoke, reduced-motion and keyboard tests; report as artifact |
| `lighthouse` | Phone and desktop at the same time: Lighthouse CI, three runs of three pages, with the budgets of knowledge base 08 §2 as limits (`.github/lighthouse/phone.json` and `desktop.json`) |

No secrets needed. Dependabot weekly for npm and GitHub Actions, minor and patch grouped.

## 6. Secret and personal-data scan (every repo, before its first push or before making it public)

Tool: **gitleaks** (installed in GH-01: `winget install gitleaks`).

```bash
gitleaks git --redact -v <repo-path>        # scans the whole history
git -C <repo-path> log --all --name-only --format= | sort -u | grep -iE '\.env|cedula|cédula|\.pfx|\.pem|id_rsa|credentials|secret'
```

- Any finding stops the push. A real secret in history → rotate the secret first, then clean history only with the user's OK (`git filter-repo`), never silently.
- Also check for personal documents (IDs, photos of documents, real customer PDFs) by name and by folder (`docs/documents/`, `test-documents/`).
- The result (clean or findings + actions) goes in the GH spec's close-out.

## 7. Releases

When a milestone of the specs README is reached, a release PR `dev → main` is opened and approved by the user; `main` is tagged `v0.<n>.0`. `v1.0.0` = the portfolio is public on its domain (FE-11).
