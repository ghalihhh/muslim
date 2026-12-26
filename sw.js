'use strict';
const scope=self.registration.scope;
const prefix='muslim-'+new URL(scope).pathname+'-';
const key=prefix+'1.0.0';
const files=['index.html','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/favicon.png'];
const urls=files.map(f=>new URL(f,scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(x=>x.startsWith(prefix)&&x!==key).map(x=>caches.delete(x)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const u=new URL(req.url);if(u.origin!==location.origin)return;
 const canonical=u.origin+u.pathname;
 if(req.mode==='navigate'&&[scope,urls[0]].includes(canonical)){
  e.respondWith((async()=>{
   const c=await caches.open(key);
   // Network-first navigation is deliberately not cached: releases are updated atomically by SW install.
   return await c.match(urls[0])||await fetch(req);
  })());return;
 }
 if(urls.includes(canonical))e.respondWith((async()=>{
   const c=await caches.open(key);return await c.match(canonical)||await fetch(req);
 })());
});
