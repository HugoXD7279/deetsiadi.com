(() => {
 const art=document.querySelector('.art');
 const front=art.querySelector('.print'), back=art.querySelector('.yearbook');
 const turn=front.querySelector('.turn'), undo=back.querySelector('.return-photo');
 function flip(open){
   art.classList.toggle('turned',open);
   front.inert=open;
   back.inert=!open;
   (open?undo:turn).focus({preventScroll:true});
 }
 turn.hidden=back.hidden=false;
 front.querySelector('figcaption').hidden=true;
 turn.onclick=()=>flip(true);
 undo.onclick=()=>flip(false);
 art.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&front.inert)flip(false);
 });
})();
