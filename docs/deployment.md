# Deployment — GitHub Pages

The site deploys to **GitHub Pages** as a static export via GitHub Actions.

Workflow: [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml).

## How it works

- `next build` runs with `STATIC_EXPORT=true`, producing a static site in `out/`
  (see [`next.config.ts`](../next.config.ts)).
- `PAGES_BASE_PATH` prefixes all asset URLs so they resolve under the project subpath.
- The workflow uploads `out/` and publishes it to Pages.

## One-time setup

1. Push this repo to GitHub (default branch **`main`**).
2. On GitHub: **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.
3. Every push to `main` (or a manual "Run workflow") builds and deploys.

Live URL (project page):

```
https://josepablocc.github.io/personal-portfolio/
```

## Preview the static export locally

```bash
STATIC_EXPORT=true PAGES_BASE_PATH=/personal-portfolio npm run build
npx serve out      # then open the printed URL
```

## Switching to a root URL or custom domain

The site is at the `/personal-portfolio` subpath because the repo is a *project* page. To serve at
a **root** URL, change `PAGES_BASE_PATH` to `""` in the workflow, then either:

- **Custom domain** (e.g. `josecamacho.dev`): add a `public/CNAME` file containing the domain, set it
  under **Settings → Pages → Custom domain**, and point the domain's DNS at GitHub Pages.
- **User site**: rename the repo to `josepablocc.github.io` (one per account; serves at the root).

> Docker and `npm run start` are unaffected — they use the default standalone build (no
> `STATIC_EXPORT`), so `output` stays a Node server for those. See
> [development.md](development.md).
