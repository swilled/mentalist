# Requirements for Mentalist

**Approved** 2026-11-25  
**Core value** Players can get into a round immediately and stay focused on doing the math as quickly as they can.

## v1 Requirements

### Round Setup

- [ ] **SETUP-01**: On the first visit, a player can start a two-minute, Standard-difficulty round with all four operations in one action.
- [ ] **SETUP-02**: A player can select a duration of 30 seconds, 1 minute, 2 minutes, 5 minutes, or 10 minutes and see it on the dial before starting.
- [ ] **SETUP-03**: A player can select any nonempty combination of addition, subtraction, multiplication, and division.
- [ ] **SETUP-04**: A player can select Easy, Standard, or Hard. Standard uses addition operands from 2 to 100 and multiplication factors from 2 to 12 and 2 to 100, respectively.
- [ ] **SETUP-05**: A player can enter valid custom addition and multiplication operand ranges through an advanced control. Invalid or reversed ranges are explained before the round starts.
- [ ] **SETUP-06**: A returning player can start with their last-used valid setup and restore the default setup in one action.

### Play and Replay

- [ ] **PLAY-01**: Starting a round immediately shows one problem with the answer field ready for input. Subtraction uses inverse addition and division uses inverse multiplication with a nonzero divisor and an integer quotient.
- [ ] **PLAY-02**: Typing the correct answer advances immediately and adds one point without requiring Enter. Unmatched input keeps the same problem and score.
- [ ] **PLAY-03**: A player sees the remaining time and running score. At the deadline, scoring ends and the final score appears.
- [ ] **PLAY-04**: From Results, a player can retry with the same setup by keyboard or pointer, or return to setup to make changes.
- [ ] **PLAY-05**: A player can use setup, play, results, and progress with a keyboard or on a phone. On supported mobile browsers, the answer field requests a numeric keyboard and the active problem and countdown remain visible while typing.

### Progress

- [ ] **PROG-01**: A completed round, including a zero score, is recorded once in the current browser with its score, time, and effective setup. Abandoned rounds are excluded. The player can still see their final score and retry if saving fails, with a message explaining the failure.
- [ ] **PROG-02**: Results shows the player's personal best for the completed round's setup.
- [ ] **PROG-03**: Progress opens on the current or last-played drill when available. The player can switch among saved setups, with rounds grouped by duration, enabled operations, and the effective ranges used by those operations.
- [ ] **PROG-04**: A player can view a chart of scores over time for the selected setup. An empty series explains how to get started, one completed round appears as a point, and multiple rounds appear as a line with individual observations.
- [ ] **PROG-05**: A player can read exact dates and scores from the same chart data in an accessible history list.

### Visual Design

- [ ] **DESIGN-01**: Setup, play, results, and progress use the approved Still direction, including warm charcoal, cream typography, restrained clay accents, and the watch-style dial in setup and play.

## v2 Requirements

- **PROG-06**: A player can back up or export their progress history.
- **PROG-07**: A player can see practice metrics by operation if player feedback shows a need for more detail.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Probability, expected value, and other interview drills | v1 focuses on arithmetic speed. |
| Live trading and market simulation | Neither is needed for the timed arithmetic exercise. |
| Accounts, cloud sync, and leaderboards | v1 focuses on personal progress in the current browser. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | Pending |
| SETUP-02 | Phase 1 | Pending |
| SETUP-03 | Phase 1 | Pending |
| SETUP-04 | Phase 1 | Pending |
| SETUP-05 | Phase 1 | Pending |
| SETUP-06 | Phase 2 | Pending |
| PLAY-01 | Phase 1 | Pending |
| PLAY-02 | Phase 1 | Pending |
| PLAY-03 | Phase 1 | Pending |
| PLAY-04 | Phase 1 | Pending |
| PLAY-05 | Phase 3 | Pending |
| PROG-01 | Phase 2 | Pending |
| PROG-02 | Phase 2 | Pending |
| PROG-03 | Phase 2 | Pending |
| PROG-04 | Phase 2 | Pending |
| PROG-05 | Phase 2 | Pending |
| DESIGN-01 | Phase 3 | Pending |
