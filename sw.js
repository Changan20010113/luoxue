/* 有网时永远先取最新的一页，顺手留一份；没网的时候用留下的那份，时钟照样能打开 */
const SHELF='luoxue';
const plain=u=>u.split(/[?#]/)[0];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    try{
      const a=await fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'});
      if(a.ok){const b=a.clone();e.waitUntil(caches.open(SHELF).then(s=>s.put(plain(r.url),b)))}
      return a;
    }catch(x){return await caches.match(plain(r.url))||Response.error()}
  })());
});
