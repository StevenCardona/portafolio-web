# Development tooling — skills, MCP servers and local tools

What AI agents and the developer use to build the portfolio. Each item is proposed when the spec in the "Install in" column starts, and installed only if that spec needs it and the user agrees. FE-01 installed none: the docs bundled with Next.js were enough. Installed so far: the GH-01 local tools, Higgsfield and Kling (AS-01), and the two FE-00 design skills (all 2026-12-31). Repo rules ([`../../AGENTS.md`](../../AGENTS.md), [`coding-guidelines.md`](coding-guidelines.md), the storyboard) always win over a skill's generic advice.

---

## 1. Skills

Sources checked on skills.sh and GitHub on **2026-12-22**. Preference: official source, then the one the sister projects already use. Installed per project (`npx skills add <source> --skill <name>`, without `-g`), so they live in `.claude/skills/` and are pinned in `skills-lock.json`, as in Unblock and CarLedger.

| Skill | Source | Use it for | Install in |
| --- | --- | --- | --- |
| `frontend-design` | `anthropics/skills` (official) | Visual direction, avoiding the generic AI look | FE-00 |
| `web-design-guidelines` | `vercel-labs/agent-skills` (official) | UI review: accessibility and UX rules | FE-00 |
| `vercel-react-best-practices` | `vercel-labs/agent-skills` (official) | React / Next.js components and performance | FE-01 |
| `vercel-composition-patterns` | `vercel-labs/agent-skills` (official) | Component composition | FE-01 |
| `next-dev-loop` | `vercel/next.js` (official) | Verify runtime behaviour in a running `next dev` | FE-01 |
| `next-performance` | `vercel/next.js` (official) | Next.js performance guidance | FE-01 |
| `vitest` | `antfu/skills` | Content and util tests | FE-01 |
| `playwright-cli` | `microsoft/playwright-cli` (official) | Drive the browser to check a page; scripted recordings (AS-02) | FE-01 |
| `playwright-best-practices` | `currents-dev/playwright-best-practices-skill` | Smoke, reduced-motion and keyboard tests | FE-01 |
| `accessibility` | `addyosmani/web-quality-skills` | WCAG checks | FE-01 |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-plugins`, `gsap-performance`, `gsap-utils` | `greensock/gsap-skills` (official, GreenSock) | Every animation: pin, scrub, horizontal scroll, SplitText, `useGSAP` cleanup, performance | FE-03 |
| `core-web-vitals` | `addyosmani/web-quality-skills` | LCP, CLS, INP work | FE-03 |
| `seo` | `addyosmani/web-quality-skills` | Metadata, structured data, sitemap audits | Not installed: FE-08 was done with the Next.js docs and its own tests |
| `vercel` plugin 0.56.0 | `vercel@claude-plugins-official` (official) | Deployment: guidance, commands and the Vercel MCP server. Replaces the planned `deploy-to-vercel` skill. Every change through the MCP is confirmed by the user | Installed for the user, not the repo (FE-09, 2027-01-01) |
| `higgsfield-*` (9 skills) | `higgsfield-ai/skills` (official) | Hero images and video through the Higgsfield CLI. In this repo only `higgsfield-generate` is expected to be used; `higgsfield-websites` never builds this site | AS-01 (installed 2026-12-31) |

`gsap-frameworks` (Vue/Svelte) is not installed: the project is React only.

### 1.1 References, not installed

| Resource | Why not installed | How it is used |
| --- | --- | --- |
| `DEV/SKILL (1).md` (video-to-website) | Third-party skill with another machine's paths and rules that conflict with ours (center-text bans, 800 vh minimum) | Technique reference for AS-01 and FE-03 (frames → canvas) |
| `DEV/GEMINI.md` (cinematic landing builder) | Asks fixed questions and builds a whole site in one go: against the spec workflow | Moodboard reference for FE-00 |
| `DEV/repo-taste-skill` (Leonxlnx/taste-skill) | Unknown author; must be read first | FE-00 may install it after the user and the agent read it |
| `scrollytelling` (doodledood), `scroll-experience` (davila7) | Low-use, unknown authors; the official GSAP skills cover the technique | Not used |

## 2. MCP servers

Declared in `.mcp.json` (OAuth on first use with `/mcp`; never tokens in the file).

| Server | Use | Install in |
| --- | --- | --- |
| `context7` | Up-to-date docs of Next.js, next-intl, GSAP, Lenis, zod, Playwright | FE-01 |
| `next-devtools` (`next-devtools-mcp`) | Next.js runtime view while developing | FE-01 |
| `chrome-devtools` (`chrome-devtools-mcp`, official) | Performance traces and Lighthouse audits from the agent | FE-03 (verify package name then) |
| `playwright` | Browser control when the CLI skill is not enough | Only if needed |
| `kling` (`https://kling.ai/mcp`) | Image and video generation with start and end frames. Local scope (Steven's `~/.claude.json`, not `.mcp.json`); OAuth done | AS-01 (installed 2026-12-31) |

GitHub is used through the `gh` CLI (no MCP server).

## 3. Local tools

| Tool | Use | Install (Windows) | Install in |
| --- | --- | --- | --- |
| GitHub CLI (`gh`) | See private repos, create repos, edit descriptions/topics, archive, PRs | `winget install GitHub.cli` → `gh auth login` (the user logs in) | GH-01 |
| gitleaks | Secret scan over git history before any push | `winget install gitleaks` | GH-01 |
| Higgsfield CLI (`higgsfield`) | Generate images and video; `higgsfield generate cost …` shows the price before spending | `npm i -g --allow-scripts=@higgsfield/cli @higgsfield/cli` → `higgsfield auth login` (the user logs in) → `higgsfield workspace set <id>` | AS-01 (installed 2026-12-31, v1.2.5) |
| ffmpeg | Frames and video transcoding | `winget install Gyan.FFmpeg` | GH-01 |
| OBS Studio | Screen recordings that are not scriptable | `winget install OBSProject.OBSStudio` | AS-02 |
| Node.js 26 | Runtime (already installed: v26.15.1) | — | — |
| .NET 10 SDK | Running the .NET projects for recordings (already installed: 10.0.401) | — | — |

## 4. When to use what (summary for agents)

| Task involves… | Use |
| --- | --- |
| Visual direction, storyboard, UI review | `frontend-design`, `web-design-guidelines`, `accessibility` |
| React / Next.js code | `vercel-react-best-practices`, `vercel-composition-patterns`, MCP `context7` |
| Any animation | `gsap-*` skills, [`frontend/motion.md`](frontend/motion.md) |
| Performance | `core-web-vitals`, `next-performance`, MCP `chrome-devtools` |
| Checking a page in the browser | `playwright-cli`, `next-dev-loop` |
| Tests | `vitest`, `playwright-best-practices` |
| SEO | `seo`, [`seo.md`](seo.md) |
| GitHub repos (GH specs) | `gh` CLI, gitleaks, [`delivery/version-control.md`](delivery/version-control.md) §6 |
| Images and videos | sharp, ffmpeg, `npm run assets:check`, [`assets/pipeline.md`](assets/pipeline.md) |

## 5. Claude Code project setup (proposed for FE-01, needs the user's OK)

| Item | What it does |
| --- | --- |
| `.claude/settings.json` permissions | Allow-list for `npm run lint/typecheck/test/build`, `git status/diff/log`, `gh repo view/list` |
| Hook after edits | Run Prettier on the edited file |
| Hook before tools | Block reading or printing `.env` files |
| Project skill `/start-spec <ID>` | Branch from `dev`, set the spec `In progress`, read the context of AGENTS.md §3, propose the plan |
| Project skill `/close-spec <ID>` | Run the Definition of Done (incl. Lighthouse), draft the close-out, update the specs README, prepare the PR text |

Everything in this section is a proposal: it is added only when the user agrees (golden rule).
