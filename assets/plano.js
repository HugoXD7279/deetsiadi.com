// Axonometría desde la entrada. Proporciones de las plantas P0 a P4 de la UPV.
// https://www.upv.es/entidades/etsiadi/localizacion-y-planos/
// Alzados de referencia: https://www.upv.es/plano/imagenes/V_7BG.jpg y V_7EG.jpg
(() => {
const clamp=t=>Math.max(0,Math.min(1,t));
function ease(t) { t=clamp(t); return t*t*(3-2*t); }
function escuela(canvas, giro, altura, avance) {
  const abrir=ease(avance/.51), cenital=ease((avance-.32)/.56);
  const foco=ease((avance-.5)/.26), rotulos=ease((avance-.68)/.2);
  giro*=1-abrir;
  altura*=1-abrir;
  const c=canvas.getContext('2d');
  const trazo=1+cenital*(canvas.clientWidth<440?1.7:.85);
  c.setTransform(canvas.width/970,0,0,canvas.height/700,0,0);
  c.globalAlpha=1;
  c.clearRect(0,0,970,700);
  const cos=Math.cos(giro), sen=Math.sin(giro);
  const tinta='#27567c', luz='#f3fbff', sombra='#b2daf1';
  // El eje x=0 une el centro del acceso, el patio y la pasarela.
  const frente=-13, fondoHall=94, inicioAlas=frente+fondoHall;
  const largoAlas=590-inicioAlas;
  // La proyección pasa de axonométrica a ortogonal. El hall queda abajo
  // y Trinquet arriba. Reservamos el margen derecho para la leyenda.
  function punto([x,y,z]) {
    const X=x*cos-(y-295)*sen, Y=x*sen+(y-295)*cos;
    const u=491.5+X*1.035+Y*.50, v=417.25+(X*.27-Y*.45)*(1+altura)-z;
    return [u+(340+x-u)*cenital, v+(635.5-y-v)*cenital];
  }
  function linea(vertices, relleno, grosor=0.9, color=tinta) {
    c.beginPath();
    for(const v of vertices) c.lineTo(...punto(v));
    if(relleno) { c.closePath(); c.fillStyle=relleno; c.fill(); }
    c.lineWidth=grosor*trazo; c.strokeStyle=color; c.stroke();
  }
  function plano(x,y,z,a,b,color,grosor) {
    linea([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],color,grosor);
  }
  function pared(x,y,z,a,b,h,color,grosor) {
    if(cenital===1) return;
    linea([[x,y,z],[x+a,y+b,z],[x+a,y+b,z+h],[x,y,z+h]],color,grosor);
  }
  function cuerpo(x,y,z,a,b,h) {
    if(z===0){z=35;h-=35;}
    pared(x,y,z,a,0,h,luz,1.5);
    pared(x+a,y,z,0,b,h,sombra,1.5);
    plano(x,y,z+h,a,b,'#e1f4ff',1.4);
  }
  function huecos(x,y,z,n,pisos,ancho,lado,vidrio=false) {
    const A=lado?0:1, B=lado?1:0;
    for(let i=0;i<n;i++) for(let j=0;j<pisos;j++) {
      const paso=ancho/n;
      const margen=vidrio?1.1:2.55;
      const a=paso-2*margen;
      const X=x+A*(i*paso+margen),Y=y+B*(i*paso+margen);
      if(!z && j===0) continue;
      const Z=z+j*35+margen;
      const alto=35-2*margen;
      const coord=(d,h)=>[X+A*d,Y+B*d,Z+h];
      pared(X,Y,Z,a*A,a*B,alto,vidrio?'#7bacca':lado?'#6395bc':'#729fc2');
      linea([coord(0,0),coord(2,2),coord(2,alto),coord(0,alto)],tinta,0.5);
      const barras=vidrio?[.18,.27,.68,.85]:[.25,.5,.75];
      for(const h of barras) linea([coord(2,h*alto),coord(a,h*alto)],null,.7,'#c7e9fc');
      if(vidrio) {
        for(const d of [a/3,a*2/3]) linea([coord(d,0),coord(d,alto)],null,.6);
      } else {
        for(const d of [a*.20,a*.80]) linea([coord(d,alto*.25),coord(d,alto*.75)],null,.7,luz);
        if(lado && (i*3+j*5)%11<2) {
          const d=a*.20, p=coord(d,alto*.24), q=coord(a-d,alto*.24);
          p[0]+=5;p[1]+=3;q[0]+=5;q[1]+=3;
          linea([coord(d,alto*.5),coord(a-d,alto*.5),q,p],luz,.9);
        }
      }
    }
  }
  function testero(x,z,pisos,sur) {
    // Tres paños y un extremo ciego en las testas de las alas.
    const anchos=sur?[37,34,32,51]:[51,32,34,37];
    let inicio=x;
    for(const ancho of anchos) {
      if(ancho!==37) huecos(inicio,inicioAlas,z,1,pisos,ancho,false);
      inicio+=ancho;
    }
  }
  function acceso() {
    // La fachada de hormigón pasa por delante de ambas alas.
    const ancho=208;
    const fondo=31;
    const alto=55;
    const cornisa=73;
    cuerpo(-271,frente,0,167,fondoHall,cornisa);
    pared(-104,frente,35,0,fondo,alto-35,'#719dbb');
    pared(-104,18,35,ancho,0,alto-35,'#39698d');
    for(let i=0;i<7;i++) {
      const x=-104+ancho*i/7;
      pared(x,18,35,2.4,0,alto-35,'#b8d7e9');
    }
    for(const z of [42,50]) linea([[-104,18,z],[104,18,z]],null,1,sombra);
    plano(-104,frente,alto,ancho,fondo,'#80a6bd');
    cuerpo(104,frente,0,167,fondoHall,cornisa);
    pared(-104,frente,alto,ancho,0,cornisa-alto,luz);
    plano(-271,frente,cornisa,542,fondoHall,'#e1f4ff',1.45);
    plano(-267,frente+4,cornisa,534,fondoHall-8,'#c7e0f0');
    plano(-265,frente+6,cornisa,530,fondoHall-12,'#e1f4ff');
    for(let i=3;i<6;i++) {
      const z=cornisa*i/6;
      for(const x of [-271,104]) linea([[x,frente,z],[x+167,frente,z]],null,.52,'#93b7cc');
      linea([[271,frente,z],[271,inicioAlas,z]],null,.52,'#93b7cc');
    }
    for(const y of [5,48]) {
      pared(271,y,44,0,18,14,'#547fa3');
      linea([[271,y,50],[271,y+18,50]],null,.85,luz);
    }
    linea([[-104,frente,35],[-104,frente,alto],[104,frente,alto],[104,frente,35]],null,2.2);
  }
  function ala(x,sur) {
    const pisos=sur?5:4;
    const cota=pisos*35+3;
    cuerpo(x,inicioAlas,0,154,largoAlas,cota);
    testero(x,0,pisos,sur);
    huecos(x+154,inicioAlas,0,17,pisos,largoAlas,true);
    plano(x+4,inicioAlas+4,cota,146,largoAlas-8,'#c7e9f8');
    plano(x+8,inicioAlas+8,cota,138,largoAlas-16,'#d9f0fc');
    if(!sur) {
      // La planta cuarta del ala norte ocupa solo el extremo delantero.
      for(let i=0;i<9;i++) plano(x+18+i*13,inicioAlas+200,cota,10,largoAlas-230,'#c6e5f6',.4);
      cuerpo(x,inicioAlas,cota,154,184,35);
      testero(x,cota,1,sur);
      huecos(x+154,inicioAlas,cota,6,1,184,true);
      plano(x+4,inicioAlas+4,178,146,176,'#d9f0fc');
      // Planetario junto a la fachada del Trinquet.
      cuerpo(x+26,502,cota,62,60,14);
      const [u,v]=punto([x+57,532,cota+14]);
      c.beginPath(); c.arc(u,v,23,Math.PI,0); c.ellipse(u,v,23,10,0,0,Math.PI);
      c.fillStyle=luz; c.fill(); c.stroke();
    } else {
      cuerpo(x+82,510,cota,44,48,9);
    }
    cuerpo(x+82,inicioAlas+28,178,44,48,9);
  }
  // P0, primera página del plano oficial de la escuela. Vista desde el hall.
  // El patio queda entre las alas. La pasarela cruza antes del despacho.
  function plantaCero() {
    const z=35, alto=11*abrir*(1-cenital);
    function sala(x,y,a,b,color) {
      plano(x,y,z,a,b,color,1.1);
      if (!alto) return;
      c.save();
      c.globalAlpha*=1-cenital;
      pared(x,y+b,z,a,0,alto,'#b1d1e6',.72);
      pared(x,y,z,0,b,alto,'#8eb7d5',.72);
      linea([[x,y,z+alto],[x,y+b,z+alto],[x+a,y+b,z+alto]],null,2.4,'#f8fcff');
      c.restore();
    }
    for (const x of [-258,104]) {
      pared(x,81,0,154,0,z,luz);
      pared(x+154,81,0,0,509,z,sombra);
      for(let j=0;cenital<1 && j<17;j++) {
        const y=83+29.85*j;
        pared(x+154,y,2,0,25.9,30,'#709ec0');
        for(const h of [10,18,26]) linea([[x+154,y,h],[x+154,y+26,h]],null,.65,'#d7eaf6');
      }
      plano(x,81,z,154,509,'#f9fdff',1.2);
    }
    plano(-104,318,z,208,27,'#f4fcff');
    pared(-104,318,0,208,0,z,'#8fbad7');
    if(abrir>0) {
      // Aulas exteriores, corredor longitudinal y despachos junto al patio.
      for(const sur of [false,true]) {
        const extremos=sur?[81,159,266,373,481,534,590]:[81,159,212,267,322,427,547,590];
        const xx=sur?165:-258;
        for(let i=extremos.length-2;i>=0;i--)
          sala(xx,extremos[i],93,extremos[i+1]-extremos[i],'#daebf6');
      }
      const interiores=[81,130,211,266,318,345,372,399,423,452,481,520,590];
      for(let i=interiores.length-2;i>=0;i--) {
        const y=interiores[i],l=interiores[i+1]-y;
        if(y===318) continue;
        sala(-145,y,41,l,'#deeff9');
        sala(104,y,41,l,y===345?'#ffebea':'#deeff9');
      }
      for(const x of [-145,104]) for(const y of [81,520]) {
        for(let n=0;n<11;n++) linea([[x+4,y+3+n*3.9,z],[x+36,y+3+n*3.9,z]],null,1,'#86a9c5');
      }
      // Las dos puertas de Delegación dan al pasillo del ala sur.
      for(const y of [345,372]) {
        pared(145,y,z,0,17,alto,'#b5d5e9',.8);
        pared(145,y+24,z,0,3,alto,'#b5d5e9',.8);
      }
    }
    for(const x of [-271,104]){
      pared(x,frente,0,167,0,z,luz,1.4);
      pared(x+167,frente,0,0,fondoHall,z,sombra);
      for(const h of [12,24]) linea([[x,frente,h],[x+167,frente,h]],null,.65,'#93b7cc');
    }
    for(const x of [-221,-190,-159]) pared(x,frente,22,3,0,13,'#386680');
    for(const y of [30,39,48]) pared(271,y,13,0,7,10,'#749dbb');
    pared(-104,18,0,208,0,z,'#39698d');
    for(let i=0;cenital<1 && i<7;i++) {
      const x=-104+29.714*i;
      pared(x,18,0,2.4,0,z,'#b8d7e9');
      linea([[x+16,18,0],[x+16,18,28]],null,.85,luz);
    }
    for(const h of [8,25,32]) linea([[-104,18,h],[104,18,h]],null,1,sombra);
    for(let i=0;i<9;i++) plano(-104,-19+i*4,i*.8,208,4,luz,.75);
    plano(-271,frente,z,167,fondoHall,'#e1f4ff');
    plano(104,frente,z,167,fondoHall,'#e1f4ff');
    plano(-104,18,z,208,63,'#f9fdff');
    if (abrir>0) {
      sala(168,frente,103,63,'#c7e4f6');
      sala(-271,frente,87,72,'#c7e4f6');
      sala(-184,frente,78,33,'#c7e4f6');
      if(rotulos>0) {
        c.save();
        c.globalAlpha=rotulos;
        c.fillStyle=tinta;
        const compact=canvas.clientWidth<440;
        c.font=compact?'54px Bebas, sans-serif':'44px Bebas, sans-serif';
        c.textAlign='center';
        c.textBaseline='middle';
        for(const [text,x] of [['7B',211],['7E',-211]]) c.fillText(text,...punto([x,235,z]),78);
        for(const [text,y,dir] of [['Trinquet',448,-1],['Hall',204,1]]) {
          const [u,v]=punto([0,y,z]);
          c.fillText(text,u,v,compact?184:168);
          c.beginPath();
          c.moveTo(u,v+dir*(compact?36:31));
          c.lineTo(u,v+dir*82);
          c.moveTo(u-16,v+dir*65);
          c.lineTo(u,v+dir*82);
          c.lineTo(u+16,v+dir*65);
          c.strokeStyle=tinta;
          c.lineWidth=6;
          c.lineCap='round';
          c.stroke();
        }
        c.restore();
      }
    }
    if(foco>0){
      c.save();
      c.globalAlpha=foco;
      const roof=z+alto+1;
      pared(104,345,z,41,0,alto,'#b6173c',1,'#9b1539');
      pared(145,345,z,0,27,alto,'#dd294b',1,'#9b1539');
      plano(104,345,roof,41,27,'#ff485a',1.6);
      linea([[104,345,roof],[145,345,roof],[145,372,roof],[104,372,roof],[104,345,roof]],null,1.8,'#a30e32');
      const [px,py]=punto([124.5,358.5,roof]);
      // V.7B.0.021. La línea une el despacho con el enlace al plano oficial.
      if(rotulos>0) {
        c.save();
        c.globalAlpha=rotulos;
        c.beginPath();
        c.moveTo(px+21,py);
        c.lineTo(622,py);
        c.strokeStyle='#ad0b30';
        c.lineWidth=4;
        c.stroke();
        c.restore();
      }
      c.translate(px,py);
      c.scale(1.38,1.38);
      c.fillStyle='#be1034';
      c.strokeStyle='white';c.lineWidth=3;
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-3,-8,-21,-19,-21,-33);
      c.arc(0,-33,21,Math.PI,0);c.bezierCurveTo(21,-19,3,-8,0,0);
      c.fill();c.stroke();
      c.beginPath();c.arc(0,-33,7,0,Math.PI*2);c.fillStyle='white';c.fill();
      c.restore();
    }
  }


  c.lineJoin='round';
  c.globalAlpha=.48*(1-cenital);
  for(const x of [-258,-104,104,258]) linea([[x,-90,0],[x,678,0]],null,.8);
  for(const y of [0,266,590]) linea([[-332,y,0],[337,y,0]],null,.8);
  c.globalAlpha=1-cenital;
  plano(-308,-55,0,615,681,'#d9edf9',.65);
  c.globalAlpha=1;
  plano(-258,0,0,516,590,'#c6e7f5');
  plano(-92,94,0,184,210,'#acd5d9');
  plantaCero();
  if (abrir>=1) return;
  c.globalAlpha=1-ease((abrir-.35)/.65);
  c.translate(0,-abrir*322);
  ala(-258,false);
  cuerpo(-104,318,0,208,29,141);
  huecos(-104,318,0,7,4,208,false,true);
  ala(104,true);
  acceso();
  for(const [x,y,texto] of [[-198,inicioAlas+125,'7E'],[183,inicioAlas+125,'7B']]) {
    const [u,v]=punto([x,y,180]);
    c.fillStyle=tinta; c.lineWidth=1.2;
    c.beginPath(); c.arc(u,v,3,0,Math.PI*2); c.fill();
    c.beginPath(); c.moveTo(u,v); c.lineTo(u,v-54); c.lineTo(u+14,v-64); c.stroke();
    c.font='bold 23px monospace'; c.lineWidth=6; c.strokeStyle='#d9f0fc';
    c.strokeText(texto,u+18,v-59); c.fillText(texto,u+18,v-59); c.strokeStyle=tinta;
  }
}


const $=s=>document.querySelector(s);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const canvas=$('#school'),drawing=$('.drawing'),pin=$('#pin'),toggleMap=$('#togglemap');
const desc=canvas.getAttribute('aria-label');
const contact=location.pathname.startsWith('/contacto');
let progress=-1,forced=null,target=0,raf=0,previous=0;
function render(value){
 if(Math.abs(progress-value)<.0002)return;
 progress=value;
 escuela(canvas,0,0,value);
 const opened=value>.86;
 pin.hidden=!opened;
 drawing.classList.toggle('open',value>.55);
 drawing.classList.toggle('routed',value>.91);
 toggleMap.setAttribute('aria-expanded',String(opened));
 toggleMap.firstChild.textContent=opened?'Ver edificio 3D ':'Ver planta 0 ';
 canvas.setAttribute('aria-label',opened?'Planta 0. Trinquet arriba y hall abajo. Desde el hall toma el pasillo derecho del ala 7B. El despacho V.7B.0.021 está a la izquierda tras la pasarela.':desc);
}
function tick(t){
 raf=0;
 const dt=Math.min(64,t-previous);previous=t;
 const next=progress+(target-progress)*(1-Math.exp(-dt/88));
 if(motion.matches||Math.abs(target-next)<.002||progress<0)render(target);
 else{render(next);raf=requestAnimationFrame(tick)}
}
function seek(value){
 target=value;
 if(motion.matches||progress<0){render(value);return}
 if(!raf){previous=performance.now();raf=requestAnimationFrame(tick)}
}
function follow(){
 if(forced!==null||motion.matches||document.activeElement===pin)return;
 const r=canvas.getBoundingClientRect();
 const center=r.top+r.height/2;
 seek(clamp((innerHeight*.56-center)/(innerHeight*.27)));
}
function setMap(open){forced=open?1:0;seek(forced)}
toggleMap.onclick=()=>{
 // A mitad del recorrido automático, actuar según la etiqueta visible.
 setMap(forced===null?pin.hidden:forced===0);
 const r=drawing.getBoundingClientRect();
 if(r.bottom>innerHeight-8||r.top<0)drawing.scrollIntoView({block:'center'});
};
// El mismo fragmento no vuelve a disparar hashchange si ya estamos en el plano.
$('#results').addEventListener('click',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const link=e.target.closest('a[href]');
 if(link?.origin===location.origin&&link.pathname===location.pathname&&link.hash==='#ubicacion')setMap(true);
});
let scrolling=false;
if(!contact)window.addEventListener('scroll',()=>{
 if(!scrolling)requestAnimationFrame(()=>{
  scrolling=false;follow();
  const r=canvas.getBoundingClientRect();
  if(forced!==null&&(r.bottom<0||r.top>innerHeight)&&location.hash!=='#ubicacion')forced=null;
 });
 scrolling=true;
},{passive:true});
// El grosor de las líneas depende del tamaño de la vista, incluso con plano fijo.
let narrow=canvas.clientWidth<440;
window.addEventListener('resize',()=>{
 const next=canvas.clientWidth<440;
 if(next!==narrow){
   narrow=next;
   escuela(canvas,0,0,progress);
 }
 follow();
});
motion.addEventListener('change',()=>{if(!motion.matches)follow();else seek(target)});
if(contact||location.hash==='#ubicacion'){forced=1;target=1;render(1)}else{render(0);follow()}
window.addEventListener('hashchange',()=>{if(location.hash==='#ubicacion')setMap(true)});
// El texto del lienzo no se actualiza al terminar de cargar la fuente.
if(!document.fonts.check('44px Bebas')){
 document.fonts.load('44px Bebas').then(()=>{
   if(progress>.68)escuela(canvas,0,0,progress);
 }).catch(()=>{}); // El plano sigue disponible con la fuente de sistema.
}
const save=$('#saveMap');
if(save && HTMLCanvasElement.prototype.toBlob && window.Path2D){
 save.hidden=false;
 save.onclick=async()=>{
   // En Contacto algunas fuentes solo se usan al exportar.
   await Promise.allSettled(['76px Bebas','82px Yellowtail','700 28px DM','500 36px DM'].map(font=>document.fonts.load(font)));
   const image=document.createElement('canvas'),plan=document.createElement('canvas');
   image.width=1455;image.height=1668;
   plan.width=1455;plan.height=1050;
   escuela(plan,0,0,1);
   const ctx=image.getContext('2d');
   ctx.fillStyle='#fff3e0';ctx.fillRect(0,0,image.width,image.height);
   ctx.scale(1.5,1.5);
   const ink='#202031',red='#ad0b30';
   ctx.save();
   ctx.translate(56,41);
   ctx.scale(1.25,1.25);
   ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle=ink;
   ctx.stroke(new Path2D($('#i-logo path').getAttribute('d')));
   ctx.restore();
   ctx.fillStyle=ink;ctx.font='700 31px DM, sans-serif';
   ctx.fillText('DEETSIADI',144,73,230);
   ctx.textAlign='right';ctx.fillText('UPV  /  Campus de Vera',914,73,485);
   ctx.textAlign='left';
   ctx.font='76px Bebas, sans-serif';ctx.fillText('Del hall a',56,174,320);
   const nameX=72+Math.min(320,ctx.measureText('Del hall a').width);
   ctx.font='82px Yellowtail, cursive';ctx.fillStyle=red;
   ctx.fillText('la Dele',nameX,174,340);
   ctx.save();ctx.translate(0,186);
   ctx.drawImage(plan,0,0,970,700);
   ctx.strokeStyle=ctx.fillStyle='#ad0b30';
   ctx.lineWidth=7;ctx.lineCap='round';
   ctx.stroke(new Path2D($('#way').getAttribute('d')));
   ctx.beginPath();ctx.arc(340,617,10,0,Math.PI*2);ctx.fill();
   ctx.font='72px Bebas, sans-serif';ctx.fillText('V.7B.0.021',640,290,280);
   ctx.font='700 34px DM, sans-serif';ctx.fillStyle=ink;
   ctx.fillText('7B, planta 0',640,344,280);
   ctx.restore();
   ctx.fillStyle=ink;ctx.font='500 36px DM, sans-serif';
   ctx.fillText('Desde el hall, toma el pasillo de la derecha.',56,924,858);
   ctx.fillText('Cruza la pasarela y mira a la izquierda.',56,975,858);
   ctx.fillStyle='#c9bfb1';ctx.fillRect(56,1012,858,2);
   ctx.font='700 31px DM, sans-serif';ctx.fillStyle=ink;
   ctx.fillText('deetsiadi.com/contacto/',56,1072,520);
   ctx.textAlign='right';ctx.fillText('963 879 189',914,1072,300);
   image.toBlob(blob=>{
     if(!blob){location.assign(pin.href);return}
     const link=document.createElement('a');
     link.href=URL.createObjectURL(blob);
     link.download='DEETSIADI-planta-0.png';
     link.click();
     setTimeout(()=>URL.revokeObjectURL(link.href),30000);
   });
 };
}
})();
