import type { Result } from './drill'

const longDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
const shortDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

export function renderChart(container: HTMLElement, results: Result[]) {
  const last = results.at(-1)!
  const first = results[0]
  const best = results.reduce((max, result) => Math.max(max, result.score), 0)
  const step = Math.max(1, Math.ceil(best / 4))
  const ceiling = step * 4
  const left = 40
  const right = 630
  const top = 17
  const bottom = 188
  const span = last.completedAt - first.completedAt
  const y = (value: number) => bottom - value / ceiling * (bottom - top)
  const points = results.map(result => ({
    x: span ? left + (result.completedAt - first.completedAt) / span * (right - left) : (left + right) / 2,
    y: y(result.score),
  }))
  const guides = Array.from({ length: 5 }, (_, index) => {
    const value = index * step
    return `<line class="guide" x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}"/>
      <text x="29" y="${y(value) + 5}" text-anchor="end">${value}</text>`
  }).join('')
  const labels = span && shortDate.format(first.completedAt) !== shortDate.format(last.completedAt) ?
    `<text x="${left}" y="218">${shortDate.format(first.completedAt)}</text>
     <text x="${right}" y="218" text-anchor="end">${shortDate.format(last.completedAt)}</text>` :
    `<text x="335" y="218" text-anchor="middle">${shortDate.format(last.completedAt)}</text>`
  container.innerHTML = `<figure class="chart">
    <figcaption><h2>Score over time</h2><p>${results.length} ${results.length === 1 ? 'round' : 'rounds'} · Best ${best} · Latest ${last.score}</p></figcaption>
    <svg viewBox="0 0 650 230" role="img" aria-label="Correct answers by completion date. Exact values follow in Round history.">
      ${guides}
      ${results.length > 1 ? `<polyline points="${points.map(point => `${point.x},${point.y}`).join(' ')}"/>` : ''}
      ${points.map(({ x, y }) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}
      ${labels}
    </svg>
  </figure>
  <h2>Round history</h2>
  <table><thead><tr><th scope="col">Completed</th><th scope="col">Correct</th></tr></thead><tbody>
  ${[...results].reverse().map(result => `<tr><td><time datetime="${new Date(result.completedAt).toISOString()}">${longDate.format(result.completedAt)}</time></td><td>${result.score}</td></tr>`).join('')}
  </tbody></table>`
}
