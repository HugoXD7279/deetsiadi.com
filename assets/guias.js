(() => {
 const result=document.querySelector('.sum output');
 const boxes=[...document.querySelectorAll('tbody input')];
 const key='primero:'+location.pathname;
 const meter=document.querySelector('.credits');
 const parts=boxes.map(box=>{
   const bar=document.createElement('span');
   bar.style.flexGrow=box.value;
   meter.append(bar);
   return bar;
 });
 const format=n=>n.toLocaleString('es-ES');
 function update(){
   let total=0;
   const periods=new Map();
   boxes.forEach((box,i)=>{
     const period=box.closest('tr').cells[2].textContent;
     const credits=box.checked?Number(box.value):0;
     total+=credits;
     periods.set(period,(periods.get(period)||0)+credits);
     parts[i].classList.toggle('filled',box.checked);
   });
   result.textContent=format(total)+' de 60 ECTS';
   document.querySelector('.periods').replaceChildren(...Array.from(periods,([key,n])=>{
     const part=document.createElement('span');
     part.textContent=key+' '+format(n)+' ECTS';
     return part;
   }));
   document.querySelector('#clear').disabled=total===0;
   try {sessionStorage.setItem(key,JSON.stringify(boxes.map(box=>box.checked)))} catch {}
 }
 function restore(){
   try {
     const previous=JSON.parse(sessionStorage.getItem(key));
     if(previous?.length===boxes.length)boxes.forEach((box,i)=>box.checked=!!previous[i]);
   } catch {}
   update();
 }
 boxes.forEach(box=>box.addEventListener('change',update));
 document.querySelector('#clear').onclick=()=>{
   boxes.forEach(box=>box.checked=false);
   update();
   boxes[0].focus({preventScroll:true});
 };
 window.addEventListener('pageshow',restore);
 restore();
})();
