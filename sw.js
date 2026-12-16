// Guarda todo para que siga andando sin internet
var V='cb-v29',FILES=['./','index.html','media/humo-hoja.webp','media/logo.webp','media/burger-hp.webp','media/burger-smoked.webp','media/burger-crispy.webp','media/burger-cheese.webp','media/burger-royale.webp','media/papas-solo.webp','media/pincelada.webp','media/papel.webp','media/papas-foco.webp','media/pinta.webp','media/sticker-artesanal.webp','media/highvoltage.ttf','media/keepcalm.ttf'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  var live=/\.json$/.test(u.pathname)||u.pathname.endsWith('/')||/index\.html$/.test(u.pathname);
  if(live){ // primero la red, si no hay, lo guardado
    e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(V).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}));
  }else{
    // imagenes y fuentes: se muestran las guardadas (rapido y sin internet) y en segundo plano se baja la version nueva, asi un archivo reemplazado se actualiza solo
    if(e.request.headers.has('range'))return;
    e.respondWith(caches.match(e.request).then(function(r){
      var net=fetch(e.request,{cache:'no-cache'}).then(function(n){
        if(n&&n.status===200){var c=n.clone();return caches.open(V).then(function(x){return x.put(e.request,c)}).then(function(){return n})}
        return n;
      }).catch(function(){return r});
      e.waitUntil(net.catch(function(){}));   // que la actualizacion en segundo plano termine aunque la pieza ya se haya mostrado
      return r||net;
    }));
  }
});
