const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),C=require('./comprehension.js');
const context=vm.createContext({});vm.runInContext(fs.readFileSync('data.js','utf8'),context);const listening=vm.runInContext('listening',context);
const lessons=C.lessons(listening);assert.equal(lessons.length,16);assert.equal(new Set(lessons.map(l=>l.id)).size,16);
for(const l of lessons){assert.equal(l.questions.length,3);for(const q of l.questions){assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.ex)}if(l.audio){const id=Number(l.audio.slice(1));assert.equal(l.body,listening[id].body);assert.equal(l.questions[0].answer,listening[id].a[0]);}}
const s=C.session(lessons[6],'challenge',x=>x.slice());assert(C.canPlay(s));s.plays++;assert(!C.canPlay(s));assert(C.answer(s,0,s.questions[0].answer));assert.deepEqual(C.score(s),{total:3,correct:1,unanswered:2});s.done=true;assert(!C.answer(s,1,s.questions[1].answer));assert(C.canPlay(s));
console.log('PASS: 16 comprehension lessons, 48 valid questions, recording alignment, challenge and scoring.');
