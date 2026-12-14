// keeps the GitHub page available without internet: network first, saved copy when offline
var CACHE = "loader-v1";
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.add("./"); }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if (r.ok){ var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); }
      return r;
    }).catch(function(){
      return caches.match(e.request, {ignoreSearch:true}).then(function(r){ return r || caches.match("./"); });
    })
  );
});
