/* Classroom model: independent of OPHANIM or external services. */
(function(root){
 'use strict';
 function compute(angle,length,x,y){
  const singular=angle===0||angle===180;
  const r=angle*Math.PI/180;
  const bx=length*(angle===0?1:angle===180?-1:Math.cos(r));
  const by=singular?0:length*Math.sin(r);
  if(singular)return {angle,length,x,y,bx,by,det:0,rank:1,kind:y===0?'infinite':'none',c1:null,c2:null};
  const c2=y/by,c1=x-c2*bx;
  return {angle,length,x,y,bx,by,det:by,rank:2,kind:'unique',c1,c2};
 }
 // Export just the pure computation for local numerical tests; no dependency in browser.
 if(typeof module!=='undefined'&&module.exports){module.exports={compute};return}
 const host=root.document;if(!host)return;
 const $=id=>host.getElementById(id);
 const canvas=$('bases-canvas');if(!canvas)return;
 const input={angle:$('bases-angle'),length:$('bases-length'),x:$('bases-x'),y:$('bases-y')};
 const fmt=(n,d=2)=>Number(n).toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d});
 const put=(id,t)=>{$(id).textContent=t};
 function draw(s){
  const r=canvas.getBoundingClientRect();const w=r.width,h=r.height;if(!w||!h)return;
  const scale=Math.min(w/8.4,h/7.7),dpr=Math.min(root.devicePixelRatio||1,2);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  const c=canvas.getContext('2d');if(!c)return;c.setTransform(dpr,0,0,dpr,0,0);
  const X=x=>w/2+x*scale,Y=y=>h/2-y*scale;
  c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,h);
  c.strokeStyle='#e7edf4';c.lineWidth=1;
  for(let i=-Math.ceil(w/scale/2);i<=Math.ceil(w/scale/2);i++){c.beginPath();c.moveTo(X(i),0);c.lineTo(X(i),h);c.stroke()}
  for(let i=-Math.ceil(h/scale/2);i<=Math.ceil(h/scale/2);i++){c.beginPath();c.moveTo(0,Y(i));c.lineTo(w,Y(i));c.stroke()}
  c.strokeStyle='#a5afbc';c.lineWidth=1.2;c.beginPath();c.moveTo(0,Y(0));c.lineTo(w,Y(0));c.moveTo(X(0),0);c.lineTo(X(0),h);c.stroke();
  c.font='11px system-ui';c.fillStyle='#687584';for(let i=-3;i<=3;i++)if(i){c.fillText(String(i),X(i)+3,Y(0)+14);c.fillText(String(i),X(0)+5,Y(i)-4)}
  function segment(x0,y0,x1,y1,color,dash=[]){c.save();c.strokeStyle=color;c.lineWidth=1.7;c.setLineDash(dash);c.beginPath();c.moveTo(X(x0),Y(y0));c.lineTo(X(x1),Y(y1));c.stroke();c.restore()}
  if(s.rank===2){
   c.fillStyle='#e2ecfe88';c.beginPath();c.moveTo(X(0),Y(0));c.lineTo(X(1),Y(0));c.lineTo(X(1+s.bx),Y(s.by));c.lineTo(X(s.bx),Y(s.by));c.closePath();c.fill();
   // Composition in the oblique basis. Very large terms can leave the viewport.
   segment(0,0,s.c1,0,'#8599bb',[5,4]);segment(s.c1,0,s.x,s.y,'#9b83b9',[5,4]);
  }else segment(-w/scale,0,w/scale,0,'#b48443',[6,5]);
  function arrow(x,y,color,label,offset){
   const x0=X(0),y0=Y(0),x1=X(x),y1=Y(y);const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);
   if(len<.5){c.beginPath();c.arc(x0,y0,4,0,Math.PI*2);c.fillStyle=color;c.fill();return}
   const ux=dx/len,uy=dy/len,cx=x1-9*ux,cy=y1-9*uy;
   c.strokeStyle=color;c.lineWidth=3.1;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
   c.fillStyle=color;c.beginPath();c.moveTo(x1,y1);c.lineTo(cx+4.5*uy,cy-4.5*ux);c.lineTo(cx-4.5*uy,cy+4.5*ux);c.closePath();c.fill();
   c.font='600 13px system-ui';c.fillText(label,Math.max(4,Math.min(w-25,x1+7)),Math.max(15,Math.min(h-6,y1+offset)));
  }
  arrow(1,0,'#0071e3','b₁',-9);arrow(s.bx,s.by,'#8255bd','b₂',20);arrow(s.x,s.y,'#d27919','v',-9);
 }
 function update(){
  const s=compute(...['angle','length','x','y'].map(k=>Number(input[k].value)));
  put('bases-angle-value',s.angle+'°');put('bases-length-value',fmt(s.length));put('bases-x-value',fmt(s.x));put('bases-y-value',fmt(s.y));
  put('bases-det',fmt(s.det,3));put('bases-rank',String(s.rank));
  const el=$('bases-status');
  el.dataset.state=s.kind==='unique'?'normal':'singular';
  if(s.kind==='unique'){
    put('bases-coords','('+fmt(s.c1)+', '+fmt(s.c2)+')');
    el.textContent='Base válida: el vector objetivo tiene una representación única. '+(Math.abs(s.det)<.1?'Casi dependiente: los coeficientes pueden crecer mucho.':'Cambiar la base cambia las coordenadas, no el vector objetivo.');
  }else if(s.kind==='infinite'){
    put('bases-coords','Infinitas');
    el.textContent='Familia dependiente: el objetivo está en la recta generada. Hay infinitas parejas (c¹,c²) que lo representan.';
  }else{
    put('bases-coords','No existen');
    el.textContent='Familia dependiente: el objetivo está fuera de la recta generada. No existe una combinación que lo alcance.';
  }
  canvas.setAttribute('aria-label','Plano: b1=(1,0), b2=('+fmt(s.bx)+', '+fmt(s.by)+'), objetivo=('+fmt(s.x)+', '+fmt(s.y)+'). '+el.textContent);
  draw(s);
 }
 Object.values(input).forEach(n=>n.addEventListener('input',update));
 host.querySelectorAll('[data-preset]').forEach(n=>n.addEventListener('click',()=>{
   const p=n.dataset.preset;
   if(p==='orthogonal')input.angle.value=90;
   if(p==='near')input.angle.value=3;
   if(p==='singular')input.angle.value=0;
   if(p==='reset'){input.angle.value=60;input.length.value=1.5;input.x.value=2;input.y.value=1.5}
   update();
 }));
 const button=$('bases-quiz-check');if(button)button.addEventListener('click',()=>{
   const selected=host.querySelector('input[name="bases-quiz"]:checked');
   const feedback=$('bases-feedback');
   if(!selected){feedback.textContent='Selecciona una respuesta antes de comprobarla.';return}
   feedback.textContent=selected.value==='b'?'Correcto: dos vectores dependientes no tienen dos direcciones independientes y no abarcan el plano.':'Revisa la definición: una base debe generar todo el espacio y ser linealmente independiente.';
 });
 if(typeof root.ResizeObserver==='function'){const observer=new root.ResizeObserver(()=>update());observer.observe(canvas.parentElement)}else root.addEventListener('resize',update);
 update();
})(typeof window==='undefined'?{}:window);
