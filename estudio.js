(()=>{
'use strict';
const KEY='catedral-study-v1';
const BASE='matematicas-lineal-independencia-bases-y-dimension';
const empty=()=>({version:1,viewed:{},completed:{},challenges:{},mastery:0,masteryHistory:[]});
function normalize(raw){
 const s=empty();
 if(!raw||raw.version!==1)return s;
 for(const k of ['viewed','completed','challenges']){
  if(raw[k]&&typeof raw[k]==='object'&&!Array.isArray(raw[k])){
   for(const [id,value] of Object.entries(raw[k]))if(/^[a-z0-9-]{1,140}$/.test(id)&&value===true)Object.defineProperty(s[k],id,{value:true,writable:true,enumerable:true,configurable:true});
  }
 }
 if(Number.isInteger(raw.mastery)&&raw.mastery>=0&&raw.mastery<=10)s.mastery=raw.mastery;
 if(Array.isArray(raw.masteryHistory))s.masteryHistory=raw.masteryHistory.slice(0,10).filter(x=>x&&Number.isInteger(x.level)&&x.level>=1&&x.level<=s.mastery&&typeof x.date==='string'&&Number.isInteger(x.topics)).map(x=>({level:x.level,date:x.date.slice(0,32),topics:x.topics}));
 return s;
}
let persistent=true,state=empty();
try{state=normalize(JSON.parse(localStorage.getItem(KEY)||'null'));localStorage.setItem(KEY,JSON.stringify(state))}catch{persistent=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));persistent=true;return true}catch{persistent=false;return false}}
const $=id=>document.getElementById(id);
function text(id,value){const n=$(id);if(n)n.textContent=value}
const lesson=document.querySelector('[data-study-lesson]');
if(lesson){
 const id=lesson.dataset.studyLesson;state.viewed[id]=true;save();
 const button=$('study-complete');
 function renderLesson(){
  const done=state.completed[id]===true;
  button.textContent=done?'Desmarcar lección':'Marcar como estudiada';
  button.setAttribute('aria-pressed',String(done));
  text('study-lesson-status',!persistent?'El navegador no permite guardar el progreso; solo se conserva en esta página mientras esté abierta.':done?'Lección marcada como estudiada en este navegador.':'Marca esta lección cuando hayas terminado de estudiarla.');
 }
 window.addEventListener('storage',e=>{if(e.key!==KEY)return;try{state=normalize(JSON.parse(e.newValue||'null'));renderLesson()}catch{}});
 button.addEventListener('click',()=>{try{state=normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{};state.viewed[id]=true;if(state.completed[id])delete state.completed[id];else state.completed[id]=true;save();renderLesson()});renderLesson();
}
const dashboard=document.querySelector('[data-study-dashboard]');
if(!dashboard)return;
let plan=null;
const challenge=$('study-challenge'),answerId='bases-dependencia';
const ascend=$('study-ascend');
function canAscend(all,available,completed){return persistent&&state.mastery<10&&all.length>0&&available.length===all.length&&completed.length===all.length}
function counts(){
 const all=plan?plan.disciplinas.flatMap(d=>d.modulos.flatMap(m=>m.temas.map(t=>({...t,module:m.titulo})))):[];
 const available=all.filter(t=>t.estado==='publicada'&&t.leccion&&/^[a-z0-9-]+\.html$/.test(t.leccion));
 return {all,available,completed:available.filter(t=>state.completed[t.id]===true)};
}
function renderMastery(all,available,completed){
 const rank=state.mastery,design=window.CatedralMastery;
 text('mastery-rank',rank?'Maestría '+rank+' · '+(design?design.designs[rank-1][0]:''):'Rango inicial');
 text('mastery-counter',rank+' / 10 maestrías');
 if(design)design.render($('mastery-gallery'),rank);
 const cv=$('mastery-current');if(cv&&design){cv.hidden=!rank;if(rank)design.draw(cv,rank)}
 ascend.disabled=!canAscend(all,available,completed);
 ascend.textContent=rank===10?'Maestría máxima alcanzada':'Ascender a Maestría '+(rank+1);
 text('mastery-message',rank===10?'Has completado las diez maestrías. Puedes seguir repasando sin perder tu rango.':!persistent?'El ascenso requiere que el navegador permita guardar los datos.':!all.length?'Consultando el programa…':available.length<all.length?'Faltan '+(all.length-available.length)+' lecciones por publicar. El ascenso exige completar el programa entero.':completed.length<all.length?'Te quedan '+(all.length-completed.length)+' temas para poder ascender.':'¡Programa completo! Puedes iniciar el siguiente ciclo y conservar tu insignia.');
 const history=$('mastery-history');history.replaceChildren();
 for(const event of [...state.masteryHistory].reverse()){const li=document.createElement('li');li.textContent='Maestría '+event.level+' · '+event.topics+' temas · '+new Date(event.date).toLocaleDateString('es-ES');history.append(li)}
}

function renderChallenge(){
 text('study-challenge-count',(state.challenges[answerId]?'1':'0')+' / 1');
 if(state.challenges[answerId])text('study-challenge-feedback','Reto superado: el segundo vector es el doble del primero. Ambos generan una recta.');
 else text('study-challenge-feedback','');
}
function storageNote(){text('study-storage-note',persistent?'El progreso se guarda únicamente en este navegador. No se envían datos a Catedral.':'El navegador bloquea el almacenamiento. Los cambios se perderán al salir de esta página.')}
const make=(tag,value,cls)=>{const n=document.createElement(tag);if(value!==null)n.textContent=value;if(cls)n.className=cls;return n};
function render(){
 storageNote();renderChallenge();if(!plan)return;
 const {all,available,completed}=counts();renderMastery(all,available,completed);
 const pct=all.length?100*completed.length/all.length:0,pctText=pct>0&&pct<1?'<1%':(pct===100?100:Math.min(99,Math.floor(pct)))+'%';
 text('study-count',completed.length+' / '+all.length);text('study-available',String(available.length));text('study-percent',pctText);$('study-ring').style.setProperty('--progress',pct+'%');
 const next=available.find(t=>state.viewed[t.id]&&!state.completed[t.id])||available.find(t=>!state.completed[t.id]);
 if(next){text('study-next-title',next.titulo);text('study-next-desc',next.module+' · '+(state.viewed[next.id]?'En curso':'Disponible'));$('study-next-link').href=next.leccion;text('study-next-link','Abrir lección →')}
 else{text('study-next-title','¡Al día!');text('study-next-desc','Has marcado todas las lecciones disponibles. Puedes repasar el programa mientras se publican las siguientes.');$('study-next-link').href='aprende.html';text('study-next-link','Explorar programa →')}
 const map=$('study-map'),open=new Set([...map.querySelectorAll('details[open]')].map(n=>n.dataset.discipline));map.replaceChildren();
 for(const d of plan.disciplinas){
  const ts=d.modulos.flatMap(m=>m.temas),pub=ts.filter(t=>t.estado==='publicada'&&t.leccion),done=pub.filter(t=>state.completed[t.id]),card=make('details',null,'study-map-card');card.dataset.discipline=d.id;if(open.has(d.id))card.open=true;
  const summary=make('summary',null),title=make('div',null,'study-map-title');title.append(make('h3',d.titulo));summary.append(title,make('p',done.length+' de '+ts.length+' temas estudiados · '+pub.length+' disponibles'));
  const meter=make('div',null,'study-meter'),fill=make('span',null);fill.style.width=(ts.length?100*done.length/ts.length:0)+'%';meter.setAttribute('aria-hidden','true');meter.append(fill);summary.append(meter);card.append(summary);
  const items=make('ul',null);
  for(const m of d.modulos){
   const li=make('li',null),link=make('a',m.titulo);link.href='aprende.html#'+encodeURIComponent(m.id);const p=m.temas.filter(t=>t.estado==='publicada'&&t.leccion),doneCount=p.filter(t=>state.completed[t.id]).length;
   li.append(link,make('small',doneCount+' / '+m.temas.length+' estudiados · '+p.length+' disponibles'));items.append(li);
  }card.append(items);map.append(card);
 }
}
challenge.addEventListener('submit',e=>{e.preventDefault();const choice=new FormData(challenge).get('answer');if(choice==='b'){state.challenges[answerId]=true;save();renderChallenge();storageNote()}else if(choice)text('study-challenge-feedback','Todavía no. Comprueba si (2, 4) puede escribirse como un múltiplo de (1, 2).')});
function restart(advance){
 const previous=state;const next=empty();next.mastery=previous.mastery+(advance?1:0);next.masteryHistory=[...previous.masteryHistory];
 if(advance)next.masteryHistory.push({level:next.mastery,date:new Date().toISOString(),topics:counts().all.length});
 state=next;
 if(!save()){state=previous;render();text('study-notice','No se pudo guardar el cambio. Tu ciclo anterior sigue activo.');return}
 challenge.reset();render();text('study-notice',advance?'¡Maestría '+state.mastery+' obtenida! Comienza un nuevo ciclo de estudio.':'Ciclo restablecido. Tus maestrías se conservan.');
}
ascend.addEventListener('click',()=>{let {all,available,completed}=counts();if(!canAscend(all,available,completed))return;if(confirm('¿Ascender a Maestría '+(state.mastery+1)+' y reiniciar las lecciones y retos de este ciclo? Conservarás tus insignias.'))restart(true)});
$('study-reset').addEventListener('click',()=>{if(confirm('¿Reiniciar las lecciones y retos de este ciclo? Tus maestrías se conservarán; este reinicio no concede una nueva.'))restart(false)});
window.addEventListener('storage',e=>{if(e.key!==KEY)return;try{state=normalize(JSON.parse(e.newValue||'null'));render()}catch{}});
render();
fetch('aprendizaje-plan.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('plan');return r.json()}).then(p=>{if(!Array.isArray(p.disciplinas))throw Error('plan');plan=p;render()}).catch(()=>{text('study-map','No se pudo cargar el programa. Puedes consultarlo desde Aprende conmigo.')});
})();
