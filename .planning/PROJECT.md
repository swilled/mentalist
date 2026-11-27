# Mentalist

## What This Is

Mentalist is a browser game for building mental arithmetic speed, including practice for quant interview candidates. Players solve one problem at a time against the clock, then see their score and can immediately play again. The interface follows Still, the approved minimalist concept built around a watch-style countdown.

## Core Value

Players can get into a round immediately and stay focused on doing the math as quickly as they can.

## Requirements

### Validated

- Timed arithmetic with configurable durations, operations, presets, and custom ranges.
- Immediate answer checking, a watch-style countdown, and keyboard replay.
- Browser-local history, comparable score charts, and personal bests.
- Responsive Still design across setup, play, results, and progress.

### Active

No active milestone. See the [v1.0 archive](MILESTONES.md).

### Out of Scope

- Probability, expected value, and other quant interview drills are deferred while v1 focuses on arithmetic speed.
- Live trading and market simulation are outside the arithmetic practice loop.

## Context

- [Zetamac's arithmetic game](https://arithmetic.zetamac.com/) is the behavioral reference for pace, automatic answer checking, scoring, inverse operations, and retry.
- The Standard preset uses the reference defaults. Addition operands both range from 2 to 100. Multiplication uses a first factor from 2 to 12 and a second factor from 2 to 100. Subtraction and exact division use the corresponding inverse problems.
- The [approved Still setup mockup](design/still-setup.png) establishes the warm charcoal palette, cream typography and controls, thin rules, generous spacing, and a clay accent shared by the wordmark and timer. The dial previews the selected duration and shows time remaining during the round.
- Most practice happens in a single answer field. The usability target is an uninterrupted sequence from the first keystroke through expiry and replay.

### Progress Tracking

Mentalist stores completed rounds in the current browser. Personal bests and the score chart use the same duration, enabled operations, and effective operand ranges to compare rounds. Exact dates and scores remain available in the history table.

## Constraints

- **Gameplay** — Keep the answer field focused through the round, advance on a match without an Enter requirement, and accept answers only while time remains.
- **Visual design** — Keep the active problem and answer field prominent. Use the dial, type, and spacing to give the interface its character.
- **Scope** — Ship an arithmetic game first. The first release should feel complete as a repeatable timed drill.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Start with arithmetic only | A focused v1 can deliver the timed practice loop end to end. | Approved |
| Default to a two-minute mixed round | Players can start immediately and adjust the exercise when needed. | Approved |
| Use Still with the watch-style dial | The countdown gives the minimalist interface a distinctive, functional focal point. | Approved |
| Match the Zetamac play loop | Immediate validation, simple scoring, and quick replay keep the drill moving. | Approved |
| Include progress tracking in v1 | Players want to see whether repeat practice improves their scores. | Approved |

## Evolution

Review this brief after each phase. Move verified requirements to Validated, record changes to scope and decisions, and update the description when behavior changes.

After each milestone, review the core value, scope boundaries, and project context against the shipped game.

---
*Last updated 2026-11-26 after the v1.0 milestone.*
