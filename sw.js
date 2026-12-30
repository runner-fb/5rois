const key='cinq-rois-2.7.0';
const files=['./','./index.html','./manifest.json?v=270','./icon-192.png?v=270','./icon-512.png?v=270','./icon-512-maskable.png?v=270','./home.png?v=2'];
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith('cinq-rois-')&&k!==key) await caches.delete(k);
 await self.clients.claim();
})());
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(key);
 if(e.request.mode==='navigate'){
 try{const r=await fetch(e.request,{cache:"no-store"});if(r.ok)return r}catch{}
 return c.match('./index.html')
 }
 return await c.match(e.request)||fetch(e.request)
 })())
};
