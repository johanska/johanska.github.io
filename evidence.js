(()=>{"use strict";
 const buttons=[...document.querySelectorAll('[data-hero]')],panels=[...document.querySelectorAll('[data-portal-mode]')];
 if(!buttons.length||!panels.length)return;
 function view(mode,updateUrl=false){
   for(const panel of panels) panel.hidden=panel.dataset.portalMode!==mode;
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.hero===mode));
   if(updateUrl){const url=new URL(location.href);if(mode==='technology')url.searchParams.set('portada','tecnologia');else url.searchParams.delete('portada');history.replaceState(null,'',url)}
   window.dispatchEvent(new Event('resize'));
 }
 buttons.forEach(b=>b.addEventListener('click',()=>view(b.dataset.hero,true)));
 document.querySelectorAll('[data-switch-mode]').forEach(a=>a.addEventListener('click',ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();view(a.dataset.switchMode,true);buttons.find(b=>b.dataset.hero===a.dataset.switchMode)?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})}));
 view(new URLSearchParams(location.search).get('portada')==='tecnologia'?'technology':'science');
 // Keep the entire educational gallery, distinguishing the finite model from the other figures.
 const name=document.querySelector('#hero-science .figureName'), context=document.getElementById('gallery-context');
 if(name&&context){const update=()=>{context.textContent=name.textContent.startsWith('Orden causal')?'Modelo finito ilustrativo':'Visualización matemática didáctica · no es un resultado propio'};new MutationObserver(update).observe(name,{childList:true,characterData:true,subtree:true});update()}
})();
