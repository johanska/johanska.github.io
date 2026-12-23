(()=>{
 const $=id=>document.getElementById(id);
 const fixed=x=>Number(x).toFixed(2);
 function lab(id,inputs,reset,draw){
  const c=$(id);if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  const els=inputs.map(i=>$(i.id));
  const run=()=>{const v=els.map((el,i)=>{const n=Number(el.value);$(inputs[i].id+'-out').textContent=fixed(n);return n});draw(ctx,c.width,c.height,v)};
  els.forEach(el=>el.addEventListener('input',run));$(reset).addEventListener('click',()=>{els.forEach((el,i)=>el.value=inputs[i].value);run()});run();
 }
 function axes(ctx,w,h,x0,x1,y0,y1){
  const l=48,r=w-22,t=40,b=h-38;
  const X=x=>l+(x-x0)/(x1-x0)*(r-l),Y=y=>b-(y-y0)/(y1-y0)*(b-t);
  ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);ctx.font='13px system-ui';ctx.lineWidth=1;
  for(let x=Math.ceil(x0);x<=x1;x++){ctx.strokeStyle=x===0?'#8896a5':'#e5eaf0';ctx.beginPath();ctx.moveTo(X(x),t);ctx.lineTo(X(x),b);ctx.stroke();ctx.fillStyle='#536478';ctx.fillText(String(x),X(x)-5,b+17)}
  let step=(y1-y0)>12?5:1;for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step){ctx.strokeStyle=y===0?'#8896a5':'#e5eaf0';ctx.beginPath();ctx.moveTo(l,Y(y));ctx.lineTo(r,Y(y));ctx.stroke();ctx.fillStyle='#536478';ctx.fillText(String(y),8,Y(y)+4)}
  return {X,Y,l,r,t,b};
 }
 function line(ctx,area,x0,x1,fn,col){
  ctx.save();ctx.beginPath();ctx.rect(area.l,area.t,area.r-area.l,area.b-area.t);ctx.clip();ctx.beginPath();ctx.lineWidth=2.8;ctx.strokeStyle=col;for(let i=0;i<=300;i++){let x=x0+(x1-x0)*i/300,y=fn(x);if(i===0)ctx.moveTo(area.X(x),area.Y(y));else ctx.lineTo(area.X(x),area.Y(y))}ctx.stroke();ctx.restore();
 }
 function legend(ctx,items){ctx.font='bold 14px system-ui';let x=48;for(let [name,color] of items){ctx.fillStyle=color;ctx.fillRect(x,13,20,3);ctx.fillText(name,x+26,20);x+=ctx.measureText(name).width+44}}
 lab('function-plot',[{id:'fun-a',value:1},{id:'fun-x',value:2}],'fun-reset',(ctx,w,h,[a,x])=>{
  const f=u=>(u+a)**2,g=u=>u*u+a;const ar=axes(ctx,w,h,-3,3,-3,26);
  line(ctx,ar,-3,3,f,'#086fcb');line(ctx,ar,-3,3,g,'#9565c4');legend(ctx,[['f ∘ g','#086fcb'],['g ∘ f','#9565c4']]);
  for(let [fn,color] of [[f,'#086fcb'],[g,'#9565c4']]){ctx.fillStyle=color;ctx.beginPath();ctx.arc(ar.X(x),ar.Y(fn(x)),5,0,Math.PI*2);ctx.fill()}
  $('fun-result').textContent='f(g(x)) = '+fixed(f(x))+' · g(f(x)) = '+fixed(g(x))+' · diferencia = '+fixed(f(x)-g(x));
 });
 lab('gauge-plot',[{id:'gauge-lambda',value:0},{id:'gauge-k',value:2},{id:'gauge-a',value:1}],'gauge-reset',(ctx,w,h,[l,k,a])=>{
  const q=k-a,kp=k+l,ap=a+l;const ar=axes(ctx,w,h,-3,3,-2,2);
  line(ctx,ar,-3,3,x=>Math.cos(k*x),'#086fcb');line(ctx,ar,-3,3,x=>Math.cos(kp*x),'#9565c4');legend(ctx,[['Re ψ','#086fcb'],['Re ψ′','#9565c4']]);
  $('gauge-result').textContent='k′ = '+fixed(kp)+' · A′ = '+fixed(ap)+' · q = k − A = '+fixed(q)+' · q′ = k′ − A′ = '+fixed(kp-ap)+' · |Dψ| = '+fixed(Math.abs(q));
 });
})();
