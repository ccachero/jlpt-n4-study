const assert=require('node:assert/strict'),E=require('./exam.js');
const bank=kind=>Array.from({length:40},(_,i)=>({id:kind+i,prompt:'q'+i,answer:'a',options:['a','b','c','d']}));
const list=Array.from({length:12},(_,i)=>({title:'p'+i,body:'body',q:'q',a:['a','b','c','d'],ex:'ex'}));
const id=a=>a.slice(),x=E.create('full',bank,list,list.slice(0,10),id);
assert.deepEqual(x.sections.map(s=>s.questions.length),[30,37,10]);assert.deepEqual(x.sections.map(s=>s.minutes),[25,55,35]);
assert(E.start(x,0));assert(E.answer(x,'a',100));assert(E.move(x,1,100));assert(E.answer(x,'b',100));assert.equal(E.remaining(x,1000),1499);assert(E.expire(x,25*60000));assert.equal(x.phase,'between');assert.equal(x.section,1);assert(!E.answer(x,'a',25*60000));assert(E.start(x,2000000));assert(E.finish(x));assert(E.start(x,3000000));assert(E.answer(x,'a',3000000));assert(E.finish(x));assert.equal(x.phase,'done');assert.deepEqual(E.results(x).map(r=>[r.correct,r.unanswered]),[[1,28],[0,37],[1,9]]);
const q=E.create('quick',bank,list,list,id);assert.deepEqual(q.sections.map(s=>s.minutes),[5,10,5]);assert.deepEqual(q.sections.map(s=>s.questions.length),[10,10,5]);
console.log('PASS: mock question counts, timers, section locking, answer changes, unanswered scoring and quick mode.');
