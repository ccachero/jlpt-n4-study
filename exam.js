/* Original N4 practice exams. Raw scores are not official JLPT scaled scores. */
(function(root){
'use strict';
const specs=[
 {id:'vocabulary',title:'Vocabulary & kanji',minutes:25,quickMinutes:5},
 {id:'grammar-reading',title:'Grammar & reading',minutes:55,quickMinutes:10},
 {id:'listening',title:'Listening',minutes:35,quickMinutes:5}
];
function pickUnique(pool,n,shuffle){const seen=new Set();return shuffle(pool).filter(q=>{const k=q.id||q.prompt;if(seen.has(k))return false;seen.add(k);return true}).slice(0,n)}
function create(mode,bank,reading,listening,shuffle){
 const quick=mode==='quick';
 const questions=(list,prefix)=>list.map((p,i)=>({passageId:prefix+i,prompt:p.q,body:p.body,title:p.title,answer:p.a[0],options:shuffle(p.a),ex:p.ex,...(prefix==='l'?{audio:'l'+i}:{})}));
 const groups=[
 shuffle(pickUnique(bank('vocab'),quick?7:20,shuffle).concat(pickUnique(bank('kanji'),quick?3:10,shuffle))),
 pickUnique(bank('grammar'),quick?7:25,shuffle).concat(shuffle(questions(reading,'r')).slice(0,quick?3:12)),
 shuffle(questions(listening,'l')).slice(0,quick?5:10)
 ];
 return {mode,sections:specs.map((s,i)=>({...s,minutes:quick?s.quickMinutes:s.minutes,questions:groups[i]})),section:0,index:0,answers:[{},{},{}],phase:'ready',deadline:null,played:{},recorded:false};
}
function current(ex){return ex.sections[ex.section]}
function start(ex,now=Date.now()){if(!['ready','between'].includes(ex.phase))return false;ex.phase='active';ex.index=0;ex.deadline=now+current(ex).minutes*60000;return true}
function remaining(ex,now=Date.now()){return ex.phase==='active'?Math.max(0,Math.ceil((ex.deadline-now)/1000)):0}
function finish(ex){if(ex.phase!=='active')return false;ex.phase=ex.section===ex.sections.length-1?'done':'between';ex.deadline=null;if(ex.phase==='between')ex.section++;return true}
function expire(ex,now=Date.now()){return ex.phase==='active'&&now>=ex.deadline?finish(ex):false}
function answer(ex,choice,now=Date.now()){if(expire(ex,now)||ex.phase!=='active')return false;const q=current(ex).questions[ex.index];if(!q?.options.includes(choice))return false;ex.answers[ex.section][ex.index]=choice;return true}
function move(ex,index,now=Date.now()){if(expire(ex,now)||ex.phase!=='active'||!Number.isInteger(index)||index<0||index>=current(ex).questions.length)return false;ex.index=index;return true}
function results(ex){return ex.sections.map((s,i)=>{const items=s.questions.map((q,j)=>({...q,chosen:ex.answers[i][j]??null,correct:ex.answers[i][j]===q.answer}));return {title:s.title,id:s.id,total:items.length,correct:items.filter(q=>q.correct).length,unanswered:items.filter(q=>q.chosen===null).length,items}})}
const api={specs,create,current,start,remaining,finish,expire,answer,move,results};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.N4Exam=api;
})(typeof window!=='undefined'?window:this);
