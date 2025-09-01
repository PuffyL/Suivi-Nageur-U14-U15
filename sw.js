const CACHE_NAME='suivi-nageur-cache-v1';
const ASSETS=['./','./index.html','./styles.css','./script.js','./manifest.webmanifest'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE_NAME&&caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch',e=>{
  if(e.request.method==='POST')return;
  e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(res=>{
    const r=res.clone();
    caches.open(CACHE_NAME).then(c=>c.put(e.request,r));
    return res;
  })));
});
