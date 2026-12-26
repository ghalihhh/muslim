'use strict';
const scope=self.registration.scope;
const prefix='muslim-'+new URL(scope).pathname+'-';
const key=prefix+'1.7.0';
const files=['index.html','app.js','ux-v110.js','ux-v110.css','quran-v110.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/favicon.png','recitation-v120.js','reader-v120.css','PRIVACY.html','TERMS.html','agenda-v130.js','agenda-v130.css','knowledge-data-v140.js','knowledge-v140.js','knowledge-v140.css','events-v150.js','events-v150.css','prayer-v160.js','prayer-v160.css','audio/adzan.mp3','audio/adzan-subuh.mp3','quran-latin-v170.js','guide-v170.js','guide-v170.css'];
const urls=files.map(f=>new URL(f,scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key);
 try{
  await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
  const home=await c.match(urls[0]);
  if(!home||!(await home.clone().text()).includes('name="muslim-release" content="1.7.0"'))throw Error('Release mismatch');
 }catch(err){await caches.delete(key);throw err}
 // v1.0.0 had no update UI; activate once for migration, without forcing a page reload.
 if((await caches.keys()).includes(prefix+'1.0.0'))await self.skipWaiting();
})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(x=>x.startsWith(prefix)&&x!==key).map(x=>caches.delete(x)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const u=new URL(req.url);if(u.origin!==location.origin)return;
 const canonical=u.origin+u.pathname;
 const target=req.mode==='navigate'&&[scope,urls[0]].includes(canonical)?urls[0]:urls.includes(canonical)?canonical:null;
 if(target)e.respondWith((async()=>{
  const c=await caches.open(key);
  const cached=await c.match(target);if(!cached)return fetch(req);
  const range=req.headers?.get('range');
  if(!range||!target.endsWith('.mp3'))return cached;
  const data=await cached.arrayBuffer(),length=data.byteLength;
  const m=/^bytes=(\d*)-(\d*)$/.exec(range);
  const bad=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  if(!m||(!m[1]&&!m[2]))return bad();
  let start=m[1]?Number(m[1]):Math.max(0,length-Number(m[2]));
  let end=m[1]&&m[2]?Math.min(length-1,Number(m[2])):length-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=length||end<start)return bad();
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+length,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
 })());
});
