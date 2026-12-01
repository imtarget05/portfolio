# Architecture repair verification — 1 December 2026

This change repairs the existing Next.js portfolio. It does not publish a new Render deployment or modify the standalone immersive application.

## Repaired behavior

- Project and infrastructure explorers select an available diagram rather than assuming a `system` key. Unavailable tabs are not displayed.
- SVG viewers have a visible responsive canvas, bounds that include all nodes, unique arrow markers and connectors terminating at node boundaries.
- Viewer controls support zoom, reset, keyboard/pointer pan, keyboard node selection, fullscreen/expanded view and standalone SVG downloads. Expanded view allows two-axis touch panning; inline mobile view preserves vertical page scrolling.
- Architecture, project and CV pages include the required language provider. The CV page retains server-side metadata and client-side localization.
- Navigation has a compact desktop layout, a keyboard-accessible complete menu and valid homepage-section links from subpages. Skills has a page-level heading.
- Removed broken CV variant links; the existing text file is explicitly a draft preview. No generated CV PDFs were published without review.
- Lockfile repaired so `npm ci` works. Generated browser reports are no longer tracked.

## Content evidence

- TOEIC LR certificate image: test 10 January 2025, valid through 10 January 2027, 595/990.
- TOEIC SW certificate image: test 6 April 2025, valid through 5 April 2027, combined 210/400. Test dates are not labeled as issue dates.
- ERA WordPress internship, August–October 2026, follows the supplied correction. A Professional CV was not available for independent verification.
- Expected graduation remains 2027. LinkedIn URL is canonicalized without editing the account.
- Architecture data uses source snapshots linked with immutable commit URLs. Configured deployment is distinguished from production verification; Render manual deployment remains separate from CI.

## Release boundaries

The existing dependency audit fails. At review time the root audit reports 15 findings (2 critical, 11 high, 2 moderate), and the unchanged immersive dependency tree reports 6 findings (3 critical, 1 high, 2 moderate). Existing security gates were not weakened. Resolving all findings requires a separately verified dependency migration, including leaving the unsupported Next.js 14 line; a patch-only update does not clear the audit.

Docker build could not run because the local Docker daemon is not running. Live database/Workers AI behavior is not certified by UI tests. Source configuration has Render `autoDeploy: false`; pushing a branch does not update production.

## Local verification results

| Check | Result |
| --- | --- |
| npm ci | Passed after lockfile repair |
| npm run lint | Passed, no warnings |
| npm run type-check | Passed |
| npm run build | Passed, includes /architecture and /cv |
| Full Playwright suite against production build | 66 passed (desktop and mobile) |
| Responsive layouts | 375, 390, 430, 1280, 1440 px checked |
| Dependency audit | Failed; findings and boundary above |
| Docker build | Blocked; Docker daemon unavailable |
| Render deployment | Not performed |

## Reproduce checks

```sh
npm ci
npm run lint
npm run type-check
npm run build
npx playwright install chromium
npx playwright test --workers=2
```

On an older host unsupported by the installed Playwright browser bundle, an existing compatible Chromium executable can be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/path/to/chromium`. CI continues using the default Playwright browser.

Browser tests cover desktop and mobile projects, 375/390/430/1280/1440 px layouts, every supplied explorer, viewer controls, CV dates and draft link, navigation, role/project routes and existing homepage flows. Width-specific screenshots are generated in ignored `test-results/` directories.
