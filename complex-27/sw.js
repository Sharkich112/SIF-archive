
'use strict';
const CACHE='sif-complex27-pwa-cache-v1';
const BASE=new URL(self.registration.scope);
const HOME=new URL('index.html',BASE).href;
const META=new URL('.sif-offline-sync-state',BASE).href;
const CORE=['index.html','menu.js','mods.js','mods.css','transfer.css','evac.js','sound.js','day117.js','dayfront119.webp','dayside119.webp','daywall119.webp','dayrear119.webp','intro117.js','blast117.js','blast117.webp','cams117.webp','pa118.mp3','tech118.mp3','gas118.mp3','cut117.mp3','giggle86.mp3','run86.mp3','digits89.mp3','void87.webp','panel88.webp','panel90.webp','void90.webp','hush87.mp3','echo87.mp3','mission.js','manifest.webmanifest','pwa.css','pwa.js','pwa-icons/icon-192.png','pwa-icons/icon-512.png','pwa-icons/icon-maskable.png','images/office.jpg','images/office-sif.png','luxor.html','zuma.html'];
const REQUIRED=CORE.filter(p=>!['zuma.html'].includes(p));
const EXTRA=['images/complex-ambient.mp3','pwa-icons/SIF.ico'];
let running=null;
function inside(url){return url.origin===BASE.origin&&url.pathname.startsWith(BASE.pathname)}
function key(raw){const url=new URL(raw,BASE);if(url.pathname===BASE.pathname||url.pathname===BASE.pathname+'index.html')return HOME;url.search='';url.hash='';return url.href}
function usable(response){return response&&response.ok&&response.status===200&&response.type!=='opaque'&&response.type!=='opaqueredirect'}
async function get(url,opts={}){return fetch(url,{cache:'no-cache',...opts})}
async function remember(cache,request,response){if(usable(response)){try{await cache.put(key(typeof request==='string'?request:request.url),response.clone())}catch(_){/* quota or storage unavailable; keep the network response */}}}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(REQUIRED.map(async p=>{const url=new URL(p,BASE).href;const response=await get(url);if(!usable(response))throw Error('Missing local asset: '+p);await cache.put(key(url),response)}));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function rangeResponse(request,cached){
 if(!cached)return null;
 const range=request.headers.get('range');if(!range)return cached;
 const spec=/^bytes=(\d*)-(\d*)$/i.exec(range);if(!spec||(!spec[1]&&!spec[2]))return cached;
 const bytes=await cached.arrayBuffer(),length=bytes.byteLength;
 let start=spec[1]?Number(spec[1]):Math.max(0,length-Number(spec[2]));
 let end=spec[1]&&spec[2]?Math.min(Number(spec[2]),length-1):length-1;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=length||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+length,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
}
async function serve(event){
 const request=event.request;
 const cache=await caches.open(CACHE);
 const url=new URL(request.url);
 // Network first: always see the deployed version online, including unchanged URLs.
 try{
  const result=await get(request);
  if(result.status<500){
   if(!request.headers.has('range'))event.waitUntil(remember(cache,request,result));
   return result
  }
  const fallback=await cache.match(key(url.href));
  if(fallback)return rangeResponse(request,fallback);
  return result
 }catch(_){
  const fallback=await cache.match(key(url.href));
  if(fallback)return rangeResponse(request,fallback);
  if(request.mode==='navigate'&&(url.pathname===BASE.pathname||url.pathname===BASE.pathname+'index.html')){
   return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>СИФ — Нет связи</title><body style="background:#07141c;color:#aad5e0;font:18px monospace;padding:2rem"><h1>СИФ / НЕТ СВЯЗИ</h1><p>Локальная копия ещё не подготовлена. Откройте терминал при наличии интернета и дождитесь завершения синхронизации.</p><button onclick="location.reload()">Повторить подключение</button></body>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}})
  }
  return new Response('Архивный ресурс отсутствует в локальном кэше.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})
 }
}
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||!inside(url)||!['http:','https:'].includes(url.protocol))return;
 event.respondWith(serve(event));
});
function discover(text,base=HOME){
 const found=new Set();
 const accept=raw=>{
  if(!raw||raw.startsWith('#')||/^(?:data:|blob:|javascript:|mailto:)/i.test(raw))return;
  try{const u=new URL(raw,base);if(inside(u)&&/\.(?:png|jpe?g|webp|gif|svg|ico|mp3|wav|ogg|m4a|mp4|webm|woff2?|ttf|css|js|json|html|webmanifest|pdf|txt)$/i.test(u.pathname))found.add(key(u.href))}catch(_){}
 };
 // Index uses image and audio paths inside inline JavaScript as well as HTML and CSS.
 for(const m of text.matchAll(/(?:\b(?:src|href)\s*=\s*["']([^"'<>]+)["']|url\(\s*["']?([^)"'<>]+)["']?\s*\)|((?:images|assets|pwa-icons)\/[^"'<> \t\r\n\\)]+))/gi))accept((m[1]||m[2]||m[3]).trim());
 return found
}
async function broadcast(kind,data={}){const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of windows){if(inside(new URL(c.url)))c.postMessage({channel:'sif-pwa',kind,...data})}}
async function readState(cache){try{const r=await cache.match(META);return r?await r.json():null}catch(_){return null}}
async function sync(kind,manual){
 let cache;
 try{
  cache=await caches.open(CACHE);const cached=await cache.match(HOME),previous=cached?await cached.text():'';
  const indexResponse=await get(HOME);if(!usable(indexResponse))throw Error('Index not available');
  const html=await indexResponse.clone().text();
  const changed=!!previous&&html!==previous;
  const state=await readState(cache);
  if(kind==='check'&&!changed&&state?.complete){await broadcast('sync-current',{manual});return}
  const assets=new Set([...CORE,...EXTRA].map(p=>key(new URL(p,BASE).href)));
  for(const u of discover(html,HOME))assets.add(u);
  assets.delete(HOME);assets.delete(META);
  let entries=Array.from(assets),done=0,failed=0;
  await broadcast('sync-start',{manual,total:entries.length});
  // Sync every referenced file on installation / launch / reconnect; revalidate unchanged files through HTTP caching.
  for(let offset=0;offset<entries.length;offset+=4){
   await Promise.all(entries.slice(offset,offset+4).map(async url=>{
    try{const res=await get(url);if(!usable(res))throw Error('Unavailable');
     await cache.put(key(url),res);
    }catch(_){failed++}
    finally{done++;await broadcast('sync-progress',{manual,done,total:entries.length})}
   }));
  }
  // Keep the new HTML only after the asset pass; previously cached assets are not removed.
  await cache.put(HOME,indexResponse);
  await cache.put(META,new Response(JSON.stringify({complete:failed===0,updatedAt:Date.now(),count:done-failed}),{headers:{'Content-Type':'application/json'}}));
  await broadcast('sync-complete',{manual,changed,partial:failed>0,done,total:entries.length});
 }catch(_){await broadcast('sync-error',{manual})}
}
self.addEventListener('message',event=>{
 const data=event.data||{};if(data.type!=='SIF_SYNC'||!['check','full'].includes(data.kind))return;
 if(!running)running=sync(data.kind,!!data.manual).finally(()=>{running=null});
 event.waitUntil(running);
});

