# Pitfalls Research

**Domain** — Timed browser-based arithmetic drills with local progress tracking  
**Researched** — 2026-11-25  
**Confidence** — High for browser API behavior and the reference rules. Medium for mobile device behavior until tested and for proposed chart defaults.

## Critical Pitfalls

### 1. Typing falls out of rhythm

Digit prefixes, temporary blank values, and input-method composition are natural parts of entering an answer. Parsing loosely can accept an invalid suffix or treat a blank as zero. Recreating the input on each problem may also steal focus and close the mobile keyboard.

- Compare the committed field value with the expected answer using an explicit integer-text policy. Advance only on a full match, and clear the field in the same transition that changes the problem and increments the score. Keep the input mounted while the round runs.
- Use the value from the input event so mobile keyboards, editing and paste use the same path. Skip intermediate composition events and verify that a committed value counts at most once. Leave incorrect and partial entries editable. [W3C UI Events](https://www.w3.org/TR/uievents/#events-inputevents)
- Validate custom ranges before starting. In particular, derive division from an integer product with a nonzero divisor and reject a division setup that cannot generate any valid problem. Set supported integer bounds before implementation so products stay exact. [Zetamac arithmetic drill](https://arithmetic.zetamac.com/)
- **Detect early** — Verify that entering `1` while solving for `12` keeps the problem in place, adding `2` advances once, and the next typed digit goes into the same focused field. Repeat with deletion, paste and a mobile soft keyboard.

### 2. The visual clock and scoring deadline disagree

Timer callbacks can be late under load or when a tab is backgrounded. Decrementing a counter per callback can give extra time, and using an old round's callback during a retry can end or save the new round incorrectly.

- Establish one deadline from a monotonic clock during Start. Derive the displayed time from that deadline and check it on the input path before scoring. Route expiry through one finish transition, clear old callbacks, and associate them with a round ID. Reconcile expiry when visibility returns. Keep a separate wall-clock timestamp for history. [HTML timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers), [High Resolution Time](https://www.w3.org/TR/hr-time-3/#clocks)
- **Detect early** — Delay the clock callback past expiry, then attempt a matching answer before the callback runs. The score stays fixed and the completed round appears once. Check a retry and a tab switch. Verify device sleep and suspension separately before promising a policy.

### 3. The score chart compares different drills

Changing duration, operations, effective ranges, or generation rules can shift scores independently of skill. Preset labels may also outlive the ranges they meant at the time of play.

- Snapshot effective settings when the round starts. Group completed rounds by duration, a canonically ordered set of enabled operations, effective ranges for active operation families, and a version for scoring or generation changes. Use the same group for results personal best, chart, and history. Preserve the original settings snapshot with each result.
- Plot observed scores on the time axis with accessible date and score rows. Show an explicit empty state, a dot for a single observation, and a line once there are multiple observations. Keep genuine zero scores visible and label the active drill. Provide a concise text summary and exact values without requiring hover. [W3C guidance for complex images](https://www.w3.org/WAI/tutorials/images/complex/)
- **Detect early** — A 60-second result never affects the 120-second trend or personal best. Reordering the same operations preserves the group. Changing a hidden, inactive range preserves the group. Validate empty, one-round, same-score and zero-score histories.

### 4. A finished round disappears from history

A single Web Storage array updated through read/modify/write can lose a result if two tabs finish together. Browser storage can also fail or be cleared.

- Save each finished round as a separate IndexedDB record keyed by its round ID. Make retrying the same save idempotent and wait for transaction completion before reporting success. Keep the immediate final score visible if saving fails and distinguish unavailable history from an empty history. State that saved history belongs to this browser. [HTML Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html#introduction), [IndexedDB transactions](https://www.w3.org/TR/IndexedDB-3/#transaction-construct), [Storage pressure](https://storage.spec.whatwg.org/#storage-pressure)
- **Detect early** — Finish in two tabs, reload, and verify both results. Simulate a failed save and verify the results screen and replay still work. Check that a zero-score completion saves and an abandoned round contributes no point.

## UX Pitfalls

| Pitfall | Player impact | Prevention |
|---------|---------------|------------|
| Countdown or problem sits below the on-screen keyboard | Part of the time limit is spent scrolling | Request a numeric input mode where the accepted answer set permits it. Focus from the Start action and verify the problem, input and time remain visible on real iOS Safari and Android Chrome. [HTML input modalities](https://html.spec.whatwg.org/multipage/interaction.html#input-modalities:-the-inputmode-attribute), [Chrome viewport behavior](https://developer.chrome.com/blog/viewport-resize-behavior/) |
| Replay relies on a global Enter shortcut | An unintended replay can interrupt score review or override another control | Move focus to the named replay button on results when appropriate and use native keyboard activation. Keep normal navigation possible during play. [HTML focus APIs](https://html.spec.whatwg.org/multipage/interaction.html#focus-management-apis) |

## Pitfall-to-Phase Mapping

| Phase topic | Prevent | Verify |
|------------|---------|--------|
| Round engine and setup | Loose answer matching, unsafe ranges, stale timers | Deterministic tests of partial input, exact match, deadline boundary, rapid replay, inverse operations and invalid ranges |
| Results and progress | Mixed configurations, lost saves, sparse chart errors | Two-tab and reload checks, blocked write, configuration isolation, accessible values and empty/single/multiple observations |
| Responsive UI and polish | Closing keyboard, hidden timer, distracting focus changes | Real mobile checkout with the keyboard open and desktop keyboard-only play and replay |
