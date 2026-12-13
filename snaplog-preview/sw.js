/* Isolated SnapLog preview service worker. Does not delete production caches. */
const CACHE='fta-snaplog-preview-v1';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(cache){
    return cache.add('../vendor/tesseract/tesseract.min.js').catch(function(){});
  }));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(key){
      return key.indexOf('fta-snaplog-preview-')===0 && key!==CACHE;
    }).map(function(key){return caches.delete(key);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request, url=new URL(req.url);
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(res){
      var copy=res.clone();caches.open(CACHE).then(function(cache){cache.put(req,copy);});return res;
    }).catch(function(){return caches.match(req);}));
    return;
  }
  if(url.origin===self.location.origin && url.pathname.indexOf('/vendor/tesseract/')!==-1){
    e.respondWith(caches.match(req).then(function(hit){
      return hit||fetch(req).then(function(res){
        if(res.ok){var copy=res.clone();caches.open(CACHE).then(function(cache){cache.put(req,copy);});}
        return res;
      });
    }));
    return;
  }
  if(url.origin===self.location.origin && /\\.(js|css|png|jpg|jpeg|svg|ico|woff2?|webmanifest)$/.test(url.pathname)){
    e.respondWith(fetch(req).then(function(res){
      if(res.ok){var copy=res.clone();caches.open(CACHE).then(function(cache){cache.put(req,copy);});}
      return res;
    }).catch(function(){return caches.match(req);}));
    return;
  }
  e.respondWith(fetch(req));
});
