const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const elements=new Map();const dom=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',dataset:{},value:'',insertAdjacentHTML(){},classList:{toggle(){}}});return elements.get(s)};
let played=[],lastPlayer=null;
class MockAudio {
 constructor(src){this.src=src;this.events={};lastPlayer=this}
 addEventListener(type,cb){this.events[type]=cb}
 play(){played.push(this.src);this.events.playing?.();return Promise.resolve()}
 pause(){this.paused=true}
 removeAttribute(name){if(name==='src')this.src=''}
 load(){}
}
const memory=new Map();const sandbox={console,Audio:MockAudio,document:{querySelector:dom,documentElement:{dataset:{}},addEventListener(){}},window:{addEventListener(){},scrollTo(){}},location:{hash:''},history:{pushState(_a,_b,hash){sandbox.location.hash=hash}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},alert(){},confirm(){return true}};
vm.createContext(sandbox);for(const f of ['data.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),sandbox,{filename:f});
const run=s=>vm.runInContext(s,sandbox);assert.match(dom('#main').innerHTML,/Make Japanese a habit/);assert.equal(run('grammar.length'),48);assert.equal(run('vocab.length'),120);assert.equal(run('kanji.length'),80);assert.equal(run('new Set(all.map(c=>c.id)).size'),248);
assert.equal(run('all.filter(due).length'),248);run('rate(all[0],true)');assert.equal(run('due(all[0])'),false);assert.equal(run('seen(all[0])'),true);run('rate(all[0],false)');assert.equal(run('state.cards[all[0].id].step'),0);assert.equal(run('streak()'),1);assert(memory.has('nihongo-n4-v1'));
assert.equal(run('["mixed","grammar","vocab","kanji"].every(k=>bank(k).every(q=>q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.answer)))'),true);
run('load("grammar");filters.grammar="ながら";listItems()');assert.match(dom('#results').innerHTML,/1 items/);run('load("vocab");category="交通";listItems()');assert.match(dom('#results').innerHTML,/20 items/);run('beginReview("all")');assert.equal(run('session.deck.length'),20);run('session.flip=true;render()');assert.match(dom('#main').innerHTML,/Know it/);
run('load("quiz");beginQuiz("mixed")');assert.equal(run('session.deck.length'),10);assert.equal(run('reading.concat(listening).every(p=>p.a.length===4&&new Set(p.a).size===4)'),true);
run('playAudio("v0")');assert.equal(played.at(-1),'audio/v0.mp3');assert.match(dom('#audio-status').textContent,/Playing Japanese/);
run('playAudio("v0")');assert.equal(lastPlayer.paused,true);assert.equal(dom('#audio-status').hidden,true);
run('playAudio("l0")');assert.equal(played.at(-1),'audio/l0.mp3');lastPlayer.events.error();assert.match(dom('#audio-status').textContent,/could not play/);
assert.equal(run('activeAudio'),null);
const audioManifest=JSON.parse(fs.readFileSync(path.join(__dirname,'audio/manifest.json'),'utf8'));
assert.equal(audioManifest.length,252);
assert.equal(new Set(audioManifest.map(a=>a.id)).size,252);
assert.equal(audioManifest.every(a=>a.bytes>500&&a.length>0&&fs.statSync(path.join(__dirname,'audio',a.id+'.mp3')).size===a.bytes),true);
console.log('PASS: 248 unique study cards; valid quiz answer sets; search, category filter, review scheduling, local persistence and rendering logic.');
const guestBefore=memory.get('nihongo-n4-v1');let captured;
sandbox.window.N4Study.account(true,{cards:{},days:{},passages:{},attempts:0,correct:0},s=>{captured=JSON.parse(JSON.stringify(s))});
assert.equal(run('accountMode'),true);assert.equal(run('all.filter(seen).length'),0);
run('rate(all[1],true)');assert.equal(captured.cards[run('all[1].id')].step,1);
assert.equal(memory.get('nihongo-n4-v1'),guestBefore);
sandbox.window.N4Study.account(false);assert.equal(run('all.filter(seen).length'),1);
run('load("progress")');assert.match(dom('#main').innerHTML,/sync-panel/);
assert.match(dom('#sync-panel').innerHTML,/Sign in with Google/);
console.log('PASS: account/guest separation, account change capture and cloud sync panel.');
