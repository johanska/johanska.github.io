(()=>{"use strict";
 const root=document.querySelector('[data-news-view]');if(!root)return;
 const category=document.getElementById('en-category'),count=document.getElementById('en-count'),empty=document.getElementById('en-empty');
 const sort=(a,b)=>b.date.localeCompare(a.date)||b.level-a.level;
 const allowedLink=v=>typeof v==='string'&&/^[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/i.test(v);
 const allowedImage=v=>typeof v==='string'&&/^[a-z0-9-]+\.(?:webp|png|jpe?g|svg)$/i.test(v);
 function node(tag,className,value){const e=document.createElement(tag);if(className)e.className=className;if(value!==undefined)e.textContent=String(value);return e}
 function card(n,featured){
   const a=node('a','en-card level-'+n.level+(featured?' en-feature':''));a.href=n.link;a.dataset.category=n.category;
   if(allowedImage(n.image)){const box=node('div','en-image'),img=node('img');img.src=n.image;img.alt=n.alt||'';img.loading='lazy';img.decoding='async';img.width=1500;img.height=844;box.append(img);a.append(box)}
   const c=node('div','en-copy'),meta=node('div','en-meta'),time=node('time','',new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(n.date+'T12:00:00Z')));time.dateTime=n.date;
   meta.append(time,node('span','',n.category),node('span','en-level','Relevancia '+n.level+'/4'));c.append(meta,node('h3','',n.title));
   if(n.subtitle)c.append(node('p','en-subtitle',n.subtitle));
   c.append(node('p','en-state',n.state),node('p','en-description',n.description));const evidence=node('p','en-evidence');evidence.append(node('strong','','Evidencia: '),document.createTextNode(n.evidence));c.append(evidence,node('span','en-link','Explorar →'));a.append(c);return a;
 }
 function filter(){if(!category)return;let visible=0;for(const a of root.querySelectorAll('[data-category]')){a.hidden=Boolean(category.value&&a.dataset.category!==category.value);if(!a.hidden)visible++}if(count)count.textContent=visible+' '+(visible===1?'novedad':'novedades');if(empty)empty.hidden=visible!==0}
 category?.addEventListener('change',filter);
 // Static fallback remains if fetch is blocked or JSON unavailable.
 fetch('novedades.json').then(r=>{if(!r.ok)throw Error('novedades');return r.json()}).then(data=>{
   const all=data.noticias.filter(n=>n&&typeof n.id==='string'&&typeof n.title==='string'&&typeof n.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(n.date)&&[1,2,3,4].includes(n.level)&&allowedLink(n.link)&&typeof n.state==='string'&&typeof n.evidence==='string').sort(sort);
   if(!all.length)return;
   if(category){const existing=new Set([...category.options].map(o=>o.value));for(const cat of new Set(all.map(n=>n.category))){if(!existing.has(cat)){const o=node('option','',cat);o.value=cat;category.append(o)}}}
   const featured=[...all].sort((a,b)=>b.level-a.level||b.date.localeCompare(a.date))[0];
   const shown=root.dataset.newsView==='featured'?[featured]:all;
   root.replaceChildren(...shown.map(n=>card(n,n.id===featured.id)));filter();
 }).catch(()=>filter());
})();
