/* Exam view integrates with the existing study data and audio player. */
let mockExam=null;
const Exam=window.N4Exam;
function clearExam(){mockExam=null}
function examTime(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function recordMock(){
 if(!mockExam||mockExam.phase!=='done'||mockExam.recorded)return;
 mockExam.recorded=true;
 for(const section of Exam.results(mockExam))for(const q of section.items){
  state.attempts++;if(q.correct)state.correct++;
  if(q.chosen!==null&&q.id&&byId[q.id])rate(byId[q.id],q.correct,true,false);
  if(q.correct&&q.passageId)state.passages[q.passageId]=true;
 }
 activity();
}
function examView(){
 if(!mockExam)return head('Timed mock exams','Practice under time pressure using original N4-level questions.')+'<div class="grid"><section class="card"><h2>Quick mock</h2><div class="score exam-score">20 min</div><p>10 vocabulary / kanji · 10 grammar / reading · 5 listening</p>'+button('Start quick mock','exam-new-quick','primary full')+'</section><section class="card"><h2>Full-timing mock</h2><div class="score exam-score">115 min</div><p>30 vocabulary / kanji · 37 grammar / reading · 10 listening</p>'+button('Start full-timing mock','exam-new-full','primary full')+'</section></div><section class="card exam-notes"><h2>What to expect</h2><p>Full-timing sections: 25, 55 and 35 minutes, following <a href="https://www.jlpt.jp/e/guideline/testsections.html" target="_blank" rel="noopener">JLPT N4 section durations</a>. Our question counts and formats differ from the actual exam. Listening uses one playback per question, not official test audio.</p><p>Answers are hidden until the mock ends. The timer continues if you leave this tab; refreshing or closing the page loses the unfinished mock. Completed answers update study progress. Raw percentages do not predict your official JLPT score or pass status.</p></section>';
 const x=mockExam,s=Exam.current(x);
 if(x.phase==='ready'||x.phase==='between')return head(x.phase==='ready'?'Ready to begin?':'Section complete','Section '+(x.section+1)+' of '+x.sections.length)+'<div class="card study-wrap"><h2>'+esc(s.title)+'</h2><p>'+s.questions.length+' questions · '+s.minutes+' minutes</p><p class="notice">The timer starts when you begin. Questions may be skipped and revisited within this section. Listening allows one playback per question. Finished sections are locked.</p>'+button('Begin section','exam-start','primary')+' '+button('Cancel mock','exam-cancel','ghost')+'</div>';
 if(x.phase==='done'){
  recordMock();const rows=Exam.results(x),total=rows.reduce((a,r)=>a+r.total,0),correct=rows.reduce((a,r)=>a+r.correct,0);
  return head('Mock exam results','Raw practice score — not an official scaled JLPT result.')+'<section class="card center"><div class="score">'+Math.round(correct/total*100)+'%</div><p>'+correct+' / '+total+' correct</p></section><div class="exam-notes grid">'+rows.map(r=>'<section class="card"><h2>'+esc(r.title)+'</h2><p><strong>'+r.correct+' / '+r.total+'</strong> · '+r.unanswered+' unanswered</p>'+bar(r.correct,r.total)+'</section>').join('')+'</div><section class="card exam-notes"><h2>Review your answers</h2>'+rows.map(r=>'<details><summary>'+esc(r.title)+' — '+(r.total-r.correct)+' to review</summary>'+r.items.map((q,i)=>'<article class="exam-review"><h3>'+ (i+1)+'. '+jp(q.prompt)+'</h3><p>Your answer: '+esc(q.chosen??'Unanswered')+'</p><p>Correct: '+esc(q.answer)+'</p><p>'+esc(q.ex)+'</p>'+(q.body?'<p class="reading-body" lang="ja">'+esc(q.body)+'</p>':'')+(q.audio?button('▶ Listen again','say-'+q.audio):'')+'</article>').join('')+'</details>').join('')+'</section><div class="row exam-notes">'+button('New mock','exam-cancel','primary')+button('Review mistakes','mistakes')+'</div>';
 }
 const q=s.questions[x.index],selected=x.answers[x.section][x.index];
 return head(s.title,'Section '+(x.section+1)+' of '+x.sections.length)+'<div class="card exam-timer"><div><span class="muted">Remaining time</span><strong id="exam-clock" role="timer">'+examTime(Exam.remaining(x))+'</strong></div><div><span class="muted">Answered</span><strong>'+Object.keys(x.answers[x.section]).length+' / '+s.questions.length+'</strong></div></div><div class="card exam-notes"><div class="row space"><span class="tag">Question '+(x.index+1)+' / '+s.questions.length+'</span>'+button('Submit section','exam-submit','ghost')+'</div>'+(q.audio?'<p class="notice">Listen once at normal speed (1×), then answer. No transcript until results.</p><button class="primary" data-action="exam-audio" '+(x.played[x.section+':'+x.index]?'disabled':'')+'>▶ '+(x.played[x.section+':'+x.index]?'Audio played':'Play recording')+'</button>':q.body?'<p class="reading-body" lang="ja">'+esc(q.body)+'</p>':'')+'<div class="question" lang="ja">'+esc(q.prompt)+'</div><div class="options">'+q.options.map((a,i)=>'<button class="option '+(a===selected?'chosen':'')+'" aria-pressed="'+(a===selected)+'" data-action="exam-answer-'+i+'">'+String.fromCharCode(65+i)+'. '+esc(a)+'</button>').join('')+'</div><div class="row space exam-notes"><button data-action="exam-prev" '+(!x.index?'disabled':'')+'>← Previous</button><button data-action="exam-next" '+(x.index===s.questions.length-1?'disabled':'')+'>Next →</button></div><div class="exam-palette" aria-label="Question navigation">'+s.questions.map((_,i)=>'<button data-action="exam-jump-'+i+'" class="'+(x.answers[x.section][i]!==undefined?'answered ':'')+(i===x.index?'current':'')+'" aria-label="Question '+(i+1)+(x.answers[x.section][i]!==undefined?', answered':'')+'" '+(i===x.index?'aria-current="step"':'')+'>'+(i+1)+'</button>').join('')+'</div></div>';
}
function examTick(){
 if(!mockExam||mockExam.phase!=='active')return;
 if(Exam.expire(mockExam)){stopAudio();recordMock();if(page==='exam')render();return}
 if(page==='exam'){const clock=$('#exam-clock');if(clock)clock.textContent=examTime(Exam.remaining(mockExam))}
}
function examAction(a){
 if(!a.startsWith('exam-'))return false;
 if(a.startsWith('exam-new-')){mockExam=Exam.create(a.slice(9),bank,reading,listening,shuffle);render();return true}
 if(!mockExam)return true;
 if(a==='exam-cancel'){if(mockExam.phase==='done'||confirm('Discard this unfinished exam?')){stopAudio();clearExam();render()}return true}
 if(a==='exam-start'){Exam.start(mockExam);render();return true}
 if(mockExam.phase!=='active')return true;
 if(Exam.expire(mockExam)){stopAudio();recordMock();render();return true}
 const x=mockExam,q=Exam.current(x).questions[x.index];
 if(a==='exam-submit'){if(confirm('Submit this section? Unanswered questions count as incorrect.')){stopAudio();Exam.finish(x);recordMock();render()}}
 else if(a==='exam-audio'){const key=x.section+':'+x.index;if(q.audio&&!x.played[key]){x.played[key]=true;playAudio(q.audio,()=>{delete x.played[key];if(page==='exam'&&mockExam===x)render()},1);render()}}
 else if(a.startsWith('exam-answer-')){Exam.answer(x,q.options[Number(a.slice(12))]);render()}
 else {let i=a==='exam-prev'?x.index-1:a==='exam-next'?x.index+1:a.startsWith('exam-jump-')?Number(a.slice(10)):-1;if(Exam.move(x,i)){stopAudio();render()}}
 return true;
}
window.setInterval?.(examTick,1000);
