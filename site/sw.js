const root=self.registration.scope, key="artell-playtest-v1"
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(["192.png","512.png","app.webmanifest", "./"].map(path=>new Request(new URL(path,root),{cache:"no-cache"})))
})()))
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()))
self.addEventListener("fetch",e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=="GET")return
 if(req.mode!=="navigate"){
  if(["192.png","512.png","app.webmanifest"].some(x=>url.href===root+x))
   e.respondWith(fetch(req).catch(()=>caches.match(req,{cacheName:key})))
  return
 }
 if(url.origin+url.pathname!==root&&url.origin+url.pathname!==root+"index.html")return
 let write
 const response=(async()=>{
  try{
   const res=await fetch(req,{cache:"no-cache"})
   if(res.ok&&res.headers.get("content-type")?.includes("text/html")){
    const copy=res.clone()
    write=caches.open(key).then(c=>c.put(root,copy)).catch(()=>{})
    return res
   }
   return (await caches.match(root,{cacheName:key}))||res
  }catch(err){
   const saved=await caches.match(root,{cacheName:key})
   if(saved)return saved
   throw err
  }
 })()
 e.respondWith(response)
 e.waitUntil(response.then(()=>write))
})
