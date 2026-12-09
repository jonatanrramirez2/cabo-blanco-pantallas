// Guarda todo para que siga andando sin internet
var V='cb-v12',FILES=['./','index.html','media/humo.mp4','media/logo.webp','media/img/burger-hp.webp','media/img/burger-smoked.webp','media/img/burger-crispy.webp','media/img/burger-cheese.webp','media/img/burger-royale.webp','media/img/papas-solo.webp','media/img/pincelada.webp','media/img/papel.webp','media/img/papas-foco.webp','media/img/pinta.webp','media/img/sticker-artesanal.webp','media/highvoltage.ttf','media/keepcalm.ttf'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  var live=/\.json$/.test(u.pathname)||u.pathname.endsWith('/')||/index\.html$/.test(u.pathname);
  if(live){ // primero la red, si no hay, lo guardado
    e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(V).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}));
  }else{
    e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){var c=n.clone();caches.open(V).then(function(x){x.put(e.request,c)});return n})}));
  }
});
