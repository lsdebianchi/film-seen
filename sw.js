// Posters only: a saved copy is always used first. The app itself is never cached here, so updates behave as before.
const NAME="posters-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=="GET"||url.origin!=="https://image.tmdb.org")return;
  e.respondWith((async()=>{
    const key=url.origin+url.pathname, cache=await caches.open(NAME), saved=await cache.match(key);
    if(saved)return saved;
    let res;
    try{res=await fetch(key,{mode:"cors",credentials:"omit"})}catch{return fetch(e.request)}
    if(res.ok)e.waitUntil(cache.put(key,res.clone()).catch(()=>{}));
    return res;
  })());
});
