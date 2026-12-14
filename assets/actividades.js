(() => {
 const picker = document.querySelector('#posts');
 let frame = document.querySelector('.reader iframe');
 const links = document.querySelectorAll('#outside, #fallback');
 function syncPost(){
   const url = 'https://www.instagram.com/' + picker.value + '/';
   const embed = url + 'embed/';
   links.forEach(link => link.href = url);
   frame.title = picker.selectedOptions[0].textContent + ' en Instagram de DEETSIADI';
   frame.classList.toggle('single', picker.value.startsWith('p/'));
   if(frame.src !== embed){
     // Cambiar el src del marco activo añade cada publicación al historial de la página.
     const next=frame.cloneNode(false);
     next.src=embed;
     frame.replaceWith(next);
     frame=next;
   }
 }
 picker.addEventListener('change', syncPost);
 // El navegador puede restaurar la selección al volver desde Instagram.
 window.addEventListener('pageshow', syncPost);
 syncPost();
})();
