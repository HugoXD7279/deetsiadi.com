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
const directory=[
 ['Taquillas y llaves','/actividades-2/taquillas/','infraestructuras contrato formulario alquiler batas donación'],
 ['Evaluación por currículum','/herramientas/evaluacion-curricular/','simulador media compensar notas bloque curricular exc requisitos'],
 ['Becas y ayudas','/herramientas/buscador-de-becas-y-ayudas/','buscador oportunidades beca'],
 ['Horarios de clase · UPV','https://www.upv.es/entidades/etsiadi/horarios-y-calendarios/','calendario grupo clases'],
 ['Fechas de exámenes · UPV','https://www.upv.es/entidades/etsiadi/horarios-de-examenes/','horarios examen'],
 ['Actividades e Instagram','/actividades-2/actividades/','eventos agenda cine truc insta calendario'],
 ['Contacto y plano de la Dele','/contacto/','correo teléfono email localización donde despacho dirección 7b llegar mail'],
 ['Deportes y Trofeo UPV','/actividades-2/deportes/','selección pruebas equipos fútbol baloncesto voleibol'],
 ['Equipo 2025/26','/equipo-nuevo/','delegados coordinadores archivo'],
 ['Áreas de la Dele','/areas/','equipo contactar participar'],
 ["Área de Académicas", "/areas/academicas/", "examen revision nota profesor incidencia guía docente notas Revisar un examen"],
 ["Área de Infraestructuras", "/areas/infraestructuras/", "aulas avería instalaciones llave llave rota batas Pedir una taquilla"],
 ["Área de Actividades", "/areas/actividades/", "evento taller inscripciones cine torneo fiesta proponer plan Proponer un plan"],
 ["Área de Deportes", "/areas/deportes/", "competir equipos entrenamiento partido deporte prueba selección Jugar con la Escuela"],
 ["Área de Comunicaciones", "/areas/comunicaciones/", "cartel redes instagram difundir publicar aviso comunicación Difundir un evento"],
 ["Área de Política Universitaria", "/areas/politica/", "junta propuestas representante comisión gobierno política Llevar una propuesta a la Junta"],
 ["Área de Unipersonales", "/areas/unipersonales/", "participar unirme equipo colaborar secretaría delegado voluntario coordinación Unirme a la Dele"],
 ['Aulas y planos de la ETSIADI','/etsiadi/','escuela edificios horarios estudios campus secretaría tfg prácticas polilabs'],
 ['Grados y notas de corte','/grados/','comparar plazas créditos estudios'],
 ['Ingeniería Aeroespacial','/grados/ingenieria-aeroespacial/','gia grado aero'],
 ['Ingeniería en Diseño Industrial y Desarrollo de Productos','/grados/diseno-industrial-desarrollo-productos/','gididp grado'],
 ['Ingeniería Eléctrica','/grados/ingenieria-electrica/','giel grado'],
 ['Ingeniería Electrónica Industrial y Automática','/grados/ingenieria-electronica-industrial-automatica/','gieia grado'],
 ['Ingeniería Mecánica','/grados/ingenieria-mecanica/','gim grado'],
 ['Másteres','/masteres/','posgrado aeronautica mecatronica mantenimiento diseño ingenieria movilidad eléctrica fluidos drones muse space engineering mudfiac muiaero muid muimeca muim mumfc muime musantta'],
 ['Trámites y herramientas','/herramientas/','gestiones documentos'],
 ['Vida universitaria','/actividades-2/','campus servicios'],
 ['Preguntas frecuentes','/preguntas-frecuentes/','dudas faq incidencias problemas'],
 ['Intranet','https://intranet.deetsiadi.com/','acceso login'],
 ['Privacidad','/privacidad/','datos personales']
];
const modal=$('#searchBox'),query=$('#query'),results=$('#results');
const clean=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
function filter(){
 const q=clean(query.value);
 const found=q?directory.filter(([name,,words])=>q.split(/\s+/).every(w=>['la','de','las','el','un','una','al','a','para','del','los','en'].includes(w)||clean(name+' '+words).includes(w))):directory.slice(0,7);
 $('#hits').textContent=!q?'Accesos frecuentes':found.length===0?'Sin resultados. ¿Te ayudamos?':found.length===1?'1 resultado':found.length+' resultados';
 results.replaceChildren(...(found.length?found:[directory.find(item=>item[1]==="/contacto/")]).map(([name,url])=>{
   const link=document.createElement('a');link.textContent=name;link.href=url;return link;
 }));
}
$('#find').onclick=()=>{showMenu(false);query.value='';filter();modal.showModal();query.focus()};
modal.addEventListener('click',e=>{if(e.target===modal){
 const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
}});
query.oninput=filter;
query.onkeydown=e=>{if(e.key==='Enter')results.firstElementChild?.click();if(e.key==='ArrowDown'){e.preventDefault();results.firstElementChild?.focus()}};
results.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){e.preventDefault();e.target.nextElementSibling?.focus()}
 if(e.key==='ArrowUp'){e.preventDefault();(e.target.previousElementSibling||query).focus()}
});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#find').click()}
});
const courseFilter=$('#filter');
if(courseFilter){
 const rows=all('.discipline');
 const updateCourses=()=>{
  const text=clean(courseFilter.value);
  rows.forEach(row=>row.hidden=!clean(row.textContent).includes(text));
  const size=rows.filter(row=>!row.hidden).length;
  $('.degree-filter [role=status]').textContent=size?size+' de '+rows.length:'Sin resultados';
 };
 $('.degree-filter').hidden=false;
 courseFilter.oninput=updateCourses;
 window.addEventListener('pageshow',updateCourses);
 updateCourses();
}
const copyEmail=$('.copyEmail');
if(copyEmail) copyEmail.onclick=async()=>{
 const address=copyEmail.previousElementSibling;
 try{
  await navigator.clipboard.writeText(address.textContent);
  copyEmail.textContent='Copiado';
  copyEmail.nextElementSibling.textContent='Dirección copiada';
 }catch{
  const range=document.createRange();range.selectNodeContents(address);
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  copyEmail.nextElementSibling.textContent='Copia la dirección seleccionada';
 }
};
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
