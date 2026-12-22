/* Original geometry and electromagnetic illustrations. No libraries or network. */
(()=>{
'use strict';
const $=s=>document.getElementById(s),fmt=n=>{const r=Math.round((Math.abs(n)+1e-12)*1000)/1000;return (n<0&&r?'−':'')+r.toFixed(3).replace('.',',')};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sq=x=>dot(x,x),gain=b=>1/Math.sqrt(1-b*b);
function boost(b,v){const g=gain(b);return [g*(v[0]-b*v[1]),g*(v[1]-b*v[0]),v[2],v[3]]}
const norm=v=>v[0]**2-v[1]**2-v[2]**2-v[3]**2;
function fields(b,E,B){const g=gain(b);return [[E[0],g*(E[1]-b*B[2]),g*(E[2]+b*B[1])],[B[0],g*(B[1]+b*E[2]),g*(B[2]-b*E[1])]]}
function transformSpinor(b,p){const a=Math.atanh(b)/2,c=Math.cosh(a),s=Math.sinh(a);return p.map((v,i)=>c*v-s*p[3-i])}
function current(p){return [sq(p),2*(p[0]*p[3]+p[1]*p[2]),0,2*(p[0]*p[2]-p[1]*p[3])]}
const mass=p=>p[0]**2+p[1]**2-p[2]**2-p[3]**2;
const geom=$('lorentz-cone'),f1=$('field-original'),f2=$('field-boosted');
const colors={cone:'#8bacc9',shell:'#00a6b0',orbit:'#814bd3',initial:'#d17f20',point:'#006ed7',el:'#0074e8',mag:'#e18b2d',axis:'#8997a9'};
let angle=-.68,tilt=.48,spin=false,sweep=false,fieldAngle=-.62,visible=false,raf=0,previous=0;
const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function canvasSize(cv){
 const r=cv.getBoundingClientRect(),width=Math.max(200,r.width),height=Math.max(130,r.height),dpr=Math.min(2,window.devicePixelRatio||1);
 if(cv.width!==Math.round(width*dpr)||cv.height!==Math.round(height*dpr)){cv.width=Math.round(width*dpr);cv.height=Math.round(height*dpr)}
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,width,height);return {c,width,height};
}
function scene(cv,az,el,span,settings={}){
 const {c,width,height}=canvasSize(cv),scale=Math.min(width,height)/span,cx=width*.5,cy=height*(settings.cy||.53);
 const project=([x,y,z])=>{let a=x*Math.cos(az)-y*Math.sin(az),d=x*Math.sin(az)+y*Math.cos(az);return [cx+scale*a,cy-scale*(z*Math.cos(el)-d*Math.sin(el)),d*Math.cos(el)+z*Math.sin(el)]};
 function curve(points,color,w=1,dash=[]){c.beginPath();points.forEach((v,i)=>{let p=project(v);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([])}
 function point(v,color,size=5,label='',dx=8,dy=-9){let [x,y]=project(v);c.beginPath();c.arc(x,y,size,0,2*Math.PI);c.fillStyle=color;c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();if(label){c.font='600 12px system-ui';c.fillStyle=color;c.fillText(label,x+dx,y+dy)}}
 function arrow(a,v,col,w=2,label=''){let p=project(a),q=project(v),th=Math.atan2(q[1]-p[1],q[0]-p[0]);curve([a,v],col,w);c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]-9*Math.cos(th-.42),q[1]-9*Math.sin(th-.42));c.lineTo(q[0]-9*Math.cos(th+.42),q[1]-9*Math.sin(th+.42));c.closePath();c.fillStyle=col;c.fill();if(label){c.font='600 12px system-ui';c.fillText(label,q[0]+5,q[1]-6)}}
 function axes(r,labels=['x','y','ct']){for(let i=0;i<3;i++){let p=[0,0,0],q=[0,0,0];p[i]=-r;q[i]=r;curve([p,[0,0,0]],'#c5d0dc',.75,[3,4]);arrow([0,0,0],q,colors.axis,1,labels[i])}}
 return {c,width,height,project,curve,point,arrow,axes};
}
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const event=[1.7,.55,.45,0],tau=Math.sqrt(norm(event)),rad=3.0;
function drawCone(){
 if(!geom)return;const beta=+$('l-beta').value,g=gain(beta),p=boost(beta,event),s=scene(geom,angle,tilt,11,{cy:.55}),{curve,point,arrow,axes}=s;
 // t=0 plane reference grid, then the light cone and one invariant future sheet.
 for(let k=-3;k<=3;k++){curve([[k,-3.15,0],[k,3.15,0]],'#dce5ef',.7);curve([[-3.15,k,0],[3.15,k,0]],'#dce5ef',.7)}
 for(let sign of [-1,1]){
  for(let r=.5;r<=3.01;r+=.5)curve(range(64,t=>[r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),sign*r]),'#6594b9b8',1.0);
  for(let j=0;j<20;j++){let t=j*2*Math.PI/20;curve([[0,0,0],[rad*Math.cos(t),rad*Math.sin(t),sign*rad]],'#6594b9b8',1.0)}
 }
 for(let r=.25;r<=3.76;r+=.5)curve(range(72,t=>[r*Math.cos(t*2*Math.PI),r*Math.sin(t*2*Math.PI),Math.sqrt(tau*tau+r*r)]),'#028e9dcb',1.2);
 for(let j=0;j<22;j++){let a=j*2*Math.PI/22;curve(range(40,t=>{let r=3.77*t;return [r*Math.cos(a),r*Math.sin(a),Math.sqrt(tau*tau+r*r)]}),'#02929bb5',1.05)}
 axes(3.2);
 // A 1-parameter trajectory of the same coordinate tuple under boosts.
 curve(range(80,s=>{const b=-.81+1.62*s,w=boost(b,event);return [w[1],w[2],w[0]]}),colors.orbit,2.4);
 const orig=[event[1],event[2],event[0]],v=[p[1],p[2],p[0]];
 curve([[0,0,0],orig],colors.initial,1.4,[4,4]);curve([[0,0,0],v],colors.point,1.8,[4,4]);
 point(orig,colors.initial,5,'P');point(v,colors.point,6,'P′',8,14);
 // Primed time direction and one primed spatial direction in unprimed chart.
 arrow([0,0,0],[1.3*beta,0,1.3],colors.point,1.5,'ct′');
 arrow([0,0,0],[1.3,0,1.3*beta],colors.orbit,1.5,'x′');
 $('l-beta-out').textContent=fmt(beta);$('l-gamma').textContent=fmt(g);
 $('l-point').textContent='('+p.slice(0,3).map(fmt).join('; ')+')';
 $('l-norm').textContent=fmt(norm(p));$('l-initial-norm').textContent=fmt(norm(event));
 $('l-delta').textContent=fmt(Math.abs(norm(p)-norm(event)));
}
function drawField(cv,E,B,scale){
 const s=scene(cv,fieldAngle,.36,scale,{cy:.52});
 for(let k=-2;k<=2;k++){const a=k*scale/8,r=scale*.36;s.curve([[a,-r,0],[a,r,0]],'#dce5ef',.75);s.curve([[-r,a,0],[r,a,0]],'#dce5ef',.75)}
 s.axes(scale*.35,['x','y','z']);s.arrow([0,0,0],E,colors.el,3,'E');s.arrow([0,0,0],B,colors.mag,3,'B');s.point([0,0,0],'#8997a9',3);
}
function drawElectromagnetic(){
 if(!f1||!f2)return;const beta=+$('f-beta').value,a=+$('f-e').value,b=+$('f-b').value,E=[.45,a,.35],B=[.30,.25,b],out=fields(beta,E,B),scale=Math.max(3,3.1*Math.sqrt(Math.max(sq(E),sq(B),sq(out[0]),sq(out[1]))));
 drawField(f1,E,B,scale);drawField(f2,...out,scale);
 $('f-beta-out').textContent=fmt(beta);$('f-e-out').textContent=fmt(a);$('f-b-out').textContent=fmt(b);
 $('f-scalar0').textContent=fmt(sq(B)-sq(E));$('f-scalar1').textContent=fmt(sq(out[1])-sq(out[0]));$('f-dot0').textContent=fmt(dot(E,B));$('f-dot1').textContent=fmt(dot(...out));
 $('f-evec').textContent='('+out[0].map(fmt).join('; ')+')';$('f-bvec').textContent='('+out[1].map(fmt).join('; ')+')';
}
function drawSpinor(){if(!$('s-beta'))return;const b=+$('s-beta').value,p=[1,.2,.4,-.1],q=transformSpinor(b,p),j=current(p),k=current(q),pred=boost(b,j);
 $('s-beta-out').textContent=fmt(b);$('s-mass0').textContent=fmt(mass(p));$('s-mass1').textContent=fmt(mass(q));$('s-error').textContent=fmt(Math.max(...k.map((n,i)=>Math.abs(n-pred[i]))));for(let i=0;i<4;i++){ $('s-orig-'+i).textContent=fmt(j[i]);$('s-new-'+i).textContent=fmt(k[i]);$('s-pred-'+i).textContent=fmt(pred[i]);$('s-psi-'+i).textContent=fmt(q[i])}}
function bindDrag(cv,fn){let last=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;last=[e.clientX,e.clientY];cv.setPointerCapture?.(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!last)return;fn(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY]});for(const ev of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(ev,()=>last=null)}
function animate(t){raf=0;if(document.body.classList.contains('oph-chat-open')||document.hidden||!visible||(!spin&&!sweep))return;let dt=previous?Math.min(40,t-previous):16;previous=t;if(spin)angle+=dt*.00027;if(sweep){$('l-beta').value=(.78*Math.sin(t/2400)).toFixed(2)}drawCone();raf=requestAnimationFrame(animate)}
function start(){if(!document.body.classList.contains('oph-chat-open')&&!document.hidden&&!raf&&visible&&(spin||sweep)){previous=0;raf=requestAnimationFrame(animate)}}
document.addEventListener('catedral:ophanim',e=>{if(e.detail.open){cancelAnimationFrame(raf);raf=0}else start()});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else start()});
function button(id,state){$(id).setAttribute('aria-pressed',String(state))}
if(geom){$('l-beta').addEventListener('input',()=>{sweep=false;button('l-auto',false);drawCone()});$('l-auto').addEventListener('click',()=>{sweep=!sweep;button('l-auto',sweep);start()});$('l-rotate').addEventListener('click',()=>{spin=!spin;button('l-rotate',spin);start()});$('l-view').addEventListener('click',()=>{angle+=Math.PI/4;drawCone()});$('l-reset').addEventListener('click',()=>{angle=-.68;tilt=.48;spin=false;sweep=false;$('l-beta').value=.35;button('l-auto',false);button('l-rotate',false);drawCone()});bindDrag(geom,(dx,dy)=>{spin=false;button('l-rotate',false);angle+=dx*.009;tilt=Math.max(.08,Math.min(1.15,tilt+dy*.005));drawCone()});if(typeof IntersectionObserver==='function'){const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;start()},{threshold:.08});io.observe(geom)}else visible=true;spin=!reduce;button('l-rotate',spin);start()}
if(f1&&f2){for(const id of ['f-beta','f-e','f-b'])$(id).addEventListener('input',drawElectromagnetic);$('f-view').addEventListener('click',()=>{fieldAngle+=Math.PI/4;drawElectromagnetic()});$('f-reset').addEventListener('click',()=>{$('f-beta').value=.60;$('f-e').value=1;$('f-b').value=.8;fieldAngle=-.62;drawElectromagnetic()});for(const c of [f1,f2])bindDrag(c,(dx)=>{fieldAngle+=dx*.01;drawElectromagnetic()})}
if($('s-beta'))$('s-beta').addEventListener('input',drawSpinor);
function render(){drawCone();drawElectromagnetic();drawSpinor()}
if(typeof ResizeObserver==='function'){new ResizeObserver(render).observe(geom);new ResizeObserver(drawElectromagnetic).observe(f1)}else window.addEventListener('resize',render);
render();
})();
