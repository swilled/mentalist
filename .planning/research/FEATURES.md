# Feature Research

**Domain** — Timed mental arithmetic practice  
**Researched** — 2026-11-25  
**Confidence** — High for the observed reference loop and accessibility guidance. Medium for progress UX recommendations, pending player validation.

## Feature Landscape

### Table Stakes

| Feature | Why expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Start a timed drill immediately | The player came to practice speed | Low | Default to a 120-second Standard round with all four operations. Reveal the problem and focus the answer when the round starts. |
| Configure the drill | Players need to isolate weak operations and control difficulty | Medium | Offer duration, operation toggles, and presets. Put custom operand ranges behind an advanced control. Subtraction and division inherit the corresponding addition and multiplication ranges. Prevent starting with an empty operation set or invalid ranges. |
| Advance as soon as the answer is correct | Immediate feedback protects the rhythm of the drill | Medium | Check typed input as it changes. Increment score once per match, clear the field, and show the next problem with input focus preserved. A partial or incorrect value stays editable on the current problem. |
| See the clock and score | Players need to pace the round and understand how it ended | Low | The Still dial previews duration and shows time remaining. Keep a readable numeric countdown and score beside the current problem. End the round at the selected deadline. |
| Replay or change the setup | Practice usually takes more than one round | Low | Offer a primary replay action and a secondary setup action at results. Give Replay initial results focus so Enter uses that button's normal behavior. |

### Differentiators

| Feature | Value to players | Complexity | Notes |
|---------|------------------|------------|-------|
| Score history chart for a comparable drill | Players can see their performance across rounds | Medium | Plot completed round scores for one configuration at a time. Open to the latest configuration. A labeled time axis and marked observations distinguish actual rounds from gaps. |
| Personal best for the same configuration | The player has a relevant target on the very next round | Low | Compute the best over all retained rounds in that configuration. Use a text label or marker shape for a new record and handle ties consistently. |
| Recent rounds with exact scores | Players can check specific training sessions at a glance | Low | Show completed time and score in a compact table or list. Pair the chart with a short summary and reachable exact values for plotted rounds. |
| Last-used settings | A returning player can pick up their previous drill | Low | Restore the most recent setup when supported by browser persistence and provide a default-reset action. |
| Comfortable keyboard and mobile input | Players can practice on whichever device is handy | Medium | Test setup, gameplay, and results without a mouse. On phones, request a suitable virtual keyboard and test the visible problem, score, and timer with the keyboard open. |

### Defer

| Idea | Scope cost | v1 approach |
|------|------------|-------------|
| One blended score across settings | Duration, operations and difficulty change what a raw score measures. Correct answers per minute still cannot remove differences in difficulty or operation mix. | Compare within an effective configuration and label that setup explicitly. |
| Accuracy based on input changes | Keystrokes include ordinary partial answers and corrections. Counting them as misses makes the accuracy estimate unreliable. | Use correct answers as the metric. Revisit accuracy if a future mode defines deliberate answer attempts. |
| Streak pressure, public rankings, and accounts | Each adds unrelated goals or infrastructure to a fast solo drill. | Show personal progress and keep browser-local history in v1. Revisit sync if players need continuity across devices. |

## Progress Design

1. Save each completed round with a stable identifier, completion timestamp, score, and the effective settings captured at round start. Include a completed zero-point round. Exclude abandoned rounds.
2. Identify comparable rounds by duration, enabled operations in a canonical order, and effective ranges used by those operations. A preset and a custom setup with identical effective settings share a series. An addition-only round stays in the same series if an unused multiplication range changes.
3. Show one series at a time. Indicate the active duration, operations, and difficulty or custom range summary. Latest-round score, all-time best for the setup, and number of recorded rounds are sufficient for the initial view.
4. Show an invitation to play when history is empty, one labeled point for the first round, and a point series with a simple connecting line when multiple rounds exist. Give elapsed time honest spacing and keep exact dates and scores available in text. A short chart caption should explain what each point represents. Use the Still clay accent for a selected or best point and pair it with a shape or label.
5. Keep the chart outside live play. Offer progress from results and leave replay easy to find. On first use, explain that progress is saved in the current browser. If storage fails, preserve the live score and replay and indicate that its history entry was not saved.

W3C guidance supports a short chart description with a fuller text representation and meaningful visual contrast. Keyboard access applies to chart and setup interactions as well as the game. The mobile keyboard request is a hint, so verify it with actual devices. [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [WCAG keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [WHATWG input modalities](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode)

## Feature Dependencies

| Feature | Depends on |
|---------|------------|
| Reliable results and keyboard replay | Timed round lifecycle, scoring and reusable setup snapshot |
| Personal best | Completed-round persistence, stable comparison identity |
| Score chart and recent rounds | Same persisted records and comparison identity as results, with time and score available to both views |
| Custom-round comparisons | Validated effective settings and canonical treatment of operation order and unused ranges |
| Remembered setup | Validated configuration and safe browser storage fallback |

## MVP Definition

### Launch With

- [ ] Default and configurable arithmetic drills, immediate answer advancement, visible countdown and score, and replay.
- [ ] A browser-local completed history, a best score for the active drill, and a Progress view with an accessible score-over-time chart and exact scores.
- [ ] Keyboard and mobile usability across setup, play, results, and history.

### Add After Validation

- [ ] Remember the last-used settings if it does not crowd the first-run experience. The first visit and reset still use the two-minute Standard mixed drill.
- [ ] Consider a date filter or a typical-score indicator once players have enough history to make either useful.

### Future Consideration

- [ ] Download, backup, or cross-device sync if user feedback shows browser-local history is insufficient.
- [ ] Training breakdowns by operation or median time per correct answer if users want diagnostic detail beyond a score trend.

## Feature Prioritization

| Feature | User value | Implementation cost | Priority |
|---------|------------|---------------------|----------|
| Fast drill loop, setup, and replay | High | Medium | P1 |
| Chart, comparable history, and personal best | High | Medium | P1 |
| Responsive keyboard-first experience | High | Medium | P1 |
| Last-used setup | Medium | Low | P2 |
| Extended progress analytics and portability | Unvalidated | Medium | P3 |

## Product References

| Source | Observed behavior | Mentalist implication |
|--------|-------------------|-----------------------|
| [Zetamac](https://arithmetic.zetamac.com/) | A two-minute default with configurable operation toggles, operand ranges, inverse problems, and round duration | Match the pace and scoring conventions while using presets and the original Still interface. |
| [Zetamac live round behavior](https://arithmetic.zetamac.com/dist/app.js?v=2) | Public client behavior confirms focused input, immediate checking, one point per match, and timer expiry | Implement these observable behaviors independently and verify at the keyboard. |
| [PlayMemorize Math Lab](https://www.playmemorize.com/math) | The publisher documents a browser-local best for each combination of its settings | Configuration-specific bests are an established product pattern. Mentalist's comparison keys use the settings that change its timed score. |
| [Mental Math: Focus Trainer](https://apps.apple.com/us/app/mental-math-focus-trainer/id6757860865?platform=mac) | Publisher release notes describe charted history and comparing pace at the same exercise and level | Chart observed scores for a selected configuration and keep deeper performance metrics optional. |
| [ONS line chart guidance](https://service-manual.ons.gov.uk/data-visualisation/chart-types/line-chart) | Line charts communicate trends across time | Show actual observations and their dates to make the trend interpretable. |
| [MDN browser-local storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Storage is origin-specific and can be blocked or cleared | Describe persistence as browser-local and make round results independent of successful storage. |
