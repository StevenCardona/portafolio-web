# Portafolio web — Steven Cardona

*De la idea al producto.* An immersive, scroll-driven portfolio that shows Steven's projects the way Apple shows a product. The hero is a night studio by the sea: as you scroll, the camera visits its monitors and enters the projects. Each featured project is a full-screen chapter with its own page. A technology filter shows every project, with its demo or its GitHub repository.

| | |
| --- | --- |
| Stack | Next.js (App Router) · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · Lenis · next-intl (es/en) · content in versioned JSON files (no backend) |
| Status | Design approved (2026-12-31): open [`docs/design/wireframes/index.html`](docs/design/wireframes/index.html). The site is being built. Progress: [`docs/specs/README.md`](docs/specs/README.md) |

## Run it

Node 26 (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:3004
```

Every other command: [`AGENTS.md`](AGENTS.md) §9.

## Documentation map

| I want to… | Read |
| --- | --- |
| Understand the portfolio: goal, audience, sections (start here) | [`docs/context/knowledge-base/README.md`](docs/context/knowledge-base/README.md) |
| See which projects go in, how they are grouped and their state | [`docs/context/knowledge-base/03-proyectos.md`](docs/context/knowledge-base/03-proyectos.md) |
| Know how every repo is organised on GitHub | [`docs/context/knowledge-base/04-github-y-repositorios.md`](docs/context/knowledge-base/04-github-y-repositorios.md) |
| See the scroll experience, beat by beat | [`docs/context/knowledge-base/06-experiencia-inmersiva.md`](docs/context/knowledge-base/06-experiencia-inmersiva.md) |
| Generate the images and videos with AI | [`docs/context/knowledge-base/07-assets-con-ia.md`](docs/context/knowledge-base/07-assets-con-ia.md) |
| See how it is built (overview) | [`docs/context/architecture.md`](docs/context/architecture.md) |
| Add a project, change a link, switch a video for a live demo | [`docs/context/content/workflow.md`](docs/context/content/workflow.md) |
| Work on the web app | [`docs/context/frontend/`](docs/context/frontend/architecture.md) |
| Work on animations | [`docs/context/frontend/motion.md`](docs/context/frontend/motion.md) |
| Write code the project's way | [`docs/context/coding-guidelines.md`](docs/context/coding-guidelines.md) |
| Branch, commit, open a PR, deploy | [`docs/context/delivery/`](docs/context/delivery/version-control.md) |
| Know which skills and MCP servers agents use | [`docs/context/tooling.md`](docs/context/tooling.md) |
| Know why things are the way they are | [`docs/context/decisions.md`](docs/context/decisions.md) |
| Know what is built, what is next and the phase 2 backlog | [`docs/specs/README.md`](docs/specs/README.md) |
| See the visual system | [`docs/design/DESIGN.md`](docs/design/DESIGN.md) |
| Change code | [`AGENTS.md`](AGENTS.md) first |
