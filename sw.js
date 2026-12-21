
const prefix='formiq-web-v1-',name=prefix+'3ebe5f224dff8d18'
const paths=["assets/AI-wq9fp8BS.js","assets/Nutrition-BveNKLM9.js","assets/Progress-BQ5IflMW.js","assets/Shopping-CnML85MU.js","assets/basket-Bw0AiCpl.js","assets/copy-DFo7FpGa.js","assets/index-Blto-z3m.js","assets/index-D4h1hM-0.css","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","branding/formiq-logo-dark.svg","branding/formiq-logo-horizontal.svg","branding/formiq-logo-light.svg","branding/formiq-logo-main.svg","branding/formiq-symbol.svg","branding/presentation.png","branding/welcome.svg","icons/apple-touch-icon.png","icons/favicon-16.png","icons/favicon-32.png","icons/favicon.ico","icons/favicon.svg","icons/icon-1024.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest"].map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(c=>c.addAll(paths.map(path=>new Request(path,{cache:'reload'}))))))
self.addEventListener('message',e=>{if(e.data==='update')e.waitUntil(self.skipWaiting())})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const item of await caches.keys())if(item.startsWith(prefix)&&item!==name)await caches.delete(item)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const url=new URL(req.url)
 url.hash=''
 if(req.mode==='navigate'&&url.pathname===new URL(self.registration.scope).pathname){url.pathname+='index.html';url.search=''}
 if(paths.includes(url.href))event.respondWith(caches.open(name).then(c=>c.match(url.href)).then(r=>r||fetch(req)))
})
