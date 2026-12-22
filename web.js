const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 git:'<path stroke="none" fill="currentColor" d="M12 1a11 11 0 0 0-3.48 21.43c.55.1.76-.24.76-.53v-2.05c-3.06.66-3.71-1.3-3.71-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.11.08 1.7 1.14 1.7 1.14.98 1.68 2.58 1.19 3.2.91.1-.71.39-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .92-.29 3.03 1.13a10.46 10.46 0 0 1 5.5 0c2.11-1.42 3.04-1.13 3.04-1.13.6 1.52.22 2.64.11 2.92a4.28 4.28 0 0 1 1.13 2.96c0 4.23-2.57 5.16-5.02 5.44.4.34.75 1 .75 2.02v3c0 .29.2.64.76.53A11 11 0 0 0 12 1"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="M5 5l14 14M19 5 5 19"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 prev:'<path stroke-width="2.3" d="m14.5 6-6 6 6 6"/>',
 next:'<path stroke-width="2.3" d="m9.5 6 6 6-6 6"/>',
 plus:'<path stroke-width="2" d="M5 12h14M12 5v14"/>',
 play:'<path fill="currentColor" d="m7 4 12 8-12 8Z"/>',pause:'<path stroke-width="3" d="M8 5v14M16 5v14"/>',
 book:'<path d="M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6"/>'
};
function icon(id){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>'}
$$('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
let endShow,focusSlide=0;
function desplazar(){
 const rail=$('#rail'),prev=$('#prev'),next=$('#next'),items=$$('#rail .card');
 const stops=()=>items.map(card=>Math.min(rail.scrollWidth-rail.clientWidth,card.offsetLeft-items[0].offsetLeft));
 const sync=()=>{
 const x=rail.scrollLeft;prev.disabled=x<2;next.disabled=x>=rail.scrollWidth-rail.clientWidth-2;
 focusSlide=stops().reduce((k,v,i,arr)=>Math.abs(v-x)<Math.abs(arr[k]-x)?i:k,0);
 };
 const go=(index,behavior=motion())=>rail.scrollTo({left:stops()[Math.max(0,Math.min(index,items.length-1))],behavior});
 prev.onclick=()=>go(focusSlide-1);next.onclick=()=>go(focusSlide+1);
 rail.onkeydown=e=>{
 const move={ArrowRight:focusSlide+1,ArrowLeft:focusSlide-1,Home:0,End:items.length-1};
 if(Object.hasOwn(move,e.key)){e.preventDefault();go(move[e.key]);if(e.target!==rail)items[Math.min(items.length-1,Math.max(0,move[e.key]))].focus({preventScroll:true})}
 };
 rail.onscroll=sync;
 let origin,dragged=false;
 rail.onpointerdown=e=>{
 if(e.pointerType!=='mouse'||e.button!==0)return;
 origin=[e.clientX,rail.scrollLeft,focusSlide];dragged=false
 };
 rail.onpointermove=e=>{
 if(!origin||!e.buttons)return;
 const dx=origin[0]-e.clientX;
 if(!dragged&&Math.abs(dx)<6)return;
 dragged=true;rail.setPointerCapture(e.pointerId);rail.classList.add('drag');rail.scrollLeft=origin[1]+dx
 };
 const release=e=>{
 if(!origin)return;
 if(dragged){
 const dx=origin[0]-e.clientX,position=Math.abs(dx)>30?origin[2]+Math.sign(dx):origin[2];
 rail.classList.remove('drag');go(position);
 }
 origin=null
 };
 rail.onpointerup=release;rail.onpointercancel=release;
 rail.onpointerleave=()=>{if(!dragged)origin=null};
 rail.addEventListener('click',e=>{if(dragged&&e.detail){dragged=false;e.preventDefault();e.stopPropagation()}},true);
 go(focusSlide,'instant');sync();
 window.addEventListener("resize",sync);
}
if($('#rail'))desplazar();
const nav=$('#nav'),menu=$('#menu'),busca=$('#finder'),query=$('#query');
// One navigation across every Cathedral section, including older articles.
const route=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
const primary=[["index.html", "Inicio"], ["index.html#divisiones", "Divisiones"], ["investigaciones.html", "Investigaciones"], ["division-engineering.html", "Ingeniería"], ["biblioteca.html", "Biblioteca"], ["aprende.html", "Aprende conmigo"], ["atlas.html", "Atlas"], ["sobre-mi.html", "Sobre mí"]];
const currentRoute=route==='index'?'index.html':route==='sobre-mi'?'sobre-mi.html':route==='biblioteca'?'biblioteca.html':route==='atlas'?'atlas.html':route==='aprende'||route==='mi-estudio'||route.startsWith('aprender-')?'aprende.html':['division-engineering','division-silicon','division-materials','scg','omp','ophanim','desarrollos'].includes(route)?'division-engineering.html':(route==='advanced'||route==='electicist-agent-economy'||route.startsWith('division-'))?'index.html#divisiones':'investigaciones.html';
if(nav){
 nav.setAttribute('aria-label','Navegación principal');
 nav.replaceChildren(...primary.map(([href,label])=>{const a=document.createElement('a');a.href=href;a.textContent=label;if(href===currentRoute){a.className='on';a.setAttribute('aria-current',href.includes('#')?'location':'page')}return a}));
}
const brand=$('header .brand');if(brand)brand.href='index.html';
$('header')?.classList.add('catedral-header');
// Preserve legacy anchors as direct links instead of an intermediate home redirect.
for(const a of $$('a[href]')){
 const href=a.getAttribute('href');
 if(/^(?:index\.html|https:\/\/johanska\.github\.io\/)(?:#(?:diamante|investigaciones|productos|lectura|nombres|plano|rail|openModel))$/.test(href))a.href='investigaciones.html'+href.slice(href.indexOf('#'));
}
function plegar(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.addEventListener('click',plegar);
const normalizar=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/–/g,'-');
function filtrar(s){return indice.filter(row=>normalizar(row.join(' ')).includes(normalizar(s.trim())))}
function resultados(){
 const nodos=filtrar(query.value).map(([id,t,a])=>{
  const n=document.createElement('a');n.href=id+'.html';n.className='row';n.rel='noopener';n.target='_blank';n.textContent=t+' · '+a;n.onclick=()=>busca.close();return n
 });
 $('#results').replaceChildren(...(nodos.length?nodos:['Sin coincidencias.']))
}
$('#search').onclick=()=>{plegar();query.value='';resultados();busca.showModal();query.focus()};
$('#close').onclick=()=>busca.close();query.oninput=resultados;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')plegar();
 if(!document.querySelector('dialog[open]')&&!document.body.classList.contains('oph-chat-open')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click()}
});
if($('#filtro'))$('#filtro').oninput=e=>{
 const links=new Set(filtrar(e.target.value).map(row=>row[0]+'.html'));
 const rows=$$('#catalogo a');rows.forEach(a=>a.hidden=!links.has(a.getAttribute('href')));
 $('#vacio').hidden=rows.some(a=>!a.hidden)
};
// Personal study space: a navigation link, not an authentication control.
(()=>{const tools=document.querySelector('header .tools');if(!tools||tools.querySelector('.study-account'))return;const a=document.createElement('a');a.className='study-account';a.href='mi-estudio.html';a.title='Mi espacio de estudio';a.setAttribute('aria-label','Mi espacio de estudio');if(location.pathname.endsWith('/mi-estudio.html'))a.setAttribute('aria-current','page');a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M4.6 20v-1.6a7.4 7.4 0 0 1 14.8 0V20"/></svg>';tools.insertBefore(a,tools.querySelector('#menu'));})();

