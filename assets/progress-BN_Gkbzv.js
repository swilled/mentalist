var e=new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`}),t=new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`});function n(n,r){let i=r.at(-1),a=r[0],o=r.reduce((e,t)=>Math.max(e,t.score),0),s=Math.max(1,Math.ceil(o/4)),c=s*4,l=i.completedAt-a.completedAt,u=e=>188-e/c*171,d=r.map(e=>({x:l?40+(e.completedAt-a.completedAt)/l*590:335,y:u(e.score)})),f=Array.from({length:5},(e,t)=>{let n=t*s;return`<line class="guide" x1="40" x2="630" y1="${u(n)}" y2="${u(n)}"/>
      <text x="29" y="${u(n)+5}" text-anchor="end">${n}</text>`}).join(``),p=l&&t.format(a.completedAt)!==t.format(i.completedAt)?`<text x="40" y="218">${t.format(a.completedAt)}</text>
     <text x="630" y="218" text-anchor="end">${t.format(i.completedAt)}</text>`:`<text x="335" y="218" text-anchor="middle">${t.format(i.completedAt)}</text>`;n.innerHTML=`<dl class="progress-metrics">
    <div><dt>Latest score</dt><dd>${i.score}</dd></div>
    <div><dt>Personal best</dt><dd>${o}</dd></div>
    <div><dt>Rounds played</dt><dd>${r.length}</dd></div>
  </dl><figure class="chart">
    <figcaption><h2>Score over time</h2></figcaption>
    <svg viewBox="0 0 650 230" role="img" aria-label="Correct answers by completion date. Exact values follow in Round history.">
      ${f}
      ${r.length>1?`<polyline points="${d.map(e=>`${e.x},${e.y}`).join(` `)}"/>`:``}
      ${d.map(({x:e,y:t})=>`<circle cx="${e}" cy="${t}" r="4"/>`).join(``)}
      ${p}
    </svg>
  </figure>
  <h2>Round history</h2>
  <table><thead><tr><th scope="col">Completed</th><th scope="col">Correct</th></tr></thead><tbody>
  ${[...r].reverse().map(t=>`<tr><td><time datetime="${new Date(t.completedAt).toISOString()}">${e.format(t.completedAt)}</time></td><td>${t.score}</td></tr>`).join(``)}
  </tbody></table>`}export{n as renderChart};