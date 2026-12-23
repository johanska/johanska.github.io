(()=>{
'use strict';
const $=id=>document.getElementById(id);
function graph(canvas,xmax,ymax,xlabel,ylabel,curves,marker,xticks=5,formatX=x=>x.toFixed(1)){
 const c=canvas.getContext('2d');if(!c)return;
 const W=canvas.width,H=canvas.height,L=66,R=W-20,T=24,B=H-62;
 const x=v=>L+v/xmax*(R-L),y=v=>B-v/ymax*(B-T);
 c.clearRect(0,0,W,H);c.font='15px system-ui';c.fillStyle='#49617b';c.strokeStyle='#dce5ef';c.lineWidth=1;
 for(let i=0;i<=5;i++){const v=ymax*i/5,yy=y(v);c.beginPath();c.moveTo(L,yy);c.lineTo(R,yy);c.stroke();c.textAlign='right';c.fillText(v>=100?v.toFixed(0):v.toFixed(2),L-9,yy+5)}
 for(let i=0;i<=xticks;i++){const v=xmax*i/xticks,xx=x(v);c.beginPath();c.moveTo(xx,T);c.lineTo(xx,B);c.stroke();c.textAlign='center';c.fillText(formatX(v),xx,B+23)}
 c.textAlign='left';c.fillText(ylabel,L,T-8);c.textAlign='center';c.fillText(xlabel,(L+R)/2,H-12);
 for(const curve of curves){c.strokeStyle=curve.color;c.lineWidth=2.7;c.setLineDash(curve.dash||[]);c.beginPath();curve.data.forEach(([xx,yy],i)=>{if(i)c.lineTo(x(xx),y(yy));else c.moveTo(x(xx),y(yy))});c.stroke()}
 c.setLineDash([]);
 if(marker){c.strokeStyle='#9aa9bd';c.lineWidth=1.2;c.beginPath();c.moveTo(x(marker.x),T);c.lineTo(x(marker.x),B);c.stroke();for(const m of marker.ys){c.fillStyle=m.color;c.beginPath();c.arc(x(marker.x),y(m.y),5,0,Math.PI*2);c.fill()}}
}
function sinc(x){return Math.abs(x)<1e-10?1:Math.sin(x)/x}
function ratio(N,u){if(Math.abs(u)<1e-10)return 1;const a=2*Math.asin(u/(2*N));return Math.sin(N*a)/(N*Math.sin(a))}
function determinant(){
 const canvas=$('det-plot');if(!canvas)return;
 const n=$('det-n'),u=$('det-u'),result=$('det-result');
 const refresh=()=>{
  const N=+n.value,U=+u.value,d=ratio(N,U),exact=sinc(U);
  $('det-n-out').textContent=N;$('det-u-out').textContent=U.toFixed(2);
  const c1='#0871ce',c2='#865cce',points=Array.from({length:151},(_,i)=>2.9*i/150);
  graph(canvas,2.9,1.05,'u = ωT','Determinante relativo',[{color:c1,data:points.map(v=>[v,ratio(N,v)])},{color:c2,dash:[7,5],data:points.map(v=>[v,sinc(v)])}],{x:U,ys:[{y:d,color:c1},{y:exact,color:c2}]});
  result.textContent='Azul · discreto: '+d.toFixed(6)+' | Violeta discontinuo · continuo: '+exact.toFixed(6)+' | Diferencia absoluta: '+Math.abs(d-exact).toExponential(3)+'.';
 };
 [n,u].forEach(e=>e.addEventListener('input',refresh));$('det-reset').addEventListener('click',()=>{n.value=8;u.value=2;refresh()});refresh()
}
function zeta(){
 const canvas=$('zeta-plot');if(!canvas)return;
 const l=$('zeta-l'),s=$('zeta-s'),n=$('zeta-n'),result=$('zeta-result');
 const refresh=()=>{
  const L=+l.value,S=+s.value,N=+n.value;let sum=0;const data=[];
  for(let k=1;k<=N;k++){sum+=Math.pow(L/(Math.PI*k),2*S);data.push([Math.log(k),sum])}
  $('zeta-l-out').textContent=L.toFixed(1);$('zeta-s-out').textContent=S.toFixed(2);$('zeta-n-out').textContent=N;
  graph(canvas,Math.log(N),Math.max(sum*1.07,0.01),'Número de modos (escala logarítmica)','Suma parcial',[{color:'#0871ce',data}],{x:Math.log(N),ys:[{y:sum,color:'#0871ce'}]},4,v=>Math.round(Math.exp(v)).toString());
  result.textContent='Suma hasta '+N+' modos: '+sum.toPrecision(6)+'. '+(S>.5?'La serie infinita converge para este s.':'La serie infinita diverge para este s.')+' Determinante zeta (por continuación, no por truncar la serie): 2ℓ = '+(2*L).toFixed(2)+'.';
 };
 [l,s,n].forEach(e=>e.addEventListener('input',refresh));$('zeta-reset').addEventListener('click',()=>{l.value=1;s.value=.4;n.value=200;refresh()});refresh()
}
determinant();zeta();
})();
