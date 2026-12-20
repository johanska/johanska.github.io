(()=>{'use strict';
const byId=id=>document.getElementById(id);
const slider=byId('ge-time'), one=byId('ge-one'), two=byId('ge-two');
if(!slider||!one||!two||typeof GE_CAMPO==='undefined')return;
const a=one.getContext('2d'), b=two.getContext('2d');
const num=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2});
function draw(){
 const i=+slider.value, f=GE_CAMPO[0].frames[i], g=GE_CAMPO[1].frames[i];if(!f||!g)return;
 byId('ge-time-label').textContent=num(f.t);
 const W=one.width,H=one.height,L=35,R=15,T=18,B=28;
 const px=k=>L+k*(W-L-R)/(f.slice.length-1), py=v=>T+(1-v)*(H-T-B)/2;
 a.clearRect(0,0,W,H);a.strokeStyle='#d5d9de';a.lineWidth=1;
 for(const v of [-1,0,1]){a.beginPath();a.moveTo(L,py(v));a.lineTo(W-R,py(v));a.stroke();a.fillStyle='#48484a';a.font='13px system-ui';a.fillText(String(v),5,py(v)+4)}
 a.fillStyle='#48484a';a.fillText('−20',L,H-4);a.fillText('20',W-R-18,H-4);
 a.strokeStyle='#0672d8';a.lineWidth=3;a.beginPath();
 f.slice.forEach((v,k)=>k?a.lineTo(px(k),py(v)):a.moveTo(px(k),py(v)));a.stroke();
 b.clearRect(0,0,two.width,two.height);
 const grid=g.field,M=grid.length, size=Math.min(two.height-12,two.width-12), sx=(two.width-size)/2,sy=(two.height-size)/2;
 for(let y=0;y<M;y++)for(let x=0;x<M;x++){const q=Math.min(1,Math.max(0,(grid[y][x]+1)/2));const rgb=[Math.round(231+(0-231)*q),Math.round(234+(105-234)*q),Math.round(238+(215-238)*q)];b.fillStyle='rgb('+rgb.join(',')+')';b.fillRect(sx+x*size/M,sy+y*size/M,size/M+0.5,size/M+0.5)}
 byId('ge-width').textContent='Anchura positiva: '+num(f.measure);
 byId('ge-area').textContent='Área positiva: '+num(g.measure);
}
slider.addEventListener('input',draw);draw();
})();
