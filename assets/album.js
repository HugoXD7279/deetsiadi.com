(() => {
 const viewer=document.querySelector('#albumView');
 const pages=[...document.querySelectorAll('a[data-poster]')];
 const stories=[...document.querySelectorAll('.stories article')];
 const stack=document.querySelector('.album-stack');
 const flip=document.querySelector('.flips');
 const photo=viewer.querySelector('img');
 const title=viewer.querySelector('form span');
 const controls=viewer.querySelectorAll('div button');
 let current=0;
 function choose(index){
   current=(index+pages.length)%pages.length;
   if(!stack)return;
   pages.forEach((card,i)=>{
     card.dataset.order=(i-current+pages.length)%pages.length;
     card.inert=i!==current;
     card.setAttribute('aria-hidden',String(card.inert));
     stories[i].hidden=i!==current;
   });
   flip.querySelector('span').textContent='0'+(current+1)+' / 0'+pages.length;
 }
 function view(index){
   choose(index);
   const item=pages[current];
   const image=item.querySelector('img');
   photo.src=image.currentSrc||image.src;
   photo.alt=image.alt.replace(/^Ampliar /,'');
   title.textContent=item.querySelector('span')?.textContent||photo.alt.replace(/^foto/,'Foto');
   viewer.querySelector('a').href=item.href;
   if(!viewer.open)viewer.showModal();
 }
 function swipe(el,change){
   let origin;
   el.addEventListener('touchstart',e=>origin=e.touches.length===1?e.touches[0]:null,{passive:true});
   el.addEventListener('touchend',e=>{
     if(!origin)return;
     const dx=e.changedTouches[0].clientX-origin.clientX;
     const dy=e.changedTouches[0].clientY-origin.clientY;
     if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy))change(current-Math.sign(dx));
     origin=null;
   });
 }
 if(stack){
   flip.hidden=false;
   flip.firstElementChild.onclick=()=>choose(current-1);
   flip.querySelector('button:last-of-type').onclick=()=>choose(current+1);
   swipe(stack,choose);
 }
 const archive=document.querySelector('#archivo details');
 function reveal(){if(archive&&location.hash==='#archivo')archive.open=true}
 reveal();
 window.addEventListener('hashchange',reveal);
 if(!viewer?.showModal)return;
 pages.forEach((link,i)=>link.addEventListener('click',e=>{
   if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
   e.preventDefault();
   view(i);
 }));
 if(pages.length===1)controls.forEach(b=>b.hidden=true);
 else {
   controls[0].onclick=()=>view(current-1);
   controls[1].onclick=()=>view(current+1);
   viewer.onkeydown=e=>{
     if(e.key==='ArrowRight')view(current+1);
     if(e.key==='ArrowLeft')view(current-1);
   };
   swipe(photo,view);
 }
 viewer.onclick=e=>{if(e.target===viewer && (e.clientX<viewer.offsetLeft||e.clientX>viewer.offsetLeft+viewer.offsetWidth||e.clientY<viewer.offsetTop||e.clientY>viewer.offsetTop+viewer.offsetHeight))viewer.close()};
 viewer.onclose=()=>{
   if(viewer.open)return;
   const selected=pages[current];
   selected.focus({preventScroll:true});
   const bounds=selected.getBoundingClientRect();
   if(bounds.bottom<=0||bounds.top>=innerHeight||
      (bounds.height<=innerHeight&&(bounds.top<0||bounds.bottom>innerHeight))){
     window.scrollBy({top:bounds.top+(bounds.height-innerHeight)/2,behavior:'instant'});
   }
 };
})();
