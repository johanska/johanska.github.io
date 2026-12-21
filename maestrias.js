/* Original Catedral insignias — vector-like, layered enamel and metal. */
(()=>{
'use strict';
const designs=[
 ['Umbral','I','#b96a37','#fbd5a0','#3d241d','gate'],
 ['Cartógrafo','II','#8296ad','#eaf7ff','#203b58','compass'],
 ['Órbita','III','#1b79e0','#a4e0ff','#112d60','orbit'],
 ['Raíz','IV','#169a73','#d0fdeb','#123f36','leaf'],
 ['Equilibrio','V','#9163c6','#eedbff','#352051','scales'],
 ['Estrella','VI','#b22f49','#ffcfc0','#591720','star'],
 ['Nexo','VII','#c48b22','#fff0ad','#583a15','knot'],
 ['Aurora','VIII','#138b9f','#99ffe8','#173b59','aurora'],
 ['Ophanim','IX','#6357d2','#e1e8ff','#242047','eye'],
 ['Catedral','X','#b58b35','#fff5c3','#182b4f','catedral']
];
function draw(canvas,rank){
 const ctx=canvas.getContext('2d');if(!ctx)return;
 canvas.width=256;canvas.height=256;
 const [name,roman,metal,light,dark,motif]=designs[rank-1];const c=ctx;
 c.translate(128,128);
 const grad=(a,b,d)=>{const g=c.createLinearGradient(-96,-105,85,110);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.52,a);g.addColorStop(1,d);return g};
 const path=(pts)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()};
 const paint=(pts,fill,stroke,width=1)=>{path(pts);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}};
 const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
 const ring=(r,col,w)=>{c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const line=(pts,col,w)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke()};
 const jewel=(x,y,r)=>{paint([[x,y-r],[x+r*.7,y],[x,y+r],[x-r*.7,y]],grad(light,metal,dark),light,1.3);line([[x,y-r],[x,y+r]],light,.9)};
 // Progressive architectural silhouette and symmetrical metal fins.
 c.save();c.shadowColor='#17202f45';c.shadowBlur=13;c.shadowOffsetY=6;
 const n=rank<4?6:rank<7?8:12;
 const pts=Array.from({length:n*2},(_,i)=>polar(i%2?78:99,-Math.PI/2+i*Math.PI/n));
 paint(pts,grad(light,metal,dark),dark,2);c.restore();
 for(const sign of [-1,1]){
  const levels=rank>=7?4:rank>=4?3:2;
  for(let i=0;i<levels;i++){
   const y=-48+i*25,x=68+i*4;
   paint([[sign*58,y-12],[sign*(x+35),y-23],[sign*(x+25),y+5],[sign*72,y+24]],grad(light,metal,dark),dark,1.2);
   line([[sign*70,y+8],[sign*(x+27),y-15]],light,1.5);
  }
 }
 const shield=[[-66,-59],[0,-94],[66,-59],[73,20],[49,67],[0,96],[-49,67],[-73,20]];
 paint(shield,grad(light,metal,dark),dark,2);
 paint(shield.map(([x,y])=>[x*.89,y*.89]),dark,light,1.8);
 const g=c.createRadialGradient(-23,-35,7,0,6,77);g.addColorStop(0,metal);g.addColorStop(.72,dark);g.addColorStop(1,'#111c32');
 c.beginPath();c.ellipse(0,-5,57,65,0,0,Math.PI*2);c.fillStyle=g;c.fill();c.strokeStyle=light;c.lineWidth=2;c.stroke();
 c.save();c.translate(0,-5);ring(47,metal,1.2);ring(42,light,.7);
 for(let i=0;i<24;i++){let a=i*Math.PI/12;line([polar(43,a),polar(i%3===0?48:46,a)],light,1)}
 const bright=grad('#fff',light,metal);c.shadowColor=light+'80';c.shadowBlur=5;
 function arch(x,y,w,h){c.beginPath();c.moveTo(x-w,y+h);c.lineTo(x-w,y);c.quadraticCurveTo(x-w,y-h*.45,x,y-h);c.quadraticCurveTo(x+w,y-h*.45,x+w,y);c.lineTo(x+w,y+h);c.lineWidth=4;c.strokeStyle=bright;c.stroke()}
 function ellipse(rx,ry,angle){c.beginPath();c.ellipse(0,0,rx,ry,angle,0,Math.PI*2);c.strokeStyle=bright;c.lineWidth=3.4;c.stroke()}
 if(motif==='gate'||motif==='catedral'){for(let i=0;i<(motif==='gate'?3:4);i++)arch(0,0,32-i*7,35-i*6);if(motif==='catedral'){jewel(-37,-28,8);jewel(37,-28,8)}}
 if(motif==='compass'){paint([[0,-40],[9,-10],[34,0],[9,9],[0,40],[-9,9],[-34,0],[-9,-10]],bright,light,1.2);paint([[0,-33],[0,0],[-9,-9]],dark);ring(26,light,1.3)}
 if(motif==='orbit'){for(let i=0;i<3;i++)ellipse(39,12,i*Math.PI/3);jewel(0,0,11);jewel(31,-19,5)}
 if(motif==='leaf'){line([[0,37],[0,-32]],light,3);for(let i=0;i<3;i++)for(const s of [-1,1]){const y=20-i*18;paint([[0,y],[s*28,y-20],[s*31,y-32],[s*9,y-25]],bright,light,1)}jewel(0,-38,7)}
 if(motif==='scales'){line([[0,-32],[0,28],[-22,28],[22,28]],light,4);line([[-32,-17],[32,-17]],light,3);for(const x of [-25,25]){line([[x,-17],[x-11,7],[x+11,7],[x,-17]],light,2);c.beginPath();c.arc(x,7,11,0,Math.PI);c.strokeStyle=light;c.lineWidth=3;c.stroke()}jewel(0,-30,6)}
 if(motif==='star'){paint(Array.from({length:16},(_,i)=>polar(i%2?13:39,i*Math.PI/8-Math.PI/2)),bright,light,1);ring(22,light,1)}
 if(motif==='knot'){for(let i=0;i<3;i++){c.save();c.rotate(i*2*Math.PI/3);c.translate(0,-12);ellipse(15,27,0);c.restore()}jewel(0,0,8)}
 if(motif==='aurora'){for(let j=0;j<3;j++){c.beginPath();c.moveTo(-35,20-j*12);c.bezierCurveTo(-15,-35-j*3,15,37-j*15,35,-22-j*4);c.strokeStyle=bright;c.lineWidth=4;c.stroke()}jewel(0,-32,7)}
 if(motif==='eye'){for(let i=0;i<3;i++)ellipse(43,15,i*Math.PI/3);c.beginPath();c.moveTo(-33,0);c.quadraticCurveTo(0,-34,33,0);c.quadraticCurveTo(0,34,-33,0);c.fillStyle=dark;c.fill();c.strokeStyle=light;c.lineWidth=3;c.stroke();c.beginPath();c.arc(0,0,12,0,Math.PI*2);c.fillStyle=bright;c.fill();jewel(0,0,8)}
 c.restore();jewel(0,-88,10);if(rank>=5){jewel(-64,47,10);jewel(64,47,10)}
 paint([[-40,51],[-30,45],[30,45],[40,51],[34,76],[-34,76]],grad(light,metal,dark),dark,1.5);
 c.fillStyle=dark;c.font='bold 22px Georgia, serif';c.textAlign='center';c.textBaseline='middle';c.fillText(roman,0,62);
 if(rank===10){for(let i=0;i<5;i++)jewel((i-2)*16,-104-Math.abs(i-2)*-4,6);}
}
function render(container,rank){
 if(!container)return;
 if(!container.children.length){designs.forEach((d,i)=>{const item=document.createElement('div');item.className='mastery-card';const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');draw(cv,i+1);const title=document.createElement('strong');title.textContent=d[1]+' · '+d[0];const status=document.createElement('small');item.append(cv,title,status);container.append(item)})}
 [...container.children].forEach((item,i)=>{let earned=i<rank;item.classList.toggle('earned',earned);item.classList.toggle('next',i===rank);item.lastElementChild.textContent=earned?'Obtenida':i===rank?'Próxima maestría':'Por desbloquear'});
}
window.CatedralMastery={draw,render,designs};
})();
