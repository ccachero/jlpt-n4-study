const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const elements=new Map();const dom=s=>{if(!elements.has(s))elements.set(s,{innerHTML:'',dataset:{},value:'',insertAdjacentHTML(){},classList:{toggle(){}}});return elements.get(s)};
let played=[],lastPlayer=null;
class MockAudio {
 constructor(src){this.src=src;this.events={};this.playbackRate=1;this.preservesPitch=false;lastPlayer=this}
 addEventListener(type,cb){this.events[type]=cb}
 play(){played.push(this.src);this.events.playing?.();return Promise.resolve()}
 pause(){this.paused=true}
 removeAttribute(name){if(name==='src')this.src=''}
 load(){}
}
const memory=new Map();const sandbox={console,Audio:MockAudio,document:{querySelector:dom,documentElement:{dataset:{}},addEventListener(){}},window:{addEventListener(){},scrollTo(){}},location:{hash:''},history:{pushState(_a,_b,hash){sandbox.location.hash=hash}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},alert(){},confirm(){return true}};
vm.createContext(sandbox);for(const f of fs.readdirSync(path.join(__dirname,"audio")).filter(f=>/^pack-.*\.js$/.test(f)))vm.runInContext(fs.readFileSync(path.join(__dirname,"audio",f),"utf8"),sandbox);for(const f of ['data.js','adaptive.js','exam.js','exam-ui.js','comprehension.js','comprehension-ui.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),sandbox,{filename:f});
const run=s=>vm.runInContext(s,sandbox);assert.match(dom('#main').innerHTML,/Make Japanese a habit/);assert.equal(run('grammar.length'),100);assert.equal(run('vocab.length'),400);assert.equal(run('kanji.length'),150);assert.equal(run('new Set(all.map(c=>c.id)).size'),650);
assert.equal(run('all.filter(due).length'),650);run('rate(all[0],true)');assert.equal(run('due(all[0])'),false);assert.equal(run('seen(all[0])'),true);run('rate(all[0],false)');assert.equal(run('state.cards[all[0].id].step'),0);assert.equal(run('streak()'),1);assert(memory.has('nihongo-n4-v1'));
assert.equal(run('["mixed","grammar","vocab","kanji"].every(k=>bank(k).every(q=>q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.answer)))'),true);
run('load("grammar");filters.grammar="ながら";listItems()');assert.match(dom('#results').innerHTML,/2 items/);run('load("vocab");category="交通";listItems()');assert.match(dom('#results').innerHTML,/60 items/);run('beginReview("all")');assert.equal(run('session.deck.length'),20);run('session.flip=true;render()');assert.match(dom('#main').innerHTML,/Know it/);
run('load("quiz");beginQuiz("mixed")');assert.equal(run('session.deck.length'),10);assert.equal(run('reading.concat(listening).every(p=>p.a.length===4&&new Set(p.a).size===4)'),true);
run('playAudio("v0")');assert.equal(played.at(-1),'audio/v0.mp3');assert.equal(lastPlayer.playbackRate,0.75);assert.equal(lastPlayer.preservesPitch,true);assert.match(dom('#audio-status').textContent,/Playing Japanese/);
run('playAudio("v0")');assert.equal(lastPlayer.paused,true);assert.equal(dom('#audio-status').hidden,true);
run('playAudio("l0")');assert.equal(played.at(-1),'audio/l0.mp3');lastPlayer.events.error();assert.match(dom('#audio-status').textContent,/could not play/);
assert.equal(run('activeAudio'),null);
const audioManifest=JSON.parse(fs.readFileSync(path.join(__dirname,'audio/manifest.json'),'utf8'));
assert.equal(audioManifest.length,660);
assert.equal(new Set(audioManifest.map(a=>a.id)).size,660);
const packed=sandbox.window.N4AudioClips;assert.equal(Object.keys(packed).length,408);
assert.equal(audioManifest.every(a=>a.bytes>500&&a.length>0&&(packed[a.id]?Buffer.from(packed[a.id].split(',')[1],'base64').length:fs.statSync(path.join(__dirname,'audio',a.id+'.mp3')).size)===a.bytes),true);
run('playAudio("v399")');assert.match(played.at(-1),/^data:audio\/mpeg;base64,/);assert.equal(lastPlayer.playbackRate,0.75);run('setAudioSpeed(0.5)');assert.equal(lastPlayer.playbackRate,0.5);assert.equal(memory.get('nihongo-n4-audio-speed'),'0.5');assert.equal(run('readAudioSpeed()'),0.5);assert.equal(run('setAudioSpeed(2)'),false);run('stopAudio()');
const crypto=require('node:crypto');for(const [name,n,hash] of [
 ['grammar',48,'ec80b2a0ef1e9ae39d5f173a5fa05e2a1fb4630aa902c6e91ea7a5176a509865'],
 ['vocab',120,'fe9aaa5cd186398f392978ce8dc1f440813c952c5d35125cd9f8b1786437900e'],
 ['kanji',80,'cb25e17b7a24bf5c2be5519de8fab526b7671a122e2a5c4bbbc15a151b4f4335'],
 ['reading',6,'62de596fe944d4525b39b949b487cb3a6c4ad2fdd7d2c23658d34c7bd222c81f'],
 ['listening',4,'7cbcc56253a53cbacc5254df804b10fe4c2ef011e9a2e6b1f2f4a36326391f16']
])assert.equal(crypto.createHash('sha256').update(JSON.stringify(run(name+'.slice(0,'+n+')'))).digest('hex'),hash,name+' original IDs');
console.log('PASS: 650 unique study cards; valid quiz answer sets; search, category filter, review scheduling, local persistence and rendering logic.');
const guestBefore=memory.get('nihongo-n4-v1');let captured;
sandbox.window.N4Study.account(true,{cards:{},days:{},passages:{},attempts:0,correct:0},s=>{captured=JSON.parse(JSON.stringify(s))});
assert.equal(run('accountMode'),true);assert.equal(run('all.filter(seen).length'),0);
run('rate(all[1],true)');assert.equal(captured.cards[run('all[1].id')].step,1);
assert.equal(memory.get('nihongo-n4-v1'),guestBefore);
sandbox.window.N4Study.account(false);assert.equal(run('all.filter(seen).length'),1);
run('load("progress")');assert.match(dom('#main').innerHTML,/sync-panel/);
assert.match(dom('#sync-panel').innerHTML,/Sign in with Google/);
console.log('PASS: account/guest separation, account change capture and cloud sync panel.');

// Exercise the real exam UI and record a completed mock only once.
run('load("exam")');assert.match(dom('#main').innerHTML,/Timed mock exams/);
run('examAction("exam-new-quick");examAction("exam-start")');assert.match(dom('#main').innerHTML,/Remaining time/);
run('examAction("exam-answer-0")');assert.equal(run('Object.keys(mockExam.answers[0]).length'),1);
const beforeExam=run('state.attempts');
run('examAction("exam-submit");examAction("exam-start");examAction("exam-submit");examAction("exam-start");examAction("exam-submit")');
assert.match(dom('#main').innerHTML,/Mock exam results/);assert.equal(run('state.attempts'),beforeExam+25);run('render();recordMock()');assert.equal(run('state.attempts'),beforeExam+25);
console.log('PASS: exam UI transitions and exactly-once score recording.');

run('load("comprehension")');assert.match(dom('#main').innerHTML,/Comprehension lab/);
run('compAction("comp-open-ar0")');assert.match(dom('#main').innerHTML,/市民センター/);
const beforeComp=run('state.attempts');
run('comprehension.questions.forEach((q,i)=>Comp.answer(comprehension,i,q.answer));compAction("comp-submit")');
assert.equal(run('state.attempts'),beforeComp+3);assert.equal(run('state.passages.ar0'),true);assert.match(dom('#main').innerHTML,/Lesson mastered/);
run('compAction("comp-submit")');assert.equal(run('state.attempts'),beforeComp+3);
run('compAction("comp-open-al0");compAction("comp-mode-challenge");compAction("comp-play")');assert.equal(run('comprehension.plays'),1);assert.equal(run('Comp.canPlay(comprehension)'),false);assert.equal(played.at(-1),'audio/l0.mp3');assert.equal(lastPlayer.playbackRate,1);
run('setAudioSpeed(1.25)');assert.equal(lastPlayer.playbackRate,1);
run('stopAudio();compAction("comp-open-al1");compAction("comp-play")');assert.equal(lastPlayer.playbackRate,1.25);
run('compSpeed(0.75)');assert.equal(lastPlayer.playbackRate,0.75);assert.equal(dom('#global-speed').value,'0.75');
run('load("exam");clearExam();examAction("exam-new-quick");examAction("exam-start");examAction("exam-submit");examAction("exam-start");examAction("exam-submit");examAction("exam-start");examAction("exam-audio")');
assert.equal(lastPlayer.playbackRate,1);run('setAudioSpeed(0.5)');assert.equal(lastPlayer.playbackRate,1);run('stopAudio();clearExam()');
console.log('PASS: global preference, pitch preservation, live playback speed, exam and challenge locks, packed audio.');
console.log('PASS: comprehension UI, challenge replay, completion and exactly-once score recording.');
