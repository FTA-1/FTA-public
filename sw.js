/* FTA sw v5 — network-first pages and scripts; OCR assets cache only after user consent and first use. */
const CACHE='fta-v7';
const STATIC_EXT=/\.(js|css|png|jpg|jpeg|svg|ico|woff2?|webmanifest|traineddata)$/;
self.addEventListener('install',function(e){
  // Do not pre-download OCR runtime/model assets during app installation.
  // SnapLog requests explicit consent before the first OCR asset download.
  e.waitUntil(caches.open(CACHE));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  var url=new URL(req.url);
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(res){
      var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); return res;
    }).catch(function(){ return caches.match(req); }));
    return;
  }
  var isSameOrigin=url.origin===self.location.origin;
  if(isSameOrigin && url.pathname.indexOf('/vendor/tesseract/')!==-1){
    e.respondWith(caches.match(req).then(function(hit){
      return hit || fetch(req).then(function(res){
        if(res.ok){ var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); }
        return res;
      });
    }));
    return;
  }
  if(isSameOrigin && /\.js$/.test(url.pathname)){
    e.respondWith(fetch(req).then(function(res){
      if(res.ok){ var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); }
      return res;
    }).catch(function(){ return caches.match(req); }));
    return;
  }
  if(isSameOrigin && STATIC_EXT.test(url.pathname)){
    e.respondWith(caches.match(req).then(function(hit){
      return hit || fetch(req).then(function(res){
        var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); }); return res;
      });
    }));
    return;
  }
  e.respondWith(fetch(req));
});
