(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('noether-wave'),c=cv.getContext('2d');
const controls=['amp','k','r','t'].map(s=>$('n-'+s)),fmt=n=>Number(n.toFixed(3)).toLocaleString('es-ES');
function draw(){
 const [A,k,r,t]=controls.map(x=>+x.value),w=k*r,R=A*(k*k-w*w),max=Math.abs(R),ok=max<1e-10;
 controls.forEach(x=>$ (x.id+'-out').textContent=fmt(+x.value));
 $('n-omega').textContent=fmt(w);$('n-max').textContent=fmt(max);$('n-rms').textContent=fmt(max/Math.sqrt(2));
 $('n-status').textContent=ok?(A===0?'Campo nulo: solución trivial.':'On-shell: la divergencia de la corriente es cero en todos los puntos.'):'Off-shell: este perfil no satisface la ecuación de ondas. La identidad variacional sigue siendo válida.';
 $('n-status').dataset.state=ok?'regular':'singular';
 const W=cv.width,H=cv.height;
 c.clearRect(0,0,W,H);c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const left=65,right=W-24,center1=89,center2=247,scale=54;
 function grid(y,caption,maxValue,color){c.font='15px system-ui';c.fillStyle=color;c.fillText(caption,left,y-64);c.strokeStyle='#e3e8ef';c.lineWidth=1;for(let i=0;i<5;i++){const x=left+(right-left)*i/4;c.beginPath();c.moveTo(x,y-50);c.lineTo(x,y+50);c.stroke()}c.strokeStyle='#b8c5d3';c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();c.fillStyle='#516070';c.font='12px system-ui';c.fillText(fmt(maxValue),8,y-44);c.fillText('0',38,y+4);c.fillText('−'+fmt(maxValue),8,y+50)}
 grid(center1,'Campo φ(t,x)',Math.max(A,1),'#0071e3');grid(center2,'Divergencia de la corriente',Math.max(max,.000001),'#c4751c');
 function wave(y,value,div,col){c.beginPath();for(let i=0;i<=500;i++){let x=i/500*Math.PI*2,X=left+(right-left)*i/500,Y=y-scale*value*Math.sin(k*x-w*t)/div;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.strokeStyle=col;c.lineWidth=3;c.stroke()}
 wave(center1,A,Math.max(A,1),'#0071e3');wave(center2,R,Math.max(max,.000001),'#c4751c');
 c.fillStyle='#526173';c.font='14px system-ui';['0','π/2','π','3π/2','2π'].forEach((s,i)=>c.fillText(s,left+(right-left)*i/4-8,H-9));
}
controls.forEach(x=>x.addEventListener('input',draw));
$('n-solution').addEventListener('click',()=>{$('n-r').value=1;draw()});
$('n-reset').addEventListener('click',()=>{[1,2,.75,0].forEach((v,i)=>controls[i].value=v);draw()});
draw();
})();
