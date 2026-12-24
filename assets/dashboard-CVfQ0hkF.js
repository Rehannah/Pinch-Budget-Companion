import{c as e}from"./auth-ZYmSunWb.js";/* empty css                   */import{d as t,f as n,l as r,n as i,s as a}from"./app-gF5oeTou.js";var o=!1,s=`all`,c=``,l=`name`,u=null;async function d(){let e=await a();u=e,S(e),o||=(f(),!0)}window.initDashboard=d;function f(){document.getElementById(`add-category-btn`)?.addEventListener(`click`,v),document.getElementById(`edit-base`)?.addEventListener(`click`,async()=>{await g(await a())}),document.getElementById(`edit-month`)?.addEventListener(`click`,async()=>{await _(await a())}),document.getElementById(`category-list`)?.addEventListener(`click`,m),document.getElementById(`category-filter`)?.addEventListener(`change`,async e=>{s=e.target.value||`all`,k(u||await a())}),document.getElementById(`category-sort`)?.addEventListener(`change`,async e=>{l=e.target.value||`highest`,k(u||await a())}),document.getElementById(`category-search`)?.addEventListener(`input`,async e=>{c=e.target.value||``,k(u||await a())}),document.getElementById(`category-search-reset`)?.addEventListener(`click`,async()=>{c=``;let e=document.getElementById(`category-search`);e&&(e.value=``),k(u||await a())}),document.addEventListener(`click`,p)}async function p(e){let t=e.target.closest(`#income-category-list button[data-action]`);t&&await h({id:t.getAttribute(`data-id`),action:t.getAttribute(`data-action`)})}async function m(e){let t=e.target.closest(`button[data-action]`);t&&await h({id:t.getAttribute(`data-id`),action:t.getAttribute(`data-action`)})}async function h({id:e,action:t}){if(t===`delete`)confirm(`Delete this category? This will not remove transactions.`)&&(await r(e),await d());else if(t===`edit`){let t=(await a()).categories.find(t=>t.id===e);if(!t)return;await y(t)}}async function g(n){let r=`
        <div class="mb-3">
            <label class="form-label small">Base Budget</label>
            <input
                id="modal-base"
                type="number"
                step="1.00"
                class="form-control"
                value="${Number(n.meta.baseBudget||0).toFixed(2)}"
            />
        </div>
    `;e({title:`Edit Budget Base`,html:r,saveText:`Save`,onSave:async()=>{let e=parseFloat(document.getElementById(`modal-base`).value);if(Number.isNaN(e)||e<0)return alert(`Budget must be a number ≥ 0.`),!1;let r={...n,meta:{...n.meta,baseBudget:e}};await t(r),await d();try{await window.initTransactions?.()}catch(e){console.warn(`initTransactions failed after base edit`,e)}}})}async function _(n){let r=`
        <div class="mb-3">
            <label class="form-label small">Month (MM-YYYY)</label>
            <input
                id="modal-month"
                type="text"
                class="form-control"
                placeholder="e.g. 01-2025"
                value="${n.meta?.month&&String(n.meta.month).includes(`-`)?(()=>{let[e,t]=String(n.meta.month).split(`-`);return`${t}-${e}`})():``}"
            />
        </div>
    `;e({title:`Edit Month`,html:r,saveText:`Save`,onSave:async()=>{let e=document.getElementById(`modal-month`).value.trim(),r=e.match(/^(0[1-9]|1[0-2])-(\d{4})$/);if(!e||!r)return alert(`Month must be in MM-YYYY format (e.g. 01-2025).`),!1;let[,i,a]=r,o=`${a}-${i}`,s=Array.isArray(n.transactions)?n.transactions.map(e=>{let t=String(e.date||``).split(`-`),n=t.length>=3?t[2]:`01`;return{...e,date:`${o}-${String(n).padStart(2,`0`)}`}}):[],c={...n,meta:{...n.meta,month:o},transactions:s};await t(c),await d()}})}async function v(){e({title:`Add category`,html:`
        <div class="mb-3">
            <input id="modal-cat-name" class="form-control mb-2" placeholder="Category name" />
            <div class="d-flex gap-2">
                <input id="modal-cat-limit" class="form-control flex-grow-1" placeholder="Limit" />
                <select id="modal-cat-type" class="form-select" style="width:10rem">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
        </div>
    `,onSave:async()=>{let e=await b({nameId:`modal-cat-name`,limitId:`modal-cat-limit`,typeId:`modal-cat-type`});if(!e)return!1;await i(e),await d()}}),x(`modal-cat-type`,`modal-cat-limit`)}async function y(t){let r=`
        <div class="mb-3">
            <input
                id="edit-cat-name"
                class="form-control mb-2"
                value="${P(t.name)}"
            />
            <div class="d-flex gap-2">
                <input
                    id="edit-cat-limit"
                    class="form-control flex-grow-1"
                    value="${t.limit==null?``:t.limit}"
                />
                <select id="edit-cat-type" class="form-select" style="width:10rem">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
        </div>
    `;e({title:`Edit category`,html:r,onSave:async()=>{let e=await b({nameId:`edit-cat-name`,limitId:`edit-cat-limit`,typeId:`edit-cat-type`});if(!e)return!1;await n(t.id,e),await d()}});let i=document.getElementById(`edit-cat-type`);i&&(i.value=t.type||`expense`),x(`edit-cat-type`,`edit-cat-limit`)}async function b({nameId:e,limitId:t,typeId:n}){let r=document.getElementById(e)?.value?.trim()||`Unnamed`,i=document.getElementById(n)?.value||`expense`;if(i===`expense`){let e=document.getElementById(t)?.value??``,n=e===``?0:parseFloat(e);return Number.isNaN(n)||n<0?(alert(`Limit must be a number ≥ 0.`),null):{name:r,type:i,limit:n}}return{name:r,type:i}}function x(e,t){setTimeout(()=>{let n=document.getElementById(e),r=document.getElementById(t);if(!n||!r)return;function i(){r.style.display=n.value===`income`?`none`:`block`}n.addEventListener(`change`,i),i()},0)}function S(e){C(e),w(e),T(e),k(e)}function C(e){let t=`Unnamed month`;if(e.meta?.month)try{let n=String(e.meta.month).split(`-`);if(n.length===2){let e=Number(n[0]),r=Number(n[1]);t=new Date(e,Math.max(0,r-1),1).toLocaleString(void 0,{month:`long`,year:`numeric`})}else t=e.meta.month}catch{t=e.meta.month}document.getElementById(`month-label`).textContent=t,document.getElementById(`budget-base`).textContent=`Base Budget: $${Number(e.meta.baseBudget||0).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`}function w(e){let t=E(e),n=t.filter(e=>e.type===`income`).reduce((e,t)=>e+Number(t.amount),0),r=t.filter(e=>e.type===`expense`&&!e.bankPool).reduce((e,t)=>e+Number(t.amount),0),i=t.filter(e=>e.type===`expense`&&e.bankPool).reduce((e,t)=>e+Number(t.amount),0),a=Number(e.meta.baseBudget||0)-r;document.getElementById(`summary-cards`).innerHTML=`
        <div class="col">
            <div class="card text-center p-3">
                <div class="small text-muted">Income</div>
                <div class="h5 fw-semibold text-success">$${n.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
            </div>
        </div>
        <div class="col">
            <div class="card text-center p-3">
                <div class="small text-muted">Expenses</div>
                <div class="h5 fw-semibold text-danger">$${r.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
            </div>
        </div>
        <div class="col">
            <div class="card text-center p-3">
                <div class="small text-muted">Savings this month</div>
                <div class="h5 fw-semibold ${a<0?`text-danger`:``}">$${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
            </div>
        </div>
        <div class="col">
            <div class="card text-center p-3">
                <div class="small text-muted">Bank pool spending</div>
                <div class="h5 fw-semibold">$${i.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
            </div>
        </div>
    `}function T(e){let t=E(e).filter(e=>e.type===`expense`&&!e.bankPool).reduce((e,t)=>e+Number(t.amount),0),n=Number(e.meta.baseBudget||0),r=n>0?Math.round(t/n*100):0,i=document.getElementById(`spend-bar`),a=document.getElementById(`spend-percent`);i&&(i.style.width=`${Math.min(100,r)}%`,i.classList.toggle(`bg-danger`,r>100),i.classList.toggle(`bg-success`,r<=100)),a&&(a.textContent=`${r}% of Budget Base spent`)}function E(e){let t=Array.isArray(e.transactions)?e.transactions:[];return e.meta?.month?t.filter(t=>String(t.date||``).startsWith(`${e.meta.month}-`)):t}function D(e,t){return E(t).filter(t=>t.categoryId===e.id&&t.type===e.type&&(e.type===`income`||!t.bankPool)).reduce((e,t)=>e+Number(t.amount),0)}function O(e,t){let n=String(c||``).trim().toLowerCase(),r=e.filter(e=>s===`income`?e.type===`income`:s!==`expense`||e.type!==`income`).filter(e=>!n||String(e.name||``).toLowerCase().includes(n));return l===`name`?r.sort((e,t)=>String(e.name||``).localeCompare(String(t.name||``))):r.map(e=>({category:e,amount:D(e,t)})).sort((e,t)=>l===`lowest`?e.amount-t.amount||String(e.category.name||``).localeCompare(String(t.category.name||``)):t.amount-e.amount||String(e.category.name||``).localeCompare(String(t.category.name||``))).map(e=>e.category)}function k(e){let t=document.getElementById(`category-list`);if(!t)return;t.innerHTML=``,document.getElementById(`income-category-list`)?.remove(),N();let n=O((e.categories||[]).filter(e=>e.type===`income`),e),r=O((e.categories||[]).filter(e=>e.type!==`income`),e);!n.length&&!r.length?t.innerHTML=`<li class="text-muted py-4">No categories match your filter or search.</li>`:(n.length&&A(n,e),r.length&&n.length&&M(t),j(r,e,t))}function A(e,t){let n=document.getElementById(`category-list`);if(!n?.parentElement)return;let r=document.createElement(`div`);r.id=`income-category-list`,r.className=`mt-3 mb-4`;let i=document.createElement(`h3`);i.className=`small fw-semibold`,i.textContent=`Income`,r.appendChild(i);let a=document.createElement(`div`);a.className=`mt-3 w-100`,e.forEach(e=>{let n=E(t).filter(t=>t.categoryId===e.id&&t.type===`income`).reduce((e,t)=>e+Number(t.amount),0),r=document.createElement(`div`);r.className=`d-flex justify-content-between align-items-center py-2 border-bottom`,r.innerHTML=`
            <div>
                <div class="fw-medium">${P(e.name)}</div>
                <div class="small text-muted">
                    Earned: $${n.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </div>
            </div>
            <div class="d-flex gap-2">
                <button data-action="edit" data-id="${e.id}" class="btn btn-link btn-sm text-primary p-0">Edit</button>
                <button data-action="delete" data-id="${e.id}" class="btn btn-link btn-sm text-danger p-0">Delete</button>
            </div>
        `,a.appendChild(r)}),r.appendChild(a),n.parentElement.insertBefore(r,n)}function j(e,t,n){e.forEach(e=>{let r=E(t).filter(t=>t.categoryId===e.id&&t.type===`expense`&&!t.bankPool).reduce((e,t)=>e+Number(t.amount),0),i=Number(e.limit??0),a=Math.max(0,r-i),o=i>0?Math.round(a/i*100):0,s=i>0?` (${o}%)`:``,c=i>0?Math.round(r/i*100):r>0?100:0,l=i-r,u=document.createElement(`li`);u.className=`py-3`,u.innerHTML=`
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <div class="fw-medium">${P(e.name)}</div>
                    <div class="small text-muted">
                        Spent: $${r.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                        | Limit: $${i.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
						${l>=0?`| Remaining: $${l.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`:``}
                    </div>
                </div>
                <div class="small text-end">
					${a>0?`<div class="fw-semibold text-danger">Over by $${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}${s}</div>`:`<div class="fw-semibold text-muted">On track</div>`}
                </div>
            </div>
				<div class="w-100 bg-light rounded mt-2 overflow-hidden" style="height:0.5rem;">
					<div class="h-100 ${a>0?`bg-danger`:`bg-success`}" style="width:${Math.min(100,c)}%"></div>
				</div>
            <div class="d-flex align-items-center gap-2 mt-2">
                <button data-action="edit" data-id="${e.id}" class="btn btn-link btn-sm text-primary p-0">Edit</button>
                <button data-action="delete" data-id="${e.id}" class="btn btn-link btn-sm text-danger p-0">Delete</button>
            </div>
        `,n.appendChild(u)})}function M(e){let t=document.createElement(`h3`);t.id=`expense-category-header`,t.className=`small fw-semibold mt-4`,t.textContent=`Expenses`,e.parentElement?.insertBefore(t,e)}function N(){document.getElementById(`expense-category-header`)?.remove()}function P(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}