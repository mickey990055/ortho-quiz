const V='ortho-0e7e5f44a8',F=['./','manifest.webmanifest','icon2-180.png','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ortho-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>(await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}))||fetch(r)))});
