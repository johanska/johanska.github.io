(()=>{"use strict";
 const buttons=[...document.querySelectorAll('[data-hero]')], science=document.getElementById('hero-science'),technology=document.getElementById('hero-technology');
 if(!buttons.length||!science||!technology)return;
 function view(mode){
   const tech=mode==='technology';
   science.hidden=tech;technology.hidden=!tech;
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.hero===mode));
   // Existing gallery uses its own intersection observer; tell it about layout changes.
   window.dispatchEvent(new Event('resize'));
 }
 buttons.forEach(b=>b.addEventListener('click',()=>view(b.dataset.hero)));
 const requested=new URLSearchParams(location.search).get('portada');
 if(requested==='tecnologia')view('technology');
})();
