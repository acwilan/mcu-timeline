# Contributing

Corrections to watch order, event dates, sources, and site behavior are welcome. If you open an issue or pull request about the timeline, identify the production or event and link to the reference that supports the change. [GitHub issues](https://github.com/acwilan/mcu-timeline/issues)

## Edit timeline data

### Watch Guide

- Update `src/catalog.json`. Use `year` for the release year and `storyYear` for the main story’s in-universe year. Use a negative year for BCE or `null` for a production with no fixed year. Use `setting` for optional display text, such as a range.
- Follow Marvel’s MCU timeline for catalog coverage and ordering within a story year. Existing array order is preserved within each year. Keep premises short, original, and spoiler-light.
- For a new production, add a unique ID following the existing IMDb-based convention, provide a matching WebP poster in `src/art/`, and add at least one corresponding chronology event.

### Event Chronology

- Update `src/chronology-events.mjs`. Follow the existing `production()` and `event()` calls. Use a unique kebab-case event ID and a short, original summary. Add references that support the event and any inferred placement.
- Use signed years for dated events, `endYear` for ranges, `approximate: true` for inferred dates, and `null` for an unknown year. Use `universe` for an alternate timeline and `outsideTime: true` with a `null` year for events outside time.
- If the same event appears in several productions, list the additional catalog IDs in `alsoIn` so one event appears under each relevant filter. Events with the same start year retain their order in the source file.

## Verify changes

From the repository root, install dependencies with Node.js 24, install Playwright’s Chromium, and start the development server.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Run the build and browser tests in a second terminal with the server still running.

```sh
npm run build
npm test
```

The browser suite defaults to `http://localhost:4321/mcu-timeline/`. If you use another host or port, set `URL` to the full Watch Guide URL, including the trailing slash. This command uses port 4322.

```sh
URL=http://localhost:4322/mcu-timeline/ npm test
```

In the pull request, summarize the change, list the checks you ran, and include screenshots for visual changes.
