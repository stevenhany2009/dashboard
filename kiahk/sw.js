/* Kiahk tasbeha deck service worker */
const CACHE='kiahk-deck-v11';
const CACHE_PREFIX='kiahk-deck-';
const ASSETS=['./','./index.html','./fonts.css','./deck-1.js','./deck-2.js','./deck-3.js','./deck-4.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./ch-mark.svg'];
self.addEventListener('install',function(e){
 self.skipWaiting();
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS).catch(function(){});}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
 return Promise.all(keys.filter(function(k){return k.indexOf(CACHE_PREFIX)===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET') return;
 e.respondWith(fetch(e.request).then(function(r){
 var copy=r.clone();
 caches.open(CACHE).then(function(c){c.put(e.request,copy);}).catch(function(){});
 return r;
 }).catch(function(){
 return caches.match(e.request).then(function(m){return m||caches.match('./index.html');});
 }));
});
