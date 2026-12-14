(() => {
 const panel = document.querySelector('#compare');
 if (!panel?.showModal) return;
 const trigger = document.querySelector('#pair');
 const rows = [...document.querySelectorAll('.discipline')].map(link => {
   const [id, info] = [...link.querySelectorAll('small > span')].map(part=>part.textContent);
   const [entry, seats] = [...link.querySelectorAll('i > span')].map(part=>part.textContent);
   return {id, info, entry, seats, name:link.querySelector('strong').textContent,
     url:link.href, image:link.querySelector('img').src, courses:link.dataset.courses};
 });
 const grade = !!rows[0].courses;
 const params = new URLSearchParams(location.search);
 const requested = (params.get('comparar') || '').toUpperCase().split(',');
 const fields = [...panel.querySelectorAll('select')];
 const status = panel.querySelector('[role=status]');
 const copy = panel.querySelector('#sharePair');
 const shown = [];
 function render(i, index) {
   const item = rows[index];
   const side = fields[i].parentElement;
   fields[i].selectedIndex = shown[i] = index;
   side.dataset.id = item.id;
   side.querySelector('img').src = item.image;
   side.querySelector('strong').textContent = item.name;
   const values = [item.entry,item.seats,item.info,item.courses];
   panel.querySelectorAll('.pair-stat').forEach((el,k)=>el.children[i+1].textContent=values[k]);
   const link = panel.querySelectorAll('.pair-actions a')[i];
   link.href = item.url;
   link.querySelector('span').textContent = (grade?'Guía ':'UPV ')+item.id;
   status.textContent = '';
   panel.querySelector('#pairURL').hidden = true;
 }
 function pairURL(){
   const url = new URL(location.pathname, location.origin);
   url.searchParams.set('comparar',shown.map(n=>rows[n].id).join(','));
   return url;
 }
 fields.forEach((select,i)=>{
   rows.forEach(item=>select.add(new Option(item.id+', '+item.name,item.id)));
   let n=rows.findIndex(item=>item.id===requested[i]);
   if(n<0 || n===shown[0]) n=i===0?0:shown[0]===0?1:0;
   render(i,n);
   select.onchange=()=>{
     const next=select.selectedIndex;
     if(next===shown[1-i]) render(1-i,shown[i]);
     render(i,next);
     history.replaceState(null,'',pairURL());
   };
 });
 copy.onclick=async()=>{
   try {
     await navigator.clipboard.writeText(pairURL().href);
     status.textContent='Enlace copiado con los dos títulos seleccionados.';
   } catch {
     const box=panel.querySelector('#pairURL');
     box.hidden=false;
     box.value=pairURL().href;
     box.select();
     status.textContent='Copia el enlace seleccionado.';
   }
 };
 trigger.hidden=false;
 trigger.onclick=()=>{
   panel.showModal();
   history.replaceState(null,'',pairURL());
 };
 panel.onclose=()=>{
   history.replaceState(null,'',location.pathname);
   status.textContent='';
   panel.querySelector('#pairURL').hidden=true;
   if(trigger.getBoundingClientRect().top>innerHeight)trigger.scrollIntoView({block:'center',behavior:'instant'});
   trigger.focus({preventScroll:true});
 };
 panel.onclick=e=>{
   const b=panel.getBoundingClientRect();
   if(e.target===panel && (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))panel.close();
 };
 if(params.has('comparar'))trigger.click();
})();
