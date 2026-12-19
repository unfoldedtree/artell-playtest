const root=self.registration.scope, key="artell-playtest-v1"
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(["192.png","512.png","app.webmanifest"].map(path=>new Request(new URL(path,root),{cache:"no-cache"})))
 if(!await cache.match(root)){
  const page=await fetch(root,{cache:'no-cache'})
  if(page.ok)await cache.put(root,page)
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))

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
   // Revalidate the canonical game even for invite links. Keep room data in the client URL.
   const cache=await caches.open(key)
   const saved=await cache.match(root)
   let current
   try{
    const info=await fetch(root+'release.json?t='+Date.now(),{cache:'no-store'})
    if(info.ok)current=(await info.json()).version
   }catch{}
   if(current&&saved&&saved.headers.get('X-Artell-Release')===current)return saved
   const res=await fetch(root+'?releaseCheck='+Date.now(),{cache:"no-store"})
   if(res.ok&&res.headers.get("content-type")?.includes("text/html")){
    const copy=res.clone()
    write=(async()=>{
     // Only stamp the cache after checking the build in the HTML itself.
     const reader=copy.clone().body.getReader()
     let head=''
     try{
      while(head.length<1024){
       const {value,done}=await reader.read()
       if(done)break
       head+=new TextDecoder().decode(value.subarray(0,1024))
      }
     }finally{reader.cancel().catch(()=>{})}
     const version=head.match(/name="artell-release" content="([a-f0-9]{16})"/)?.[1]
     const headers=new Headers(copy.headers)
     headers.delete('content-length');headers.delete('content-encoding')
     if(version)headers.set('X-Artell-Release',version)
     await cache.put(root,new Response(copy.body,{headers}))
    })().catch(()=>{})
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
