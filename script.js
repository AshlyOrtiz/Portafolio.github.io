/* ====== TUS PROYECTOS: edita aquí ======
texto: la explicación de cada proyecto (entre comillas simples).
video: enlace de YouTube o Vimeo (opcional).
   Los primeros 2 de cada lista son los que salen en la página principal. */
const PROYECTOS = {
    interactivos: [
        { img: 'haiku', titulo: 'Haiku generativo', texto: 'Programa desarrollado con Touchdesigner y Python, cambia haikus de manera aleatoria con un botón.', video: 'https://youtu.be/SaaFmscImV4' },
        { img: 'sonorov', titulo: 'Dispositivo sonoro interactivo (con visuales)', texto: 'Prgroma desarrollado en Touchdesigner, Arduino IDE y VCV Rack, microcontrolador programado para reaccionar al audio, encender luces de la tarjeta y mandar señal de video para generar visuales.', video: 'https://youtube.com/shorts/8d6Rp5gRE-k' },
        { img: 'chihiro', titulo: 'Test nube de partículas Chihiro', texto: 'Programa desarrollado en Touchdesigner con un sistema de partículas reactivas con modelos 3d.', video: 'https://youtu.be/91Ws9R5UsWg' },
        { img: 'part1', titulo: 'Nube de partículas audioreactivo 1', texto: 'Sistema de particulas audoreactivas desarrolladas en Touchdesigner, con animación de cámara.', video: 'https://youtube.com/shorts/pzWyr_HH3is' },
        { img: 'part2', titulo: 'Nube de partículas audioreactivo 2', texto: 'Sistema de particulas audoreactivas desarrolladas en Touchdesigner.', video: 'https://youtube.com/shorts/E1TIhQNth48' },
        { img: 'fluido', titulo: 'Fluido interactivo', texto: 'Programa desarrollada en Touchdseginer y Python, interactivo a gestos de mano con sensor de captura de movimiento.', video: 'https://youtu.be/5kEmn_5spuQ' },
        { img: 'blob', titulo: 'Prueba blob audioreactivo', texto: 'Programa de visual audioreactivo desarrollado en Touchdesigner, a base de un video que se modifica con frecuencias del audio.', video: 'https://youtu.be/J6_Fo2sZYvo' },
        { img: 'nubes', titulo: 'Nubes audioreactivas', texto: 'Programa de visual audioreactivo desarrollado en Touchdesigner, a base de un video que reacciona a frecuencias del audio.', video: 'https://youtu.be/7dyjQR9cRDg' },
        { img: 'naturaleza', titulo: 'Instalación "Naturaleza Interactiva"', texto: 'Instalación interactiva programada con Touchdesigner, consiste de un videomapping con sistema de particulas que reaccionan a la interacción de visitantes con un sensor de captura de movimiento.', video: 'https://youtu.be/FJvMU1fydpc' },
        { img: 'lego', titulo: 'Visual generativo de lego con cámara', texto: 'Programa desarrollado con Touchdesigner, visual generativo con estetica de LEGO con resolucion adapatable.', video: 'https://youtube.com/shorts/U1UHfVXYYZc' },
        { img: 'filtro', titulo: 'Filtro Meta Spark', texto: 'Desarrollo de filtro compatible con Meta Spark, con tracker de rostro y animaciones incluidas. ', video: 'https://youtube.com/shorts/Jx9JbkkfCo4' },
        { img: 'sonoro', titulo: 'Dispositivo sonoro interactivo', texto: 'Microcontrolador programado con Arduion IDE y VCV Rack, el dispositivo reacciona al microfono encendiendo leds de la tarjeta y mandando señal de audio al programa.', video: 'https://youtube.com/shorts/AQg0luy9us8' },
        { img: 'trace', titulo: 'Trace line test', texto: 'Programa desarrollado en Touchdesigner, captura de video con visuales generativos.', video: 'https://youtu.be/PCpyb3YZJXU' },
    ],
    museo: [
        { titulo: 'Montaje de exposición', color: 'naranja', texto: 'Modelado y render de propuesta museografica para montaje y un prototipo de pieza.', fotos: [{ img: 'montaje', titulo: 'Conceptualización del montaje' }, { img: 'prototipo', titulo: 'Prototipo de una pieza' }] },
        { titulo: 'Diseño para escaparate', color: 'rojo', texto: 'Diseño y montaje fotografico para el posterior corte/instalación del vinil para exposición.', fotos: [{ img: 'escaparate', titulo: 'Fotomontaje' }, { img: 'vinil', titulo: 'Vinil instalado' }] },
        { titulo: 'Interfaz de exhibición', color: 'naranja', texto: 'Diseño de interface con tematica de día de muertos para exhibición de museo con un escaner interactivo.', fotos: [{ img: 'calaveritas', titulo: 'Calaveritas de azúcar' }, { img: 'dibujo', titulo: 'Dale vida a tu dibujo' }] },
    ],
    diseno: [
        { titulo: 'Vinil para escaparate de teatro', color: 'naranja', texto: 'Diseño, corte e intalación de vinil para escaparate de un museo.', fotos: [{ img: 'teatro', titulo: 'Conceptualización' }, { img: 'teatro2', titulo: 'En ejecución' }] },
        { titulo: '"Cartas de poder"', color: 'rojo', texto: 'Diseño e impresión de cartas para actividad didactica de un museo.', fotos: [{ img: 'cartas', titulo: 'Conceptualización' }, { img: 'cartas2', titulo: 'En ejecución' }] },
        { titulo: '"Buscadores del polen"', color: 'verde', texto: 'Diseño e impresión de cartas para actividad didactica de un museo.', fotos: [{ img: 'polen', titulo: 'Tablero y cartas' }, { img: 'polen2', titulo: 'En ejecución' }] },
    ],
    ilustracion: [
        { img: 'tor1', titulo: 'Ilustración digital', texto: '' },
        { img: 'tor2', titulo: 'Ilustración digital', texto: '' },
        { img: 'amelie', titulo: 'Ilustración digital', texto: '' },
        { img: 'manos', titulo: 'Ilustración digital', texto: '' },
        { img: 'yiyi', titulo: 'Ilustración digital', texto: '' },
        { img: 'azul', titulo: 'Ilustración digital', texto: '' },
        { img: 'tinta1', titulo: 'Tinta sobre papel', texto: 'Ilustración tradicional con tinta sobre papel.' },
        { img: 'tinta2', titulo: 'Tinta sobre papel', texto: 'Ilustración tradicional con tinta sobre papel.' },
        { img: 'mixta1', titulo: 'Técnica mixta', texto: 'Ilustración tradicional con tinta y gouache sobre papel.' },
        { img: 'mixta2', titulo: 'Técnica mixta', texto: 'Ilustración tradicional con tinta y gouache sobre papel.' },
        { img: 'digital1', titulo: 'Ilustración digital', texto: '' },
        { img: 'digital2', titulo: 'Ilustración digital', texto: '' },
    ]
};

/* ====== Galerías y ventanas ====== */
const $ = s => document.querySelector(s);
const src = n => (window.IMGS && IMGS[n]) || `img/${n}.webp`;
const COLORES = ['verde', 'naranja', 'azul', 'rojo', 'amarillo'];
const HEX = { rojo: '#d90808', verde: '#07a35a', azul: '#375ca3', naranja: '#f08221', amarillo: '#f2bd27' };
const garabato = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 34' fill='none' stroke='${c}' stroke-width='4' stroke-linecap='round'><path d='M4 26C30 30 34 6 22 6S14 28 44 26 58 6 46 6 38 28 68 26 82 6 70 6 62 28 92 26 106 6 94 6 88 24 116 26'/></svg>`)}")`;

function galeria(caja, lista, max){
  lista.slice(0,max).forEach((p,i)=>{
    const art = document.createElement('article');
    art.className = 'marco';
    art.style.setProperty('--c', HEX[COLORES[i%5]]);
    art.style.setProperty('--giro', [-1.2,1,-.6,1.2][i%4]+'deg');
    art.style.setProperty('--garabato', garabato(HEX[COLORES[(i+3)%5]]));
    art.innerHTML = `<button class="foto" aria-label="Ver en grande"><img src="${src(p.img)}" alt=""></button><h3></h3><p class="desc"></p>`;
    art.querySelector('h3').textContent = p.titulo + (p.video ? ' ▶' : '');
    art.querySelector('.desc').textContent = p.texto;
    art.querySelector('.foto').onclick = () => abrir(lista,i);
    caja.append(art);
  });
}
function ventanas(caja, lista, max){
  lista.slice(0,max).forEach(p=>{
    const v = document.createElement('article');
    v.className = 'ventana';
    v.style.setProperty('--c', HEX[p.color]);
    v.innerHTML = `<div class="barra"><h3></h3><i aria-hidden="true">●●●</i></div><div class="fotos"></div><p class="desc"></p>`;
    v.querySelector('h3').textContent = p.titulo;
    v.querySelector('.desc').textContent = p.texto;
    p.fotos.forEach((f,i)=>{
      const b = document.createElement('button');
      b.className = 'foto';
      b.innerHTML = `<img src="${src(f.img)}" alt="${f.titulo}">`;
      b.onclick = () => abrir(p.fotos,i);
      v.children[1].append(b);
    });
    if(matchMedia('(min-width:1000px) and (pointer:fine)').matches) arrastrable(v);
    caja.append(v);
  });
}
let z = 1;
function arrastrable(v){
  const barra = v.firstChild; let x=0,y=0,ox,oy;
  barra.onpointerdown = e => {ox=e.clientX-x; oy=e.clientY-y; barra.setPointerCapture(e.pointerId); v.style.zIndex=++z;};
  barra.onpointermove = e => {
    if(!barra.hasPointerCapture(e.pointerId)) return;
    x=e.clientX-ox; y=e.clientY-oy; v.style.transform=`translate(${x}px,${y}px) rotate(${x/90}deg)`;
  };
  barra.ondblclick = () => {x=y=0; v.style.transform='';};
}

/* ====== Visor ====== */
function embed(url){
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  if(yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  return vm ? `https://player.vimeo.com/video/${vm[1]}` : null;
}
let grupo = [], actual = 0, inicioX = null;
function abrir(lista,i){ grupo=lista; mostrar(i); $('#visor').showModal(); }
function mostrar(i){
  actual = (i+grupo.length)%grupo.length;
  const {img,titulo,video} = grupo[actual];
  const e = video && embed(video);
  $('#medio').innerHTML = e ? `<iframe src="${e}" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"${video.includes('/shorts/')?' class="vertical"':''}></iframe>` : `<img src="${src(img)}" alt="">`;
  $('#pie').textContent = titulo;
  if(video) $('#pie').innerHTML += ` · <a href="${video}" target="_blank" rel="noopener">Abrir en YouTube</a>`;
}
$('#antes').onclick = () => mostrar(actual-1);
$('#despues').onclick = () => mostrar(actual+1);
$('#visor').onkeydown = e => {if(e.key==='ArrowLeft') mostrar(actual-1); if(e.key==='ArrowRight') mostrar(actual+1);};
$('#visor').addEventListener('touchstart', e => inicioX = e.touches.length===1 ? e.touches[0].clientX : null, {passive:true});
$('#visor').addEventListener('touchend', e => {
  if(inicioX===null) return;
  const dx = e.changedTouches[0].clientX-inicioX;
  if(Math.abs(dx)>50) mostrar(actual+(dx<0?1:-1));
}, {passive:true});
$('#cerrar').onclick = () => $('#visor').close();
$('#visor').onclick = e => {if(e.target.id==='visor') e.target.close();};
$('#visor').onclose = () => $('#medio').innerHTML='';

document.querySelectorAll('[data-cat]').forEach(caja => {
  const dibujarCon = caja.classList.contains('ventanas') ? ventanas : galeria;
  dibujarCon(caja, PROYECTOS[caja.dataset.cat], +caja.dataset.max || Infinity);
});

/* ====== Menú desplegable en celular ====== */
const menu = $('#menu');
function abrirMenu(si){
  menu.setAttribute('aria-expanded', si);
  menu.textContent = si ? '✕ Cerrar' : '☰ Menú';
}
menu.onclick = () => abrirMenu(menu.getAttribute('aria-expanded')!=='true');
$('#enlaces').onclick = e => {if(e.target.closest('a')) abrirMenu(false);};
addEventListener('keydown', e => {if(e.key==='Escape') abrirMenu(false);});
addEventListener('click', e => {if(!e.target.closest('nav')) abrirMenu(false);});

if($('#particulas')){
/* ====== Portada de partículas (reacciona al cursor y al micrófono) ====== */
const lienzo = $('#particulas'), ctx = lienzo.getContext('2d');
const titulo = new Image();
let puntos = [], mouse = {x:-999,y:-999}, analizador, datos, audio, flujo;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

function armar(){
  const w = lienzo.clientWidth, h = lienzo.clientHeight, d = Math.min(devicePixelRatio,2);
  if(!w || !h) return;
  lienzo.width = w*d; lienzo.height = h*d; ctx.setTransform(d,0,0,d,0,0);
  const escala = Math.min(w/titulo.width, h/titulo.height);
  const tw = Math.round(titulo.width*escala), th = Math.round(titulo.height*escala);
  const tmp = document.createElement('canvas'); tmp.width=tw; tmp.height=th;
  const t = tmp.getContext('2d'); t.drawImage(titulo,0,0,tw,th);
  const px = t.getImageData(0,0,tw,th).data, paso = w<600 ? 3 : 4;
  puntos = [];
  for(let y=0;y<th;y+=paso) for(let x=0;x<tw;x+=paso)
    if(px[(y*tw+x)*4+3]>128){
      const hx = x+(w-tw)/2, hy = y+(h-th)/2;
      puntos.push({hx,hy,x:quieto?hx:Math.random()*w,y:quieto?hy:Math.random()*h,vx:0,vy:0,r:paso*.72});
    }
}
function animar(){
  let volumen = 0;
  if(analizador){
    analizador.getByteTimeDomainData(datos);
    for(const v of datos) volumen += ((v-128)/128)**2;
    volumen = Math.min(Math.sqrt(volumen/datos.length)*5, 1.5);
  }
  ctx.clearRect(0,0,lienzo.clientWidth,lienzo.clientHeight);
  ctx.fillStyle = HEX.rojo;
  for(const p of puntos){
    const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.hypot(dx,dy);
    if(d<70 && d>0){p.vx+=dx/d*(70-d)/14; p.vy+=dy/d*(70-d)/14;}
    if(volumen>.08){p.vx+=(Math.random()-.5)*volumen*7; p.vy+=(Math.random()-.5)*volumen*7;}
    p.vx+=(p.hx-p.x)*.03; p.vy+=(p.hy-p.y)*.03; p.vx*=.86; p.vy*=.86;
    p.x+=p.vx; p.y+=p.vy;
    ctx.fillRect(p.x,p.y,p.r*(1+volumen),p.r*(1+volumen));
  }
  requestAnimationFrame(animar);
}
function mover(x,y){const r=lienzo.getBoundingClientRect(); mouse={x:x-r.left,y:y-r.top};}
const soltar = () => mouse={x:-999,y:-999};
function explotar(cx,cy,fuerza){
  if(quieto) return;
  for(const p of puntos){
    const dx=p.x-cx, dy=p.y-cy, d=Math.hypot(dx,dy)||1, f=Math.max(0,1-d/260)*fuerza;
    p.vx+=dx/d*f+(Math.random()-.5)*f; p.vy+=dy/d*f+(Math.random()-.5)*f;
  }
}
// los eventos touch siguen el dedo aunque la página se esté desplazando
for(const ev of ['touchstart','touchmove'])
  lienzo.addEventListener(ev, e => mover(e.touches[0].clientX,e.touches[0].clientY), {passive:true});
lienzo.addEventListener('touchend', soltar);
lienzo.addEventListener('touchcancel', soltar);
lienzo.onpointermove = e => {if(e.pointerType==='mouse') mover(e.clientX,e.clientY);};
lienzo.onpointerleave = soltar;
lienzo.onclick = e => {
  const r=lienzo.getBoundingClientRect();
  explotar(e.clientX-r.left,e.clientY-r.top,28); navigator.vibrate?.(15);
};
let ultimaSacudida = 0, sacudiendo = false;
function sacudida(e){
  const a=e.accelerationIncludingGravity; if(!a) return;
  if(Math.hypot(a.x,a.y,a.z)>18 && Date.now()-ultimaSacudida>500){
    ultimaSacudida=Date.now(); navigator.vibrate?.(40);
    for(const p of puntos){p.vx+=(Math.random()-.5)*45; p.vy+=(Math.random()-.5)*45;}
  }
}
$('#agitar').onclick = async () => {
  const b=$('#agitar');
  if(sacudiendo){removeEventListener('devicemotion',sacudida); sacudiendo=false; b.setAttribute('aria-pressed',false); b.textContent='📳 Agitar para revolver'; return;}
  try{
    if(!window.DeviceMotionEvent) throw 0;
    if(DeviceMotionEvent.requestPermission && await DeviceMotionEvent.requestPermission()!=='granted') throw 0;
    addEventListener('devicemotion',sacudida); sacudiendo=true;
    b.setAttribute('aria-pressed',true); b.textContent='¡Agita tu cel!';
  }catch{ b.textContent='Tu equipo no lo permitió'; }
};
titulo.onload = () => {armar(); animar(); addEventListener('resize', ()=>{if(lienzo.width!==Math.round(lienzo.clientWidth*Math.min(devicePixelRatio,2))) armar();});};
titulo.src = (!window.IMGS && window.PORTADA) || src('t-portada');

$('#mic').onclick = async () => {
  const b = $('#mic');
  if(flujo){flujo.getTracks().forEach(t=>t.stop()); audio.close(); flujo=analizador=null; b.setAttribute('aria-pressed',false); b.textContent='🎤 Que escuchen mi voz'; return;}
  try{
    flujo = await navigator.mediaDevices.getUserMedia({audio:true});
    audio = new AudioContext(); analizador = audio.createAnalyser(); datos = new Uint8Array(analizador.fftSize);
    audio.createMediaStreamSource(flujo).connect(analizador);
    b.setAttribute('aria-pressed',true); b.textContent='Escuchando… toca para apagar';
  }catch{ b.textContent='No se pudo usar el micrófono'; }
};

}

/* ====== Rayar la página ====== */
const trazos = $('#trazos'), t = trazos.getContext('2d');
let color = HEX.rojo, ultimo = null;
function medir(){trazos.width=innerWidth; trazos.height=innerHeight;}
medir(); addEventListener('resize',medir);
Object.values(HEX).forEach((c,i)=>{
  const b=document.createElement('button');
  b.style.background=c; b.setAttribute('aria-label','Color '+Object.keys(HEX)[i]); b.setAttribute('aria-pressed',i===0);
  b.onclick=()=>{color=c; [...$('#paleta').children].forEach(o=>o.setAttribute('aria-pressed',o===b));};
  $('#paleta').append(b);
});
$('#dibujar').onclick = () => {
  const on = document.body.classList.toggle('rayando');
  $('#dibujar').setAttribute('aria-pressed',on);
  $('#dibujar').innerHTML = on ? 'Listo' : '✏️<span class="solo-pc"> Rayar la página</span>';
  $('#paleta').hidden = $('#borrar').hidden = !on;
};
$('#borrar').onclick = () => t.clearRect(0,0,trazos.width,trazos.height);
trazos.onpointerdown = e => {ultimo=[e.clientX,e.clientY]; trazos.setPointerCapture(e.pointerId);};
trazos.onpointerup = trazos.onpointercancel = () => ultimo=null;
trazos.onpointermove = e => {
  if(!ultimo) return;
  t.strokeStyle=color; t.lineWidth=5; t.lineCap='round';
  t.beginPath(); t.moveTo(...ultimo); ultimo=[e.clientX,e.clientY]; t.lineTo(...ultimo); t.stroke();
};

/* ====== En celular las tarjetas se animan al quedar al centro ====== */
if(matchMedia('(hover: none)').matches){
  const ver = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('activa', e.isIntersecting)), {threshold:.9});
  document.querySelectorAll('.marco').forEach(m => ver.observe(m));
}