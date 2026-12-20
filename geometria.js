/* Superficies parametrizadas. La misma malla alimenta la portada y el visor. */
const galeria3D = (()=>{
 const {sin,cos,hypot,PI,atan2,cosh,sinh}=Math, tau=2*PI;
 const minus=(a,b)=>a.map((x,i)=>x-b[i]);
 const unit=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)};
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
 const figures=[
  {name:'Nudo de trébol',note:'Curva cerrada con tres cruces en su proyección mínima.',code:'T(2, 3)',rgb:[.025,.39,.99],view:[.38,.07,-.29],size:3.74},
  {name:'Sección de la quíntica de Calabi–Yau',note:'Proyección en tres dimensiones de una región de la curva compleja z₁⁵ + z₂⁵ = 1. La variedad completa tiene seis dimensiones reales.',code:'z₁⁵ + z₂⁵ = 1',rgb:[.42,.16,.96],view:[.52,.40,-.2],size:1.98},
  {name:'Hélice toroidal',note:'Una curva se enrolla dieciocho veces alrededor de un tubo circular y regresa al punto inicial.',code:'T(1, 18)',rgb:[.98,.37,.025],view:[.66,.25,-.28],size:3.84},
  {name:'Banda de Möbius',note:'Una cinta con media vuelta. Si recorres su superficie central sin cruzar el borde, puedes regresar al inicio por el otro lado aparente.',code:'M',rgb:[.005,.59,.51],view:[.83,.18,-.34],size:3.25},
  {name:'Superficie de Enneper',note:'Una superficie mínima con tres pliegues. El visor muestra un fragmento que se curva en direcciones opuestas en cada punto.',code:'H = 0',rgb:[.82,.11,.39],view:[.5,.4,.15],size:2.43},
  {name:'Catenoide',note:'Al girar una catenaria alrededor de su eje se forma este cuello. Una película de jabón entre dos aros próximos puede adoptar esta forma.',code:'r = a cosh(z/a)',rgb:[.035,.39,.82],view:[.24,-.35,.4],size:2.82},
  {name:'Nudo de cinco cruces',note:'Una sola curva da dos vueltas alrededor del eje de un toro y cinco alrededor de su sección antes de cerrarse.',code:'T(2, 5)',rgb:[.53,.21,.88],view:[.48,.21,.32],size:3.56}
 ];
 // One light mesh cache, shared by mobile views and software fallback.
 const cache=[[],[]];
 function build(index,light=false){
  const pool=cache[light?1:0];
  if(pool[index])return pool[index];
  const vertices=[],faces=[],wires=[];
  function patch(f,n,m,sx,sy){
   if(light){n=Math.max(8,Math.round(n*.30));m=Math.max(6,Math.round(m*.32));sx=Math.max(1,Math.round(sx*.45));sy=Math.max(1,Math.round(sy*.45))}
   const start=vertices.length/8,e=.00003;
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const u=i/n,v=j/m,p=f(u,v);
    const a=minus(f(u+e,v),f(u-e,v)),b=minus(f(u,v+e),f(u,v-e));
    const normal=unit(cross(a,b));
    vertices.push(...p.map(x=>x/figures[index].size),...normal,u,v);
    if(i===n||j===m)continue;
    const k=start+i*(m+1)+j,l=k+m+1;
    faces.push(k,l,k+1,k+1,l,l+1);
    if(i%sx===0)wires.push(k,k+1);
    if(j%sy===0)wires.push(k,l);
   }
  }
  if(index===1){
   // (cos w)^2 + (sin w)^2 = 1, con las 25 combinaciones de raíces.
   for(let a=0;a<5;a++)for(let b=0;b<5;b++){
    patch((u,v)=>{
     const x=PI*.5*(.5-.49999*cos(PI*u)),y=1.04*sinh(2.5*(2*v-1))/sinh(2.5);
     const X=cos(x)*cosh(y),Y=-sin(x)*sinh(y),U=sin(x)*cosh(y),V=cos(x)*sinh(y);
     const r=hypot(X,Y)**.4,s=hypot(U,V)**.4;
     const A=.4*atan2(Y,X)+tau*a/5,B=.4*atan2(V,U)+tau*b/5;
     return [r*cos(A),s*cos(B),cos(.69)*r*sin(A)+sin(.69)*s*sin(B)]
    },24,28,3,4)
   }
  }else if(index===3){
   // La sección elíptica muy fina hace visible el canto al girar.
   patch((u,v)=>{
    const a=tau*u,b=tau*v,w=1.01*cos(b),z=.045*sin(b);
    const r=2.06+w*cos(a/2)-z*sin(a/2);
    return [r*cos(a),r*sin(a),w*sin(a/2)+z*cos(a/2)]
   },196,68,5,4)
  }else if(index===4){
   patch((u,v)=>{
    const r=.00001+1.328*v,x=r*cos(tau*u),y=r*sin(tau*u);
    return [x-x*x*x/3+x*y*y,y-y*y*y/3+x*x*y,x*x-y*y]
   },180,84,5,4)
  }else if(index===5){
   patch((u,v)=>{
    const a=tau*u,z=1.39*(2*v-1),r=cosh(z);
    return [r*cos(a),z,r*sin(a)]
   },152,86,5,4)
  }else{
   const curve=index===6?t=>[(2.15+.81*cos(5*t))*cos(2*t),(2.15+.81*cos(5*t))*sin(2*t),.91*sin(5*t)]:index===0?t=>[sin(t)+2*sin(2*t),-cos(t)+2*cos(2*t),1.18*sin(3*t)]:
   t=>[(2.42+.92*cos(18*t))*cos(t),(2.42+.92*cos(18*t))*sin(t),.92*sin(18*t)];
   const tube=(u,v)=>{
    const t=u*tau,p=curve(t),axis=unit(minus(curve(t+.0001),curve(t-.0001)));
    const n=unit(cross(axis,index!==2?[0,0,1]:[cos(t),sin(t),0])),b=cross(n,axis);
    // Para la hélice, el vector tangente al círculo central nunca es tangente al tubo.
    let x=n,y=b;
    if(index===2){x=unit(cross(axis,[-sin(t),cos(t),0]));y=cross(x,axis)}
    const angle=v*tau,r=index===0?.602:index===6?.37:.169;
    return p.map((val,i)=>val+r*(x[i]*cos(angle)+y[i]*sin(angle)))
   };
   if(index===6)patch(tube,384,52,4,3);else if(index===0)patch(tube,268,72,2,2);else patch(tube,972,32,5,2)
  }
  return pool[index]={v:new Float32Array(vertices),f:new Uint16Array(faces),w:new Uint16Array(wires)}
 }
 const vertex=`
 attribute vec3 p,n;attribute vec2 uv;
 uniform vec3 rot;uniform vec2 scaling;
 varying vec3 normal;varying vec3 position;varying vec2 coord;
 mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 transform(vec3 v){v.yz=rotate(rot.x)*v.yz;v.zx=rotate(rot.y)*v.zx;v.xy=rotate(rot.z)*v.xy;return v;}
 void main(){coord=uv;normal=transform(n);position=transform(p);gl_Position=vec4(position.xy*scaling,-.65*position.z,1.);}
 `;
 const fragment=`
 precision highp float;
 varying vec3 normal;varying vec3 position;varying vec2 coord;
 uniform vec3 ink;uniform float wire,mode;
 float band(float a,float x,float size){return 1.-smoothstep(size*.72,size,abs(x-a));}
 void main(){
   if(wire>1.5){gl_FragColor=vec4(ink*.78,1.);return;}
   vec3 N=normalize(normal);if(N.z<0.)N=-N;
   float t=6.283185*coord.x;float a=6.283185*coord.y;
   float ripple=mode==0.? .036*sin(24.*a+6.*t)+.015*sin(8.*a-3.*t):.0;
   N=normalize(N+vec3(ripple,ripple*.61,.0));
   float depth=position.z;
   vec3 R=reflect(vec3(0.,0.,-1.),N);
   float lum=.42+.17*N.y-.095*N.x+.23*depth+.10*sin(R.y*4.+R.z*2.);
   float rim=pow(1.-N.z,2.);
   float z=R.x*.41+R.y*.72+R.z*.66;
   float body=lum+.26*smoothstep(-.75,-.71,z)-.13;
   body+=.21*band(-.49,z,.13)+.18*band(.59,z,.05);
   body-=.49*band(-.86,R.y*.78+R.x*.42-R.z*.47,.075);
   body-=.38*band(.76,R.x*.86+R.z*.52,.085);
   body+=.2*band(.03,N.z,.13);
   if(mode==0.)body+=.07*sin(8.*a+1.5*sin(3.*t))+.09*band(.9,cos(8.*a+1.5*sin(3.*t)),.05);
   if(mode==3.)body+=.09*cos(20.*a)+.15*band(.96,abs(cos(a)),.04);
   if(mode==4.)body+=.10*cos(6.*t+2.*a);
   if(mode==5.)body+=.10*cos(22.*a)+.07*sin(8.*t);
   if(mode==6.)body+=.10*cos(6.*a+5.*t);
   if(mode==1.)body+=.21*cos(4.*position.y-6.*position.z)+.12*sin(7.*position.x);
   vec3 color=mix(ink,vec3(.94,.99,1.),clamp(body,.0,.96))*clamp(1.+min(0.,body)*1.25,.36,1.);
   float sky=band(.48,R.y+.35*R.x,.145)*smoothstep(-.3,.15,R.z);
   float strip=band(-.53,R.x-.22*R.y,.06)*smoothstep(-.3,.35,R.y);
   float spot=band(.98,dot(R,normalize(vec3(.48,.28,.8))),.06);
   color=mix(color,vec3(.99,1.,1.),clamp(.65*sky+.96*strip+.72*spot+.5*rim,.0,.97));
   color=mix(color,ink*.44,.65*band(.18,N.z,.04));
   if(wire>.5)color=mix(color,vec3(1.),.78);
   gl_FragColor=vec4(color,1.);
 }`;
 function gpu(canvas){
  const gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:false});
  if(!gl)return null;
  const prog=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(prog,sh);gl.deleteShader(sh)
  }
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(const [key,len,offset] of [['p',3,0],['n',3,12],['uv',2,24]]){
   const i=gl.getAttribLocation(prog,key);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,len,gl.FLOAT,false,32,offset)
  }
  const tris=gl.createBuffer(),lines=gl.createBuffer();
  const loc={};for(const k of ['rot','scaling','ink','mode','wire'])loc[k]=gl.getUniformLocation(prog,k);
  let current=-1;
  return (i,angles,scale,wire)=>{
   const data=build(i);
   if(i!==current){
    gl.bufferData(gl.ARRAY_BUFFER,data.v,gl.STATIC_DRAW);
    for(const [buf,array] of [[tris,data.f],[lines,data.w]]){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,array,gl.STATIC_DRAW)}
    gl.uniform3fv(loc.ink,figures[i].rgb);gl.uniform1f(loc.mode,i);current=i
   }
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3fv(loc.rot,angles);gl.uniform2f(loc.scaling,scale*canvas.height/canvas.width,scale);
   gl.uniform1f(loc.wire,wire?1:0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,tris);
   if(wire){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1)}
   gl.drawElements(gl.TRIANGLES,data.f.length,gl.UNSIGNED_SHORT,0);
   if(wire){gl.disable(gl.POLYGON_OFFSET_FILL);gl.uniform1f(loc.wire,2);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lines);gl.drawElements(gl.LINES,data.w.length,gl.UNSIGNED_SHORT,0)}
  }
 }
 // A lightweight mesh renderer avoids CPU rasterization on phones or without WebGL.
 function wire2D(canvas){
  const c=canvas.getContext('2d');
  if(!c)return ()=>{};
  return (index,angle,scale,wire)=>{
   const w=canvas.width,h=canvas.height;
   if(!w||!h)return;
   const {v,w:edges,f}=build(index,true),rgb=figures[index].rgb;
   const [a,b,d]=angle,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cd=cos(d),sd=sin(d),radius=h*.5*scale;
   const points=new Float32Array(v.length/8*3);
   for(let j=0,k=0;j<v.length;j+=8,k+=3){
    const Y=v[j+1]*ca-v[j+2]*sa,z=v[j+1]*sa+v[j+2]*ca,x=v[j]*cb+z*sb;
    points[k]=w/2+(x*cd-Y*sd)*radius;points[k+1]=h/2-(x*sd+Y*cd)*radius;points[k+2]=z*cb-v[j]*sb;
   }
   c.clearRect(0,0,w,h);c.lineJoin='round';c.lineCap='round';
   const col=(mix,alpha=1)=>'rgba('+rgb.map(x=>Math.round(255*(x+(1-x)*mix))).join(',')+','+alpha+')';
   // Render coarse triangles back to front; no per-pixel loops.
   if(!wire){
    const faces=[];
    for(let i=0;i<f.length;i+=3){const a=f[i]*3,b=f[i+1]*3,d=f[i+2]*3;faces.push([a,b,d,points[a+2]+points[b+2]+points[d+2]])}
    faces.sort((a,b)=>a[3]-b[3]);
    const shades=Array.from({length:12},(_,i)=>col(.15+i*.06));
    for(const [a,b,d,z] of faces){
     c.beginPath();c.moveTo(points[a],points[a+1]);c.lineTo(points[b],points[b+1]);c.lineTo(points[d],points[d+1]);c.closePath();
     c.fillStyle=shades[Math.max(0,Math.min(11,Math.floor((z+2)*3)))];c.fill();
    }
   }
   c.beginPath();c.strokeStyle=col(wire?.13:.2,wire?.7:.18);c.lineWidth=wire?.8:.45;
   for(let i=0;i<edges.length;i+=2){const a=edges[i]*3,b=edges[i+1]*3;c.moveTo(points[a],points[a+1]);c.lineTo(points[b],points[b+1])}c.stroke();
  }
 }
 function renderer(canvas,light){
  let draw,hardware=false,activeCanvas=canvas;
  const setup=()=>{
   if(draw)return;
   if(!light){try{draw=gpu(canvas);hardware=!!draw}catch(e){console.warn('Visor 3D: usando malla ligera',e)}}
   if(!draw){
    // If a WebGL context has already occupied this canvas, put a 2D layer over it.
    if(!canvas.getContext('2d')){
     activeCanvas=canvas.cloneNode(false);activeCanvas.removeAttribute('id');activeCanvas.setAttribute('aria-hidden','true');
     activeCanvas.style.pointerEvents='none';activeCanvas.style.position='absolute';activeCanvas.style.inset='0';activeCanvas.style.width='100%';activeCanvas.style.height='100%';
     canvas.after(activeCanvas);
    }
    draw=wire2D(activeCanvas)
   }
  };
  const resize=()=>{
   if(!draw)return;
   const h=Math.min(hardware?1000:365,Math.max(1,Math.round((canvas.clientHeight||410)*Math.min(hardware?1.6:1,devicePixelRatio||1))));
   if(h!==activeCanvas.height){activeCanvas.height=h;activeCanvas.width=Math.round(h*1.25)}
  };
  const render=(...args)=>{setup();resize();draw(...args)};
  return {draw:render,resize,get hardware(){return hardware}}
 }
 function angles(i,t){
  const v=figures[i].view;
  if(i===3)return [v[0]+.37*sin(.54*t),v[1]+.31*cos(.6*t),v[2]+.32*t];
  if(i===4)return [v[0]+.38*t,v[1]+.31*sin(.47*t),v[2]+.17*t];
  if(i===5)return [v[0]+.42*sin(.64*t),v[1]+.36*t,v[2]+.28*sin(.52*t)];
  if(i===6)return [v[0]+.4*sin(.53*t),v[1]+.31*cos(.63*t),v[2]-.26*t];
  if(i===0)return [v[0]+.23*sin(.86*t),v[1]+.5*sin(.69*t),v[2]+t*.16];
  if(i===1)return [v[0]+.43*sin(.59*t),v[1]+.38*t,v[2]+.16*t];
  return [v[0]+.35*sin(.75*t),v[1]+.32*cos(.61*t),v[2]+t*.34]
 }
 function decorate(canvas,light){
  const r=light?1:2;canvas.width=650*r;canvas.height=520*r;
  const c=canvas.getContext('2d');if(!c)return;c.scale(r,r);c.translate(325,260);
  c.fillStyle=c.strokeStyle='#3576bd';
  const oval=(a,b,r=0)=>{c.beginPath();c.ellipse(0,0,a,b,r,0,0,tau);c.stroke()};
  const line=(a,b,x,y)=>{c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()};
  c.globalAlpha=.22;c.lineWidth=.85;oval(229,229);c.setLineDash([3,5]);oval(244,244);oval(307,119,-.4);oval(267,162,.55);
  line(-313,0,313,0);line(0,-255,0,255);c.setLineDash([]);
  c.globalAlpha=.42;
  for(let i=0;i<120;i++){const t=tau*i/120,r=i%5?233:239;line(229*cos(t),229*sin(t),r*cos(t),r*sin(t))}
  for(const [x,y] of [[-283,119],[283,-119],[229,0],[-229,0],[0,229],[0,-229],[192,125],[-192,-125]]){
    c.beginPath();c.arc(x,y,3.3,0,tau);c.fill()}
  let seed=383;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<390;j++){c.globalAlpha=.1+.34*rand();let r=.5+rand()*.77;c.beginPath();c.arc(rand()*618-309,rand()*478-239,r,0,tau);c.fill()}
 }
 function setup(){
  const shell=document.querySelector('.showcase'),dialog=document.querySelector('#model'),open=document.querySelector('#openModel');
  const sel=s=>shell.querySelector(s),inBox=s=>dialog.querySelector(s);
  const red=sel("#diamante"), dots=Array.from(shell.querySelectorAll('.dot')),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const forcedLight=new URLSearchParams(location.search).get('modo')==='ligero';
  const light=forcedLight||matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  decorate(sel('.orbit'),light);
  const canvases=[sel('.one'),sel('.two')],views=canvases.map(c=>renderer(c,light));
  const stage=inBox('#knot');const large=renderer(stage,light);
  let current=red?-1:0,front=0,t=0,elapsed=0,last=0,fade=1,hold=false,stopped=reduced||forcedLight,paused=false,wire=false,visible=true;
  let offsets=[0,0,0],drag=null,zoom=1,raf,modal=0,dirty=true;
  const selected=()=>{
   const esRed=current===-1;
   dots.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current+(red?1:0))));
   sel('.figureName').textContent=esRed?'Orden causal · 16 sucesos':figures[current].name;
   open.setAttribute('aria-label',esRed?'Visor 3D':'Ver en 3D · '+figures[current].name);
   if(red){
    shell.classList.toggle('conRed',esRed);open.inert=esRed;
    sel('.causalidad').inert=!esRed;sel('.pieRed').inert=!esRed;
    red.classList.toggle('quieto',stopped)
   }
  };
  const label=(el,off,word)=>{const a=(off?'Reanudar ':'Pausar ')+word;el.title=a;el.setAttribute('aria-label',a);el.innerHTML=icon(off?'play':'pause')};
  const select=i=>{
   elapsed=0;if(current===i)return;
   const salto=current<0||i<0;current=i;front=light?0:1-front;fade=light||reduced||salto?1:0;dirty=true;selected()
  };
  const paint=(slot,i)=>views[slot].draw(i,angles(i,t),i===1?.96:.92,false);
  const clock=now=>{
   if(!shell.isConnected)return;
   raf=requestAnimationFrame(clock);
   const expanded=dialog.open;
   if(document.hidden||!document.querySelector('#oph-panel')?.hidden||document.querySelector("#finder").open||document.querySelector("#guia").open||(!visible&&!expanded)){last=now;return}
   if(!dirty&&now-last<(light?125:(views[front].hardware?32:90)))return;
   const delta=last?(now-last)/1000:0,dt=Math.min(.11,delta);last=now;
   if(expanded){
    if(!paused&&!drag)t+=dt;else if(!dirty)return;
    large.draw(modal,angles(modal,t).map((v,i)=>v+offsets[i]),.94*zoom,wire);dirty=false;return
   }
   if(!stopped){t+=dt;if(!hold&&(light||!shell.contains(document.activeElement))&&!document.querySelector('#ojo')?.matches(':hover'))elapsed+=delta}
   else if(!dirty&&fade>=1)return;
   if(elapsed>=(light?7:5))select(current===figures.length-1?(red?-1:0):current+1);
   if(current<0){girarRed(t);dirty=false;return}
   fade=Math.min(1,fade+dt/1.05);const x=fade*fade*(3-2*fade);
   paint(front,current);
   if(fade<1)paint(1-front,Number(canvases[1-front].dataset.view||0));
   canvases[front].dataset.view=current;canvases[front].style.opacity=x;canvases[1-front].style.opacity=1-x;
   dirty=false
  };
  const resetTime=()=>{last=0};document.addEventListener('visibilitychange',resetTime);
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;dirty=true}):null;
  observer?.observe(shell);
  const onResize=()=>{views.forEach(v=>v.resize());if(dialog.open)large.resize();dirty=true};
  const resize=typeof ResizeObserver==='function'?new ResizeObserver(onResize):null;resize?.observe(shell);resize?.observe(stage);window.addEventListener('resize',onResize,{passive:true});
  shell.onpointerenter=e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'){hold=true;elapsed=0}};
  shell.onpointerleave=()=>{hold=false;elapsed=0};
  dots.forEach((b,i)=>b.onclick=()=>select(i-(red?1:0)));
  if(red){
   shell.addEventListener('pointerdown',()=>{elapsed=0;hold=true});
   const soltar=()=>{hold=matchMedia('(hover:hover)').matches&&shell.matches(':hover');elapsed=0};
   shell.addEventListener('pointerup',soltar);shell.addEventListener('pointercancel',soltar);
   red.addEventListener('click',()=>{elapsed=0});
   if(location.hash==='#diamante')stopped=true
  }
  sel('.motion').onclick=()=>{stopped=!stopped;if(red)red.classList.toggle("quieto",stopped);label(sel('.motion'),stopped,'animación');dirty=true};
  label(sel('.motion'),stopped,'animación');
  inBox('#wire').setAttribute('aria-pressed','false');
  const reset=()=>{offsets=[0,0,0];zoom=1;dirty=true};
  function show(i){
   modal=(i+figures.length)%figures.length;reset();
   inBox('h2').textContent=figures[modal].name;inBox('.modelInfo').textContent=figures[modal].note;
   stage.setAttribute('aria-label',figures[modal].name+'. Arrastra o usa las flechas para girar.');
   label(inBox('#play'),paused,'giro')
  }
  open.onclick=()=>{
   paused=reduced;dialog.showModal();document.body.style.overflow='hidden';large.resize();show(current);stage.focus({preventScroll:true})
  };
  dialog.onclose=()=>{document.body.style.overflow='';drag=null;hold=shell.matches(':hover')&&matchMedia('(hover:hover)').matches;select(modal);elapsed=0;dirty=true};
  inBox('.dismiss').onclick=()=>dialog.close();
  inBox('.prevFigure').onclick=()=>show(modal-1);inBox('.nextFigure').onclick=()=>show(modal+1);
  inBox('#play').onclick=()=>{paused=!paused;label(inBox('#play'),paused,'giro');dirty=true};
  inBox('#wire').onclick=e=>{wire=!wire;e.currentTarget.setAttribute('aria-pressed',String(wire));dirty=true};
  inBox('#reset').onclick=reset;
  stage.onpointerdown=e=>{drag=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId)};
  stage.onpointermove=e=>{if(!drag)return;offsets[1]+=(e.clientX-drag[0])*.012;offsets[0]+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];dirty=true};
  stage.onlostpointercapture=()=>drag=null;
  stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();offsets[+['ArrowLeft','ArrowRight'].includes(e.key)]+=['ArrowLeft','ArrowUp'].includes(e.key)?-.16:.16;dirty=true}};
  selected();raf=requestAnimationFrame(clock);
  return ()=>{cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',resetTime);observer?.disconnect();resize?.disconnect();window.removeEventListener('resize',onResize);dialog.onclose=null;document.body.style.overflow='';stage.replaceWith(stage.cloneNode(false))}
 }
 return {setup,figures}
})();
