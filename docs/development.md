# Development

## Requirements

- **Node 18+** (and npm) for local development, **or** just **Docker**.

## Quick start (local)

```bash
make install    # install dependencies
make dev        # dev server with hot reload → http://localhost:3000
```

Don't have `make`? The equivalents are `npm install` and `npm run dev`.

## Make targets

Run `make` (or `make help`) to list them.

| Target | What it does |
| --- | --- |
| `make help` | List targets (default) |
| `make install` | Install dependencies |
| `make dev` | Dev server locally (hot reload) |
| `make build` | Production build |
| `make start` | Build, then start the production server |
| `make lint` | Lint the project |
| `make clean` | Remove `.next`, `out`, `node_modules` |
| `make docker-build` | Local build, then package into a Docker image |
| `make docker-run` / `make up` | Build + run the app in Docker |
| `make docker-dev` | Dev server fully inside Docker (hot reload) |
| `make docker-stop` | Stop the running container |

## Run with Docker

`make docker-run` builds the app locally (fast, native) and then packages the standalone
output into a slim image and runs it — so the Docker step is just quick file-copies, no slow
in-container compile:

```bash
make docker-run    # local build → package → run → http://localhost:3000
make docker-stop   # stop it
```

Override the port: `make docker-run PORT=8080`.

- `make docker-run` needs **Node + Docker** (build locally, run in a container). Fast and reliable.
- `make docker-dev` needs **only Docker** — it installs and runs everything in the container.

## Project structure

```
app/            # Next.js App Router (layout, page, globals.css, icon.svg)
components/      # UI components (Hero, Skills, Projects, TechStack, …)
  ui/           # small primitives (Card, Chip, Reveal)
lib/site.ts     # ALL content & links (single edit point)
claude/STYLE.md # design system / tokens
docs/           # this documentation
```
