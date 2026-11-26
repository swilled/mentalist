# Project Research Summary

**Project** — Mentalist  
**Domain** — Timed mental arithmetic and personal progress tracking  
**Researched** — 2026-11-25  
**Confidence** — High for the reference behavior and browser architecture. Medium for progress presentation and input behavior across devices.

## Executive Summary

Mentalist can start as a static browser game with four views: setup, play, results, and progress. Keep the Zetamac practice rhythm: a two-minute Standard round with all operations selected, immediate keyboard focus, one problem at a time, automatic advancement on a correct answer, and quick replay. The Still design gives the experience its visual identity, with a dial that previews the duration and becomes the live countdown.

Progress should answer whether the player is improving at the same drill. Save each completed round in the current browser, show the best score for those settings on results, and plot actual dates and scores in a separate Progress view. Match rounds by duration, enabled operations, effective operand ranges, and scoring and generation rules. An accessible list or table should show the same exact observations as the chart.

Treat input handling, expiry, and saving as separate responsibilities. Use one deadline to govern both the clock and whether a match can score. Make completion idempotent, preserve the player's final score when storage fails, and verify keyboard and time behavior on real mobile devices.

## Key Findings

### Recommended Stack

- Use **Vite 8.3.8, vanilla TypeScript 7.0.2, and Node.js 24 LTS** for development and a static HTTPS build. Use native DOM form controls and CSS design tokens for the Still interface. Run TypeScript checking explicitly alongside the build. See [Stack Research](STACK.md) and the [Vite guide](https://vite.dev/guide/).
- Use **IndexedDB with idb 8.0.4** for transactional browser-local persistence. Store one keyed result per completed round and keep preferences small. See [IndexedDB](https://w3c.github.io/IndexedDB/) and [idb](https://github.com/jakearchibald/idb).
- Use a small **inline SVG** for the single score series and a semantic HTML summary and list for precise values. Native chart rendering fits the limited series, axes, and marker requirements. See [W3C guidance on complex graphics](https://www.w3.org/WAI/tutorials/images/complex/).

### Expected Features

- **Core drill** — Start with the two-minute mixed Standard default. Configure duration, operations, and a difficulty preset or custom operand ranges. Generate subtraction and exact division as inverse problems. Show the running score, countdown, and final score, then let the player replay or change settings. See [Zetamac](https://arithmetic.zetamac.com/) and its [public round behavior](https://arithmetic.zetamac.com/dist/app.js?v=2).
- **Personal progress** — Show the best for the completed drill, its score trend over actual time, and recent rounds with exact scores. Open Progress on the latest drill or the one passed from results. Use an empty state before the first round, one point after the first round, and observed points connected by a simple line thereafter. See [Feature Research](FEATURES.md).
- **Friction reduction** — Give replay native keyboard activation, support comfortable mobile input, and scope the proposal to remember last-used settings alongside a restore-defaults action. Revisit date filters, deeper statistics, portability, and cross-device sync after validation. See [Feature Research](FEATURES.md).

### Architecture Approach

1. **Setup and generation** — Validate and resolve the selected setup into a frozen round configuration. Generate operands using the selected rules and enabled operations.
2. **Round controller** — Own the problem, the focused input path, the score, and deadline. Keep the input mounted as problems change. Finish once, using the same transition for input and timer events.
3. **Results repository** — Persist the completed score, resolved settings, rule version, completion time, and unique round ID. Report an unsaved result visibly while keeping replay available.
4. **Progress derivation and view** — Read the comparable set once and derive personal best, chronological points, and exact history from the same records. Include only ranges used by the selected operations. Equivalent custom and preset settings share a trend. See [Architecture Research](ARCHITECTURE.md).

### Critical Pitfalls

1. **Typing interruptions or accidental scores.** Match the complete input value and handle editing and composition. Keep the same input focused as the score advances.
2. **Late timer callbacks.** Derive the display and score eligibility from one deadline, check it again on input and visibility return, and guard stale callbacks against a new round.
3. **Incompatible score comparisons.** Snapshot effective settings and include the ruleset version. Exercise distinct durations, inactive custom ranges, zero scores, and sparse histories.
4. **Missing or duplicate history.** Save one record keyed by round ID in a transaction. Make repeated saves harmless and test a blocked database and two tabs completing rounds.
5. **Mobile layout under the keyboard.** Check that the problem, input, and timer stay visible when the real keyboard is open. See [Pitfalls Research](PITFALLS.md).

## Implications for Roadmap

### Phase 1 — Playable timed arithmetic

Establish the Still UI and a complete setup, play, and results loop. Deliver presets and custom ranges, inverse problems, answer-as-you-type scoring, the deadline-driven dial, and replay. Verify the default drill, focused input, partial entries, invalid ranges, and scores immediately before and after expiry.

### Phase 2 — Saved results and progress

Build on the completed-round snapshot to save results, show a comparable personal best, and render the Progress chart and recent rounds. Use the same grouping for results and chart. Verify reload, independent tabs, a failed save, one and many observations, and keyboard access to exact values.

### Phase 3 — Responsive refinement and verification

Verify the entire Still experience on desktop and mobile. Cover mobile keyboard placement, reduced motion, readable chart contrast, date labels, and navigation without hover or mouse. Include the last-used settings feature here if it is in scope. Verify direct replay from results without skipping other actions.

### Phase Ordering Rationale

- The stable round lifecycle establishes which score and settings Progress can trust.
- Results and Progress share a record format and comparison rules, so they belong in the same delivery phase.
- Responsive behavior should inform the first UI, with device verification repeated once the chart and storage are present.

### Research Flags

- **Phase 1** — Prototype mobile input, then test timer semantics after backgrounding or device suspension. Decide supported custom ranges, exact input normalization, and preset bounds.
- **Phase 2** — IndexedDB persistence and one-series charts follow established patterns. Prototype the sparse and dense chart states with sample histories, then set any date-range or density limit.
- **Phase 3** — Prioritize practical device testing and accessibility verification.

## Confidence Assessment

| Area | Confidence | Basis |
|------|------------|-------|
| Stack | High | Package releases and browser APIs were checked against upstream sources. |
| Features | High for gameplay, medium for progress experience | The source drill is directly observable. Progress presentation should be checked with realistic play histories. |
| Architecture | High for boundaries and storage, medium for device behavior | Timing and storage primitives are specified. Sleep, virtual keyboards, and viewport behavior need device tests. |
| Pitfalls | High | Reference behavior and browser specifications support the core input, timing, persistence, and chart cases. |

**Overall confidence** — High that the proposed scope fits a static browser application.

### Gaps to Address

- Decide Easy and Hard ranges, supported custom bounds and sign rules, and the input matching policy before implementation.
- Verify sleep and suspension on supported browsers before committing to exact behavior across devices.
- Check the chart and history with zero, one, many, and same-time observations. Confirm the intended date window and how players switch configurations.
- Confirm whether last-used setup belongs in the launch scope and use concise copy for browser-local history and failed saves.

## Sources

- Drill setup and round behavior. [Zetamac setup](https://arithmetic.zetamac.com/) · [Round client](https://arithmetic.zetamac.com/dist/app.js?v=2)
- Build tooling and versions. [Vite 8.3.8 release](https://github.com/vitejs/vite/releases/tag/v8.3.8) · [TypeScript 7.0.2 release](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2) · [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
- Browser input, time, and storage. [HTML interaction](https://html.spec.whatwg.org/multipage/interaction.html) · [High Resolution Time](https://www.w3.org/TR/hr-time-3/) · [IndexedDB transactions](https://w3c.github.io/IndexedDB/#transaction-construct) · [Storage Standard](https://storage.spec.whatwg.org/)
- Time series and accessible equivalents. [ONS line chart guidance](https://service-manual.ons.gov.uk/data-visualisation/chart-types/line-chart) · [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/)

---
*Research completed 2026-11-25.*  
*Ready for roadmap after requirements are confirmed.*
