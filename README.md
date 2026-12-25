# VeloDS.Docs

Public documentation for [VeloDS](https://velods.app), published with GitHub Pages.

## Development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Build the production site with:

```bash
npm run build
```

## Publishing

Pushes to `main` build and deploy the `_site` directory through GitHub Actions.

The public URL is `https://docs.velods.com`.

## Content conventions

- Write English Markdown in `src/`.
- Use fictional, non-sensitive examples.
- Keep the manual aligned with the current VeloDS experience.
- Do not add analytics until privacy and reporting requirements have been defined.
- Route support and enquiries to [velods.com](https://velods.com), not this repository.

## Custom domain

The repository includes `CNAME` for `docs.velods.com`. DNS is managed outside this repository. `docs` points to `nvgogh.github.io`; GitHub Pages serves the verified custom domain at the site root.
