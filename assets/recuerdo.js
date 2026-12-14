(() => {
 const art=document.querySelector('.art');
 const front=art.querySelector('.print'), back=art.querySelector('.yearbook');
 const turn=front.querySelector('.turn'), undo=back.querySelector('.return-photo');
 const firstPortrait=back.querySelector('.roll a');
 function flip(open,keyboard,restore){
   art.classList.toggle('turned',open);
   front.inert=open;
   back.inert=!open;
   const next=open ? (keyboard?firstPortrait:undo) : turn;
   (restore||next).focus({preventScroll:true});
 }
 turn.hidden=back.hidden=false;
 front.querySelector('figcaption').hidden=true;
 // Recuperar el retrato al volver incluso si el navegador descartó la portada.
 const links=[...back.querySelectorAll('a')];
 back.addEventListener('click',event=>{
   const link=event.target.closest('a');
   if(!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   history.replaceState({...history.state,portrait:links.indexOf(link)},'');
 });
 window.addEventListener('pageshow',event=>{
   const index=history.state?.portrait;
   if(!Number.isInteger(index))return;
   const state={...history.state};
   delete state.portrait;
   history.replaceState(state,'');
   if(links[index]&&(event.persisted||performance.getEntriesByType('navigation')[0]?.type==='back_forward')){
     flip(true,false,links[index]);
   }
 });
 turn.onclick=event=>flip(true,event.detail===0);
 undo.onclick=()=>flip(false);
 art.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&front.inert)flip(false);
 });
})();
