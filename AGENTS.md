<!-- GSD:project-start source:PROJECT.md -->
## Project

**Mentalist**

Mentalist is a browser game for building mental arithmetic speed, including practice for quant interview candidates. Players solve one problem at a time against the clock, then see their score and can immediately play again. The interface follows Still, the approved minimalist concept built around a watch-style countdown.

**Core Value:** Players can get into a round immediately and stay focused on doing the math as quickly as they can.

### Constraints

- **Gameplay** — Keep the answer field focused through the round, advance on a match without an Enter requirement, and accept answers only while time remains.
- **Visual design** — Keep the active problem and answer field prominent. Use the dial, type, and spacing to give the interface its character.
- **Scope** — Ship an arithmetic game first. The first release should feel complete as a repeatable timed drill.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vite with the vanilla TypeScript template | 8.3.8 | Local development and static production build | Four views and one timed interaction fit a small browser app. Vite supplies the module bundler and the development server. [Release](https://github.com/vitejs/vite/releases/tag/v8.3.8), [templates and runtime requirements](https://vite.dev/guide/) |
| TypeScript | 7.0.2 | Type the round state, operand ranges, settings and persisted records | Differentiate running rounds from completed records and catch incompatible settings at module boundaries. Run `tsc --noEmit` alongside the Vite build. [Release](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2), [Vite TypeScript guide](https://vite.dev/guide/features.html#typescript) |
| Node.js | 24 LTS | Build and development tooling | The workspace has 24.14.0, which satisfies the current Vite engine requirement. Use a maintained 24.x patch release for development and CI. Static output can use any suitable HTTPS file host. [Node release status](https://nodejs.org/en/about/previous-releases), [Vite static deployment](https://vite.dev/guide/static-deploy.html) |
| Native DOM and CSS | Browser platform | Round controls, timer dial, live game and results | Use actual form controls and a stable text input that stays mounted during problem changes. CSS custom properties can carry Still's typography, colors and spacing across views. |
| IndexedDB with `idb` | 8.0.4 for the wrapper | Store round history and optionally the last settings | Versioned, asynchronous, transacted records prevent whole-history rewrites and allow a drill-plus-date index. The wrapper gives a small promise-based typed API. [IndexedDB](https://w3c.github.io/IndexedDB/), [idb documentation](https://github.com/jakearchibald/idb), [release](https://github.com/jakearchibald/idb/releases/tag/v8.0.4) |
| Data-driven inline SVG with semantic HTML | Browser platform | One score-over-time line or dot chart | One series needs a scale, labelled axes, and points. Keep the visible chart aligned with Still and pair it with a text summary and a date-and-score table or list for the same filtered data. [W3C guidance on complex graphics](https://www.w3.org/WAI/tutorials/images/complex/) |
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
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
