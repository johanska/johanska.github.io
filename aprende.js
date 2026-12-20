(()=>{
 const q=document.querySelector('#edu-query'), clear=document.querySelector('#edu-clear'), result=document.querySelector('#edu-results'), empty=document.querySelector('#edu-empty');
 if(!q||!clear||!result||!empty)return;
 const disciplines=[...document.querySelectorAll('[data-discipline]')];
 const mods=disciplines.flatMap(d=>[...d.querySelectorAll('[data-module]')]);
 const normalize=value=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 const initialOpen=new Map(mods.map(m=>[m,m.open]));
 let filtering=false;
 function search(){
   const query=normalize(q.value);
   if(query&&!filtering){mods.forEach(m=>initialOpen.set(m,m.open));filtering=true}
   let found=0,modCount=0;
   disciplines.forEach(d=>{
     const title=normalize(d.querySelector('h2').textContent);let visible=0;
     d.querySelectorAll('[data-module]').forEach(m=>{
       const moduleMatch=normalize(m.querySelector('.edu-module-title').textContent+' '+title).includes(query);
       let n=0;
       m.querySelectorAll('[data-topic]').forEach(t=>{
         const matches=!query||moduleMatch||normalize(t.dataset.search).includes(query);
         t.hidden=!matches;if(matches)n++;
       });
       m.hidden=n===0;
       if(query)m.open=n>0;
       else if(filtering)m.open=initialOpen.get(m);
       visible+=n;found+=n;if(n)modCount++;
     });
     d.hidden=visible===0;
   });
   if(!query)filtering=false;
   empty.hidden=found>0;result.textContent=query?found+(found===1?' tema en ':' temas en ')+modCount+(modCount===1?' módulo.':' módulos.'):'';
 }
 function reveal(){
   if(!location.hash)return;
   let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
   const node=document.getElementById(id);if(!node)return;
   if(q.value){q.value='';search()}
   if(node.matches('[data-module]'))node.open=true;
   const parent=node.closest('[data-module]');if(parent)parent.open=true;
   if(parent||node.matches('[data-module],[data-discipline]'))requestAnimationFrame(()=>node.scrollIntoView({block:'start'}));
 }
 q.addEventListener('input',search);
 clear.addEventListener('click',()=>{q.value='';search();q.focus()});
 window.addEventListener('hashchange',reveal);
 search();reveal();
})();
