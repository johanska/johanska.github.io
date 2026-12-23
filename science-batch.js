(()=>{
'use strict';
const $=id=>document.getElementById(id);
function drawText(ctx,t,x,y,size=17,color='#203347',align='center'){ctx.fillStyle=color;ctx.font='600 '+size+'px system-ui, sans-serif';ctx.textAlign=align;ctx.fillText(t,x,y)}
function arrow(ctx,x1,y1,x2,y2,color){const a=Math.atan2(y2-y1,x2-x1);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-12*Math.cos(a-.45),y2-12*Math.sin(a-.45));ctx.lineTo(x2-12*Math.cos(a+.45),y2-12*Math.sin(a+.45));ctx.closePath();ctx.fill()}
const thermal=$('thermal-plot');
if(thermal){
 const ctx=thermal.getContext('2d'),inputs=['a','b','c'].map(x=>$('temp-'+x)),contact=$('thermal-contact');
 const colors=['#2677c3','#9b6bd3','#168b80'],letters=['A','B','C'];
 function render(){
  const v=inputs.map(x=>Number(x.value)),classes=[...new Set(v)],groups=classes.map(t=>letters.filter((_,i)=>v[i]===t).join(', '));
  inputs.forEach((x,i)=>$('temp-'+letters[i].toLowerCase()+'-out').value=v[i]+' K');
  const same=[[0,1],[1,2],[0,2]].filter(([i,j])=>v[i]===v[j]).map(([i,j])=>letters[i]+' ∼ '+letters[j]);
  const flow=[[0,1],[1,2]].filter(([i,j])=>v[i]!==v[j]).map(([i,j])=>v[i]>v[j]?letters[i]+' → '+letters[j]:letters[j]+' → '+letters[i]);
  $('thermal-result').textContent='Clases térmicas: '+groups.map(g=>'{'+g+'}').join(' · ')+'. '+(same.length?'Equilibrios: '+same.join(', ')+'. ':'No hay pares a igual temperatura. ')+(contact.checked?(flow.length?'Flujo inicial entre vecinos: '+flow.join(', ')+'.':'No hay flujo neto inicial.'):'Contacto bloqueado: no hay intercambio entre vecinos, aunque difieran las temperaturas.');
  if(!ctx)return;
  ctx.clearRect(0,0,720,320);
  drawText(ctx,'Temperatura y clases de equivalencia',360,34,22);
  const x=[124,360,596],y=145;
  for(let i=0;i<2;i++){
   const a=x[i]+65,b=x[i+1]-65;
   if(!contact.checked){ctx.strokeStyle='#9daab8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a,y);ctx.lineTo(b,y);ctx.stroke();ctx.fillStyle='#8494a2';ctx.fillRect((a+b)/2-5,y-25,10,50)}
   else if(v[i]>v[i+1])arrow(ctx,a,y,b,y,'#b55d31');
   else if(v[i]<v[i+1])arrow(ctx,b,y,a,y,'#b55d31');
   else{ctx.strokeStyle='#167d70';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(a,y);ctx.lineTo(b,y);ctx.stroke();ctx.setLineDash([])}
  }
  x.forEach((px,i)=>{const c=colors[classes.indexOf(v[i])];ctx.fillStyle=c+'19';ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(px,y,58,0,2*Math.PI);ctx.fill();ctx.stroke();drawText(ctx,letters[i],px,y-7,25,c);drawText(ctx,v[i]+' K',px,y+23,20,c)});
  drawText(ctx,contact.checked?'Contacto térmico entre vecinos':'Paredes aislantes',360,254,17,'#526579');
  drawText(ctx,'El mismo color indica la misma temperatura',360,285,15,'#526579');
 }
 inputs.forEach(x=>x.addEventListener('input',render));contact.addEventListener('change',render);
 $('thermal-reset').addEventListener('click',()=>{inputs.forEach((x,i)=>x.value=[300,300,330][i]);contact.checked=true;render()});render();
}
const kk=$('kk-plot');
if(kk){
 const ctx=kk.getContext('2d'),radius=$('kk-radius'),mode=$('kk-mode');
 const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2});
 function render(){
  const R=Number(radius.value),n=Number(mode.value);$('kk-radius-out').value=fmt(R);$('kk-mode-out').value=n;
  $('kk-result').textContent='Separación entre niveles mL = '+fmt(1/R)+'; modo seleccionado |n| = '+n+', mₙL = '+fmt(n/R)+'. '+(n===0?'El modo cero es constante en la dirección compacta.':'Al reducir el radio aumenta la masa efectiva del mismo modo.');
  if(!ctx)return;
  ctx.clearRect(0,0,720,350);
  drawText(ctx,'Dirección compacta S¹',185,32,20); drawText(ctx,'Espectro mₙL',520,32,20);
  const cx=185,cy=165,r=45+R*25;
  ctx.lineWidth=3;ctx.strokeStyle='#bccddd';ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.stroke();
  for(let k=0;k<240;k++){
   const t=k*2*Math.PI/240,t2=(k+1)*2*Math.PI/240;
   const amp=15*Math.cos(n*t),amp2=15*Math.cos(n*t2);
   ctx.strokeStyle=Math.cos(n*t)>=0?'#1578c4':'#9572c8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+(r+amp)*Math.cos(t),cy+(r+amp)*Math.sin(t));ctx.lineTo(cx+(r+amp2)*Math.cos(t2),cy+(r+amp2)*Math.sin(t2));ctx.stroke();
  }
  drawText(ctx,'R/L = '+fmt(R),185,315,17,'#42627f');
  const bottom=290,scale=44*R;ctx.strokeStyle='#c2cdda';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(420,50);ctx.lineTo(420,bottom);ctx.lineTo(644,bottom);ctx.stroke();
  for(let k=0;k<=5;k++){const m=k/R,y=bottom-m*scale;ctx.strokeStyle=k===n?'#106dc1':'#a8b8c8';ctx.lineWidth=k===n?4:2;ctx.beginPath();ctx.moveTo(445,y);ctx.lineTo(590,y);ctx.stroke();drawText(ctx,'n='+k+'  ·  '+fmt(m),600,y+4,12,k===n?'#106dc1':'#506a80','left')}
  drawText(ctx,'Escala adaptada · m₀ = 0',520,320,15,'#526579');
 }
 radius.addEventListener('input',render);mode.addEventListener('input',render);
 $('kk-reset').addEventListener('click',()=>{radius.value=1;mode.value=2;render()});render();
}
})();
