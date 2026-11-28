// v2.4.1: network-only; never cache authenticated data or stale app HTML.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<meta charset=utf-8><h2>인터넷 연결이 필요합니다.</h2><p>연결 후 다시 실행하세요.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));});
