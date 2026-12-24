import{c as e}from"./auth-ZYmSunWb.js";/* empty css                   */import{a as t,d as n,i as r,n as i,r as a,s as o,t as s}from"./app-gF5oeTou.js";import{t as c}from"./debt-categories-B6L0R4SN.js";function l(e){if(!e)return``;let t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t){let e=t[1],n=t[2];return`${t[3]}-${n}-${e}`}let n=new Date(e);return Number.isNaN(n.getTime())?e:`${String(n.getDate()).padStart(2,`0`)}-${String(n.getMonth()+1).padStart(2,`0`)}-${n.getFullYear()}`}var u=!1;async function d(){await f(),await _(),await h(),await g(),await O(),m(),u||=(p(),!0)}async function f(){let e=document.getElementById(`transaction-date`);if(!e||e.tagName.toLowerCase()===`select`)return;let t=document.createElement(`select`);t.id=e.id,t.className=e.className,t.style.cssText=e.style.cssText,t.required=!0,t.innerHTML=``,e.replaceWith(t)}window.initTransactions=d;function p(){document.getElementById(`transaction-type`)?.addEventListener(`change`,async()=>{await _(),m()}),document.getElementById(`transaction-category`)?.addEventListener(`change`,v),document.getElementById(`transaction-form`)?.addEventListener(`submit`,S),document.getElementById(`clear-form`)?.addEventListener(`click`,()=>{document.getElementById(`transaction-form`)?.reset(),m()}),document.getElementById(`transaction-bank-pool`)?.addEventListener(`change`,m),document.getElementById(`transactions`)?.addEventListener(`click`,k),document.getElementById(`transaction-search`)?.addEventListener(`input`,O)}function m(){let e=document.getElementById(`transaction-type`)?.value||`expense`,t=document.getElementById(`transaction-bank-pool-wrapper`),n=document.getElementById(`transaction-bank-pool`);if(!t||!n)return;let r=e===`expense`;t.classList.toggle(`d-none`,!r),n.disabled=!r,r||(n.checked=!1)}async function h(){try{let e=await o(),t=document.getElementById(`transaction-base-month`);if(!t)return;if(e.meta?.month)try{let[n,r]=String(e.meta.month).split(`-`);t.textContent=new Date(Number(n),Math.max(0,Number(r)-1),1).toLocaleString(void 0,{month:`short`,year:`numeric`}),await g()}catch{t.textContent=e.meta.month}else t.textContent=``}catch{}}async function g(){let e=document.getElementById(`transaction-date`);if(!e)return;let t=(await o()).meta?.month||new Date().toISOString().slice(0,7),[n,r]=String(t).split(`-`),i=Math.max(0,Number(r)-1),a=new Date(Number(n),i+1,0).getDate();e.innerHTML=``;for(let t=1;t<=a;t++){let n=document.createElement(`option`);n.value=String(t).padStart(2,`0`),n.textContent=t,e.appendChild(n)}}async function _(){let e=await o(),t=document.getElementById(`transaction-category`),n=document.getElementById(`transaction-type`);if(!t)return;t.innerHTML=``;let r=n?.value||`expense`,i=e.categories.filter(e=>e.type===r);if(i.length===0){let e=document.createElement(`option`);e.value=`__no_cat__`,e.textContent=`No categories — add one`,t.appendChild(e)}else i.forEach(e=>{let n=document.createElement(`option`);n.value=e.id,n.textContent=e.name,t.appendChild(n)});let a=document.createElement(`option`);a.value=`__add_new__`,a.textContent=`+ Add new category`,t.appendChild(a)}async function v(e){let t=e.currentTarget;if(t.value!==`__add_new__`)return;let n=await y(document.getElementById(`transaction-type`)?.value||`expense`);await _(),t.value=n?n.id:Array.from(t.options).find(e=>e.value!==`__add_new__`)?.value||`__no_cat__`}async function y(t=`expense`){return new Promise(n=>{e({title:`Add category`,html:`
            <div class="mb-3">
                <input id="new-cat-name" class="form-control mb-2" placeholder="Category name" />
                <div class="d-flex gap-2">
                    <input id="new-cat-limit" class="form-control flex-grow-1" placeholder="Limit (for expense)" />
                    <select id="new-cat-type" class="form-select" style="width:10rem">
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>
                </div>
            </div>
        `,saveText:`Add`,onSave:async()=>{let e=document.getElementById(`new-cat-type`);e&&(e.value=t);let r=await b({nameId:`new-cat-name`,limitId:`new-cat-limit`,typeId:`new-cat-type`});if(!r)return!1;n(await i(r))},onCancel:()=>n(null)});let r=document.getElementById(`new-cat-type`);r&&(r.value=t),x(`new-cat-type`,`new-cat-limit`)})}async function b({nameId:e,limitId:t,typeId:n}){let r=document.getElementById(e)?.value?.trim()||``,i=document.getElementById(n)?.value||`expense`;if(!r)return alert(`Category name is required.`),null;if(i===`expense`){let e=document.getElementById(t)?.value??``,n=e===``?0:parseFloat(e);return Number.isNaN(n)||n<0?(alert(`Limit must be a number ≥ 0.`),null):{name:r,type:i,limit:n}}return{name:r,type:i}}function x(e,t){setTimeout(()=>{let n=document.getElementById(e),r=document.getElementById(t);if(!n||!r)return;function i(){r.style.display=n.value===`income`?`none`:`block`}n.addEventListener(`change`,i),i()},0)}async function S(e){e.preventDefault();let t=await C();if(!t)return;let n=t.categoryId;if(!n||n===`__no_cat__`){let e=await y(t.type);if(await _(),!e)return;n=e.id}if(!n||n===`__add_new__`){alert(`Please choose or create a category.`);return}t.categoryId=n;let r=await o();if(!w(t,r))return;let i=T(t,r);if(t.type!==`expense`||t.bankPool||await E(t)){try{await a(t)}catch(e){s(`Transaction was not saved: ${e.message||e}`,{timeout:8e3});return}i&&s(i,{timeout:5e3}),document.getElementById(`transaction-form`)?.reset(),await _(),m(),await O()}}async function C(){let e=document.getElementById(`transaction-type`)?.value||`expense`,t=document.getElementById(`transaction-category`)?.value||``,n=document.getElementById(`transaction-date`)?.value||``,r=document.getElementById(`transaction-desc`)?.value||``,i=document.getElementById(`transaction-amount`)?.value||``,a=Number(i),s=e===`expense`&&!!document.getElementById(`transaction-bank-pool`)?.checked;if(Number.isNaN(a)||a<=0)return alert(`Please enter an amount greater than 0.`),null;if(!n)return alert(`Please choose a day for this transaction.`),null;let c=parseInt(n,10);return Number.isNaN(c)||c<1||c>31?(alert(`Please choose a valid day.`),null):{type:e,categoryId:t,date:`${(await o()).meta?.month||new Date().toISOString().slice(0,7)}-${String(c).padStart(2,`0`)}`,description:r,amount:a,bankPool:s}}function w(e,t){let n=t.categories.find(t=>t.id===e.categoryId);return c(n?.name)?/\[[^\]]+\]|\{[^}]+\}/.test(e.description||``)?!0:(alert(`Add the person's name in square brackets in the description, for example [Sam].`),!1):!0}function T(e,t){if(e.type!==`expense`||e.bankPool||!D(e,t))return``;let n=t.categories.find(t=>t.id===e.categoryId);if(!n||!Number.isFinite(Number(n.limit)))return``;let r=(t.transactions||[]).filter(r=>r.id!==e.id&&r.categoryId===n.id&&r.type===`expense`&&!r.bankPool&&D(r,t)).reduce((e,t)=>e+Number(t.amount||0),0)+Number(e.amount||0)-Number(n.limit);if(r<=0)return``;let i=Number(n.limit)>0?` (${Math.round(r/Number(n.limit)*100)}% over)`:``;return`${n.name} will be $${r.toFixed(2)} over its soft limit${i}; transaction saved.`}async function E(t){let r=await o(),i=r.transactions.filter(e=>e.type===`expense`&&!e.bankPool&&D(e,r)).reduce((e,t)=>e+Number(t.amount),0),a=Number(r.meta.baseBudget||0);if(i+t.amount<=a)return!0;let s=i+t.amount-a;return await new Promise(t=>{let r=`
            <div class="mb-2">
                <p class="small">
                    Total expenses would exceed Budget Base by
                    $${s.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}.
                </p>
                <p class="small text-muted">
                    Current Budget Base:
                    $${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                    | Current Total Expense:
                    $${i.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </p>

                <label class="form-label small">Do you want to increase Budget Base or cancel?</label>
                <select id="base-action" class="form-select">
                    <option value="increase">Increase base budget</option>
                    <option value="cancel">Cancel this transaction</option>
                </select>

                <div id="base-extra" class="mt-2"></div>
            </div>
        `;e({title:`Budget Base would be exceeded`,html:r,saveText:`Proceed`,onSave:async()=>{if(document.getElementById(`base-action`)?.value===`cancel`)return t(!1),!0;let e=parseFloat(document.getElementById(`base-extra-input`)?.value||`0`);if(!Number.isFinite(e)||e+.009<s)return alert(`Increase the Budget Base by at least $${s.toFixed(2)}.`),!1;let r=await o();return r.meta.baseBudget=Number(r.meta.baseBudget||0)+e,await n(r)?(t(!0),!0):(alert(`Could not save the Budget Base increase. Try again.`),!1)},onCancel:()=>t(!1)}),setTimeout(()=>{let e=document.getElementById(`base-action`),t=document.getElementById(`base-extra`);if(!e||!t)return;function n(){e.value===`increase`?t.innerHTML=`
                        <label class="form-label small">Increase base by</label>
                        <input id="base-extra-input" type="number" class="form-control" value="${s.toFixed(2)}" />
                    `:t.innerHTML=``}e.addEventListener(`change`,n),n()},0)})}function D(e,t){return!t.meta?.month||String(e.date||``).startsWith(`${t.meta.month}-`)}async function O(){let e=await o(),t=document.getElementById(`transactions`);if(!t)return;t.innerHTML=``;let n=Array.isArray(e.transactions)?e.transactions.slice():[];e.meta?.month&&(n=n.filter(t=>typeof t.date==`string`&&t.date.startsWith(e.meta.month+`-`)));let r=document.getElementById(`transaction-search`)?.value.trim().toLowerCase();if(r&&(n=n.filter(t=>{let n=e.categories.find(e=>e.id===t.categoryId),i=Number(t.amount);return[t.description,t.date,l(t.date),n?.name,t.type,t.bankPool?`bank pool`:``,Number.isFinite(i)?i.toFixed(2):t.amount,Number.isFinite(i)?`$${i.toFixed(2)}`:``].join(` `).toLowerCase().includes(r)})),n.sort((e,t)=>(t.date||``).localeCompare(e.date||``)),r&&n.length===0){let e=document.createElement(`li`);e.className=`text-muted small py-2`,e.textContent=`No transactions match your search.`,t.appendChild(e)}else n.forEach(n=>{let r=e.categories.find(e=>e.id===n.categoryId),i=document.createElement(`li`);i.className=`d-flex align-items-center justify-content-between p-2 border-bottom`,i.innerHTML=`
            <div>
                <div class="small">
                    ${l(n.date)} • ${N(n.description||``)}
                </div>
                <div class="small text-muted">
                    ${N(r?r.name:`Uncategorized`)}
					${n.bankPool?` · Bank pool`:``}
                </div>
            </div>
            <div class="d-flex align-items-center gap-2">
                <div class="fw-semibold ${n.type===`income`?`text-success`:`text-danger`}">
                    ${n.type===`income`?`+`:`-`}$${Number(n.amount).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </div>
                <button data-id="${n.id}" class="btn btn-link btn-sm p-0 text-primary edit-btn">Edit</button>
                <button data-id="${n.id}" class="btn btn-link btn-sm p-0 text-danger delete-btn">Delete</button>
            </div>
        `,t.appendChild(i)})}async function k(e){let t=e.target.closest(`.delete-btn`);if(t){let e=t.getAttribute(`data-id`);if(confirm(`Delete this transaction?`)){try{await r(e)}catch(e){s(`Transaction was not deleted: ${e.message||e}`,{timeout:8e3});return}await O()}return}let n=e.target.closest(`.edit-btn`);n&&await A(n.getAttribute(`data-id`))}async function A(n){let r=await o(),i=r.transactions.find(e=>e.id===n);if(!i)return;let a=i.date&&i.date.split(`-`)[2]?parseInt(i.date.split(`-`)[2],10):``,c=r.meta?.month?(()=>{try{let[e,t]=String(r.meta.month).split(`-`);return new Date(Number(e),Math.max(0,Number(t)-1),1).toLocaleString(void 0,{month:`short`,year:`numeric`})}catch{return r.meta.month}})():``,l=`
        <div class="mb-3">
            <label class="form-label small">Amount</label>
            <input id="edit-t-amount" class="form-control mb-3" value="${i.amount}" />

            <label class="form-label small">Description</label>
            <input id="edit-t-desc" class="form-control mb-3" value="${N(i.description||``)}" />

            <div class="row g-2 mb-3">
                <div class="col-4">
                    <label class="form-label small">Type</label>
                    <select id="edit-t-type" class="form-select">
                        <option value="expense" ${i.type===`expense`?`selected`:``}>Expense</option>
                        <option value="income" ${i.type===`income`?`selected`:``}>Income</option>
                    </select>
                </div>
                <div class="col-8">
                    <label class="form-label small">Category</label>
                    <select id="edit-t-category" class="form-select"></select>
                </div>
            </div>

			<div id="edit-t-bank-pool-wrapper" class="form-check mb-3 ${i.type===`income`?`d-none`:``}">
				<input id="edit-t-bank-pool" class="form-check-input" type="checkbox" ${i.bankPool?`checked`:``} />
				<label class="form-check-label small" for="edit-t-bank-pool">Bank pool expense</label>
			</div>

            <label class="form-label small">Day</label>
            <div class="d-flex gap-2 align-items-center">
                <input id="edit-t-day" type="number" min="1" max="31" class="form-control" style="max-width:8rem" value="${a}" />
                <div class="small text-muted">Base: <span id="edit-base-month">${c}</span></div>
            </div>
        </div>
    `;e({title:`Edit transaction`,html:l,saveText:`Save`,onSave:async()=>{let e=await j(i.id);if(!e)return!1;let n=await o();if(!w(e,n))return!1;let r=T(e,n);if(e.type===`expense`&&!e.bankPool&&!await M(e))return!1;try{await t(i.id,e)}catch(e){return s(`Transaction was not saved: ${e.message||e}`,{timeout:8e3}),!1}r&&s(r,{timeout:5e3}),await O(),await window.initDashboard?.()}}),setTimeout(async()=>{let e=document.getElementById(`edit-t-type`),t=document.getElementById(`edit-t-category`);async function n(){let n=await o(),r=e.value,a=n.categories.filter(e=>e.type===r);t.innerHTML=``,a.forEach(e=>{let n=document.createElement(`option`);n.value=e.id,n.textContent=e.name,e.id===i.categoryId&&(n.selected=!0),t.appendChild(n)})}function r(){let t=document.getElementById(`edit-t-bank-pool-wrapper`),n=document.getElementById(`edit-t-bank-pool`),r=e?.value===`expense`;t?.classList.toggle(`d-none`,!r),n&&(n.disabled=!r,r||(n.checked=!1))}e?.addEventListener(`change`,async()=>{await n(),r()}),await n(),r()},0)}async function j(e){let t=parseFloat(document.getElementById(`edit-t-amount`)?.value||``),n=document.getElementById(`edit-t-desc`)?.value||``,r=document.getElementById(`edit-t-type`)?.value||`expense`,i=document.getElementById(`edit-t-category`)?.value||``,a=parseInt(document.getElementById(`edit-t-day`)?.value||``,10),s=r===`expense`&&!!document.getElementById(`edit-t-bank-pool`)?.checked;return Number.isNaN(t)||t<=0?(alert(`Amount must be a number greater than 0.`),null):Number.isNaN(a)||a<1||a>31?(alert(`Please enter a valid day (1-31).`),null):{id:e,amount:t,description:n,date:`${(await o()).meta?.month||new Date().toISOString().slice(0,7)}-${String(a).padStart(2,`0`)}`,type:r,categoryId:i,bankPool:s}}async function M(t){let r=await o(),i=r.transactions.filter(e=>e.type===`expense`&&!e.bankPool&&e.id!==t.id&&D(e,r)).reduce((e,t)=>e+Number(t.amount),0),a=Number(r.meta.baseBudget||0);if(i+t.amount<=a)return!0;let s=i+t.amount-a;return await new Promise(t=>{let r=`
            <div class="mb-2">
                <p class="small">
                    Total expenses would exceed Budget Base by
                    $${s.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}.
                </p>
                <p class="small text-muted">
                    Current Budget Base:
                    $${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                    | Current Total Expense:
                    $${i.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </p>

                <label class="form-label small">Do you want to increase Budget Base or cancel?</label>
                <select id="base-action" class="form-select">
                    <option value="increase">Increase base budget</option>
                    <option value="cancel">Cancel this change</option>
                </select>

                <div id="base-extra" class="mt-2"></div>
            </div>
        `;e({title:`Budget Base would be exceeded`,html:r,saveText:`Proceed`,onSave:async()=>{if(document.getElementById(`base-action`)?.value===`cancel`)return t(!1),!0;let e=parseFloat(document.getElementById(`base-extra-input`)?.value||`0`);if(!Number.isFinite(e)||e+.009<s)return alert(`Increase the Budget Base by at least $${s.toFixed(2)}.`),!1;let r=await o();return r.meta.baseBudget=Number(r.meta.baseBudget||0)+e,await n(r)?(t(!0),!0):(alert(`Could not save the Budget Base increase. Try again.`),!1)},onCancel:()=>t(!1)}),setTimeout(()=>{let e=document.getElementById(`base-action`),t=document.getElementById(`base-extra`);if(!e||!t)return;function n(){e.value===`increase`?t.innerHTML=`
                        <label class="form-label small">Increase base by</label>
                        <input id="base-extra-input" type="number" class="form-control" value="${s.toFixed(2)}" />
                    `:t.innerHTML=``}e.addEventListener(`change`,n),n()},0)})}function N(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}