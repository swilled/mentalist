import{bookmarks as e,finishSession as t,knownProblem as n,loadSession as r,practiceHistory as i,saveSession as a,t as o,toggleBookmark as s}from"./practice-history-C7ZshVgZ.js";import{listReview as c,recordReview as l}from"./interview-review-DLk-_HrB.js";import{listDeepDives as u,mountDeepDive as d,t as f}from"./deep-dive-D3c4fzDj.js";import{a as p,f as m,m as h}from"./index-8gNLTozx.js";var g=8,_=8,v=1,y=4,b=e=>(e/100).toFixed(2),x=e=>e>0?`+${b(e)}`:b(e);function S(e,t){try{let n=JSON.parse(localStorage.getItem(`mentalist.labs.${e}.v1`)??`null`);return n&&t(n)?n:void 0}catch{return}}function C(e,t){try{localStorage.setItem(`mentalist.labs.${e}.v1`,JSON.stringify(t))}catch{}}function w(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/2**32)}function T(){return crypto.getRandomValues(new Uint32Array(1))[0]||1}function E(e){let t=w(e),n=1e4;return Array.from({length:9},()=>{let e=Math.floor(t()*5)-2;return n+=e*5,{mid:n,bid:n-5,ask:n+5,depth:Math.floor(t()*4)+1,incoming:t()<(e>0?.65:.4)?`buy`:`sell`,quantity:Math.floor(t()*6)+1}})}var D=e=>({seed:e,id:T(),turn:0,cash:0,position:0,fills:[],peak:0}),O=e=>e===`buy`?1:-1,k=e=>e===`maker`?v:y,A=e=>e===`buy`||e===`sell`,j=e=>Number.isSafeInteger(e)&&e>0&&e<=4294967295,M=e=>j(e.seed)&&j(e.id)&&[e.turn,e.position,e.cash,e.peak].every(Number.isSafeInteger)&&e.turn>=0&&e.turn<=g&&Math.abs(e.position)<=_&&e.peak<=_&&Array.isArray(e.fills)&&e.fills.length<=40&&e.fills.every(e=>e&&A(e.side)&&(e.kind===`maker`||e.kind===`taker`)&&[e.turn,e.quantity,e.price,e.nextMid].every(Number.isSafeInteger)&&e.turn>=0&&e.turn<g&&e.quantity>0&&e.quantity<=_)&&(!e.order||A(e.order.side)&&[e.order.price,e.order.quantity,e.order.ahead].every(Number.isSafeInteger)&&e.order.quantity>0&&e.order.quantity<=_&&e.order.ahead>=0);function ee(e,t=`orderbook`){if(t===`hidden`){re(e);return}let n=S(`order-book`,M)??D(T()),r=``;C(`order-book`,n);function i(e){return _-O(e)*n.position}function a(e,t,r,i,a){if(r<1)return;let o=r*O(e);n.position+=o,n.peak=Math.max(n.peak,Math.abs(n.position)),n.cash-=o*i+k(t)*r,n.fills.push({turn:n.turn,side:e,kind:t,quantity:r,price:i,nextMid:a})}function o(t=!0){let c=E(n.seed),l=c[n.turn];if(n.turn===g){let t={seed:n.seed,id:n.id,pnl:n.cash+n.position*l.mid,peak:n.peak,fees:n.fills.reduce((e,t)=>e+k(t.kind)*t.quantity,0),markout:n.fills.reduce((e,t)=>e+O(t.side)*(t.nextMid-t.price)*t.quantity,0),spread:n.fills.reduce((e,t)=>e+O(t.side)*(c[t.turn].mid-t.price)*t.quantity,0)},i=S(`replay-history`,e=>Array.isArray(e)&&e.every(e=>e&&j(e.seed)&&j(e.id)&&[e.pnl,e.fees,e.peak,e.markout,e.spread].every(Number.isSafeInteger)))??[],a=i.find(e=>e.seed===n.seed&&e.id!==n.id);i[0]?.id!==n.id&&C(`replay-history`,[t,...i.filter(e=>e.id!==n.id)].slice(0,30)),e.innerHTML=`<section class="interview-lab order-replay"><h1 tabindex="-1">Replay debrief</h1>
        <p>Market ${n.seed} settled at the closing midpoint of ${b(l.mid)}.</p>
        <table><thead><tr><th scope="col">Measure</th><th scope="col">This run</th>${a?`<th scope="col">Prior run</th>`:``}</tr></thead>
          <tbody>${[[`Closing P&amp;L`,x(t.pnl),a&&x(a.pnl)],[`Execution edge`,x(t.spread),a&&x(a.spread)],[`One-tick markout`,x(t.markout),a&&x(a.markout)],[`Fees paid`,b(t.fees),a&&b(a.fees)],[`Peak position`,t.peak,a?.peak]].map(([e,t,n])=>`<tr><th scope="row">${e}</th><td>${t}</td>${a?`<td>${n}</td>`:``}</tr>`).join(``)}</tbody>
        </table>
        <p class="quiet">Execution edge compares fills to the midpoint at the time. Markout compares them to the next midpoint. A worse markout can reveal that prices moved against your fills.</p>
        <details><summary>Trade log · ${n.fills.length} fills</summary>
          ${n.fills.length?`<ol class="lab-log">${n.fills.map(e=>`<li>Tick ${e.turn+1} · ${e.side===`buy`?`Bought`:`Sold`} ${e.quantity} at ${b(e.price)} · ${e.kind}</li>`).join(``)}</ol>`:`<p>No orders filled on this run.</p>`}
        </details>
        <div class="actions"><button class="primary" id="same-tape">Replay this market</button><button class="secondary" id="new-tape">New market</button></div></section>`;let s=e=>{n=D(e),r=``,C(`order-book`,n),o()};e.querySelector(`#same-tape`).addEventListener(`click`,()=>s(n.seed)),e.querySelector(`#new-tape`).addEventListener(`click`,()=>s(T()))}else{let t=n.order;e.innerHTML=`<section class="interview-lab order-replay"><p class="lab-kicker">Trading · Tick ${n.turn+1} of ${g}</p>
        <h1 tabindex="-1">Order-book replay</h1><p class="lab-context">Post at the best price to join the queue, or cross for immediate execution. Advance the tape to see incoming orders. One resting order at a time.</p>
        <dl class="lab-metrics"><div><dt>Position</dt><dd>${n.position} / ±${_}</dd></div><div><dt>Marked P&amp;L</dt><dd>${x(n.cash+n.position*l.mid)}</dd></div></dl>
        <table><thead><tr><th scope="col">Bid size</th><th scope="col">Bid</th><th scope="col">Ask</th><th scope="col">Ask size</th></tr></thead>
        <tbody><tr><td>${l.depth}</td><td>${b(l.bid)}</td><td>${b(l.ask)}</td><td>${l.depth}</td></tr>
          <tr><td>2</td><td>${b(l.bid-5)}</td><td>${b(l.ask+5)}</td><td>2</td></tr></tbody></table>
        <p id="working-order">${t?`${t.side===`buy`?`Bid`:`Ask`} working · ${t.quantity} at ${b(t.price)} · ${t.ahead} ahead`:`No working order.`}</p>
        <form id="order-ticket" class="lab-quote">
          <label>Side <select name="side"><option value="buy">Buy</option><option value="sell">Sell</option></select></label>
          <label>Quantity <input name="quantity" type="number" inputmode="numeric" required value="4" min="1" max="${_}"></label>
          <div class="order-actions"><button class="secondary" type="submit" value="post" ${t?`disabled`:``}>Post</button>
            <button class="secondary" type="submit" value="cross" ${t?`disabled`:``}>Cross</button>
            ${t?`<button type="button" class="secondary" id="cancel-resting">Cancel order</button>`:``}</div>
        </form>
        <p class="quiet">Per-unit fees · maker ${b(v)} · taker ${b(y)}</p>
        <p id="order-status" role="status">${r}</p>
        <button class="primary" id="advance-tape">${n.turn===7?`Settle market`:`Next tick`}</button>
        </section>`;let u=e.querySelector(`#order-status`),d=e.querySelector(`#order-ticket`),f=c[n.turn+1];d.addEventListener(`submit`,t=>{if(t.preventDefault(),n.order)return;let c=new FormData(d),p=c.get(`side`),m=Number(c.get(`quantity`));if(!(!A(p)||!Number.isSafeInteger(m)||m<1||m>_)){if(m>i(p))u.textContent=`That size would breach the position limit. Reduce the order quantity.`;else if(t.submitter?.value===`cross`){let e=p===`buy`?l.ask:l.bid,t=Math.min(m,l.depth),i=Math.min(m-t,2);a(p,`taker`,t,e,f.mid),a(p,`taker`,i,e+O(p)*5,f.mid),r=`${t+i} of ${m} filled immediately. ${t+i<m?`Unfilled units were canceled.`:``}`,C(`order-book`,n),s(l,f,!0)}else n.order={side:p,price:p===`buy`?l.bid:l.ask,quantity:m,ahead:l.depth},r=`Posted ${m} behind ${l.depth} units already in the queue.`,C(`order-book`,n),o(!1),e.querySelector(`#advance-tape`).focus()}}),e.querySelector(`#cancel-resting`)?.addEventListener(`click`,()=>{n.order=void 0,r=`Working order canceled.`,C(`order-book`,n),o(!1),e.querySelector(`[value="post"]`).focus()}),e.querySelector(`#advance-tape`).addEventListener(`click`,()=>s(l,f,!1))}t&&e.querySelector(`h1`).focus({preventScroll:!0})}function s(e,t,s){let c=n.order;if(!s){let o=c?.side===`buy`?e.bid:e.ask,s=0;if(c&&c.side!==e.incoming&&O(c.side)*(c.price-o)>=0&&(s=Math.min(c.quantity,Math.max(0,e.quantity-c.ahead),i(c.side)),c.ahead=Math.max(0,c.ahead-e.quantity),c.quantity-=s,a(c.side,`maker`,s,c.price,t.mid),c.quantity===0&&(n.order=void 0)),r=`Incoming ${e.incoming} for ${e.quantity}. ${s?`Your order filled ${s}${n.order?` and is still working`:``}.`:`No fill on your order.`}`,n.order&&(n.order.side===`buy`?n.order.price>=t.ask:n.order.price<=t.bid))n.order=void 0,r+=` Your remaining order was canceled as the market moved through it.`;else if(n.order){let e=n.order.side===`buy`?t.bid:t.ask;n.order.price===o?n.order.price!==e&&(n.order.ahead=0):n.order.ahead=n.order.price===e?t.depth:0}}n.turn+=1,C(`order-book`,n),o()}o()}var N=5,P=20,F=100,te=e=>A(e)||e===`pass`;function ne(e){let t=w(e),n=t()>=.5,r=1;return{rows:Array.from({length:N},()=>{let e=t()<(n?.7:.3)?`positive`:`negative`;r*=e===`positive`?7/3:3/7;let i=P+80*r/(1+r),a=Math.round(i)+Math.floor(t()*27)-13,o=Math.floor(t()*3)+2;return{news:e,fair:i,bid:a-o,ask:a+o}}),settlement:n?F:P}}function re(e){let t=()=>({seed:T(),actions:[]}),n=S(`hidden-market`,e=>j(e.seed)&&Array.isArray(e.actions)&&e.actions.length<=N&&e.actions.every(te))??t();C(`hidden-market`,n);function r(){let{rows:i,settlement:a}=ne(n.seed),o=n.actions.length;if(o===N){let o=n.actions.map((e,t)=>{let{news:n,fair:r,bid:o,ask:s}=i[t],c=r-s,l=o-r,u=c>0?`buy`:l>0?`sell`:`pass`,d=e===`buy`?c:e===`sell`?l:0;return{action:e,news:n,fair:r,bid:o,ask:s,best:u,value:d,pnl:e===`buy`?a-s:e===`sell`?o-a:0,regret:Math.max(0,c,l)-d}}),s=e=>o.reduce((t,n)=>t+n[e],0).toFixed(2);e.innerHTML=`<section class="interview-lab"><h1 tabindex="-1">Signal desk debrief</h1>
        <p>The note paid ${a}. Realized P&amp;L <strong>${s(`pnl`)}</strong>. Total expected edge when you acted <strong>${s(`value`)}</strong>.</p>
        <p>You gave up ${s(`regret`)} points of expected edge compared with the best decisions using only the information available at each turn.</p>
        <ol class="lab-log">${o.map(e=>`<li><strong>${e.news} report</strong><p>Fair value ${e.fair.toFixed(2)} · Bid ${e.bid} · Ask ${e.ask}</p><p>You chose ${e.action}. Best decision ${e.best}.</p></li>`).join(``)}</ol>
        <button class="primary" id="new-signal">New signals</button></section>`,e.querySelector(`#new-signal`).addEventListener(`click`,()=>{n=t(),C(`hidden-market`,n),r()})}else{let t=i[o];e.innerHTML=`<section class="interview-lab"><p class="lab-kicker">Trading · Report ${o+1} of ${N}</p>
        <h1 tabindex="-1">Signal desk</h1>
        <p>A note pays ${P} or ${F}, equally likely at the start. Independent reports are positive 70% of the time when the payout is high and 30% when it is low.</p>
        <p>A bot counterparty offers a fresh quote after each report. Buy one at its ask, sell one at its bid, or pass. Score each decision by expected edge given the reports, and settle all positions at the end.</p>
        <p>Reports so far · ${i.slice(0,o+1).map(e=>e.news).join(` · `)}</p>
        <dl class="lab-metrics"><div><dt>Bid</dt><dd>${t.bid}</dd></div><div><dt>Ask</dt><dd>${t.ask}</dd></div>
          <div><dt>Position</dt><dd>${n.actions.reduce((e,t)=>e+(t===`pass`?0:O(t)),0)}</dd></div></dl>
        <div class="actions"><button class="primary" data-choice="buy">Buy at ${t.ask}</button>
          <button class="secondary" data-choice="sell">Sell at ${t.bid}</button><button class="secondary" data-choice="pass">Pass</button></div>
        <details><summary>How to update your estimate</summary><p>Start with high-to-low odds of 1:1. Multiply by 7/3 after a positive report and 3/7 after a negative report. Convert updated odds into a probability, then weight the two payoffs.</p></details>
      </section>`,e.querySelectorAll(`[data-choice]`).forEach(e=>e.addEventListener(`click`,()=>{n.actions.push(e.dataset.choice),C(`hidden-market`,n),r()}))}e.querySelector(`h1`).focus({preventScroll:!0})}r()}var I=[{title:`Envelope note`,settlement:80,markets:[{label:`Before the clue`,clue:`The note pays either 40 or 80 points. There are four equally likely envelopes, two for each payoff.`,fair:60,buyLimit:63,sellLimit:57},{label:`One envelope ruled out`,clue:`One of the 40-point envelopes has been ruled out. The three remaining envelopes are still equally likely.`,fair:200/3,buyLimit:66,sellLimit:63},{label:`Final clue`,clue:`One of the 80-point envelopes has also been ruled out. The two remaining envelopes are equally likely.`,fair:60,buyLimit:64,sellLimit:61}]},{title:`Conflicting reports`,settlement:20,markets:[{label:`Before the reports`,clue:`The note pays 20 or 100 points with equal probability. A customer is looking to buy; there is no seller at this stage.`,fair:60,buyLimit:65},{label:`First report favors 20`,clue:`A report like this arrives three times as often when the payoff is 20 as when it is 100. Only a seller approaches now. Consider how buying would change your position.`,fair:40,sellLimit:37},{label:`Second report favors 100`,clue:`The second report is independent of the first given the payoff. It arrives three times as often when the payoff is 100 as when it is 20. Both sides are active again.`,fair:60,buyLimit:65,sellLimit:55}]}],L=e=>e.toLocaleString(void 0,{maximumFractionDigits:2}),R=e=>Number.isSafeInteger(e)&&e>=1&&e<=100;function z(e,t){let n=t===void 0?S(`quote-run`,e=>Number.isSafeInteger(e.scenario)&&!!I[e.scenario]&&Number.isSafeInteger(e.step)&&e.step>=0&&e.step<=I[e.scenario].markets.length&&Array.isArray(e.quotes)&&e.quotes.length>=e.step&&e.quotes.length<=Math.min(e.step+1,I[e.scenario].markets.length)&&e.quotes.every(e=>e&&R(e.bid)&&R(e.ask)&&e.bid<e.ask)):void 0,r=t??n?.scenario??0,{title:i,settlement:a,markets:o}=I[r],s=n?.step??0,c=0,l=0,u=!!n?.quotes[s],d=[];function f(e,t,n){let r=[];e.sellLimit!==void 0&&t>=e.sellLimit&&(c+=1,l-=t,r.push(`Bought one note at ${t}.`)),e.buyLimit!==void 0&&n<=e.buyLimit&&(--c,l+=n,r.push(`Sold one note at ${n}.`));let i=r.join(` `)||`No fills.`;return d.push({market:e,bid:t,ask:n,fills:i,inventory:c}),i}for(let[e,t]of(n?.quotes??[]).entries())f(o[e],t.bid,t.ask);function p(){C(`quote-run`,{scenario:r,step:s,quotes:d.map(({bid:e,ask:t})=>({bid:e,ask:t}))})}p();function m(){let t=o[s];if(!t){let t=o.at(-1).fair;e.innerHTML=`<section class="interview-lab">
        <h1 tabindex="-1">Market debrief</h1>
        <p>The note settled at ${a}. Your cash balance was ${L(l)} and your final inventory was ${c}.</p>
        <p><strong>Final P&amp;L ${L(l+c*a)} points</strong></p>
        <p>At the last fair value, your position was worth ${L(l+c*t)} points including cash. Settlement moved that result by ${L(c*(a-t))} points.</p>
        <p class="quiet">One settlement rewards or punishes risk after the fact. Compare your quote midpoint with fair value at the time, and check whether your spread helped you manage inventory.</p>
        <ol class="lab-log">${d.map(({market:e,bid:t,ask:n,fills:r,inventory:i})=>`<li>
          <strong>${e.label}</strong>
          <p>Bid ${t} · Ask ${n} · Midpoint ${L((t+n)/2)} · Fair value ${L(e.fair)}</p>
          <p>${r} Inventory after fills ${i}.</p>
        </li>`).join(``)}</ol>
        <div class="actions">
          <button class="secondary" type="button" data-replay>Try different quotes</button>
          <button class="text-button" type="button" data-other>Try ${I[1-r].title}</button>
        </div>
      </section>`,e.querySelector(`h1`).focus(),e.querySelector(`[data-replay]`).addEventListener(`click`,()=>z(e,r)),e.querySelector(`[data-other]`).addEventListener(`click`,()=>z(e,1-r));return}e.innerHTML=`<section class="interview-lab">
      <p class="lab-kicker">Trading · Quote ${s+1} of ${o.length}</p>
      <h1 tabindex="-1">Make a market</h1>
      ${s===0?`<label class="lab-exercise">Scenario <select ${u?`disabled`:``}>${I.map((e,t)=>`<option value="${t}" ${r===t?`selected`:``}>${e.title}</option>`).join(``)}</select></label>`:`<p class="quiet">${i}</p>`}
      <p class="lab-context">Quote both sides of the note. Each customer can trade one unit at your price. You may go short, and any position left settles at the payoff.</p>
      <dl class="lab-metrics"><div><dt>Inventory</dt><dd>${c}</dd></div><div><dt>Cash</dt><dd>${L(l)}</dd></div></dl>
      <h2>${t.label}</h2><p>${t.clue}</p>
      <form class="lab-quote">
        ${[`bid`,`ask`].map(e=>`<div class="quote-label"><label for="quote-${e}">${e===`bid`?`Bid`:`Ask`}</label><div class="quote-stepper">
          <button class="secondary" type="button" data-side="${e}" data-move="-1" aria-label="Lower ${e}">−</button>
          <input id="quote-${e}" name="${e}" type="number" inputmode="numeric" min="1" max="100" step="1" value="${d[s]?.[e]??``}" required>
          <button class="secondary" type="button" data-side="${e}" data-move="1" aria-label="Raise ${e}">+</button>
          </div></div>`).join(``)}
        <button class="primary" type="submit">Submit quote</button>
      </form>
      <div role="status" class="lab-feedback"></div>
      <button class="secondary lab-next" type="button" hidden>${s===o.length-1?`Settle note`:`Read next clue`}</button>
    </section>`,e.querySelector(`h1`).focus();let n=e.querySelector(`form`),h=e.querySelector(`select`),g=e.querySelector(`.lab-feedback`),_=e.querySelector(`.lab-next`),v=t=>{g.textContent=`${t} Inventory ${c} · Cash ${L(l)}.`;let r=e.querySelectorAll(`dd`);r[0].textContent=String(c),r[1].textContent=L(l),n.querySelectorAll(`input, button`).forEach(e=>{e.disabled=!0}),_.hidden=!1};u&&v(d[s].fills);for(let e of n.querySelectorAll(`[data-move]`))e.addEventListener(`click`,()=>{let t=n.elements.namedItem(e.dataset.side),r=e.dataset.side===`bid`?59:61;t.value=String(Math.max(1,Math.min(100,(t.valueAsNumber||r)+Number(e.dataset.move))))});h?.addEventListener(`change`,()=>{z(e,Number(h.value)),e.querySelector(`select`)?.focus()}),n.addEventListener(`submit`,e=>{if(e.preventDefault(),u)return;let r=new FormData(n),i=Number(r.get(`bid`)),a=Number(r.get(`ask`));R(i)&&R(a)&&(i>=a?g.textContent=`Enter a bid below your ask.`:(u=!0,h&&(h.disabled=!0),v(f(t,i,a)),p(),_.focus()))}),_.addEventListener(`click`,()=>{s+=1,u=!1,p(),m()})}m()}var B=[{title:`Rolling midpoint`,task:`Return the rolling mean of bid–ask midpoints. For each complete window of quotes, output one mean. Return an empty array when the window is longer than the series.`,starter:`function solve(quotes, windowSize) {
  // quotes is an array of [bid, ask] pairs
  return []
}`,reflection:`Explain how you can maintain a window sum using one addition and one subtraction per new quote.`,cases:[{label:`Overlapping windows`,input:[[[8,12],[12,16],[14,20]],2],expected:[12,15.5]},{label:`One quote per window`,input:[[[1,4],[3,7]],1],expected:[2.5,5]},{label:`No complete window`,input:[[[8,12]],2],expected:[]},{label:`Empty series`,input:[[],1],expected:[]}]},{title:`Maximum drawdown`,task:`Return the largest absolute drop from a previously seen portfolio value to a later value, in the same units as the input. If there is no drop, return zero.`,starter:`function solve(values) {
  return 0
}`,reflection:`Explain why tracking the highest value so far is sufficient, and why ordering matters.`,cases:[{label:`Two peaks`,input:[[102,99,110,103,106]],expected:7},{label:`A larger peak arrives after the old trough`,input:[[50,40,100,95]],expected:10},{label:`Increasing series`,input:[[3,4,9]],expected:0},{label:`Single observation`,input:[[6]],expected:0}]},{title:`Empirical loss quantile`,task:`Return the nearest-rank quantile of observed losses. Sort losses ascending, then select the observation at rank ceil(percentile × count / 100), counting ranks from 1. The percentile is an integer from 1 to 100. Return null for an empty sample.`,starter:`function solve(losses, percentile) {
  return null
}`,reflection:`Explain how changing the sample size affects the estimate of a tail quantile, and how selection could avoid a full sort.`,cases:[{label:`Unsorted losses and a fractional rank`,input:[[7,-2,4,9,1],70],expected:7},{label:`Exact rank with duplicate losses`,input:[[5,5,-3,18],50],expected:5},{label:`Upper endpoint`,input:[[3,1,19],100],expected:19},{label:`Lower endpoint with a gain`,input:[[3,-6,9],1],expected:-6},{label:`No observations`,input:[[],95],expected:null}]},{title:`Group consecutive trades`,task:`Trades arrive in order as pairs of symbol and signed quantity. Sum quantities for each consecutive run of the same symbol. Return one [symbol, netQuantity] pair per run in the original order, including zero-net runs. A symbol can appear in more than one run.`,starter:`function solve(trades) {
  return []
}`,reflection:`Explain what state you need to emit finished runs from a stream, and when the final run can be emitted.`,cases:[{label:`Symbol reappears after another symbol`,input:[[[`A`,4],[`A`,-1],[`B`,6],[`A`,-2]]],expected:[[`A`,3],[`B`,6],[`A`,-2]]},{label:`Zero-net run`,input:[[[`X`,7],[`X`,-7],[`Y`,2]]],expected:[[`X`,0],[`Y`,2]]},{label:`Consecutive trades remain one run`,input:[[[`Z`,-1],[`Z`,-2]]],expected:[[`Z`,-3]]},{label:`Empty trade stream`,input:[[]],expected:[]}]},{title:`Debug stale quotes`,task:`Fix the supplied implementation. Each update is [symbol, sequence, price] and contains a complete quote. Keep the highest sequence seen per symbol. Ignore duplicate sequences, even when the duplicate carries a different price. Return [symbol, price] pairs in alphabetical order by symbol.`,starter:`function solve(updates) {
  const latest = new Map()
  for (const [symbol, sequence, price] of updates) {
    latest.set(symbol, { sequence, price })
  }
  return [...latest.keys()].sort().map(symbol => [symbol, latest.get(symbol).price])
}`,reflection:`Explain why the fix works for complete quotes and what a receiver would need to do differently for deltas.`,cases:[{label:`An older update arrives later`,input:[[[`A`,2,105],[`A`,1,100]]],expected:[[`A`,105]]},{label:`Conflicting duplicate keeps the first price`,input:[[[`A`,2,105],[`A`,2,106]]],expected:[[`A`,105]]},{label:`Each symbol has its own sequence`,input:[[[`B`,10,85],[`A`,1,50],[`B`,11,86]]],expected:[[`A`,50],[`B`,86]]},{label:`No updates`,input:[[]],expected:[]}]}];function ie(e){let t=e.starter.match(/^function solve\(([^)]*)\)/)?.[1]??`*args`;return`# ${e.title}
${e.task.split(`. `).map(e=>`# `+e).join(`
`)}
import json


def solve(${t}):
    raise NotImplementedError("Add your solution here")


cases = json.loads(${JSON.stringify(JSON.stringify(e.cases))})
passed = 0
for case in cases:
    try:
        actual = solve(*case["input"])
        if actual == case["expected"]:
            passed += 1
            print(f'PASS: {case["label"]}')
        else:
            print(f'CHECK: {case["label"]}: expected {case["expected"]!r}, got {actual!r}')
    except Exception as error:
        print(f'CHECK: {case["label"]}: {error}')
print(f"{passed}/{len(cases)} passed")
`}var ae=`<!doctype html><meta http-equiv="Content-Security-Policy"
  content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'">
  <script>
  addEventListener('message', event => {
    if (event.source !== parent) return;
    const url = URL.createObjectURL(new Blob([${JSON.stringify(`self.onmessage = ({ data: { source, cases }, ports: [output] }) => {
  const report = output.postMessage.bind(output);
  try {
    const solve = new Function('"use strict";\\n' + source + '\\nreturn solve;')();
    if (typeof solve !== 'function') throw new Error('Define a function named solve.');
    const results = cases.map(test => {
      try {
        const actual = JSON.stringify(solve(...test.input));
        return { pass: actual === JSON.stringify(test.expected), actual: (actual ?? 'undefined').slice(0, 180) };
      } catch (error) {
        return { pass: false, actual: String(error).slice(0, 180) };
      }
    });
    report({ results });
  } catch (error) {
    report({ error: String(error).slice(0, 180) });
  }
};`)}], { type: 'text/javascript' }));
    try {
      const worker = new Worker(url);
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = event => parent.postMessage(event.data, '*');
      worker.onerror = () => parent.postMessage({ error: 'The code runner could not start.' }, '*');
      worker.postMessage(event.data, [port2]);
    } catch {
      parent.postMessage({ error: 'The code runner could not start.' }, '*');
    } finally {
      URL.revokeObjectURL(url);
    }
  }, { once: true });
  <\/script>`;function oe(e,t,n){let r=document.createElement(`iframe`);r.setAttribute(`sandbox`,`allow-scripts`),r.hidden=!0,r.srcdoc=ae;let i=()=>{window.clearTimeout(o),window.removeEventListener(`message`,a),r.remove()},a=e=>{e.source===r.contentWindow&&(i(),n(e.data))},o=window.setTimeout(()=>{i(),n({error:`The run timed out. Check for an infinite loop.`})},2e3);return r.addEventListener(`load`,()=>r.contentWindow?.postMessage({source:e,cases:t},`*`),{once:!0}),window.addEventListener(`message`,a),document.body.append(r),i}function se(e){let t,n=f(),r=S(`coding`,e=>Number.isSafeInteger(e.index)&&!!B[e.index]&&Array.isArray(e.drafts)&&e.drafts.length<=B.length&&e.drafts.every(e=>e===null||typeof e==`string`&&e.length<=2e4)),i=r?.drafts??[];function a(r){let o=B[r];e.innerHTML=`<section class="interview-lab">
      <p class="lab-kicker">Quant development</p>
      <h1 tabindex="-1">Coding lab</h1>
      <label class="lab-exercise">Exercise <select>${B.map(({title:e},t)=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select></label>
      <p>${o.task}</p>
      <p class="quiet">Example input <code>${JSON.stringify(o.cases[0].input)}</code><br>
        Expected output <code>${JSON.stringify(o.cases[0].expected)}</code></p>
      <form><label class="lab-editor">JavaScript
        <textarea spellcheck="false" autocapitalize="off" autocomplete="off" rows="8" maxlength="20000"></textarea>
      </label><div class="lab-editor-actions"><div class="code-tools" aria-label="Editor shortcuts">
        <button class="secondary" type="button" data-code="  " aria-label="Insert two spaces">Indent</button>
        <button class="secondary" type="button" data-code="()" aria-label="Insert parentheses">()</button>
        <button class="secondary" type="button" data-code="[]" aria-label="Insert brackets">[]</button>
        <button class="secondary" type="button" data-code="{}" aria-label="Insert braces">{}</button></div>
        <button class="primary" type="submit">Run tests</button></div></form>
      <div class="lab-feedback" role="status"></div>
      <details class="lab-reflection"><summary>Explain your approach</summary><p>${o.reflection}</p></details>
      <details class="lab-reflection"><summary>Use Python locally</summary>
        <p class="quiet">Copy this exercise and its test cases into <code>exercise.py</code>, then run <code>python exercise.py</code>.</p>
        <label class="lab-editor">Python exercise<textarea id="python-exercise" rows="6" readonly></textarea></label>
        <button class="secondary" id="copy-python" type="button">Select Python exercise</button>
      </details>
    </section>`;let s=e.querySelector(`select`),c=e.querySelector(`textarea`),l=e.querySelector(`[type="submit"]`),u=e.querySelector(`.lab-feedback`);c.value=i[r]??o.starter;let d=e.querySelector(`#python-exercise`);d.value=ie(o),e.querySelector(`#copy-python`).addEventListener(`click`,()=>{d.focus(),d.select()});let f=()=>{i[r]=c.value,n.schedule(()=>C(`coding`,{index:r,drafts:i}))};c.addEventListener(`input`,f);for(let t of e.querySelectorAll(`[data-code]`))t.addEventListener(`click`,()=>{let e=t.dataset.code,n=c.selectionStart,r=c.selectionEnd,i=c.value.slice(n,r),a=e!==`  `,o=a?e[0]+i+e[1]:e;if(c.value.length-i.length+o.length>c.maxLength)return;c.setRangeText(o,n,r,`end`);let s=a?n+1:n+2;c.setSelectionRange(s,a?s+i.length:s),c.focus(),f()});s.addEventListener(`change`,()=>{t?.(),i[r]=c.value,n.commit(()=>C(`coding`,{index:Number(s.value),drafts:i})),a(Number(s.value)),e.querySelector(`select`).focus()}),e.querySelector(`form`).addEventListener(`submit`,e=>{e.preventDefault(),l.disabled||(n.flush(),l.disabled=!0,u.textContent=`Running tests…`,t=oe(c.value,o.cases,({error:e,results:t})=>{if(l.disabled=!1,e||!t){u.textContent=e??`No test results were returned.`;return}u.textContent=`${t.filter(e=>e.pass).length} of ${t.length} tests passed.`;let n=document.createElement(`ul`);for(let[e,r]of t.entries()){let t=document.createElement(`li`),i=o.cases[e];t.textContent=r.pass?`Passed · ${i.label}`:`Check ${i.label.toLowerCase()} · Expected ${JSON.stringify(i.expected)}, received ${r.actual}`,n.append(t)}u.append(n)}))})}return a(r?.index??0),e.querySelector(`h1`).focus(),()=>{n.close(),t?.()}}var V=[`Arithmetic`,`Sequences`,`Magnitude`],ce={calibration:`Calibration`,screening:`Screening sets`,options:`Options desk`},H=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),le=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,U=(e,t)=>e+Math.floor(Math.random()*(t-e+1)),W=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:0,G=(e,t)=>t?.answer[0]===e.answer,K=(e,t)=>`mentalist.games.${e}.${t}.v1`;function q(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return}}function J(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function ue(e){let t=e.trim().replace(`,`,`.`);return/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(t)?Number(t):NaN}function Y(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.id==`string`&&Number.isFinite(t.shown)&&Number.isFinite(t.penalty)&&(t.deadline===void 0||Number.isFinite(t.deadline))&&(t.completedAt===void 0||Number.isFinite(t.completedAt))&&(t.draft===void 0||Array.isArray(t.draft)&&t.draft.every(e=>typeof e==`string`))&&Array.isArray(t.questions)&&t.questions.length>0&&t.questions.length<=18&&t.questions.every(e=>e&&typeof e.prompt==`string`&&typeof e.explanation==`string`&&Number.isFinite(e.answer)&&(!e.choices||Array.isArray(e.choices)&&e.choices.every(e=>typeof e==`string`)))&&Array.isArray(t.attempts)&&t.attempts.length<=t.questions.length&&t.attempts.every(e=>e&&Number.isFinite(e.seconds)&&Array.isArray(e.answer)&&e.answer.length<=3&&e.answer.every(Number.isFinite))}function X(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function de(e){if(e===`Sequences`){let t=U(1,12),n=U(2,7),r=U(1,4),i=U(0,2),a=[e=>t+n*e+r*e*(e-1)/2,e=>t+n*Math.floor(e/2)+(e%2?r+2*n:0),e=>(1+t%3)*(r===1?3:2)**e][i],o=[`The differences start at ${n} and rise by ${r} each time.`,`Read the odd and even positions separately. Each subsequence rises by ${n}.`,`Multiply each term by ${r===1?3:2}.`];return{category:e,prompt:`${[0,1,2,3,4].map(a).join(`, `)}, ?`,answer:a(5),explanation:o[i]}}if(e===`Magnitude`){let t=U(13,42),n=U(13,42),r=t+U(1,6),i=Math.max(1,Math.floor(t*n/r)+U(-3,3)),a=Math.random()<.5,o=a?100:1,s=t*n,c=r*i,l=a?[`${t}% of ${n}`,`${r}% of ${i}`]:[`${t} × ${n}`,`${r} × ${i}`];return{category:e,prompt:`Compare ${l[0]} with ${l[1]}.`,choices:[`Left is larger`,`Equal`,`Right is larger`],answer:Math.sign(c-s)+1,explanation:`Left = ${s/o}, right = ${c/o}.`}}let t=h(m());return{category:e,prompt:t.text,answer:t.answer,explanation:`${t.text} = ${t.answer}.`}}function fe(e){let t=U(12,35),n=U(2,8),r=U(3,7),i=n+t;if(e%2){let e=1;for(let n=0;n<r;n+=1)e*=(t-n)/(i-n);let a=1-e;return{mode:`probability`,outcome:+(Math.random()<a),prompt:`A batch contains ${i} orders, ${n} of which are flagged. You sample ${r} distinct orders uniformly at random. What is the probability that at least one is flagged?`,answer:a,explanation:`Subtract the probability of drawing only unflagged orders from one. The exact probability is ${H.format(a*100)}%.`}}let a=U(20,100),o=U(15,85)/100,s=0;for(let e=0;e<a;e+=1)s+=Number(Math.random()<o);return{mode:`range`,answer:s,trials:a,prompt:`In ${a} independent trials, each event has a ${H.format(o*100)}% chance of occurring. Estimate the realized event count and give a central 90% prediction range (5% in each tail).`,explanation:`Expected count ${H.format(a*o)}, standard deviation ${H.format(Math.sqrt(a*o*(1-o)))}. Use a binomial distribution, or start with about 1.64 standard deviations on either side of the mean.`}}var pe=[{prompt:`At expiry, the underlying is 108. You paid 3 for a call with strike 100. What is your profit per share?`,answer:5,explanation:`Exercise for 8, then subtract the premium of 3.`},{prompt:`At expiry, the underlying is 91. You paid 3 for a put with strike 100. What is your profit per share?`,answer:6,explanation:`The put pays 9 at expiry. Subtract the premium of 3.`},{prompt:`With zero rates and dividends, spot is 104 and a European call with strike 100 costs 8. What is the matching put worth?`,answer:4,explanation:`Put–call parity gives put = call − spot + strike = 8 − 104 + 100.`},{prompt:`A long options position has delta +45 shares. How many shares do you sell to make the position delta-neutral?`,answer:45,explanation:`Sell 45 shares for −45 delta. The combined delta is zero at the current spot.`},{prompt:`A delta-neutral trader is long gamma. All else equal, after spot rises, which spot trade restores delta neutrality?`,answer:1,choices:[`Buy shares`,`Sell shares`,`Do nothing`],explanation:`Positive gamma means that option delta rises with spot. Sell shares to offset the positive delta.`}];function me(e,t,n){return t-e+20*Math.max(0,e-n,n-t)}function he(e){let t=e.questions.flatMap((t,n)=>{let r=e.attempts[n];if(t.mode!==`range`||!r?.answer.length)return[];let[i,a,o]=r.answer;return[{covered:Number(a<=t.answer&&t.answer<=o),width:o-a,score:me(a,o,t.answer),error:Math.abs(i-t.answer)}]}),n=e.questions.flatMap((t,n)=>{let r=e.attempts[n];if(t.mode!==`probability`||!r?.answer.length||t.outcome===void 0)return[];let i=r.answer[0]/100;return[{excessBrier:(i-t.answer)**2,brier:(i-t.outcome)**2}]});return{n:t.length,coverage:W(t.map(e=>e.covered))*100,width:W(t.map(e=>e.width)),score:W(t.map(e=>e.score)),error:W(t.map(e=>e.error)),excessBrier:W(n.map(e=>e.excessBrier)),brier:W(n.map(e=>e.brier))}}function ge(e){let t=e.questions.filter((t,n)=>G(t,e.attempts[n])).length,n=e.attempts.filter(e=>e.answer.length).length;return{right:t,attempted:n,incorrect:n-t,skipped:e.attempts.length-n,score:t-e.penalty*(n-t)}}function _e(e){return V.flatMap(t=>{let n=e.questions.flatMap((n,r)=>n.category===t?[{question:n,attempt:e.attempts[r]}]:[]);if(!n.length)return[];let r=n.filter(({attempt:e})=>e?.answer.length);return[{category:t,correct:r.filter(({question:e,attempt:t})=>G(e,t)).length,submitted:r.length,skipped:n.filter(({attempt:e})=>e&&!e.answer.length).length,seconds:W(r.map(({attempt:e})=>e.seconds))}]})}function ve(e,t){if(!t?.answer.length)return t?`Skipped`:`Unseen`;if(e.mode===`range`){let[n,r,i]=t.answer;return`Estimate ${n}, range ${r}–${i}, observed ${e.answer} · ${r<=e.answer&&e.answer<=i?`covered`:`missed`}`}return e.mode===`probability`?`Your forecast ${t.answer[0]}%, exact chance ${H.format(e.answer*100)}% · simulated sample ${e.outcome?`included a flagged order`:`had no flagged orders`}`:`${G(e,t)?`Correct`:`Incorrect`} · Your answer ${e.choices?.[t.answer[0]]??t.answer[0]}`}function ye(e,t){let n=f(),r=K(t,`draft`),i=K(t,`history`),a=q(r),o=q(i),s=Y(a)?a:null,c=Array.isArray(o)?o.filter(Y).slice(0,20):[],l,u=!0;function d(n){e.innerHTML=`<div class="practice-game"><h1 tabindex="-1">${ce[t]}</h1>${n}</div>`,e.querySelector(`h1`).focus({preventScroll:!0})}function p(e,t=!0){let i=()=>{J(r,e)||(u=!1)};t?n.commit(i):n.schedule(i)}function m(){d(`<p class="quiet">${{calibration:`Predict a range and assign probabilities. Review how well your confidence matched the evidence.`,screening:`Combine any question types under one clock. Review accuracy, pace, and when you chose to skip.`,options:`Work through payoff, parity, and hedge decisions. Prices are per share.`}[t]}</p>
      <form class="game-form">
        ${t===`screening`?`<fieldset><legend>Question types</legend>
          ${V.map(e=>`<label class="game-check"><input type="checkbox" name="category" value="${e}" checked>${e}</label>`).join(``)}
          </fieldset>
          <div class="game-fields">
            <label>Time limit <select name="duration"><option value="60">1 minute</option><option value="180" selected>3 minutes</option><option value="300">5 minutes</option></select></label>
            <label>Wrong-answer penalty <select name="penalty"><option value="0">None</option><option value="0.25">−0.25</option><option value="1">−1</option></select></label>
          </div><p class="quiet">18 questions. Correct answers earn 1 point. Skips are worth zero and advance to the next question.</p>`:t===`calibration`?`<p class="quiet">Eight prompts · about five minutes · no hard time limit</p>`:`<p class="quiet">Five prompts · untimed</p>`}
        <button class="primary" type="submit">Start ${t===`screening`?`screening set`:`practice`}</button>
        <p class="quiet" role="status"></p>
      </form>
      ${c.length?`<section class="game-history"><h2>Practice history</h2>
        ${c.map((e,t)=>`<div class="game-row"><span>${new Date(e.completedAt).toLocaleString()}</span>
          <button class="text-button" type="button" data-history="${t}">Open debrief</button></div>`).join(``)}</section>`:``}`);let n=e.querySelector(`form`);n.addEventListener(`submit`,e=>{e.preventDefault();let r=new FormData(n),i=r.getAll(`category`);if(t===`screening`&&!i.length){n.querySelector(`[role="status"]`).textContent=`Choose at least one question type.`;return}let a=t===`calibration`?Array.from({length:8},(e,t)=>fe(t)):t===`screening`?Array.from({length:18},(e,t)=>de(i[t%i.length])):pe,o=Date.now();s={id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join(`-`),questions:a,attempts:[],shown:o,penalty:Number(r.get(`penalty`)??0),deadline:t===`screening`?o+Number(r.get(`duration`))*1e3:void 0},p(s),_()}),e.querySelectorAll(`[data-history]`).forEach(e=>{e.addEventListener(`click`,()=>g(c[Number(e.dataset.history)]))})}function h(){if(window.clearInterval(l),!s)return;let e={...s,draft:void 0,completedAt:Date.now()},t=q(i),n=[e,...Array.isArray(t)?t.filter(Y):[],...c];c=[...new Map(n.map(e=>[e.id,e])).values()].sort((e,t)=>(t.completedAt??0)-(e.completedAt??0)).slice(0,20),J(i,c)||(u=!1),s=null,p(null),g(e)}function g(n){let r=ge(n),i=he(n),a=c.flatMap(e=>e.questions.flatMap((t,n)=>t.mode===`range`&&e.attempts[n]?.answer.length?[{question:t,answer:e.attempts[n].answer}]:[])),o=a.filter(({question:e,answer:[,t,n]})=>t<=e.answer&&e.answer<=n).length,s=W(a.map(({answer:[,e,t]})=>t-e)),l=W(n.attempts.map(e=>e.seconds));d(`<section class="game-debrief"><h2>Debrief</h2>
      ${t===`calibration`?`<dl class="game-metrics">
        <div><dt>Range coverage</dt><dd>${H.format(i.coverage)}% of ${i.n}</dd></div>
        <div><dt>Mean range width</dt><dd>${H.format(i.width)}</dd></div>
        <div><dt>Mean interval score</dt><dd>${H.format(i.score)}</dd></div>
        <div><dt>Mean estimate error</dt><dd>${H.format(i.error)}</dd></div>
        <div><dt>Mean Brier loss</dt><dd>${i.brier.toFixed(4)}</dd></div>
        <div><dt>Mean excess Brier loss</dt><dd>${i.excessBrier.toFixed(4)}</dd></div>
      </dl><p class="quiet">Coverage target is 90% over many forecasts. Interval score charges range width and 20 times the distance of a miss. Brier loss compares your probability with the simulated outcome. Excess Brier loss is the squared gap from the exact probability and removes outcome luck. Lower is better for all three losses.</p>
      <p class="quiet">Recent sessions · ${o} of ${a.length} ranges covered. Mean width ${H.format(s)}.</p>`:`<dl class="game-metrics"><div><dt>Score</dt><dd>${H.format(r.score)}</dd></div><div><dt>Correct</dt><dd>${r.right} / ${r.attempted}</dd></div>
       <div><dt>Skipped</dt><dd>${r.skipped}</dd></div><div><dt>Unseen</dt><dd>${n.questions.length-n.attempts.length}</dd></div>
       ${t===`screening`?`<div><dt>Mean time per decision</dt><dd>${H.format(l)} s</dd></div>`:``}</dl>`}
      ${t===`screening`?`<table class="game-totals">
        <caption>Results by question type</caption>
        <thead><tr><th scope="col">Type</th><th scope="col">Correct</th><th scope="col">Skipped</th><th scope="col">Pace</th></tr></thead>
        <tbody>${_e(n).map(e=>`<tr><th scope="row">${e.category}</th>
          <td>${e.correct}/${e.submitted}</td><td>${e.skipped}</td>
          <td>${e.submitted?`${H.format(e.seconds)} s`:`—`}</td></tr>`).join(``)}</tbody>
      </table>`:``}
      ${u?``:`<p role="status">Practice storage is unavailable. This debrief is available for this visit.</p>`}
      <details class="game-history"><summary>Review each question</summary><ol>
        ${n.questions.map((e,t)=>`<li><strong>${X(e.prompt)}</strong>
          <p>${X(ve(e,n.attempts[t]))}</p>
          <p class="quiet">${X(e.explanation)}</p></li>`).join(``)}
      </ol></details><button class="primary" type="button" id="game-again">Practice again</button>
    </section>`),e.querySelector(`#game-again`).addEventListener(`click`,m)}function _(){let n=s,r=n.questions[n.attempts.length];if(!r||n.deadline&&Date.now()>=n.deadline){h();return}let i=r.mode===`range`?[`Best estimate`,`Lower bound`,`Upper bound`]:r.mode===`probability`?[`Probability (%)`]:[`Answer`];d(`<p class="game-progress quiet">Question ${n.attempts.length+1} of ${n.questions.length}${r.category?` · ${X(r.category)}`:``}
      ${n.deadline?`<span class="game-clock" role="timer" aria-label="Time left"></span>`:``}</p>
      <p class="case-prompt">${X(r.prompt)}</p>
      <form class="game-form"><div class="game-fields">
        ${r.choices?r.choices.map((e,t)=>`<button class="secondary" name="pick" value="${t}" type="submit">${X(e)}</button>`).join(``):i.map((e,t)=>`<label>${e}<input type="text" name="answer" inputmode="${r.mode?`decimal`:`numeric`}" maxlength="16" data-field="${t}" required></label>`).join(``)}
      </div><div class="actions">
        ${r.choices?``:`<button class="primary" type="submit">Submit answer</button>`}
        ${t===`screening`?`<button class="text-button" type="button" id="game-skip">Skip</button>`:``}
      </div><p role="alert" class="error"></p></form>`);let a=e.querySelector(`form`),o=[...a.querySelectorAll(`input`)];o.forEach((e,t)=>{e.value=n.draft?.[t]??``}),t===`screening`&&o[0]?.focus({preventScroll:!0});function c(e){if(n.deadline&&Date.now()>=n.deadline){h();return}clearInterval(l);let t=Date.now();n.attempts.push({answer:e,seconds:Math.max(0,(t-n.shown)/1e3)}),n.shown=t,n.draft=void 0,p(n),_()}if(a.addEventListener(`input`,()=>{n.draft=o.map(e=>e.value),p(n,!1)}),a.addEventListener(`submit`,e=>{e.preventDefault();let t=e.submitter?.value;if(r.choices&&!t)return;let n=r.choices?[Number(t)]:o.map(e=>ue(e.value)),[i,s,l]=n,u=a.querySelector(`[role="alert"]`);n.some(e=>!Number.isFinite(e))?u.textContent=`Enter finite numbers.`:r.mode===`range`&&(s<0||s>i||i>l||l>(r.trials??100))?u.textContent=`Use values from 0 to ${r.trials??100} and place your estimate inside the range.`:r.mode===`probability`&&(i<0||i>100)?u.textContent=`Use a percentage from 0 to 100.`:c(n)}),e.querySelector(`#game-skip`)?.addEventListener(`click`,()=>c([])),n.deadline){let t=e.querySelector(`.game-clock`),r=()=>{let e=Math.ceil((n.deadline-Date.now())/1e3);e<=0?h():t.textContent=le(e)};l=window.setInterval(r,200),r()}}return s?.questions?.length&&Array.isArray(s.attempts)?_():m(),()=>{window.clearInterval(l),n.close()}}var be=[`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`],xe=[`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Down`,`Down`,`Up`,`Up`],Z=be.map((e,t)=>({day:t+1,original:e,revised:xe[t],outcome:xe[t]}));function Se(e){let t=e.filter(e=>e.outcome===`Up`).length;return t>=e.length-t?`Up`:`Down`}function Ce(e,t){let n=t=>e===`future`?t.day>8:t.day%3==2,r=Z.filter(e=>!n(e)),i=Se(r),a=new Map(Z.filter(n).map(e=>{let n=r.filter(n=>n[t]===e[t]);return[e.day,n.length?Se(n):i]}));return{predictions:a,mistakes:Z.filter(e=>a.has(e.day)&&a.get(e.day)!==e.outcome).length,baselineMistakes:Z.filter(e=>a.has(e.day)&&i!==e.outcome).length,baseline:i}}function we(e){return`<div class="research-table">
    <table><caption>Simulation evidence by trading day</caption>
      <thead><tr><th scope="col">Day</th><th scope="col">11 am news</th><th scope="col">Revised</th>
      <th scope="col">Close</th><th scope="col">Set</th><th scope="col">Prediction</th></tr></thead>
      <tbody>${Z.map(t=>{let n=e.get(t.day);return`<tr ${n&&n!==t.outcome?`class="research-miss"`:``}>
          <th scope="row">${t.day}</th><td>${t.original}</td><td>${t.revised}</td><td>${t.outcome}</td>
          <td>${n?`Holdout`:`Train`}</td><td>${n??`—`}${n&&n!==t.outcome?` · miss`:``}</td></tr>`}).join(``)}</tbody>
    </table></div>`}function Te(e){let t=0,n,r=Ce(`future`,`original`);e.innerHTML=`<section class="research-lab">
    <h1 tabindex="-1">The suspicious backtest</h1>
    <p>You are testing whether the news available at 11 am predicts the direction at the close. A retrospective news feed also stores revisions filed after the close. Which validation design would you show a research lead?</p>
    <p class="quiet">This synthetic experiment trains a simple rule: for each news direction, predict the most frequent outcome in matching training rows. Its benchmark predicts the overall training majority every day.</p>
    <form class="research-controls">
      <label>Holdout split <select name="split"><option value="interleaved">Interleaved days</option><option value="future">Latest four days</option></select></label>
      <label>News features <select name="feature"><option value="revised">Latest revised feed</option><option value="original">11 am snapshot</option></select></label>
      <button class="primary" type="submit">Run validation</button>
    </form>
    <div id="research-results"></div>
  </section>`,e.querySelector(`h1`).focus();let i=e.querySelector(`form`),a=e.querySelector(`#research-results`);i.addEventListener(`submit`,e=>{e.preventDefault();let o=new FormData(i),s=o.get(`split`),c=o.get(`feature`),{predictions:l,mistakes:u,baselineMistakes:d,baseline:f}=Ce(s,c),p=l.size,m=n;t+=1,a.innerHTML=`<h2 tabindex="-1">Validation results</h2>
      <dl class="research-metrics"><div><dt>Model errors</dt><dd>${u} / ${p}</dd></div>
      <div><dt>Majority baseline errors</dt><dd>${d} / ${p}</dd></div></dl>
      <p>The baseline predicted ${f.toLowerCase()} every day. It breaks ties by predicting up.</p>
      ${m?`<p class="quiet">Previous run: ${m.mistakes} errors with ${m.split===`future`?`latest days`:`interleaved days`} and ${m.feature===`revised`?`revised news`:`11 am snapshots`}.</p>`:``}
      ${we(l)}
      <h2>Research debrief</h2>
      <p>${c===`revised`?`The revised feature uses information added after the outcome. Excellent test performance under either split is therefore leakage.`:`The 11 am snapshot limits features to information available before the prediction. The later days test whether the relationship held up when it changed.`}</p>
      <p>Under point-in-time features and the latest-day holdout, the model makes ${r.mistakes} of 4 errors and the baseline makes ${r.baselineMistakes} of 4. Four holdout days support a diagnosis, with too little evidence for a reliable performance estimate.</p>
      <p class="quiet">${t===1?`Run one more validation with just one setting changed. Which part of the result moved?`:`For a real experiment, use rolling time splits, preserve feature availability at each cutoff, and leave an untouched final holdout.`}</p>`,a.querySelector(`h2`).focus(),n={split:s,feature:c,mistakes:u}})}var Q={trading:{name:`Quant trading`,detail:`Probability, expected value, and decisions under uncertainty.`},research:{name:`Quant research`,detail:`Statistics, experiments, and interpreting data.`},developer:{name:`Quant development`,detail:`Algorithms, numerical reasoning, and implementation trade-offs.`}},Ee=new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`}),De=12,$=(e,t,n=!1,i=!1,a)=>r(e)??{id:p(),slot:e,problems:t,marks:[],mock:n,review:i,deadline:a};function Oe(e,t){let n=e.trim().replace(`,`,`.`);return/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(n)&&Number(n)===t}function ke(e){let t=new Map;for(let n of o.filter(t=>t.track===e)){let e=t.get(n.family)??[];e.push(n),t.set(n.family,e)}let n=[...t.values()].map(e=>e[Math.floor(Math.random()*e.length)]);for(let e=n.length-1;e>0;--e){let t=Math.floor(Math.random()*(e+1)),r=n[t];n[t]=n[e],n[e]=r}return n.slice(0,3)}function Ae(p,m,h){let g=f(),_=!0,v,y,b=Promise.resolve(),x=!1;function S(e,t,n=!0){p.innerHTML=`<section class="interview"><a class="interview-back" href="#interview">Interview prep</a>
      ${e?`<h1 tabindex="-1">${e}</h1>`:``}${t}</section>`,n&&(p.querySelector(`h1`)?.focus({preventScroll:!0}),window.scrollTo(0,0))}let C=(e,t)=>p.querySelector(`#${e}`).addEventListener(`click`,t);async function w(){S(`Review queue`,`<div id="review-items" aria-busy="true"><p class="interview-row quiet">Loading review…</p></div>`,h);let e=p.querySelector(`#review-items`);try{let t=(await c()).sort((e,t)=>e.due-t.due);if(!_)return;e.replaceChildren(),t.length||(e.textContent=`Problems you miss or solve with help will come back here as fresh variants.`);for(let n of t)T(e,n)}catch{_&&(e.textContent=`The review queue is unavailable in this browser.`)}finally{e.removeAttribute(`aria-busy`)}}function T(e,t){let n=o.find(e=>e.family===t.family&&e.id!==t.lastProblem);if(!n)return;let r=o.find(e=>e.id===t.lastProblem),i=document.createElement(`div`);i.className=`interview-row`;let a=document.createElement(`p`);a.textContent=r?.title??Q[n.track].name;let s=t.due<=Date.now(),c=document.createElement(s?`button`:`span`);c instanceof HTMLButtonElement?(c.type=`button`,c.className=`secondary`,c.textContent=`Review variant`,c.setAttribute(`aria-label`,`Review variant of ${a.textContent}`),c.addEventListener(`click`,()=>O($(`review-`+n.id,[n],!1,!0)))):(c.className=`quiet`,c.textContent=`Due ${Ee.format(t.due)}`),i.append(a,c),e.append(i)}function E(){S(`Interview prep`,`<div class="interview-grid">
      <div>
        <h2>Choose a track</h2>
        ${Object.entries(Q).map(([e,t])=>`<a class="track-link" href="#interview/${e}">
          <strong>${t.name}</strong><span>${t.detail}</span></a>`).join(``)}
      </div>
      <div class="interview-aside">
        <h2>Practice and review</h2>
        <a class="track-link" href="#interview/review"><strong>Review queue</strong><span id="review-count">Revisit problems with fresh variants.</span></a>
        <a class="track-link" href="#interview/market"><strong>Market-making lab</strong><span>Quote a market and manage an open position.</span></a>
        <a class="track-link" href="#interview/coding"><strong>Coding lab</strong><span>Write and test solutions to quant problems.</span></a>
        <a class="track-link" href="#interview/orderbook"><strong>Order-book replay</strong><span>Practice execution and inventory management.</span></a>
        <a class="track-link" href="#interview/hidden"><strong>Hidden-information market</strong><span>Trade on clues against simulated counterparties.</span></a>
        <a class="track-link" href="#interview/calibration"><strong>Calibration</strong><span>Practice estimation and predicting outcomes.</span></a>
        <a class="track-link" href="#interview/screening"><strong>Screening sets</strong><span>Mix quick numerical problems under a shared clock.</span></a>
        <a class="track-link" href="#interview/options"><strong>Options desk</strong><span>Practice payoffs, parity, and hedging.</span></a>
        <a class="track-link" href="#interview/data-lab"><strong>Research data lab</strong><span>Run a small validation experiment and inspect its errors.</span></a>
        <a class="track-link" href="#interview/history"><strong>Practice history</strong><span>Revisit debriefs, bookmarks, and weak topics.</span></a>
      </div>
    </div>`,h),p.querySelector(`.interview-back`).remove();let e=p.querySelector(`#review-count`);c().then(t=>{let n=t.filter(e=>e.due<=Date.now()).length;_&&n&&(e.textContent=`${n} ${n===1?`variant`:`variants`} due today.`)}).catch(()=>{})}function D(e){let t=o.filter(t=>t.track===e);S(Q[e].name,`<p class="quiet interview-lede">${Q[e].detail}</p>
      <div class="interview-grid">
        <div><h2>Guided problems</h2>
          ${t.map(e=>`<a class="track-link" href="#interview/problem/${e.id}"><strong>${e.title}</strong></a>`).join(``)}
        </div>
        <div class="interview-aside">
          <h2>Mock interview</h2>
          <p class="quiet">Three problems with follow-up questions. Work through your reasoning aloud or in the notes field.</p>
          <form id="mock-options">
            <label><input id="mock-timed" type="checkbox" checked> ${De}-minute time limit</label>
            <button class="primary" type="submit">${r(`mock-`+e)?`Resume mock interview`:`Start mock interview`}</button>
          </form>
          <a class="track-link" href="#interview/deep/${e}"><strong>Branching interview</strong><span>Commit to an approach, then respond to new evidence.</span></a>
          ${e===`research`?`<a class="track-link" href="#interview/data-lab"><strong>Research data lab</strong><span>Compare validation designs.</span></a>`:``}
        </div>
      </div>`),p.querySelector(`#mock-options`).addEventListener(`submit`,t=>{t.preventDefault();let n=p.querySelector(`#mock-timed`).checked;O($(`mock-`+e,ke(e),!0,!1,n?Date.now()+De*6e4:void 0))})}function O(t){let n=t.problems[t.marks.length];if(!n){k(t);return}let{mock:r,deadline:i}=t;if(i&&Date.now()>=i){k(t);return}S(n.title,`
      ${r?`<p class="quiet session-progress">Problem ${t.marks.length+1} of ${t.problems.length}${i?` <span id="mock-clock" role="timer" aria-label="Time remaining"></span>`:``}</p>`:``}
      <button class="text-button" id="case-bookmark" type="button" aria-pressed="false">Bookmark problem</button>
      <p class="case-prompt"></p>
      <form id="case-answer">
        ${n.answer===void 0?``:`<label for="numeric">Answer</label><input id="numeric" type="text" inputmode="decimal" autocomplete="off" maxlength="96" required>`}
        <label for="reasoning">Reasoning ${n.answer===void 0?``:`<span class="quiet">(optional)</span>`}</label>
        <textarea id="reasoning" rows="3" maxlength="12000" ${n.answer===void 0?`required`:``}></textarea>
        <div class="actions"><button class="primary" type="submit">${n.answer===void 0?`Compare solution`:`Check answer`}</button>
          <button class="text-button" id="case-hint" type="button">Get a hint</button>
          <button class="text-button" id="case-reveal" type="button">Show solution</button></div>
      </form>
      <ol class="hint-list" aria-label="Hints"></ol>
      <div id="case-feedback"></div>`),p.querySelector(`.case-prompt`).textContent=n.prompt;let o=p.querySelector(`#case-answer`),c=p.querySelector(`#numeric`),u=p.querySelector(`#reasoning`),d=p.querySelector(`#case-feedback`),f=t.draft??{answer:``,notes:``,hints:0,startedAt:Date.now()};t.draft=f,c&&(c.value=f.answer),u.value=f.notes;function m(e=!0){f.answer=c?.value??``,f.notes=u.value;let n=()=>{a(t)||(x=!0)};e?g.commit(n):g.schedule(n)}m(),o.addEventListener(`input`,()=>m(!1));let h=p.querySelector(`#case-bookmark`);function _(){let t=e().includes(n.id);h.setAttribute(`aria-pressed`,String(t)),h.textContent=t?`Bookmarked`:`Bookmark problem`}_(),h.addEventListener(`click`,()=>{s(n.id)?_():h.textContent=`Could not save bookmark`});let y=0,w=!1,T=()=>!!(i&&Date.now()>=i);if(i){let e=p.querySelector(`#mock-clock`),n=()=>{let n=Math.ceil((i-Date.now())/1e3);n<=0?k(t):e.textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`};v=window.setInterval(n,250),n()}function E(e){let t=document.createElement(`li`);t.textContent=n.hints[y++],p.querySelector(`.hint-list`).append(t),y===n.hints.length&&(p.querySelector(`#case-hint`).disabled=!0),t.tabIndex=-1,e&&t.focus()}for(let e=0;e<f.hints;e+=1)E(!1);C(`case-hint`,()=>{T()?k(t):(E(!0),f.hints=y,m())});function D(e){if(T()){k(t);return}if(w)return;w=!0,f.revealed=e,m();let r=c&&Oe(c.value,n.answer),i=e||n.answer===void 0&&!!u.value.trim();o.hidden=!0,d.innerHTML=`
        <h2 tabindex="-1">${e&&c?r?`Correct`:`Check your reasoning`:`Worked solution`}</h2>
        <p class="case-solution"></p>
        <details class="case-notes" hidden><summary>Your reasoning</summary><p></p></details>
        <div class="case-rubric"><h3>What a strong answer covers</h3><ul></ul></div>
        <section class="follow-up"><h3>Follow-up</h3><p></p>
          <details><summary>Compare your follow-up</summary><p></p></details></section>
        <div class="actions">
          ${i&&!c&&y===0?`<button id="mark-independent" class="secondary" type="button">I covered the key points</button>`:``}
          <button id="mark-next" class="primary" type="button">${i&&!c&&y===0?`I need more practice`:t.mock?`Continue`:`Finish problem`}</button>
        </div>`,d.querySelector(`.case-solution`).textContent=n.solution;let s=d.querySelector(`.case-notes`);s.hidden=!u.value.trim(),s.querySelector(`p`).textContent=u.value;for(let e of n.criteria){let t=document.createElement(`li`);t.textContent=e,d.querySelector(`.case-rubric ul`).append(t)}d.querySelector(`.follow-up > p`).textContent=n.followUp,d.querySelector(`.follow-up details p`).textContent=n.followUpAnswer,d.querySelector(`h2`).focus();let h=e=>{T()?k(t):(clearInterval(v),t.marks.push({problem:n,hints:y,independent:e,seconds:Math.max(0,Math.round((Date.now()-f.startedAt)/1e3))}),t.draft=void 0,g.commit(()=>{a(t)||(x=!0)}),b=Promise.all([b,l(n,e,t.review).catch(()=>{x=!0})]).then(()=>{}),O(t))};C(`mark-next`,()=>h(!!(e&&r&&y===0))),p.querySelector(`#mark-independent`)?.addEventListener(`click`,()=>h(!0))}o.addEventListener(`submit`,e=>{e.preventDefault(),(c??u).value.trim()&&D(!0)}),C(`case-reveal`,()=>D(!1)),f.revealed!==void 0&&D(f.revealed)}function k(e){clearInterval(v),g.cancel();let n=e.marks,r=n.length===e.problems.length,i=n.filter(e=>e.independent).length,a=n.length-i;t(e)||(x=!0),S(e.mock?`Interview debrief`:`Practice complete`,`
      <p class="interview-lede">${n.length} of ${e.problems.length} completed · ${i} independent</p>
      ${r?``:`<p class="quiet">Time is up. The debrief includes the problems you finished.</p>`}
      <ul class="debrief-list">${n.map(e=>`<li><strong>${e.problem.title}</strong><span>${e.independent?`Independent`:e.hints?`Used ${e.hints} ${e.hints===1?`hint`:`hints`}`:`Needs practice`}</span></li>`).join(``)}</ul>
      <p id="review-note" class="quiet" role="status"></p>
      <div class="actions"><a class="primary" href="#interview/${e.problems[0].track}">Back to track</a>
        <a class="text-button" href="#interview/review">Review queue</a></div>`);let o=p.querySelector(`#review-note`);b.then(()=>{o.textContent=x?`Some review progress could not be saved on this device.`:a?`${a} ${a===1?`variant returns`:`variants return`} to your review queue tomorrow.`:i&&e.review?`Next review scheduled.`:``})}function A(){let t=i().slice(0,30),r=u().filter(e=>e.status!==`in-progress`),a=e().map(n).filter(e=>e!==void 0),o=new Map;for(let{marks:e}of t)for(let t of e){let e=o.get(t.problem.family)??{problem:t.problem,total:0,independent:0,hints:0,seconds:0};e.total+=1,e.independent+=Number(t.independent),e.hints+=t.hints,e.seconds+=t.seconds,o.set(t.problem.family,e)}let s=new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`});S(`Practice history`,`
      <h2>Bookmarked problems</h2>
      ${a.length?a.map(e=>`<a class="track-link" href="#interview/problem/${e.id}"><strong>${e.title}</strong></a>`).join(``):`<p class="quiet">Bookmark a guided problem to keep it here.</p>`}
      <h2>Topics from recent sessions</h2>
      ${o.size?`<div class="topic-progress">${[...o.values()].map(e=>`
        <a class="track-link" href="#interview/problem/${e.problem.id}"><strong>${e.problem.family.replaceAll(`-`,` `)}</strong>
          <span>${e.independent}/${e.total} independent · ${e.hints} hints · ${Math.round(e.seconds/e.total)}s average elapsed</span></a>
      `).join(``)}</div>`:`<p class="quiet">Finish a practice problem to see its topic here.</p>`}
      <h2>Recent debriefs</h2>
      ${r.map(e=>`<a class="track-link" href="#interview/deep/${e.track}"><strong>${e.title}</strong><span>Branching interview · ${e.status===`expired`?`Time expired`:`Completed`}</span></a>`).join(``)}
      ${t.length?t.map(e=>`<details class="history-day"><summary>${e.mock?`Mock interview`:`Guided practice`} · ${s.format(e.at)}</summary>
        <p>${e.marks.length} of ${e.total} completed${e.timedOut?` · Time expired`:``}</p>
        <ul>${e.marks.map(e=>`<li><a href="#interview/problem/${e.problem.id}">${e.problem.title}</a> ·
          ${e.independent?`Independent`:e.hints?`${e.hints} hints`:`Needs practice`} · ${e.seconds}s</li>`).join(``)}</ul></details>`).join(``):r.length?``:`<p class="quiet">Completed practice and mock interviews appear here.</p>`}
      <div class="actions"><a href="#interview/orderbook" class="text-button">Order-book replays</a>
        <a href="#interview/calibration" class="text-button">Calibration history</a>
        <a href="#interview/screening" class="text-button">Screening history</a></div>
      <div class="actions"><a href="#data" class="text-button">Backup and transfer</a></div>`,h)}let[,j,M]=m.split(`/`);if(j===`history`)A();else if(j===`data-lab`)S(void 0,`<div id="interview-lab"></div>`,h),Te(p.querySelector(`#interview-lab`));else if(j===`resume`){let e=M&&r(M);e?O(e):E()}else if(j===`deep`&&M&&Object.hasOwn(Q,M))S(void 0,`<div id="interview-lab"></div>`,h),y=d(p.querySelector(`#interview-lab`),M);else if(j===`calibration`||j===`screening`||j===`options`)S(void 0,`<div id="interview-lab"></div>`,h),y=ye(p.querySelector(`#interview-lab`),j);else if(j===`orderbook`||j===`hidden`)S(void 0,`<div id="interview-lab"></div>`,h),ee(p.querySelector(`#interview-lab`),j);else if(j===`market`||j===`coding`)S(void 0,`<div id="interview-lab"></div>`,h),y=(j===`market`?z:se)(p.querySelector(`#interview-lab`));else if(j===`review`)w();else if(j&&Object.hasOwn(Q,j))D(j);else{let e=j===`problem`?o.find(e=>e.id===M):void 0;e?O($(`problem-`+e.id,[e])):E()}return()=>{_=!1,clearInterval(v),g.close(),y?.()}}export{Ae as mountInterview};