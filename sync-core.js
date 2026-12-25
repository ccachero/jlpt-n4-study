/* Pure, deterministic event reducer. All events have stable IDs; replay is idempotent. */
(function(root){
'use strict';
const blank=()=>({cards:{},days:{},attempts:0,correct:0,passages:{}});
const clone=x=>JSON.parse(JSON.stringify(x));
const count=x=>Number.isSafeInteger(x)&&x>=0?x:0;
const cardId=k=>/^[gvk]\d{1,4}$/.test(k);
const passageId=k=>/^(?:[rl]|a[rl])\d{1,3}$/.test(k);
const dateId=k=>/^\d{4}-\d{2}-\d{2}$/.test(k);
const tally=(c,k)=>count(c?.[k]);
function cardCopy(c){const v={step:c.step,due:c.due};if('right' in c||'wrong' in c){v.right=tally(c,'right');v.wrong=tally(c,'wrong')}return v}
const validCard=c=>c&&Number.isInteger(c.step)&&c.step>=0&&c.step<=5&&Number.isFinite(c.due)&&c.due>=0;
function clean(s){
 const o=blank();
 for(const [k,v] of Object.entries(s?.cards||{}))if(cardId(k)&&validCard(v))o.cards[k]=cardCopy(v);
 for(const [k,v] of Object.entries(s?.days||{}))if(dateId(k)&&count(v))o.days[k]=v;
 for(const [k,v] of Object.entries(s?.passages||{}))if(passageId(k)&&v===true)o.passages[k]=true;
 o.attempts=count(s?.attempts);o.correct=Math.min(o.attempts,count(s?.correct));return o;
}
function diff(before,after,at=Date.now()){
 const a=clean(before),b=clean(after),e={v:1,at,legacy:false,cards:{},days:{},attempts:b.attempts-a.attempts,correct:b.correct-a.correct,passages:{}};
 // Account mode never replaces a backup; normal activity only increases counts.
 e.attempts=Math.max(0,e.attempts);e.correct=Math.max(0,Math.min(e.attempts,e.correct));
 for(const k of new Set([...Object.keys(a.cards),...Object.keys(b.cards)])){
  if(JSON.stringify(a.cards[k])!==JSON.stringify(b.cards[k])){
   const next=b.cards[k];if(!next)e.cards[k]=null;
   else {e.cards[k]=cardCopy(next);if('right' in next||'wrong' in next){e.cards[k].right=Math.max(0,tally(next,'right')-tally(a.cards[k],'right'));e.cards[k].wrong=Math.max(0,tally(next,'wrong')-tally(a.cards[k],'wrong'))}}
  }
 }
 for(const [k,n] of Object.entries(b.days))if(n>(a.days[k]||0))e.days[k]=n-(a.days[k]||0);
 for(const k of Object.keys(b.passages))if(!a.passages[k])e.passages[k]=true;
 return hasProgress(e)?e:null;
}
function hasProgress(s){return !!(s.attempts||s.correct||Object.keys(s.cards||{}).length||Object.keys(s.days||{}).length||Object.keys(s.passages||{}).length)}
function legacy(s){return {v:1,at:0,legacy:true,...clean(s)}}
function reduce(entries){
 const out=blank(), unique=new Map(entries);
 const seq=[...unique].filter(([,e])=>e?.v===1&&Number.isFinite(e.at)).sort(([a,e],[b,f])=>e.at-f.at||(a<b?-1:a>b?1:0));
 // Older guest backups may be copies of each other. Keep max legacy counts,
 // then add every independently recorded signed-in activity exactly once.
 for(const [,e] of seq.filter(([,e])=>e.legacy===true)){
  const s=clean(e);
  out.attempts=Math.max(out.attempts,s.attempts);out.correct=Math.max(out.correct,s.correct);
  for(const [k,n] of Object.entries(s.days))out.days[k]=Math.max(out.days[k]||0,n);
  for(const [k,c] of Object.entries(s.cards)){const prior=out.cards[k];const next=cardCopy(!prior||c.due>prior.due?c:prior);if('right' in c||'wrong' in c||prior&&('right' in prior||'wrong' in prior)){next.right=Math.max(tally(c,'right'),tally(prior,'right'));next.wrong=Math.max(tally(c,'wrong'),tally(prior,'wrong'))}out.cards[k]=next;}
  Object.assign(out.passages,s.passages);
 }
 for(const [,e] of seq.filter(([,e])=>e.legacy===false)){
  const s=clean(e);out.attempts+=s.attempts;out.correct+=s.correct;
  for(const [k,n] of Object.entries(s.days))out.days[k]=(out.days[k]||0)+n;
  for(const [k,v] of Object.entries(e.cards||{}))if(cardId(k)&&v===null)delete out.cards[k];else if(cardId(k)&&validCard(v)){const prior=out.cards[k],next=cardCopy(v);if('right' in v||'wrong' in v||prior&&('right' in prior||'wrong' in prior)){next.right=tally(prior,'right')+tally(v,'right');next.wrong=tally(prior,'wrong')+tally(v,'wrong')}out.cards[k]=next;}
  Object.assign(out.passages,s.passages);
 }
 return out;
}
const api={blank,clone,clean,diff,hasProgress,legacy,reduce};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.N4SyncCore=api;
})(typeof window!=='undefined'?window:this);
