const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const scope='https://example.github.io/jlpt-n4-study/',handlers={},cacheMap=new Map();
const key=x=>typeof x==='string'?x:x.url;
function cache(){const map=new Map();return {async addAll(requests){for(const req of requests)map.set(key(req),new Response('shell'))},async match(req){return map.get(key(req))?.clone()},async put(req,res){map.set(key(req),res.clone())},async keys(){return [...map.keys()].map(u=>new Request(u))}}}
const self={registration:{scope},clients:{async claim(){}},addEventListener:(n,f)=>handlers[n]=f,skipWaiting(){}};
let fetches=0;
const sandbox={self,URL,Request,Response,console,caches:{async open(n){if(!cacheMap.has(n))cacheMap.set(n,cache());return cacheMap.get(n)},async keys(){return [...cacheMap.keys()]},async delete(n){return cacheMap.delete(n)}},fetch:async()=>{fetches++;return new Response(new Uint8Array([0,1,2,3,4]),{headers:{'Content-Type':'audio/mpeg'}})}};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync('sw.js','utf8'),sandbox);
const run=s=>vm.runInContext(s,sandbox);
(async()=>{
 const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest'));assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');
 const core=run('CORE'),legacy=run('LEGACY');assert.equal(legacy.length,252);assert.equal(new Set(legacy).size,252);
 for(const u of [...core,...legacy])assert(fs.existsSync(new URL(u).pathname.replace('/jlpt-n4-study/','')),u);
 const html=fs.readFileSync('index.html','utf8');for(const [,src] of html.matchAll(/(?:src|href)="([^"#][^"]+)"/g)){if(src==='manifest.webmanifest'||/\.(js|css|png)(\?|$)/.test(src))assert(core.includes(new URL(src,scope).href),src)}
 await new Promise((resolve,reject)=>handlers.install({waitUntil:p=>p.then(resolve,reject)}));
 assert.equal((await run('counts()')).shellReady,true);assert.equal((await run('counts()')).audioCount,0);
 let answer;handlers.fetch({request:{url:scope,method:'GET',mode:'navigate'},respondWith:p=>answer=p});assert.equal(await (await answer).text(),'shell');assert.equal(fetches,0);
 let messages=[];await run('downloadAudio')(m=>messages.push(m));assert.equal(messages.at(-1).audioCount,252);assert.equal(messages.at(-1).failures,0);assert.equal(fetches,252);
 const partial=await run('fullAudio')(new Request(legacy[0],{headers:{Range:'bytes=1-3'}}));assert.equal(partial.status,206);assert.deepEqual([...new Uint8Array(await partial.arrayBuffer())],[1,2,3]);assert.equal(partial.headers.get('Content-Range'),'bytes 1-3/5');
 const bad=await run('fullAudio')(new Request(legacy[0],{headers:{Range:'bytes=6-'}}));assert.equal(bad.status,416);assert.equal(fetches,252);
 handlers.fetch({request:{url:'https://identitytoolkit.googleapis.com/v1/accounts',method:'GET',mode:'cors'},respondWith:()=>assert.fail('Firebase must not be cached')});
 console.log('PASS: scoped app shell, actual asset paths, install manifest, complete audio download, offline Range playback, no Firebase caching.');
})().catch(e=>{console.error(e);process.exitCode=1});
