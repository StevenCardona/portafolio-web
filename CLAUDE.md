# CLAUDE.md

@AGENTS.md

## Claude Code specifics

- **Golden rule first (AGENTS.md §1):** simple, clean, professional. Never add files, abstractions, packages or features that were not asked for — propose them instead.
- When starting a spec: read AGENTS.md §3, then show a short plan (tasks + files to create) and wait for the user's OK.
- Before merging into `dev`: show what was done and the acceptance evidence, and ask.
- Reply to the user in Spanish; code, specs, commits and technical docs in English (the knowledge base stays in Spanish).
- Portfolio facts (projects, texts, links, numbers about Steven) only from `docs/context/knowledge-base/` and `content/`. If a fact is missing, mark it `[por confirmar]` and ask; never invent years of experience, clients, results or metrics.
- Verify against the running site, not only tests: run `npm run dev` in the background, check the page in the browser at desktop and 360 px, with and without reduced motion, then stop it. Throwaway scripts go in the scratchpad; reusable checks go in the repo.
- Animation work: measure, do not guess. Every spec that touches motion records the Lighthouse score and the weight of what it loads (see `docs/context/knowledge-base/08-seo-y-rendimiento.md`).
- GH specs work inside **other repositories**: read that repo's own `AGENTS.md` first and follow its rules there. Never push, create, rename, archive or change the visibility of a GitHub repository without the user's explicit OK for that repository.
- Never publish personal documents or secrets: before the first push of any repo, run the secret scan of `docs/context/delivery/version-control.md` §6 over its whole history and show the result.
- Free AI tiers change often: before relying on a limit or a price, check it and write the date you checked it.
- Code style and structure: follow `docs/context/coding-guidelines.md` and the area docs on every change. If a case is not covered, propose the rule and add it there once the user agrees.
- Git: commit on the spec branch as you go; push, open a PR, merge or touch `main` only after asking ([`docs/context/delivery/version-control.md`](docs/context/delivery/version-control.md)).
