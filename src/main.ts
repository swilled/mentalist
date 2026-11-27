import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource/barlow-condensed/latin-300.css'
import './style.css'
import {
  defaultSetup, describe, drillKey, durationLabel, durations, isValidRange,
  nextProblem, operations, presets,
} from './drill'
import type { Duration, Operation, Preset, Problem, Result, Setup } from './drill'
import { lastSetup, listResults, rememberSetup, saveResult } from './storage'
import { renderChart } from './progress'

const app = document.querySelector<HTMLElement>('#app')!
const nav = document.querySelector<HTMLAnchorElement>('.nav-link')!
let setup = lastSetup() ?? defaultSetup()
let round: { setup: Setup; deadline: number; wallDeadline: number; problem: Problem; score: number } | undefined
let tick: number | undefined
let view = 0

function show(content: string) {
  view += 1
  app.innerHTML = content
  nav.toggleAttribute('hidden', Boolean(round))
  return view
}

function focusHeading() {
  app.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
}

function dial() {
  const marks = Array.from({ length: 48 }, (_, index) =>
    `<i class="${index % 4 === 0 ? 'major' : ''}" style="--angle:${index * 7.5}deg"></i>`
  ).join('')
  return `<div class="dial"><div class="ticks" aria-hidden="true">${marks}</div><span class="dial-time" role="timer" aria-label="Time remaining"></span></div>`
}

function updateDial(seconds: number) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')
  const time = `${mins}:${secs}`
  const display = app.querySelector<HTMLElement>('.dial-time')!
  if (display.textContent !== time) display.textContent = time
}

function choices<T extends string | number>(name: string, values: readonly T[], selected: readonly T[], label: (value: T) => string, checkbox = false) {
  return values.map(value => `<label class="choice"><input name="${name}" type="${checkbox ? 'checkbox' : 'radio'}"
    value="${value}" ${selected.includes(value) ? 'checked' : ''}><span>${label(value)}</span></label>`).join('')
}

function renderSetup(moveFocus = true, advanced = setup.preset === 'Custom') {
  show(`<section class="split setup">
    <div>
      <h1 tabindex="-1">Mental math</h1>
      <form id="setup-form" novalidate>
        <fieldset class="setting"><legend>Duration</legend><div class="options durations">
          ${choices('duration', durations, [setup.duration], durationLabel)}
        </div></fieldset>
        <fieldset class="setting"><legend>Operations</legend><div class="options operations">
          ${choices('ops', operations.map(op => op.id), setup.ops, symbol =>
            `<span aria-hidden="true">${symbol}</span><span class="sr-only">${operations.find(op => op.id === symbol)!.label}</span>`, true)}
        </div></fieldset>
        <fieldset class="setting"><legend>Difficulty</legend><div class="options presets">
          ${choices('preset', Object.keys(presets) as Preset[], setup.preset === 'Custom' ? [] : [setup.preset], value => value)}
          <span class="custom-label" ${setup.preset !== 'Custom' ? 'hidden' : ''}>Custom</span>
        </div></fieldset>
        <details ${advanced ? 'open' : ''}>
          <summary>Custom ranges</summary>
          <div class="ranges">
            ${['Addition · first operand', 'Addition · second operand', 'Multiplication · first factor', 'Multiplication · second factor'].map((label, i) =>
              `<fieldset><legend>${label}</legend><label>Min <input type="number" inputmode="numeric" name="min${i}" min="1" max="999" value="${setup.ranges[i][0]}"></label>
              <label>Max <input type="number" inputmode="numeric" name="max${i}" min="1" max="999" value="${setup.ranges[i][1]}"></label></fieldset>`
            ).join('')}
          </div>
        </details>
        <p id="setup-error" role="alert" class="error" hidden></p>
        <div class="actions"><button class="primary" type="submit">Start round</button><button class="text-button" type="button" id="reset">Restore defaults</button></div>
      </form>
    </div>
    ${dial()}
  </section>`)
  updateDial(setup.duration)
  if (moveFocus) focusHeading()

  const form = document.querySelector<HTMLFormElement>('#setup-form')!
  const error = document.querySelector<HTMLElement>('#setup-error')!
  form.addEventListener('change', event => {
    const input = event.target as HTMLInputElement
    error.hidden = true
    if (input.name === 'duration') updateDial(Number(input.value))
    if (input.name === 'preset') {
      presets[input.value as Preset].forEach(([min, max], index) => {
        form.querySelector<HTMLInputElement>(`[name="min${index}"]`)!.value = String(min)
        form.querySelector<HTMLInputElement>(`[name="max${index}"]`)!.value = String(max)
      })
      form.querySelector<HTMLElement>('.custom-label')!.hidden = true
    }
  })
  form.addEventListener('input', event => {
    const input = event.target as HTMLInputElement
    if (input.type !== 'number') return
    const selected = form.querySelector<HTMLInputElement>('[name="preset"]:checked')
    if (selected) selected.checked = false
    form.querySelector<HTMLElement>('.custom-label')!.hidden = false
    error.hidden = true
  })
  document.querySelector('#reset')!.addEventListener('click', () => {
    setup = defaultSetup()
    rememberSetup(setup)
    renderSetup()
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const ops = data.getAll('ops') as Operation[]
    const ranges = [0, 1, 2, 3].map(index =>
      [Number(data.get(`min${index}`)), Number(data.get(`max${index}`))]) as Setup['ranges']
    const invalid = ranges.findIndex(range => !isValidRange(range))
    if (!ops.length || invalid !== -1) {
      error.textContent = !ops.length ? 'Choose at least one operation.' :
        'For the highlighted range, enter whole numbers from 1 to 999. Min must be at most Max.'
      error.hidden = false
      if (invalid !== -1 && ops.length) form.querySelector('details')!.open = true
      form.querySelector<HTMLInputElement>(!ops.length ? '[name="ops"]' : `[name="min${invalid}"]`)?.focus()
      return
    }
    setup = { duration: Number(data.get('duration')) as Duration, ops, preset: (data.get('preset') ?? 'Custom') as Setup['preset'], ranges }
    startRound(setup)
  })
}

function remaining() {
  return round ? Math.max(0, Math.min(round.deadline - performance.now(), round.wallDeadline - Date.now())) : 0
}

function stopRound() {
  clearInterval(tick)
  round = undefined
}

function startRound(config: Setup) {
  stopRound()
  rememberSetup(config)
  const duration = config.duration * 1000
  round = { setup: config, deadline: performance.now() + duration, wallDeadline: Date.now() + duration, score: 0, problem: nextProblem(config) }
  show(`<section class="split playing">
    <div class="exercise">
      <p class="score">Score <strong id="score">0</strong></p>
      <h1 id="problem"></h1>
      <label class="sr-only" for="answer">Answer</label>
      <input id="answer" type="text" inputmode="numeric" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="problem">
      <button class="text-button end" type="button" id="leave">End round</button>
    </div>
    ${dial()}
  </section>`)
  const problem = document.querySelector<HTMLElement>('#problem')!
  const score = document.querySelector<HTMLElement>('#score')!
  const answer = document.querySelector<HTMLInputElement>('#answer')!
  problem.textContent = round.problem.text
  function checkAnswer() {
    if (!round) return
    if (remaining() <= 0) { finishRound(); return }
    if (!/^\d+$/.test(answer.value) || Number(answer.value) !== round.problem.answer) return
    round.score += 1
    round.problem = nextProblem(round.setup)
    problem.textContent = round.problem.text
    score.textContent = String(round.score)
    answer.value = ''
  }
  answer.addEventListener('input', event => { if (!(event as InputEvent).isComposing) checkAnswer() })
  answer.addEventListener('compositionend', checkAnswer)
  document.querySelector('#leave')!.addEventListener('click', () => {
    if (remaining() <= 0) { finishRound(); return }
    stopRound()
    renderSetup()
  })
  updateDial(config.duration)
  tick = window.setInterval(refreshTimer, 100)
  answer.focus({ preventScroll: true })
}

function refreshTimer() {
  if (!round) return
  const time = remaining()
  if (time <= 0) finishRound()
  else updateDial(Math.ceil(time / 1000))
}

function finishRound() {
  if (!round) return
  const result: Result = {
    id: crypto.randomUUID(), completedAt: round.wallDeadline,
    score: round.score, setup: round.setup, drillKey: drillKey(round.setup),
  }
  stopRound()
  const saved = saveResult(result).then(() => true, () => false)
  const thisView = show(`<section class="results">
    <h1 tabindex="-1">Round complete</h1>
    <p class="result-score"><strong>${result.score}</strong> <span>correct</span></p>
    <p id="personal-best" role="status"></p>
    <p id="save-error" role="status" class="error" hidden>History could not be saved in this browser.</p>
    <div class="actions"><button type="button" id="retry" class="primary">Play again</button>
      <button type="button" id="change" class="text-button">Change settings</button>
      <a href="#progress" class="text-button">View progress ↗</a>
    </div>
  </section>`)
  document.querySelector<HTMLButtonElement>('#retry')!.focus()
  document.querySelector('#retry')!.addEventListener('click', () => startRound(result.setup))
  document.querySelector('#change')!.addEventListener('click', () => renderSetup())
  pendingSave = saved
  void saved.then(async didSave => {
    if (thisView !== view) return
    if (!didSave) document.querySelector<HTMLElement>('#save-error')!.hidden = false
    try {
      const comparable = await listResults(result.drillKey)
      if (thisView !== view || (!didSave && comparable.length === 0)) return
      const best = comparable.reduce((highest, entry) => Math.max(highest, entry.score), 0)
      document.querySelector('#personal-best')!.textContent = `Personal best · ${best} correct`
    } catch {
      // The final score and replay are independent of history.
    }
  })
}

let pendingSave: Promise<boolean> | undefined

async function renderProgress(moveFocus: boolean) {
  const thisView = show(`<section class="progress">
    <h1 tabindex="-1">Progress</h1>
    <p class="quiet">Rounds are saved in this browser.</p>
    <div id="history" aria-busy="true">Loading rounds…</div>
  </section>`)
  if (moveFocus) focusHeading()
  const history = document.querySelector<HTMLElement>('#history')!
  try {
    await pendingSave
    const records = await listResults()
    if (view !== thisView) return
    const groups = new Map<string, Result[]>()
    for (const result of records.sort((a, b) => a.completedAt - b.completedAt)) {
      const series = groups.get(result.drillKey) ?? []
      series.push(result)
      groups.set(result.drillKey, series)
    }
    history.removeAttribute('aria-busy')
    if (!groups.size) {
      history.innerHTML = '<p class="empty">Finish a round to see your first score here.</p><a class="primary" href="#setup">Start practicing</a>'
      return
    }
    history.innerHTML = '<label class="filter">Round setup <select id="drill"></select></label><div id="series"></div>'
    const select = history.querySelector<HTMLSelectElement>('select')!
    const plot = history.querySelector<HTMLElement>('#series')!
    const ordered = [...groups.entries()].sort((a, b) => b[1].at(-1)!.completedAt - a[1].at(-1)!.completedAt)
    for (const [key, series] of ordered) {
      const config = series.at(-1)!.setup
      const addition = config.ops.some(op => op === '+' || op === '−')
      const multiplication = config.ops.some(op => op === '×' || op === '÷')
      const ranges = config.ranges.filter((_, index) => index < 2 ? addition : multiplication)
      const details = config.preset === 'Custom' ? ' · ' + ranges.map(pair => pair.join('–')).join(' / ') : ''
      select.add(new Option(describe(config) + details, key))
    }
    const current = drillKey(setup)
    if (groups.has(current)) select.value = current
    const update = () => renderChart(plot, groups.get(select.value)!)
    select.addEventListener('change', update)
    update()
  } catch {
    if (view !== thisView) return
    history.removeAttribute('aria-busy')
    history.textContent = 'Round history is unavailable in this browser.'
  }
}

function route(moveFocus = true) {
  stopRound()
  if (location.hash === '#progress') void renderProgress(moveFocus)
  else renderSetup(moveFocus)
}

window.addEventListener('hashchange', () => route())
document.addEventListener('visibilitychange', refreshTimer)
window.addEventListener('pageshow', refreshTimer)
document.querySelector('.brand')!.addEventListener('click', event => {
  if (location.hash !== '#setup') return
  event.preventDefault()
  route()
})
route(false)
