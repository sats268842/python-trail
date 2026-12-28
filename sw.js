// Network first, so a new upload appears at once. The cache is used only when offline.
const CACHE='python-trail'
const FILES=['./','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 const key=r.mode==='navigate'?'./':r
 e.respondWith(fetch(r).then(res=>{
  if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
  return res
 }).catch(async()=>await caches.match(key)||Response.error()))
})
