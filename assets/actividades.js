(() => {
 const picker = document.querySelector('#posts');
 const frame = document.querySelector('.reader iframe');
 const links = document.querySelectorAll('#outside, #fallback');
 function syncPost(){
   const url = 'https://www.instagram.com/' + picker.value + '/';
   const embed = url + 'embed/';
   links.forEach(link => link.href = url);
   frame.title = picker.selectedOptions[0].textContent + ' en Instagram de DEETSIADI';
   frame.classList.toggle('single', picker.value.startsWith('p/'));
   if(frame.src !== embed) frame.src = embed;
 }
 picker.addEventListener('change', syncPost);
 // El navegador puede restaurar la selección al volver desde Instagram.
 window.addEventListener('pageshow', syncPost);
 syncPost();
})();
