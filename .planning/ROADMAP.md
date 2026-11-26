# Roadmap: Mentalist

## Overview

Mentalist v1 starts with a complete timed arithmetic drill in the approved Still direction. It then saves comparable rounds and charts progress, before refining and verifying the full experience on desktop and mobile.

## Phases

- [ ] **Phase 1: Timed Arithmetic** - Start a default or custom round, score answers as you type, and replay from Results.
- [ ] **Phase 2: Saved Results and Progress** - Resume the last setup, see a personal best, and chart comparable scores over time.
- [ ] **Phase 3: Still Design and Responsive Play** - Use the complete experience on desktop and mobile with the approved Still design and keyboard access.

## Phase Details

### Phase 1: Timed Arithmetic
**Goal**: Players can start, finish, and replay a timed arithmetic drill in one sitting.
**Depends on**: Nothing (first phase)
**Requirements**: SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05, PLAY-01, PLAY-02, PLAY-03, PLAY-04
**Success Criteria** (what must be TRUE):
  1. A first-time player can start a two-minute Standard round with all four operations in one action. Changing the duration to 30 seconds, 1 minute, 2 minutes, 5 minutes, or 10 minutes updates the dial before play.
  2. A player can select any nonempty set of operations and an Easy, Standard, or Hard preset, or enter custom addition and multiplication ranges. Setup explains invalid or reversed ranges before starting. Standard addition draws operands from 2 to 100 and multiplication draws factors from 2 to 12 and 2 to 100, respectively.
  3. Starting a round shows one problem with the answer field ready for input. Problems follow the selected setup. Subtraction reverses addition and division reverses multiplication to give an integer quotient from a nonzero divisor.
  4. A correct typed answer earns one point and immediately advances without Enter. An unmatched answer leaves the current problem and score in place.
  5. The remaining time and running score stay visible. At expiry, scoring stops and Results shows the final score. The player can retry with the same setup by keyboard or pointer, or return to setup to make changes.
**Plans**: TBD
**UI hint**: yes

### Phase 2: Saved Results and Progress
**Goal**: Returning players can resume their last drill and see how their performance on comparable rounds changes over time.
**Depends on**: Phase 1
**Requirements**: SETUP-06, PROG-01, PROG-02, PROG-03, PROG-04, PROG-05
**Success Criteria** (what must be TRUE):
  1. Returning to the same browser restores the last-used valid setup. A player can restore the default setup in one action.
  2. After reload, each completed round appears once with its score, completion time, and effective setup, including rounds with a score of zero. Abandoned rounds do not appear. If saving fails, Results explains the failure and still shows the score and retry action.
  3. Results shows the personal best for the completed round's setup. Progress opens on the current or last-played drill when available, and players can switch among saved setups. Each series contains only rounds with the same duration, enabled operations, and effective ranges those operations use.
  4. Progress explains how to get started when the selected setup has no scores, shows a point after one completed round, and connects individual scores over time when multiple rounds exist.
  5. A player can read the exact completion dates and scores for the selected series in an accessible history list drawn from the chart's data.
**Plans**: TBD
**UI hint**: yes

### Phase 3: Still Design and Responsive Play
**Goal**: Players can use the full game and progress experience comfortably on desktop and mobile, with a consistent Still design.
**Depends on**: Phase 2
**Requirements**: PLAY-05, DESIGN-01
**Success Criteria** (what must be TRUE):
  1. Setup, Play, Results, and Progress share the approved Still palette, cream typography, and restrained clay accents. The watch-style dial previews the selected duration during setup and shows the countdown during play.
  2. A player can configure a round, play, use Results, and explore Progress with a keyboard using visible focus and an understandable focus order.
  3. A player can use setup, play, results, and progress on a phone. On supported mobile browsers, the answer field requests a numeric keyboard, with the active problem and countdown still visible while the player types.
**Plans**: TBD
**UI hint**: yes

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Timed Arithmetic | 0/TBD | Not started | - |
| 2. Saved Results and Progress | 0/TBD | Not started | - |
| 3. Still Design and Responsive Play | 0/TBD | Not started | - |
