(() => {
 const sheets = document.querySelectorAll('[data-sheet]');
 const subjects = document.querySelectorAll('.kinds a');
 const destination = document.querySelector('.focus-link');
 function display(item) {
   for (const link of subjects) link.classList.toggle('chosen',link === item);
   for (const art of sheets) art.hidden = art.dataset.sheet !== item.dataset.key;
   const action = new URL(item.href);
   action.searchParams.set('consulta','1');
   destination.href = action.href;
   destination.querySelector('span').textContent = item.dataset.task;
 }
 if (destination) {
   // Al cruzar otras filas camino del cartel, conservar la consulta elegida.
   const list=document.querySelector('.kinds');
   let lastX, pending;
   function cancelPreview(){
     clearTimeout(pending);
     lastX=undefined;
   }
   list.addEventListener('pointerleave',cancelPreview);
   list.addEventListener('pointermove',event=>{
     if(event.pointerType!=='mouse'||!destination.offsetWidth)return;
     const item=event.target.closest('a');
     const headingRight=event.clientX>lastX;
     lastX=event.clientX;
     clearTimeout(pending);
     if(!item||item.classList.contains('chosen'))return;
     if(headingRight)pending=setTimeout(()=>display(item),150);
     else display(item);
   });
   for(const item of subjects){
     item.addEventListener('focus',()=>{
       cancelPreview();
       display(item);
     });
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
 const subject = ()=>area+', '+reason.value;
 const start=dialog.querySelector('#start');
 const drafts=new Map();
 const copy=dialog.querySelector('#copyLetter');
 let revision=0;
 const body=()=>text.value.trim()||'Hola, Dele:\n\n';
 function update() {
   drafts.set(reason.value,text.value);
   revision++;
   copy.hidden=!text.value.trim();
   start.hidden=!copy.hidden;
   dialog.querySelector('#incomplete').hidden=!/\[[^\]]+\]/.test(text.value);
   if(hint.textContent!==reason.selectedOptions[0].dataset.hint){
     hint.textContent=reason.selectedOptions[0].dataset.hint;
     text.placeholder=hint.textContent;
   }
   draftLink.href='mailto:'+email+'?subject='+encodeURIComponent(subject())+'&body='+encodeURIComponent(body());
   status.textContent='';
 }
 // Con el teclado abierto la altura visible puede ser menor que la del diálogo.
 const viewport=window.visualViewport;
 function fitLetter(){
   if(!viewport||viewport.scale!==1||!dialog.open)return;
   const height=Math.round(viewport.height);
   dialog.style.setProperty('--visible',height+'px');
   dialog.style.top=viewport.offsetTop+'px';
   if(document.activeElement!==text)return;
   const frame=dialog.getBoundingClientRect();
   const field=text.getBoundingClientRect();
   if(field.bottom>frame.bottom-8||field.top<frame.top+8){
     dialog.scrollTop+=field.top-frame.top-Math.max(8,Math.min(52,frame.height-field.height-12));
   }
 }
 const actionLabel=trigger.lastChild;
 const defaultLabel=actionLabel.textContent;
 let opener=trigger;
 const resume=()=>reason.selectedIndex>0&&text.value.trim()!=='';
 dialog.addEventListener('close',()=>{
   if(dialog.open)return;
   viewport?.removeEventListener('resize',fitLetter);
   viewport?.removeEventListener('scroll',fitLetter);
   actionLabel.textContent=resume()?' Retomar borrador':defaultLabel;
   opener.focus({preventScroll:true});
 });
 function restore(){
   text.value=drafts.get(reason.value)||'';
   update();
 }
 function open(index,source=trigger) {
   opener=source;
   reason.selectedIndex=index;
   restore();
   dialog.showModal();
   dialog.scrollTop=0;
   reason.focus({preventScroll:true});
   fitLetter();
   viewport?.addEventListener('resize',fitLetter);
   viewport?.addEventListener('scroll',fitLetter);
 }
 function bind(link,getIndex){
   link.setAttribute('aria-haspopup','dialog');
   link.addEventListener('click',e=>{
     if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
     open(getIndex(),link);
   });
 }
 bind(trigger,()=>resume()?reason.selectedIndex:0);
 // Las consultas de la misma área comparten los borradores sin recargar la página.
 for(const link of document.querySelectorAll('.inline-note[href]')){
   const url=new URL(link.href);
   const index=Number(url.searchParams.get('consulta'))-1;
   if(url.origin===location.origin&&url.pathname===location.pathname&&reason.options[index]){
     bind(link,()=>index);
   }
 }
 // El buscador genera sus enlaces después de cargar la página.
 document.querySelector('#results')?.addEventListener('click',e=>{
   const link=e.target.closest('a');
   if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   if(link.origin!==location.origin||link.pathname!==location.pathname)return;
   const index=Number(new URL(link.href).searchParams.get('consulta'))-1;
   if(!reason.options[index])return;
   e.preventDefault();
   open(index,document.querySelector('#find'));
 });
 reason.onchange=restore;
 start.onclick=()=>{
   if(text.value.trim())return;
   text.value='Hola, Dele:\n\n'+reason.selectedOptions[0].dataset.start+'\n\n¡Gracias!';
   update();
   text.focus();
   const field=text.value.match(/\[[^\]]+\]/);
   if(field)text.setSelectionRange(field.index,field.index+field[0].length);
   else text.setSelectionRange(text.value.length,text.value.length);
   if(!field)text.scrollTop=text.scrollHeight;
 };
 text.oninput=update;
 copy.onclick=async()=>{
   if(!text.value.trim())return;
   const requested=++revision;
   status.textContent='';
   try {
     await navigator.clipboard.writeText('Para: '+email+'\nAsunto: '+subject()+'\n\n'+body());
     if(dialog.open&&requested===revision)status.textContent='Borrador copiado.';
   } catch {
     if(!dialog.open||requested!==revision)return;
     text.focus();text.select();
     status.textContent='Copia el texto seleccionado.';
   }
 };
 dialog.addEventListener('click',e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
 });
 const query=new URLSearchParams(location.search);
 const selected=Number(query.get('consulta'));
 if(Number.isInteger(selected)&&selected>0&&selected<=reason.options.length){
   query.delete('consulta');
   const params=query.toString();
   history.replaceState(null,'',location.pathname+(params?'?'+params:'')+location.hash);
   open(selected-1);
 }
})();
