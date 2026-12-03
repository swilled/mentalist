import{bookmarks as e,finishSession as t,knownProblem as n,loadSession as r,practiceHistory as i,saveSession as a,t as o,toggleBookmark as s}from"./practice-history-qWPFxQOw.js";import{listReview as c,recordReview as l}from"./interview-review-D5LyeGJu.js";import{listDeepDives as u,mountDeepDive as d,t as f}from"./deep-dive-DIFCjzqE.js";import{h as p,o as m,p as h,t as g}from"./index-C9RTevfw.js";var _=8,v=8,y=1,b=4,x=e=>(e/100).toFixed(2),S=e=>e>0?`+${x(e)}`:x(e);function C(e,t){try{let n=JSON.parse(localStorage.getItem(`mentalist.labs.${e}.v1`)??`null`);return n&&t(n)?n:void 0}catch{return}}function w(e,t){try{localStorage.setItem(`mentalist.labs.${e}.v1`,JSON.stringify(t))}catch{}}function T(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/2**32)}function E(){return crypto.getRandomValues(new Uint32Array(1))[0]||1}function D(e){let t=T(e),n=1e4;return Array.from({length:9},()=>{let e=Math.floor(t()*5)-2;return n+=e*5,{mid:n,bid:n-5,ask:n+5,depth:Math.floor(t()*4)+1,incoming:t()<(e>0?.65:.4)?`buy`:`sell`,quantity:Math.floor(t()*6)+1}})}var O=e=>({seed:e,id:E(),turn:0,cash:0,position:0,fills:[],peak:0}),k=e=>e===`buy`?1:-1,A=e=>e===`maker`?y:b,j=e=>e===`buy`||e===`sell`,M=e=>Number.isSafeInteger(e)&&e>0&&e<=4294967295,N=e=>M(e.seed)&&M(e.id)&&[e.turn,e.position,e.cash,e.peak].every(Number.isSafeInteger)&&e.turn>=0&&e.turn<=_&&Math.abs(e.position)<=v&&e.peak<=v&&Array.isArray(e.fills)&&e.fills.length<=40&&e.fills.every(e=>e&&j(e.side)&&(e.kind===`maker`||e.kind===`taker`)&&[e.turn,e.quantity,e.price,e.nextMid].every(Number.isSafeInteger)&&e.turn>=0&&e.turn<_&&e.quantity>0&&e.quantity<=v)&&(!e.order||j(e.order.side)&&[e.order.price,e.order.quantity,e.order.ahead].every(Number.isSafeInteger)&&e.order.quantity>0&&e.order.quantity<=v&&e.order.ahead>=0);function ee(e,t=`orderbook`){if(t===`hidden`){re(e);return}let n=C(`order-book`,N)??O(E()),r=``;w(`order-book`,n);function i(e){return v-k(e)*n.position}function a(e,t,r,i,a){if(r<1)return;let o=r*k(e);n.position+=o,n.peak=Math.max(n.peak,Math.abs(n.position)),n.cash-=o*i+A(t)*r,n.fills.push({turn:n.turn,side:e,kind:t,quantity:r,price:i,nextMid:a})}function o(t=!0){let c=D(n.seed),l=c[n.turn];if(n.turn===_){let t={seed:n.seed,id:n.id,pnl:n.cash+n.position*l.mid,peak:n.peak,fees:n.fills.reduce((e,t)=>e+A(t.kind)*t.quantity,0),markout:n.fills.reduce((e,t)=>e+k(t.side)*(t.nextMid-t.price)*t.quantity,0),spread:n.fills.reduce((e,t)=>e+k(t.side)*(c[t.turn].mid-t.price)*t.quantity,0)},i=C(`replay-history`,e=>Array.isArray(e)&&e.every(e=>e&&M(e.seed)&&M(e.id)&&[e.pnl,e.fees,e.peak,e.markout,e.spread].every(Number.isSafeInteger)))??[],a=i.find(e=>e.seed===n.seed&&e.id!==n.id);i[0]?.id!==n.id&&w(`replay-history`,[t,...i.filter(e=>e.id!==n.id)].slice(0,30)),e.innerHTML=`<section class="study-session interview-lab order-replay"><h1 tabindex="-1">Replay debrief</h1>
        <p class="study-note">Market ${n.seed} settled at ${x(l.mid)}.</p>
        <table class="tape-table"><thead><tr><th scope="col">Measure</th><th scope="col">This run</th>${a?`<th scope="col">Prior run</th>`:``}</tr></thead>
          <tbody>${[[`Closing P&amp;L`,S(t.pnl),a&&S(a.pnl)],[`Execution edge`,S(t.spread),a&&S(a.spread)],[`One-tick markout`,S(t.markout),a&&S(a.markout)],[`Fees paid`,x(t.fees),a&&x(a.fees)],[`Peak position`,t.peak,a?.peak]].map(([e,t,n])=>`<tr><th scope="row">${e}</th><td>${t}</td>${a?`<td>${n}</td>`:``}</tr>`).join(``)}</tbody>
        </table>
        <p class="study-note">Execution edge compares fills with the midpoint when you traded. Markout uses the next midpoint to show how prices moved afterward.</p>
        <details class="study-details"><summary>Trade log · ${n.fills.length} fills</summary>
          ${n.fills.length?`<ol class="lab-log">${n.fills.map(e=>`<li>Tick ${e.turn+1} · ${e.side===`buy`?`Bought`:`Sold`} ${e.quantity} at ${x(e.price)} · ${e.kind}</li>`).join(``)}</ol>`:`<p>No orders filled on this run.</p>`}
        </details>
        <div class="actions"><button class="primary" id="same-tape">Replay this market</button><button class="secondary" id="new-tape">New market</button></div></section>`;let s=e=>{n=O(e),r=``,w(`order-book`,n),o()};e.querySelector(`#same-tape`).addEventListener(`click`,()=>s(n.seed)),e.querySelector(`#new-tape`).addEventListener(`click`,()=>s(E()))}else{let t=n.order;e.innerHTML=`<section class="study-session interview-lab order-replay"><div class="study-signal"><span>Tick ${n.turn+1} of ${_}</span>
        <progress class="study-track" value="${n.turn+1}" max="${_}" aria-hidden="true"></progress></div>
        <h1 tabindex="-1">Order-book replay</h1>
        <dl class="study-metrics lab-metrics"><div><dt>Position</dt><dd>${n.position} / ±${v}</dd></div><div><dt>Marked P&amp;L</dt><dd>${S(n.cash+n.position*l.mid)}</dd></div></dl>
        <div class="tape-workspace"><section aria-label="Order book">
        <h2>Order book</h2>
        <table class="tape-table"><thead><tr><th scope="col">Bid size</th><th scope="col">Bid</th><th scope="col">Ask</th><th scope="col">Ask size</th></tr></thead>
        <tbody><tr><td>${l.depth}</td><td>${x(l.bid)}</td><td>${x(l.ask)}</td><td>${l.depth}</td></tr>
          <tr><td>2</td><td>${x(l.bid-5)}</td><td>${x(l.ask+5)}</td><td>2</td></tr></tbody></table>
        </section><section aria-label="Order ticket"><h2>Order ticket</h2>
        <p id="working-order" class="study-note">${t?`${t.side===`buy`?`Bid`:`Ask`} working · ${t.quantity} at ${x(t.price)} · ${t.ahead} ahead`:`No working order.`}</p>
        <form id="order-ticket" class="lab-quote tape-ticket">
          <label>Side <select name="side"><option value="buy">Buy</option><option value="sell">Sell</option></select></label>
          <label>Quantity <input name="quantity" type="number" inputmode="numeric" required value="4" min="1" max="${v}"></label>
          <div class="order-actions"><button class="secondary" type="submit" value="post" ${t?`disabled`:``}>Post</button>
            <button class="secondary" type="submit" value="cross" ${t?`disabled`:``}>Cross</button>
            ${t?`<button type="button" class="secondary" id="cancel-resting">Cancel order</button>`:``}</div>
        </form>
        </section></div>
        <p id="order-status" class="lab-feedback" role="status">${r}</p>
        <div class="actions"><button class="primary" id="advance-tape">${n.turn===7?`Settle market`:`Next tick`}</button></div>
        <details class="study-details"><summary>Order rules and fees</summary>
          <p class="study-note">Post at the best price to join the queue, or cross for immediate execution. Advance the tape to see incoming orders. You can hold one resting order at a time.</p>
          <p class="study-note">Fees per unit are ${x(y)} for maker orders and ${x(b)} for taker orders.</p>
        </details>
        </section>`;let u=e.querySelector(`#order-status`),d=e.querySelector(`#order-ticket`),f=c[n.turn+1];d.addEventListener(`submit`,t=>{if(t.preventDefault(),n.order)return;let c=new FormData(d),p=c.get(`side`),m=Number(c.get(`quantity`));if(!(!j(p)||!Number.isSafeInteger(m)||m<1||m>v)){if(m>i(p))u.textContent=`That size would breach the position limit. Reduce the order quantity.`;else if(t.submitter?.value===`cross`){let e=p===`buy`?l.ask:l.bid,t=Math.min(m,l.depth),i=Math.min(m-t,2);a(p,`taker`,t,e,f.mid),a(p,`taker`,i,e+k(p)*5,f.mid),r=`${t+i} of ${m} filled immediately. ${t+i<m?`Unfilled units were canceled.`:``}`,w(`order-book`,n),s(l,f,!0)}else n.order={side:p,price:p===`buy`?l.bid:l.ask,quantity:m,ahead:l.depth},r=`Posted ${m} behind ${l.depth} units already in the queue.`,w(`order-book`,n),o(!1),e.querySelector(`#advance-tape`).focus()}}),e.querySelector(`#cancel-resting`)?.addEventListener(`click`,()=>{n.order=void 0,r=`Working order canceled.`,w(`order-book`,n),o(!1),e.querySelector(`[value="post"]`).focus()}),e.querySelector(`#advance-tape`).addEventListener(`click`,()=>s(l,f,!1))}t&&e.querySelector(`h1`).focus({preventScroll:!0})}function s(e,t,s){let c=n.order;if(!s){let o=c?.side===`buy`?e.bid:e.ask,s=0;if(c&&c.side!==e.incoming&&k(c.side)*(c.price-o)>=0&&(s=Math.min(c.quantity,Math.max(0,e.quantity-c.ahead),i(c.side)),c.ahead=Math.max(0,c.ahead-e.quantity),c.quantity-=s,a(c.side,`maker`,s,c.price,t.mid),c.quantity===0&&(n.order=void 0)),r=`Incoming ${e.incoming} for ${e.quantity}. ${s?`Your order filled ${s}${n.order?` and is still working`:``}.`:`No fill on your order.`}`,n.order&&(n.order.side===`buy`?n.order.price>=t.ask:n.order.price<=t.bid))n.order=void 0,r+=` Your remaining order was canceled as the market moved through it.`;else if(n.order){let e=n.order.side===`buy`?t.bid:t.ask;n.order.price===o?n.order.price!==e&&(n.order.ahead=0):n.order.ahead=n.order.price===e?t.depth:0}}n.turn+=1,w(`order-book`,n),o()}o()}var P=5,F=20,I=100,te=e=>j(e)||e===`pass`;function ne(e){let t=T(e),n=t()>=.5,r=1;return{rows:Array.from({length:P},()=>{let e=t()<(n?.7:.3)?`positive`:`negative`;r*=e===`positive`?7/3:3/7;let i=F+80*r/(1+r),a=Math.round(i)+Math.floor(t()*27)-13,o=Math.floor(t()*3)+2;return{news:e,fair:i,bid:a-o,ask:a+o}}),settlement:n?I:F}}function re(e){let t=()=>({seed:E(),actions:[]}),n=C(`hidden-market`,e=>M(e.seed)&&Array.isArray(e.actions)&&e.actions.length<=P&&e.actions.every(te))??t();w(`hidden-market`,n);function r(){let{rows:i,settlement:a}=ne(n.seed),o=n.actions.length;if(o===P){let o=n.actions.map((e,t)=>{let{news:n,fair:r,bid:o,ask:s}=i[t],c=r-s,l=o-r,u=c>0?`buy`:l>0?`sell`:`pass`,d=e===`buy`?c:e===`sell`?l:0;return{action:e,news:n,fair:r,bid:o,ask:s,best:u,value:d,pnl:e===`buy`?a-s:e===`sell`?o-a:0,regret:Math.max(0,c,l)-d}}),s=e=>o.reduce((t,n)=>t+n[e],0).toFixed(2);e.innerHTML=`<section class="study-session interview-lab"><h1 tabindex="-1">Signal desk debrief</h1>
        <dl class="study-metrics">
          <div class="study-lead-metric"><dt>Expected edge</dt><dd>${s(`value`)}</dd></div>
          <div><dt>Realized P&amp;L</dt><dd>${s(`pnl`)}</dd></div>
          <div><dt>Note payout</dt><dd>${a}</dd></div>
        </dl>
        <p>You gave up ${s(`regret`)} points of expected edge compared with the best decisions using only the information available at each turn.</p>
        <details class="study-details"><summary>Review each decision</summary>
          <ol class="lab-log">${o.map(e=>`<li><strong>${e.news} report</strong><p>Fair value ${e.fair.toFixed(2)} · Bid ${e.bid} · Ask ${e.ask}</p><p>You chose ${e.action}. Best decision ${e.best}.</p></li>`).join(``)}</ol></details>
        <div class="actions"><button class="primary" id="new-signal">New signals</button></div></section>`,e.querySelector(`#new-signal`).addEventListener(`click`,()=>{n=t(),w(`hidden-market`,n),r()})}else{let t=i[o];e.innerHTML=`<section class="study-session interview-lab"><div class="study-signal"><span>Report ${o+1} of ${P}</span>
        <progress class="study-track" value="${o+1}" max="${P}" aria-hidden="true"></progress></div>
        <h1 tabindex="-1">Signal desk</h1>
        <p class="study-prompt">A ${t.news} report came in. Do you buy, sell, or pass?</p>
        <p class="study-note">Reports so far · ${i.slice(0,o+1).map(e=>e.news).join(` · `)}</p>
        <dl class="study-metrics lab-metrics"><div><dt>Bid</dt><dd>${t.bid}</dd></div><div><dt>Ask</dt><dd>${t.ask}</dd></div>
          <div><dt>Position</dt><dd>${n.actions.reduce((e,t)=>e+(t===`pass`?0:k(t)),0)}</dd></div></dl>
        <div class="actions signal-actions"><button class="secondary" data-choice="buy">Buy at ${t.ask}</button>
          <button class="secondary" data-choice="sell">Sell at ${t.bid}</button><button class="secondary" data-choice="pass">Pass</button></div>
        <p class="study-note">The note pays ${F} or ${I}, with equal starting chances. Independent reports are positive 70% of the time for a high payout and 30% of the time for a low payout.</p>
        <details class="study-details"><summary>How to update your estimate</summary><p>Start with high-to-low odds of 1:1. Multiply by 7/3 after a positive report and 3/7 after a negative report. Convert updated odds into a probability, then weight the two payoffs. All positions settle after the last report.</p></details>
      </section>`,e.querySelectorAll(`[data-choice]`).forEach(e=>e.addEventListener(`click`,()=>{n.actions.push(e.dataset.choice),w(`hidden-market`,n),r()}))}e.querySelector(`h1`).focus({preventScroll:!0})}r()}var L=[{title:`Envelope note`,settlement:80,markets:[{label:`Before the clue`,clue:`The note pays either 40 or 80 points. There are four equally likely envelopes, two for each payoff.`,fair:60,buyLimit:63,sellLimit:57},{label:`One envelope ruled out`,clue:`One of the 40-point envelopes has been ruled out. The three remaining envelopes are still equally likely.`,fair:200/3,buyLimit:66,sellLimit:63},{label:`Final clue`,clue:`One of the 80-point envelopes has also been ruled out. The two remaining envelopes are equally likely.`,fair:60,buyLimit:64,sellLimit:61}]},{title:`Conflicting reports`,settlement:20,markets:[{label:`Before the reports`,clue:`The note pays 20 or 100 points with equal probability. A customer is looking to buy; there is no seller at this stage.`,fair:60,buyLimit:65},{label:`First report favors 20`,clue:`A report like this arrives three times as often when the payoff is 20 as when it is 100. Only a seller approaches now. Consider how buying would change your position.`,fair:40,sellLimit:37},{label:`Second report favors 100`,clue:`The second report is independent of the first given the payoff. It arrives three times as often when the payoff is 100 as when it is 20. Both sides are active again.`,fair:60,buyLimit:65,sellLimit:55}]}],R=e=>e.toLocaleString(void 0,{maximumFractionDigits:2}),z=e=>Number.isSafeInteger(e)&&e>=1&&e<=100;function B(e,t){let n=t===void 0?C(`quote-run`,e=>Number.isSafeInteger(e.scenario)&&!!L[e.scenario]&&Number.isSafeInteger(e.step)&&e.step>=0&&e.step<=L[e.scenario].markets.length&&Array.isArray(e.quotes)&&e.quotes.length>=e.step&&e.quotes.length<=Math.min(e.step+1,L[e.scenario].markets.length)&&e.quotes.every(e=>e&&z(e.bid)&&z(e.ask)&&e.bid<e.ask)):void 0,r=t??n?.scenario??0,{title:i,settlement:a,markets:o}=L[r],s=n?.step??0,c=0,l=0,u=!!n?.quotes[s],d=[];function f(e,t,n){let r=[];e.sellLimit!==void 0&&t>=e.sellLimit&&(c+=1,l-=t,r.push(`Bought one note at ${t}.`)),e.buyLimit!==void 0&&n<=e.buyLimit&&(--c,l+=n,r.push(`Sold one note at ${n}.`));let i=r.join(` `)||`No fills.`;return d.push({market:e,bid:t,ask:n,fills:i,inventory:c}),i}for(let[e,t]of(n?.quotes??[]).entries())f(o[e],t.bid,t.ask);function p(){w(`quote-run`,{scenario:r,step:s,quotes:d.map(({bid:e,ask:t})=>({bid:e,ask:t}))})}p();function m(){let t=o[s];if(!t){let t=o.at(-1).fair;e.innerHTML=`<section class="study-session interview-lab">
        <p class="study-label">${i}</p>
        <h1 tabindex="-1">Market debrief</h1>
        <dl class="study-metrics lab-metrics">
          <div class="study-lead-metric"><dt>Final P&amp;L</dt><dd>${R(l+c*a)}</dd></div>
          <div><dt>Settlement</dt><dd>${a}</dd></div>
          <div><dt>Final inventory</dt><dd>${c}</dd></div>
        </dl>
        <p class="study-lede">Your position and cash were worth ${R(l+c*t)} points at the last fair value. Settlement moved that result by ${R(c*(a-t))} points.</p>
        <details class="study-details"><summary>Review your quotes</summary>
        <p class="study-note">Compare each midpoint with fair value at the time. Did your spread help you manage inventory?</p>
        <ol class="lab-log">${d.map(({market:e,bid:t,ask:n,fills:r,inventory:i})=>`<li>
          <strong>${e.label}</strong>
          <p>Bid ${t} · Ask ${n} · Midpoint ${R((t+n)/2)} · Fair value ${R(e.fair)}</p>
          <p>${r} Inventory after fills ${i}.</p>
        </li>`).join(``)}</ol></details>
        <div class="actions">
          <button class="primary" type="button" data-replay>Try different quotes</button>
          <button class="text-button" type="button" data-other>Try ${L[1-r].title}</button>
        </div>
      </section>`,e.querySelector(`h1`).focus(),e.querySelector(`[data-replay]`).addEventListener(`click`,()=>B(e,r)),e.querySelector(`[data-other]`).addEventListener(`click`,()=>B(e,1-r));return}e.innerHTML=`<section class="study-session interview-lab">
      <div class="study-signal"><span>${i}</span><span>Quote ${s+1} of ${o.length}</span>
        <progress class="study-track" value="${s+1}" max="${o.length}" aria-hidden="true"></progress></div>
      <h1 tabindex="-1">Make a market</h1>
      <p class="study-prompt">${t.clue}</p>
      <dl class="study-metrics lab-metrics"><div><dt>Inventory</dt><dd>${c}</dd></div><div><dt>Cash</dt><dd>${R(l)}</dd></div></dl>
      <h2>Set your quote</h2>
      <form class="lab-quote">
        ${[`bid`,`ask`].map(e=>`<div class="quote-label"><label for="quote-${e}">${e===`bid`?`Bid`:`Ask`}</label><div class="quote-stepper">
          <button class="secondary" type="button" data-side="${e}" data-move="-1" aria-label="Lower ${e}">−</button>
          <input id="quote-${e}" name="${e}" type="number" inputmode="numeric" min="1" max="100" step="1" value="${d[s]?.[e]??``}" required>
          <button class="secondary" type="button" data-side="${e}" data-move="1" aria-label="Raise ${e}">+</button>
          </div></div>`).join(``)}
        <button class="primary" type="submit">Submit quote</button>
      </form>
      <div role="status" class="lab-feedback"></div>
      <button class="primary lab-next" type="button" hidden>${s===o.length-1?`Settle note`:`Read next clue`}</button>
      ${s===0?`<details class="study-details"><summary>Scenario and rules</summary>
        <p class="study-note">Each customer can trade one unit at your price. You may go short, and any position left settles at the payoff.</p>
        <label class="lab-exercise">Scenario <select ${u?`disabled`:``}>${L.map((e,t)=>`<option value="${t}" ${r===t?`selected`:``}>${e.title}</option>`).join(``)}</select></label>
      </details>`:``}
    </section>`,e.querySelector(`h1`).focus();let n=e.querySelector(`form`),h=e.querySelector(`select`),g=e.querySelector(`.lab-feedback`),_=e.querySelector(`.lab-next`),v=t=>{g.textContent=t,g.dataset.kind=`result`;let r=e.querySelectorAll(`dd`);r[0].textContent=String(c),r[1].textContent=R(l),n.querySelectorAll(`input, button`).forEach(e=>{e.disabled=!0}),n.querySelector(`button[type="submit"]`).hidden=!0,_.hidden=!1};u&&v(d[s].fills);for(let e of n.querySelectorAll(`[data-move]`))e.addEventListener(`click`,()=>{let t=n.elements.namedItem(e.dataset.side),r=e.dataset.side===`bid`?59:61;t.value=String(Math.max(1,Math.min(100,(t.valueAsNumber||r)+Number(e.dataset.move))))});h?.addEventListener(`change`,()=>{B(e,Number(h.value)),e.querySelector(`.study-details`).open=!0,e.querySelector(`select`)?.focus()}),n.addEventListener(`submit`,e=>{if(e.preventDefault(),u)return;let r=new FormData(n),i=Number(r.get(`bid`)),a=Number(r.get(`ask`));z(i)&&z(a)&&(i>=a?(g.textContent=`Enter a bid below your ask.`,g.dataset.kind=`error`):(u=!0,h&&(h.disabled=!0),v(f(t,i,a)),p(),_.focus()))}),_.addEventListener(`click`,()=>{s+=1,u=!1,p(),m()})}m()}var V=[{title:`Rolling midpoint`,task:`Return the rolling mean of bid–ask midpoints. For each complete window of quotes, output one mean. Return an empty array when the window is longer than the series.`,starter:`function solve(quotes, windowSize) {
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
  <\/script>`;function oe(e,t,n){let r=document.createElement(`iframe`);r.setAttribute(`sandbox`,`allow-scripts`),r.hidden=!0,r.srcdoc=ae;let i=()=>{window.clearTimeout(o),window.removeEventListener(`message`,a),r.remove()},a=e=>{e.source===r.contentWindow&&(i(),n(e.data))},o=window.setTimeout(()=>{i(),n({error:`The run timed out. Check for an infinite loop.`})},2e3);return r.addEventListener(`load`,()=>r.contentWindow?.postMessage({source:e,cases:t},`*`),{once:!0}),window.addEventListener(`message`,a),document.body.append(r),i}function se(e){let t,n=f(),r=C(`coding`,e=>Number.isSafeInteger(e.index)&&!!V[e.index]&&Array.isArray(e.drafts)&&e.drafts.length<=V.length&&e.drafts.every(e=>e===null||typeof e==`string`&&e.length<=2e4)),i=r?.drafts??[];function a(r){let o=V[r];e.innerHTML=`<section class="study-session interview-lab coding-lab">
      <h1 tabindex="-1">Coding lab</h1>
      <label class="lab-exercise">Exercise <select>${V.map(({title:e},t)=>`<option value="${t}" ${t===r?`selected`:``}>${e}</option>`).join(``)}</select></label>
      <p class="study-lede coding-task">${o.task}</p>
      <dl class="coding-example"><div><dt>Example input</dt><dd><code>${JSON.stringify(o.cases[0].input)}</code></dd></div>
        <div><dt>Expected output</dt><dd><code>${JSON.stringify(o.cases[0].expected)}</code></dd></div></dl>
      <form class="coding-workspace"><label class="lab-editor">JavaScript
        <textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" rows="8" maxlength="20000"></textarea>
      </label><div class="lab-editor-actions"><div class="code-tools" aria-label="Editor shortcuts">
        <button class="secondary" type="button" data-code="  " aria-label="Insert two spaces">Indent</button>
        <button class="secondary" type="button" data-code="()" aria-label="Insert parentheses">()</button>
        <button class="secondary" type="button" data-code="[]" aria-label="Insert brackets">[]</button>
        <button class="secondary" type="button" data-code="{}" aria-label="Insert braces">{}</button></div>
        <button class="primary" type="submit">Run tests</button></div></form>
      <div class="lab-feedback" role="status"></div>
      <details class="study-details"><summary>Explain your approach</summary><p>${o.reflection}</p></details>
      <details class="study-details"><summary>Use Python locally</summary>
        <p class="quiet">Copy this exercise and its test cases into <code>exercise.py</code>, then run <code>python exercise.py</code>.</p>
        <label class="lab-editor">Python exercise<textarea id="python-exercise" rows="6" readonly></textarea></label>
        <button class="secondary" id="copy-python" type="button">Select Python exercise</button>
      </details>
    </section>`;let s=e.querySelector(`select`),c=e.querySelector(`textarea`),l=e.querySelector(`[type="submit"]`),u=e.querySelector(`.lab-feedback`);c.value=i[r]??o.starter;let d=e.querySelector(`#python-exercise`);d.value=ie(o),e.querySelector(`#copy-python`).addEventListener(`click`,()=>{d.focus(),d.select()});let f=()=>{i[r]=c.value,n.schedule(()=>w(`coding`,{index:r,drafts:i}))};c.addEventListener(`input`,f);for(let t of e.querySelectorAll(`[data-code]`))t.addEventListener(`click`,()=>{let e=t.dataset.code,n=c.selectionStart,r=c.selectionEnd,i=c.value.slice(n,r),a=e!==`  `,o=a?e[0]+i+e[1]:e;if(c.value.length-i.length+o.length>c.maxLength)return;c.setRangeText(o,n,r,`end`);let s=a?n+1:n+2;c.setSelectionRange(s,a?s+i.length:s),c.focus(),f()});s.addEventListener(`change`,()=>{t?.(),i[r]=c.value,n.commit(()=>w(`coding`,{index:Number(s.value),drafts:i})),a(Number(s.value)),e.querySelector(`select`).focus()}),e.querySelector(`form`).addEventListener(`submit`,e=>{e.preventDefault(),l.disabled||(n.flush(),l.disabled=!0,u.textContent=`Running tests…`,t=oe(c.value,o.cases,({error:e,results:t})=>{if(l.disabled=!1,e||!t){u.textContent=e??`No test results were returned.`;return}let n=t.filter(e=>e.pass).length,r=document.createElement(`strong`);r.textContent=`${n} of ${t.length} tests passed.`,u.replaceChildren(r);let i=document.createElement(`ul`);for(let[e,n]of t.entries()){let t=document.createElement(`li`),r=o.cases[e];t.textContent=n.pass?`Passed · ${r.label}`:`Check ${r.label.toLowerCase()} · Expected ${JSON.stringify(r.expected)}, received ${n.actual}`,i.append(t)}if(n===t.length){let e=document.createElement(`details`),t=document.createElement(`summary`);t.textContent=`View test results`,e.append(t,i),u.append(e)}else u.append(i)}))})}return a(r?.index??0),e.querySelector(`h1`).focus(),()=>{n.close(),t?.()}}var ce=[`Arithmetic`,`Sequences`,`Magnitude`],le={calibration:`Calibration`,screening:`Screening sets`,options:`Options desk`},H=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),ue=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,U=(e,t)=>e+Math.floor(Math.random()*(t-e+1)),W=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:0,G=(e,t)=>t?.answer[0]===e.answer,de=(e,t)=>`mentalist.games.${e}.${t}.v1`;function K(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return}}function fe(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function pe(e){let t=e.trim().replace(`,`,`.`);return/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(t)?Number(t):NaN}function q(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.id==`string`&&Number.isFinite(t.shown)&&Number.isFinite(t.penalty)&&(t.deadline===void 0||Number.isFinite(t.deadline))&&(t.completedAt===void 0||Number.isFinite(t.completedAt))&&(t.draft===void 0||Array.isArray(t.draft)&&t.draft.every(e=>typeof e==`string`))&&Array.isArray(t.questions)&&t.questions.length>0&&t.questions.length<=18&&t.questions.every(e=>e&&typeof e.prompt==`string`&&typeof e.explanation==`string`&&Number.isFinite(e.answer)&&(!e.choices||Array.isArray(e.choices)&&e.choices.every(e=>typeof e==`string`)))&&Array.isArray(t.attempts)&&t.attempts.length<=t.questions.length&&t.attempts.every(e=>e&&Number.isFinite(e.seconds)&&Array.isArray(e.answer)&&e.answer.length<=3&&e.answer.every(Number.isFinite))}function J(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function me(e){if(e===`Sequences`){let t=U(1,12),n=U(2,7),r=U(1,4),i=U(0,2),a=[e=>t+n*e+r*e*(e-1)/2,e=>t+n*Math.floor(e/2)+(e%2?r+2*n:0),e=>(1+t%3)*(r===1?3:2)**e][i],o=[`The differences start at ${n} and rise by ${r} each time.`,`Read the odd and even positions separately. Each subsequence rises by ${n}.`,`Multiply each term by ${r===1?3:2}.`];return{category:e,prompt:`${[0,1,2,3,4].map(a).join(`, `)}, ?`,answer:a(5),explanation:o[i]}}if(e===`Magnitude`){let t=U(13,42),n=U(13,42),r=t+U(1,6),i=Math.max(1,Math.floor(t*n/r)+U(-3,3)),a=Math.random()<.5,o=a?100:1,s=t*n,c=r*i,l=a?[`${t}% of ${n}`,`${r}% of ${i}`]:[`${t} × ${n}`,`${r} × ${i}`];return{category:e,prompt:`Compare ${l[0]} with ${l[1]}.`,choices:[`Left is larger`,`Equal`,`Right is larger`],answer:Math.sign(c-s)+1,explanation:`Left = ${s/o}, right = ${c/o}.`}}let t=p(h());return{category:e,prompt:t.text,answer:t.answer,explanation:`${t.text} = ${t.answer}.`}}function he(e){let t=U(12,35),n=U(2,8),r=U(3,7),i=n+t;if(e%2){let e=1;for(let n=0;n<r;n+=1)e*=(t-n)/(i-n);let a=1-e;return{mode:`probability`,outcome:+(Math.random()<a),prompt:`A batch contains ${i} orders, ${n} of which are flagged. You sample ${r} distinct orders uniformly at random. What is the probability that at least one is flagged?`,answer:a,explanation:`Subtract the probability of drawing only unflagged orders from one. The exact probability is ${H.format(a*100)}%.`}}let a=U(20,100),o=U(15,85)/100,s=0;for(let e=0;e<a;e+=1)s+=Number(Math.random()<o);return{mode:`range`,answer:s,trials:a,prompt:`In ${a} independent trials, each event has a ${H.format(o*100)}% chance of occurring. Estimate the realized event count and give a central 90% prediction range (5% in each tail).`,explanation:`Expected count ${H.format(a*o)}, standard deviation ${H.format(Math.sqrt(a*o*(1-o)))}. Use a binomial distribution, or start with about 1.64 standard deviations on either side of the mean.`}}var ge=[{prompt:`At expiry, the underlying is 108. You paid 3 for a call with strike 100. What is your profit per share?`,answer:5,explanation:`Exercise for 8, then subtract the premium of 3.`},{prompt:`At expiry, the underlying is 91. You paid 3 for a put with strike 100. What is your profit per share?`,answer:6,explanation:`The put pays 9 at expiry. Subtract the premium of 3.`},{prompt:`With zero rates and dividends, spot is 104 and a European call with strike 100 costs 8. What is the matching put worth?`,answer:4,explanation:`Put–call parity gives put = call − spot + strike = 8 − 104 + 100.`},{prompt:`A long options position has delta +45 shares. How many shares do you sell to make the position delta-neutral?`,answer:45,explanation:`Sell 45 shares for −45 delta. The combined delta is zero at the current spot.`},{prompt:`A delta-neutral trader is long gamma. All else equal, after spot rises, which spot trade restores delta neutrality?`,answer:1,choices:[`Buy shares`,`Sell shares`,`Do nothing`],explanation:`Positive gamma means that option delta rises with spot. Sell shares to offset the positive delta.`}];function _e(e,t,n){return t-e+20*Math.max(0,e-n,n-t)}function ve(e){let t=e.questions.flatMap((t,n)=>{let r=e.attempts[n];if(t.mode!==`range`||!r?.answer.length)return[];let[i,a,o]=r.answer;return[{covered:Number(a<=t.answer&&t.answer<=o),width:o-a,score:_e(a,o,t.answer),error:Math.abs(i-t.answer)}]}),n=e.questions.flatMap((t,n)=>{let r=e.attempts[n];if(t.mode!==`probability`||!r?.answer.length||t.outcome===void 0)return[];let i=r.answer[0]/100;return[{excessBrier:(i-t.answer)**2,brier:(i-t.outcome)**2}]});return{n:t.length,coverage:W(t.map(e=>e.covered))*100,width:W(t.map(e=>e.width)),score:W(t.map(e=>e.score)),error:W(t.map(e=>e.error)),excessBrier:W(n.map(e=>e.excessBrier)),brier:W(n.map(e=>e.brier))}}function ye(e){let t=e.questions.filter((t,n)=>G(t,e.attempts[n])).length,n=e.attempts.filter(e=>e.answer.length).length;return{right:t,attempted:n,incorrect:n-t,skipped:e.attempts.length-n,score:t-e.penalty*(n-t)}}function be(e){return ce.flatMap(t=>{let n=e.questions.flatMap((n,r)=>n.category===t?[{question:n,attempt:e.attempts[r]}]:[]);if(!n.length)return[];let r=n.filter(({attempt:e})=>e?.answer.length);return[{category:t,correct:r.filter(({question:e,attempt:t})=>G(e,t)).length,submitted:r.length,skipped:n.filter(({attempt:e})=>e&&!e.answer.length).length,seconds:W(r.map(({attempt:e})=>e.seconds))}]})}function xe(e,t){if(!t?.answer.length)return t?`Skipped`:`Unseen`;if(e.mode===`range`){let[n,r,i]=t.answer;return`Estimate ${n}, range ${r}–${i}, observed ${e.answer} · ${r<=e.answer&&e.answer<=i?`covered`:`missed`}`}return e.mode===`probability`?`Your forecast ${t.answer[0]}%, exact chance ${H.format(e.answer*100)}% · simulated sample ${e.outcome?`included a flagged order`:`had no flagged orders`}`:`${G(e,t)?`Correct`:`Incorrect`} · Your answer ${e.choices?.[t.answer[0]]??t.answer[0]}`}function Se(e,t){let n=f(),r=de(t,`draft`),i=de(t,`history`),a=K(r),o=K(i),s=q(a)?a:null,c=Array.isArray(o)?o.filter(q).slice(0,20):[],l,u=!0;function d(n){e.innerHTML=`<section class="study-session practice-game"><h1 tabindex="-1">${le[t]}</h1>${n}</section>`,e.querySelector(`h1`).focus({preventScroll:!0})}function p(e,t=!0){let i=()=>{fe(r,e)||(u=!1)};t?n.commit(i):n.schedule(i)}function m(){d(`<p class="study-lede">${{calibration:`Predict a range and assign probabilities. Review how well your confidence matched the evidence.`,screening:`Combine any question types under one clock. Review accuracy, pace, and when you chose to skip.`,options:`Work through payoff, parity, and hedge decisions. Prices are per share.`}[t]}</p>
      <form class="game-form ${t===`screening`?`study-workspace`:``}">
        ${t===`screening`?`<fieldset><legend>Question types</legend>
          ${ce.map(e=>`<label class="game-check"><input type="checkbox" name="category" value="${e}" checked>${e}</label>`).join(``)}
          </fieldset>
          <div class="game-fields">
            <label>Time limit <select name="duration"><option value="60">1 minute</option><option value="180" selected>3 minutes</option><option value="300">5 minutes</option></select></label>
            <label>Wrong-answer penalty <select name="penalty"><option value="0">None</option><option value="0.25">−0.25</option><option value="1">−1</option></select></label>
          </div><p class="study-note">18 questions. Correct answers score 1 point. Skips score zero.</p>`:t===`calibration`?`<p class="study-note">Eight untimed prompts · about five minutes</p>`:`<p class="study-note">Five untimed prompts</p>`}
        <button class="primary" type="submit">Start ${t===`screening`?`screening set`:`practice`}</button>
        <p class="quiet" role="status"></p>
      </form>
      ${c.length?`<details class="study-details game-history"><summary>Practice history</summary>
        ${c.map((e,t)=>`<div class="game-row"><span>${new Date(e.completedAt).toLocaleString()}</span>
          <button class="text-button" type="button" data-history="${t}">Open debrief</button></div>`).join(``)}</details>`:``}`);let n=e.querySelector(`form`);n.addEventListener(`submit`,e=>{e.preventDefault();let r=new FormData(n),i=r.getAll(`category`);if(t===`screening`&&!i.length){n.querySelector(`[role="status"]`).textContent=`Choose at least one question type.`;return}let a=t===`calibration`?Array.from({length:8},(e,t)=>he(t)):t===`screening`?Array.from({length:18},(e,t)=>me(i[t%i.length])):ge,o=Date.now();s={id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join(`-`),questions:a,attempts:[],shown:o,penalty:Number(r.get(`penalty`)??0),deadline:t===`screening`?o+Number(r.get(`duration`))*1e3:void 0},p(s),_()}),e.querySelectorAll(`[data-history]`).forEach(e=>{e.addEventListener(`click`,()=>g(c[Number(e.dataset.history)]))})}function h(){if(window.clearInterval(l),!s)return;let e={...s,draft:void 0,completedAt:Date.now()},t=K(i),n=[e,...Array.isArray(t)?t.filter(q):[],...c];c=[...new Map(n.map(e=>[e.id,e])).values()].sort((e,t)=>(t.completedAt??0)-(e.completedAt??0)).slice(0,20),fe(i,c)||(u=!1),s=null,p(null),g(e)}function g(n){let r=ye(n),i=ve(n),a=c.flatMap(e=>e.questions.flatMap((t,n)=>t.mode===`range`&&e.attempts[n]?.answer.length?[{question:t,answer:e.attempts[n].answer}]:[])),o=a.filter(({question:e,answer:[,t,n]})=>t<=e.answer&&e.answer<=n).length,s=W(a.map(({answer:[,e,t]})=>t-e)),l=W(n.attempts.map(e=>e.seconds));d(`<section class="game-debrief"><h2>Debrief</h2>
      ${t===`calibration`?`<dl class="study-metrics game-metrics">
        <div class="study-lead-metric"><dt>Range coverage</dt><dd>${H.format(i.coverage)}% of ${i.n}</dd></div>
        <div><dt>Mean range width</dt><dd>${H.format(i.width)}</dd></div>
        <div><dt>Mean interval score</dt><dd>${H.format(i.score)}</dd></div>
        <div><dt>Mean estimate error</dt><dd>${H.format(i.error)}</dd></div>
        <div><dt>Mean Brier loss</dt><dd>${i.brier.toFixed(4)}</dd></div>
        <div><dt>Mean excess Brier loss</dt><dd>${i.excessBrier.toFixed(4)}</dd></div>
      </dl><p class="study-note">Recent sessions · ${o} of ${a.length} ranges covered. Mean width ${H.format(s)}.</p>
      <details class="study-details"><summary>How scoring works</summary>
        <p class="study-note">Aim for 90% coverage over many forecasts. Interval score adds range width to 20 times the distance of a miss. Brier loss compares your probability with the simulated outcome. Excess Brier loss compares it with the exact probability. Lower is better for all three losses.</p></details>`:`<dl class="study-metrics game-metrics"><div class="study-lead-metric"><dt>Score</dt><dd>${H.format(r.score)}</dd></div><div><dt>Correct</dt><dd>${r.right} / ${r.attempted}</dd></div>
       <div><dt>Skipped</dt><dd>${r.skipped}</dd></div><div><dt>Unseen</dt><dd>${n.questions.length-n.attempts.length}</dd></div>
       ${t===`screening`?`<div><dt>Mean time per decision</dt><dd>${H.format(l)} s</dd></div>`:``}</dl>`}
      ${t===`screening`?`<table class="game-totals">
        <caption>Results by question type</caption>
        <thead><tr><th scope="col">Type</th><th scope="col">Correct</th><th scope="col">Skipped</th><th scope="col">Pace</th></tr></thead>
        <tbody>${be(n).map(e=>`<tr><th scope="row">${e.category}</th>
          <td>${e.correct}/${e.submitted}</td><td>${e.skipped}</td>
          <td>${e.submitted?`${H.format(e.seconds)} s`:`—`}</td></tr>`).join(``)}</tbody>
      </table>`:``}
      ${u?``:`<p role="status">Practice storage is unavailable. This debrief is available for this visit.</p>`}
      <details class="study-details game-history"><summary>Review each question</summary><ol>
        ${n.questions.map((e,t)=>`<li><strong>${J(e.prompt)}</strong>
          <p>${J(xe(e,n.attempts[t]))}</p>
          <p class="quiet">${J(e.explanation)}</p></li>`).join(``)}
      </ol></details><div class="actions"><button class="primary" type="button" id="game-again">Practice again</button></div>
    </section>`),e.querySelector(`#game-again`).addEventListener(`click`,m)}function _(){let n=s,r=n.questions[n.attempts.length];if(!r||n.deadline&&Date.now()>=n.deadline){h();return}let i=r.mode===`range`?[`Best estimate`,`Lower bound`,`Upper bound`]:r.mode===`probability`?[`Probability (%)`]:[`Answer`];d(`<div class="study-signal game-progress"><span>Question ${n.attempts.length+1} of ${n.questions.length}${r.category?` · ${J(r.category)}`:``}</span>
      ${n.deadline?`<span class="game-clock" role="timer" aria-label="Time left"></span>`:``}
      <progress class="study-track" value="${n.attempts.length+1}" max="${n.questions.length}" aria-hidden="true"></progress></div>
      <p class="study-prompt">${J(r.prompt)}</p>
      <form class="game-form"><div class="game-fields">
        ${r.choices?r.choices.map((e,t)=>`<button class="secondary" name="pick" value="${t}" type="submit">${J(e)}</button>`).join(``):i.map((e,t)=>`<label>${e}<input type="text" name="answer" inputmode="${r.mode?`decimal`:`numeric`}" maxlength="16" data-field="${t}" required></label>`).join(``)}
      </div><div class="actions">
        ${r.choices?``:`<button class="primary" type="submit">Submit answer</button>`}
        ${t===`screening`?`<button class="text-button" type="button" id="game-skip">Skip</button>`:``}
      </div><p role="alert" class="error"></p></form>`);let a=e.querySelector(`form`),o=[...a.querySelectorAll(`input`)];o.forEach((e,t)=>{e.value=n.draft?.[t]??``}),t===`screening`&&o[0]?.focus({preventScroll:!0});function c(e){if(n.deadline&&Date.now()>=n.deadline){h();return}clearInterval(l);let t=Date.now();n.attempts.push({answer:e,seconds:Math.max(0,(t-n.shown)/1e3)}),n.shown=t,n.draft=void 0,p(n),_()}if(a.addEventListener(`input`,()=>{n.draft=o.map(e=>e.value),p(n,!1)}),a.addEventListener(`submit`,e=>{e.preventDefault();let t=e.submitter?.value;if(r.choices&&!t)return;let n=r.choices?[Number(t)]:o.map(e=>pe(e.value)),[i,s,l]=n,u=a.querySelector(`[role="alert"]`);n.some(e=>!Number.isFinite(e))?u.textContent=`Enter finite numbers.`:r.mode===`range`&&(s<0||s>i||i>l||l>(r.trials??100))?u.textContent=`Use values from 0 to ${r.trials??100} and place your estimate inside the range.`:r.mode===`probability`&&(i<0||i>100)?u.textContent=`Use a percentage from 0 to 100.`:c(n)}),e.querySelector(`#game-skip`)?.addEventListener(`click`,()=>c([])),n.deadline){let t=e.querySelector(`.game-clock`),r=()=>{let e=Math.ceil((n.deadline-Date.now())/1e3);e<=0?h():t.textContent=ue(e)};l=window.setInterval(r,200),r()}}return s?.questions?.length&&Array.isArray(s.attempts)?_():m(),()=>{window.clearInterval(l),n.close()}}var Ce=[`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`],we=[`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Up`,`Down`,`Down`,`Down`,`Up`,`Up`],Y=Ce.map((e,t)=>({day:t+1,original:e,revised:we[t],outcome:we[t]}));function Te(e){let t=e.filter(e=>e.outcome===`Up`).length;return t>=e.length-t?`Up`:`Down`}function Ee(e,t){let n=t=>e===`future`?t.day>8:t.day%3==2,r=Y.filter(e=>!n(e)),i=Te(r),a=new Map(Y.filter(n).map(e=>{let n=r.filter(n=>n[t]===e[t]);return[e.day,n.length?Te(n):i]}));return{predictions:a,mistakes:Y.filter(e=>a.has(e.day)&&a.get(e.day)!==e.outcome).length,baselineMistakes:Y.filter(e=>a.has(e.day)&&i!==e.outcome).length,baseline:i}}function De(e){return`<div class="research-table" role="region" aria-label="Simulation evidence by trading day" tabindex="0">
    <table><caption>Simulation evidence by trading day</caption>
      <thead><tr><th scope="col">Day</th><th scope="col">11 am news</th><th scope="col">Revised</th>
      <th scope="col">Close</th><th scope="col">Set</th><th scope="col">Prediction</th></tr></thead>
      <tbody>${Y.map(t=>{let n=e.get(t.day);return`<tr ${n&&n!==t.outcome?`class="research-miss"`:``}>
          <th scope="row">${t.day}</th><td>${t.original}</td><td>${t.revised}</td><td>${t.outcome}</td>
          <td>${n?`Holdout`:`Train`}</td><td>${n??`—`}${n&&n!==t.outcome?` · miss`:``}</td></tr>`}).join(``)}</tbody>
    </table></div>`}function Oe(e){let t=0,n,r=Ee(`future`,`original`);e.innerHTML=`<section class="study-session research-lab">
    <h1 tabindex="-1">The suspicious backtest</h1>
    <p class="study-lede">Does news available at 11 am predict the direction at the close? Choose what the model can see and how you’ll test it.</p>
    <form class="research-controls study-workspace">
      <label>Holdout split <select name="split"><option value="interleaved">Interleaved days</option><option value="future">Latest four days</option></select></label>
      <label>News features <select name="feature"><option value="revised">Latest revised feed</option><option value="original">11 am snapshot</option></select></label>
      <button class="primary" type="submit">Run validation</button>
    </form>
    <div id="research-results"></div>
    <details class="study-details"><summary>How the model works</summary>
      <p class="study-note">For each news direction, the model predicts the most frequent outcome in matching training rows. The baseline predicts the overall training majority every day and breaks ties by predicting up. The revised feed includes reports filed after the close.</p>
    </details>
  </section>`,e.querySelector(`h1`).focus();let i=e.querySelector(`form`),a=e.querySelector(`#research-results`);i.addEventListener(`submit`,e=>{e.preventDefault();let o=new FormData(i),s=o.get(`split`),c=o.get(`feature`),{predictions:l,mistakes:u,baselineMistakes:d,baseline:f}=Ee(s,c),p=l.size,m=n;t+=1,a.innerHTML=`<h2 tabindex="-1">Validation results</h2>
      <dl class="study-metrics research-metrics">
        <div class="study-lead-metric"><dt>Model errors</dt><dd>${u} / ${p}</dd></div>
        <div><dt>Baseline errors</dt><dd>${d} / ${p}</dd></div>
      </dl>
      <p class="study-note">The baseline predicted ${f.toLowerCase()} every day.</p>
      ${m?`<p class="study-note">Previous run: ${m.mistakes} errors using ${m.split===`future`?`the latest days`:`interleaved days`} and ${m.feature===`revised`?`revised news`:`11 am snapshots`}.</p>`:``}
      <h2>What the result means</h2>
      <p>${c===`revised`?`The revised feature uses information added after the outcome. Excellent test performance under either split is therefore leakage.`:`The 11 am snapshot limits features to information available before the prediction. The later days test whether the relationship held up when it changed.`}</p>
      <p>Under point-in-time features and the latest-day holdout, the model makes ${r.mistakes} of 4 errors and the baseline makes ${r.baselineMistakes} of 4. Four holdout days support a diagnosis, with too little evidence for a reliable performance estimate.</p>
      <p class="study-note">${t===1?`Change one setting and run again. Which part of the result moved?`:`For a real experiment, use rolling time splits, keep the features available at each cutoff, and leave an untouched final holdout.`}</p>
      <details class="study-details"><summary>Inspect the evidence</summary>${De(l)}</details>`,a.querySelector(`h2`).focus(),n={split:s,feature:c,mistakes:u}})}var X={trading:{name:`Quant trading`,short:`Trading`,detail:`Probability, pricing, and decisions under uncertainty.`},research:{name:`Quant research`,short:`Research`,detail:`Experiments, validation, and statistical reasoning.`},developer:{name:`Quant development`,short:`Development`,detail:`Algorithms, numerical accuracy, and market systems.`}},ke={market:{name:`Market-making lab`,detail:`Quote two-sided prices, then manage the fills.`},orderbook:{name:`Order-book replay`,detail:`Work an order book one event at a time.`},hidden:{name:`Signal Desk`,detail:`Reprice a market as new clues arrive.`},options:{name:`Options desk`,detail:`Practice payoffs, parity, and hedging.`},calibration:{name:`Calibration`,detail:`Estimate a value and test your confidence in it.`},screening:{name:`Screening sets`,detail:`Work through short numerical questions against a clock.`},"data-lab":{name:`Research data lab`,detail:`Test competing validation designs on the same dataset.`},coding:{name:`Coding lab`,detail:`Write a solution and run it against test cases.`}},Ae={trading:[`market`,`orderbook`,`hidden`,`options`,`calibration`,`screening`],research:[`data-lab`,`calibration`,`coding`],developer:[`coding`,`orderbook`,`data-lab`]},je={"conditional-probability":`Conditional probability`,counting:`Counting`,"expected-value":`Expected value`,"optimal-stopping":`Optimal stopping`,leakage:`Data leakage`,validation:`Model validation`,uncertainty:`Uncertainty`,"stream-processing":`Stream processing`,"ordered-data":`Ordered data`,"numerical-stability":`Numerical stability`,"cpp-systems":`C++ systems`},Me=new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`}),Ne=12;function Z(e,t,n,r){return`<a class="practice-row" href="${e}">
    <span class="practice-row-text"><strong${r?` id="${r}"`:``}>${t}</strong>${n?`<span>${n}</span>`:``}</span>
    <span class="practice-row-arrow" aria-hidden="true"></span>
  </a>`}function Q(e){return e.map(e=>Z(`#interview/`+e,ke[e].name,ke[e].detail)).join(``)}function Pe(e){return`<nav class="role-nav" aria-label="Interview tracks">${Object.entries(X).map(([t,n])=>`<a href="#interview/${t}"${t===e?` aria-current="page"`:``}>${n.short}</a>`).join(``)}</nav>`}var $=(e,t,n=!1,i=!1,a)=>r(e)??{id:m(),slot:e,problems:t,marks:[],mock:n,review:i,deadline:a};function Fe(e,t){let n=e.trim().replace(`,`,`.`);return/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(n)&&Number(n)===t}function Ie(e){let t=new Map;for(let n of o.filter(t=>t.track===e)){let e=t.get(n.family)??[];e.push(n),t.set(n.family,e)}let n=[...t.values()].map(e=>e[Math.floor(Math.random()*e.length)]);for(let e=n.length-1;e>0;--e){let t=Math.floor(Math.random()*(e+1)),r=n[t];n[t]=n[e],n[e]=r}return n.slice(0,3)}function Le(p,m,h){let _=f(),v=!0,y,b,x=Promise.resolve(),S=!1;function C(e,t){t.addEventListener(`click`,n=>{location.hash!==t.hash||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||(n.preventDefault(),clearInterval(y),_.flush(),A(e))})}function w(e,t,n=!0,r){let i=r===`library`?{href:`#interview/library`,label:`Exercise library`}:r&&r!==`none`?{href:`#interview/`+r,label:X[r].name}:{href:`#interview`,label:`Interview prep`};p.innerHTML=`<section class="interview">${r===`none`?``:`<a class="interview-back" href="${i.href}">${i.label}</a>`}
      ${e?`<h1 tabindex="-1">${e}</h1>`:``}${t}</section>`,r&&r!==`library`&&r!==`none`&&C(r,p.querySelector(`.interview-back`)),n&&(p.querySelector(`h1`)?.focus({preventScroll:!0}),window.scrollTo(0,0))}let T=(e,t)=>p.querySelector(`#${e}`).addEventListener(`click`,t);async function E(){w(`Review queue`,`<div id="review-items" aria-busy="true"><p class="interview-row quiet">Loading review…</p></div>`,h);let e=p.querySelector(`#review-items`);try{let t=(await c()).sort((e,t)=>e.due-t.due);if(!v)return;e.replaceChildren(),t.length||(e.innerHTML=`<p class="quiet">Problems you miss or solve with a hint return here as fresh variants.</p>
          <a class="secondary" href="#interview">Choose an interview track</a>`);for(let n of t)D(e,n)}catch{v&&(e.textContent=`The review queue is unavailable in this browser.`)}finally{e.removeAttribute(`aria-busy`)}}function D(e,t){let n=o.find(e=>e.family===t.family&&e.id!==t.lastProblem);if(!n)return;let r=o.find(e=>e.id===t.lastProblem),i=document.createElement(`div`);i.className=`interview-row`;let a=document.createElement(`p`);a.textContent=r?.title??X[n.track].name;let s=t.due<=Date.now(),c=document.createElement(s?`button`:`span`);c instanceof HTMLButtonElement?(c.type=`button`,c.className=`secondary`,c.textContent=`Review variant`,c.setAttribute(`aria-label`,`Review variant of ${a.textContent}`),c.addEventListener(`click`,()=>j($(`review-`+n.id,[n],!1,!0)))):(c.className=`quiet`,c.textContent=`Due ${Me.format(t.due)}`),i.append(a,c),e.append(i)}function O(){w(`Interview prep`,`<div class="practice-columns">
      <section aria-labelledby="track-heading">
        <h2 class="practice-section-label" id="track-heading">Choose a track</h2>
        <div class="practice-rows role-rows">
          ${Object.entries(X).map(([e,t])=>Z(`#interview/`+e,t.name,t.detail)).join(``)}
        </div>
      </section>
      <section aria-labelledby="independent-heading">
        <h2 class="practice-section-label" id="independent-heading">Library and review</h2>
        <div class="practice-rows">
          ${Z(`#interview/library`,`Exercise library`,`Games, simulations, and labs.`)}
          ${Z(`#interview/review`,`Review queue`,`Try fresh variants of earlier problems.`,`review-count`)}
          ${Z(`#interview/history`,`Practice history`,`Find bookmarks and past debriefs.`)}
        </div>
      </section>
    </div>`,h,`none`);let e=p.querySelector(`#review-count`);c().then(t=>{let n=t.filter(e=>e.due<=Date.now()).length;v&&n&&(e.textContent=`Review queue (${n} due)`)}).catch(()=>{})}function k(){w(`Exercise library`,`<div class="exercise-index">
        <section class="exercise-category" aria-labelledby="trade-exercises">
          <h2 class="practice-section-label" id="trade-exercises">Trading</h2>
          <div class="practice-rows">${Q([`market`,`orderbook`,`hidden`,`options`])}</div>
        </section>
        <section class="exercise-category" aria-labelledby="numerical-exercises">
          <h2 class="practice-section-label" id="numerical-exercises">Numerical reasoning</h2>
          <div class="practice-rows">${Q([`calibration`,`screening`])}</div>
        </section>
        <section class="exercise-category" aria-labelledby="technical-exercises">
          <h2 class="practice-section-label" id="technical-exercises">Research and development</h2>
          <div class="practice-rows">${Q([`data-lab`,`coding`])}</div>
        </section>
      </div>`,h)}function A(e){let t=o.filter(t=>t.track===e),n=r(`mock-`+e);w(X[e].name,`${Pe(e)}
      <section class="role-rehearse" aria-label="Interview practice">
        <div>
          <h2>Mock interview</h2>
          <p class="quiet">Three problems with follow-up questions.</p>
        </div>
        <form id="mock-options">
          ${n?`<p class="quiet">Your interview is in progress.</p>`:`<label><input id="mock-timed" type="checkbox" checked> ${Ne}-minute time limit</label>`}
          <button class="primary" type="submit">${n?`Resume mock interview`:`Start mock interview`}</button>
        </form>
      </section>
      <div class="practice-rows role-branch">
        ${Z(`#interview/deep/`+e,`Branching interview`,`Adjust your approach as new evidence arrives.`)}
      </div>
      <div class="practice-columns role-collections">
        <section aria-labelledby="guided-heading">
          <h2 class="practice-section-label" id="guided-heading">Guided problems</h2>
          <div class="practice-rows">${t.map(e=>Z(`#interview/problem/`+e.id,e.title,je[e.family])).join(``)}</div>
        </section>
        <section aria-labelledby="role-exercises">
          <h2 class="practice-section-label" id="role-exercises">Exercises for this track</h2>
          <div class="practice-rows">${Q(Ae[e])}</div>
        </section>
      </div>`),p.querySelector(`#mock-options`).addEventListener(`submit`,t=>{t.preventDefault();let n=p.querySelector(`#mock-timed`)?.checked??!0;j($(`mock-`+e,Ie(e),!0,!1,n?Date.now()+Ne*6e4:void 0))})}function j(t){let n=t.problems[t.marks.length];if(!n){M(t);return}let{mock:r,deadline:i}=t;if(i&&Date.now()>=i){M(t);return}w(n.title,`<div class="case-sheet">
      <div class="case-toolbar">
        <p class="quiet session-progress">${r?`Problem ${t.marks.length+1} of ${t.problems.length}`:je[n.family]}
          ${i?`<span id="mock-clock" role="timer" aria-label="Time remaining"></span>`:``}</p>
        <button class="text-button" id="case-bookmark" type="button" aria-pressed="false">Bookmark problem</button>
      </div>
      <p class="case-prompt"></p>
      <ol class="hint-list" aria-label="Hints"></ol>
      <form id="case-answer">
        ${n.answer===void 0?``:`<label for="numeric">Answer</label><input id="numeric" type="text" inputmode="decimal" autocomplete="off" maxlength="96" required>`}
        <label for="reasoning">Reasoning ${n.answer===void 0?``:`<span class="quiet">(optional)</span>`}</label>
        <textarea id="reasoning" rows="3" maxlength="12000" ${n.answer===void 0?`required`:``}></textarea>
        <div class="actions"><button class="primary" type="submit">${n.answer===void 0?`Compare solution`:`Check answer`}</button>
          <button class="text-button" id="case-hint" type="button">Get a hint</button>
          <button class="text-button" id="case-reveal" type="button">Show solution</button></div>
      </form>
      <div id="case-feedback"></div></div>`,h,n.track),p.querySelector(`.case-prompt`).textContent=n.prompt;let o=p.querySelector(`#case-answer`),c=p.querySelector(`#numeric`),u=p.querySelector(`#reasoning`),d=p.querySelector(`#case-feedback`),f=t.draft??{answer:``,notes:``,hints:0,startedAt:Date.now()};t.draft=f,c&&(c.value=f.answer),u.value=f.notes;function m(e=!0){f.answer=c?.value??``,f.notes=u.value;let n=()=>{a(t)||(S=!0)};e?_.commit(n):_.schedule(n)}m(),o.addEventListener(`input`,()=>m(!1));let g=p.querySelector(`#case-bookmark`);function v(){let t=e().includes(n.id);g.setAttribute(`aria-pressed`,String(t)),g.textContent=t?`Bookmarked`:`Bookmark problem`}v(),g.addEventListener(`click`,()=>{s(n.id)?v():g.textContent=`Could not save bookmark`});let b=0,C=!1,E=()=>!!(i&&Date.now()>=i);if(i){let e=p.querySelector(`#mock-clock`),n=()=>{let n=Math.ceil((i-Date.now())/1e3);n<=0?M(t):e.textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`};y=window.setInterval(n,250),n()}function D(e){let t=document.createElement(`li`);t.textContent=n.hints[b++],p.querySelector(`.hint-list`).append(t),b===n.hints.length&&(p.querySelector(`#case-hint`).disabled=!0),t.tabIndex=-1,e&&t.focus()}for(let e=0;e<f.hints;e+=1)D(!1);T(`case-hint`,()=>{E()?M(t):(D(!0),f.hints=b,m())});function O(e){if(E()){M(t);return}if(C)return;C=!0,f.revealed=e,m();let r=c&&Fe(c.value,n.answer),i=e||n.answer===void 0&&!!u.value.trim();o.hidden=!0,d.innerHTML=`
        <h2 tabindex="-1">${e&&c?r?`Correct`:`Check your reasoning`:`Worked solution`}</h2>
        <p class="case-solution"></p>
        <details class="case-notes" hidden><summary>Your reasoning</summary><p></p></details>
        <div class="case-rubric"><h3>What a strong answer covers</h3><ul></ul></div>
        <section class="follow-up"><h3>Follow-up</h3><p></p>
          <details><summary>Compare your follow-up</summary><p></p></details></section>
        <div class="actions">
          ${i&&!c&&b===0?`<button id="mark-independent" class="secondary" type="button">I covered the key points</button>`:``}
          <button id="mark-next" class="primary" type="button">${i&&!c&&b===0?`I need more practice`:t.mock?`Continue`:`Finish problem`}</button>
        </div>`,d.querySelector(`.case-solution`).textContent=n.solution;let s=d.querySelector(`.case-notes`);s.hidden=!u.value.trim(),s.querySelector(`p`).textContent=u.value;for(let e of n.criteria){let t=document.createElement(`li`);t.textContent=e,d.querySelector(`.case-rubric ul`).append(t)}d.querySelector(`.follow-up > p`).textContent=n.followUp,d.querySelector(`.follow-up details p`).textContent=n.followUpAnswer,d.querySelector(`h2`).focus();let h=e=>{E()?M(t):(clearInterval(y),t.marks.push({problem:n,hints:b,independent:e,seconds:Math.max(0,Math.round((Date.now()-f.startedAt)/1e3))}),t.draft=void 0,_.commit(()=>{a(t)||(S=!0)}),x=Promise.all([x,l(n,e,t.review).catch(()=>{S=!0})]).then(()=>{}),j(t))};T(`mark-next`,()=>h(!!(e&&r&&b===0))),p.querySelector(`#mark-independent`)?.addEventListener(`click`,()=>h(!0))}o.addEventListener(`submit`,e=>{e.preventDefault(),(c??u).value.trim()&&O(!0)}),T(`case-reveal`,()=>O(!1)),f.revealed!==void 0&&O(f.revealed)}function M(e){clearInterval(y),_.cancel();let n=e.marks,r=n.length===e.problems.length,i=n.filter(e=>e.independent).length,a=n.length-i;t(e)||(S=!0),w(e.mock?`Interview debrief`:`Practice complete`,`
      <dl class="interview-outcome"><div><dt>Completed</dt><dd>${n.length}<span> / ${e.problems.length}</span></dd></div>
        <div><dt>Independent</dt><dd>${i}</dd></div></dl>
      ${r?``:`<p class="quiet">Time is up. The debrief includes the problems you finished.</p>`}
      <ul class="debrief-list">${n.map(e=>`<li><strong>${e.problem.title}</strong><span>${e.independent?`Independent`:e.hints?`Used ${e.hints} ${e.hints===1?`hint`:`hints`}`:`Needs practice`}</span></li>`).join(``)}</ul>
      <p id="review-note" class="quiet" role="status"></p>
      <div class="actions"><a class="primary" id="debrief-track" href="#interview/${e.problems[0].track}">Back to track</a>
        <a class="text-button" href="#interview/review">Review queue</a></div>`,h,e.problems[0].track),C(e.problems[0].track,p.querySelector(`#debrief-track`));let o=p.querySelector(`#review-note`);x.then(()=>{o.textContent=S?`Some review progress could not be saved on this device.`:a?`${a} ${a===1?`variant returns`:`variants return`} to your review queue tomorrow.`:i&&e.review?`Next review scheduled.`:``})}function N(){let t=i().slice(0,30),r=u().filter(e=>e.status!==`in-progress`),a=e().map(n).filter(e=>e!==void 0),o=new Map;for(let{marks:e}of t)for(let t of e){let e=o.get(t.problem.family)??{problem:t.problem,total:0,independent:0,hints:0,seconds:0};e.total+=1,e.independent+=Number(t.independent),e.hints+=t.hints,e.seconds+=t.seconds,o.set(t.problem.family,e)}let s=new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`});w(`Practice history`,`${g(`interview`)}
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
        <a href="#interview/screening" class="text-button">Screening history</a></div>`,h,`none`)}let[,P,F]=m.split(`/`);if(P===`library`)k();else if(P===`history`)N();else if(P===`data-lab`)w(void 0,`<div id="interview-lab"></div>`,h,`library`),Oe(p.querySelector(`#interview-lab`));else if(P===`resume`){let e=F&&r(F);e?j(e):O()}else if(P===`deep`&&F&&Object.hasOwn(X,F))w(void 0,`<div id="interview-lab"></div>`,h,`none`),b=d(p.querySelector(`#interview-lab`),F);else if(P===`calibration`||P===`screening`||P===`options`)w(void 0,`<div id="interview-lab"></div>`,h,`library`),b=Se(p.querySelector(`#interview-lab`),P);else if(P===`orderbook`||P===`hidden`)w(void 0,`<div id="interview-lab"></div>`,h,`library`),ee(p.querySelector(`#interview-lab`),P);else if(P===`market`||P===`coding`)w(void 0,`<div id="interview-lab"></div>`,h,`library`),b=(P===`market`?B:se)(p.querySelector(`#interview-lab`));else if(P===`review`)E();else if(P&&Object.hasOwn(X,P))A(P);else{let e=P===`problem`?o.find(e=>e.id===F):void 0;e?j($(`problem-`+e.id,[e])):O()}return()=>{v=!1,clearInterval(y),_.close(),b?.()}}export{Le as mountInterview};