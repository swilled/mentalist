export const operations = [
  { id: '+', label: 'Addition' },
  { id: '−', label: 'Subtraction' },
  { id: '×', label: 'Multiplication' },
  { id: '÷', label: 'Division' },
] as const

export type Operation = typeof operations[number]['id']
export const durations = [30, 60, 120, 300, 600] as const
export type Duration = typeof durations[number]
export type Range = [number, number]
export type Ranges = [Range, Range, Range, Range]
export const presets = {
  Easy: [[1, 20], [1, 20], [1, 10], [1, 10]],
  Standard: [[2, 100], [2, 100], [2, 12], [2, 100]],
  Hard: [[10, 300], [10, 300], [6, 24], [10, 150]],
} satisfies Record<string, Ranges>
export type Preset = keyof typeof presets
export type Setup = { duration: Duration; ops: Operation[]; preset: Preset | 'Custom'; ranges: Ranges }
export type Problem = { text: string; answer: number }
export type Result = { id: string; completedAt: number; score: number; setup: Setup; drillKey: string }

export function defaultSetup(): Setup {
  return { duration: 120, ops: operations.map(({ id }) => id), preset: 'Standard', ranges: structuredClone(presets.Standard) }
}

export function isValidRange([min, max]: Range) {
  return Number.isInteger(min) && Number.isInteger(max) && min >= 1 && max <= 999 && min <= max
}

export function drillKey(setup: Setup) {
  const ops = operations.map(({ id }) => id).filter(op => setup.ops.includes(op))
  return JSON.stringify([
    1, setup.duration, ops,
    ops.some(op => op === '+' || op === '−') ? setup.ranges.slice(0, 2) : null,
    ops.some(op => op === '×' || op === '÷') ? setup.ranges.slice(2) : null,
  ])
}

function sample([min, max]: Range) {
  return min + Math.floor(Math.random() * (max - min + 1))
}

export function nextProblem({ ops, ranges }: Setup): Problem {
  const op = ops[Math.floor(Math.random() * ops.length)]
  const offset = op === '+' || op === '−' ? 0 : 2
  const a = sample(ranges[offset])
  const b = sample(ranges[offset + 1])
  switch (op) {
    case '+': return { text: `${a} + ${b}`, answer: a + b }
    case '−': return { text: `${a + b} − ${a}`, answer: b }
    case '×': return { text: `${a} × ${b}`, answer: a * b }
    case '÷': return { text: `${a * b} ÷ ${a}`, answer: b }
  }
}

export function durationLabel(seconds: number) {
  return seconds < 60 ? `${seconds} sec` : `${seconds / 60} min`
}

export function describe(setup: Setup) {
  return `${durationLabel(setup.duration)} · ${setup.ops.join(' ')} · ${setup.preset}`
}
