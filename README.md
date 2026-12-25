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

The planned public URL is `https://docs.velods.com`. Until DNS is configured, GitHub Pages publishes the project site at `https://nvgogh.github.io/VeloDS.Docs/`.

## Content conventions

- Write English Markdown in `src/`.
- Use fictional, non-sensitive examples.
- Keep the manual aligned with the current VeloDS experience.
- Do not add analytics until privacy and reporting requirements have been defined.
- Route support and enquiries to [velods.com](https://velods.com), not this repository.

## Custom domain

The repository includes `CNAME` for `docs.velods.com`. DNS is managed outside this repository. Configure a CNAME record for `docs` pointing to `nvgogh.github.io`, then verify `velods.com` under the GitHub account settings before enabling HTTPS enforcement in Pages.
