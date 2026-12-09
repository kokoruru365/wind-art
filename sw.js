// 처음 숨 쉰 날의 바람 · 아이패드 판 오프라인 저장
// 작품 파일은 기기에 담아 두고, 바람 기록(Open-Meteo)은 저장하지 않고 그대로 인터넷에서 받는다.
const V="fb-ipad-60";
const FILES=["./","./index.html","./app.js","./data.js","./essays.js","./admin.js","./qrcode.js","./artworks.js","./manifest.webmanifest","./icon-180.png","./icon-512.png"];
// 괘의 그림 사진(paintings/01.jpg ~ 64.jpg)도 있는 것만 담아 둠 (없는 번호는 건너뜀)
const PAINT=Array.from({length:64},(_,i)=>"./paintings/"+String(i+1).padStart(2,"0")+".jpg");
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>Promise.all(PAINT.map(p=>fetch(p).then(r=>r.ok?c.put(p,r):0).catch(()=>0)))))
  .then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  // 먼저 인터넷에서 새 파일을 받고, 안 되면 저장해 둔 파일
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./index.html"))));});
