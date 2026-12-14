(() => {
 const sheets = document.querySelectorAll('[data-sheet]');
 const subjects = document.querySelectorAll('.kinds a');
 const destination = document.querySelector('.focus-link');
 function display(item) {
   for (const link of subjects) link.classList.toggle('chosen',link === item);
   for (const art of sheets) art.hidden = art.dataset.sheet !== item.dataset.key;
   destination.href = item.href;
   destination.querySelector('span').textContent = item.dataset.task;
 }
 if (destination) {
   for (const item of subjects) {
     item.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse') display(item)});
     item.addEventListener('focus',()=>display(item));
   }
   display(subjects[0]);
   return;
 }
 const dialog = document.querySelector('#letter');
 if (!dialog?.showModal) return;
 const trigger = document.querySelector('#compose');
 const reason = dialog.querySelector('select');
 const hint = dialog.querySelector('#hint');
 const text = dialog.querySelector('textarea');
 const email = dialog.querySelector('b').textContent;
 const area = dialog.querySelector('h2').textContent;
 const status = dialog.querySelector('#message');
 const draftLink = dialog.querySelector('#mail');
 const subject = ()=>area+' · '+reason.value;
 const body = ()=>text.value.trim() || 'Hola, me gustaría consultar con el área de '+area+' el siguiente tema: '+reason.value.toLowerCase()+'.\n\n';
 function update() {
   hint.textContent = reason.selectedOptions[0].dataset.hint;
   draftLink.href='mailto:'+email+'?subject='+encodeURIComponent(subject())+'&body='+encodeURIComponent(body());
   status.textContent='';
 }
 function open() {
   update();
   dialog.showModal();
   reason.focus({preventScroll:true});
 }
 trigger.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();open()}});
 reason.onchange=update;
 text.oninput=update;
 dialog.querySelector('#copyLetter').onclick=async()=>{
   try {
     await navigator.clipboard.writeText('Para: '+email+'\nAsunto: '+subject()+'\n\n'+body());
     status.textContent='Borrador copiado. Pégalo en tu aplicación de correo.';
   } catch {
     text.focus();text.select();
     status.textContent='No se ha podido copiar. Selecciona y copia el mensaje manualmente.';
   }
 };
 dialog.addEventListener('click',e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
 });
 const query=new URLSearchParams(location.search);
 const selected=Number(query.get('consulta'));
 if(Number.isInteger(selected)&&selected>0&&selected<=reason.options.length){
   reason.selectedIndex=selected-1;
   history.replaceState(null,'',location.pathname);
   open();
 }
})();
