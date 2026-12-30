import{c as e}from"./auth-ZYmSunWb.js";/* empty css                   */import{a as t,c as n,f as r,i,n as a,r as o,t as s}from"./app-O6HfdzTY.js";import{t as c}from"./debt-categories-B6L0R4SN.js";function l(e){if(!e)return``;let t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t){let e=t[1],n=t[2];return`${t[3]}-${n}-${e}`}let n=new Date(e);return Number.isNaN(n.getTime())?e:`${String(n.getDate()).padStart(2,`0`)}-${String(n.getMonth()+1).padStart(2,`0`)}-${n.getFullYear()}`}var u=!1;async function d(){await f(),await _(),await h(),await g(),await O(),m(),u||=(p(),!0)}async function f(){let e=document.getElementById(`transaction-date`);if(!e||e.tagName.toLowerCase()===`select`)return;let t=document.createElement(`select`);t.id=e.id,t.className=e.className,t.style.cssText=e.style.cssText,t.required=!0,t.innerHTML=``,e.replaceWith(t)}window.initTransactions=d;function p(){document.getElementById(`transaction-type`)?.addEventListener(`change`,async()=>{await _(),m()}),document.getElementById(`transaction-category`)?.addEventListener(`change`,v),document.getElementById(`transaction-form`)?.addEventListener(`submit`,S),document.getElementById(`clear-form`)?.addEventListener(`click`,()=>{document.getElementById(`transaction-form`)?.reset(),m()}),document.getElementById(`transaction-bank-pool`)?.addEventListener(`change`,m),document.getElementById(`transactions`)?.addEventListener(`click`,k),document.getElementById(`transaction-search`)?.addEventListener(`input`,O)}function m(){let e=document.getElementById(`transaction-type`)?.value||`expense`,t=document.getElementById(`transaction-bank-pool-wrapper`),n=document.getElementById(`transaction-bank-pool`);if(!t||!n)return;let r=e===`expense`;t.classList.toggle(`d-none`,!r),n.disabled=!r,r||(n.checked=!1)}async function h(){try{let e=await n(),t=document.getElementById(`transaction-base-month`);if(!t)return;if(e.meta?.month)try{let[n,r]=String(e.meta.month).split(`-`);t.textContent=new Date(Number(n),Math.max(0,Number(r)-1),1).toLocaleString(void 0,{month:`short`,year:`numeric`}),await g()}catch{t.textContent=e.meta.month}else t.textContent=``}catch{}}async function g(){let e=document.getElementById(`transaction-date`);if(!e)return;let t=(await n()).meta?.month||new Date().toISOString().slice(0,7),[r,i]=String(t).split(`-`),a=Math.max(0,Number(i)-1),o=new Date(Number(r),a+1,0).getDate();e.innerHTML=``;for(let t=1;t<=o;t++){let n=document.createElement(`option`);n.value=String(t).padStart(2,`0`),n.textContent=t,e.appendChild(n)}}async function _(){let e=await n(),t=document.getElementById(`transaction-category`),r=document.getElementById(`transaction-type`);if(!t)return;t.innerHTML=``;let i=r?.value||`expense`,a=e.categories.filter(e=>e.type===i);if(a.length===0){let e=document.createElement(`option`);e.value=`__no_cat__`,e.textContent=`No categories — add one`,t.appendChild(e)}else a.forEach(e=>{let n=document.createElement(`option`);n.value=e.id,n.textContent=e.name,t.appendChild(n)});let o=document.createElement(`option`);o.value=`__add_new__`,o.textContent=`+ Add new category`,t.appendChild(o)}async function v(e){let t=e.currentTarget;if(t.value!==`__add_new__`)return;let n=await y(document.getElementById(`transaction-type`)?.value||`expense`);await _(),t.value=n?n.id:Array.from(t.options).find(e=>e.value!==`__add_new__`)?.value||`__no_cat__`}async function y(t=`expense`){return new Promise(n=>{e({title:`Add category`,html:`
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
        `,saveText:`Add`,onSave:async()=>{let e=document.getElementById(`new-cat-type`);e&&(e.value=t);let r=await b({nameId:`new-cat-name`,limitId:`new-cat-limit`,typeId:`new-cat-type`});if(!r)return!1;n(await a(r))},onCancel:()=>n(null)});let r=document.getElementById(`new-cat-type`);r&&(r.value=t),x(`new-cat-type`,`new-cat-limit`)})}async function b({nameId:e,limitId:t,typeId:n}){let r=document.getElementById(e)?.value?.trim()||``,i=document.getElementById(n)?.value||`expense`;if(!r)return alert(`Category name is required.`),null;if(i===`expense`){let e=document.getElementById(t)?.value??``,n=e===``?0:parseFloat(e);return Number.isNaN(n)||n<0?(alert(`Limit must be a number ≥ 0.`),null):{name:r,type:i,limit:n}}return{name:r,type:i}}function x(e,t){setTimeout(()=>{let n=document.getElementById(e),r=document.getElementById(t);if(!n||!r)return;function i(){r.style.display=n.value===`income`?`none`:`block`}n.addEventListener(`change`,i),i()},0)}async function S(e){e.preventDefault();let t=await C();if(!t)return;let r=t.categoryId;if(!r||r===`__no_cat__`){let e=await y(t.type);if(await _(),!e)return;r=e.id}if(!r||r===`__add_new__`){alert(`Please choose or create a category.`);return}t.categoryId=r;let i=await n();if(!w(t,i))return;let a=T(t,i);if(t.type!==`expense`||t.bankPool||await E(t)){try{await o(t)}catch(e){s(`Transaction was not saved: ${e.message||e}`,{timeout:8e3});return}a&&s(a,{timeout:5e3}),document.getElementById(`transaction-form`)?.reset(),await _(),m(),await O()}}async function C(){let e=document.getElementById(`transaction-type`)?.value||`expense`,t=document.getElementById(`transaction-category`)?.value||``,r=document.getElementById(`transaction-date`)?.value||``,i=document.getElementById(`transaction-desc`)?.value||``,a=document.getElementById(`transaction-amount`)?.value||``,o=Number(a),s=e===`expense`&&!!document.getElementById(`transaction-bank-pool`)?.checked;if(Number.isNaN(o)||o<=0)return alert(`Please enter an amount greater than 0.`),null;if(!r)return alert(`Please choose a day for this transaction.`),null;let c=parseInt(r,10);return Number.isNaN(c)||c<1||c>31?(alert(`Please choose a valid day.`),null):{type:e,categoryId:t,date:`${(await n()).meta?.month||new Date().toISOString().slice(0,7)}-${String(c).padStart(2,`0`)}`,description:i,amount:o,bankPool:s}}function w(e,t){let n=t.categories.find(t=>t.id===e.categoryId);return c(n?.name)?/\[[^\]]+\]|\{[^}]+\}/.test(e.description||``)?!0:(alert(`Add the person's name in square brackets in the description, for example [Sam].`),!1):!0}function T(e,t){if(e.type!==`expense`||e.bankPool||!D(e,t))return``;let n=t.categories.find(t=>t.id===e.categoryId);if(!n||!Number.isFinite(Number(n.limit)))return``;let r=(t.transactions||[]).filter(r=>r.id!==e.id&&r.categoryId===n.id&&r.type===`expense`&&!r.bankPool&&D(r,t)).reduce((e,t)=>e+Number(t.amount||0),0)+Number(e.amount||0)-Number(n.limit);if(r<=0)return``;let i=Number(n.limit)>0?` (${Math.round(r/Number(n.limit)*100)}% over)`:``;return`${n.name} will be $${r.toFixed(2)} over its soft limit${i}; transaction saved.`}async function E(t){let i=await n(),a=i.transactions.filter(e=>e.type===`expense`&&!e.bankPool&&D(e,i)).reduce((e,t)=>e+Number(t.amount),0),o=Number(i.meta.baseBudget||0);if(a+t.amount<=o)return!0;let s=a+t.amount-o;return await new Promise(t=>{let i=`
            <div class="mb-2">
                <p class="small">
                    Total expenses would exceed Budget Base by
                    $${s.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}.
                </p>
                <p class="small text-muted">
                    Current Budget Base:
                    $${o.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                    | Current Total Expense:
                    $${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </p>

                <label class="form-label small">Do you want to increase Budget Base or cancel?</label>
                <select id="base-action" class="form-select">
                    <option value="increase">Increase base budget</option>
                    <option value="cancel">Cancel this transaction</option>
                </select>

                <div id="base-extra" class="mt-2"></div>
            </div>
        `;e({title:`Budget Base would be exceeded`,html:i,saveText:`Proceed`,onSave:async()=>{if(document.getElementById(`base-action`)?.value===`cancel`)return t(!1),!0;let e=parseFloat(document.getElementById(`base-extra-input`)?.value||`0`);if(!Number.isFinite(e)||e+.009<s)return alert(`Increase the Budget Base by at least $${s.toFixed(2)}.`),!1;let i=await n();return i.meta.baseBudget=Number(i.meta.baseBudget||0)+e,await r(i)?(t(!0),!0):(alert(`Could not save the Budget Base increase. Try again.`),!1)},onCancel:()=>t(!1)}),setTimeout(()=>{let e=document.getElementById(`base-action`),t=document.getElementById(`base-extra`);if(!e||!t)return;function n(){e.value===`increase`?t.innerHTML=`
                        <label class="form-label small">Increase base by</label>
                        <input id="base-extra-input" type="number" class="form-control" value="${s.toFixed(2)}" />
                    `:t.innerHTML=``}e.addEventListener(`change`,n),n()},0)})}function D(e,t){return!t.meta?.month||String(e.date||``).startsWith(`${t.meta.month}-`)}async function O(){let e=await n(),t=document.getElementById(`transactions`);if(!t)return;t.innerHTML=``;let r=Array.isArray(e.transactions)?e.transactions.slice():[];e.meta?.month&&(r=r.filter(t=>typeof t.date==`string`&&t.date.startsWith(e.meta.month+`-`)));let i=document.getElementById(`transaction-search`)?.value.trim().toLowerCase();if(i&&(r=r.filter(t=>{let n=e.categories.find(e=>e.id===t.categoryId),r=Number(t.amount);return[t.description,t.date,l(t.date),n?.name,t.type,t.bankPool?`bank pool`:``,Number.isFinite(r)?r.toFixed(2):t.amount,Number.isFinite(r)?`$${r.toFixed(2)}`:``].join(` `).toLowerCase().includes(i)})),r.sort((e,t)=>{let n=Date.parse(e.entryAt||``)||0,r=Date.parse(t.entryAt||``)||0;return n===r?(t.date||``).localeCompare(e.date||``)||(t.id||``).localeCompare(e.id||``):r-n}),i&&r.length===0){let e=document.createElement(`li`);e.className=`text-muted small py-2`,e.textContent=`No transactions match your search.`,t.appendChild(e)}else r.forEach(n=>{let r=e.categories.find(e=>e.id===n.categoryId),i=document.createElement(`li`);i.className=`d-flex align-items-center justify-content-between p-2 border-bottom`,i.innerHTML=`
            <div>
                <div class="small">
                    ${l(n.date)} • ${N(n.description||``)}
                </div>
                <div class="small text-muted">
                    <strong class="text-dark">${N(r?r.name:`Uncategorized`)}</strong>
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
        `,t.appendChild(i)})}async function k(e){let t=e.target.closest(`.delete-btn`);if(t){let e=t.getAttribute(`data-id`);if(confirm(`Delete this transaction?`)){try{await i(e)}catch(e){s(`Transaction was not deleted: ${e.message||e}`,{timeout:8e3});return}await O()}return}let n=e.target.closest(`.edit-btn`);n&&await A(n.getAttribute(`data-id`))}async function A(r){let i=await n(),a=i.transactions.find(e=>e.id===r);if(!a)return;let o=a.date&&a.date.split(`-`)[2]?parseInt(a.date.split(`-`)[2],10):``,c=i.meta?.month?(()=>{try{let[e,t]=String(i.meta.month).split(`-`);return new Date(Number(e),Math.max(0,Number(t)-1),1).toLocaleString(void 0,{month:`short`,year:`numeric`})}catch{return i.meta.month}})():``,l=`
        <div class="mb-3">
            <label class="form-label small">Amount</label>
            <input id="edit-t-amount" class="form-control mb-3" value="${a.amount}" />

            <label class="form-label small">Description</label>
            <input id="edit-t-desc" class="form-control mb-3" value="${N(a.description||``)}" />

            <div class="row g-2 mb-3">
                <div class="col-4">
                    <label class="form-label small">Type</label>
                    <select id="edit-t-type" class="form-select">
                        <option value="expense" ${a.type===`expense`?`selected`:``}>Expense</option>
                        <option value="income" ${a.type===`income`?`selected`:``}>Income</option>
                    </select>
                </div>
                <div class="col-8">
                    <label class="form-label small">Category</label>
                    <select id="edit-t-category" class="form-select"></select>
                </div>
            </div>

			<div id="edit-t-bank-pool-wrapper" class="form-check mb-3 ${a.type===`income`?`d-none`:``}">
				<input id="edit-t-bank-pool" class="form-check-input" type="checkbox" ${a.bankPool?`checked`:``} />
				<label class="form-check-label small" for="edit-t-bank-pool">Bank pool expense</label>
			</div>

            <label class="form-label small">Day</label>
            <div class="d-flex gap-2 align-items-center">
                <input id="edit-t-day" type="number" min="1" max="31" class="form-control" style="max-width:8rem" value="${o}" />
                <div class="small text-muted">Base: <span id="edit-base-month">${c}</span></div>
            </div>
        </div>
    `;e({title:`Edit transaction`,html:l,saveText:`Save`,onSave:async()=>{let e=await j(a.id);if(!e)return!1;let r=await n();if(!w(e,r))return!1;let i=T(e,r);if(e.type===`expense`&&!e.bankPool&&!await M(e))return!1;try{await t(a.id,e)}catch(e){return s(`Transaction was not saved: ${e.message||e}`,{timeout:8e3}),!1}i&&s(i,{timeout:5e3}),await O(),await window.initDashboard?.()}}),setTimeout(async()=>{let e=document.getElementById(`edit-t-type`),t=document.getElementById(`edit-t-category`);async function r(){let r=await n(),i=e.value,o=r.categories.filter(e=>e.type===i);t.innerHTML=``,o.forEach(e=>{let n=document.createElement(`option`);n.value=e.id,n.textContent=e.name,e.id===a.categoryId&&(n.selected=!0),t.appendChild(n)})}function i(){let t=document.getElementById(`edit-t-bank-pool-wrapper`),n=document.getElementById(`edit-t-bank-pool`),r=e?.value===`expense`;t?.classList.toggle(`d-none`,!r),n&&(n.disabled=!r,r||(n.checked=!1))}e?.addEventListener(`change`,async()=>{await r(),i()}),await r(),i()},0)}async function j(e){let t=parseFloat(document.getElementById(`edit-t-amount`)?.value||``),r=document.getElementById(`edit-t-desc`)?.value||``,i=document.getElementById(`edit-t-type`)?.value||`expense`,a=document.getElementById(`edit-t-category`)?.value||``,o=parseInt(document.getElementById(`edit-t-day`)?.value||``,10),s=i===`expense`&&!!document.getElementById(`edit-t-bank-pool`)?.checked;return Number.isNaN(t)||t<=0?(alert(`Amount must be a number greater than 0.`),null):Number.isNaN(o)||o<1||o>31?(alert(`Please enter a valid day (1-31).`),null):{id:e,amount:t,description:r,date:`${(await n()).meta?.month||new Date().toISOString().slice(0,7)}-${String(o).padStart(2,`0`)}`,type:i,categoryId:a,bankPool:s}}async function M(t){let i=await n(),a=i.transactions.filter(e=>e.type===`expense`&&!e.bankPool&&e.id!==t.id&&D(e,i)).reduce((e,t)=>e+Number(t.amount),0),o=Number(i.meta.baseBudget||0);if(a+t.amount<=o)return!0;let s=a+t.amount-o;return await new Promise(t=>{let i=`
            <div class="mb-2">
                <p class="small">
                    Total expenses would exceed Budget Base by
                    $${s.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}.
                </p>
                <p class="small text-muted">
                    Current Budget Base:
                    $${o.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                    | Current Total Expense:
                    $${a.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}
                </p>

                <label class="form-label small">Do you want to increase Budget Base or cancel?</label>
                <select id="base-action" class="form-select">
                    <option value="increase">Increase base budget</option>
                    <option value="cancel">Cancel this change</option>
                </select>

                <div id="base-extra" class="mt-2"></div>
            </div>
        `;e({title:`Budget Base would be exceeded`,html:i,saveText:`Proceed`,onSave:async()=>{if(document.getElementById(`base-action`)?.value===`cancel`)return t(!1),!0;let e=parseFloat(document.getElementById(`base-extra-input`)?.value||`0`);if(!Number.isFinite(e)||e+.009<s)return alert(`Increase the Budget Base by at least $${s.toFixed(2)}.`),!1;let i=await n();return i.meta.baseBudget=Number(i.meta.baseBudget||0)+e,await r(i)?(t(!0),!0):(alert(`Could not save the Budget Base increase. Try again.`),!1)},onCancel:()=>t(!1)}),setTimeout(()=>{let e=document.getElementById(`base-action`),t=document.getElementById(`base-extra`);if(!e||!t)return;function n(){e.value===`increase`?t.innerHTML=`
                        <label class="form-label small">Increase base by</label>
                        <input id="base-extra-input" type="number" class="form-control" value="${s.toFixed(2)}" />
                    `:t.innerHTML=``}e.addEventListener(`change`,n),n()},0)})}function N(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}