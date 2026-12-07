# MCU Timeline

MCU Timeline is an independent fan guide to the Marvel Cinematic Universe in story order. Browse the [Watch Guide](https://acwilan.github.io/mcu-timeline/) or the [Event Chronology](https://acwilan.github.io/mcu-timeline/chronology/).

- **Watch Guide** groups productions by the year of their main story and gives each a spoiler-light premise. It opens in films-only mode, with a switch to include TV series, shorts, and specials.
- **Event Chronology** traces individual events, including flashbacks and credits scenes. Filter by production to explore the main timeline, alternate universes, and events outside time. Entries contain spoilers and link to their sources.

## Run locally

Use Node.js 24 and npm, matching the GitHub Pages workflow. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open `http://localhost:4321/mcu-timeline/` for the Watch Guide or `http://localhost:4321/mcu-timeline/chronology/` for the Event Chronology.

Build the static site into `dist/` with `npm run build`. Serve the built output locally with `npm run preview`. GitHub Actions deploys to GitHub Pages on pushes to `main` and supports manual runs.

Google Tag Manager is optional. To enable it locally, copy `.env.example` to `.env` and set `PUBLIC_GTM_ID` to a `GTM-…` container ID. For GitHub Pages, set the GitHub Actions repository variable of the same name. Leave it empty to disable analytics.

## Contributing

For timeline edits, source guidance, and browser test commands, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The project code uses the ISC license. See [LICENSE.md](LICENSE.md) for the terms and third-party artwork notice.
