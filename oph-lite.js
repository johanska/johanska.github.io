/* OPHANIM Lite: local behaviour, dialogue and interface safety. */
(()=>{
 const one=s=>document.querySelector(s), many=s=>Array.from(document.querySelectorAll(s));
 const home=one('.vigia'), fly=one('#oph-flight'), dock=one('#oph-dock'), panel=one('#oph-panel');
 const track=one('#oph-track'), input=one('#oph-question'), form=one('#oph-form'), status=one('#oph-status'), chips=one('#oph-chips');
 const page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
 const initialMessage=track.firstElementChild.cloneNode(true);
 let topic=null,lastAnchor='';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), header=one('header'), mobile=()=>new URLSearchParams(location.search).get('modo')==='ligero'||matchMedia('(max-width: 760px), (pointer: coarse)').matches;
 const initial=home?.querySelector('#ojo');
 let state='IDLE', mode='', paused=new URLSearchParams(location.search).get('modo')==='ligero', hidden=false, game=null, plan=null, current=null, area=null, lastScan=0,lastMove=0,lastScroll=0,dirty=true,opener=null;
 let now=performance.now(),nextTrip=now+3200,arrive=now, timer=0,previousFigure=null;
 const motionPaused=()=>paused||reduced.matches||hidden;
 const controller={get motionPaused(){return motionPaused()},get state(){return state}};
 window.ophanimLite=controller;
 const change=s=>{state=s;fly.dataset.state=s};
 const mark=(node,on)=>{if(!node)return;node.classList.toggle('oph-dormido',!on);node.inert=!on;node.setAttribute('aria-hidden',String(!on))};
 function show(m){
  if(mode===m)return;
  const previous=mode;mode=m;mark(home,m==='home');mark(fly,m==='fly');
  dock.hidden=m!=='dock';header?.classList.toggle('oph-docked',m==='dock');
  if(m==='dock')dock.setAttribute('aria-label',hidden?'Mostrar OPHANIM Lite':'Abrir OPHANIM Lite');
  if(m==='none')change('HIDDEN');
  if(m==='fly'&&previous!==m&&!reduced.matches&&!game){
   fly.classList.remove('oph-arriving');void fly.offsetWidth;
   fly.classList.add('oph-arriving');
  }
 }
 function modal(){return !!one('dialog[open]')}
 function panelOpen(){return !panel.hidden}
 function homeVisible(){
  if(!home)return false;
  const r=home.getBoundingClientRect(),head=header.getBoundingClientRect();
  return r.top>=head.bottom+2&&r.bottom<innerHeight-8&&r.left>=0&&r.right<=document.documentElement.clientWidth
 }
 const selector='header, footer, nav, .copy, .card, .showcase, .experimento, .grafica, article, .semblanza, .rel, .row, .sectionbar, .resto summary, h1, h2, h3, p, a, button, input, textarea, select, summary, label, iframe, canvas, svg, dialog[open]';
 function obstacles(){
  const arr=[];
  for(const el of many(selector)){
   if(el.closest('.vigia,#oph-flight,#oph-dock,#oph-panel,[hidden],dialog:not([open])'))continue;
   if(!el.getClientRects().length)continue;
   const r=el.getBoundingClientRect();
   if(r.width<1||r.height<1||r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight)continue;
   arr.push(r)
  }
  return arr
 }
 function bounds(){
  const r=fly.getBoundingClientRect();
  const w=r.width||64,h=r.height||90;
  return OphSpace.region(document.documentElement.clientWidth,innerHeight,header.getBoundingClientRect().bottom+3,w,h,obstacles(),7);
 }
 function position(p){
  current=p;fly.style.left=p.x.toFixed(2)+'px';fly.style.top=p.y.toFixed(2)+'px'
 }
 function choose(values,from,away=false){
  if(!values.length)return null;
  let points=values;
  if(from){
   const ds=p=>Math.hypot(p.x-from.x,p.y-from.y);
   if(away){const far=values.filter(p=>ds(p)>105);if(far.length)points=far}
   else {const local=values.filter(p=>ds(p)>45&&ds(p)<340);if(local.length)points=local}
  }
  return points[Math.floor(Math.random()*points.length)]
 }
 function resetGame(){if(!game)return;game=null;for(const el of [home,fly,dock])el?.classList.remove('oph-flare','oph-rebuild')}
 function resetTrip(){plan=null;nextTrip=now+2200+Math.random()*3000}
 function refresh(){
  now=performance.now();dirty=false;lastScan=now;
  if(document.hidden||modal()||one('#nav')?.classList.contains('open')){show('none');plan=null;resetGame();return}
  if(panelOpen()){show('none');change('CONVERSATION');return}
  if(hidden||reduced.matches){show(!hidden&&homeVisible()?'home':'dock');change('PAUSED');return}
  if(game)return;
  if(homeVisible()){show('home');resetTrip();change(paused?'PAUSED':'OBSERVING');return}
  if(mobile()){show('dock');change(paused?'PAUSED':'IDLE');return}
  area=bounds();
  if(current&&!area.free(current)){current=null;plan=null;show('none')}
  if(plan&&!area.line(current,plan.path[0]))plan=null;
  if(!area.points.length){show('dock');change('HIDDEN');return}
  if(!current){
   const p=choose(area.points,null,false);position(p);
   // A previous position may have disappeared while scrolling. Reappear only after validation.
   if(!area.free(p)){show('dock');return}
   show('fly');resetTrip();change(paused?'PAUSED':now-lastScroll<850?'FOLLOWING':'OBSERVING');return
  }
  show('fly');
  if(paused){plan=null;change('PAUSED')}
 }
 function walk(){
  if(!current||!area||motionPaused()||mode!=='fly'||panelOpen()||game)return;
  if(fly.matches(':hover,:focus-within')||now-lastScroll<180){plan=null;nextTrip=now+1500;change('OBSERVING');return}
  if(!plan&&now>=nextTrip){
   const choices=area.points.filter(p=>Math.hypot(p.x-current.x,p.y-current.y)>38);
   for(let i=0;i<Math.min(14,choices.length);i++){
    const p=choose(choices,current);const path=area.path(current,p);
    if(path){plan={path,start:{...current},t:now};change(now-lastScroll<1000?'FOLLOWING':'EXPLORING');break}
   }
   if(!plan){resetTrip();change('IDLE')}
  }
  if(!plan)return;
  const target=plan.path[0],distance=Math.hypot(target.x-plan.start.x,target.y-plan.start.y),duration=Math.max(850,Math.min(2900,distance*6));
  const f=Math.min(1,(now-plan.t)/duration),ease=f*f*(3-2*f);
  const p={x:plan.start.x+(target.x-plan.start.x)*ease,y:plan.start.y+(target.y-plan.start.y)*ease};
  if(!area.line(current,p)){plan=null;dirty=true;show('none');return}
  position(p);
  if(f===1){plan.path.shift();if(plan.path.length){plan.start={...current};plan.t=now}else{resetTrip();change('OBSERVING')}}
 }
 function stepGame(){
  if(!game)return;
  if(modal()||motionPaused()||document.hidden){resetGame();dirty=true;show('none');return}
  if(game.host===fly){
   area=bounds();if(!current||!area.free(current)){mark(fly,false);game.host=null;plan=null}
  }
  if(now>=game.start+430&&!game.moved){
   game.moved=true;
   // All particles remain inside their host. Never travel visibly through occupied content.
   game.host?.classList.remove('oph-flare');
   const region=!mobile()?bounds():null;
   const destination=region?.points?.length?choose(region.points,current||game.origin,true):null;
   if(destination&&region.free(destination)){
    position(destination);area=region;show('fly');game.host=fly
   }else if(homeVisible()){show('home');game.host=home}
   else{show('dock');game.host=dock}
   game.host?.classList.add('oph-flare','oph-rebuild');change('RECONSTRUCTING')
  }
  if(now>=game.start+1020){
   game.host?.classList.remove('oph-flare','oph-rebuild');resetGame();resetTrip();change('OBSERVING');
   // The relocated eye can stay away from its original home until the next scroll.
   lastScan=now;arrive=now+7000
  }
 }
 function frame(t){
  requestAnimationFrame(frame);now=t;
  if(document.hidden)return;
  if(game){stepGame();return}
  if(mobile()&&!dirty&&t-lastScan<1200)return;
  if((dirty||t-lastScan>(mode==='dock'?650:330))&&t>=arrive){refresh()}
  if(mode==='fly'&&t>=lastMove+25){lastMove=t;walk()}
 }
 function invalidate(){
  dirty=true;arrive=0;
  if(mode==='fly'&&!mobile()){
   // Scroll/resize can bring a new obstacle into the current rectangle.
   const region=bounds();area=region;
   if(!current||!region.free(current)){show('none');current=null;plan=null}
   else if(plan&&!region.line(current,plan.path[0]))plan=null
  }
 }
 let scheduled=false;
 function onScroll(){
  lastScroll=performance.now();
  if(scheduled)return;scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;invalidate()})
 }
 document.addEventListener('scroll',onScroll,{passive:true,capture:true});
 window.addEventListener('resize',invalidate,{passive:true});
 window.visualViewport?.addEventListener('resize',invalidate,{passive:true});
 reduced.addEventListener?.('change',()=>{resetGame();invalidate()});
 document.addEventListener('visibilitychange',()=>{resetGame();invalidate()});
 new MutationObserver(records=>{
  // Changes that actually alter occupied content; ignore our canvas and per-frame transforms.
  if(records.some(r=>!r.target.closest?.('#oph-panel,#oph-flight,.vigia,#oph-dock,.showcase,canvas,svg')&&!(r.target===fly)))invalidate()
 }).observe(one('main'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
 if(typeof ResizeObserver==='function')new ResizeObserver(()=>invalidate()).observe(one('main'));
 many('dialog').forEach(el=>{new MutationObserver(invalidate).observe(el,{attributes:true,attributeFilter:['open']})});
 new MutationObserver(invalidate).observe(one('#nav'),{attributes:true,attributeFilter:['class']});
 function figure(){
  if(typeof galeria3D==='undefined')return null;
  const i=many('.dot').findIndex(e=>e.getAttribute('aria-pressed')==='true');
  if(i<0)return null;
  if(one('#diamante')&&i===0)return {name:'Orden causal · 16 sucesos',note:'El tiempo avanza hacia arriba. Elige un suceso para ver sus anteriores, posteriores e incomparables. Puedes girar el dibujo y ocultar las letras.'};
  return galeria3D.figures[i-(one('#diamante')?1:0)]||null
 }
 function line(role,text,links=[],action='',actions=[]){
  const group=document.createElement('div');group.className='oph-turn '+role;
  const p=document.createElement('p');p.textContent=text;group.append(p);
  if(links.length||action||actions.length){
   const list=document.createElement('div');list.className='oph-links';
   if(links.length&&role==='asistente'){const label=document.createElement('span');label.className='oph-source-label';label.textContent='Consultar fuentes y lecturas';list.append(label)}
   for(const link of links){
    // Strictly limited to catalogue routes and known section anchors.
    if(!OphConnector.isLink(link.href))continue;
    const a=document.createElement('a');a.textContent=link.label;a.href=link.href;if(!link.href.startsWith('mailto:')){a.target='_blank';a.rel='noopener'}list.append(a)
   }
   if(action==='figure'&&initial){
    const b=document.createElement('button');b.type='button';b.textContent='Abrir guía de la figura';b.onclick=()=>{close(false);initial.dispatchEvent(new Event('oph:guide'))};list.append(b)
   }
   if(actions.length&&role==='asistente'){
    const label=document.createElement('span');label.className='oph-source-label';label.textContent='Explorar de forma interactiva';list.append(label);
    const buttons=document.createElement('div');buttons.className='oph-actions';
    for(const a of actions){
     const b=document.createElement('button');b.type='button';b.textContent=a.label;b.addEventListener('click',()=>perform(a.id));buttons.append(b)
    }
    list.append(buttons)
   }
   group.append(list)
  }
  if(role==='asistente'&&actions.length)for(const prev of track.querySelectorAll('.oph-actions')){prev.previousElementSibling?.classList.contains('oph-source-label')&&prev.previousElementSibling.remove();prev.remove()}
  track.append(group);while(track.children.length>42)track.firstElementChild.remove();
  track.scrollTop=track.scrollHeight
 }
 function send(text){
  text=text.trim().slice(0,500);if(!text)return;
  line('visitante',text);
  const ctx={figure:figure()||previousFigure,topic,page,lastAnchor};
  const res=OphGuide.answer(text,ctx)||OphConnector.reply(text,ctx);
  topic=res.topic;lastAnchor=res.links.find(x=>x.href.includes('#'))?.href.split('#')[1]||'';
  line('asistente',res.text,res.links,res.action,res.actions);
  renderSuggestions(res.suggestions)
 }
 function perform(id){
  // A separate explicit button press is required to change a public-facing illustrative control.
  const result=OphGuide.run(id);
  if(!result){line('asistente','No he podido aplicar ese control en esta página. Puedes usar los mandos del laboratorio manualmente.');return}
  if(result.kind==='lab'){
   const res=result.result;topic=res.topic;lastAnchor='';
   line('asistente',res.text,res.links,'',res.actions);renderSuggestions(res.suggestions);return
  }
  if(result.kind==='figure'){
   previousFigure=figure();topic='geometria';
   line('asistente','Figura seleccionada: '+result.text,[{href:'geometria.html',label:'Curvas y superficies'}]);
   renderSuggestions(OphConnector.suggest(topic));close(false);
   result.target.closest('.showcase')?.scrollIntoView({block:'center',behavior:reduced.matches?'auto':'smooth'});
   if(result.expand)result.expand.click();else result.target.focus({preventScroll:true});
   return
  }
  if(result.kind==='show'&&result.target){close(false);result.target.scrollIntoView({block:'center',behavior:reduced.matches?'auto':'smooth'});const control=result.target.querySelector('input,button,[tabindex="0"]');control?.focus({preventScroll:true})}
 }
 function renderSuggestions(suggestions){
  chips.replaceChildren();
  const extra=OphGuide.chip();
  const items=[...(extra?[extra]:[]),...(suggestions||[])].filter((item,i,arr)=>arr.findIndex(x=>x.text===item.text)===i);
  for(const item of items){
   const b=document.createElement('button');b.type='button';b.dataset.ophAsk=item.text;b.textContent=item.label;chips.append(b)
  }
  if(previousFigure&&!items.some(x=>x.text==='Figura actual')){const b=document.createElement('button');b.type='button';b.id='oph-figure';b.dataset.ophAsk='Figura actual';b.textContent='Figura actual';chips.append(b)}
 }
 function resetConversation(){
  topic=null;lastAnchor='';previousFigure=figure();track.replaceChildren(initialMessage.cloneNode(true));input.value='';
  renderSuggestions(OphConnector.suggest(null));track.scrollTop=0;input.focus({preventScroll:true})
 }
 function open(e){
  if(modal())return;
  opener=e?.currentTarget||dock;hidden=false;plan=null;resetGame();previousFigure=figure();
  const r=opener.getBoundingClientRect();
  panel.classList.toggle('oph-left',r.left+ r.width/2<innerWidth*.42);
  panel.hidden=false;show('none');change('CONVERSATION');
  status.textContent='Guía científica · interactiva';
  one('#oph-pause').textContent=paused?'Reanudar paseo':'Pausar paseo';
  one('#oph-play').disabled=motionPaused();
  if(!topic){renderSuggestions(page!=='index'&&page!=='biblioteca'?[{text:'Explícame esta lectura',label:'Esta lectura'},{text:'Ponme un ejemplo',label:'Ejemplo'},{text:'¿Qué límites tiene?',label:'Límites'}]:OphConnector.suggest(null))}
  track.scrollTop=track.scrollHeight;(matchMedia('(pointer:coarse)').matches?one('#oph-close'):input).focus({preventScroll:true})
 }
 function close(focus=true){
  if(!panelOpen())return;
  panel.hidden=true;arrive=0;dirty=true;refresh();
  if(focus){
   const el=mode==='home'?initial:mode==='fly'?one('#oph-travel'):dock;
   el?.focus({preventScroll:true})
  }
 }
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value);input.value='';input.focus({preventScroll:true})});
 chips.addEventListener('click',e=>{const btn=e.target.closest('[data-oph-ask]');if(btn){send(btn.dataset.ophAsk)}});
 one('#oph-reset').onclick=resetConversation;
 initial?.addEventListener('click',open);
 one('#oph-travel').addEventListener('click',open);dock.addEventListener('click',open);
 one('#oph-close').onclick=()=>close();
 one('#oph-pause').onclick=()=>{paused=!paused;plan=null;status.textContent=paused?'Guía local · paseo en pausa':'Guía científica · interactiva';one('#oph-pause').textContent=paused?'Reanudar paseo':'Pausar paseo';one('#oph-play').disabled=motionPaused()};
 one('#oph-hide').onclick=()=>{hidden=true;close()};
 one('#oph-play').onclick=()=>{
  if(motionPaused())return;
  close(false);now=performance.now();plan=null;const host=mode==='home'?home:mode==='fly'?fly:dock;
  const r=host.getBoundingClientRect();game={start:now,host,origin:{x:r.left,y:r.top},moved:false};host.classList.add('oph-flare');change('DISINTEGRATING')
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panelOpen()&&!modal()){e.preventDefault();close()}});
 // Hover pauses travel. Normal clicks always open the guide. Play is opt-in.
 for(const el of [home,fly])if(el){
  el.addEventListener('pointerenter',()=>{plan=null;nextTrip=performance.now()+2400;if(!panelOpen()&&!game)change('OBSERVING')});
  el.addEventListener('focusin',()=>{plan=null;nextTrip=performance.now()+3000})
 }
 refresh();requestAnimationFrame(frame)
})();
