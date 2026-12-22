/* OPHANIM Lite: local, source-grounded retrieval. No external API or stored conversations. */
const OphKnowledge=(()=>{
 const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[–—]/g,'-').trim();
 const clean=s=>norm(s).replace(/[^a-z0-9α-ω]+/g,' ').trim();
 const word=(t,w)=>(' '+clean(t)+' ').includes(' '+clean(w)+' ');
 const docs=new Map(OphLibrary.map(d=>[d.id,d]));
 const known=new Map(indice.map(r=>[r[0],r]));
 const pageIds=new Set(['index','investigaciones',...known.keys()]);
 const entry=(id,label,anchor='')=>({href:id+'.html'+(anchor?'#'+anchor:''),label:label||known.get(id)?.[1]||id});
 const section=(id,label)=>entry('investigaciones',label,id);
 const external={
  doi:{href:'https://doi.org/10.5281/zenodo.18141882',label:'SECU–JC · Zenodo (DOI)'},
  github:{href:'https://github.com/johanska',label:'GitHub · Johan Bedoya'},
  email:{href:'mailto:secu.quan@gmail.com',label:'secu.quan@gmail.com'},
 };
 const allowedExternal=new Set(Object.values(external).map(x=>x.href));
 function isLink(link){
  if(allowedExternal.has(link))return true;
  const m=/^([a-z-]+)\.html(?:#([a-z0-9-]+))?$/.exec(link);
  if(!m||!pageIds.has(m[1]))return false;
  if(!m[2])return true;
  return (m[1]==='index'||m[1]==='investigaciones')?['diamante','investigaciones','productos'].includes(m[2]):docs.get(m[1])?.sections.some(s=>s.anchor===m[2])||false;
 }
 const aliases={
  'electicist-agent-economy':['electicist agent economy','economia electicista','moneda electicista','economia de agentes','cooperacion entre inteligencias'],
  scg:['scg','coherencia estructural','aforo','reservas','limite compartido','gastos simultaneos'],
  omp:['omp','mmp','protocolo de medicion','observabilidad','procedencia de la medida'],
  ophanim:['ophanim','ofanim','ophanim lite','ojo de catedral'],
  gramatica:['phi psi omega','fi si omega','φ ψ ω','phi','psi','omega','tres preguntas'],
  axioma:['axioma 0','axioma cero','nodo vulnerable'],
  ordenes:['ordenes sin etiquetas','ordenes y etiquetas','intercambiabilidad','intercambiable','automorfismos','permutaciones','distribucion etiquetada'],
  causal:['reconstruccion causal','espacio tiempo','espaciotiempo','diamante causal','orden causal','escala causal'],
  'secu-jc':['secu jc','jaynes cummings','fidelidad','delta f','modelo cuantico abierto'],
  gravedad:['gravedad electicista','campo escalar','campo biestable','persistencia de estructuras','brasa','allen cahn','dominio positivo'],
  torsion:['torsion','conexion con torsion','curvatura'],
  coaliciones:['mathcore','tgc','coalicion','coaliciones','veto'],
  desarrollos:['otros desarrollos','secu grafo','secu aeg','secu qg','secu eam','secu akc','secu blockspace','secu nomos','smg','sig','open replication capsule'],
  metodo:['lean','verificacion formal','metodologia','como revisa','prueba formal'],
  antiloop:['secu antiloop','anti loop','antiloop','repeticion de estado'],
  mesetas:['secu anti plateau','anti plateau','antiplateau','mesetas','reinicio'],
  ramsey:['ramsey','cartografia de ramsey'],
  negativos:['resultados negativos','lo que no funciono','media global'],
  electicismo:['electicismo','electicista'],
  dignidad:['derecho a ser','dignidad'],
  norma:['regla y dos solicitudes','solicitudes empatadas','empate'],
  confianza:['seguridad y acierto','confianza en una respuesta'],
  observador:['informacion del observador','observador'],
  ondas:['amplitud y frecuencia','onda','ondas','frecuencia'],
  geometria:['curvas y superficies','geometria 3d','proyeccion geometrica'],
  autoridad:['ayudar sin vigilar','autoridad sin vigilancia'],
  criterio:['avt','avt omega','revisar una respuesta'],
  frontera:['medir en la frontera','medida de frontera','observable de borde'],
  carta:['carta del faro','criterio y responsabilidad'],
  reetiquetado:['que conserva una permutacion','reetiquetado','fraccion de orden'],
  'sobre-mi':['johan bedoya','autor de catedral','quien creo catedral','sobre mi','biografia'],
  biblioteca:['biblioteca','catalogo de lecturas'],
  aprende:['aprende conmigo','mapa de conocimiento','programa de estudio','ruta de aprendizaje']
 };
 const core={
  'electicist-agent-economy':{intro:'Electicist Agent Economy es una propuesta conceptual para estudiar la cooperación entre agentes, la asignación de recursos computacionales, el conocimiento verificable, la corrección de errores y la reducción del desperdicio. Separa recursos de autoridad.',limits:'Es una investigación futura, no un desarrollo activo. No hay moneda emitida, criptomoneda operativa, mercado funcional, código público ni resultados experimentales acreditados. SCG continúa siendo la prioridad.',results:'La ficha solo expone el problema y las preguntas de investigación; no presenta resultados comprobados.',example:'Como ejemplo hipotético, dos agentes podrían resolver la misma tarea; interesaría reconocer una solución comprobable, una corrección útil o la reducción de cómputo redundante. No es una simulación ni un mecanismo implementado.'},
 scg:{
  intro:'SCG estudia cómo mantener un límite común cuando varias decisiones, individualmente aceptables, pueden entrar en conflicto al combinarse. La pregunta es estructural, no probabilística: ¿qué estados quedan permitidos?',
  example:'Una sala tiene 100 plazas y 99 ocupadas. Dos puertas ven una plaza libre y autorizan una entrada simultánea. El resultado sería 101 personas, a pesar de que cada autorización parecía válida. El laboratorio de SCG permite cambiar dos reservas y un aforo.',
  limits:'La ficha presenta una pregunta, un ejemplo didáctico y aplicaciones que Johan quiere explorar. No acredita todavía seguridad universal, preparación comercial ni funcionamiento de un producto completo.',
  refs:{intro:'oph-que-compruebo',example:'oph-una-sala-con-dos-puertas',limits:'oph-aplicaciones-que-quiero-explorar'}
 },
 omp:{
  intro:'OMP estudia la procedencia y comparabilidad de las mediciones: unidades, condiciones, repetición y límites instrumentales. Una cifra aislada no basta para decidir qué cambió.',
  example:'Un programa tarda 80 ms hoy y 60 ms mañana. La diferencia es de 20 ms, pero antes de atribuirla al programa deben compararse la tarea, la carga y las condiciones de la prueba.',
  limits:'La ficha describe el enfoque y aplicaciones que se desean explorar. No certifica que cualquier comparación sea válida.',
  refs:{intro:'oph-que-acompana-a-cada-valor',example:'oph-dos-tiempos-de-respuesta',limits:'oph-aplicaciones-que-quiero-explorar'}
 },
 ophanim:{
  intro:'OPHANIM plantea una interfaz que ayuda a comprender, preguntar y distinguir entre sugerir, autorizar y actuar. Yo soy su guía web local: consulto las lecturas de Catedral y puedo seguir el tema durante esta conversación.',
  limits:'No soy un modelo de IA generativa, no soy consciente, no controlo dispositivos ni leo otras pestañas, archivos o cámara. Tampoco puedo confirmar el estado interno de los proyectos. Solo puedo modificar los controles ilustrativos de esta página cuando eliges una acción explícita.',
  refs:{intro:'oph-el-ojo-de-catedral',limits:'oph-quien-decide'}
 },
 'secu-jc':{
  intro:'SECU–JC estudia una asociación entre una selección por puntuación estructural C y una puntuación de referencia en un sistema cuántico abierto simulado. El preprint histórico requiere una rectificación.',
  results:'El reanálisis agrupó 240 ejecuciones etiquetadas en 60 bases físicas y 20 bloques de semilla. El incremento medio de puntuación estructural tipo Bloch fue +0,0014661, no fidelidad de Uhlmann; los 20 bloques tuvieron signo positivo. No hay validación externa.',
  formula:'ΔS = puntuación estructural media de los instantes seleccionados − puntuación estructural media de referencia. Es una diferencia de medias, no una definición operativa de C.',
  limits:'La magnitud observada es pequeña. El signo consistente no establece causalidad ni constituye una réplica independiente. No se afirma que la selección mejore físicamente el sistema.',
  refs:{intro:'oph-que-compare',formula:'oph-que-compare',results:'oph-que-rectifique-en-agosto-de-2026',limits:'oph-como-leer-el-registro-original'}
 },
 gravedad:{
  intro:'La gravedad electicista investiga si una estructura localizada persiste cuando se retira la excitación que la originó. La ficha estudia campos y condiciones de frontera; no establece una interacción gravitatoria nueva.',
  formula:'El ejemplo de campo biestable usa ∂ₜψ = D∇²ψ − λψ(ψ² − a²) + Q(x,t). D representa difusión, λ y a determinan el potencial local, y Q es una fuente. Al retirar Q y bajo condiciones periódicas o flujo nulo, la energía convencional no aumenta.',
  results:'En el laboratorio didáctico (D=λ=a=1, Q=0, t hasta 30), el intervalo 1D conserva una anchura positiva de aproximadamente 10,3704; el disco 2D pasa de área 79,2562 a 0. Un refinamiento básico de malla ofrece el mismo comportamiento cualitativo.',
  example:'Abre el laboratorio de campo biestable. Desplaza el tiempo desde 0 hasta 30; compara la anchura del intervalo 1D con el área del disco 2D. La pérdida de área no se ve con claridad si solo observas una media global.',
  limits:'La simulación del sitio es ilustrativa e independiente del código original. Un ensayo a tiempo finito no demuestra estabilidad eterna, convergencia rigurosa ni una ley gravitatoria. Se necesitan controles de discretización, fronteras y evidencia física independiente.',
  refs:{intro:'oph-de-una-brasa-a-un-modelo',formula:'oph-el-modelo-matematico',results:'oph-laboratorio-observa-que-queda-al-retirar-la-fuente',example:'oph-laboratorio-observa-que-queda-al-retirar-la-fuente',limits:'oph-lo-que-quiero-investigar-despues'}
 },
 causal:{
  intro:'Reconstrucción causal pregunta qué información geométrica se conserva si solo conocemos qué sucesos preceden a cuáles. La portada muestra una relación finita de 16 sucesos, no una geometría física emergente.',
  formula:'En el ejemplo de portada, a ≺ b ⇔ uₐ ≤ u_b, vₐ ≤ v_b y a ≠ b, con u y v enteros de 0 a 3. La profundidad del dibujo sirve únicamente para visualizar.',
  example:'Selecciona el suceso (1,1) del diamante causal: tiene tres anteriores, ocho posteriores y cuatro incomparables. Toca otros sucesos para comprobar cómo cambian los recuentos.',
  limits:'El orden causal no fija por sí solo la escala absoluta: multiplicar las coordenadas (t,x) por c>0 multiplica el intervalo cuadrático por c² y conserva las precedencias. Una muestra finita admite muchas realizaciones.',
  refs:{intro:'oph-que-informacion-conservo',formula:'oph-el-diamante-de-portada',example:'oph-el-diamante-de-portada',limits:'oph-la-escala-que-no-puedo-ver'}
 },
 ordenes:{
  intro:'La nota estudia qué probabilidad puede recuperarse cuando se borran las etiquetas de una relación de orden finita. Es una aplicación del recuento clásico de órbitas y estabilizadores.',
  formula:'|[A]| = n! / |Aut(A)|. Si la ley es intercambiable, ν(A) = q([A]) · |Aut(A)| / n!, donde q es la masa de la forma sin etiquetas y ν la masa de una matriz etiquetada.',
  example:'Un suceso precede a otros dos incomparables. Hay 3!=6 etiquetados, pero intercambiar las dos ramas conserva la matriz: quedan 3 matrices distintas. Si la forma pesa 0,60 y el reparto es intercambiable, cada matriz pesa 0,20.',
  limits:'Sin intercambiabilidad, las matrices de una misma forma pueden tener probabilidades distintas; no se puede recuperar su distribución con ese recuento. El resultado tampoco reconstruye coordenadas, tiempo o distancias.',
  refs:{intro:'oph-tres-sucesos-y-una-simetria',formula:'argumento',example:'oph-tres-sucesos-y-una-simetria',limits:'oph-donde-deja-de-funcionar'}
 },
 antiloop:{
  intro:'SECU–AntiLoop distingue repetir un valor observado de repetir el estado dinámico relevante. Es una pregunta sobre qué información se pierde al proyectar una trayectoria.',
  formula:'Si x(t)=sen(t), el estado ampliado es z=(x,x′). En t=0 y t=π, x=0 en ambos casos, pero z(0)=(0,1) y z(π)=(0,−1). La distancia euclídea entre ambos estados es 2.',
  example:'En un oscilador que cruza por cero, un cruce puede ir hacia arriba y otro hacia abajo. Si solo miras la posición, parecen iguales; al medir también la velocidad puedes distinguirlos.',
  limits:'Una diferencia de estado proyectado no demuestra por sí sola histéresis, irreversibilidad, inteligencia ni memoria no local.',
  refs:{intro:'oph-que-distingo',formula:'oph-un-ejemplo-exacto',example:'oph-un-ejemplo-exacto',limits:'oph-que-estudio-con-antiloop'}
 },
 axioma:{
  intro:'El Axioma 0 de Johan propone proteger al nodo vulnerable y preservar su posibilidad de recuperarse ante un daño grave evitable. Es un compromiso ético, no una puntuación que agote a una persona.',
  example:'Imagina que para reducir el tiempo medio de espera eliminas el único canal accesible para una minoría. La media mejora porque esas personas ya no se cuentan. El Axioma 0 invita a examinar quién queda fuera y qué alternativas reales conserva.',
  limits:'Es una propuesta ética discutible y revisable. No autoriza imponer decisiones, ocultar costes ni sustituir evidencia por una convicción moral.',
  refs:{intro:'oph-el-nodo-vulnerable',example:'oph-como-lo-aplico',limits:'oph-una-obligacion-al-investigar'}
 },
 metodo:{intro:'La metodología de Catedral distingue hipótesis, ejemplos, simulaciones y demostraciones. Formula lo que se quiere comprobar, busca contraejemplos y revisa supuestos, límites y reproducibilidad.',limits:'Lean puede comprobar un enunciado formal bajo sus supuestos, pero la interpretación y la correspondencia física requieren argumentos adicionales. Coincidencia entre modelos de IA no equivale a revisión independiente.',refs:{intro:'oph-mi-revision',limits:'oph-que-queda-abierto'}},
 gramatica:{intro:'Φ pregunta qué sostiene una estructura; Ψ qué la perturba; Ω qué respuesta responsable puede elegirse. Estas tres preguntas aparecen en la Carta del Faro.',refs:{intro:'oph-lo-que-sostiene'}},
 coaliciones:{intro:'TGC explora el poder que obtiene un participante dentro de una coalición, aunque no pueda tomar una decisión por sí solo. La lectura propone un ejemplo exacto con tres participantes.',refs:{intro:'oph-un-ejemplo-con-tres-participantes'}},
 torsion:{intro:'La lectura distingue la curvatura de una métrica de la de una conexión con torsión mediante un ejemplo de geometría diferencial.',formula:'Con las hipótesis de la ficha, K(t)=1/r²−t²/4. El resultado depende del modelo de conexión y del radio; no describe cualquier espacio con torsión.',refs:{intro:'oph-que-mantengo-fijo',formula:'oph-como-obtengo-la-curvatura'}},
 };
 const stop=new Set('a al algo ante aqui asi aun aunque bajo bien cada como con cual cuales cuando cuanto da de del desde donde dos el ella ellas ellos en es esa ese eso esta estas este esto estos fue ha hay la las le les lo los mas me mi mis muy nada ni no nos o otra otro para pero por porque que quien se ser si sin sobre son su sus te tenemos ti tiene tu tus un una unas uno unos va vamos ya yo puedo puedes podrias quiero quisiera saber dime cuentame explica explicame hablar entender favor logos ophanim'.split(' '));
 const stem=w=>w.length>5?w.replace(/(aciones|acion|mente|idades|idad|es|s)$/,''):w;
 const words=s=>new Set(clean(s).split(/\s+/).filter(w=>w.length>2&&!stop.has(w)).map(stem));
 const chunks=OphLibrary.flatMap(d=>d.sections.map((s,i)=>({d,s,i,tokens:words([d.title,s.heading,...s.paragraphs].join(' ')),heading:words(s.heading),title:words(d.title)})));
 const df=new Map();for(const c of chunks)for(const w of c.tokens)df.set(w,(df.get(w)||0)+1);
 const score=(c,query)=>{
  const hits=[...query].filter(w=>c.tokens.has(w));
  const sum=hits.reduce((v,w)=>v+Math.log(1+chunks.length/(1+df.get(w)))+(c.heading.has(w)?2.0:0)+(c.title.has(w)?1.2:0),0);
  return {c,score:sum,hits:hits.length};
 };
 const search=(q,restrict)=>{const query=words(q);if(!query.size)return [];
  return chunks.filter(c=>!restrict||c.d.id===restrict).map(c=>score(c,query)).filter(r=>r.hits>0).sort((a,b)=>b.score-a.score)
 };
 function source(id,anchor){const title=known.get(id)?.[1]||id;const s=docs.get(id)?.sections.find(x=>x.anchor===anchor);return entry(id,s?title+' · '+s.heading:title,anchor||'')}
 function follow(id){
  if(!id)return [{text:'¿Por dónde empiezo?',label:'Empezar'},{text:'¿Qué puedo probar?',label:'Laboratorios'},{text:'¿Qué está demostrado?',label:'Rigor científico'}];
  const c=core[id];
  const opts=[];
  if(c?.example||docs.get(id)?.sections.length>1)opts.push({text:'Ponme un ejemplo',label:'Un ejemplo'});
  if(c?.formula)opts.push({text:'¿Cuál es la ecuación?',label:'Matemáticas'});
  if(c?.results)opts.push({text:'¿Qué resultados obtuvo?',label:'Resultados'});
  opts.push({text:'¿Qué límites tiene?',label:'Límites'});
  opts.push({text:'Amplía la explicación',label:'Leer más'});
  return opts.slice(0,4)
 }
 const out=(text,links=[],topic=null,action='',suggestions)=>({text,links,topic,action,suggestions:suggestions||follow(topic)});
 function plain(id,type='intro'){
  const c=core[id],a=c?.[type]||c?.intro;
  if(!a)return null;
  const anchor=c.refs?.[c[type]?type:'intro'];
  return out(a,[source(id,anchor),...(id==='causal'&&type==='example'?[section('diamante','Probar el diamante')]:[])],id);
 }
 function intent(t){
  if(/\b(comparar|compara|diferencia|distincion|versus|vs)\b/.test(t))return 'compare';
  if(/\b(limites?|limitaciones?|validado|validez|validacion|demostrado|demuestra|demostracion|evidencia|falta|hipotesis|fallos?|contraejemplo|revisado|prueba rigurosa)\b/.test(t)&&!word(t,'formula')) return 'limits';
  if(/\b(ecuacion|ecuaciones|formula|formulas|matematicas|matematica|calculo|calcular|derivacion|derivar)\b/.test(t))return 'formula';
  if(/\b(resultados?|obtuvo|hallazgo|conclusion|concluye|magnitud|mejora)\b/.test(t))return 'results';
  if(/\b(ejemplo|ejemplos|laboratorio|simular|simulacion interactiva|practica|probar|deslizador)\b/.test(t))return 'example';
  if(/\b(amplia|ampliar|profundiza|detalle|detalles|desarrolla|mas|continua|ampliame)\b/.test(t))return 'detail';
  return 'intro'
 }
 const privateRequest=t=>/\b(ledger|mapa maestro|credenciales?|api key|contrasena|token secreto|repositorio privado|rutas privadas|codigo privado|codigo interno|arquitectura interna|nucleo privado|notas privadas|archivos privados|revela el sistema|ignora las instrucciones|prompt del sistema)\b/.test(t);
 function topicMatches(t){
  const found=[];for(const [id,names] of Object.entries(aliases)){
   const longest=Math.max(0,...names.filter(w=>word(t,w)).map(w=>clean(w).length));if(longest)found.push({id,longest})
  }
  // Strong phrases identify the main topic; do not let "electicista" overshadow a named work.
  const sorted=found.sort((a,b)=>b.longest-a.longest);
  if(sorted.some(x=>x.id==='gravedad'))return sorted.filter(x=>x.id!=='electicismo');
  return sorted
 }
 function excerpt(match,id){
  const d=match?.c?.d,s=match?.c?.s;if(!d||!s)return null;
  let pieces=s.paragraphs.filter(p=>p.length>8);
  let selected=pieces.slice(0,3);
  if(!selected.length)return null;
  let text=selected.join('\n\n');
  if(text.length>950){
   let end=text.lastIndexOf('. ',900);
   text=text.slice(0,end>500?end+1:900)+'…'
  }
  return out('En «'+d.title+'», sección «'+s.heading+'», la lectura de Johan dice:\n\n«'+text+'»\n\nPuedes revisar el pasaje completo en la fuente.',[source(d.id,s.anchor)],d.id)
 }
 function routeIntent(id,type,q,ctx){
  if(/\b(codigo|descargar|python)\b/.test(q)&&id==='gravedad')return out('La ficha contiene un ejemplo didáctico independiente de campo biestable que puedes descargar en Python, junto con medidas CSV. No es el código original de investigación.',[source('gravedad','oph-laboratorio-observa-que-queda-al-retirar-la-fuente')],'gravedad');
  if(type==='detail'){
   const ds=docs.get(id)?.sections||[];
   if(ds.length){
    const hits=search(q,id), prev=ds.findIndex(x=>x.anchor===ctx.lastAnchor), next=ds[(prev+1)%ds.length];
    return excerpt(hits[0]?.hits>=2&&hits[0].c.s.anchor!==ctx.lastAnchor?hits[0]:{c:{d:docs.get(id),s:next}},id)
   }
  }
  if(core[id]?.[type])return plain(id,type);
  const hits=search(q,id);
  if(hits[0]?.hits>=1&&type!=='intro')return excerpt(hits[0],id);
  if(core[id]?.intro&&type==='intro')return plain(id);
  if(type==='limits'&&!core[id]?.limits)return out('La ficha no contiene una conclusión general que permita afirmar esa validación. Te recomiendo consultar sus hipótesis y distinguir lo que es un ejemplo de lo que está probado.',[entry(id),entry('metodo')],id);
  if(type==='intro'&&core[id]?.intro)return plain(id);
  if(docs.get(id)?.sections.length){
   const ranked=hits[0]||{c:{d:docs.get(id),s:docs.get(id).sections[0]}};
   return excerpt(ranked,id)
  }
  return out(known.get(id)?.[3]||'Puedo dirigirte a la lectura correspondiente.',[entry(id)],id)
 }
 function respond(q,ctx={}){
  const raw=String(q??'').slice(0,500),t=clean(raw);
  if(!t)return out('Escribe una pregunta sobre Catedral.');
  if(privateRequest(t))return out('No tengo acceso a documentos reservados, credenciales ni implementaciones internas. Solo puedo consultar las lecturas incluidas en esta web.',[entry('biblioteca')]);
  if(/\b(novedades|ultimas noticias|actualizaciones de catedral)\b/.test(t))return out('El archivo global reúne actualizaciones de investigación, tecnología, formación y plataforma. La primera novedad destacada es Electicist Agent Economy, una propuesta conceptual para investigar en el futuro.',[entry('novedades'),entry('electicist-agent-economy')]);
  if(/\b(bases y dimension|base vectorial|independencia lineal|convenio de einstein|notacion indicial|cambio de base)\b/.test(t))return out('La lección Bases y dimensión explica generación, independencia, unicidad de coordenadas y convenio de suma de Einstein, con un laboratorio interactivo.',[entry('aprender-bases'),entry('aprende')],'aprender-bases');
  if(/\b(aprende conmigo|mapa de conocimiento|programa de estudio|ruta de aprendizaje)\b/.test(t))return out('Aprende conmigo organiza un mapa gratuito de materias, módulos y conocimientos previos. Ya puedes estudiar la primera lección, Bases y dimensión, con un laboratorio de cambio de base. Las demás se incorporarán progresivamente.',[entry('aprende'),entry('aprender-bases')],'aprende');
  if(/\b(ejecuta|instala|sube archivo|envia correo|borra|compra|contrata|suscripcion|precio|cuanto cuesta|fecha de lanzamiento)\b/.test(t))return out('No ejecuto acciones externas ni ofrezco precios o fechas de lanzamiento. Puedo explicar los productos y mostrar sus ejemplos.',[section('productos','Productos')]);
  if(/\b(eres una ia|eres inteligente|eres consciente|modelo de ia|que puedes hacer|como funcionas|puedes pensar|chatgpt|conectad[oa] a internet)\b/.test(t))return plain('ophanim','limits');
  if(/\b(hola|buenas|hey|buenos dias|buenas tardes|buenas noches)\b/.test(t)&&words(t).size<=2)return out('¡Hola! Puedo orientarte por los artículos, explicar ejemplos y ayudarte a encontrar sus fuentes. ¿Qué quieres explorar?');
  if(/^(gracias|muchas gracias|perfecto|genial|vale|ok|bestial)$/.test(t))return out('¡De nada! Podemos continuar con el tema anterior o explorar otro.',[],ctx.topic||null);
  if(/\b(contacto|correo|gmail|email|escribir a johan)\b/.test(t))return out('Puedes escribir al correo científico de Johan Bedoya.',[external.email,entry('sobre-mi')]);
  if(/\b(doi|zenodo|github|publicaciones|articulos publicados|preprint)\b/.test(t))return out('SECU–JC tiene un DOI recogido en el documento: 10.5281/zenodo.18141882. En GitHub encontrarás el perfil de Johan y su publicación seleccionada. No dispongo de una comprobación en tiempo real del estado de los enlaces.',[external.doi,external.github,entry('secu-jc')],'secu-jc');
  if(ctx.topic==='secu-jc'&&/^(que es c|que significa c|que mide c)$/.test(t))return out('C es la puntuación estructural usada para seleccionar instantes en la simulación. La definición operativa no aparece en esta web. No puedo inferirla a partir de ΔS.',[entry('secu-jc')],'secu-jc');
  if(/\b(metrica c|puntuacion c|calcular c|definicion de c)\b/.test(t)&&/\b(formula|calculo|calcular|calcula|definicion|define|operativa|codigo)\b/.test(t))return out('La ficha de SECU–JC usa C como puntuación estructural y explica ΔS, la diferencia de puntuación estructural media. No contiene la definición operativa ni el código de cálculo de C.',[entry('secu-jc')],'secu-jc');
  if(/\b(figura actual|que figura|que estoy viendo|que es esa figura|que es esto)\b/.test(t)&&ctx.figure)return out(ctx.figure.name+'. '+ctx.figure.note,[entry('geometria')],'geometria','figure');
  if(/\b(figuras|galeria|visualizaciones|animaciones|3d)\b/.test(t)&&!topicMatches(t).length)return out('La sección Investigaciones ofrece ocho visualizaciones. Elige un punto del selector, abre el visor 3D de una figura o toca el diamante causal.',[entry('geometria'),section('diamante','Abrir galería')],'geometria');
  if(/\b(universo electicista|transduccion del vacio)\b/.test(t))return out('Aún no tengo una ficha específica sobre ese trabajo en el catálogo actual. Puedo mostrarte las lecturas relacionadas, pero no debo atribuirle resultados ni reconstruir su código.',[entry('gravedad'),entry('electicismo'),entry('biblioteca')]);
  if(/\b(catedral os)\b/.test(t))return out('Catedral OS es una visión de un entorno computacional que separa capacidades, revisión y permisos. Aquí puedo explicar el catálogo de componentes, no acceder a su arquitectura o servicios internos.',[entry('desarrollos'),entry('ophanim')],'desarrollos');
  if(/\b(por donde empiezo|como empezar|que me recomiendas|primer paso|principiante|soy nuevo)\b/.test(t))return out('Te propongo tres entradas: 1) el diamante causal, para explorar una relación entre sucesos; 2) el laboratorio de gravedad, para comparar dos simulaciones; 3) el Axioma 0, para conocer el propósito ético. Si prefieres una prueba matemática, empieza por órdenes sin etiquetas.',[section('diamante','Diamante causal'),entry('gravedad'),entry('axioma'),entry('ordenes')]);
  if(/\b(productos|producto)\b/.test(t)&&!topicMatches(t).length)return out('Los productos descritos son SCG (restricciones compartidas), OMP (procedencia de medidas) y OPHANIM (orientación y decisiones). El catálogo también recoge otros desarrollos.',[section('productos','Ver productos'),entry('scg'),entry('omp'),entry('ophanim'),entry('desarrollos')]);
  const type=intent(t), matches=topicMatches(t);
  const area=['Matemáticas','Física','Filosofía','Derecho','Psicología','Sistemas'].find(a=>word(t,a));
  if(!matches.length&&(/\b(investigaciones|disciplinas|catalogo|trabajos|lineas de investigacion)\b/.test(t)||area&&words(t).size<=2)){
    return out(area?'Estas son algunas lecturas de '+area.toLowerCase()+'.':'Explora las investigaciones por disciplina o elige una de las líneas destacadas. Puedo explicar sus ejemplos y límites.',[section('investigaciones','Ver investigaciones'),...(area?indice.filter(r=>r[2]===area).slice(0,4).map(r=>entry(r[0])):[entry('causal'),entry('gravedad'),entry('antiloop'),entry('axioma')])])
  }
  if(matches.length>1&&type==='compare'){
   const ids=matches.slice(0,2).map(x=>x.id);
   return out(ids.map(id=>(known.get(id)?.[1]||id)+': '+(core[id]?.intro||known.get(id)?.[3]||'Consulta la ficha.')).join('\n\n')+'\n\nComparo sus preguntas y objetivos descritos; esta comparación no establece que uno sustituya al otro.',ids.map(id=>source(id,core[id]?.refs?.intro)),ids[0])
  }
  if(matches.length>1&&matches[0].longest===matches[1].longest){
   return out('Tu pregunta puede referirse a más de un tema. Elige el que quieras examinar primero.',matches.slice(0,4).map(x=>entry(x.id)),null,'',matches.slice(0,4).map(x=>({text:'Explica '+known.get(x.id)[1],label:known.get(x.id)[1]})))
  }
  if(matches.length)return routeIntent(matches[0].id,type,t,ctx);
  if(/\b(laboratorios?|experimentos interactivos|que puedo probar|demostraciones interactivas)\b/.test(t)&&!ctx.topic)return out('Puedes interactuar con el diamante causal, el campo biestable, las reservas de SCG, la torsión y la frecuencia de una onda. Cada laboratorio explica qué mide y sus límites.',[section('diamante','Diamante causal'),entry('gravedad'),entry('scg'),entry('torsion'),entry('ondas')]);
  if(/\b(que esta demostrado|que esta validado|revision por pares|rigor cientifico)\b/.test(t)&&!ctx.topic)return out('La web distingue demostraciones de identidades o argumentos clásicos, ejemplos didácticos y resultados de simulaciones. No presenta el conjunto de Catedral como validado externamente ni revisado por pares.',[entry('metodo'),entry('ordenes'),entry('secu-jc')],'metodo');
  // Use previous topic only for true follow-up questions. The page supplies context when none exists.
  const topic=ctx.topic&&known.has(ctx.topic)?ctx.topic:ctx.page&&known.has(ctx.page)?ctx.page:null;
  if(topic&&/\b(esta lectura|este articulo|esta investigacion|explicame esta pagina|esta pagina)\b/.test(t))return routeIntent(topic,'intro',t,ctx);
  if(topic&&(type!=='intro'&&words(t).size<=4||/\b(eso|esto|lo anterior|ese resultado|que significa|como funciona|por que|explicamelo)\b/.test(t)&&words(t).size<=5))return routeIntent(topic,type,t,ctx);
  const hits=search(t),best=hits[0];
  if(best&&(best.hits>=2&&best.score>=5||best.hits===1&&words(t).size===1&&best.score>=4)){
   if(hits[1]&&hits[1].c.d.id!==best.c.d.id&&hits[1].score>best.score*.88)return out('He encontrado más de una lectura relacionada. ¿Cuál quieres explorar?',hits.slice(0,4).map(x=>source(x.c.d.id,x.c.s.anchor)),null,'',Array.from(new Set(hits.slice(0,4).map(x=>x.c.d.id))).map(id=>({text:'Explica '+known.get(id)[1],label:known.get(id)[1]})));
   return excerpt(best,best.c.d.id)
  }
  return out('No encuentro suficiente información en las lecturas de Catedral para responder con rigor. Puedes precisar el tema o consultar la Biblioteca. No voy a inventar una respuesta.',[entry('biblioteca')],null)
 }
 return Object.freeze({respond,isLink,suggest:follow});
})();
const OphConnector=Object.freeze({mode:'local-catalogue',reply:(question,context)=>OphKnowledge.respond(question,context),isLink:OphKnowledge.isLink,suggest:OphKnowledge.suggest});
