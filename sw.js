/* Offline shell only. No personal data is cached or synced by this worker. */
const CACHE='moy-home-shell-v0.5';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/apple-touch-icon.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('moy-home-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',clone));}return r;}).catch(()=>caches.match('./index.html')));return;}
const url=new URL(e.request.url);if(SHELL.some(p=>new URL(p,self.registration.scope).pathname===url.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));}});
