(() => {
  const button = document.querySelector('.despegue');
  if (!button || !button.animate) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#fa826c','#ffbd40','#8bc775','#569de7','#a78ada'];
  let flight;
  function burst() {
    for (let i=0; i<15; ++i) {
      const spark = document.createElement('i');
      const angle = 2*Math.PI*i/15;
      const r = i%2 ? 8 : 10;
      const dx = Math.cos(angle)*r*100;
      const dy = Math.sin(angle)*r*80;
      spark.style.backgroundColor = colors[i%colors.length];
      button.append(spark);
      const animation = spark.animate([
        {transform:'translate(-50%, -50%) scale(.1)',opacity:0},
        {opacity:1,offset:.24},
        {transform:'translate('+dx+'%,'+dy+'%) rotate(160deg) scale(1.2)',opacity:1,offset:.68},
        {transform:'translate('+dx*1.1+'%,'+dy*1.1+'%) rotate(205deg) scale(0)',opacity:0}
      ],{duration:760,delay:i*8,easing:'ease-out'});
      animation.onfinish = animation.oncancel = () => spark.remove();
    }
  }
  button.addEventListener('click', () => {
    if (flight?.playState==='running') return;
    if (motion.matches) {
      flight=button.animate([{opacity:1},{opacity:.6},{opacity:1}], {duration:230});
      return;
    }
    burst();
    flight=button.animate([
      {transform:'translate(0,0) rotate(0)'},
      {transform:'translate(6%,6%) rotate(10deg) scale(.93)',offset:.15},
      {transform:'translate(-14%,-15%) rotate(-22deg)',offset:.32},
      {transform:'translate(-4%,-22%) rotate(-180deg) scale(.85)',offset:.49},
      {transform:'translate(8%,-10%) rotate(-348deg)',offset:.70},
      {transform:'translate(-2%,3%) rotate(-366deg) scale(1.08)',offset:.87},
      {transform:'translate(0,0) rotate(-360deg)'}
    ],{duration:1140,easing:'cubic-bezier(.36,.03,.35,1)'});
  });
  if (!('IntersectionObserver' in window) || motion.matches) return;
  const observer = new IntersectionObserver(entries => {
    let n=0;
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!motion.matches) target.animate([
        {transform:'translateY(16px) rotate(-3deg)',opacity:0},
        {transform:'translateY(0) rotate(0deg)',opacity:1}
      ],{duration:490,delay:65*n++,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'});
    }
  });
  document.querySelectorAll('.grados li').forEach(li=>observer.observe(li));
})();
