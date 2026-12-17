# Baseball Collection project instructions

## Purpose

This is a static Astro website for a private collection of autographed baseballs. Visitors usually arrive by QR code while standing in front of a physical display case.

## Architecture

- Astro generates the site statically; do not add a backend or database.
- Collection content currently lives in `src/data/collection.ts` as structured records. The next content migration should move player and case records into individual JSON or Markdown files so Pages CMS can edit them independently.
- Case slugs are permanent because they are used in QR codes.
- A case record preserves physical order through row and column position data when the full collection is entered.
- Never infer a player identity from an unclear photograph. Use `needs-review` or `Identification in progress` instead.

## Design principles

- Museum-like, editorial, warm, and restrained.
- Use the cream, navy, muted red, and brass palette already established in the global layout.
- Prioritize mobile readability and large touch targets.
- Keep motion subtle and use transform/opacity only.
- Prefer high-quality case photography and short, carefully edited copy.

## Conventions

- Use TypeScript for data and Astro components.
- Use accessible landmarks, labels, alt text, and keyboard-friendly links.
- Use the `/baseball-collection/` base path for internal links because the site is hosted from a GitHub Pages project site.
- Run `npm run build` before committing.
- Keep sample or unverified content visibly labeled until the owner confirms it.
