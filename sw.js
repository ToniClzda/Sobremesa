const C='sobremesa-3';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./palabras.js'])));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(k=>Promise.all(k.filter(x=>x.startsWith('sobremesa')&&x!==C).map(x=>caches.delete(x))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const mine=u.origin===location.origin||u.hostname.startsWith('fonts.g');
  if(e.request.method!=='GET'||!mine)return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:u.origin===location.origin}))
  );
});
