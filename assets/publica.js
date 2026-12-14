(() => {
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const theme=$('#theme'),menu=$('#menu'),nav=$('#nav');
function updateTheme(){
 const light=root.dataset.theme==='light';
 const label=light?'Cambiar al modo oscuro':'Cambiar al modo claro';
 theme.setAttribute('aria-label',label);
 theme.title=label;
 $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim();
}
theme.onclick=()=>{
 root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
 try{localStorage.setItem('deetsiadi-a1',root.dataset.theme)}catch{}
 updateTheme();
};
updateTheme();
function showMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))showMenu(false)});
matchMedia('(min-width:1060px)').addEventListener('change',()=>showMenu(false));
const generalInquiry='/areas/unipersonales/?consulta=2';
const directory=[
 ['Taquillas','/actividades-2/taquillas/','infraestructuras contrato formulario alquiler batas bata donar donación recogida llave candado taquilla recoger renovar solicitar pido pedir solicitud llaves','taquilla'],
 ['Evaluación curricular','/herramientas/evaluacion-curricular/','simulador calculadora calcular media ponderada compensar notas bloque curricular exc requisitos currículum curriculum','curriculum'],
 ['Becas','/herramientas/buscador-de-becas-y-ayudas/','buscador oportunidades beca ayudas mec ministerio gva generalitat convocatoria pedir pido solicitar solicitud','beca'],
 ['Horarios','https://www.upv.es/entidades/etsiadi/horarios-y-calendarios/','calendario grupo subgrupo prácticas clases horario clase upv','horario'],
 ['Exámenes','https://www.upv.es/entidades/etsiadi/horarios-de-examenes/','horarios examen upv fechas','examen'],
 ['Actividades','/actividades-2/actividades/','planes eventos agenda cine truc insta calendario torneo cineforum instagram','vida'],
 ['Estudios ETSIADI','/etsiadi/','escuela edificios horarios estudios campus'],
 ['Mapa de aulas','https://www.upv.es/entidades/etsiadi/localizacion-de-aulas/','aula donde encontrar edificio ocupación S02 S04 7b 7e escuela etsiadi localización'],
 ['Planos de la Escuela','https://www.upv.es/entidades/etsiadi/localizacion-y-planos/','planta edificio 7b 7e etsiadi'],
 ['Taller Henry Ford','https://www.upv.es/entidades/etsiadi/talleres/','N04 horario protocolo'],
 ['PoliLabs y VPN','https://www.upv.es/entidades/etsiadi/configurar-acceder-a-polilabs-y-vpn/','acceso casa remoto configurar'],
 ['Secretaría de la ETSIADI','https://www.upv.es/entidades/etsiadi/contactar-con-secretaria/','matrícula certificados expediente correo teléfono email contacto secretaría escuela cita'],
 ['Prácticas en empresa','https://www.upv.es/entidades/etsiadi/encuentra-tu-practica/','empresas prácticas externas'],
 ['TFG y TFM','https://www.upv.es/entidades/etsiadi/tfg-tfm/','trabajo fin grado fin máster proyecto defensa'],
 ['Contacto y plano de la Dele','/contacto/','correo teléfono email localización ubicación mapa donde despacho dirección 7b llegar mail está encontrar encontraros delegación estudiantes deetsiadi oficina visitaros llamar','contacto'],
 ['Deportes y Trofeo UPV','/actividades-2/deportes/','selección pruebas equipos fútbol baloncesto voleibol'],
 ['Equipo 2025/26','/equipo-nuevo/','delegados coordinadores archivo'],
 ['Áreas de la Dele','/areas/','equipo contactar participar'],
 ["Área de Académicas", "/areas/academicas/", "pedir solicitar revisar reclamar suspenso examen revision nota profesor incidencia guía docente notas Revisar un examen"],
 ["Área de Infraestructuras", "/areas/infraestructuras/", "aula aulas avería va falla abre instalaciones roto averiada atasca funciona llave devolución devolver llaves rota perdido perder batas taquillas taquilla Pedir una taquilla"],
 ["Área de Actividades", "/areas/actividades/", "evento taller inscripciones cine torneo fiesta proponer plan Proponer un plan"],
 ["Área de Deportes", "/areas/deportes/", "competir equipos entrenamiento partido deporte prueba selección Jugar con la Escuela"],
 ["Área de Comunicaciones", "/areas/comunicaciones/", "cartel redes instagram difundir publicar aviso comunicación Difundir un evento"],
 ["Área de Política Universitaria", "/areas/politica/", "junta propuestas representante comisión gobierno política Llevar una propuesta a la Junta"],
 ["Área de Unipersonales", "/areas/unipersonales/", "participar unirme equipo colaborar secretaría delegado apuntar apuntarme colaborar ayudar participar ayudaros mano entrar venir coordinación Unirme a la Dele"],
 ['Grados y notas de corte','/grados/','grado comparar plazas créditos estudios acceso'],
 ['Ingeniería Aeroespacial','/grados/ingenieria-aeroespacial/','gia grado aero',null,'grados/gia.webp'],
 ['Ingeniería en Diseño Industrial y Desarrollo de Productos','/grados/diseno-industrial-desarrollo-productos/','gididp grado',null,'grados/gididp.webp'],
 ['Ingeniería Eléctrica','/grados/ingenieria-electrica/','giel grado',null,'grados/giel.webp'],
 ['Ingeniería Electrónica Industrial y Automática','/grados/ingenieria-electronica-industrial-automatica/','gieia grado',null,'grados/gieia.webp'],
 ['Ingeniería Mecánica','/grados/ingenieria-mecanica/','gim grado',null,'grados/gim.webp'],
 ['Másteres','/masteres/','master masters posgrado'],
 ...[
   ['muiaero','Aeronáutica','ingeniería'],
   ['muse','Space Engineering','espacial'],
   ['musantta','Aeronaves no tripuladas','drones sistemas tecnologías asociadas'],
   ['mumfc','Mecánica de fluidos computacional',''],
   ['muid','Ingeniería del Diseño',''],
   ['mudfiac','Diseño y fabricación integrada','asistidos computador'],
   ['muimeca','Mecatrónica','ingeniería'],
   ['muim','Mantenimiento','ingeniería'],
   ['muime','Movilidad eléctrica','ingeniería']
 ].map(([code,title,terms])=>['Máster en '+title,'https://www.upv.es/estudios/master/'+code+'/',code+' '+terms,null,'masteres/'+code+'.webp']),
 ['Trámites y herramientas','/herramientas/','gestiones documentos'],
 ['Vida universitaria','/actividades-2/','campus servicios'],
 ['Consulta general',generalInquiry,'otra duda escribir preguntar preguntanos','contacto'],
 ['Preguntas frecuentes','/preguntas-frecuentes/','dudas faq incidencias problemas'],
 ['Puertas abiertas','/actividades-2/actividades/#visitas','upv visita instituto familia familias centros itinerario jornadas'],
 ['Comparar dos grados','/grados/?comparar=giel,gieia','comparador'],
 ['Intranet' ,'https://intranet.deetsiadi.com/','acceso login'],
 ['Privacidad','/privacidad/','datos personales']
];
const modal=$('#searchBox'),query=$('#query'),results=$('#results');
modal.querySelector('button').textContent='Cerrar';
modal.prepend($('#find svg').cloneNode(true));
function addClearButton(input,id,refresh){
 const button=document.createElement('button');
 button.id=id;
 button.type='button';
 button.hidden=true;
 button.setAttribute('aria-label','Borrar búsqueda');
 input.after(button);
 button.addEventListener('mousedown',e=>e.preventDefault());
 button.onclick=()=>{
  input.value='';
  input.focus({preventScroll:true});
  refresh();
 };
 return button;
}
const clearQuery=addClearButton(query,'clearQuery',filter);
const clean=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const stop=new Set('a al algo con cual cuando como de del el en es esta estan ha hay he la las lo los me mi mis no o para por puedo que quiero se son tengo un una y donde necesito hacer ir ver'.split(' '));
function tokenize(q){return clean(q).split(/[^a-z0-9]+/).filter(w=>w&&!stop.has(w))}
const catalog=directory.map(([name,url,keywords,art,badge])=>({name,url,art,badge,title:clean(name),tokens:tokenize(name+' '+keywords)}));
const shortcuts=['taquilla','curriculum','horario','examen','beca','vida','contacto'].map(art=>catalog.find(row=>row.art===art));
// Mantener el dibujo de cada destino al pasar de accesos rápidos a resultados.
function illustration({art,url,badge}){
 if(badge)return '/assets/'+badge;
 if(art)return '/assets/oficina/'+art+'.svg';
 if(url.startsWith('/areas/'))return '/assets/mascotas/'+(url.split('/')[2]||'general')+'.webp';
 const section=url.split('/')[1];
 const file=({grados:'grados',masteres:'masteres',herramientas:'tramites','preguntas-frecuentes':'dudas',
  'actividades-2':url.includes('/deportes/')?'deporte':'vida','equipo-nuevo':'contacto',privacidad:'tramites'})[section];
 return '/assets/oficina/'+(file||'estudios')+'.svg';
}
function near(a,b){
 if(a.length<5||Math.abs(a.length-b.length)>1)return false;
 let i=0;
 while(i<a.length&&a[i]===b[i])i++;
 if(a.length!==b.length)return a.slice(i+(a.length>b.length))===b.slice(i+(b.length>a.length));
 return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
}
function score(row,terms){
 if(terms.length===2&&terms[0]==='aula'&&terms[1]==='examen'){
   if(row.art==='examen')return 2;
   return row.name==='Mapa de aulas'?1:0;
 }
 // Un prefijo genérico no debe desplegar las nueve titulaciones.
 if(terms.length===1){
   const term=terms[0];
   if(row.url==='/contacto/'&&['correo','telefono','email','mail','contacto'].includes(term))return 10;
   if('grados'.startsWith(term)){
     if(row.url==='/grados/')return 10;
     if(row.badge?.startsWith('grados/')||row.name==='TFG y TFM')return 0;
   }
   if(term==='insta'&&!row.tokens.includes('instagram'))return 0;
   if('masteres'.startsWith(term)||term==='masters'){
     if(row.url==='/masteres/')return 10;
     if(row.url.includes('/estudios/master/')&&!row.tokens.some(t=>t!=='master'&&t.startsWith(term)))return 0;
   }
 }
 let points=0;
 for(const word of terms){
   if(row.title.split(' ').includes(word))points+=6;
   else if(row.tokens.includes(word))points+=4;
   else if(word.length>=2&&row.title.startsWith(word))points+=3;
   else if(word.length>=2&&row.tokens.some(t=>t.startsWith(word)))points+=2;
   else if(row.tokens.some(t=>near(word,t)))points++;
   else return 0;
 }
 return points+(row.title===terms.join(' ')?2:0);
}
function courseTerms(q){
 const terms=tokenize(q).slice(0,12);
 return terms.includes('master')||terms.includes('grado')?terms.filter(t=>t!=='universitario'):terms;
}
function searchTerms(q){
 const terms=courseTerms(q);
 const specific=terms.filter(t=>t!=='upv'&&t!=='etsiadi');
 if(!specific.length)return terms;
 // Un mismo calendario de exámenes reúne los grados y másteres de la Escuela.
 const exams=specific.some(t=>t==='examen'||t==='examenes');
 const resources=specific.filter(t=>/^(horarios?|examen|examenes|fechas?|calendario|aulas?|curricular|curriculum|evaluacion|simulador|calcular|media|bloque|requisitos)$/.test(t));
 if(resources.length){
   const rest=specific.filter(t=>!resources.includes(t));
   const degree=catalog.some(row=>row.badge&&(exams||row.badge.startsWith('grados/'))&&rest.every(t=>row.tokens.includes(t)));
   if(exams&&degree){
     if(resources.some(t=>t==='aula'||t==='aulas'))return ['aula','examen'];
     if(resources.includes('calendario'))return ['fechas','examenes'];
   }
   if(rest.length&&degree)return resources;
 }
 // Las notas de corte y las plazas están en la ficha de cada grado.
 if(specific.includes('corte')||specific.includes('plazas')){
   const degree=specific.filter(t=>!['nota','notas','corte','plazas'].includes(t));
   if(!degree.length)return ['grados'];
   if(catalog.some(row=>row.badge?.startsWith('grados/')&&degree.every(t=>row.tokens.some(token=>token.startsWith(t))))){
     return degree.includes('grado')?degree:['grado',...degree];
   }
 }
 return specific;
}
// En listas largas, resaltar la palabra completa conserva las tildes y la lectura.
function resultTitle(title,terms){
 const caption=document.createElement('span');
 if(!terms.length){caption.textContent=title;return caption}
 for(const part of title.split(/([\p{L}\d]+)/u)){
   if(!part)continue;
   if(terms.some(t=>t.length>=2&&clean(part).startsWith(t))){
     const emphasis=document.createElement('b');
     emphasis.textContent=part;
     caption.append(emphasis);
   }else caption.append(part);
 }
 return caption;
}
// Solo abrir una consulta cuando la intención está clara.
function academicInquiry(q){
 if(/\bcorte\b/.test(q))return;
 const issue=/\b(incidencias?|problemas?)\b/.test(q);
 if(issue&&/\b(clase|profesor|profesora|docente)\b/.test(q)){
   return {name:'Incidencia en clase',url:'/areas/academicas/?consulta=2'};
 }
 if(/\b(examen|examenes|notas?|calificacion)\b/.test(q)&&/\b(revisar|revision|reclamar|reclamacion|no me cuadra|no me sale)\b/.test(q)){
   return {name:'Revisión de examen',url:'/areas/academicas/?consulta=1'};
 }
}
function lockerInquiry(q){
 const base='/areas/infraestructuras/?consulta=';
 if(/\bbatas?\b/.test(q)){
   if(/\b(donar|dono|donacion|entregar)\b/.test(q))return {url:base+'4',name:'Donar una bata',art:'taquilla'};
   if(/\b(pedir|solicitar|necesito|busco|conseguir)\b/.test(q))return {url:base+'5',name:'Pedir una bata',art:'taquilla'};
 }
 if(/\baulas?\b/.test(q)||!/\b(taquillas?|llaves?|cerradura|candado)\b/.test(q))return;
 if(/\b(sin llave|incidencias?|atasc[a-z]*|averia[a-z]*|rot[ao]s?|perdi[a-z]*|perder|problemas?|falla|no (se )?(abre|cierra|funciona|va)|no puedo (abrir|cerrar))\b/.test(q)){
   return {url:base+'2',name:'Incidencia en una taquilla',art:'taquilla'};
 }
 if(/\b(devolver|devolucion)\b/.test(q))return;
 if(/\b(recogida|recoger|recojo|recogen|recogemos)\b/.test(q)){
   return {url:'/actividades-2/taquillas/#recogida',name:'Recogida de llaves',art:'taquilla'};
 }
 if(!/\btaquillas?\b/.test(q))return;
 if(/\b(formulario|plazos?|disponibilidad|quedan|libres?|cuando se (piden|solicitan))\b/.test(q)){
   const name=/\bformulario\b/.test(q)?'Pedir el formulario de taquillas':'Consultar plazo y disponibilidad';
   return {url:base+'1',name,art:'taquilla'};
 }
 if(/\b(pedir|pido|piden|solicitar|solicitan|conseguir|consigo|alquilar|alquilo|reservar|reservo)\b/.test(q)){
   return {url:'/actividades-2/taquillas/',name:'Cómo pedir una taquilla',art:'taquilla'};
 }
}
function filter(){
 clearQuery.hidden=!query.value;
 const q=clean(query.value);
 const words=searchTerms(q);
 const locationQuery=/\b(donde|ubicacion|mapa|plano|localizacion|llegar|despacho|oficina|encontraros|visitaros|direccion)\b/.test(q)
  &&!words.some(t=>['telefono','correo','email','mail','llamar'].includes(t));
 if(locationQuery&&words.length===1&&['dele','delegacion','deetsiadi'].includes(words[0]))words.push('ubicacion');
 const initial=!words.length||words.every(word=>word.length<2);
 const code=words.filter(t=>t!=='grado'&&t!=='master');
 const exact=lockerInquiry(q)||academicInquiry(q)||code.length===1&&catalog.find(row=>row.badge?.endsWith('/'+code[0]+'.webp')
   &&words.every(word=>row.tokens.includes(word)));
 const found=initial?shortcuts:exact?[exact]:catalog.map(r=>({...r,rank:score(r,words)})).filter(r=>r.rank).sort((a,b)=>b.rank-a.rank);
 results.dataset.empty=String(!found.length||initial);
 const hits=$('#hits');
 hits.classList.toggle('count',!!found.length&&!initial);
 hits.replaceChildren();
 if(!initial){
   const label=document.createElement('span');
   label.textContent=!found.length?'Sin resultados':found.length===1?'1 resultado':found.length+' resultados';
   hits.append(label);
 }
 results.replaceChildren(...(found.length?found:[catalog.find(r=>r.url===generalInquiry)]).map(row=>{
   const {name,url}=row;
   const link=document.createElement('a');
   const showMap=url==='/contacto/'&&locationQuery&&found.length&&!initial;
   const coats=url==='/actividades-2/taquillas/'&&words.some(t=>t==='bata'||t==='batas');
   const title=!found.length?'Pregúntanos':showMap?'Cómo llegar a la Dele':coats?'Taquillas y batas':name;
   const caption=resultTitle(title,initial||found.length<2?[]:words);
   if(initial&&row.art==='curriculum'){
     const prefix=document.createElement('span');
     prefix.className='full-term';
     prefix.textContent='Evaluación ';
     caption.replaceChildren(prefix,'Curricular');
   }
   link.href=showMap?'/contacto/#ubicacion':url;
   const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
   const use=document.createElementNS(icon.namespaceURI,'use');
   icon.setAttribute('class','icon');
   icon.setAttribute('aria-hidden','true');
   use.setAttribute('href',link.origin===location.origin?'#i-right':'#i-ext');
   icon.append(use);
   const drawing=new Image(36,36);
   drawing.alt='';
   drawing.loading='lazy';
   drawing.src=illustration(row);
   link.append(drawing,caption,icon);
   return link;
 }));
 results.scrollTop=0;
}
$('#find').onclick=()=>{
 // El navegador devuelve el foco al elemento activo antes de abrir el diálogo.
 if(nav.contains(document.activeElement)&&menu.offsetWidth)menu.focus({preventScroll:true});
 showMenu(false);
 query.value='';
 query.placeholder='Buscar';
 filter();
 fitSearch();
 viewport?.addEventListener('resize',fitSearch);
 viewport?.addEventListener('scroll',fitSearch);
 modal.showModal();
 query.focus();
};
modal.addEventListener('click',e=>{if(e.target===modal){
 const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
}});
// El teclado virtual puede reducir la zona visible sin cambiar las unidades dvh.
const viewport=window.visualViewport;
function fitSearch(){
 if(!viewport||viewport.scale!==1)return;
 // Algunos teclados desplazan además el borde superior de la zona visible.
 modal.style.top=viewport.offsetTop+'px';
 modal.classList.toggle('compact-search',viewport.height<280);
 modal.style.setProperty('--visible',viewport.height+'px');
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 viewport?.removeEventListener('resize',fitSearch);
 viewport?.removeEventListener('scroll',fitSearch);
 modal.style.removeProperty('top');
});
query.oninput=filter;
query.onkeydown=e=>{
 if(e.isComposing||e.keyCode===229)return;
 if(e.key==='Escape'){
  e.preventDefault();
  modal.close();
 }else if(e.key==='Enter'&&results.dataset.empty==='false'){
  e.preventDefault();
  results.firstElementChild?.click();
 }else if(e.key==='ArrowDown'){
  e.preventDefault();
  results.firstElementChild?.focus();
 }
};
// El navegador puede resolver un enlace de la misma página sin descargarla.
results.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(link.origin===location.origin)modal.close();
});
// El último acceso ocupa las dos columnas. Al subir, vuelve por la de entrada.
let shortcutColumn=0;
results.addEventListener('focusin',e=>{
 if(e.target!==results.lastElementChild)return;
 const from=[...results.children].indexOf(e.relatedTarget);
 shortcutColumn=from>0?from%2:0;
});
results.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!e.key.startsWith('Arrow'))return;
 const links=[...results.children],index=links.indexOf(e.target);
 if(index<0)return;
 const columns=getComputedStyle(results).display==='grid'?2:1;
 const last=links.length-1;
 let next;
 if(e.key==='ArrowDown')next=Math.min(index+columns,last);
 if(e.key==='ArrowUp')next=index-columns+(columns===2&&index===last?shortcutColumn:0);
 if(columns===2&&index!==last){
   if(e.key==='ArrowLeft'&&index%2===1)next=index-1;
   if(e.key==='ArrowRight'&&index%2===0)next=index+1;
 }
 if(next===undefined)return;
 e.preventDefault();
 (links[next]||query).focus();
});
document.addEventListener('keydown',e=>{
 if(!document.querySelector('dialog[open]')&&!e.target.matches('input,textarea,select')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#find').click()}
});
const courseFilter=$('#filter');
if(courseFilter){
 const rows=all('.discipline');
 const bar=$('.degree-filter');
 bar.prepend($('#find svg').cloneNode(true));
 courseFilter.placeholder=bar.querySelector('label').textContent;
 const entries=rows.map(row=>{
   const item=catalog.find(entry=>entry.url===row.getAttribute('href'));
   return {row,code:clean(row.querySelector('small span').textContent),tokens:tokenize(row.textContent).concat(item?.tokens||[])};
 });
 const list=bar.closest('.study-list'),status=bar.querySelector('[role=status]');
 const updateCourses=()=>{
  clearCourse.hidden=!courseFilter.value;
  const words=courseTerms(courseFilter.value).filter(t=>t!=='upv'&&t!=='etsiadi').slice(0,12);
  const exact=entries.find(entry=>words.includes(entry.code));
  let matches=exact?[exact]:entries.filter(({tokens})=>words.every(word=>tokens.some(t=>t.includes(word))));
  if(!matches.length){
   matches=entries.filter(({tokens})=>words.every(word=>tokens.some(t=>t.includes(word)||near(word,t))));
  }
  const size=matches.length;
  entries.forEach(entry=>{
   const row=entry.row;
   row.hidden=!matches.includes(entry);
   const short=row.querySelector('.short-name');
   if(!short)return;
   // Si la abreviatura omite la palabra buscada, muestra el nombre completo.
   const full=row.querySelector('strong');
   const expand=size===1&&!row.hidden&&words.some(word=>
    word.length>2&&!clean(short.textContent).includes(word)&&clean(full.textContent).includes(word));
   full.hidden=!expand;
   short.hidden=expand;
  });
  $('#showAll').hidden=!!size;
  list.classList.toggle('single-match',size===1);
  status.classList.toggle('sr',size===1);
  status.textContent=!words.length?'':size?size+' de '+rows.length:'Sin resultados';
 };
 const clearCourse=addClearButton(courseFilter,'clearCourse',updateCourses);
 // Ajustar solo cuando el teclado ocupa parte de la pantalla, sin interferir con el zoom.
 const gallery=$('.constellation');
 let settle;
 function fitCourses(){
   clearTimeout(settle);
   if(!viewport||!gallery)return;
   const typing=viewport.scale===1&&innerHeight-viewport.height>100&&document.activeElement===courseFilter;
   gallery.classList.toggle('short-view',typing&&viewport.height<320);
   if(!typing){gallery.style.removeProperty('padding-bottom');return}
   settle=setTimeout(()=>{
     if(document.activeElement!==courseFilter)return;
     const top=courseFilter.getBoundingClientRect().top-viewport.offsetTop;
     const first=gallery.querySelector('.discipline:not([hidden])');
     const bottom=(first||bar).getBoundingClientRect().bottom-viewport.offsetTop;
     if(top<0||bottom>viewport.height){
       const dy=top-8;
       const missing=scrollY+dy+innerHeight-document.documentElement.scrollHeight;
       if(missing>0)gallery.style.paddingBottom=((parseFloat(gallery.style.paddingBottom)||0)+missing)+'px';
       window.scrollBy({top:dy,behavior:'instant'});
     }
   },90);
 }
 viewport?.addEventListener('resize',fitCourses);
 bar.hidden=false;
 courseFilter.oninput=()=>{updateCourses();fitCourses()};
 $('#showAll').onclick=clearCourse.onclick;
 window.addEventListener('pageshow',updateCourses);
 updateCourses();
}
const copyEmail=$('.copyEmail');
if(copyEmail){
 const address=copyEmail.previousElementSibling;
 const status=copyEmail.nextElementSibling;
 let reset;
 function clearNotice(){
  clearTimeout(reset);
  copyEmail.textContent='Copiar';
  status.classList.add('sr');
  status.textContent='';
 }
 copyEmail.onclick=async()=>{
  if(copyEmail.ariaBusy==='true')return;
  clearNotice();
  copyEmail.setAttribute('aria-busy','true');
  try{
   await navigator.clipboard.writeText(address.textContent);
   copyEmail.textContent='Copiado';
   status.textContent='Dirección copiada';
   reset=setTimeout(clearNotice,2200);
  }catch{
   const range=document.createRange();
   range.selectNodeContents(address);
   const selection=window.getSelection();
   selection?.removeAllRanges();
   selection?.addRange(range);
   status.classList.remove('sr');
   status.textContent='No se pudo copiar. Copia el correo manualmente.';
  }finally{
   copyEmail.removeAttribute('aria-busy');
  }
 };
 window.addEventListener('pagehide',clearNotice);
}
if(location.pathname==='/equipo-nuevo/'){
 const target=$('.people a[href="/areas/'+location.hash.slice(1).replace(/[^a-z]/g,'')+'/"]');
 if(target) location.replace(target.href);
}


if(location.pathname==='/'){
 const oldLinks={"equipo": "areas/", "areas": "areas/", "vida": "actividades-2/actividades/", "dudas": "preguntas-frecuentes/", "herramientas": "herramientas/", "contacto": "contacto/", "masters": "masteres/", "academicas": "areas/academicas/", "infraestructuras": "areas/infraestructuras/", "actividades": "areas/actividades/", "deportes": "areas/deportes/", "comunicaciones": "areas/comunicaciones/", "politica": "areas/politica/", "unipersonales": "areas/unipersonales/"};
 const destination=oldLinks[location.hash.slice(1)];if(typeof destination==='string')location.replace('/'+destination);
}


if('IntersectionObserver' in window&&!motion.matches){
 const ob=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){
  entry.target.classList.remove('pending');ob.unobserve(entry.target);
 }},{rootMargin:'0px 0px 32px'});
 all('.reveal').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');ob.observe(el)}
 });
 document.addEventListener('focusin',e=>e.target.closest('.pending')?.classList.remove('pending'));
 motion.addEventListener('change',()=>{ob.disconnect();all('.pending').forEach(el=>el.classList.remove('pending'))},{once:true});
}
})();
