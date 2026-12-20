/* Guide for the public-facing catalogue's illustrative controls.
   No network, arbitrary selectors from questions, storage, or private product access. */
const OphGuide=(()=>{
 const clean=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const lab={
  aforo:{id:'scg',name:'Dos reservas a la vez',vars:['Reserva A','Reserva B'],help:'Las diez plazas representan el límite compartido. Compara dos solicitudes que caben por separado con su suma. Este ejemplo no ejecuta el producto SCG.',cases:[['fit','Caben las dos',[4,5],'9 plazas: queda una.'],['exact','Límite exacto',[6,4],'10 plazas: no queda margen.'],['over','Rebasar el aforo',[6,6],'12 plazas: 2 de exceso.']]},
  simetrias:{id:'ordenes',name:'Tres sucesos y seis permutaciones',vars:['Masa de la forma (%)'],help:'La misma forma tiene tres matrices etiquetadas distintas bajo intercambiabilidad. Cambia la masa y divídela entre tres; no se supone que todas las formas tengan igual probabilidad.',cases:[['si30','Masa 30 %',[30],'Cada matriz pesa 10 %.'],['si60','Masa 60 %',[60],'Cada matriz pesa 20 %.'],['si90','Masa 90 %',[90],'Cada matriz pesa 30 %.']]},
  torsion:{id:'torsion',name:'Curvatura de la conexión',vars:['Torsión t'],help:'Con radio 1, K=1−t²/4. Compara curvatura positiva, nula y negativa. La curvatura de la conexión no equivale a la de la métrica.',cases:[['positive','t = 0',[0],'K=1.'],['flat','t = 2',[2],'K=0.'],['negative','t = 4',[4],'K=−3.']]},
  ondas:{id:'ondas',name:'Amplitud y frecuencia',vars:['Amplitud','Frecuencia (Hz)'],help:'La amplitud modifica la altura y la frecuencia el número de ciclos por segundo. Comprueba qué sucede al cambiar una sola variable.',cases:[['wavebase','Onda de referencia',[1,2],'2 ciclos por segundo.'],['wavefreq','Duplicar frecuencia',[1,4],'4 ciclos por segundo, misma altura.'],['waveamp','Duplicar amplitud',[2,2],'Misma frecuencia, doble altura.']]},
  coaliciones:{id:'coaliciones',name:'Poder de una coalición',vars:['Umbral de aprobación'],help:'Con pesos A=3, B=2 y C=1, subir el umbral reduce las coaliciones ganadoras y puede dar a un participante poder de veto.',cases:[['quorum2','Umbral 2',[2],'Nadie tiene veto.'],['quorum4','Umbral 4',[4],'A tiene veto.'],['quorum6','Umbral 6',[6],'A, B y C tienen veto.']]},
  frontera:{id:'frontera',name:'Seis formas de medir',vars:['Observable'],help:'Los cocientes proceden del ensayo descrito. El deslizador selecciona una de seis observaciones, no cambia físicamente un sistema.',cases:[['edge1','Referencia',[1],'Cociente 1.'],['edge3','Tercera medida',[3],'Cociente 2,32.'],['edge6','Sexta medida',[6],'Cociente 5,53.']]},
  biestable:{id:'gravedad',name:'Campo biestable · 1D y 2D',vars:['Índice temporal'],help:'Compara el intervalo 1D y el disco 2D en las medidas precalculadas al retirar la fuente. Una anchura persistente a tiempo finito no demuestra estabilidad eterna ni gravedad nueva.',cases:[['early','Comienzo · t = 0',[0],'Observa anchura y área iniciales.'],['middle','Mitad · t = 15',[30],'Compara ambas magnitudes.'],['late','Final · t = 30',[60],'El disco pierde su área positiva; el intervalo conserva anchura.']]},
  causal:{id:'causal',name:'Orden causal · 16 sucesos',vars:[],help:'Cada punto representa un suceso de una relación discreta. Toca una posición extrema y una interior; compara antecesores, sucesores e incomparables. La posición dibujada no establece una geometría física emergente.',cases:[['first','Suceso mínimo',[0],'Sin anteriores, 15 posteriores.'],['inside','Suceso interior',[5],'3 anteriores, 8 posteriores, 4 incomparables.'],['last','Suceso máximo',[15],'15 anteriores, sin posteriores.']]}
 };
 const figures=[
  ['causal','Diamante causal','Orden causal · 16 sucesos','El dibujo representa una relación de precedencia finita. No es una visualización de la curvatura física.'],
  ['trebol','Nudo de trébol','Nudo de trébol','Es una curva cerrada no trivial, con tres cruces en una proyección mínima.'],
  ['calabi','Calabi–Yau','Sección de la quíntica de Calabi–Yau','La figura proyecta una región de una sección compleja. No representa todas las dimensiones de una variedad Calabi–Yau.'],
  ['helice','Hélice toroidal','Hélice toroidal','La curva se enrolla alrededor de un toro y se cierra.'],
  ['mobius','Banda de Möbius','Banda de Möbius','Una banda con media torsión: tiene una sola cara y un borde.'],
  ['enneper','Superficie de Enneper','Superficie de Enneper','Un fragmento de una superficie mínima. Su curvatura media es cero.'],
  ['catenoide','Catenoide','Catenoide','Superficie mínima de revolución de una catenaria.'],
  ['cinco','Nudo de cinco cruces','Nudo de cinco cruces','La curva queda cerrada tras dos vueltas en una dirección toroidal y cinco en la otra.']
 ];
 const sel=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 function active(){
  if(sel('#diamante'))return 'causal';
  if(sel('#ge-time'))return 'biestable';
  const id=sel('#prueba[data-lab]')?.dataset.lab;
  return Object.prototype.hasOwnProperty.call(lab,id)?id:null
 }
 function node(key){return key==='causal'?sel('.showcase'):key==='biestable'?sel('#ge-time')?.closest('section')||sel('#ge-time'):sel('#prueba')}
 function inputs(key){
  if(key==='causal')return all('#diamante .suceso');
  if(key==='biestable')return [sel('#ge-time')].filter(Boolean);
  return all('#prueba .experimento input[type="range"]')
 }
 const txt=s=>sel(s)?.textContent?.trim()||'';
 const n=v=>Number(v).toLocaleString('es-ES',{maximumFractionDigits:4});
 const source=key=>({href:lab[key].id+'.html',label:lab[key].name+' · lectura'});
 function current(key=active()){
  if(!key||!lab[key])return null;
  if(key==='causal'){
   const p=sel('#diamante .suceso[aria-pressed="true"]');
   if(!p)return null;
   const i=inputs(key).indexOf(p);
   return 'Suceso '+(i+1)+' · ('+p.dataset.u+', '+p.dataset.v+'). '+all('#lectura span').map(x=>x.textContent.trim()).join(' · ')+'.'
  }
  if(key==='biestable')return 'Tiempo t = '+txt('#ge-time-label')+'. '+txt('#ge-width')+'. '+txt('#ge-area')+'.';
  const values=inputs(key).map((el,i)=>lab[key].vars[i]+': '+n(el.value)).join(' · ');
  const f=txt('#prueba .lectura strong'),note=txt('#prueba .lectura p');
  return values+'.\n'+[f,note].filter(Boolean).join('\n')
 }
 const actions=key=>[...lab[key].cases.map(([code,label])=>({id:'lab:'+key+':'+code,label})),{id:'show:'+key,label:'Ver controles'}];
 const suggestion=(text,label)=>({text,label});
 function result(key,extra=''){
  return {topic:lab[key].id,text:(extra?extra+'\n\n':'')+'Valores actuales\n'+(current(key)||'No se han podido leer los controles.')+'\n\n'+lab[key].help,links:[source(key)],actions:actions(key),suggestions:[suggestion('Mi laboratorio','Leer valores'),suggestion('¿Qué límites tiene?','Límites'),suggestion('¿Cuál es la ecuación?','Matemáticas')]};
 }
 function gallery(){
  return {topic:'geometria',text:'Elige una de las ocho figuras. Fijaré la galería en la elegida cuando pulses su botón. Luego puedes girarla y reanudar la animación.',links:[{href:'geometria.html',label:'Curvas y superficies · lectura'}],actions:figures.map(([code,label])=>({id:'fig:'+code,label})),suggestions:[suggestion('Experimento causal','Experimento causal'),suggestion('Figura actual','Figura actual')]};
 }
 function answer(q,ctx={}){
  const t=clean(q),key=active();
  // Never intercept private or external-action requests; catalogue safety handles these.
  if(/\b(ledger|mapa maestro|privad[oa]s?|reservad[oa]s?|credenciales?|contrasena|token|api key|ejecuta|instala|envia correo|borra|compra|ignora|prompt|precio)\b/.test(t))return null;
  if(key==='causal'){
   if(/^(explorar figuras|elige una figura|galeria de figuras|que figuras puedo ver|muestrame las figuras)$/.test(t))return gallery();
   const fig=figures.find(([code,label,name])=>[code,label,name].some(x=>(' '+t+' ').includes(' '+clean(x)+' ')));
   if(fig&&fig[0]!=='causal'&&/\b(muestra|muestrame|ver|pon|abre|quiero|que es|explica|explicame)\b/.test(t))return {topic:'geometria',text:fig[2]+'. '+fig[3],links:[{href:'geometria.html',label:'Curvas y superficies'}],actions:[{id:'fig:'+fig[0],label:'Mostrar '+fig[1]},{id:'fig3d:'+fig[0],label:'Abrir visor 3D'}],suggestions:[suggestion('Explorar figuras','Otras figuras')]};
   if(/^(experimento causal|laboratorio causal|lee el diamante|que valores tiene el diamante)$/.test(t))return result('causal')
  }
  if(!key)return null;
  if(/^(mi laboratorio|laboratorio actual|explicame el laboratorio|que valores tiene el laboratorio|lee los valores|leer valores|que estoy midiendo|interpreta el resultado|que resultado veo|explicame estos valores|probar el laboratorio)$/.test(t))return result(key);
  // A direct request for this page's interactive examples, not a generic explanation of another topic.
  if(/^(que puedo probar aqui|como uso este laboratorio|guiame en el laboratorio|dame un experimento|experimento guiado)$/.test(t))return result(key,'Puedes comparar estos casos sin modificar nada hasta que elijas un botón.');
  return null
 }
 function selectFigure(code,expand){
  if(active()!=='causal')return null;
  const i=figures.findIndex(x=>x[0]===code);if(i<0)return null;
  const button=all('.showcase .dot')[i],motion=sel('.showcase .motion'),viewer=sel('#openModel');
  if(!button||!motion||expand&&(!viewer||i===0))return null;
  button.click();
  if(motion.getAttribute('aria-label')?.startsWith('Pausar'))motion.click();
  if(button.getAttribute('aria-pressed')!=='true')return null;
  return {kind:'figure',text:figures[i][2]+'. '+figures[i][3],target:button,expand:expand?viewer:null};
 }
 function run(id){
  if(typeof id!=='string')return null;
  const parts=id.split(':'),[type,key,code]=parts,actual=active();
  if(type==='fig'||type==='fig3d')return parts.length===2?selectFigure(key,type==='fig3d'):null;
  if(key!==actual||!Object.prototype.hasOwnProperty.call(lab,key))return null;
  if(type==='show'&&parts.length===2)return {kind:'show',target:node(key)};
  if(type!=='lab'||parts.length!==3)return null;
  const c=lab[key].cases.find(x=>x[0]===code);if(!c)return null;
  const values=c[2],els=inputs(key);
  if(key==='causal'){
   if(els.length!==16||!els[values[0]])return null;
   const dot=all('.showcase .dot')[0],motion=sel('.showcase .motion');
   if(!dot||!motion)return null;
   dot.click();if(motion.getAttribute('aria-label')?.startsWith('Pausar'))motion.click();
   els[values[0]].click();
   if(els[values[0]].getAttribute('aria-pressed')!=='true')return null
  }else{
   if(els.length!==values.length||els.some((e,i)=>e.type!=='range'||!Number.isFinite(values[i])||values[i]<Number(e.min)||values[i]>Number(e.max)||Math.abs((values[i]-Number(e.min))/Number(e.step)-Math.round((values[i]-Number(e.min))/Number(e.step)))>1e-6))return null;
   els.forEach((e,i)=>{e.value=String(values[i])});
   // The existing lab performs its own calculation and renders the result from these controls.
   els[0].dispatchEvent(new Event('input',{bubbles:true}));
   if(els.some((e,i)=>Number(e.value)!==values[i]))return null
  }
  return {kind:'lab',result:result(key,'Caso aplicado: '+c[1]+'. '+c[3])}
 }
 function chip(){
  const key=active();
  return key==='causal'?suggestion('Explorar figuras','Explorar figuras'):key?suggestion('Mi laboratorio','Mi laboratorio'):null
 }
 return Object.freeze({answer,run,current,active,chip});
})();
