const numero=x=>x.toLocaleString('es-ES',{maximumFractionDigits:4});
const curva=(a,b,f)=>Array.from({length:241},(_,j)=>{
 const t=a+(b-a)*j/240;
 return (j?'L':'M')+f(t).map(v=>v.toFixed(2)).join(' ')
}).join('');
const plano=body=>`<svg viewBox="0 0 480 210" aria-hidden="true">${body}</svg>`;
const ejes='<path d="M22 105H460M24 13V195M132 13V195M240 13V195M348 13V195M456 13V195" stroke="#d4ddea" fill="none" stroke-dasharray="4 4"/>';
const experimentos={
 coaliciones:{titulo:'Coaliciones',nombre:'¿Quién tiene veto?',area:'Matemáticas',texto:'Mantengo los pesos A = 3, B = 2 y C = 1. Mueve el umbral para comparar los siete grupos posibles. En azul marco los que alcanzan el mínimo.',
 vars:[['Umbral de aprobación',1,6,1,4,' votos']],
 calcular([q]){
 const pesos=[3,2,1], nombres=['A','B','C'],gana=[];
 let barras='';
 [1,2,4,3,5,6,7].forEach((mask,i)=>{
  let w=0,t='';pesos.forEach((v,j)=>{if(mask&(1<<j)){w+=v;t+=nombres[j]}});
  if(w>=q)gana.push(mask);
  const x=17+i*65;
  barras+='<rect x="'+x+'" y="'+(168-w*23)+'" width="48" height="'+w*23+'" rx="6" fill="'+(w>=q?'#0071df':'#d7e2ee')+'"/><text x="'+(x+24)+'" y="'+(161-w*23)+'" text-anchor="middle">'+w+'</text><text x="'+(x+24)+'" y="192" text-anchor="middle">'+t+'</text>'
 });
 const veto=nombres.filter((_,i)=>gana.every(m=>m&(1<<i)));
 return [plano(barras+'<path d="M5 '+(168-23*q)+'h467" stroke="#7949c0" stroke-dasharray="4 3" stroke-width="2"/>'),gana.length+' de 7 grupos alcanzan el umbral',veto.length?'Con poder de veto · '+veto.join(', ').replace(/, ([ABC])$/, ' y $1')+'. Cada grupo que alcanza el umbral incluye a '+veto.join(', ').replace(/, ([ABC])$/, ' y $1')+'.':'Nadie tiene veto. Para cada participante existe un grupo que alcanza el umbral sin su voto.']
 }},
 frontera:{titulo:'Frontera',nombre:'Seis formas de medir',area:'Física',texto:'Recorro las seis alternativas del estudio. Cada posición corresponde a un observable distinto. Las alturas representan cocientes de umbrales.',
 vars:[['Observable',1,6,1,2,' de 6']],
 calcular([n]){
 const nombres=['edges05','edges10','edges20','quarters','halves','weighted_linear'],p=[1,1.34,2.32,2.96,5.40,5.53];
 const barras=p.map((v,i)=>'<rect x="'+(14+78*i)+'" y="'+(169-25*v)+'" width="60" height="'+(25*v)+'" rx="6" fill="'+(n===i+1?'#008779':'#cfdfed')+'"/><text x="'+(44+i*78)+'" y="'+(161-25*v)+'" text-anchor="middle">'+numero(v)+'</text><text x="'+(44+i*78)+'" y="194" text-anchor="middle">'+(i+1)+'</text>').join('');
 return [plano(barras),nombres[n-1]+' · '+numero(p[n-1])+' ×',n===1?'Esta es la referencia del ensayo.':'En la simulación, el umbral mínimo es un '+numero((p[n-1]-1)*100)+' % mayor que el de referencia.']
 }},

 ondas:{titulo:'Ondas',nombre:'Amplitud y frecuencia',area:'Física',resumen:'¿Qué cambia al duplicar la frecuencia de una onda?',texto:'Compara dos señales durante un segundo. La línea discontinua conserva la señal inicial de amplitud 1 y frecuencia 2 Hz.',
 vars:[['Amplitud',0,2,.1,1,''],['Frecuencia',1,6,.5,2,' Hz']],
 calcular([a,f]){
 const onda=(A,F)=>curva(0,1,t=>[24+432*t,105-42*A*Math.sin(2*Math.PI*F*t)]);
 return [plano(ejes+`<path d="${onda(1,2)}" fill="none" stroke="#8aa0bd" stroke-width="2.5" stroke-dasharray="6 6"/><path d="${onda(a,f)}" stroke="#0071e3" stroke-width="4" fill="none"/><text x="23" y="207">0 s</text><text x="456" y="207" text-anchor="end">1 s</text>`),
 'y(t) = '+numero(a)+' sen(2π · '+numero(f)+' · t)',
 a===0?'La señal es nula. Aunque muevas la frecuencia, la curva seguirá en cero.':'En un segundo la señal recorre '+numero(f)+(f===1?' ciclo.':' ciclos.')+' La altura de cada cresta es '+numero(a)+' y el período es de '+numero(1/f)+' s.']
 }},
 simetrias:{titulo:'Simetrías',nombre:'Tres sucesos y seis permutaciones',area:'Matemáticas',resumen:'¿Cómo se distribuye la probabilidad entre tres matrices?',texto:'Un suceso precede a otros dos que son incomparables. Cambia la probabilidad total de este tipo de orden y observa el reparto si las etiquetas son intercambiables.',
 vars:[['Probabilidad del orden',0,100,1,60,' %']],
 calcular([q]){
 const p=q/3;
 const figuras=[1,2,3].map((n,i)=>{
 const otros=[1,2,3].filter(v=>v!==n);
 return `<g transform="translate(${80+160*i},0)"><path d="M0 31L-36 93M0 31L36 93" stroke="#5591dc" stroke-width="3"/>${[[0,31,n],[-36,93,otros[0]],[36,93,otros[1]]].map(([x,y,v])=>`<circle cx="${x}" cy="${y}" r="18" fill="${y===31?'#0071e3':'#d9eaff'}"/><text x="${x}" y="${y+6}" style="fill:${y===31?'white':'#145290'}" text-anchor="middle">${v}</text>`).join('')}<text y="153" text-anchor="middle">${numero(p)} %</text><rect x="-62" y="171" width="124" height="10" rx="5" fill="#e1e9f2"/><rect x="-62" y="171" width="${124*p/100}" height="10" rx="5" fill="#0071e3"/></g>`
 }).join('');
 return [plano(figuras),'P(cada matriz) = '+q+' % ÷ 3','Hay seis maneras de asignar tres etiquetas. Intercambiar las dos inferiores deja la matriz igual. Quedan tres matrices distintas, cada una con '+numero(p)+' % de probabilidad. El resto de los órdenes reúne el '+(100-q)+' %.']
 }},
 aforo:{titulo:'Aforo',nombre:'Dos reservas a la vez',area:'Sistemas',resumen:'¿Pueden dos solicitudes válidas superar juntas el aforo?',texto:'Quedan diez plazas. Dos personas ven la misma disponibilidad al pedir sus reservas. Cambia las solicitudes y observa qué pasa al sumarlas.',
 vars:[['Reserva A',0,10,1,6,''],['Reserva B',0,10,1,6,'']],
 calcular([a,b]){
 const n=a+b;
 let asientos='';
 for(let i=0;i<20;i++){
 const x=42+i%10*44,y=i<10?67:152;
 const color=i>=n?'#e1e6ee':i>=10?'#cc5027':i<a?'#0071e3':'#794ac6';
 asientos+=`<rect x="${x-18}" y="${y-18}" width="36" height="36" rx="10" fill="${color}"/>`+(i<n?`<text x="${x}" y="${y+6}" text-anchor="middle" style="fill:white">${i<a?'A':'B'}</text>`:'')
 }
 return [plano('<text x="24" y="34">Plazas disponibles · 10</text><text x="24" y="121">Exceso · '+Math.max(0,n-10)+'</text>'+asientos),a+' + '+b+' = '+n+' '+(n>10?'>':n===10?'=':'<')+' 10',n>10?'Por separado ambas solicitudes caben. Juntas exceden el aforo en '+(n-10)+'. El dibujo agrupa las reservas por letra, sin asignar prioridad.':n===10?'Las solicitudes agotan exactamente las diez plazas.':'Las dos reservas caben. '+(n===9?'Queda una plaza libre.':'Quedan '+(10-n)+' plazas libres.')]
 }},
 torsion:{titulo:'Torsión',nombre:'Curvatura de la conexión',area:'Geometría',texto:'Fijo el radio en 1. Mueve la torsión y busca los dos valores en los que la curva azul cruza el eje horizontal.',
 vars:[['Torsión t',-4,4,.25,2,'']],
 calcular([t]){
 const k=1-t*t/4;
 return [plano('<path d="M22 69H458 M240 12V198" stroke="#92a6bd"/><path d="'+curva(-4,4,u=>[240+52*u,69-39*(1-u*u/4)])+'" stroke="#0071e3" stroke-width="4" fill="none"/><circle cx="'+(240+52*t)+'" cy="'+(69-39*k)+'" r="8" fill="#754bab" stroke="white" stroke-width="2"/><text x="128" y="58">−2</text><text x="342" y="58">2</text><text x="454" y="60">t</text><text x="251" y="24">K</text>'),'K = '+numero(k),k===0?'La conexión es plana. La métrica de la esfera conserva su curvatura.':'Para t y −t obtengo la misma curvatura porque interviene el cuadrado.']
 }}
};
function incluirDemo(id){
 const f=experimentos[id];
 document.querySelector('#prueba').innerHTML=`<div class="experimento" data-demo="${id}">
 <div class="mandos"><div class="over">Ejemplo didáctico · ${f.area}</div><h3>${f.nombre}</h3><p>${f.texto}</p>
 ${f.vars.map(([nombre,min,max,step,v,u],i)=>`<label for="${id}-var${i}">${nombre}<output for="${id}-var${i}"></output></label><input id="${id}-var${i}" type="range" min="${min}" max="${max}" step="${step}" value="${v}">`).join('')}<button class="restaurar">Restablecer valores</button></div>
 <div class="grafica"><div class="dibujo"></div><div class="lectura" aria-live="polite"><strong></strong><p></p></div></div></div>`;
 activarLaboratorio()
}
function activarLaboratorio(){
 for(const demo of $$('.experimento')){
 const f=experimentos[demo.dataset.demo], inputs=[...demo.querySelectorAll('input')];
 const actualizar=()=>{
 const datos=inputs.map(i=>i.valueAsNumber);
 demo.querySelectorAll('output').forEach((el,i)=>el.value=numero(datos[i])+f.vars[i][5]);
 const [svg,formula,nota]=f.calcular(datos);
 demo.querySelector('.dibujo').innerHTML=svg;
 demo.querySelector('strong').textContent=formula;
 demo.querySelector('.lectura p').textContent=nota
 };
 demo.oninput=actualizar;
 demo.querySelector('button').onclick=()=>{inputs.forEach(i=>i.value=i.defaultValue);actualizar()};
 actualizar()
 }
 }
incluirDemo(document.querySelector('#prueba').dataset.lab);
