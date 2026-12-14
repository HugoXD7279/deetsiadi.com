(() => {
 const art=document.querySelector('.art');
 const front=art.querySelector('.print'), back=art.querySelector('.yearbook');
 const turn=front.querySelector('.turn'), undo=back.querySelector('.return-photo');
 const firstPortrait=back.querySelector('.roll a');
 function flip(open,keyboard){
   art.classList.toggle('turned',open);
   front.inert=open;
   back.inert=!open;
   const next=open ? (keyboard?firstPortrait:undo) : turn;
   next.focus({preventScroll:true});
 }
 turn.hidden=back.hidden=false;
 front.querySelector('figcaption').hidden=true;
 turn.onclick=event=>flip(true,event.detail===0);
 undo.onclick=()=>flip(false);
 art.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&front.inert)flip(false);
 });
})();
