const puntos=$$('.suceso'),dib=$('#diamante'),detener=$('.motion');
function relacion(u,v,m,n){
 if(u===m&&v===n)return 3;
 if(u<=m&&v<=n)return 1;
 return u>=m&&v>=n?2:0
}
function elegir(p){
 const m=+p.dataset.u,n=+p.dataset.v,cuenta=[0,0,0,0];
 puntos.forEach((g,i)=>{
  const r=relacion(+g.dataset.u,+g.dataset.v,m,n);
  cuenta[r]++;g.setAttribute('aria-pressed',String(r===3));
  g.querySelector('.punto').setAttribute('fill','url(#l'+r+')');
  g.setAttribute('aria-label',(dib.classList.contains('sin')?'Suceso '+(i+1):String.fromCharCode(i+65))+', '+['incomparable','anterior','posterior','seleccionado'][r])
 });
 $$('[data-pair]').forEach(l=>{
  const [a,b,c,d]=l.dataset.pair.split(',').map(Number);
  const r1=relacion(a,b,m,n),r2=relacion(c,d,m,n);
  const r=r1===3?r2:r2===3?r1:r1===r2?r1:0;
  l.setAttribute('stroke',['#d5e0ed','#408ee7','#9778e6'][r]);
  l.setAttribute('stroke-width',r?3:1.75)
 });
 $('#lectura').innerHTML='<span>'+cuenta[1]+' anterior'+(cuenta[1]===1?'':'es')+'</span><span>'+cuenta[2]+' posterior'+(cuenta[2]===1?'':'es')+'</span><span>'+cuenta[0]+' incomparable'+(cuenta[0]===1?'':'s')+'</span>'
}
puntos.forEach(p=>{
 p.onclick=()=>elegir(p);
 p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();elegir(p)}}
});
elegir(puntos[5]);
$('#nombres').onclick=e=>{
 const sin=dib.classList.toggle('sin');e.currentTarget.setAttribute('aria-pressed',String(sin));e.currentTarget.textContent=sin?'Mostrar letras':'Ocultar letras';elegir(puntos.find(p=>p.getAttribute('aria-pressed')==='true'))
};
// La proyección espacial del dibujo no altera las comparaciones de u y v.
const segmentos=$$('[data-pair]').map(el=>[el,...el.dataset.pair.split(',').map(Number)]);
let giro=.22,altura=-.12,arrastre=null,desplazado=false;
const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
function proyectar(t){
 const a=giro+.26*Math.sin(.82*t),b=altura+.1*Math.sin(t*.62);
 const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const posiciones=puntos.map((el,i)=>{
  const u=Math.floor(i/4),v=i%4,x=67*(u-v),y=-52*(u+v-3),z=23*(u-1.5)*(v-1.5);
  const X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*cb-Z*sb,k=810/(810-Z*cb-y*sb);
  const px=250+X*k,py=205+Y*k;
  el.setAttribute('transform','translate('+px+' '+py+') scale('+k+')');
  return [px,py]
 });
 for(const [el,u,v,m,n] of segmentos){
  const [x,y]=posiciones[4*u+v],[X,Y]=posiciones[4*m+n];
  el.setAttribute('x1',x);el.setAttribute('y1',y);el.setAttribute('x2',X);el.setAttribute('y2',Y)
 }
}
let fase=0;
function girarRed(t){if(!arrastre)fase=t;proyectar(fase)}
dib.addEventListener('pointerdown',e=>{if(e.button!==0)return;desplazado=false;arrastre={id:e.pointerId,x:e.clientX,y:e.clientY,a:giro,b:altura}});
dib.addEventListener('pointermove',e=>{
 if(!arrastre||e.pointerId!==arrastre.id)return;
 const x=e.clientX-arrastre.x,y=e.clientY-arrastre.y;
 if(!desplazado&&Math.hypot(x,y)<5)return;
 desplazado=true;dib.setPointerCapture(e.pointerId);
 giro=limit(arrastre.a+x*.008,-.81,.81);altura=limit(arrastre.b-y*.005,-.48,.48);proyectar(fase)
});
dib.addEventListener('click',e=>{if(desplazado&&e.detail)e.stopImmediatePropagation()},true);
for(const event of ['pointerup','pointercancel','lostpointercapture'])dib.addEventListener(event,()=>arrastre=null);
$('#plano').onclick=()=>{giro=0;altura=0;fase=0;proyectar(0);if(!dib.classList.contains('quieto'))detener.click()};
proyectar(0);
