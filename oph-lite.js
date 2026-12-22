/* OPHANIM Lite: local behaviour, dialogue and interface safety. */
(()=>{
 const one=s=>document.querySelector(s), many=s=>Array.from(document.querySelectorAll(s));
 const home=one('.vigia'), fly=one('#oph-flight'), dock=one('#oph-dock'), panel=one('#oph-panel');
 const track=one('#oph-track'), input=one('#oph-question'), form=one('#oph-form'), status=one('#oph-status'), chips=one('#oph-chips');
 const route=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
 const page=route==='investigaciones'?'index':route;
 if(!panel||!track||!form||!input||!dock||!fly)return;
 const initialMessage=track.firstElementChild.cloneNode(true);
 let topic=null,lastAnchor='';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), header=one('header'), mobile=()=>new URLSearchParams(location.search).get('modo')==='ligero'||matchMedia('(max-width: 760px), (pointer: coarse)').matches;
 const initial=home?.querySelector('#ojo');
 let state='IDLE',mode='',paused=new URLSearchParams(location.search).get('modo')==='ligero',hidden=false,opener=null,previousFigure=null;
 let side='left',positioned=null,placementTimer=0,hopTimer=0,gameTimer=0,dispersing=false;
 const focusEls=()=>[...panel.querySelectorAll('button:not([disabled]),a[href],input,[tabindex="0"]')].filter(e=>e.getClientRects().length);
 const openers=()=>many('[aria-controls="oph-panel"]');
 const motionPaused=()=>paused||reduced.matches||hidden;
 const controller={get motionPaused(){return motionPaused()},get state(){return state},get conversationOpen(){return panelOpen()}};
 window.ophanimLite=controller;
 const change=s=>{state=s;fly.dataset.state=s};
 const mark=(node,on)=>{if(!node)return;node.classList.toggle('oph-dormido',!on);node.inert=!on;node.setAttribute('aria-hidden',String(!on))};
 function show(m){
  if(mode===m)return;
  mode=m;mark(home,false);mark(fly,m==='fly');
  dock.hidden=m!=='dock';header?.classList.toggle('oph-docked',m==='dock');
  if(m==='dock')dock.setAttribute('aria-label',hidden?'Mostrar OPHANIM Lite':'Abrir OPHANIM Lite');
  if(m==='none')change('HIDDEN');
 }
 function modal(){return !!one('dialog[open]')}
 function panelOpen(){return !panel.hidden}
 // Only the two edge gutters are eligible. No path or interpolation can cross content.
 const occupied='header, footer, main .wrap, main .adv-container, main article, main .showcase, main .card, main .adv-card, main figure, main picture, main img, main canvas, main svg, main iframe, main video, main table, main h1, main h2, main h3, main p, main a, main button, main input, main select, main textarea, main label, main summary, main [role="img"], main [role="group"]';
 function safeSlots(){
  const viewW=document.documentElement.clientWidth,viewH=innerHeight,w=52,h=76,pad=6;
  if(mobile()||viewW<1181||viewH<360)return {};
  const head=header?.getBoundingClientRect().bottom||65;
  const footer=one('footer')?.getBoundingClientRect(),end=Math.min(viewH-12,footer&&footer.top>head?footer.top-12:viewH-12);
  if(end-head<h+24)return {};
  const spots=[.42,.24,.68].map(f=>Math.min(end-h,Math.max(head+14,head+(end-head-h)*f)));
  const rectangles=[];
  for(const el of many(occupied)){
   if(el.closest('.vigia,#oph-flight,#oph-dock,#oph-panel,[hidden],dialog:not([open])'))continue;
   if(!el.getClientRects().length)continue;
   let r=el.getBoundingClientRect();
   if(el.classList.contains('adv-container')){const cs=getComputedStyle(el);r={left:r.left+parseFloat(cs.paddingLeft||0),right:r.right-parseFloat(cs.paddingRight||0),top:r.top,bottom:r.bottom,width:r.width,height:r.height}}
   // Only retain rectangles near the actual outside margins.
   if(r.bottom<0||r.top>viewH||r.right<0||r.left>viewW||r.width<1||r.height<1)continue;
   if(r.left>w+2*pad&&r.right<viewW-w-2*pad)continue;
   rectangles.push(r);
  }
  const slots={};
  for(const [name,x] of [['left',pad],['right',viewW-w-pad]]){
   for(const y of spots){
    if(rectangles.some(r=>x+w+pad>r.left&&x-pad<r.right&&y+h+pad>r.top&&y-pad<r.bottom))continue;
    slots[name]={x,y};break;
   }
  }
  return slots;
 }
 function position(slot){
  positioned=slot;fly.style.left=slot.x+'px';fly.style.top=slot.y+'px';
  // Relocation is a discrete change of edge, not a journey across the page.
  fly.classList.remove('oph-arriving');void fly.offsetWidth;fly.classList.add('oph-arriving');
 }
 function stopTimers(){clearTimeout(hopTimer);clearTimeout(placementTimer);hopTimer=placementTimer=0}
 function resetGame(){clearTimeout(gameTimer);gameTimer=0;dispersing=false;for(const e of [home,fly,dock])e?.classList.remove('oph-flare','oph-rebuild')}
 function schedule(){clearTimeout(hopTimer);if(!panelOpen()&&!document.hidden&&!motionPaused()&&mode==='fly')hopTimer=setTimeout(()=>{if(fly.matches(':hover,:focus-within')||dispersing){schedule();return}refresh(true)},14000+Math.random()*8000)}
 function refresh(other=false){
  if(panelOpen()){show('none');change('CONVERSATION');return}
  if(document.hidden||modal()||one('#nav')?.classList.contains('open')){show('none');stopTimers();return}
  if(hidden||mobile()||reduced.matches){show('dock');change('PAUSED');return}
  const slots=safeSlots();
  const next=other?(side==='left'?'right':'left'):side;
  const valid=slots[next]?next:slots[side]?side:slots.left?'left':slots.right?'right':null;
  if(!valid){show('dock');change(paused?'PAUSED':'OBSERVING');return}
  const slot=slots[valid];
  if(mode!=='fly'||!positioned||positioned.x!==slot.x||positioned.y!==slot.y)position(slot);
  side=valid;show('fly');change(paused?'PAUSED':'OBSERVING');schedule();
 }
 function invalidate(){
  if(panelOpen()||document.hidden)return;
  if(mode==='fly')show('none');
  clearTimeout(placementTimer);clearTimeout(hopTimer);
  placementTimer=setTimeout(()=>refresh(),140);
 }
 document.addEventListener('scroll',invalidate,{passive:true,capture:true});
 window.addEventListener('resize',invalidate,{passive:true});window.visualViewport?.addEventListener('resize',invalidate,{passive:true});
 reduced.addEventListener?.('change',()=>{resetGame();invalidate()});
 document.addEventListener('visibilitychange',()=>{resetGame();stopTimers();if(document.hidden)show('none');else refresh()});
 if(typeof MutationObserver==='function'){
  const main=one('main');
  if(main)new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('#oph-panel,#oph-flight,.vigia,#oph-dock,canvas,svg,.showcase')))invalidate()}).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
  many('dialog').forEach(el=>new MutationObserver(invalidate).observe(el,{attributes:true,attributeFilter:['open']}));
  if(one('#nav'))new MutationObserver(invalidate).observe(one('#nav'),{attributes:true,attributeFilter:['class']});
 }
 if(typeof ResizeObserver==='function'&&one('main'))new ResizeObserver(invalidate).observe(one('main'));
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
  if(modal()||panelOpen())return;
  opener=e?.currentTarget||dock;hidden=false;stopTimers();resetGame();previousFigure=figure();
  panel.classList.remove('oph-left');
  panel.hidden=false;document.body.classList.add('oph-chat-open');
  openers().forEach(b=>b.setAttribute('aria-expanded','true'));
  show('none');change('CONVERSATION');
  panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
  for(const node of [one('header'),one('main'),one('footer')])if(node){node.dataset.ophWasInert=String(node.inert);node.inert=true}
  document.dispatchEvent(new CustomEvent('catedral:ophanim',{detail:{open:true}}));
  status.textContent='Guía científica · interactiva';
  one('#oph-pause').textContent=paused?'Reanudar paseo':'Pausar paseo';
  one('#oph-play').disabled=motionPaused();
  if(!topic){renderSuggestions(page!=='index'&&page!=='biblioteca'?[{text:'Explícame esta lectura',label:'Esta lectura'},{text:'Ponme un ejemplo',label:'Ejemplo'},{text:'¿Qué límites tiene?',label:'Límites'}]:OphConnector.suggest(null))}
  track.scrollTop=track.scrollHeight;(matchMedia('(pointer:coarse)').matches?one('#oph-close'):input).focus({preventScroll:true})
 }
 function close(focus=true){
  if(!panelOpen())return;
  panel.hidden=true;document.body.classList.remove('oph-chat-open');
  openers().forEach(b=>b.setAttribute('aria-expanded','false'));
  for(const node of [one('header'),one('main'),one('footer')])if(node&&'ophWasInert' in node.dataset){node.inert=node.dataset.ophWasInert==='true';delete node.dataset.ophWasInert}
  refresh();
  document.dispatchEvent(new CustomEvent('catedral:ophanim',{detail:{open:false}}));
  if(focus){
   const el=opener?.isConnected&&!opener.closest('[hidden],.oph-dormido')?opener:(mode==='home'?initial:mode==='fly'?one('#oph-travel'):dock);
   el?.focus({preventScroll:true})
  }
 }
 form.addEventListener('submit',e=>{e.preventDefault();send(input.value);input.value='';input.focus({preventScroll:true})});
 chips.addEventListener('click',e=>{const btn=e.target.closest('[data-oph-ask]');if(btn){send(btn.dataset.ophAsk)}});
 one('#oph-reset').onclick=resetConversation;
 initial?.addEventListener('click',open);
 for(const b of many('[data-oph-open]'))b.addEventListener('click',open);
 openers().forEach(b=>b.setAttribute('aria-expanded','false'));
 one('#oph-travel').addEventListener('click',open);dock.addEventListener('click',open);
 one('#oph-close').onclick=()=>close();
 one('#oph-pause').onclick=()=>{paused=!paused;stopTimers();status.textContent=paused?'Guía local · paseo en pausa':'Guía científica · interactiva';one('#oph-pause').textContent=paused?'Reanudar paseo':'Pausar paseo';one('#oph-play').disabled=motionPaused()};
 one('#oph-hide').onclick=()=>{hidden=true;close()};
 one('#oph-play').onclick=()=>{
  if(motionPaused())return;
  close(false);stopTimers();resetGame();dispersing=true;
  const host=mode==='fly'?fly:dock;host.classList.add('oph-flare');change('DISINTEGRATING');
  gameTimer=setTimeout(()=>{host.classList.remove('oph-flare');refresh(true);const next=mode==='fly'?fly:dock;next.classList.add('oph-flare','oph-rebuild');change('RECONSTRUCTING');
   gameTimer=setTimeout(()=>{resetGame();change('OBSERVING');schedule()},650);
  },440);
 };
 document.addEventListener('keydown',e=>{
  if(!panelOpen()||modal())return;
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Tab'){const els=focusEls(),first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}
 });
 // The guide waits on an edge; the pupil follows the cursor independently.
 fly.addEventListener('pointerenter',()=>clearTimeout(hopTimer));
 fly.addEventListener('pointerleave',schedule);
 fly.addEventListener('focusin',()=>clearTimeout(hopTimer));
 fly.addEventListener('focusout',schedule);
 refresh();
})();
