(() => {
 // Jornadas de puertas abiertas de la UPV, campus de Vera. Horario peninsular.
 const visits=[
   ['centros','Centros educativos','09:30','13:45','01-12 01-19 01-26 02-02 02-09 02-16 02-18 02-23 03-02 03-09'],
   ['familias','Familias','09:00','14:00','02-06 02-20 03-06 03-13 04-10']
 ];
 const $=s=>document.querySelector(s);
 const dates=visits.flatMap(([kind,name,start,end,days])=>days.split(' ').map(d=>{
   const date='2027-'+d;
   // Todas las sesiones preceden al cambio de hora de marzo salvo la del 10 de abril.
   const offset=d.startsWith('04')?'+02:00':'+01:00';
   const utc=t=>new Date(date+'T'+t+':00'+offset);
   const url='https://www.upv.es/contenidos/jpa/sesiones-presenciales-para-'+kind+'-vera/';
   return {date,kind,name,start,end,url,begin:utc(start),finish:utc(end)};
 })).sort((a,b)=>a.begin-b.begin);
 const local=(event,options)=>event.begin.toLocaleDateString('es-ES',{timeZone:'Europe/Madrid',...options});
 const ticket=$('#nextSession');
 const picker=$('#session');

 const stamp=d=>d.toISOString().replace(/[-:]|\.\d+/g,'');
 let lastFile, expiry;
 function display(){
   const event=dates.find(d=>d.date===picker.value);
   $('.sessions .actions').hidden=!event;
   $('.sessions small').hidden=!event;
   $('.pass').hidden=!event;
   if(lastFile)URL.revokeObjectURL(lastFile);
   lastFile=null;
   if(!event){
     $('#visitInfo strong').textContent='Esa visita ya no está disponible.';
     $('#visitInfo p').textContent='';
     $('#bookVisit').removeAttribute('href');
     $('#ical').removeAttribute('href');
     return;
   }
   const {date,name,kind,url,begin,finish,start}=event;
   const families=kind==='familias';
   const time=families?'Empieza a las 9:00':'De 9:30 a 13:45';
   const note=families?'Salida prevista entre las 13:30 y las 14:00.':'La reserva la tramita tu centro.';
   $('.sessions small').textContent=families?'Inscripciones en la UPV desde el 15 de diciembre de 2026.':'Guardar la fecha no reserva plaza.';
   const language=['2027-01-26','2027-02-23','2027-03-09'].includes(date)?' Sesión principalmente en valenciano.':'';
   const priority=['2027-02-16','2027-02-18'].includes(date)?' Prioridad para centros de fuera de la ciudad de València.':'';
   $('#visitInfo strong').textContent=time;
   $('#visitInfo p').textContent=note+language+priority;
   $('#bookVisit').href=url;
   $('.pass b').textContent=local(event,{day:'numeric',month:'short'});
   $('.pass span').textContent=name+' a las '+start;
   const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DEETSIADI//Vera//ES','BEGIN:VEVENT',
     'UID:vera-'+date+'@deetsiadi.com','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(begin),'DTEND:'+stamp(finish),
     'SUMMARY:Puertas abiertas ETSIADI ('+name+')',
     'LOCATION:Edificio Nexus (6G) en el campus de Vera\\, València',
     'DESCRIPTION:Itinerario 2. Requiere inscripción previa.'+(families?' Fin estimado.':''),
     'URL:'+url.slice(0,68)+'\r\n '+url.slice(68),'END:VEVENT','END:VCALENDAR',''];
   lastFile=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
   $('#ical').href=lastFile;
   $('#ical').download='ETSIADI-'+date+'.ics';
 }
 function refresh(){
   const available=dates.filter(event=>event.begin>Date.now());
   const first=available[0];
   clearTimeout(expiry);
   if(first)expiry=setTimeout(refresh,Math.min(86400000,Math.max(1,first.begin-Date.now())));
   if(ticket && first){
     ticket.hidden=false;
     ticket.querySelector('time').dateTime=first.date;
     ticket.querySelector('time b').textContent=local(first,{day:'numeric'});
     ticket.querySelector('time span').textContent=local(first,{month:'short'})+' 27';
     ticket.querySelector('span span').textContent=(first.kind==='centros'?'Centros':'Familias')+' a las '+first.start;
     ticket.href='#visitas';
     ticket.onclick=e=>{
       if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
       e.preventDefault();
       picker.value=first.date;
       picker.onchange();
       $('#visitas').scrollIntoView();
       picker.focus({preventScroll:true});
     };
   }else if(ticket)ticket.hidden=true;
   if(!picker)return;
   const selected=picker.value||new URLSearchParams(location.search).get('fecha');
   $('#agenda').hidden=true;
   $('.sessions').hidden=!first;
   $('#pastVisit').hidden=!!first;
   $('.intro').hidden=!first;
   if(!first){
     picker.replaceChildren();
     display();
     return;
   }
   picker.replaceChildren(...available.map(event=>new Option(local(event,{weekday:'short',day:'numeric',month:'short'})+' ('+(event.kind==='centros'?'Centros':'Familias')+')',event.date)));
   if(selected){
     if(!available.some(event=>event.date===selected)){
       const prompt=new Option('Elige otra fecha','');
       prompt.disabled=true;
       picker.prepend(prompt);
       picker.value='';
     }else picker.value=selected;
   }
   display();
 }
 if(picker)picker.onchange=()=>{
   picker.querySelector('option:disabled')?.remove();
   display();
   history.replaceState(history.state,'','?fecha='+picker.value+'#visitas');
 };
 // Al volver de la inscripción, conserva la posición del selector en la misma pantalla.
 if(picker){
   $('#bookVisit').addEventListener('click',e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
     const top=picker.getBoundingClientRect().top;
     const visit={top,width:innerWidth,height:innerHeight};
     history.replaceState({...history.state,visit},'');
   });
   window.addEventListener('pageshow',e=>{
     const visit=history.state?.visit;
     if(!visit)return;
     const state={...history.state};
     delete state.visit;
     history.replaceState(state,'');
     if(e.persisted||performance.getEntriesByType('navigation')[0]?.type!=='back_forward'
        ||visit.width!==innerWidth||visit.height!==innerHeight||visit.top<0||visit.top>=innerHeight)return;
     const guard=new AbortController();
     for(const type of ['pointerdown','wheel','keydown','touchstart']){
       window.addEventListener(type,()=>guard.abort(),{passive:true,signal:guard.signal});
     }
     requestAnimationFrame(()=>{
       if(guard.signal.aborted)return;
       guard.abort();
       const delta=picker.getBoundingClientRect().top-visit.top;
       if(picker.offsetHeight&&Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'});
     });
   });
 }
 refresh();
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
