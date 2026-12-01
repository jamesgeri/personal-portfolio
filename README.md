# James Geri — Composition Notebook (`james.geri.io`)

An interactive black-and-white marble composition notebook portfolio built with Vite, React, and TypeScript.

## Features

- **Physical 3D Page-Flip Engine:** Opens from a closed marble cover into two-page college-ruled spreads with stacked fore-edge thickness, spine gutter shading, interactive edge/corner drag-to-flip, multi-page riffle transitions, and keyboard navigation (`←` / `→` / `Home` / `End`).
- **Tasteful Finance-Informed Stationery Design:** College-ruled archival paper, inside-cover Index & Quick Reference table, ledger-structured project metadata, vellum-taped exhibits, muted stationery index dividers, and calling-card correspondence slip.
- **Responsive & Accessible:** Adapts cleanly to a swipeable single-page composition notebook on mobile (`<= 900px`), respects `prefers-reduced-motion`, manages `inert` focus trapping on non-visible pages, and announces page turns via a polite live region.

## Updating Placeholder Content

All portfolio copy, projects, experience entries, toolkit tags, and contact links live in a single file:

- `src/data/notebook.ts`

To replace a placeholder project diagram with a real screenshot or photograph:
1. Save the image inside `public/` (for example, `public/meridian.png`).
2. Add `imageUrl: '/meridian.png'` and `imageAlt: 'Description of project'` to that project entry in `src/data/notebook.ts`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment (GitHub Pages + Squarespace DNS)

- `public/CNAME` contains `james.geri.io`.
- `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on pushes to `main`.
- In **Squarespace Domains** (`geri.io` DNS settings), add a CNAME record:
  - **Host:** `james`
  - **Type:** `CNAME`
  - **Data:** `danielgeri.github.io`
