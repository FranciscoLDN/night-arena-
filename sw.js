const CACHE='night-arena-v7-alpha-strike';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','rafael.png','ayana.png','arena.png','bruno.png','mei.png','dante.png','sakura.png','viktor.png','amanhecer.png','logo.png','rafael-alt.png','ayana-alt.png','bruno-alt.png','mei-alt.png','dante-alt.png','sakura-alt.png','viktor-alt.png','crowd.png','stage-rafael.png','stage-ayana.png','stage-bruno.png','stage-mei.png','stage-dante.png','stage-sakura.png','stage-viktor.png','ending-rafael.jpg','ending-ayana.jpg','ending-bruno.jpg','ending-mei.jpg','ending-dante.jpg','ending-sakura.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;}).catch(()=>caches.match(e.request)));
});
