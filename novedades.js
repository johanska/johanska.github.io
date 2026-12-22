(()=>{"use strict";
 const roots=[...document.querySelectorAll('[data-news-view]')];if(!roots.length)return;
 const category=document.getElementById('en-category'),count=document.getElementById('en-count'),empty=document.getElementById('en-empty');
 const sort=(a,b)=>b.date.localeCompare(a.date)||b.level-a.level;
 const allowedLink=v=>typeof v==='string'&&/^[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/i.test(v);
 const allowedImage=v=>typeof v==='string'&&/^(?:arte\/)?[a-z0-9-]+\.(?:webp|png|jpe?g|svg)$/i.test(v);
 const scope=new URLSearchParams(location.search).get('ambito')==='horizonte'?'horizonte':'investigacion';
 const active=roots.find(r=>r.dataset.newsView==='archive'&&r.dataset.newsScope===scope);
 function node(tag,className,value){const e=document.createElement(tag);if(className)e.className=className;if(value!==undefined)e.textContent=String(value);return e}
 function card(n,featured){
   const a=node('a','en-card level-'+n.level+(featured?' en-feature':''));a.href=n.link;a.dataset.category=n.category;
   if(allowedImage(n.image)){const box=node('div','en-image'),img=node('img');img.src=n.image;img.alt=n.alt||'';img.loading='lazy';img.decoding='async';img.width=1500;img.height=844;box.append(img);a.append(box)}
   const c=node('div','en-copy'),meta=node('div','en-meta'),time=node('time','',new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(n.date+'T12:00:00Z')));time.dateTime=n.date;
   meta.append(time,node('span','',n.category));c.append(meta,node('h3','',n.title));
   if(n.subtitle)c.append(node('p','en-subtitle',n.subtitle));
   c.append(node('p','en-state',n.state),node('p','en-description',n.description));const evidence=node('p','en-evidence');evidence.append(node('strong','','Evidencia: '),document.createTextNode(n.evidence));c.append(evidence,node('span','en-link','Explorar →'));a.append(c);return a;
 }
 function options(){if(!category||!active)return;const selected=category.value;category.replaceChildren(new Option('Todas las categorías',''));for(const cat of new Set([...active.querySelectorAll('[data-category]')].map(a=>a.dataset.category)))category.add(new Option(cat,cat));if([...category.options].some(o=>o.value===selected))category.value=selected}
 function filter(){if(!category||!active)return;let visible=0;for(const a of active.querySelectorAll('[data-category]')){a.hidden=Boolean(category.value&&a.dataset.category!==category.value);if(!a.hidden)visible++}if(count)count.textContent=visible+' '+(visible===1?'novedad':'novedades');if(empty)empty.hidden=visible!==0}
 if(active){
  for(const root of roots)if(root.dataset.newsView==='archive')root.hidden=root!==active;
  const science=document.getElementById('news-science'),tech=document.getElementById('news-tech');
  (scope==='horizonte'?science:tech)?.removeAttribute('aria-current');(scope==='horizonte'?tech:science)?.setAttribute('aria-current','page');
  if(scope==='horizonte'){const intro=document.getElementById('news-intro'),back=document.getElementById('news-back');if(intro)intro.textContent='Propuestas conceptuales y horizontes tecnológicos. No son resultados científicos acreditados.';if(back){back.href='index.html?portada=tecnologia#tech-novedades';back.textContent='‹ Horizonte tecnológico · Novedades'}}
  options();filter();
 }
 category?.addEventListener('change',filter);
 // Static scoped fallback remains if fetch is blocked or JSON unavailable.
 fetch('novedades.json').then(r=>{if(!r.ok)throw Error('novedades');return r.json()}).then(data=>{
   const all=data.noticias.filter(n=>n&&typeof n.id==='string'&&typeof n.title==='string'&&typeof n.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(n.date)&&[1,2,3,4].includes(n.level)&&allowedLink(n.link)&&typeof n.state==='string'&&typeof n.evidence==='string'&&['investigacion','horizonte'].includes(n.scope)).sort(sort);
   for(const root of roots){
     const entries=all.filter(n=>n.scope===root.dataset.newsScope);if(!entries.length)continue;
     // Chronological order first; editorial tint only breaks ties and changes presentation.
     const featured=entries[0],shown=root.dataset.newsView==='featured'?[featured]:entries;
     root.replaceChildren(...shown.map(n=>card(n,n.id===featured.id)));
   }
   options();filter();
 }).catch(()=>{options();filter()});
})();
