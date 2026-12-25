/* Transparent adaptive review, with stable card IDs and backward-compatible scheduling. */
(function(root){
'use strict';
const periods=[600000,86400000,3*86400000,7*86400000,14*86400000,30*86400000];
const valid=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const count=(card,key)=>valid(card?.[key]);
function schedule(prior,known,now=Date.now(),track=true){
 const step=known?Math.min((prior?.step||0)+1,5):0;
 return {step,due:now+periods[step],right:count(prior,'right')+(track&&known?1:0),wrong:count(prior,'wrong')+(track&&!known?1:0)};
}
function weak(record){return !!(record&&count(record,'wrong')>0&&(record.step<3||count(record,'right')<count(record,'wrong')))}
function weakness(record){if(!record)return 0;return (record.step===0?5:0)+(count(record,'wrong')/(count(record,'right')+count(record,'wrong')||1))*4}
function build(cards,records,now=Date.now(),size=20,mode='daily'){
 const fresh=cards.filter(c=>!records[c.id]);
 const studied=cards.filter(c=>records[c.id]);
 const compare=(a,b)=>weakness(records[b.id])-weakness(records[a.id])||records[a.id].due-records[b.id].due||a.id.localeCompare(b.id,undefined,{numeric:true});
 if(mode==='mistakes')return studied.filter(c=>weak(records[c.id])).sort(compare).slice(0,size);
 const due=studied.filter(c=>records[c.id].due<=now).sort(compare);
 // Reserve up to five slots for new cards to keep the curriculum moving.
 const newCount=Math.min(5,fresh.length,Math.max(0,size));
 const reviewCount=Math.min(due.length,size-newCount);
 const chosen=due.slice(0,reviewCount);
 const nextFresh=[];
 const groups=['g','v','k'];
 // Rotate through categories (when present) for a balanced introduction.
 const pools=groups.map(g=>fresh.filter(c=>c.id.startsWith(g)));
 while(nextFresh.length<size-chosen.length&&pools.some(p=>p.length)){
  for(const pool of pools)if(pool.length&&nextFresh.length<size-chosen.length)nextFresh.push(pool.shift());
 }
 return chosen.concat(nextFresh).concat(due.slice(reviewCount)).slice(0,size);
}
function summary(cards,records,now=Date.now()){
 const studied=cards.filter(c=>records[c.id]),weakCards=studied.filter(c=>weak(records[c.id]));
 const right=studied.reduce((n,c)=>n+count(records[c.id],'right'),0),wrong=studied.reduce((n,c)=>n+count(records[c.id],'wrong'),0);
 return {studied:studied.length,weak:weakCards.length,due:studied.filter(c=>records[c.id].due<=now).length,fresh:cards.length-studied.length,right,wrong,accuracy:right+wrong?Math.round(100*right/(right+wrong)):null};
}
const api={schedule,weak,weakness,build,summary};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.N4Adaptive=api;
})(typeof window!=='undefined'?window:this);
