(() => {
 const picker = document.querySelector('#posts');
 let frame = document.querySelector('.reader iframe');
 const box = frame.parentElement;
 const status = document.querySelector('.reader .notice');
 const outside = document.querySelector('#outside');
 const visits = document.querySelector('#visitas');
 let timer,resizeTimer;
 // Si la publicación ya quedó arriba, conserva el punto de lectura de la agenda.
 function updatePreview(change){
   if(!visits||box.getBoundingClientRect().bottom>0)return change();
   const top=visits.getBoundingClientRect().top;
   change();
   const delta=visits.getBoundingClientRect().top-top;
   if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
 }
 // El evento load también se dispara si se bloquea el marco.
 window.addEventListener('message',event=>{
   if(event.origin!=='https://www.instagram.com'||event.source!==frame.contentWindow)return;
   let data=event.data;
   if(typeof data==='string'){
     try{data=JSON.parse(data)}catch{return}
   }
   if(data?.type!=='MOUNTED'&&data?.type!=='MEASURE')return;
   if(data.type==='MEASURE'){
     // El perfil envía alturas transitorias mientras monta la cuadrícula.
     const height=data.details?.height;
     if(!Number.isFinite(height)||height<200||height>2000)return;
     clearTimeout(resizeTimer);
     resizeTimer=setTimeout(()=>updatePreview(()=>{frame.style.height=Math.ceil(height)+'px'}),100);
   }
   clearTimeout(timer);
   if(box.hasAttribute('aria-busy')||box.classList.contains('unavailable')){
     updatePreview(()=>{
       box.classList.remove('pending','unavailable');
       box.removeAttribute('aria-busy');
       frame.inert=false;
       status.textContent='';
     });
   }
 });
 function syncPost(){
   const url = 'https://www.instagram.com/' + picker.value + '/';
   const embed = url + 'embed/';
   outside.href=url;
   frame.title = picker.selectedOptions[0].textContent + ' en Instagram de DEETSIADI';
   frame.classList.toggle('single', picker.value.startsWith('p/'));
   if(frame.src !== embed){
     // Cambiar el src del marco activo añade cada publicación al historial de la página.
     clearTimeout(timer);
     clearTimeout(resizeTimer);
     box.hidden=false;
     box.classList.remove('unavailable');
     box.classList.add('pending');
     box.setAttribute('aria-busy','true');
     status.textContent='';
     const next=frame.cloneNode(false);
     next.style.removeProperty('height');
     next.inert=true;
     next.src=embed;
     frame.replaceWith(next);
     frame=next;
     timer=setTimeout(()=>updatePreview(()=>{
       box.classList.replace('pending','unavailable');
       box.removeAttribute('aria-busy');
       status.textContent='No se ha cargado la vista previa.';
     }),6500);
   }
 }
 // Recupera la publicación antes de que el navegador restaure el desplazamiento.
 const saved=history.state?.post;
 if([...picker.options].some(option=>option.value===saved))picker.value=saved;
 picker.addEventListener('change',()=>{
   history.replaceState({...history.state,post:picker.value},'');
   syncPost();
 });
 // El navegador puede restaurar la selección al volver desde Instagram.
 window.addEventListener('pageshow', syncPost);
 syncPost();
})();
