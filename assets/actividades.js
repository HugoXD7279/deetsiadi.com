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
})();
