/* Geometry for a bounded, local guide. All coordinates are viewport CSS pixels. */
const OphSpace=(()=>{
 const pad=(r,w,h,gap)=>({l:r.left-w-gap,r:r.right+gap,t:r.top-h-gap,b:r.bottom+gap});
 const contains=(p,r)=>p.x>r.l&&p.x<r.r&&p.y>r.t&&p.y<r.b;
 function crosses(a,b,r){
  // Segment against an expanded rectangle; reject touching the interior.
  let lo=0,hi=1;
  for(const [x,v,m,M] of [[a.x,b.x-a.x,r.l,r.r],[a.y,b.y-a.y,r.t,r.b]]){
   if(Math.abs(v)<1e-8){if(x<=m||x>=M)return false;continue}
   const u=(m-x)/v,z=(M-x)/v;
   lo=Math.max(lo,Math.min(u,z));hi=Math.min(hi,Math.max(u,z));if(lo>=hi)return false
  }
  return lo<hi
 }
 function region(width,height,top,w,h,rects,gap=7){
  const bounds={l:5,r:width-w-5,t:top+5,b:height-h-6};
  const blocks=rects.map(r=>pad(r,w,h,gap));
  const free=p=>p&&p.x>=bounds.l&&p.x<=bounds.r&&p.y>=bounds.t&&p.y<=bounds.b&&!blocks.some(r=>contains(p,r));
  const line=(a,b)=>free(a)&&free(b)&&!blocks.some(r=>crosses(a,b,r));
  const points=[];
  if(bounds.b<bounds.t||bounds.r<bounds.l)return {free,line,points,path:()=>null};
  const add=(x,y)=>{const p={x,y};if(free(p)&&!points.some(a=>Math.abs(a.x-x)<3&&Math.abs(a.y-y)<3))points.push(p)};
  const mid=(bounds.t+bounds.b)/2;
  for(const x of [bounds.l,bounds.r,(bounds.l+bounds.r)/2])
   for(const y of [bounds.t,bounds.b,mid,bounds.t+(bounds.b-bounds.t)*.24,bounds.t+(bounds.b-bounds.t)*.76])add(x,y);
  // Explore additional gaps, including the space between visible cards.
  for(let y=bounds.t;y<=bounds.b;y+=68)for(let x=bounds.l;x<=bounds.r;x+=Math.max(58,w))add(x,y);
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function path(a,b){
   if(line(a,b))return [b];
   const options=points.filter(p=>line(a,p)&&line(p,b)).sort((p,q)=>distance(a,p)+distance(p,b)-distance(a,q)-distance(q,b));
   return options.length?[options[0],b]:null
  }
  return {free,line,points,path}
 }
 return {region,crosses}
})();
