# Architecture Research

**Domain** — Browser-based timed arithmetic with local progress tracking  
**Researched** — 2026-11-25  
**Confidence** — High for browser APIs. Medium for input, timer, and chart behavior across the full device matrix until prototyped.

## Standard Architecture

Use a static browser app with an in-memory round controller and a small browser-local repository. The game loop can generate problems, evaluate answers, and display results without a network request. Keep the round engine independent of the UI and storage so timing and scoring can be tested with an injected clock and random-number source.

```text
Setup ── validated settings ──▶ Round controller ◀── input / clock / visibility
                               │         │
                     problems, score     └── completed result ──▶ Local repository
                     and countdown                                │
                               ▼                                  ▼
                           Game / Results  ◀────────────── Progress selectors
                                                                  │
                                                                  ▼
                                                          Trend + recent rounds
```

| Boundary | Owns |
|---|---|
| Setup | Duration, operations, preset and custom range editing, start and reset |
| Problem generator | Valid operand sampling and evaluation for the enabled operations |
| Round controller | Active round ID, frozen settings, current problem, score, expiry, and transitions |
| Timer presentation | Text and dial derived from the controller's remaining time |
| Results repository | Versioned settings and completed round records, with idempotent writes |
| Progress selectors | Comparable groups, personal bests, chart points, and recent round ordering |
| Progress view | Active group selection, score trend, text summary, and recent results |

### Recommended Project Structure

Keep the first implementation small. A natural split is `src/game/` for settings, generation, scoring, and timing, `src/progress/` for storage and score derivation, and `src/ui/` for views and their interaction bindings. Keep shared UI primitives minimal until the same component is needed on multiple screens. Render the dial and score plot as separate components so progress view changes never affect the round clock.

## Architectural Patterns

### A round is an explicit state transition

Use `setup → playing → results`, with retry creating a new round using the completed round's frozen settings and change-settings restoring the form. Create the first problem and focus the same answer input from the start action. Handle value changes via input events and wait until text composition completes before checking an answer. For correct input, update the score and problem and clear the field in a single transition. Preserve the problem and editable input on a mismatch. Use a text input with an appropriate input mode and verify the minus sign is reachable on mobile if negative answers are permitted. The input mode is a browser keyboard hint. [W3C UI Events](https://www.w3.org/TR/uievents/#event-type-input), [WHATWG input modalities](https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute)

Build subtraction and exact division from addition and multiplication operands, respectively. For division, validate the effective divisor range contains a nonzero option and sample only eligible divisors. Validate the active ranges against explicit safe integer and product bounds before starting, with a clear error for reversed, empty, or invalid input. Decide the weighting policy in the game phase and keep it stable for historical comparisons. The Zetamac page verifies the inverse relationships and supplies the starting Standard ranges. [Zetamac's configuration](https://arithmetic.zetamac.com/)

### One deadline drives score eligibility and the dial

Create a deadline from `performance.now() + durationMs` when the round starts. Derive the displayed seconds from the current clock and clamp them at zero. Timer callbacks request a view update, and answer handling rechecks the deadline before accepting a match. Both use the same single finish transition and ignore superseded round IDs. Refresh immediately on visibility return so a throttled callback cannot grant extra time. Use wall-clock time for the persisted round completion timestamp. Validate sleep and resume behavior on supported browsers during implementation. [W3C High Resolution Time](https://www.w3.org/TR/hr-time-3/#sec-monotonic-clock), [WHATWG timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers), [WHATWG page visibility](https://html.spec.whatwg.org/multipage/interaction.html#page-visibility)

### Store completed rounds once, derive progress on demand

Record an ID, wall-clock completion time, score, resolved settings, and a ruleset version per completed round. Use the round ID as a unique repository key so expiry callbacks and persistence retries cannot duplicate a result. Write once at completion and allow results and replay to remain available if history storage fails. Keep enough in-memory state to identify an unsaved result. Explain that history belongs to the current browser and clear failures gracefully.

Recommend IndexedDB for round entries. Its transaction semantics and unique keys protect concurrent updates across tabs without rewriting a shared array each time. Lightweight settings preferences can be stored in the same repository. For a simpler settings-only store, localStorage is viable, while its read-modify-write behavior can lose concurrent round updates. An index on the comparable group and completion time can be added if measured history size warrants it. [IndexedDB transactions](https://w3c.github.io/IndexedDB/#transaction-construct), [WHATWG Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html), [WHATWG Storage Standard](https://storage.spec.whatwg.org/#storage-pressure)

### Define a stable meaning for score comparisons

Canonicalize duration and selected operations in a fixed order. Include only effective ranges used by enabled operations, and include the scoring and generation ruleset version to prevent changes from silently mixing incompatible scores. Keep left and right operand ranges in their original roles. For example, editing multiplication ranges has no effect on the comparison group for an addition-only drill. A custom setup with the same effective parameters as a preset shares the same comparison group. Treat preset labels as display metadata.

Filter completed rounds by group, sort by completion time, and derive latest, best, recent list, and chronological score points from the same rows. Start with the last played group or the group passed from Results. Use completion time on the horizontal axis and correct answers on the vertical axis. A first round can appear as a single point. A text summary and a timestamped results list expose the same information when the chart is unavailable or difficult to read. Show exact dates and scores for individual points if tooltips are added, with keyboard and touch access. [W3C guidance for complex images](https://www.w3.org/WAI/tutorials/images/complex/)

## Data Flow and Build Order

1. Validate setup values and resolve a preset or custom selection into immutable effective settings. Build a focused, playable round including score, expiry, and replay. Test valid inverse problems, as-you-type matching, the exact deadline boundary, and stale callbacks.
2. Persist one entry per completed round. Verify reload, new round IDs on retry, idempotent writes, storage unavailability, and two independent tabs. Use the same settings snapshot to calculate a result's personal best and identify its progress group.
3. Build the progress chart and recent rounds from the derived list. Exercise empty, one-point, mixed-settings, repeated timestamp, and long-history cases. Verify mobile input/focus and access to chart information without relying on hover before release.

## Scale and Failure Considerations

| Concern | Recommended response |
|---|---|
| More players | Serve the same static app. Records stay local to each browser origin. |
| Long practice history on one device | Keep records separate and query by group. Limit the rendered range or paginate recent results if dense histories become hard to read. |
| Interrupted rounds | Keep incomplete attempts out of progress. An active round can be discarded on a page reload. |
| Local storage inaccessible or cleared | Continue the round and report any failed save on results. Expect empty history when the browser clears site data. |
| Device sleep or hidden tabs | Recompute remaining time from the deadline on resumption. Verify behavior on iOS, Android, and desktop. |

## Open Decisions

- Confirm exact Easy/Hard ranges, custom input bounds, and whether custom settings allow zero and negative numbers. The latter affect mobile keyboard design.
- Confirm the policy for device sleep and browser suspension after testing the supported clients.
- Confirm chart date filtering and display density with sample histories. Start with score, personal best, exact drill settings, and the recent-round list.

---
*Architecture research for Mentalist. Researched 2026-11-25.*
