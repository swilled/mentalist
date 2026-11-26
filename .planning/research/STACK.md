# Stack Research

**Domain** · Timed mental arithmetic and browser-local progress tracking  
**Researched** · 2026-11-25  
**Confidence** · High for platform capabilities and verified package releases. Medium for the projected benefit of each choice until the first release is profiled.

## Recommended Stack

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vite with the vanilla TypeScript template | 8.3.8 | Local development and static production build | Four views and one timed interaction fit a small browser app. Vite supplies the module bundler and the development server. [Release](https://github.com/vitejs/vite/releases/tag/v8.3.8), [templates and runtime requirements](https://vite.dev/guide/) |
| TypeScript | 7.0.2 | Type the round state, operand ranges, settings and persisted records | Differentiate running rounds from completed records and catch incompatible settings at module boundaries. Run `tsc --noEmit` alongside the Vite build. [Release](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2), [Vite TypeScript guide](https://vite.dev/guide/features.html#typescript) |
| Node.js | 24 LTS | Build and development tooling | The workspace has 24.14.0, which satisfies the current Vite engine requirement. Use a maintained 24.x patch release for development and CI. Static output can use any suitable HTTPS file host. [Node release status](https://nodejs.org/en/about/previous-releases), [Vite static deployment](https://vite.dev/guide/static-deploy.html) |
| Native DOM and CSS | Browser platform | Round controls, timer dial, live game and results | Use actual form controls and a stable text input that stays mounted during problem changes. CSS custom properties can carry Still's typography, colors and spacing across views. |
| IndexedDB with `idb` | 8.0.4 for the wrapper | Store round history and optionally the last settings | Versioned, asynchronous, transacted records prevent whole-history rewrites and allow a drill-plus-date index. The wrapper gives a small promise-based typed API. [IndexedDB](https://w3c.github.io/IndexedDB/), [idb documentation](https://github.com/jakearchibald/idb), [release](https://github.com/jakearchibald/idb/releases/tag/v8.0.4) |
| Data-driven inline SVG with semantic HTML | Browser platform | One score-over-time line or dot chart | One series needs a scale, labelled axes, and points. Keep the visible chart aligned with Still and pair it with a text summary and a date-and-score table or list for the same filtered data. [W3C guidance on complex graphics](https://www.w3.org/WAI/tutorials/images/complex/) |

Package versions were cross-checked against npm metadata and upstream release tags. Separate type checking matters because Vite transpiles TypeScript. Node serves development and builds production assets. No server runtime is required for the deployed app.

## Implementation Notes

- Keep the generator, scoring, round settings normalization, and chart data shaping in plain TypeScript modules. The browser view can change without moving the game's state machine.
- Give each active round a deadline, and reconcile it in input handling, periodic display updates, and foreground resume. Browser timer callbacks can be delayed when a page is hidden. A monotonic clock handles system clock changes, but cross-platform behavior during OS sleep varies. Decide on resume semantics explicitly and verify them on a phone. [Chrome timer throttling](https://developer.chrome.com/blog/timer-throttling-in-chrome-88/), [MDN on high-resolution time](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now#ticking_during_sleep)
- Save one versioned record per completed round. Use a unique round ID as the primary key and derive comparison keys from the resolved duration, enabled operations and their effective ranges. A `[drillKey, completedAt]` index can read one chart series in date order. Wait for the transaction to commit before indicating the round was saved.
- Treat history as browser-profile and origin scoped, with a graceful path for a denied or failed database open. The game can still finish and show a score in memory. [Storage for the web](https://web.dev/articles/storage-for-the-web)
- Choose a point for one score, a short trend for multiple scores, and explanatory text for an empty series. Render the chart and comparison table from the same series calculation, and use a drill filter that works with touch and keyboard. A tooltip can supplement this path when a visible point has room for a usable target. [W3C guidance on complex graphics](https://www.w3.org/WAI/tutorials/images/complex/)

## Alternatives Considered

| Category | Recommendation for v1 | When to reconsider |
|----------|-----------------------|--------------------|
| UI rendering | Plain TypeScript render/update functions | Use a lightweight component framework if a phase identifies repetitive lifecycle, navigation or view state machinery. Keep the generator and scoring independent of UI choices. [Vite template options](https://vite.dev/guide/) |
| Data | IndexedDB for completed rounds | `localStorage` can serve one small last-settings preference. An unbounded JSON history makes writes synchronous and creates read–modify–write races across tabs. [Web Storage standard](https://html.spec.whatwg.org/multipage/webstorage.html), [browser storage guidance](https://web.dev/articles/storage-for-the-web) |
| Chart | Inline SVG with equivalent HTML data | Consider Chart.js if multiple series, scales and richer navigation become required. Its canvas output still needs an accessible name and a detailed text or tabular equivalent. [Chart.js accessibility documentation](https://www.chartjs.org/docs/latest/general/accessibility.html), [W3C chart accessibility guidance](https://www.w3.org/WAI/tutorials/images/complex/) |
| Infrastructure | Static HTTPS hosting and browser-local history | A backend and identity become useful if users need cross-device sync, shared leaderboards, or central backups. Browser-local durability and account sync are separate product decisions. |

## Delivery and Verification

The documented vanilla TypeScript scaffolder command is `npm create vite@latest -- --template vanilla-ts`. Pin the chosen dependencies in the project manifest and lockfile after scaffolding. Use a real browser to verify keyboard focus, exact expiry, replay, and chart data after reload. Playwright's clock can simulate the wait in an end-to-end check if that tool is selected. [Vite scaffolding](https://vite.dev/guide/#scaffolding-your-first-vite-project), [Playwright clock](https://playwright.dev/docs/clock)

---
*Stack research for Mentalist. Researched 2026-11-25.*
