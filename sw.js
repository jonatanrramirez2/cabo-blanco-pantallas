// Guarda todo para que siga andando sin internet. Primero se pide a la red; si no hay internet, se usa lo guardado.
var V='cb-v31',FILES=['./','index.html','media/humo-hoja.webp','media/logo.webp','media/burger-hp.webp','media/burger-smoked.webp','media/burger-crispy.webp','media/burger-cheese.webp','media/burger-royale.webp','media/papas-solo.webp','media/pincelada.webp','media/papel.webp','media/papas-foco.webp','media/pinta.webp','media/sticker-artesanal.webp','media/highvoltage.ttf','media/keepcalm.ttf'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return Promise.all(FILES.map(function(f){return c.add(f).catch(function(){})}))}));   // si un archivo falla, los demas igual se guardan
  self.skipWaiting();
});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){
  var q=e.request;
  if(q.method!=='GET'||q.headers.has('range'))return;
  var u=new URL(q.url);
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(q).then(function(r){
    if(r&&r.status===200){var c=r.clone();caches.open(V).then(function(x){return x.put(q,c)}).catch(function(){})}
    return r;
  }).catch(function(){
    return caches.match(q,{ignoreSearch:true}).then(function(m){return m||Response.error()});
  }));
});
