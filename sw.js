const VERSION='1.8.1';
const PREFIX='rayman-royale-web-';const CACHE=PREFIX+VERSION;
const BASE=new URL('./',self.registration.scope);const INDEX=new URL('index.html',BASE).href;
const CORE=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE.map(p=>new Request(new URL(p,BASE),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='VERSION')event.ports[0]?.postMessage({version:VERSION});if(event.data?.type==='ACTIVATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==BASE.origin)return;const nav=req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL(INDEX).pathname);const asset=CORE.some(p=>u.pathname===new URL(p,BASE).pathname);if(!nav&&!asset)return;event.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(nav?INDEX:u.origin+u.pathname);return cached||fetch(req)})());});
