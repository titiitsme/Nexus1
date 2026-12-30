const C='nexus';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icone.png?v=12'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const copie=r.clone();caches.open(C).then(c=>c.put(q,copie))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
