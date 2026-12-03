import{c as e,t}from"./index-9VE5XRCo.js";import{newTechniqueSession as n,question as r,readTechnique as i,techniqueKeyPrefix as a,techniques as o}from"./technique-data-Uh0DI7P4.js";var s=new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`}),c=`<a class="text-button technique-back" href="#techniques">All techniques</a>`;function l(e){return e.draft?`Continue · ${e.draft.outcomes.length} of 5 complete`:e.review&&e.review.due<=Date.now()?`Review ready`:e.review?`Review ${s.format(e.review.due)}`:e.lastReview?`Last review · ${e.lastReview.first} of 5 on the first try`:``}function u(u,d){let f=o.find(e=>e.id===d);if(!f){u.innerHTML=`<section class="techniques">
      <h1 tabindex="-1">Technique practice</h1>
      <p class="technique-lede quiet">Learn a mental shortcut, then try it in five untimed questions.</p>
      <ul class="technique-list">${o.map(e=>{let t=l(i(e.id));return`<li><a class="technique-row" href="#techniques/${e.id}">
          <div><strong>${e.title}</strong><span>${e.description}</span>
          ${t?`<span class="technique-status">${t}</span>`:``}</div>
          <span class="rail-arrow" aria-hidden="true">→</span>
        </a></li>`}).join(``)}</ul>
    </section>`;return}let p=f,m=p.id,h=a+m,g=i(m),_=!1,v=JSON.stringify(g.draft),y=!1,b;function x(t){let n=e(h,t);return _=!n,n}function S(){let e=g.review&&g.review.due<=Date.now()?g.review:void 0;u.innerHTML=`<section class="techniques">
      ${c}
      <h1 tabindex="-1">${e?`Technique review`:p.title}</h1>
      ${e?`<p class="technique-lede quiet">Try five fresh questions from memory. See a worked step after each one.</p>`:`<p class="technique-lede quiet">${p.rule}</p>
        <div class="technique-example"><h2>Worked example</h2>
          <ol>${p.example.map(e=>`<li>${e}</li>`).join(``)}</ol></div>`}
      <div class="actions"><button class="primary" type="button" id="start-technique">${e?`Start review`:`Try five questions`}</button></div>
    </section>`,u.querySelector(`#start-technique`).addEventListener(`click`,()=>{let e=i(m),t=e.review&&e.review.due<=Date.now()?e.review:void 0,r=e.draft??n(m,t);v=JSON.stringify(e.draft),!e.draft&&x({...e,draft:r})&&(v=JSON.stringify(r)),C(r,!0)})}function C(e,n){if(e.outcomes.length===5){w(e);return}u.innerHTML=`<section class="techniques technique-session">
      ${c}
      <div class="technique-heading">
        <h1 tabindex="-1">${e.review?`Technique review`:p.title}</h1>
        <span id="technique-progress"></span>
      </div>
      <progress id="technique-track" max="5" aria-label="Questions complete"></progress>
      <p id="technique-stage" class="quiet"></p>
      <h2 id="technique-question"></h2>
      <form class="technique-answer" novalidate>
        <label class="sr-only" for="technique-answer">Answer</label>
        <input id="technique-answer" type="text" inputmode="numeric" maxlength="10" autocomplete="off"
          spellcheck="false" aria-describedby="technique-stage technique-question">
        <div class="technique-controls">
          <button class="primary" id="technique-check" type="submit">Check answer</button>
          <button class="text-button" id="technique-reveal" type="button">Show steps</button>
        </div>
      </form>
      <div id="technique-feedback" class="technique-feedback" role="status" aria-atomic="true"></div>
      <p id="technique-save-notice" class="quiet" role="status"></p>
    </section>`;let a=u.querySelector(`#technique-answer`),o=u.querySelector(`#technique-check`),s=u.querySelector(`#technique-reveal`),l=u.querySelector(`#technique-feedback`),d=u.querySelector(`#technique-save-notice`),f=u.querySelector(`#technique-progress`),h=u.querySelector(`#technique-track`),g=u.querySelector(`#technique-stage`),S=u.querySelector(`#technique-question`),C=u.querySelector(`.technique-session`),T=C.querySelector(`.technique-heading`),E=C.querySelector(`.technique-controls`);b=t(a,T,e=>C.classList.toggle(`technique-compact`,e),E);let D=e.outcomes.length,O=!1;function k(){d.textContent=y?`A newer draft is saved in another tab.`:_?`Progress could not be saved on this device.`:``}function A(){let t=i(m);y=JSON.stringify(t.draft)!==v,!y&&x({...t,draft:e})&&(v=JSON.stringify(e)),k()}function j(t){O=!1;let n=r(e.questions[D]);f.textContent=`Question ${D+1} of 5`,h.value=D,g.textContent=e.review||D>=3?`Choose your method`:`Try the shortcut`,S.textContent=n.prompt,a.readOnly=!1,a.value=``,a.removeAttribute(`aria-invalid`),o.textContent=`Check answer`,s.hidden=!1,l.removeAttribute(`data-worked`),l.replaceChildren(),k(),t&&a.focus()}function M(t){let n=r(e.questions[D]);e.outcomes.push(t),e.retried=!1,O=!0,A(),h.value=e.outcomes.length,a.value=String(n.answer),a.readOnly=!0,a.removeAttribute(`aria-invalid`),s.hidden=!0,o.textContent=e.outcomes.length===5?`Finish set`:`Next question`;let i=document.createElement(`strong`);i.textContent=t===`worked`?`Answer ${n.answer}`:`Correct`;let c=document.createElement(`p`);c.textContent=`${n.method}. ${n.steps}`,l.setAttribute(`data-worked`,``),l.replaceChildren(i,c),o.focus({preventScroll:!0})}u.querySelector(`form`).addEventListener(`submit`,t=>{if(t.preventDefault(),O){e.outcomes.length===5?w(e):(D+=1,j(!0));return}let n=a.value.trim();/^\d+$/.test(n)?Number(n)===r(e.questions[D]).answer?M(e.retried?`retry`:`first`):(e.retried||(e.retried=!0,A()),l.textContent=`Try again, or open the worked step.`,a.setAttribute(`aria-invalid`,`true`),a.focus({preventScroll:!0}),a.select()):(l.textContent=`Enter a whole number.`,a.setAttribute(`aria-invalid`,`true`),a.focus({preventScroll:!0}))}),a.addEventListener(`input`,()=>a.removeAttribute(`aria-invalid`)),s.addEventListener(`click`,()=>M(`worked`)),j(n)}function w(e){b?.();let t=i(m),n=t.review?.due===e.followupDue?t.review:void 0,r=e.outcomes.filter(e=>e===`first`).length,a={id:e.id,completedAt:Date.now(),first:r,review:e.review},o={...t,last:a};t.draft?.id===e.id&&delete o.draft,e.review&&(o.lastReview=a,n&&delete o.review),y=JSON.stringify(t.draft)!==v,y||x(o),u.innerHTML=`<section class="techniques technique-finish">
      ${c}
      <p class="section-label">${e.review?`Review complete`:`Set complete`}</p>
      <h1 tabindex="-1">${p.title}</h1>
      <p class="technique-lede">${r} of 5 correct on the first try.</p>
      <p class="quiet">${n?`Previous set · ${n.first} of 5 on the first try.`:p.rule}</p>
      <div class="actions"><a class="primary" href="#today">Done for now</a>
        ${!e.review&&!o.review&&!y?`<button class="secondary" type="button" id="schedule-technique">Review tomorrow</button>`:``}</div>
      <p class="quiet" id="technique-review-note" role="status"></p>
    </section>`;let l=u.querySelector(`#technique-review-note`);function d(e){l.textContent=`Fresh questions will be ready from ${s.format(e)}.`}y?l.textContent=`This device already has newer progress for the set.`:_?l.textContent=`This set could not be saved on this device.`:o.review&&d(o.review.due);let f=u.querySelector(`#schedule-technique`);f?.addEventListener(`click`,()=>{let t=i(m);if(t.review){d(t.review.due),f.disabled=!0;return}let n=new Date;n.setDate(n.getDate()+1),n.setHours(0,0,0,0);let o=n.getTime();x({...t,last:t.last??a,review:{due:o,questions:e.questions,first:r}})?(d(o),f.textContent=`Review scheduled`,f.disabled=!0):l.textContent=`The review could not be scheduled. Try again.`}),u.querySelector(`h1`).focus({preventScroll:!0})}return g.draft?C(g.draft,!1):S(),()=>b?.()}export{u as mountTechniques};