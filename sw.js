const CACHE_NAME='cubaconfiesa-v142';
const APP_SHELL=['./','./index.html','./manifest.json','./icon.svg'];
const SUPABASE_CLIENT='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL);
  try{const response=await fetch(SUPABASE_CLIENT,{mode:'cors',cache:'reload'});if(response.ok)await cache.put(SUPABASE_CLIENT,response);}catch(_){}
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('cubaconfiesa-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin==='https://'+ 'kuhsalbnknqeeiqeydtl.supabase.co')return;
 if(url.origin==='https://cdn.jsdelivr.net'&&url.href===SUPABASE_CLIENT){
  event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);const hit=await cache.match(request);if(hit)return hit;try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;}catch(_){return new Response('',{status:503,statusText:'Offline'});}})());return;
 }
 if(url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith((async()=>{try{const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put('./index.html',response.clone());}return response;}catch(_){return (await caches.match('./index.html'))||new Response('Sin conexión. Abre CubaConfiesa cuando recuperes Internet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());return;
 }
 if(APP_SHELL.includes(url.pathname.replace(self.location.pathname.replace(/[^/]*$/,''),'./'+url.pathname.split('/').pop()))||/\.(?:css|js|svg|png|webp|woff2?)$/i.test(url.pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);const hit=await cache.match(request);if(hit)return hit;try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;}catch(_){return new Response('',{status:503});}})());
 }
});