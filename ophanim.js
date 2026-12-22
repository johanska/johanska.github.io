function iniciarOjo(){
 const ojo=document.querySelector('#ojo'), dialogo=document.querySelector('#guia'), modelos=document.querySelector('#model');
 const solo=document.querySelector('#diamante'), movimiento=document.querySelector('.motion');
 const ojos=[...document.querySelectorAll('canvas.oph')].map(el=>({el,c:el.getContext('2d'),x:.68,y:.5}));
 const activos=new Set(), tau=Math.PI*2, light=new URLSearchParams(location.search).get('modo')==='ligero'||matchMedia('(max-width:760px), (pointer:coarse)').matches;
 let t=0,last=0,gesto,turno=0,cambio=0,ultimoQuieto=0,raf=0;
 const chat=()=>document.body.classList.contains('oph-chat-open');
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pausa=()=>reduce()||(!chat()&&(window.ophanimLite?.motionPaused||movimiento?.getAttribute('aria-label')?.startsWith('Reanudar')));
 const centro=el=>{const b=el.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]};
 const obs=typeof IntersectionObserver==='function'?new IntersectionObserver(items=>{
  for(const a of items)a.isIntersecting?activos.add(a.target):activos.delete(a.target);
  pintar(true)
 }):null;
 ojos.forEach(o=>obs?obs.observe(o.el):activos.add(o.el));
 const nombre=document.querySelector('.figureName');
 if(nombre)new MutationObserver(()=>{turno++;cambio=t}).observe(nombre,{childList:true});
 document.addEventListener('pointermove',ev=>{if((ev.pointerType==='mouse'||ev.pointerType==='pen')&&activos.size&&!pausa())gesto=[ev.clientX,ev.clientY,t]},{passive:true});
 document.addEventListener('pointerleave',()=>gesto=null);
 function pintar(force){
  for(const o of ojos){
   const inChat=!!o.el.closest('#oph-panel');
   if(chat()&&!inChat)continue;
   if((!activos.has(o.el)&&!(chat()&&inChat))||o.el.closest('.oph-dormido,[hidden]')||!!dialogo?.open!==!!dialogo?.contains(o.el))continue;
   const [px,py]=centro(o.el);
   let dx=16*Math.sin(t*.94),dy=10+8*Math.cos(t*1.6);
   if(inChat&&chat()){const field=document.querySelector('#oph-question');if(field===document.activeElement){const [a,b]=centro(field);dx=(a-px)*.2;dy=(b-py)*.2}}
   if(ojo?.contains(o.el)||o.el.closest('#oph-flight,#oph-dock')){
    const fase=(t-cambio)%5;
    const target=fase>3&&fase<4.4?document.querySelector(['h1','.brand','#nav','.copy p'][(turno+Math.floor((t-cambio)/5))%4]):document.querySelector('.showcase')||solo;
    const [a,b]=centro(target?.getClientRects().length?target:document.querySelector('.brand'));
    dx=a-px;dy=b-py
   }
   if(gesto&&!pausa()&&t-gesto[2]<1){dx=gesto[0]-px;dy=gesto[1]-py}
   const d=Math.hypot(dx,dy,54),k=force?1:.24;
   o.x+=k*(dx/d-o.x);o.y+=k*(dy/d-o.y);
   dibujar(o,pausa()?0:t)
  }
 }
 function dibujar({el,c,x,y},s){
  const n=Math.ceil(el.clientWidth*Math.min(devicePixelRatio||1,chat()?1.5:light?1.25:2));
  if(!n||!c)return;
  if(el.width!==n||el.height!==n)el.width=el.height=n;
  c.setTransform(n/200,0,0,n/200,n/2,n/2);c.clearRect(-100,-100,200,200);c.translate(0,3*Math.sin(s*1.7));
  function bola(a,b,r,color){c.beginPath();c.arc(a,b,r,0,tau);c.fillStyle=color;c.fill()}
  function grad(a,b,r,stops){const g=c.createRadialGradient(a,b,0,0,0,r);for(const [p,col] of stops)g.addColorStop(p,col);return g}
  bola(0,0,89,grad(0,0,89,[[0,'#61a6ed4d'],[1,'#b1ceff00']]));
  function aros(frente){
   ['#6594c8','#cc9d56','#7c9fdd'].forEach((col,i)=>{
    c.save();c.rotate(i*1.045-.3+.28*Math.sin(.63*s+i)+.09*s);
    const a=85-i*4,b=34+10*Math.sin(s*.81+i*2);
    c.beginPath();c.ellipse(0,0,a,b,0,frente?0:Math.PI,frente?Math.PI:tau);
    c.strokeStyle=col+(frente?'d8':'95');c.lineWidth=el.clientWidth<120?1.95:1.04;c.stroke();
    for(let j=0;j<4;j++){
     const u=s*(.76+i*.24)+i+j*Math.PI/2;
     if((Math.sin(u)>=0)!==frente)continue;
     const vx=a*Math.cos(u),vy=b*Math.sin(u),r=j===0?5.7:3;
     bola(vx,vy,r+1.6,'#ffffffaa');bola(vx,vy,r,col);bola(vx-1,vy-1,r*.48,'#ffffffaa')
    }c.restore()
   })
  }
  aros(false);bola(0,0,48,'#a2b9ce');
  bola(0,0,47,grad(-15,-21,47,[[0,'white'],[.46,'#fcfdff'],[.79,'#e1eaf4'],[.92,'#afc3d9'],[1,'#e1edfc']]));
  const blink=Math.abs(s%6.4-4.09),opening=1-Math.max(0,1-blink/.15)**2;
  c.save();c.beginPath();c.ellipse(0,0,46,46*opening+.01,0,0,tau);c.clip();
  c.translate(x*19,y*19);const ang=Math.atan2(y,x);
  c.rotate(ang);c.scale(1-.13*Math.hypot(x,y),1);c.rotate(-ang);
  bola(0,0,26,grad(0,5,26,[[0,'#386bab'],[.54,'#94ddfa'],[.72,'#478ec7'],[.91,'#254872'],[1,'#172a47']]));
  for(let i=0,rays=chat()?56:light?48:105;i<rays;i++){
   c.rotate(tau/rays);c.strokeStyle=i%3?'#d9faff73':'#102f6c91';c.lineWidth=.85;
   c.beginPath();c.moveTo(12+4*Math.cos(8*i),0);c.lineTo(22+2*Math.sin(i*1.9),.48);c.stroke()
  }
  bola(0,0,13.7+Math.sin(s*2)*.7,'#06162e');
  bola(-7,-8,5.6,'#ffffffed');bola(3,-11,2,'white');bola(9,10,2.4,'#cff7ffb0');c.restore();aros(true)
 }
 // While the drawer is open only its one small canvas draws, capped at 12 FPS.
 // Use a timer, not a 60 FPS loop, and stop entirely when hidden or reduced motion is requested.
 function start(){if(!raf&&!document.hidden)raf=setTimeout(frame,chat()?84:light?110:52)}
 function halt(){clearTimeout(raf);raf=0}
 function frame(){
  raf=0;if(document.hidden)return;
  const now=performance.now();
  if(!modelos?.open&&!document.querySelector('#finder')?.open){
   if(!pausa()){t+=last?Math.min(.13,(now-last)/1000):.04;if(gesto&&t-gesto[2]>1.4)gesto=null;pintar(false);ultimoQuieto=0}
   else if(!ultimoQuieto){pintar(true);ultimoQuieto=now}
  }
  last=now;if(!reduce())start();
 }
 start();window.addEventListener('resize',()=>pintar(true));
 document.addEventListener('catedral:ophanim',()=>{halt();last=0;ultimoQuieto=0;pintar(true);start()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)halt();else{last=0;start()}});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',()=>{halt();ultimoQuieto=0;pintar(true);if(!reduce())start()});
 if(!ojo)return;
 const info=[document.querySelector('#actual').textContent,document.querySelector('#notaActual').textContent];
 ojo.addEventListener('oph:guide',()=>{
  if(modelos){
   const idx=[...document.querySelectorAll('.dot')].findIndex(el=>el.getAttribute('aria-pressed')==='true')-(solo?1:0);
   const f=galeria3D.figures[idx]||{name:info[0],note:info[1]};
   if(solo){document.querySelector('#abrirFigura').hidden=idx<0;document.querySelector('#ampliar').hidden=idx>=0}
   document.querySelector('#actual').textContent=f.name;document.querySelector('#notaActual').textContent=f.note
  }
  dialogo.showModal()
 });
 document.querySelector('#cerrarGuia').onclick=()=>dialogo.close();
 if(modelos)document.querySelector(solo?'#abrirFigura':'#ampliar').onclick=()=>{dialogo.close();document.querySelector('#openModel').click()};
 dialogo.addEventListener('click',e=>{if(e.target.closest('a'))dialogo.close()})
}
window.addEventListener('DOMContentLoaded',iniciarOjo);
