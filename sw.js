// يخلّي البرنامج يتثبّت كتطبيق ويفتح حتى من غير نت (البيانات بتتحفظ على الموبايل وبتترفع لما النت يرجع)
const C='naooma-v18',FILES=['index.html','c.html','config.js','manifest.json','c-manifest.json','icon-192.png','icon-512.png','logo.png'];
const LIB=['https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES).then(()=>Promise.all(LIB.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  // ملفات Firebase والخطوط: من الموبايل الأول علشان البرنامج يفتح من غير نت
  if(/^https:\/\/www\.gstatic\.com\/firebasejs\//.test(e.request.url)||/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
