# Repository instructions

## Project structure

- `src/pages/index.astro` renders the Watch Guide, and `src/pages/chronology.astro` renders the Event Chronology.
- `src/catalog.json` stores production metadata and watch order. `src/chronology-events.mjs` stores sourced events, and `src/chronology.mjs` validates and groups them for rendering.
- `src/art/` contains local posters and the shared banner. `src/components/` contains shared navigation and analytics, and `src/style.css` contains shared styles.

## Working in this repo

- Use Node.js 24 and npm. Install from `package-lock.json` with `npm ci`. Commit source files and leave generated `dist/` and `.astro/` files out of changes.
- Keep internal routes compatible with the `/mcu-timeline/` base path configured in `astro.config.mjs`. Reuse `SiteNav.astro` for navigation between the two views.
- Keep production and event IDs stable because they connect the data and serve as page anchors. When adding a production, include its poster and at least one sourced event that references its catalog ID. The chronology build validates coverage and references.
- Preserve keyboard navigation and ensure both views remain readable with JavaScript disabled. Follow nearby Astro, JavaScript, and CSS conventions.

## Verification

- Run `npm run build` after code or timeline data changes.
- Run `npm test` against a running site for changes to the rendered views or data. The Playwright suite checks both routes, multiple viewport sizes, keyboard interaction, filters, and the no-JavaScript fallback. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and source conventions.
