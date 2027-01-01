const C="salat-v1",CORE=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),own=u.origin===location.origin;if(!own&&u.hostname!=="cdn.jsdelivr.net")return;
const key=r.mode==="navigate"?"./":r,net=()=>fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x});
e.respondWith(own?net().catch(()=>caches.match(key)):caches.match(r).then(x=>x||net()))});
