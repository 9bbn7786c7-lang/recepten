const V="recepten-v11";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // Supabase en fonts: niet aanraken
  e.respondWith(fetch(e.request).then(res=>{const c=res.clone();caches.open(V).then(ch=>ch.put(e.request,c));return res})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
