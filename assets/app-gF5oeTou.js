import{a as e,d as t,f as n,l as r,m as i,n as a,p as o,r as s,t as c,u as l}from"./auth-ZYmSunWb.js";var u=Object.freeze({meta:{month:null,baseBudget:0,portfolioGoal:2e5,debtPreviousBalances:{},investments:{principal:0,annualRatePercent:3.49,monthlyContribution:null},gif:{principal:0,distributionYieldPercent:2.5,monthlyContribution:500}},categories:[],transactions:[]});function d(){return{meta:{...u.meta,debtPreviousBalances:{},investments:{...u.meta.investments},gif:{...u.meta.gif}},categories:[],transactions:[]}}function f(e){return`${e}${Date.now()}_${Math.random().toString(36).slice(2,8)}`}function p(){let e=r.currentUser;if(!e)throw Error(`User not authenticated`);return o(l,`users`,e.uid,`userData`,`appState`)}function m(e,t){try{window.dispatchEvent(new CustomEvent(e,{detail:t}))}catch{}}function h(e={},t=0){let n=e.type===`income`?`income`:`expense`,r={id:e.id||f(`c${t}_`),name:String(e.name||`Unnamed`),type:n};return n!==`income`&&(r.limit=Number.isFinite(Number(e.limit))?Number(e.limit):0),r}function g(e={},t=0){return{id:e.id||f(`t${t}_`),date:e.date||``,amount:Number.isFinite(Number(e.amount))?Number(e.amount):0,categoryId:e.categoryId||``,type:e.type===`income`?`income`:`expense`,description:String(e.description||``),bankPool:e.type!==`income`&&e.bankPool===!0}}function _(e={}){return!e||typeof e!=`object`||Array.isArray(e)?{}:Object.fromEntries(Object.entries(e).filter(([e,t])=>e.trim()&&Number.isFinite(Number(t))).map(([e,t])=>[e.trim(),Number(t)]))}function v(e={}){let t=e.monthlyContribution;return{principal:Number.isFinite(Number(e.principal))?Math.max(0,Number(e.principal)):0,annualRatePercent:Number.isFinite(Number(e.annualRatePercent))?Math.max(0,Number(e.annualRatePercent)):3.49,monthlyContribution:t==null?null:Number.isFinite(Number(t))?Math.max(0,Number(t)):null}}function y(e={}){let t=e.principal??e.currentValue,n=Number(e.annualDistributionRatePercent),r=e.distributionYieldPercent??(n>0?n:2.5);return{principal:Number.isFinite(Number(t))?Math.max(0,Number(t)):0,distributionYieldPercent:Number.isFinite(Number(r))?Math.min(100,Math.max(0,Number(r))):2.5,monthlyContribution:Number.isFinite(Number(e.monthlyContribution))?Math.min(5e3,Math.max(0,Number(e.monthlyContribution))):500}}function b(e={}){let t=d();return t.meta={month:e.meta?.month||null,baseBudget:Number.isFinite(Number(e.meta?.baseBudget))?Number(e.meta.baseBudget):0,portfolioGoal:Number.isFinite(Number(e.meta?.portfolioGoal))&&Number(e.meta.portfolioGoal)>0?Number(e.meta.portfolioGoal):2e5,debtPreviousBalances:_(e.meta?.debtPreviousBalances),investments:v(e.meta?.investments),gif:y(e.meta?.gif)},t.categories=Array.isArray(e.categories)?e.categories.map(h):[],t.transactions=Array.isArray(e.transactions)?e.transactions.map(g):[],t}async function x(){let e=p(),n=await t(e);if(!n.exists())return null;let{updatedAt:r,...i}=n.data();return b(i)}async function S(e){let t=b(e),r=p();return await n(r,{...t,updatedAt:i()}),t}async function C(){try{let e=await x();if(e)return console.log(`[Cloud Storage] User data loaded`),e;console.log(`[Cloud Storage] Creating new user data`);let t=d();return await S(t),t}catch(e){throw console.error(`[Cloud Storage] Init error:`,e),e}}async function w(){try{return await x()||d()}catch(e){return console.error(`[Cloud Storage] Get state error:`,e),d()}}async function T(e){let t;try{m(`appSaving`),t=await S(e)}catch(e){throw console.error(`[Cloud Storage] Save state error:`,e),m(`appSaveFailed`,{error:e}),e}return m(`appStateChanged`,t),m(`appSaved`),t}async function E(e){try{return await T(e),!0}catch{return!1}}async function D({month:e,baseBudget:t,categories:n}={}){let r=await w(),i={meta:{...r.meta,month:e||null,baseBudget:Number(t||0)},categories:n===void 0?r.categories:Array.isArray(n)?n.map((e,t)=>h({...e,id:f(`c${t}_`)},t)):r.categories,transactions:[]};return await E(i),b(i)}async function O({name:e,limit:t=0,type:n=`expense`}={}){let r=await w(),i=h({id:f(`c`),name:e,limit:t,type:n});return r.categories.push(i),await E(r),i}async function k(e,t={}){let n=await w(),r=n.categories.find(t=>t.id===e);if(!r)return null;let i=h({...r,...t,id:r.id}),a=n.categories.findIndex(t=>t.id===e);return n.categories[a]=i,await E(n),i}async function A(e){let t=await w();return t.categories=t.categories.filter(t=>t.id!==e),await E(t),t}async function j(e){let t=await w(),n=g({id:f(`t`),...e});return t.transactions.push(n),await T(t),n}async function M(e,t){let n=await w(),r=n.transactions.findIndex(t=>t.id===e);return r===-1?null:(n.transactions[r]=g({...n.transactions[r],...t,id:e}),await T(n),n.transactions[r])}async function N(e){let t=await w();return t.transactions=t.transactions.filter(t=>t.id!==e),await T(t),t}async function P(){let e=await w();return JSON.stringify(e,null,2)}async function F(e){try{return await E(b(JSON.parse(e))),!0}catch(e){return console.error(`[Cloud Storage] Import error:`,e),!1}}function I(e,{timeout:t=3e3}={}){try{let n=document.getElementById(`app-toast`);n&&n.remove();let r=document.createElement(`div`);r.id=`app-toast`,r.style.position=`fixed`,r.style.right=`1rem`,r.style.top=`1rem`,r.style.zIndex=9999,r.style.background=`rgba(16,24,40,0.95)`,r.style.color=`#fff`,r.style.padding=`0.6rem 1rem`,r.style.borderRadius=`0.5rem`,r.style.boxShadow=`0 6px 18px rgba(2,6,23,0.2)`,r.style.fontSize=`0.95rem`,r.textContent=e,document.body.appendChild(r),setTimeout(()=>{r.style.transition=`opacity 300ms`,r.style.opacity=`0`,setTimeout(()=>r.remove(),320)},t)}catch(e){console.warn(`showToast failed`,e)}}var L=()=>`
    <header class="w-100 bg-white border-bottom py-1">
        <div class="container d-flex align-items-center justify-content-between">
          <a href="dashboard.html" class="text-logo fw-bold text-decoration-none">Pinch</a>
          <div class="d-flex align-items-center gap-3">
			<nav class="d-none d-md-flex gap-3" aria-label="Main navigation">
              <a data-nav href="dashboard.html" class="text-muted text-decoration-none">Dashboard</a>
              <a data-nav href="transactions.html" class="text-muted text-decoration-none">Transactions</a>
			  <a data-nav href="debts.html" class="text-muted text-decoration-none">Debts</a>
			  <a data-nav href="investments.html" class="text-muted text-decoration-none">Investments</a>
              <a data-nav href="settings.html" class="text-muted text-decoration-none">Settings</a>
            </nav>
            <div class="d-flex align-items-center gap-2 border-start ps-3">
              <span id="user-email" class="small text-muted"></span>
              <button id="logout-btn" class="btn btn-link btn-sm text-danger text-decoration-none">Logout</button>
            </div>
          </div>
        </div>
      </header>

	<nav class="bottom-nav d-block d-md-none position-fixed start-0 end-0 bottom-0 bg-white border-top" aria-label="Mobile navigation">
        <div class="container d-flex justify-content-around align-items-center p-2">
          <a data-nav href="dashboard.html" class="p-3 text-center small text-decoration-none">Dashboard</a>
          <a data-nav href="transactions.html" class="p-3 text-center small text-decoration-none">Transactions</a>
		  <a data-nav href="debts.html" class="p-3 text-center small text-decoration-none">Debts</a>
		  <a data-nav href="investments.html" class="p-3 text-center small text-decoration-none">Investments</a>
          <a data-nav href="settings.html" class="p-3 text-center small text-decoration-none">Settings</a>
        </div>
      </nav>
    `;function R(e=document){try{let t=location.pathname.split(`/`).pop()||`dashboard.html`;Array.from(e.querySelectorAll(`a[data-nav]`)).forEach(e=>{let n=e.getAttribute(`href`)||``;n===t||n===`dashboard.html`&&t===``?(e.classList.add(`text-primary`,`font-semibold`),e.setAttribute(`aria-current`,`page`)):(e.classList.remove(`text-primary`,`font-semibold`),e.removeAttribute(`aria-current`))})}catch(e){console.warn(`highlightActiveLinks error`,e)}}async function z(){if(!await e())return;let t=await s();t.success?(I(`Logged out successfully`),setTimeout(()=>{window.location.href=`dashboard.html`},1e3)):I(`Logout failed: `+t.error)}function B(){let e=document.getElementById(`app-header`);if(e){R(e),window.addEventListener(`popstate`,()=>R(document));try{let e=document.getElementById(`user-email`),t=document.getElementById(`logout-btn`),n=c();n&&e&&(e.textContent=n.email),t&&t.addEventListener(`click`,z)}catch(e){console.warn(`initHeader auth setup error`,e)}}}async function V(e=!1){if(document.getElementById(`onboard-modal`))return;let t=await w(),n=e&&Array.isArray(t?.categories)&&t.categories.length>0,r=document.createElement(`div`);r.id=`onboard-modal`,r.className=`position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4`,r.style.backgroundColor=`rgba(0,0,0,0.5)`,r.innerHTML=`
		<div class="bg-white rounded shadow p-4" style="max-width:28rem; width:100%">
			<h3 class="h5 fw-semibold">
				${e?`Restart`:`Welcome`} — Set up your budget
			</h3>

			<div class="mt-3">
				<label class="form-label small">Month</label>
				<input id="onboard-month" type="month" class="form-control" />

				<label class="form-label small mt-2">Base budget</label>
				<input
					id="onboard-base"
					type="number"
					step="0.01"
					class="form-control"
					placeholder="0.00"
				/>

				${n?`
				<div class="form-check mt-3 mb-2">
					<input class="form-check-input" type="checkbox" id="onboard-keep-cats" checked />
					<label class="form-check-label small" for="onboard-keep-cats">
						Keep existing categories and limits
					</label>
				</div>
				`:``}

				<div class="mt-3">
					<div class="d-flex align-items-center justify-content-between">
						<label class="form-label small mb-0">Categories</label>
						<button id="onboard-add-cat" type="button" class="btn btn-link small text-primary">
							+ Add
						</button>
					</div>
					<div id="onboard-cat-list" class="mt-2" style="max-height:10rem; overflow:auto"></div>
				</div>

				<div class="d-flex gap-2 justify-content-end mt-3">
					<button id="onboard-skip" type="button" class="btn btn-secondary">Skip</button>
					<button id="onboard-save" type="button" class="btn btn-primary">Start</button>
				</div>
			</div>
		</div>
	`,document.body.appendChild(r);function i(e=``,t=``,n=`expense`){let r=document.createElement(`div`);r.className=`d-flex gap-2 align-items-center mb-2`,r.innerHTML=`
			<input class="form-control flex-grow-1" placeholder="Category name" value="${H(e)}" />
			<input class="form-control" style="width:6rem" placeholder="Limit" value="${H(t)}" />
			<select class="form-select" style="width:8rem">
				<option value="expense" ${n===`expense`?`selected`:``}>Expense</option>
				<option value="income" ${n===`income`?`selected`:``}>Income</option>
			</select>
			<button type="button" class="btn btn-link text-danger p-0">Remove</button>
		`;let i=r.querySelectorAll(`input,select`),a=i[1],o=i[2];function s(){o.value===`income`?(a.style.display=`none`,a.disabled=!0,a.value=``):(a.style.display=`block`,a.disabled=!1)}return o.addEventListener(`change`,s),s(),r.querySelector(`button`)?.addEventListener(`click`,()=>r.remove()),r}function a(){let e=document.getElementById(`onboard-cat-list`);e&&(e.innerHTML=``,(t.categories||[]).forEach(t=>{let n=document.createElement(`div`);n.className=`small p-2 bg-light rounded mb-2`,n.textContent=t.type===`expense`?`${t.name} - $${Number(t.limit||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})} (${t.type})`:`${t.name} (${t.type})`,e.appendChild(n)}))}let o=document.getElementById(`onboard-keep-cats`),s=document.getElementById(`onboard-cat-list`),c=document.getElementById(`onboard-add-cat`),l=document.getElementById(`onboard-skip`),u=document.getElementById(`onboard-save`),d=document.getElementById(`onboard-month`),f=document.getElementById(`onboard-base`);o?.checked&&a(),o?.addEventListener(`change`,()=>{o.checked?a():s&&(s.innerHTML=``)}),c?.addEventListener(`click`,()=>{o?.checked&&(o.checked=!1,s.innerHTML=``),s.appendChild(i())}),l?.addEventListener(`click`,()=>{r.remove()}),u?.addEventListener(`click`,async()=>{let e=d?.value||``,n=parseFloat(f?.value||``);if(!e){alert(`Please choose a month.`);return}if(Number.isNaN(n)||n<0){alert(`Base budget must be a number ≥ 0.`);return}let i=!!o?.checked,a=[];if(i)a=(t.categories||[]).map(e=>{let t={name:e.name,type:e.type};return e.type!==`income`&&(t.limit=Number(e.limit||0)),t});else{let e=Array.from(s.children).filter(e=>e.classList.contains(`d-flex`));for(let t of e){let[e,n,r]=t.querySelectorAll(`input,select`),i=(e?.value||``).trim(),o=r?.value||`expense`;if(!i){alert(`Category names cannot be empty.`);return}if(o===`expense`){let e=Number(n?.value||``);if(Number.isNaN(e)||e<0){alert(`Category limits must be numbers ≥ 0.`);return}a.push({name:i,limit:e,type:o})}else a.push({name:i,type:o})}}await D({month:e,baseBudget:n,categories:a}),I(`Saved successfully`),r.remove(),await Promise.allSettled([Promise.resolve(window.initDashboard?.()),Promise.resolve(window.initTransactions?.()),Promise.resolve(window.initSettings?.())])})}function H(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function U(){if(document.getElementById(`save-status-indicator`))return;let e=document.createElement(`div`);e.id=`save-status-indicator`,e.className=`save-status-hidden`,e.innerHTML=`
		<div class="save-status-content">
			<span class="save-status-icon"></span>
			<span class="save-status-text">Saving...</span>
		</div>
	`,document.body.appendChild(e),window.addEventListener(`appSaving`,()=>{e.className=`save-status-saving`,e.querySelector(`.save-status-text`).textContent=`Saving...`}),window.addEventListener(`appSaved`,()=>{e.className=`save-status-saved`,e.querySelector(`.save-status-text`).textContent=`Saved`,setTimeout(()=>{e.className=`save-status-hidden`},2e3)}),window.addEventListener(`appSaveFailed`,t=>{e.className=`save-status-failed`,e.querySelector(`.save-status-text`).textContent=`Failed to save`,console.error(`[Save Status] Error:`,t.detail?.error),setTimeout(()=>{e.className=`save-status-hidden`},4e3)})}function W(){let e=document.getElementById(`app-header`);e&&(e.innerHTML=L(),B())}function G(){document.getElementById(`auth-loading`)?.remove()}async function K(){await Promise.allSettled([Promise.resolve(window.initDashboard?.()),Promise.resolve(window.initTransactions?.()),Promise.resolve(window.initDebts?.()),Promise.resolve(window.initInvestments?.()),Promise.resolve(window.initSettings?.())])}async function q(){let e=null;try{e=await C(),console.log(`[App] Cloud storage initialized`)}catch(e){console.error(`[App] Cloud storage init failed:`,e)}W();let t=sessionStorage.getItem(`showOnboardingAfterRestart`);sessionStorage.removeItem(`showOnboardingAfterRestart`),e?.meta?.month?t?(console.log(`[App] User triggered restart - showing onboarding`),await V(!0)):console.log(`[App] Month already set, using existing data:`,e.meta.month):(console.log(`[App] No month set - showing onboarding for first-time setup`),await V(t)),await K()}document.addEventListener(`DOMContentLoaded`,()=>{U();let e=setTimeout(()=>{document.getElementById(`auth-loading`)&&(console.warn(`[App] Auth check timed out after 5s, redirecting to login`),window.location.href=`login.html`)},5e3);try{let t=a(async n=>{clearTimeout(e),n?(G(),console.log(`[App] User authenticated:`,n.email),t(),await q()):(console.log(`[App] No authenticated user, redirecting to login.html`),t(),window.location.href=`login.html`)})}catch(t){console.error(`[App] Fatal error during auth setup:`,t),clearTimeout(e),G(),setTimeout(()=>{window.location.href=`login.html`},1e3)}}),window.addEventListener(`appStateChanged`,async()=>{try{await K()}catch(e){console.error(`appStateChanged handler error`,e)}}),`serviceWorker`in navigator&&window.addEventListener(`load`,async()=>{try{await navigator.serviceWorker.register(`/sw.js`),console.log(`[SW] registered`)}catch(e){console.error(`[SW] registration failed:`,e)}});export{M as a,F as c,E as d,k as f,N as i,A as l,O as n,P as o,j as r,w as s,I as t,D as u};