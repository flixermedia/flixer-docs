<div align="center">

<img src="https://raw.githubusercontent.com/flixermedia/flixer/main/resources/logo/flixer-logo.png" alt="Flixer logo" width="112" />

# Flixer Docs

**Platform documentation for Flixer, built with Astro Starlight.**

[Flixer](https://github.com/flixermedia/flixer) · [Live Docs](https://docs.flixer.dev) · [Report an issue](https://github.com/flixermedia/flixer-docs/issues)

</div>

---

> [!NOTE]
> **Role in Flixer:** Source for [docs.flixer.dev](https://docs.flixer.dev), published via GitHub Pages. For product installation, start with [Flixer](https://github.com/flixermedia/flixer) or [get.flixer.dev](https://get.flixer.dev).

## Run locally

Requires Node.js 20+:

```bash
npm ci
npm start
```

Build and preview the production site (`DOCS_URL` and `DOCS_BASE_URL` override the site URL and base path):

```bash
npm run build
npm run preview
```

Run `npm run build` and `npm run typecheck` before submitting changes.

## Structure

- `src/content/docs/` — Guides and service references (`index.mdx` is the landing page).
- `src/styles/custom.css` — Site theme.
- `src/components/` — Starlight component overrides.
- `astro.config.mjs` — Site and navigation configuration.
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment.

## Ecosystem

Part of the [Flixer](https://github.com/flixermedia/flixer) platform. See the [ecosystem guide](https://docs.flixer.dev/ecosystem) for all services.

## Contributing

Documentation improvements and pull requests are welcome. Open an [issue](https://github.com/flixermedia/flixer-docs/issues) or submit a pull request against `src/content/docs/` (do not commit `dist/`).

## Licence

Check the applicable licence for this component before redistributing it.

---

<div align="center">

**Your media. Your server. Your rules.**

</div>
