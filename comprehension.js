/* Original multi-question N4 comprehension lessons. Existing recording IDs are permanent. */
(function(root){
'use strict';
const q=(prompt,answer,wrong,ex)=>({prompt,answer,options:[answer,...wrong],ex});
const readings=[
 {title:'Community centre classes',type:'Information search',body:'市民センターでは一月から日本語教室を開きます。火曜日は午前十時から十一時半まで、土曜日は午後二時から三時半までです。どちらの教室も一回五百円ですが、初めての人は無料です。参加したい人は、教室が始まる日の三日前までに電話で申し込んでください。教科書はセンターで借りることができます。',questions:[
 q('初めて参加する人はいくら払いますか。','無料',['五百円','千円','三百円'],'初めての人は無料 means the first session is free.'),
 q('平日の午前中に行きたい人はいつ行きますか。','火曜日',['土曜日','日曜日','木曜日'],'Tuesday is the weekday morning session.'),
 q('参加するために何をしなければなりませんか。','三日前までに電話で申し込む',['当日に教科書を買う','センターで毎日勉強する','教室の後で電話する'],'The deadline is three days before class begins.')]},
 {title:'A delayed commute',type:'Narrative',body:'今朝、会社へ行く途中で電車が止まってしまいました。駅員さんは、電車がまた動くまで一時間ぐらいかかると言いました。私は会社に電話してから、駅前のバス停へ行きました。バスはとても混んでいましたが、いつもより三十分遅く会社に着くことができました。明日は念のため少し早く家を出ようと思います。',questions:[
 q('電車が止まった後、まず何をしましたか。','会社に電話した',['駅で一時間待った','会社まで歩いた','家に帰った'],'電話してから indicates the call came before going to the bus stop.'),
 q('会社にはいつもよりどのくらい遅く着きましたか。','三十分',['一時間','十分','二時間'],'The estimated train delay is one hour, but the actual arrival delay is 30 minutes.'),
 q('明日はどうするつもりですか。','早く家を出る',['会社を休む','バスを運転する','電話を買う'],'念のため means just in case.')]},
 {title:'A coworker’s message',type:'Practical communication',body:'佐藤さんへ。今日の午後、取引先の人が三時に来る予定です。会議室は二階のA室を予約してあります。資料は私が作りましたが、まだ印刷していません。五人分と予備の二人分を用意しておいてください。私は昼休みに駅までお客様を迎えに行きます。何か分からないことがあったら、携帯に連絡してください。田中',questions:[
 q('佐藤さんは資料を何人分用意しますか。','七人分',['五人分','二人分','六人分'],'Five attendees plus two spare sets equals seven.'),
 q('田中さんは昼休みに何をしますか。','駅へお客様を迎えに行く',['資料を印刷する','会議室を掃除する','家に帰る'],'迎えに行く means go to meet/pick up someone.'),
 q('会議室について正しいものはどれですか。','もう予約してある',['まだ予約していない','一階にある','三時半から使う'],'予約してあります indicates preparation is already done.')]},
 {title:'Choosing a delivery time',type:'Information search',body:'荷物のお届け時間は、午前九時から十二時、午後二時から四時、午後六時から八時の中から選ぶことができます。時間を変えたい場合は、届ける日の前日の午後七時までにインターネットで手続きをしてください。それより後は、電話でご相談ください。日曜日も配達しますが、夜の時間は選ぶことができません。',questions:[
 q('日曜日に選べる時間はどれですか。','午後二時から四時',['午後六時から八時','午後八時から十時','午前七時から八時'],'Evening delivery is unavailable on Sunday.'),
 q('時間をインターネットで変えるにはいつまでですか。','前日の午後七時まで',['当日の午前九時まで','前日の午後八時まで','一週間前まで'],'前日の午後七時まで is the previous day at 7 pm.'),
 q('その時間を過ぎたらどうしますか。','電話で相談する',['荷物を捨てる','店に行く','何もしない'],'それより後は電話でご相談ください gives the alternate method.')]},
 {title:'A weekend hiking plan',type:'Inference and sequence',body:'日曜日に友達と山へ行くことになりました。朝八時に駅に集まって、八時二十分のバスに乗ります。山の上には店がないので、昼ご飯と飲み物を持っていく必要があります。雨が少しなら予定どおり行きますが、強い雨の場合は駅の近くの美術館に行くことにしました。土曜日の夜、友達から連絡が来る予定です。',questions:[
 q('何を持っていく必要がありますか。','昼ご飯と飲み物',['美術館の切符','駅の地図だけ','新しい靴だけ'],'The mountain has no shops, so food and drinks are necessary.'),
 q('強い雨の場合はどうしますか。','美術館へ行く',['必ず山へ行く','駅で一日待つ','土曜日に山へ行く'],'強い雨の場合 introduces the alternative plan.'),
 q('集合時間は何時ですか。','八時',['八時二十分','九時','七時半'],'They meet at 8; the bus leaves at 8:20.')]},
 {title:'Learning after work',type:'Main idea and reasoning',body:'日本に来たばかりのころは、会社で日本語を聞いてもほとんど分かりませんでした。毎日教科書を読むだけでは、会話が上手にならないと思いました。それで、昼休みに同僚と短い会話をしたり、帰りの電車で日本語の放送を聞いたりするようにしました。今は前より話せるようになりましたが、難しい言葉はまだ苦手です。これからも少しずつ続けたいです。',questions:[
 q('この人はなぜ勉強の方法を変えましたか。','教科書を読むだけでは会話が上手にならないと思ったから',['教科書がなくなったから','会社を辞めたから','日本語が全部分かるから'],'The speaker wanted to improve conversation, not only textbook knowledge.'),
 q('新しく始めたことは何ですか。','同僚と話したり放送を聞いたりすること',['電車に乗らないこと','毎日映画を見ること','日本語を話さないこと'],'たり…たりする gives examples of the new routine.'),
 q('今の日本語について正しいものはどれですか。','前より話せるが難しい言葉は苦手だ',['何も分からない','難しい言葉も全部得意だ','もう勉強をやめた'],'前より indicates improvement; まだ苦手 indicates a remaining weakness.')]}
];
// Each of the 10 existing recordings receives two new questions plus its original one.
const extras=[
 [q('店員はコーヒーについて何を聞きましたか。','ホットかアイスか',['値段はいくらか','砂糖があるか','何杯ほしいか'],'The server asks ホットですか、アイスですか.'),q('注文の内容について正しいものはどれですか。','飲み物と食べ物を注文した',['飲み物だけを注文した','食べ物だけを注文した','まだ何も注文していない'],'The order includes both coffee and a sandwich.')],
 [q('初めに出た時間は何時ですか。','九時',['十時','十一時','八時'],'Nine is the first proposed time, not the agreed time.'),q('九時にしなかった理由は何ですか。','女の人には早すぎるから',['駅が閉まっているから','男の人は仕事だから','電車がないから'],'九時はちょっと早いです is a polite refusal.')],
 [q('女の人はできればいつ出してほしいですか。','今日中',['明日の夜','来週','明日の午後'],'The preference is today, although tomorrow morning is permitted.'),q('明日の朝に出してもいいですか。','はい、午前中なら大丈夫です。',['いいえ、今日中だけです。','いいえ、来週まで待ちます。','はい、夜でも大丈夫です。'],'午前中までで大丈夫です indicates the deadline.')],
 [q('もうすぐ着く駅はどこですか。','大宮',['川越','東京','池袋'],'The announcement names Ōmiya twice.'),q('降りるとき、何に気をつけますか。','忘れ物',['切符の値段','次の電車の色','駅の名前'],'お忘れ物のないように means be careful not to leave belongings.')],
 [q('いつから痛いですか。','昨日から',['今日の昼から','先週から','明日から'],'昨日から means since yesterday.'),q('今朝は熱がありましたか。','いいえ、ありませんでした。',['はい、ありました。','まだ分かりません。','とても高い熱でした。'],'今朝は熱がありませんでした is a negative past statement.')],
 [q('最初に見せてもらった靴はどうでしたか。','少し小さかった',['少し大きかった','高すぎた','色が悪かった'],'少し小さいです states the size problem.'),q('店員は最後に何をしましたか。','別の靴をすすめた',['店を閉めた','お金を返した','靴を修理した'],'こちらをどうぞ after asking for a larger size indicates another option.')],
 [q('最初に会う場所として出たのはどこですか。','西口',['東口','北口','南口'],'The initial proposal is the west exit.'),q('なぜ西口にしませんか。','工事中だから',['遠すぎるから','雨が降っているから','店がないから'],'工事中 means under construction.')],
 [q('初めの配達予定はいつでしたか。','明日の午前中',['今日の午後','明日の夜','来週'],'The initial delivery is tomorrow morning.'),q('女の人が午前中に受け取れない理由は何ですか。','仕事があるから',['旅行に行くから','荷物をいらないから','寝ているから'],'午前中は仕事があります gives the reason.')],
 [q('お客さんが選んだ定食はどちらですか。','魚の定食',['肉の定食','野菜の定食','何も選ばなかった'],'魚の定食をお願いします specifies the fish set meal.'),q('ご飯について何をお願いしましたか。','量を少なくすること',['量を多くすること','持ち帰ること','食事を取り消すこと'],'少なめ means a smaller-than-usual portion.')],
 [q('会議には何人来ますか。','十人',['十二人','二人','八人'],'Ten people attend, even though more copies are requested.'),q('資料をいつ印刷してほしいですか。','今日',['明日','来週','会議の後'],'今日印刷してくれませんか is a request to print today.')]
];
function lessons(listening){return readings.map((r,i)=>({...r,id:'ar'+i,kind:'reading'})).concat(listening.slice(0,extras.length).map((r,i)=>({id:'al'+i,kind:'listening',title:r.title,type:'Details and intention',body:r.body,audio:'l'+i,questions:[q(r.q,r.a[0],r.a.slice(1),r.ex),...extras[i]]})))}
function session(lesson,mode,shuffle){return {lesson,mode,questions:lesson.questions.map(q=>({...q,options:shuffle(q.options)})),answers:{},plays:0,speed:1,done:false,recorded:false,started:Date.now()}}
function answer(s,index,choice){if(s.done||!s.questions[index]?.options.includes(choice))return false;s.answers[index]=choice;return true}
function score(s){return {total:s.questions.length,correct:s.questions.filter((q,i)=>s.answers[i]===q.answer).length,unanswered:s.questions.filter((_,i)=>s.answers[i]===undefined).length}}
function canPlay(s){return s.lesson.kind==='listening'&&(s.done||s.mode!=='challenge'||s.plays===0)}
const api={lessons,session,answer,score,canPlay};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.N4Comprehension=api;
})(typeof window!=='undefined'?window:this);
