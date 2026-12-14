(() => {
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const picker=$('#posts'),frame=$('.reader iframe');
picker.addEventListener('change',()=>{
 const url='https://www.instagram.com/'+picker.value+'/';
 $('#outside').href=$('#fallback').href=url;
 frame.title=picker.selectedOptions[0].textContent+' · Instagram de DEETSIADI';
 frame.src=url+'embed/';
 frame.classList.toggle('single',picker.value.startsWith('p/'));
});
window.addEventListener('pageshow',()=>{if(picker.value!=='deetsiadi')picker.dispatchEvent(new Event('change'))});
function agenda(){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
 const list=$('#agenda');
 const rows=all('.event');
 for(const row of rows){
  const next=row.dataset.dates.split(' ').map(d=>'2027-'+d).find(d=>d>=today);
  row.hidden=!next;
  if(!next)continue;
  const time=row.querySelector('time');time.dateTime=next;
  time.textContent=new Date(next+'T12:00:00Z').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Madrid'});
 }
 rows.sort((a,b)=>a.querySelector('time').dateTime.localeCompare(b.querySelector('time').dateTime)).forEach(row=>list.append(row));
 if(rows.every(row=>row.hidden))$('.intro').textContent='Consulta las próximas convocatorias en las redes de la Delegación.';
}
agenda();
})();
