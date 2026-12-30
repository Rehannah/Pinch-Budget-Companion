import{c as e,i as t,t as n}from"./auth-ZYmSunWb.js";/* empty css                   */import{c as r,d as i,l as a,o,s,t as c}from"./app-O6HfdzTY.js";var l=!1;async function u(){l||=(d(),!0)}window.initSettings=u;function d(){document.getElementById(`restart-app`)?.addEventListener(`click`,p),document.getElementById(`export-data`)?.addEventListener(`click`,g),document.getElementById(`export-excel-data`)?.addEventListener(`click`,_),document.getElementById(`import-data`)?.addEventListener(`click`,v),document.getElementById(`reset-password`)?.addEventListener(`click`,f)}function f(){let r=n()?.email?.trim();r?e({title:`Reset password`,html:`<p>Send a password reset link to <strong>${y(r)}</strong>?</p>`,saveText:`Send reset email`,onSave:async()=>{let e=await t(r);return e.success?(c(`Password reset email sent. Please check your inbox.`),!0):(alert(`Unable to send reset email: ${e.error}`),!1)}}):c(`Unable to find an email address for your account.`,{timeout:8e3})}async function p(){e({title:`Restart for new month`,html:`
        <div class="mb-3">
            <label class="form-label small">New month</label>
            <input id="restart-month" type="month" class="form-control" />
        </div>

        <div class="mb-3">
            <label class="form-label small">Base budget</label>
            <input
                id="restart-base"
                type="number"
                step="0.01"
                class="form-control"
                placeholder="0.00"
            />
        </div>

        <div class="form-check mb-2">
            <input id="restart-keep-cats" class="form-check-input" type="checkbox" />
            <label class="form-check-label" for="restart-keep-cats">
                Keep existing categories for next month
            </label>
        </div>

        <div class="small text-muted mb-3">
			Transactions for the month are cleared. Categories and limits are optional to carry forward. Investment settings and debt opening balances are retained.
        </div>
    `,saveText:`Restart`,onSave:async()=>{let e=m();return e?await h(e):!1}})}function m(){let e=document.getElementById(`restart-month`)?.value||null,t=parseFloat(document.getElementById(`restart-base`)?.value||`0`),n=!!document.getElementById(`restart-keep-cats`)?.checked;return e?Number.isNaN(t)||t<0?(alert(`Base budget must be a number ≥ 0.`),null):{month:e,baseBudget:t,keepCategories:n}:(alert(`Please choose a month to continue.`),null)}async function h({month:e,baseBudget:t,keepCategories:n}){let a=await r(),o=n?a.categories.map(e=>{let t={name:e.name,type:e.type};return e.type!==`income`&&(t.limit=e.limit),t}):[];return await i({month:e,baseBudget:t,categories:o}),c(`Restart complete — new month set.`),setTimeout(()=>{window.location.href=`dashboard.html`},400),!0}async function g(){let e=await o(),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`pinch-budget-data.json`,r.click(),URL.revokeObjectURL(n),c(`Backup exported successfully.`)}async function _(){let e=await s(),t=new Blob([`﻿`,e],{type:`text/csv;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`pinch-transactions.csv`,r.click(),URL.revokeObjectURL(n),c(`CSV exported for Excel.`)}function v(){let e=document.createElement(`input`);e.type=`file`,e.accept=`.json`,e.addEventListener(`change`,async e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=async e=>{let t=e.target?.result;await a(t)?(c(`Data imported successfully. Refreshing...`),setTimeout(()=>window.location.reload(),1e3)):alert(`Failed to import data. Please check the file format.`)},n.readAsText(t)}),e.click()}function y(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}