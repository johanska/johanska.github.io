(()=>{
 const $=id=>document.getElementById(id),fmt=x=>Math.abs(x)<0.00005?'0.00':x.toFixed(2);
 const cm=(r,i)=>fmt(r)+(i<0?' − ':' + ')+fmt(Math.abs(i))+'i';
 function lab(id,inputs,reset,draw,select){
  const c=$(id);if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  const els=inputs.map(i=>$(i.id)),sel=select?$(select.id):null;
  const run=()=>{const v=els.map((el,i)=>{const n=Number(el.value);$(inputs[i].id+'-out').textContent=fmt(n);return n});draw(ctx,c.width,c.height,v,sel?.value)};
  els.forEach(el=>el.addEventListener('input',run));if(sel)sel.addEventListener('change',run);
  $(reset).addEventListener('click',()=>{els.forEach((el,i)=>el.value=inputs[i].value);if(sel)sel.value=select.value;run()});run();
 }
 function setup(ctx,w,h){ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.font='14px system-ui';ctx.lineWidth=1}
 function stroke(ctx,x,y,x2,y2,c,wide=1,dash=[]){ctx.save();ctx.strokeStyle=c;ctx.lineWidth=wide;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()}
 function dot(ctx,x,y,c,r=5){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 function label(ctx,s,x,y,c='#34485d'){ctx.fillStyle=c;ctx.fillText(s,x,y)}
 function arrow(ctx,x,y,endX,endY,c,dash=[]){const a=Math.atan2(endY-y,endX-x);stroke(ctx,x,y,endX,endY,c,3,dash);stroke(ctx,endX,endY,endX-11*Math.cos(a-.5),endY-11*Math.sin(a-.5),c,3);stroke(ctx,endX,endY,endX-11*Math.cos(a+.5),endY-11*Math.sin(a+.5),c,3)}
 lab('corr-plot',[{id:'corr-a',value:1},{id:'corr-b',value:-1},{id:'corr-w',value:1}],'corr-reset',(ctx,w,h,[a,b,omega])=>{
  setup(ctx,w,h);const d=a-b,r=1/(2*omega),re=r*Math.cos(omega*d),im=-r*Math.sin(omega*d),it=-r*Math.sin(omega*Math.abs(d)),cy=165,cx=w/2,k=105;
  stroke(ctx,70,cy,w-60,cy,'#9babb9');stroke(ctx,cx,38,cx,h-73,'#9babb9');
  label(ctx,'Re',w-57,cy-7);label(ctx,'Im',cx+8,45);
  ctx.strokeStyle='#e2e8ee';ctx.beginPath();ctx.arc(cx,cy,k*r,0,2*Math.PI);ctx.stroke();
  arrow(ctx,cx,cy,cx+k*re,cy-k*im,'#1479d3');arrow(ctx,cx,cy,cx+k*re,cy+k*im,'#9a68c9');arrow(ctx,cx,cy,cx+k*re,cy-k*it,'#188e83',[5,4]);
  label(ctx,'C_AB',28,25,'#1479d3');label(ctx,'C_BA',120,25,'#9a68c9');label(ctx,'T{AB}',213,25,'#188e83');
  const yy=h-34,X=t=>100+(t+3)/6*(w-200);
  stroke(ctx,100,yy,w-100,yy,'#9babb9',2);
  dot(ctx,X(a),yy,'#1479d3',6);dot(ctx,X(b),yy,'#9a68c9',5);
  label(ctx,'A',X(a)-4,yy-12,'#1479d3');label(ctx,'B',X(b)-4,yy+19,'#9a68c9');
  $('corr-result').textContent='C_AB = '+cm(re,im)+' · C_BA = '+cm(re,-im)+' · T{AB} = '+cm(re,it)+' · partícula libre: [X(tA), X(tB)] = '+fmt(b-a)+'i I. '+(a>b?'A queda a la izquierda.':b>a?'B queda a la izquierda.':'Instantes coincidentes.');
 });
 lab('green-plot',[{id:'green-w',value:1},{id:'green-t',value:2},{id:'green-e',value:.15}],'green-reset',(ctx,w,h,[omega,t,eps],type)=>{
  setup(ctx,w,h);const x0=50,x1=w-25,y0=37,y1=265,ym=(y0+y1)/2,Y=v=>ym-v*52,X=s=>x0+(s+5)/10*(x1-x0);
  for(let i=-5;i<=5;i++){stroke(ctx,X(i),y0,X(i),y1,'#e4e9ef');label(ctx,String(i),X(i)-5,y1+17)}
  stroke(ctx,x0,ym,x1,ym,'#8e9ba8');stroke(ctx,X(0),y0,X(0),y1,'#9babb9');
  const re=s=>type==='ret'?(s>=0?Math.sin(omega*s)/omega:0):type==='adv'?(s<=0?-Math.sin(omega*s)/omega:0):Math.cos(omega*Math.abs(s))/(2*omega);
  const im=s=>-Math.sin(omega*Math.abs(s))/(2*omega);
  function curve(fn,color){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=2.7;ctx.beginPath();for(let i=0;i<=400;i++){const s=-5+i/40;const x=X(s),y=Y(fn(s));if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke();ctx.restore()}
  curve(re,'#1479d3');if(type==='fey')curve(im,'#9968c6');
  stroke(ctx,X(t),y0,X(t),y1,'#94a3b8',1,[4,4]);dot(ctx,X(t),Y(re(t)),'#1479d3');if(type==='fey')dot(ctx,X(t),Y(im(t)),'#9968c6');
  label(ctx,type==='fey'?'Re D_F':'G(τ)',52,22,'#1479d3');if(type==='fey')label(ctx,'Im D_F',160,22,'#9968c6');
  const cx=w/2,cy=373,sc=78;
  stroke(ctx,cx-280,cy,cx+280,cy,'#9babb9');stroke(ctx,cx,cy-64,cx,cy+67,'#9babb9');label(ctx,'Re ν',cx+248,cy-8);label(ctx,'Im ν',cx+8,cy-50);
  // Pole locations plotted using first-order epsilon expansion; the imaginary offset is magnified.
  dot(ctx,cx+sc*omega,cy+90*eps/(2*omega),'#1479d3',6);dot(ctx,cx-sc*omega,cy-90*eps/(2*omega),'#9968c6',6);
  label(ctx,'Polos Feynman (desplazamiento ampliado)',50,306);
  label(ctx,'+ω − iε/(2ω)',cx+sc*omega-50,cy+43,'#1479d3');label(ctx,'−ω + iε/(2ω)',cx-sc*omega-40,cy-30,'#9968c6');
  $('green-result').textContent=(type==='fey'?'D_F(τ) = '+cm(re(t),im(t))+' · ':type==='ret'?'G_R(τ) = '+fmt(re(t))+' · ':'G_A(τ) = '+fmt(re(t))+' · ')+(t>0?'Feynman: cerrar el contorno inferior.':t<0?'Feynman: cerrar el contorno superior.':'τ=0: consultar el límite y la distribución.')+' El control ε solo ilustra los polos.';
 },{id:'green-type',value:'fey'});
})();
