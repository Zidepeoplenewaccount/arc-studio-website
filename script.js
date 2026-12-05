(() => {
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
 const form=document.getElementById('enquiry-form');
 const status=document.getElementById('form-status');
 if(!form||!status)return;
 const endpoint=form.getAttribute('action')||'';
 const configured=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
 if(!configured){form.addEventListener('submit',e=>{e.preventDefault();status.textContent='This enquiry form is not connected yet. ARC Studio must add and test its Formspree endpoint before submissions can be delivered.';status.className='form-status form-error'});return}
 form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;const button=form.querySelector('button[type=submit]');button.disabled=true;button.textContent='Sending…';status.textContent='Sending your enquiry…';status.className='form-status';try{const response=await fetch(endpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(response.ok){form.reset();status.textContent='Thank you. Your enquiry has been sent successfully. ARC Studio will be in touch.';status.className='form-status form-success'}else{const data=await response.json().catch(()=>({}));throw new Error(data.errors?.map(x=>x.message).join(', ')||'Submission failed. Please try again or contact us on WhatsApp.')}}catch(err){status.textContent=err.message||'Something went wrong. Please try again or contact us on WhatsApp.';status.className='form-status form-error'}finally{button.disabled=false;button.innerHTML='Submit Enquiry <span>↗</span>'}})
})();