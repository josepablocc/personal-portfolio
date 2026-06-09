# josecamacho.dev — Portfolio

Personal portfolio for **Jose Pablo Camacho Cerdas** — Platform / Backend / Cloud & DevOps Engineer.

A single-page site with a green-black, terminal-inspired design system, scroll animations, an
auto-scrolling tech carousel, and a live Costa Rica timezone widget.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | **Next.js 15** (App Router) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS** + design tokens in [`claude/STYLE.md`](claude/STYLE.md) |
| Animation | **Framer Motion** |
| Fonts | **Geist Mono / Geist Sans** (`geist`) |
| Icons | **lucide-react** + **react-icons** (Simple Icons / Font Awesome) |
| Tooling | **Docker**, **Make**, npm |
| CI / Deploy | **GitHub Actions → GitHub Pages** (static export) |

## Quick start

```bash
make            # list all available targets
make install    # install dependencies
make dev        # run locally → http://localhost:3000
```

## Documentation

- **[docs/development.md](docs/development.md)** — running locally, Make targets, Docker.
- **[docs/content.md](docs/content.md)** — editing copy & links (all in `lib/site.ts`).
- **[docs/deployment.md](docs/deployment.md)** — deploying to GitHub Pages.

## License

© Jose Pablo Camacho Cerdas. All rights reserved.
