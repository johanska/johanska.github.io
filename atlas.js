(()=>{
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('atlas-canvas'),ctx=canvas?.getContext('2d');if(!canvas||!ctx)return;
const root='catedral',researchRoot='investigacion';
const nodes=new Map(),edges=new Map(),links=[];
const types={root:'Mapa general',discipline:'Materia',module:'Módulo',topic:'Tema',research:'Trabajo de Catedral',resource:'Recurso educativo',group:'Área de investigación'};
const colors={root:'#0769c8',discipline:'#1477d4',module:'#4b91d3',topic:'#809bb4',research:'#9b71bf',resource:'#268f8c',group:'#986ab6'};
function node(id,title,type,desc,href,status=''){if(nodes.has(id))throw Error('Nodo duplicado: '+id);nodes.set(id,{id,title,type,desc,href,status});edges.set(id,[])}
function edge(a,b,reason,kind='hierarchy'){if(!nodes.has(a)||!nodes.has(b)||a===b)return false;if(edges.get(a).some(x=>x.id===b))return false;edges.get(a).push({id:b,reason,kind});edges.get(b).push({id:a,reason,kind});links.push({a,b,kind});return true}
const research=[
['mat','Investigaciones matemáticas',[
['ordenes','Órdenes sin etiquetas','matematicas-discreta-relaciones-de-orden-y-reticulos','Órdenes parciales y estructura sin etiquetas.'],
['causal','Reconstrucción causal','fisica-relatividad-general-problema-de-cauchy-y-causalidad','Orden causal y estructura espacio-temporal.'],
['reetiquetado','Qué conserva una permutación','matematicas-discreta-combinaciones-y-permutaciones','Relaciones invariantes bajo reetiquetado.'],
['ramsey','Cartografía de Ramsey','matematicas-discreta-coloraciones-y-teoria-de-ramsey','Coloraciones y teoría de Ramsey.'],
['torsion','Torsión y curvatura','matematicas-geometria-diferencial-metricas-y-conexiones','Geometría de conexiones y curvatura.'],
['geometria','Curvas y superficies','matematicas-geometria-diferencial','Geometría diferencial y visualización.'],
['coaliciones','TGC · Poder de una coalición','economia-juegos','Decisión colectiva y coaliciones.']]],
['fis','Investigaciones físicas',[
["vacio-modulado", "Transducción coherente del vacío modulado", "fisica-cuantica-abierta", "Modelo de un modo bosónico bombeado para separar estabilidad, activación correlacional y ocupación."],
["vacuum-transduction", "The Hidden Anatomy of Vacuum Transduction", "fisica-cuantica-abierta", "Desarrollo teórico de la separación entre soporte estructural, correlaciones y respuesta de un canal paramétrico."],
["gces", "GCES · Gravedad Cuántica Electicista de Síntesis", "fisica-cosmologia-problemas-abiertos-de-gravedad-cuantica", "Propuesta de primera generación que explora la relación entre escalas ultravioletas y geometría efectiva."],
['grafeno-angulo-magico','Grafeno de ángulo mágico','fisica-campos-materia-condensada','Interpretación conceptual de geometría y estados.'],
['secu-time','SECU-Time','fisica-cuantica','Interpretación conceptual de tiempos de transición.'],
['secu-jc','SECU–JC','fisica-cuantica-abierta','Sistemas cuánticos abiertos, observables y comparación de trayectorias.'],
['gravedad','Gravedad electicista','matematicas-ecuaciones','Modelos dinámicos y simulación de campos.'],
['frontera','Qué medir en la frontera','fisica-magnitudes','Medida de observables y dependencia de la región.'],
['ondas','Amplitud y frecuencia','fisica-oscilaciones','Ondas y parámetros de oscilación.'],
['observador','La información del observador','fisica-cuantica','Información, medición y observables.']]],
['sis','Sistemas y computación',[
["secu-qcripto", "SECU-QCripto", "informatica-ingenieria", "Banco metodológico de pruebas sintéticas para distinguir el acierto de la fiabilidad y trazabilidad de una salida."],
['secu-tgc-operadores','Notación de operadores SECU/TGC','matematicas-logica','Gramática matemática de relaciones, transformación y coherencia.'],
['secu-tgc-formalizacion','Formalización matemática SECU/TGC','informatica-formal','Operadores, restricciones y arquitectura formal.'],
['avt-omega-lite','AVT–Ω Lite','informatica-formal','Verificación proporcional y responsabilidad.'],
['secu-agent-kernel','SECU-Agent Kernel','fisica-cuantica-abierta','Auditoría de trayectorias parciales.'],
['avt-omega-manual','AVT–Ω · Manual','derecho-digital-gobernanza-de-inteligencia-artificial','Evaluación doctrinal de autoridad.'],
['avt-omega','AVT–Ω','derecho-digital-gobernanza-de-inteligencia-artificial','Legitimidad operativa y verificación.'],
['secu-replication','SECU Open Replication Capsule','informatica-formal','Auditoría reproducible de trayectorias parciales.'],
['scg','SCG','informatica-formal','Invariantes y verificación de sistemas.'],
['omp','OMP','informatica-sistemas','Observabilidad de sistemas computacionales.'],
['ophanim','OPHANIM','informatica-ia','Interfaz de orientación y sistemas de IA.'],
['antiloop','SECU–AntiLoop','informatica-algoritmos','Estados y ciclos en algoritmos.'],
['mesetas','SECU–Anti-Plateau','matematicas-numerica','Búsqueda, optimización y estancamiento.'],
['desarrollos','Otros desarrollos de Catedral','informatica-ingenieria','Sistemas computacionales y diseño.']]],
['hum','Filosofía y ciencias humanas',[
['centros-memoria-verdad','Centros, memoria y verdad','filosofia-conocimiento-creencia-verdad-y-justificacion','Orientación, memoria y juicio en una lectura filosófica.'],
['axioma','Axioma 0','filosofia-etica','Protección del nodo vulnerable y responsabilidad.'],
['carta','Carta del Faro','filosofia-etica','Principios filosóficos y responsabilidad.'],
['electicismo','Electicismo','filosofia-metafisica','Cambio, posibilidad y estructura conceptual.'],
['dignidad','El derecho a ser','filosofia-etica','Dignidad y valor de la persona.'],
['gramatica','Φ Ψ Ω','filosofia-metafisica','Estructuras, cambios y objetivos.'],
['autoridad','Ayudar sin vigilar','derecho-digital','Privacidad y límites de intervención.'],
['criterio','Aprender a revisar una respuesta','filosofia-conocimiento','Criterios de conocimiento y revisión.'],
['norma','Una regla y dos solicitudes','derecho-fundamentos','Interpretación de reglas y conflicto de aplicación.'],
['confianza','Seguridad y acierto','psicologia-cognicion','Confianza subjetiva y corrección de respuestas.'],
['metodo','Cómo reviso mis trabajos','filosofia-conocimiento','Métodos, contraste y límites de la evidencia.'],
['negativos','Lo que no funcionó','filosofia-conocimiento','Resultados negativos y revisión de hipótesis.']]]
];
const conceptual=[
["fisica-cuantica-propagador-oscilador", "fisica-campos-integrales-de-camino", "Evaluación gaussiana de amplitudes de transición."],
["fisica-cuantica-propagador-oscilador", "matematicas-lineal-determinantes", "El determinante de una matriz tridiagonal controla fluctuaciones."],
["fisica-cuantica-propagador-oscilador", "matematicas-analisis-zeta-espectral", "Del determinante discreto al operador espectral."],
["matematicas-analisis-zeta-espectral", "matematicas-lineal-valores-y-vectores-propios", "Espectro de un operador con condiciones de contorno."],
["matematicas-analisis-zeta-espectral", "matematicas-analisis-series-y-funciones-analiticas", "Continuación analítica y dominio de convergencia."],
["r:vacio-modulado", "r:vacuum-transduction", "Registros públicos distintos de una misma línea."],
["r:vacuum-transduction", "fisica-cuantica-correlaciones-heisenberg", "Correlaciones cuánticas y observables."],
["r:vacio-modulado", "r:secu-jc", "Modelos distintos de sistemas cuánticos abiertos."],
["r:gces", "r:gravedad", "Líneas distintas interesadas en estructuras y geometría."],
["r:gces", "r:causal", "Conexión temática con geometría emergente."],
["r:secu-qcripto", "r:secu-agent-kernel", "Auditoría de resultados computacionales."],
["r:secu-qcripto", "r:avt-omega-manual", "Distinción entre resultado y autorización."],
["r:secu-qcripto", "r:antiloop", "Evaluación de trayectorias y ciclos."],

["fisica-cuantica-correlaciones-heisenberg", "fisica-cuantica-conmutadores-e-incertidumbre", "El orden de operadores depende de su conmutador."],
["fisica-cuantica-correlaciones-heisenberg", "fisica-cuantica-pozo-de-potencial-y-oscilador", "Correladores exactos del oscilador."],
["fisica-cuantica-correlaciones-heisenberg", "fisica-campos-integrales-de-camino", "Los correladores ordenados conectan el formalismo de operadores y el funcional."],
["fisica-campos-integrales-de-camino", "matematicas-ecuaciones-funciones-de-green", "Las condiciones de contorno seleccionan el inverso diferencial."],
["fisica-campos-integrales-de-camino", "fisica-campos-simetrias-gauge", "Extensión del formalismo a teorías gauge."],
["fisica-campos-integrales-de-camino", "fisica-campos-teoria-cuantica-de-campos", "Puente al funcional generador y perturbación."],
["r:secu-agent-kernel", "r:secu-replication", "Publicaciones relacionadas sobre trayectorias parciales."],
["r:secu-agent-kernel", "r:secu-jc", "Aplicación metodológica en trayectorias tipo Jaynes–Cummings."],
["r:avt-omega-manual", "r:avt-omega", "Obras posteriores relacionadas con registros individuales."],
["r:avt-omega-manual", "r:axioma", "Ética y autorización proporcional."],
["r:centros-memoria-verdad", "r:electicismo", "Fundamentos interpretativos del Electicismo."],
["r:centros-memoria-verdad", "r:avt-omega-manual", "Juicio, justificación y autoridad."],
["r:grafeno-angulo-magico", "r:secu-time", "Relación conceptual entre geometría y observación."],
["r:grafeno-angulo-magico", "fisica-campos-cristales-y-bandas", "Estructura y propiedades electrónicas."],

["matematicas-algebra-funciones-dominio-y-recorrido", "matematicas-calculo1", "Composición y continuidad preparan el cálculo."],
["matematicas-algebra-funciones-dominio-y-recorrido", "matematicas-calculo2-funciones-de-varias-variables", "Las funciones admiten dominios vectoriales."],
["fisica-campos-simetrias-gauge", "matematicas-geometria-diferencial-espacios-tangentes-y-cotangentes", "Los fibrados y conexiones se apoyan en la geometría diferencial."],
["fisica-campos-simetrias-gauge", "matematicas-geometria-diferencial-metricas-y-conexiones", "Las conexiones permiten comparar fibras."],
["r:secu-time", "fisica-campos-simetrias-gauge", "Simetrías y representación de observables; conexión temática."],
["r:secu-replication", "r:secu-jc", "Auditoría de observaciones; cápsula distinta del experimento SECU–JC."],
["r:secu-replication", "r:observador", "Observación parcial y límites de inferencia."],
["r:avt-omega", "r:avt-omega-lite", "Versión doctrinal y aplicación proporcional."],
["r:avt-omega", "r:axioma", "Legitimidad, daño y revisión."],
["r:avt-omega", "r:ophanim", "Puente técnico conceptual."],
["derecho-fundamentos", "r:avt-omega", "Normas, autoridad y justificación."],

["fisica-termodinamica-temperatura-y-equilibrio-termico", "matematicas-logica-conjuntos-y-relaciones", "La igualdad térmica define clases de equivalencia."],
["fisica-termodinamica-temperatura-y-equilibrio-termico", "fisica-termodinamica-segunda-ley-y-entropia", "La segunda ley aporta la dirección de procesos espontáneos."],
["fisica-termodinamica-temperatura-y-equilibrio-termico", "r:ordenes", "Equivalencia y orden son relaciones matemáticas diferentes."],
["fisica-cosmologia-teoria-de-cuerdas", "matematicas-geometria-diferencial", "La compactificación depende de la geometría interna."],
["fisica-cosmologia-teoria-de-cuerdas", "fisica-campos-teoria-cuantica-de-campos", "La conexión holográfica relaciona teorías gravitatorias y teorías de campos."],
["fisica-cosmologia-teoria-de-cuerdas", "r:causal", "Dos enfoques diferentes para estudiar los fundamentos del espacio-tiempo."],
["r:secu-tgc-operadores", "r:secu-tgc-formalizacion", "El suplemento amplía el lenguaje de operadores."],
["r:secu-tgc-operadores", "r:electicismo", "Conexión filosófica y formal."],
["r:secu-tgc-formalizacion", "r:avt-omega-lite", "Formalización y verificación proporcional."],
["r:avt-omega-lite", "r:axioma", "La responsabilidad y protección del vulnerable fundamentan restricciones."],
["r:secu-tgc-formalizacion", "r:ophanim", "El suplemento presenta una arquitectura conceptual de auditoría."],

["fisica-campos-invariancia-lorentz-qed","fisica-lagrangiana-simetrias-y-teorema-de-noether","Las simetrías de la acción conectan la teoría de campos y las leyes de conservación."],
["fisica-campos-invariancia-lorentz-qed","fisica-campos-simetrias-gauge","QED combina covarianza de Lorentz con una simetría gauge U(1) distinta."],
["fisica-campos-invariancia-lorentz-qed","fisica-campos-teoria-cuantica-de-campos","La lagrangiana clásica relativista es un punto de partida para la cuantización."],
["fisica-campos-invariancia-lorentz-qed","matematicas-lineal-independencia-bases-y-dimension","Las contracciones e índices necesitan el lenguaje del álgebra lineal."],
["fisica-lagrangiana-simetrias-y-teorema-de-noether","fisica-campos-campos-clasicos","Las simetrías continuas de la acción de un campo producen corrientes conservadas sobre sus soluciones."],
["fisica-lagrangiana-simetrias-y-teorema-de-noether","matematicas-lineal-independencia-bases-y-dimension","La notación indicial y las componentes de campos utilizan conocimientos de álgebra lineal."],
["fisica-lagrangiana-simetrias-y-teorema-de-noether","fisica-campos-simetrias-gauge","Las simetrías de parámetro constante y las simetrías locales requieren distinguir el primer y el segundo teorema de Noether."],
['matematicas-lineal','fisica-cuantica','Los estados y los operadores se describen mediante álgebra lineal.'],
['matematicas-lineal','matematicas-geometria-diferencial','Las bases y los espacios vectoriales sustentan los espacios tangentes y tensores.'],
['matematicas-lineal-independencia-bases-y-dimension','matematicas-geometria-diferencial-tensores-y-formas-diferenciales','El cambio de base prepara la notación tensorial.'],
['matematicas-lineal-independencia-bases-y-dimension','matematicas-lineal-transformaciones-lineales','La transformación de coordenadas se estudia mediante aplicaciones lineales.'],
['matematicas-lineal-independencia-bases-y-dimension','fisica-cuantica-observables-y-operadores','Los operadores y sus representaciones dependen de la elección de base.'],
['matematicas-lineal-independencia-bases-y-dimension','fisica-relatividad-general-metrica-del-espacio-tiempo','Las componentes de la métrica se expresan respecto de una base.'],
['matematicas-lineal-independencia-bases-y-dimension','r:secu-jc','La lección aporta fundamentos para entender espacios de estados y observables.'],
['matematicas-geometria-diferencial','fisica-relatividad-general','La geometría lorentziana y la curvatura son centrales en relatividad general.'],
['matematicas-discreta-teoria-de-grafos','r:causal','Un orden causal finito admite representaciones mediante grafos; son conceptos relacionados, no equivalentes en general.'],
['matematicas-discreta','informatica-algoritmos','Grafos, órdenes y combinatoria fundamentan numerosos algoritmos.'],
['matematicas-logica','informatica-formal','La lógica y las demostraciones sustentan la verificación formal.'],
['informatica-formal-invariantes-y-propiedades-temporales','r:scg','Los invariantes permiten plantear condiciones de corrección de sistemas.'],
['matematicas-probabilidad','fisica-estadistica','Los métodos probabilísticos permiten describir sistemas de muchas partículas.'],
['matematicas-ecuaciones','fisica-dinamica','Las ecuaciones diferenciales modelan la evolución temporal.'],
['fisica-termodinamica','quimica-fisicoquimica','Energía, equilibrio y procesos termodinámicos.'],
['quimica-organica','biologia-celular','La química orgánica fundamenta el estudio molecular de las células.'],
['psicologia-cognicion','filosofia-conocimiento','Razonamiento, creencias y justificación del conocimiento.'],
['psicologia-social','sociologia-instituciones','La conducta individual y las instituciones se estudian en escalas distintas.'],
['sociologia-instituciones','derecho-fundamentos','Las normas y las instituciones tienen dimensiones jurídicas y sociales.'],
['derecho-romano','derecho-civil','Contexto histórico de instituciones del derecho privado.'],
['derecho-romano','derecho-fundamentos','La historia de las fuentes y categorías jurídicas ayuda a contextualizar el derecho.'],
['economia-juegos','matematicas-probabilidad','Decisiones bajo incertidumbre y estrategias.'],
['economia-juegos','r:coaliciones','Los juegos cooperativos y las coaliciones son una conexión conceptual.'],
['derecho-digital','informatica-ingenieria','Seguridad, privacidad y responsabilidad tecnológica.'],
['filosofia-etica','r:autoridad','Límites de la intervención y responsabilidad ética.']
];
function build(p){
 node(root,'Catedral','root','El itinerario de aprendizaje y las líneas de investigación públicas, conectados en un mismo mapa.','aprende.html');
 node(researchRoot,'Investigaciones Catedral','group','Trabajos públicos, propuestas, simulaciones y reflexiones. Consulta el estado científico en cada ficha.','index.html#investigaciones');edge(root,researchRoot,'Investigaciones y lecturas públicas');
 for(const d of p.disciplinas){
  const count=d.modulos.reduce((n,m)=>n+m.temas.length,0);node(d.id,d.titulo,'discipline',d.descripcion+' '+d.modulos.length+' módulos · '+count+' temas previstos.','aprende.html#'+d.id);edge(root,d.id,'Materia del itinerario');
  for(const m of d.modulos){node(m.id,m.titulo,'module','Antes de empezar: '+m.prerrequisitos+' '+m.temas.length+' temas.','aprende.html#'+m.id);edge(d.id,m.id,'Módulo de '+d.titulo);
   for(const t of m.temas){const published=t.estado==='publicada'&&/^[a-z0-9-]+\.html$/.test(t.leccion||'');node(t.id,t.titulo,'topic',published?'Lección disponible en la biblioteca educativa.':'Tema previsto; todavía no hay una lección publicada.',published?t.leccion:'aprende.html#'+t.id,published?'Lección publicada':'Pendiente');edge(m.id,t.id,'Tema del módulo');if(Array.isArray(t.recursos)&&t.recursos.length){const vid='v:'+t.id;node(vid,'Vídeos · '+t.titulo,'resource',t.recursos.length+' grabaciones públicas de Johan Bedoya, clasificadas como material complementario.','derecho-videos.html#'+t.id,'Vídeos disponibles');edge(t.id,vid,'Recursos de estudio','concept')}}
  }
 }
 for(const [id,title,items] of research){const group='g:'+id;node(group,title,'group','Área del catálogo público.','biblioteca.html');edge(researchRoot,group,'Área de investigación');
  for(const [slug,title,related,desc] of items){const rid='r:'+slug;node(rid,title,'research',desc+' El estado y los límites están en la página del trabajo.',slug+'.html');edge(group,rid,'Lectura pública de Catedral');edge(rid,related,desc,'concept');}
 }
 for(const [a,b,reason] of conceptual)edge(a,b,reason,'concept');
}
let active=root,trail=[],yaw=.25,pitch=-.12,zoom=1,scene=[],hit=[],w=1,h=1,drag=null;
const create=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt!=null)a.textContent=txt;if(cls)a.className=cls;return a};
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function show(id,push=true){if(!nodes.has(id))return;if(push&&id!==active)trail.push(active);active=id;const n=nodes.get(id),ns=edges.get(id);$('atlas-selected-type').textContent=types[n.type]+(n.status?' · '+n.status:'');$('atlas-selected').textContent=n.title;$('atlas-description').textContent=n.desc;$('atlas-open').href=n.href;$('atlas-open').textContent=n.type==='research'?'Leer trabajo →':n.status==='Lección publicada'?'Estudiar lección →':n.type==='topic'?'Ver tema en el programa →':'Explorar en el catálogo →';$('atlas-neighbors-title').textContent='Conexiones · '+ns.length;
 const list=$('atlas-neighbors');list.replaceChildren();
 for(const x of ns){const a=nodes.get(x.id),btn=create('button',null,'atlas-neighbor');btn.type='button';btn.append(create('strong',a.title),create('small',types[a.type]+(a.status?' · '+a.status:'')+' · '+x.reason));btn.addEventListener('click',()=>show(x.id));list.append(btn)}
 $('atlas-back').disabled=!trail.length;history.replaceState(null,'','#'+encodeURIComponent(active));$('atlas-search-results').hidden=true;$('atlas-query').value='';
 scene=ns.map((x,i)=>{const count=ns.length,yy=1-2*(i+.5)/count,theta=i*Math.PI*(3-Math.sqrt(5)),r=Math.sqrt(1-yy*yy);return {...x,x:r*Math.cos(theta),y:yy,z:r*Math.sin(theta)}});draw();
}
function resize(){const box=canvas.getBoundingClientRect();w=Math.max(1,box.width);h=Math.max(1,box.height);const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw()}
function draw(){
 if(!nodes.has(active))return;ctx.clearRect(0,0,w,h);const cx=w*.5,cy=h*.49,R=Math.min(w*.35,h*.35)*zoom;
 // Rotating 3D sphere, with perspective projection and depth sorting.
 const cyaw=Math.cos(yaw),syaw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 function project(p){const x=p.x*cyaw-p.z*syaw,z=p.x*syaw+p.z*cyaw,y=p.y*cp-z*sp,depth=p.y*sp+z*cp,k=1/(1-depth*.24);return {x:cx+x*R*k,y:cy+y*R*k,depth,k}}
 // Reference orbital circles in 3D.
 ctx.lineWidth=.8;ctx.strokeStyle='#c9d8e94d';
 for(let j=0;j<3;j++){ctx.beginPath();for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,c=Math.cos(a),s=Math.sin(a),q=project(j===0?{x:c,y:s,z:0}:j===1?{x:c,y:0,z:s}:{x:0,y:c,z:s});if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y)}ctx.stroke()}
 const projected=scene.map(n=>({...n,...project(n),target:nodes.get(n.id)})).sort((a,b)=>a.depth-b.depth);
 for(const q of projected){ctx.strokeStyle=q.kind==='concept'?'#9b80be82':'#89a8c873';ctx.lineWidth=q.kind==='concept'?1.5:1;ctx.setLineDash(q.kind==='concept'?[4,4]:[]);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(q.x,q.y);ctx.stroke()}
 ctx.setLineDash([]);hit=[];const used=[];
 function label(str,x,y,isCenter,alpha){ctx.save();ctx.globalAlpha=alpha;ctx.font=(isCenter?'600 14px':'500 '+(w<500?10:12)+'px')+' -apple-system, BlinkMacSystemFont, Arial, sans-serif';const max=w<500?105:150;let title=str;while(title.length>4&&ctx.measureText(title).width>max)title=title.slice(0,-2)+'…';const width=ctx.measureText(title).width+12,height=19;let lx=Math.max(3,Math.min(w-width-3,x-width/2));let ly=y;const b={x:lx,y:ly,w:width,h:height};if(!isCenter&&used.some(p=>b.x<p.x+p.w&&b.x+b.w>p.x&&b.y<p.y+p.h&&b.y+b.h>p.y)){ctx.restore();return}used.push(b);ctx.fillStyle='#ffffffed';ctx.fillRect(lx,ly,width,height);ctx.fillStyle=isCenter?'#183454':'#365370';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(title,lx+width/2,ly+height/2);ctx.restore()}
 // Reserve the central label first so neighboring labels cannot obscure it.
 label(nodes.get(active).title,cx,cy+18,true,1);
 for(const q of projected){const r=Math.max(5,9*q.k)+(q.target.type==='research'?1:0);ctx.globalAlpha=.78+.22*(q.depth+1)/2;ctx.fillStyle=colors[q.target.type];ctx.beginPath();ctx.arc(q.x,q.y,r,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;hit.push({id:q.id,x:q.x,y:q.y,r:Math.max(14,r+5)});label(q.target.title,q.x,q.y-r-21,false,.88+.12*(q.depth+1)/2)}
 ctx.fillStyle=colors[nodes.get(active).type];ctx.beginPath();ctx.arc(cx,cy,14,0,Math.PI*2);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.stroke();ctx.strokeStyle='#0069d64d';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,20,0,Math.PI*2);ctx.stroke();
}
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch,moved:false};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true;if(drag.moved){yaw=drag.yaw+dx*.012;pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,drag.pitch+dy*.01));draw()}});
canvas.addEventListener('pointerup',e=>{if(!drag)return;if(!drag.moved){const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;const match=[...hit].reverse().find(p=>Math.hypot(p.x-x,p.y-y)<=p.r);if(match)show(match.id)}drag=null});
canvas.addEventListener('pointercancel',()=>{drag=null});
canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')yaw-=.15;if(e.key==='ArrowRight')yaw+=.15;if(e.key==='ArrowUp')pitch=Math.max(-Math.PI/2,pitch-.15);if(e.key==='ArrowDown')pitch=Math.min(Math.PI/2,pitch+.15);draw()});
$('atlas-home').onclick=()=>show(root);$('atlas-back').onclick=()=>{if(trail.length)show(trail.pop(),false)};$('atlas-plus').onclick=()=>{zoom=Math.min(1.5,zoom+.1);draw()};$('atlas-minus').onclick=()=>{zoom=Math.max(.65,zoom-.1);draw()};$('atlas-reset-view').onclick=()=>{zoom=1;yaw=.25;pitch=-.12;draw()};
const query=$('atlas-query'),results=$('atlas-search-results');
query.addEventListener('input',()=>{const q=normalize(query.value);results.replaceChildren();if(!q){results.hidden=true;return}const match=[...nodes.values()].filter(n=>normalize(n.title+' '+n.status).includes(q)).sort((a,b)=>Number(normalize(b.title).startsWith(q))-Number(normalize(a.title).startsWith(q))).slice(0,12);for(const n of match){const b=create('button',n.title+' · '+types[n.type]);b.type='button';b.onclick=()=>show(n.id);results.append(b)}if(!match.length)results.append(create('p','Sin coincidencias.'));results.hidden=false});
query.addEventListener('keydown',e=>{if(e.key==='Escape'){results.hidden=true}else if(e.key==='Enter'){e.preventDefault();results.querySelector('button')?.click()}});document.addEventListener('click',e=>{if(!e.target.closest('.atlas-search-wrap'))results.hidden=true});
window.addEventListener('hashchange',()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(nodes.has(id)&&id!==active)show(id)});
new ResizeObserver(resize).observe(canvas);
fetch('aprendizaje-plan.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('plan');return r.json()}).then(p=>{build(p);$('atlas-total').textContent=nodes.size;$('atlas-links').textContent=links.length;let id=root;try{id=decodeURIComponent(location.hash.slice(1))||root}catch{}show(nodes.has(id)?id:root,false);resize()}).catch(e=>{console.error(e);$('atlas-description').textContent='No se pudo cargar el Atlas. Puedes abrir el programa de estudio.'});
})();
