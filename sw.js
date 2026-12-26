/* Scoped, versioned static cache. Never cache Firebase requests or account data. */
'use strict';
const PREFIX='nihongo-n4-study:', SHELL=PREFIX+'shell-1.5.1', AUDIO=PREFIX+'audio-v1';
const SCOPE=self.registration.scope;
const url=p=>new URL(p,SCOPE).href;
const syncVersion='?v=1.5.1';
const PACKS=Array.from({length:35},(_,i)=>'audio/pack-'+String(i+1).padStart(2,'0')+'.js');
const CORE=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable.png','icons/apple-touch-icon.png',
 ...['style.css','data.js','adaptive.js','exam.js','exam-ui.js','comprehension.js','comprehension-ui.js','app.js','sync-core.js','cloud-sync.js','pwa.js'].map(f=>f+syncVersion),...PACKS].map(url);
const LEGACY=Object.entries({g:48,v:120,k:80,l:4}).flatMap(([prefix,count])=>Array.from({length:count},(_,i)=>url('audio/'+prefix+i+'.mp3')));
const coreSet=new Set(CORE),audioSet=new Set(LEGACY);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL);
 try{await cache.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))}catch(e){await caches.delete(SHELL);throw e}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX+'shell-')&&key!==SHELL)await caches.delete(key);
 await self.clients.claim();
})()));
async function fullAudio(req){
 const cache=await caches.open(AUDIO),cached=await cache.match(req.url);
 if(cached){const range=req.headers.get('range');return range?rangeResponse(cached,range):cached}
 return fetch(req);
}
async function rangeResponse(response,range){
 const bytes=await response.arrayBuffer(),n=bytes.byteLength,m=/^bytes=(\d*)-(\d*)$/.exec(range);
 let start,end;
 if(m&&m[1]){start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),n-1):n-1}
 else if(m&&m[2]&&Number(m[2])>0){start=Math.max(0,n-Number(m[2]));end=n-1}
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':response.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+n,'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const u=new URL(req.url);if(!u.href.startsWith(SCOPE))return;
 if(req.mode==='navigate'&&(u.pathname===new URL(SCOPE).pathname||u.pathname===new URL('index.html',SCOPE).pathname)){
  event.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(url('index.html'))||fetch(req)})());return;
 }
 if(coreSet.has(req.url)){event.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(req)||fetch(req)})());return}
 if(audioSet.has(req.url))event.respondWith(fullAudio(req));
});
async function counts(){
 const shell=await caches.open(SHELL),audio=await caches.open(AUDIO);
 const [core,clips]=await Promise.all([shell.keys(),audio.keys()]);
 const ck=new Set(core.map(r=>r.url)),ak=new Set(clips.map(r=>r.url));
 return {type:'status',shellReady:CORE.every(u=>ck.has(u)),audioCount:LEGACY.filter(u=>ak.has(u)).length,audioTotal:LEGACY.length};
}
let download=null;
async function downloadAudio(report){
 if(download){await download;report({...await counts(),type:'complete'});return}
 download=(async()=>{
  const cache=await caches.open(AUDIO);let failures=0;
  for(let i=0;i<LEGACY.length;i+=8){
   await Promise.all(LEGACY.slice(i,i+8).map(async u=>{
    if(await cache.match(u))return;
    try{const response=await fetch(new Request(u,{cache:'reload'}));if(!response.ok||response.status!==200)throw Error('audio');await cache.put(u,response)}catch{failures++}
   }));report({...await counts(),type:'progress'});
  }
  report({...await counts(),type:'complete',failures});
 })();
 try{await download}finally{download=null}
}
self.addEventListener('message',event=>{
 const port=event.ports[0],report=msg=>port?.postMessage(msg);
 if(event.data?.type==='STATUS')event.waitUntil(counts().then(report).catch(()=>report({type:'error'})));
 else if(event.data?.type==='DOWNLOAD_AUDIO')event.waitUntil(downloadAudio(report).catch(()=>report({type:'error'})));
 else if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();
});
