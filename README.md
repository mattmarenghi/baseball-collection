# The Baseball Collection

An Astro prototype for a private archive of autographed baseballs.

## Local development

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown by Astro. To make a production build:

```bash
npm run build
npm run preview
```

## Content workflow

The prototype data is in [`src/data/collection.ts`](src/data/collection.ts). Player records and display case records are intentionally separate from the page components.

To add a player, add a new object to `players` with a permanent `slug`, name, role, years, biography, and achievements. Then add that slug to the appropriate case record when the physical association is confirmed.

To add a display case, add a new record to `cases`, copy its photograph into `public/images/cases/`, and keep the slug stable for QR codes.

Uncertain identities should remain marked as pending instead of being guessed.

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the `dist/` directory to GitHub Pages whenever `main` changes. In the repository settings, set Pages to **GitHub Actions** as the source.

The current project-site URL is expected to be:

```text
https://mattmarenghi.github.io/baseball-collection/
```

When the custom domain is ready, update `site` and `base` in `astro.config.mjs`, then add the domain in GitHub Pages settings.

## CMS note

Pages CMS is intended to become the owner-facing editing layer. The prototype keeps sample content in one typed data module so the first visual build stays compact. Before inviting nontechnical editors, migrate players and cases into individual Markdown or JSON records and add a root `.pages.yml` configuration for those folders. This avoids exposing a misleading form against the temporary prototype data shape.
