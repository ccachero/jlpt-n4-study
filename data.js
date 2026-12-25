// Original learning examples and a curated, non-official N4 study collection.
const grammar=[
["〜たい","Want to do","Verb ます-stem + たい","日本語をもっと話したいです。","I want to speak more Japanese.","食べます → 食べたい"],
["〜たことがある","Have done before","Verb た-form + ことがある","京都に行ったことがあります。","I have been to Kyoto.","行った + ことがある"],
["〜ながら","While doing","Verb ます-stem + ながら","音楽を聞きながら勉強します。","I study while listening to music.","Same subject performs both actions."],
["〜たり〜たりする","Do things like","Verb た-form + り","休みの日は映画を見たり、買い物をしたりします。","On days off I do things like watch movies and shop.","Non-exhaustive list of activities."],
["〜てしまう","Finish / regrettably do","Verb て-form + しまう","電車で財布を忘れてしまいました。","I unfortunately left my wallet on the train.","Can express completion or regret."],
["〜ておく","Do in advance","Verb て-form + おく","旅行の前にホテルを予約しておきます。","I will book a hotel before the trip.","Preparation for later."],
["〜てみる","Try doing","Verb て-form + みる","この料理を食べてみます。","I will try eating this dish.","Try an action to see the result."],
["〜てある","Something has been done","Transitive verb て-form + ある","窓が開けてあります。","The window has been opened (on purpose).","Focus on the resulting state."],
["〜ている","Ongoing action / state","Verb て-form + いる","今、駅で友達を待っています。","I'm waiting for a friend at the station.","Also describes states such as 知っている."],
["〜なければならない","Must do","Verb ない-form minus い + ければならない","明日早く起きなければなりません。","I must get up early tomorrow.","起きない → 起きなければならない"],
["〜なくてもいい","Need not do","Verb ない-form minus い + くてもいい","今日は会社に行かなくてもいいです。","I don't have to go to work today.","No obligation."],
["〜てもいい","May do","Verb て-form + もいい","ここで写真を撮ってもいいですか。","May I take pictures here?","Ask or grant permission."],
["〜てはいけない","Must not do","Verb て-form + はいけない","ここでたばこを吸ってはいけません。","You must not smoke here.","Prohibition."],
["〜ほうがいい","Had better","Verb た-form / ない-form + ほうがいい","早く寝たほうがいいですよ。","You should go to bed early.","Advice, not a command."],
["〜つもり","Intend to","Verb dictionary / ない-form + つもり","来年N4を受けるつもりです。","I intend to take N4 next year.","Personal intention."],
["〜予定","Scheduled to","Verb dictionary form + 予定 / noun + の予定","来週大阪に行く予定です。","I'm scheduled to go to Osaka next week.","A plan or schedule."],
["〜ことにする","Decide to","Verb dictionary / ない-form + ことにする","毎日漢字を練習することにしました。","I decided to practice kanji every day.","Decision by the subject."],
["〜ことになる","It is decided that","Verb dictionary / ない-form + ことになる","来月引っ越すことになりました。","It has been decided that I'll move next month.","Decision or circumstance, often external."],
["〜ようになる","Come to be able to / start","Verb dictionary / potential + ようになる","漢字が少し読めるようになりました。","I've become able to read a little kanji.","Change over time."],
["〜ようにする","Make an effort to","Verb dictionary / ない-form + ようにする","毎日日本語を読むようにしています。","I make an effort to read Japanese every day.","Habit or conscious effort."],
["〜そうだ","Looks like","Verb ます-stem / adjective stem + そうだ","雨が降りそうです。","It looks like it's going to rain.","Appearance; not hearsay."],
["〜そうだ（伝聞）","I hear that","Plain sentence + そうだ","明日は雨が降るそうです。","I hear that it will rain tomorrow.","Reported information; plain form."],
["〜らしい","Apparently / typical","Plain form + らしい","駅の近くに新しい店ができたらしいです。","Apparently a new shop opened near the station.","Information or inference."],
["〜かもしれない","Might","Plain form + かもしれない","電車が遅れるかもしれません。","The train might be late.","Possibility, uncertainty."],
["〜でしょう","Probably / right?","Plain form + でしょう","明日は晴れるでしょう。","It will probably be sunny tomorrow.","Prediction or confirmation."],
["〜すぎる","Too much","Verb ます-stem / adjective stem + すぎる","昨日食べすぎました。","I ate too much yesterday.","高い → 高すぎる"],
["〜やすい","Easy to do","Verb ます-stem + やすい","この本は読みやすいです。","This book is easy to read.","読みます → 読みやすい"],
["〜にくい","Hard to do","Verb ます-stem + にくい","この漢字は覚えにくいです。","This kanji is difficult to memorize.","覚えます → 覚えにくい"],
["〜たら","If / when","Verb た-form + ら","駅に着いたら、電話してください。","When you arrive at the station, call me.","Condition followed by result."],
["〜なら","If that's the case","Plain form / noun + なら","日本に行くなら、春がいいですよ。","If you're going to Japan, spring is good.","Based on a stated situation."],
["〜ば","If","Verb conditional form","時間があれば、行きます。","If I have time, I'll go.","ある → あれば"],
["〜と","Whenever / if","Verb dictionary / ない-form + と","このボタンを押すと、ドアが開きます。","When you press this button, the door opens.","Automatic or predictable result."],
["〜ために","In order to","Verb dictionary form / noun の + ために","日本で働くために、日本語を勉強しています。","I'm studying Japanese in order to work in Japan.","Purpose of an intentional action."],
["〜のに","Although","Plain form + のに (noun/な-adj + な)","雨が降っているのに、出かけました。","Although it was raining, I went out.","Unexpected contrast."],
["〜ので","Because","Plain form + ので (noun/な-adj + な)","電車が遅れたので、遅刻しました。","I was late because the train was delayed.","Reason, often softer than から."],
["〜までに","By (deadline)","Time + までに","金曜日までに宿題を出してください。","Please submit the homework by Friday.","Deadline, not duration."],
["〜間に","During / while","Verb ている / noun の + 間に","母が寝ている間に、掃除しました。","I cleaned while my mother was sleeping.","Action happens within an interval."],
["〜前に","Before","Verb dictionary / noun の + 前に","寝る前に歯を磨きます。","I brush my teeth before bed.","Use dictionary form even for past events."],
["〜後で","After","Verb た-form / noun の + 後で","仕事が終わった後で、買い物に行きます。","After work, I'll go shopping.","Prior action uses た-form."],
["〜ばかり","Just did","Verb た-form + ばかり","日本に来たばかりです。","I just arrived in Japan.","Recently completed."],
["〜ところ","About to / doing / just did","Verb dictionary / ている / た + ところ","今、出かけるところです。","I'm just about to go out.","Verb form identifies the stage."],
["〜より〜のほうが","More than","A より B のほうが + adjective","バスより電車のほうが速いです。","The train is faster than the bus.","B is more adjective than A."],
["〜ほど〜ない","Not as ... as","Noun + ほど + negative","今日は昨日ほど寒くないです。","Today is not as cold as yesterday.","Negative comparison."],
["〜ても","Even if","Verb て-form + も","雨が降っても行きます。","I'll go even if it rains.","Result does not change."],
["〜かどうか","Whether or not","Plain form + かどうか","明日行けるかどうか分かりません。","I don't know whether I can go tomorrow.","Embedded yes/no question."],
["〜ことができる","Can do","Verb dictionary + ことができる","ここで切符を買うことができます。","You can buy tickets here.","Equivalent to many potential verbs."],
["〜てもらう","Receive a favor","Verb て-form + もらう","友達に日本語を教えてもらいました。","A friend taught me Japanese (as a favor).","Recipient is the subject."],
["〜てくれる","Someone does for me","Verb て-form + くれる","友達が駅まで送ってくれました。","My friend took me to the station.","Benefit to speaker or in-group."]
];
const vocabText=`生活|生活|せいかつ|daily life
生活|習慣|しゅうかん|habit
生活|準備|じゅんび|preparation
生活|用事|ようじ|errand
生活|都合|つごう|convenience; circumstances
生活|予定|よてい|plan; schedule
生活|約束|やくそく|appointment; promise
生活|留守|るす|absence from home
生活|近所|きんじょ|neighborhood
生活|家賃|やちん|rent
生活|引っ越す|ひっこす|to move house
生活|片付ける|かたづける|to tidy up
生活|間に合う|まにあう|to be in time
生活|遅れる|おくれる|to be late
生活|急ぐ|いそぐ|to hurry
生活|直す|なおす|to repair; correct
生活|壊れる|こわれる|to break (intransitive)
生活|落とす|おとす|to drop
生活|拾う|ひろう|to pick up
生活|忘れ物|わすれもの|forgotten item
交通|駅員|えきいん|station employee
交通|乗り換え|のりかえ|transfer
交通|普通|ふつう|local train; ordinary
交通|急行|きゅうこう|express train
交通|特急|とっきゅう|limited express
交通|運転|うんてん|driving
交通|交通|こうつう|traffic; transportation
交通|道路|どうろ|road
交通|交差点|こうさてん|intersection
交通|信号|しんごう|traffic light
交通|途中|とちゅう|on the way
交通|出発|しゅっぱつ|departure
交通|到着|とうちゃく|arrival
交通|乗る|のる|to ride
交通|降りる|おりる|to get off
交通|通う|かよう|to commute regularly
交通|通る|とおる|to pass through
交通|曲がる|まがる|to turn
交通|渡る|わたる|to cross
交通|戻る|もどる|to return
仕事|会社員|かいしゃいん|company employee
仕事|会議|かいぎ|meeting
仕事|説明|せつめい|explanation
仕事|連絡|れんらく|contact; message
仕事|返事|へんじ|reply
仕事|質問|しつもん|question
仕事|答え|こたえ|answer
仕事|意見|いけん|opinion
仕事|理由|りゆう|reason
仕事|経験|けいけん|experience
仕事|受付|うけつけ|reception
仕事|仕事|しごと|work
仕事|残業|ざんぎょう|overtime work
仕事|出張|しゅっちょう|business trip
仕事|相談|そうだん|consultation
仕事|調べる|しらべる|to investigate
仕事|伝える|つたえる|to convey
仕事|決める|きめる|to decide
仕事|続ける|つづける|to continue
仕事|手伝う|てつだう|to help
買い物|料金|りょうきん|fee
買い物|値段|ねだん|price
買い物|売り場|うりば|sales floor
買い物|品物|しなもの|goods
買い物|現金|げんきん|cash
買い物|お釣り|おつり|change
買い物|注文|ちゅうもん|order
買い物|予約|よやく|reservation
買い物|袋|ふくろ|bag
買い物|財布|さいふ|wallet
買い物|選ぶ|えらぶ|to choose
買い物|払う|はらう|to pay
買い物|足りる|たりる|to be sufficient
買い物|売れる|うれる|to sell (intransitive)
買い物|比べる|くらべる|to compare
健康|病気|びょうき|illness
健康|熱|ねつ|fever; heat
健康|薬|くすり|medicine
健康|医者|いしゃ|doctor
健康|歯医者|はいしゃ|dentist
健康|具合|ぐあい|condition
健康|気分|きぶん|feeling; mood
健康|心配|しんぱい|worry
健康|元気|げんき|healthy; energetic
健康|丈夫|じょうぶ|sturdy; healthy
健康|眠い|ねむい|sleepy
健康|痛い|いたい|painful
健康|治る|なおる|to recover
健康|疲れる|つかれる|to get tired
健康|太る|ふとる|to gain weight
時間・天気|最近|さいきん|recently
時間・天気|今度|こんど|next time; this time
時間・天気|しばらく|しばらく|for a while
時間・天気|さっき|さっき|a short while ago
時間・天気|もうすぐ|もうすぐ|soon
時間・天気|必ず|かならず|without fail
時間・天気|特に|とくに|especially
時間・天気|だいたい|だいたい|approximately
時間・天気|十分|じゅうぶん|enough
時間・天気|天気予報|てんきよほう|weather forecast
時間・天気|台風|たいふう|typhoon
時間・天気|雲|くも|cloud
時間・天気|風|かぜ|wind
時間・天気|晴れる|はれる|to become sunny
時間・天気|曇る|くもる|to become cloudy
学校|試験|しけん|exam
学校|合格|ごうかく|passing an exam
学校|宿題|しゅくだい|homework
学校|練習|れんしゅう|practice
学校|教科書|きょうかしょ|textbook
学校|辞書|じしょ|dictionary
学校|文法|ぶんぽう|grammar
学校|漢字|かんじ|kanji
学校|発音|はつおん|pronunciation
学校|意味|いみ|meaning
学校|習う|ならう|to learn from someone
学校|覚える|おぼえる|to memorize
学校|間違える|まちがえる|to make a mistake
学校|復習|ふくしゅう|review
学校|予習|よしゅう|preparation for a lesson`;
const vocab=vocabText.split('\n').map(s=>s.split('|'));
const kanjiText=`会|meet; association|カイ・あう|会社（かいしゃ） company
社|company; shrine|シャ・やしろ|社会（しゃかい） society
員|member|イン|店員（てんいん） shop clerk
店|shop|テン・みせ|売店（ばいてん） kiosk
駅|station|エキ|駅前（えきまえ） in front of station
電|electricity|デン|電車（でんしゃ） train
車|vehicle|シャ・くるま|自転車（じてんしゃ） bicycle
道|road; way|ドウ・みち|道路（どうろ） road
通|pass through|ツウ・とおる・かよう|交通（こうつう） traffic
運|carry; luck|ウン・はこぶ|運転（うんてん） driving
転|turn|テン・ころぶ|転ぶ（ころぶ） fall
乗|ride|ジョウ・のる|乗車（じょうしゃ） boarding
降|get off; fall|コウ・おりる・ふる|降りる（おりる） get off
発|depart; emit|ハツ|出発（しゅっぱつ） departure
着|arrive; wear|チャク・つく・きる|到着（とうちゃく） arrival
急|hurry|キュウ・いそぐ|急行（きゅうこう） express
速|fast|ソク・はやい|速度（そくど） speed
遅|late; slow|チ・おそい・おくれる|遅刻（ちこく） lateness
開|open|カイ・あく・あける|開店（かいてん） opening a shop
閉|close|ヘイ・しまる・しめる|閉店（へいてん） closing a shop
始|begin|シ・はじめる・はじまる|始まる（はじまる） begin
終|end|シュウ・おわる|終わり（おわり） end
動|move|ドウ・うごく|運動（うんどう） exercise
働|work|ドウ・はたらく|働く（はたらく） work
仕|serve|シ|仕事（しごと） work
事|matter; thing|ジ・こと|用事（ようじ） errand
用|use|ヨウ・もちいる|用意（ようい） preparation
意|meaning; intention|イ|意味（いみ） meaning
思|think|シ・おもう|思う（おもう） think
考|consider|コウ・かんがえる|考える（かんがえる） consider
知|know|チ・しる|知る（しる） know
教|teach|キョウ・おしえる|教室（きょうしつ） classroom
習|learn|シュウ・ならう|練習（れんしゅう） practice
勉|exert effort|ベン|勉強（べんきょう） study
強|strong|キョウ・つよい|強い（つよい） strong
試|try; test|シ・ためす|試験（しけん） exam
験|test; experience|ケン|経験（けいけん） experience
問|question|モン・とう|質問（しつもん） question
答|answer|トウ・こたえる|答え（こたえ） answer
文|sentence; writing|ブン・モン|文法（ぶんぽう） grammar
字|character|ジ|漢字（かんじ） kanji
漢|Chinese|カン|漢字（かんじ） kanji
読|read|ドク・よむ|読む（よむ） read
書|write|ショ・かく|辞書（じしょ） dictionary
聞|hear; ask|ブン・きく|新聞（しんぶん） newspaper
話|speak; story|ワ・はなす・はなし|会話（かいわ） conversation
言|say|ゲン・ゴン・いう|言葉（ことば） word
料|fee; material|リョウ|料金（りょうきん） fee
理|reason|リ|料理（りょうり） cooking
品|goods|ヒン・しな|品物（しなもの） goods
売|sell|バイ・うる|売る（うる） sell
買|buy|バイ・かう|買い物（かいもの） shopping
安|cheap; peace|アン・やすい|安心（あんしん） relief
高|high; expensive|コウ・たかい|高い（たかい） expensive
医|medicine|イ|医者（いしゃ） doctor
者|person|シャ・もの|医者（いしゃ） doctor
病|illness|ビョウ・やむ|病院（びょういん） hospital
院|institution|イン|病院（びょういん） hospital
薬|medicine|ヤク・くすり|薬（くすり） medicine
体|body|タイ・からだ|体（からだ） body
心|heart; mind|シン・こころ|心配（しんぱい） worry
配|distribute; concern|ハイ・くばる|心配（しんぱい） worry
近|near|キン・ちかい|近所（きんじょ） neighborhood
遠|far|エン・とおい|遠い（とおい） far
住|live|ジュウ・すむ|住所（じゅうしょ） address
家|house; family|カ・いえ・うち|家族（かぞく） family
族|family; group|ゾク|家族（かぞく） family
旅|travel|リョ・たび|旅行（りょこう） travel
館|building|カン|図書館（としょかん） library
図|diagram; map|ズ・ト|地図（ちず） map
地|ground; place|チ・ジ|地下（ちか） underground
場|place|ジョウ・ば|場所（ばしょ） place
所|place|ショ・ところ|場所（ばしょ） place
映|reflect; project|エイ・うつる|映画（えいが） film
画|picture; plan|ガ・カク|映画（えいが） film
写|copy; photograph|シャ・うつす|写真（しゃしん） photo
真|true|シン・ま|写真（しゃしん） photo
天|sky|テン|天気（てんき） weather
晴|clear weather|セイ・はれる|晴れる（はれる） become sunny
風|wind|フウ・かぜ|台風（たいふう） typhoon`;
const kanji=kanjiText.split('\n').map(s=>s.split('|'));
const reading=[
{title:"A notice at the station",body:"お知らせ：12月27日（日）は工事のため、朝9時から昼12時まで、川越駅から東京方面の電車が止まります。東京へ行く方は、駅前から出るバスをご利用ください。バスは20分に1本出ます。",q:"東京へ行く人はどうしたらいいですか。",a:["駅前からバスに乗る","朝9時に電車に乗る","駅で昼まで働く","バスを予約する"],ex:"駅前から出るバスをご利用ください asks passengers to use the bus from the station front."},
{title:"A message from a coworker",body:"田中さんへ。明日の会議は午後2時からの予定でしたが、3時に変更になりました。会議の前に、新しい資料を読んでおいてください。会議室はいつもと同じです。山田",q:"田中さんは会議の前に何をしますか。",a:["新しい資料を読む","会議室を変える","午後2時に帰る","山田さんに資料を書く"],ex:"読んでおいてください means please read it in advance."},
{title:"Weekend plans",body:"先週、友達と新しいレストランに行きました。料理はおいしかったですが、値段が少し高かったです。今週は家で料理を作ることにしました。友達が飲み物を持ってきてくれるそうです。",q:"今週はどこで食事をしますか。",a:["家","新しいレストラン","会社","駅"],ex:"家で料理を作ることにしました means the speaker decided to cook at home."},
{title:"A library announcement",body:"図書館では本を一人5冊まで借りることができます。本は二週間以内に返してください。返す日が過ぎると、新しい本を借りることができません。図書館が休みの日は、入口の箱に本を入れてください。",q:"図書館が休みの日、本はどうやって返しますか。",a:["入口の箱に入れる","新しい本を借りる","図書館の中で待つ","二週間後に持っていく"],ex:"The last sentence gives the return method when the library is closed."},
{title:"An apartment message",body:"来週の火曜日、午前10時から12時まで水が使えなくなります。必要な水は前の日に準備しておいてください。工事が早く終わったら、予定より早く使えるようになります。",q:"いつ水を準備したほうがいいですか。",a:["月曜日","火曜日の昼","水曜日","工事が終わってから"],ex:"前の日 means the previous day, so prepare on Monday."},
{title:"A shopping trip",body:"スーパーで牛乳と卵を買うつもりでしたが、卵がありませんでした。店員さんに聞いたら、午後4時ごろ新しい卵が来るそうです。まだ時間があるので、近くの本屋に寄ってから、もう一度スーパーに行こうと思います。",q:"この人は次にどこへ行きますか。",a:["本屋","家","会社","スーパーの受付"],ex:"本屋に寄ってから means stop by the bookstore first."}
];
const listening=[
{title:"At a café",body:"店員：ご注文はお決まりですか。客：コーヒーとサンドイッチをお願いします。店員：コーヒーはホットですか、アイスですか。客：アイスでお願いします。",q:"お客さんは何を注文しましたか。",a:["アイスコーヒーとサンドイッチ","ホットコーヒーだけ","紅茶とケーキ","アイスクリーム"],ex:"The customer requests iced coffee and a sandwich."},
{title:"Making plans",body:"女：明日、何時に駅で会いましょうか。男：九時はどうですか。女：九時はちょっと早いです。十時なら大丈夫です。男：じゃ、十時にしましょう。",q:"二人は何時に会いますか。",a:["10時","9時","11時","8時"],ex:"They agree on 10 o'clock after 9 is too early."},
{title:"At work",body:"男：この資料は今日中に出さなければなりませんか。女：いいえ、明日の午前中までで大丈夫です。でも、できれば今日中にお願いします。",q:"資料はいつまでに出さなければなりませんか。",a:["明日の午前中","今日の午前中","明日の夜","来週"],ex:"The required deadline is tomorrow morning; today is preferred."},
{title:"On the train",body:"まもなく大宮、大宮です。川越方面にお越しのお客様は、こちらの駅でお乗り換えください。降りるときは、お忘れ物のないようにご注意ください。",q:"川越へ行く人はどうしますか。",a:["大宮で乗り換える","大宮で降りずに待つ","切符を買い直す","東京まで行く"],ex:"お乗り換えください tells passengers to transfer."}
];

// Append-only curriculum extension. Never reorder the original arrays or their IDs.
grammar.push(
["〜てください","Please do","Verb て-form + ください","ここに名前を書いてください。","Please write your name here.","Polite request."],
["〜ないでください","Please don't","Verb ない-form + でください","ここで走らないでください。","Please don't run here.","Polite negative request."],
["〜ましょう","Let's do","Verb ます-stem + ましょう","一緒に昼ご飯を食べましょう。","Let's eat lunch together.","Invitation or suggestion."],
["〜ませんか","Would you like to?","Verb ます-stem + ませんか","明日映画を見ませんか。","Would you like to see a film tomorrow?","Polite invitation."],
["〜ましょうか","Shall I/we?","Verb ます-stem + ましょうか","荷物を持ちましょうか。","Shall I carry your luggage?","Offer help or suggest action."],
["〜ほしい","Want something","Noun + が + ほしい","新しい自転車がほしいです。","I want a new bicycle.","Describes the speaker's desire."],
["〜がる","Show signs of feeling","い-adjective minus い / desire stem + がる","子供が犬を怖がっています。","The child is afraid of the dog.","Observable feelings of another person."],
["〜てほしい","Want someone to do","Person に + verb て-form + ほしい","弟に部屋を掃除してほしいです。","I want my brother to clean his room.","The desired action is done by someone else."],
["〜ないで","Without doing","Verb ない-form + で","朝ご飯を食べないで出かけました。","I left without eating breakfast.","Negative accompanying action."],
["〜なくて","Because not / and not","Verb negative なくて","お金がなくて困っています。","I'm in trouble because I have no money.","Negative reason or coordination."],
["〜てから","After doing","Verb て-form + から","手を洗ってから食べます。","I eat after washing my hands.","Ordered sequence."],
["〜ていく","Go on doing / change away","Verb て-form + いく","これから少しずつ暑くなっていきます。","It will gradually get hotter from now on.","Often a change into the future."],
["〜てくる","Come doing / change toward now","Verb て-form + くる","日本語が少し分かってきました。","I've begun to understand Japanese a little.","Change up to the present."],
["〜始める","Start doing","Verb ます-stem + 始める","雨が降り始めました。","It started raining.","Beginning of an action."],
["〜終わる","Finish doing","Verb ます-stem + 終わる","宿題を書き終わりました。","I finished writing my homework.","Completion."],
["〜続ける","Keep doing","Verb ます-stem + 続ける","毎日走り続けています。","I keep running every day.","Continuing action."],
["〜出す","Suddenly start","Verb ます-stem + 出す","赤ちゃんが急に泣き出しました。","The baby suddenly started crying.","Often an abrupt beginning."],
["〜のが好き","Like doing","Verb dictionary form + のが好き","料理を作るのが好きです。","I like cooking.","Nominalizes an activity."],
["〜のを忘れる","Forget to do","Verb dictionary form + のを忘れる","電気を消すのを忘れました。","I forgot to turn off the light.","The activity is the object."],
["〜のは","As for doing","Plain clause + のは","朝早く起きるのは大変です。","Getting up early is difficult.","Nominalized topic."],
["〜と思う","Think that","Plain form + と思う","明日は寒くなると思います。","I think it will get cold tomorrow.","Thought or opinion."],
["〜と言う","Say that","Plain form + と言う","田中さんは来られないと言いました。","Tanaka said they could not come.","Quoting another statement."],
["〜という","Called / named","Name + という + noun","さくらという店へ行きました。","I went to a shop called Sakura.","Introduces a name."],
["〜か（疑問文）","Embedded question","Question word + plain form + か","駅がどこにあるか知っていますか。","Do you know where the station is?","Question inside another sentence."],
["〜方","Way of doing","Verb ます-stem + 方","この機械の使い方を教えてください。","Please teach me how to use this machine.","読む → 読み方."],
["〜になる","Become","Noun/な-adjective + に + なる","弟は来年大学生になります。","My brother will become a university student next year.","い-adjectives use くなる."],
["〜くする","Make something ...","い-adjective minus い + くする","テレビの音を小さくしてください。","Please turn the television volume down.","Intentional change."],
["〜にする","Choose / make","Noun/な-adjective + にする","飲み物はお茶にします。","I'll have tea for my drink.","Choice or change."],
["〜さ","Degree / quality","Adjective stem + さ","この川の深さを知っていますか。","Do you know the depth of this river?","深い → 深さ."],
["〜そうな／そうに","Seeming / apparently","Appearance そう + な noun / に verb","子供は楽しそうに遊んでいます。","The children are playing happily.","Adjectival or adverbial そう."],
["〜みたいだ","Looks like / seems","Plain form or noun + みたいだ","外は雨みたいです。","It seems to be raining outside.","Casual expression of inference."],
["〜ようだ","Seems / resembles","Plain form + ようだ (noun の)","誰かが来たようです。","It seems someone has arrived.","Inference from evidence."],
["〜ように","So that","Potential / negative verb + ように","忘れないようにメモします。","I'll make a note so I don't forget.","Purpose, often a state or ability."],
["〜に行く","Go to do","Verb ます-stem + に + movement verb","駅へ友達を迎えに行きます。","I'm going to the station to meet a friend.","Purpose of movement."],
["〜ながらも","Although / despite","Verb ます-stem + ながらも","忙しいながらも毎日勉強しています。","Although busy, I study every day.","Contrast; adjective forms also occur."],
["〜だけ","Only","Noun or plain verb + だけ","必要なものだけ買います。","I'll buy only what I need.","Limits the quantity or scope."],
["〜しか〜ない","Nothing but / only","Noun + しか + negative","財布に百円しかありません。","I have only 100 yen in my wallet.","Always followed by negative."],
["〜も（数量）","As many as","Quantity + も","昨日は六時間も勉強しました。","I studied for as many as six hours yesterday.","Emphasizes a surprisingly large amount."],
["〜でも（例示）","Something like","Noun + でも","少しお茶でも飲みませんか。","Shall we drink some tea or something?","Offers a nonexclusive example."],
["〜や〜など","Such as","Noun + や + noun + など","机の上に本やノートなどがあります。","There are books, notebooks and other things on the desk.","Nonexhaustive list."],
["〜か〜か","Either / or","Choice A + か + choice B","土曜日か日曜日に行きます。","I'll go on Saturday or Sunday.","Alternative choices."],
["〜ずつ","Each / at a time","Quantity + ずつ","みんなに二枚ずつ配ります。","I'll hand out two sheets to each person.","Equal distribution."],
["〜ごとに","Every","Time or unit + ごとに","十分ごとにバスが来ます。","A bus comes every ten minutes.","Repeating units or intervals."],
["〜くらい","About / approximately","Quantity + くらい","駅まで歩いて十五分くらいです。","It's about fifteen minutes on foot to the station.","Approximate quantity."],
["〜ごろ","Around a time","Clock time + ごろ","七時ごろ家に帰ります。","I'll return home around seven.","Point in time, not duration."],
["〜中","During / in progress","Noun + 中","会議中なので電話に出られません。","I'm in a meeting, so I can't answer the phone.","ちゅう for an ongoing activity."],
["〜以内","Within","Quantity or time + 以内","一週間以内に返事をください。","Please reply within a week.","Upper limit."],
["〜以上","At least / or more","Quantity + 以上","十八歳以上の人が参加できます。","People aged eighteen or over can participate.","Includes the stated amount."],
["〜以下","At most / or less","Quantity + 以下","五千円以下の靴を探しています。","I'm looking for shoes costing 5,000 yen or less.","Includes the stated amount."],
["〜より","Than","Noun + より","今年は去年より暑いです。","This year is hotter than last year.","Basis of comparison."],
["〜の中で一番","Most among","Group + の中で + 一番","果物の中でいちごが一番好きです。","Of all fruits, I like strawberries best.","Superlative comparison."],
["〜ということ","The fact that","Plain clause + ということ","明日休みだということを忘れていました。","I forgot that tomorrow is a holiday.","Turns a fact or statement into a noun."]
);

const extraVocab=`生活|掃除|そうじ|cleaning
生活|洗濯|せんたく|laundry
生活|台所|だいどころ|kitchen
生活|玄関|げんかん|entrance
生活|冷蔵庫|れいぞうこ|refrigerator
生活|洗濯機|せんたくき|washing machine
生活|暖房|だんぼう|heating
生活|冷房|れいぼう|air conditioning
生活|布団|ふとん|futon
生活|毛布|もうふ|blanket
生活|鍵|かぎ|key
生活|電灯|でんとう|electric light
生活|電気|でんき|electricity
生活|水道|すいどう|water supply
生活|家具|かぐ|furniture
生活|食器|しょっき|tableware
生活|石鹸|せっけん|soap
生活|歯ブラシ|はブラシ|toothbrush
生活|鏡|かがみ|mirror
生活|湯|ゆ|hot water
生活|ごみ|ごみ|garbage
生活|分別|ぶんべつ|sorting
生活|引き出し|ひきだし|drawer
生活|棚|たな|shelf
生活|押し入れ|おしいれ|closet
生活|洗う|あらう|to wash
生活|乾く|かわく|to dry
生活|乾かす|かわかす|to dry something
生活|沸かす|わかす|to boil something
生活|消す|けす|to switch off; erase
生活|片付く|かたづく|to become tidy
生活|汚れる|よごれる|to get dirty
生活|捨てる|すてる|to throw away
生活|集める|あつめる|to collect
生活|貸す|かす|to lend
生活|借りる|かりる|to borrow
生活|返す|かえす|to return something
生活|探す|さがす|to look for
生活|見つける|みつける|to find
生活|届ける|とどける|to deliver
交通|切符|きっぷ|ticket
交通|定期券|ていきけん|commuter pass
交通|改札|かいさつ|ticket gate
交通|ホーム|ホーム|train platform
交通|地下鉄|ちかてつ|subway
交通|新幹線|しんかんせん|bullet train
交通|空港|くうこう|airport
交通|飛行機|ひこうき|airplane
交通|船|ふね|boat
交通|自転車|じてんしゃ|bicycle
交通|駐車場|ちゅうしゃじょう|parking lot
交通|時刻表|じこくひょう|timetable
交通|停留所|ていりゅうじょ|bus stop
交通|階段|かいだん|stairs
交通|出口|でぐち|exit
交通|入口|いりぐち|entrance
交通|向こう|むこう|over there; opposite side
交通|道順|みちじゅん|route
交通|案内|あんない|guidance
交通|渋滞|じゅうたい|traffic congestion
交通|事故|じこ|accident
交通|工事|こうじ|construction
交通|運賃|うんちん|fare
交通|片道|かたみち|one way
交通|往復|おうふく|round trip
交通|混む|こむ|to be crowded
交通|空く|すく|to become less crowded
交通|止まる|とまる|to stop
交通|動く|うごく|to move
交通|迎える|むかえる|to meet; welcome
交通|送る|おくる|to send; escort
交通|迷う|まよう|to lose one's way
交通|離れる|はなれる|to move away
交通|進む|すすむ|to proceed
交通|並ぶ|ならぶ|to line up
交通|乗り遅れる|のりおくれる|to miss a ride
交通|乗り換える|のりかえる|to transfer
交通|見送る|みおくる|to see someone off
交通|着く|つく|to arrive
交通|出る|でる|to leave; come out
仕事|職場|しょくば|workplace
仕事|社員|しゃいん|employee
仕事|店員|てんいん|shop assistant
仕事|部長|ぶちょう|department manager
仕事|課長|かちょう|section manager
仕事|同僚|どうりょう|coworker
仕事|先輩|せんぱい|senior colleague
仕事|後輩|こうはい|junior colleague
仕事|資料|しりょう|materials; documents
仕事|書類|しょるい|documents
仕事|報告|ほうこく|report
仕事|確認|かくにん|confirmation
仕事|変更|へんこう|change
仕事|中止|ちゅうし|cancellation
仕事|参加|さんか|participation
仕事|担当|たんとう|responsibility
仕事|締め切り|しめきり|deadline
仕事|規則|きそく|rules
仕事|給料|きゅうりょう|salary
仕事|休み|やすみ|day off
仕事|休憩|きゅうけい|break
仕事|電話|でんわ|telephone
仕事|留守番|るすばん|house-sitting
仕事|コピー|コピー|copy
仕事|印刷|いんさつ|printing
仕事|提出|ていしゅつ|submission
仕事|申し込む|もうしこむ|to apply
仕事|断る|ことわる|to refuse
仕事|謝る|あやまる|to apologize
仕事|頼む|たのむ|to request
仕事|知らせる|しらせる|to inform
仕事|確かめる|たしかめる|to check
仕事|紹介する|しょうかいする|to introduce
仕事|働く|はたらく|to work
仕事|勤める|つとめる|to be employed
仕事|辞める|やめる|to quit
仕事|間違う|まちがう|to be mistaken
仕事|書く|かく|to write
仕事|読む|よむ|to read
仕事|話す|はなす|to speak
買い物|商品|しょうひん|merchandise
買い物|食品|しょくひん|food products
買い物|洋服|ようふく|clothing
買い物|靴下|くつした|socks
買い物|靴|くつ|shoes
買い物|試着|しちゃく|trying on clothes
買い物|サイズ|サイズ|size
買い物|色|いろ|color
買い物|形|かたち|shape
買い物|重さ|おもさ|weight
買い物|割引|わりびき|discount
買い物|半額|はんがく|half price
買い物|売り切れ|うりきれ|sold out
買い物|閉店|へいてん|closing time
買い物|開店|かいてん|opening time
買い物|会計|かいけい|checkout; bill
買い物|レシート|レシート|receipt
買い物|領収書|りょうしゅうしょ|official receipt
買い物|税金|ぜいきん|tax
買い物|支払い|しはらい|payment
買い物|小銭|こぜに|coins
買い物|売る|うる|to sell
買い物|買う|かう|to buy
買い物|見せる|みせる|to show
買い物|包む|つつむ|to wrap
買い物|交換する|こうかんする|to exchange
買い物|残る|のこる|to remain
買い物|増える|ふえる|to increase
買い物|減る|へる|to decrease
買い物|増やす|ふやす|to increase something
買い物|減らす|へらす|to reduce something
買い物|安い|やすい|cheap
買い物|高い|たかい|expensive; tall
買い物|必要|ひつよう|necessary
買い物|便利|べんり|convenient
買い物|不便|ふべん|inconvenient
買い物|同じ|おなじ|same
買い物|違う|ちがう|to differ
買い物|似る|にる|to resemble
買い物|合う|あう|to fit; match
健康|病院|びょういん|hospital
健康|診察|しんさつ|medical examination
健康|症状|しょうじょう|symptom
健康|風邪|かぜ|cold
健康|頭痛|ずつう|headache
健康|腹痛|ふくつう|stomachache
健康|咳|せき|cough
健康|喉|のど|throat
健康|鼻|はな|nose
健康|歯|は|tooth
健康|目|め|eye
健康|耳|みみ|ear
健康|腕|うで|arm
健康|指|ゆび|finger
健康|足|あし|foot; leg
健康|背中|せなか|back
健康|首|くび|neck
健康|肩|かた|shoulder
健康|骨|ほね|bone
健康|血|ち|blood
健康|注射|ちゅうしゃ|injection
健康|保険証|ほけんしょう|health insurance card
健康|薬局|やっきょく|pharmacy
健康|体温|たいおん|body temperature
健康|けが|けが|injury
健康|休む|やすむ|to rest
健康|寝る|ねる|to sleep
健康|起きる|おきる|to wake up
健康|治す|なおす|to cure
健康|転ぶ|ころぶ|to fall down
健康|倒れる|たおれる|to collapse
健康|気をつける|きをつける|to be careful
健康|運動|うんどう|exercise
健康|散歩|さんぽ|walk
健康|食欲|しょくよく|appetite
健康|水分|すいぶん|fluids
健康|健康|けんこう|health
健康|苦しい|くるしい|painful; difficult
健康|だるい|だるい|sluggish
健康|安心|あんしん|relief
食事|朝ご飯|あさごはん|breakfast
食事|昼ご飯|ひるごはん|lunch
食事|晩ご飯|ばんごはん|dinner
食事|米|こめ|rice (uncooked)
食事|肉|にく|meat
食事|魚|さかな|fish
食事|野菜|やさい|vegetables
食事|果物|くだもの|fruit
食事|卵|たまご|egg
食事|牛乳|ぎゅうにゅう|milk
食事|砂糖|さとう|sugar
食事|塩|しお|salt
食事|油|あぶら|oil
食事|醤油|しょうゆ|soy sauce
食事|味噌|みそ|miso
食事|味|あじ|taste
食事|材料|ざいりょう|ingredients
食事|食堂|しょくどう|dining hall
食事|弁当|べんとう|boxed lunch
食事|定食|ていしょく|set meal
食事|飲み物|のみもの|beverage
食事|お茶|おちゃ|tea
食事|皿|さら|plate
食事|箸|はし|chopsticks
食事|茶碗|ちゃわん|rice bowl
食事|コップ|コップ|glass; cup
食事|焼く|やく|to grill; bake
食事|煮る|にる|to boil; simmer
食事|切る|きる|to cut
食事|混ぜる|まぜる|to mix
食事|入れる|いれる|to put in
食事|温める|あたためる|to warm
食事|冷やす|ひやす|to cool
食事|甘い|あまい|sweet
食事|辛い|からい|spicy
食事|苦い|にがい|bitter
食事|酸っぱい|すっぱい|sour
食事|しょっぱい|しょっぱい|salty
食事|おいしい|おいしい|delicious
食事|まずい|まずい|bad-tasting
学習|学校|がっこう|school
学習|大学|だいがく|university
学習|学生|がくせい|student
学習|生徒|せいと|pupil
学習|先生|せんせい|teacher
学習|教室|きょうしつ|classroom
学習|授業|じゅぎょう|class
学習|勉強|べんきょう|study
学習|問題|もんだい|problem
学習|正解|せいかい|correct answer
学習|例|れい|example
学習|文章|ぶんしょう|text; passage
学習|単語|たんご|word
学習|会話|かいわ|conversation
学習|作文|さくぶん|composition
学習|図書館|としょかん|library
学習|新聞|しんぶん|newspaper
学習|雑誌|ざっし|magazine
学習|小説|しょうせつ|novel
学習|教える|おしえる|to teach
学習|覚えている|おぼえている|to remember
学習|忘れる|わすれる|to forget
学習|理解する|りかいする|to understand
学習|繰り返す|くりかえす|to repeat
学習|受ける|うける|to take; receive
学習|受かる|うかる|to pass an exam
学習|落ちる|おちる|to fall; fail
学習|上手|じょうず|skillful
学習|下手|へた|unskillful
学習|得意|とくい|good at
学習|苦手|にがて|not good at
学習|難しい|むずかしい|difficult
学習|易しい|やさしい|easy
学習|簡単|かんたん|simple
学習|大切|たいせつ|important
学習|自由|じゆう|freedom; free
学習|丁寧|ていねい|polite; careful
学習|正しい|ただしい|correct
学習|合格する|ごうかくする|to pass
学習|練習する|れんしゅうする|to practice`;
vocab.push(...extraVocab.split('\n').map(s=>s.split('|')));

const extraKanji=`月|month; moon|ゲツ・ガツ・つき|月曜日（げつようび） Monday
日|day; sun|ニチ・ジツ・ひ|日曜日（にちようび） Sunday
年|year|ネン・とし|来年（らいねん） next year
時|time; hour|ジ・とき|時間（じかん） time
分|minute; part|フン・ブン・わかる|五分（ごふん） five minutes
半|half|ハン|半分（はんぶん） half
先|ahead; previous|セン・さき|先生（せんせい） teacher
今|now|コン・いま|今月（こんげつ） this month
毎|every|マイ|毎日（まいにち） every day
週|week|シュウ|来週（らいしゅう） next week
朝|morning|チョウ・あさ|朝ご飯（あさごはん） breakfast
昼|noon|チュウ・ひる|昼休み（ひるやすみ） lunch break
夜|night|ヤ・よる|今夜（こんや） tonight
午|noon|ゴ|午後（ごご） afternoon
前|before; front|ゼン・まえ|名前（なまえ） name
後|after; behind|ゴ・コウ・あと|午後（ごご） afternoon
間|interval|カン・ケン・あいだ|時間（じかん） time
上|up; above|ジョウ・うえ・あげる|上手（じょうず） skillful
下|down; below|カ・ゲ・した|地下（ちか） underground
中|middle; inside|チュウ・なか|中学校（ちゅうがっこう） junior high school
外|outside|ガイ・そと|外国（がいこく） foreign country
右|right|ウ・みぎ|右手（みぎて） right hand
左|left|サ・ひだり|左手（ひだりて） left hand
北|north|ホク・きた|北口（きたぐち） north exit
南|south|ナン・みなみ|南口（みなみぐち） south exit
東|east|トウ・ひがし|東京（とうきょう） Tokyo
西|west|セイ・にし|西口（にしぐち） west exit
山|mountain|サン・やま|富士山（ふじさん） Mount Fuji
川|river|セン・かわ|川（かわ） river
海|sea|カイ・うみ|海外（かいがい） overseas
空|sky; empty|クウ・そら・あく|空港（くうこう） airport
雨|rain|ウ・あめ|大雨（おおあめ） heavy rain
雪|snow|セツ・ゆき|雪（ゆき） snow
花|flower|カ・はな|花見（はなみ） flower viewing
木|tree|モク・き|木曜日（もくようび） Thursday
水|water|スイ・みず|水曜日（すいようび） Wednesday
火|fire|カ・ひ|火曜日（かようび） Tuesday
土|soil|ド・つち|土曜日（どようび） Saturday
金|money; gold|キン・かね|お金（おかね） money
白|white|ハク・しろ|白い（しろい） white
黒|black|コク・くろ|黒い（くろい） black
赤|red|セキ・あか|赤い（あかい） red
青|blue|セイ・あお|青い（あおい） blue
多|many|タ・おおい|多い（おおい） many
少|few|ショウ・すくない|少し（すこし） a little
大|big|ダイ・タイ・おおきい|大学（だいがく） university
小|small|ショウ・ちいさい|小学校（しょうがっこう） elementary school
新|new|シン・あたらしい|新しい（あたらしい） new
古|old|コ・ふるい|古い（ふるい） old
長|long; leader|チョウ・ながい|長い（ながい） long
短|short|タン・みじかい|短い（みじかい） short
広|wide|コウ・ひろい|広い（ひろい） spacious
名|name|メイ・な|名前（なまえ） name
国|country|コク・くに|外国（がいこく） foreign country
語|language|ゴ・かたる|日本語（にほんご） Japanese
学|learn|ガク・まなぶ|学校（がっこう） school
生|life; birth|セイ・ショウ・いきる|学生（がくせい） student
友|friend|ユウ・とも|友達（ともだち） friend
父|father|フ・ちち|父親（ちちおや） father
母|mother|ボ・はは|母親（ははおや） mother
兄|older brother|ケイ・あに|兄（あに） older brother
姉|older sister|シ・あね|姉（あね） older sister
弟|younger brother|テイ・おとうと|弟（おとうと） younger brother
妹|younger sister|マイ・いもうと|妹（いもうと） younger sister
子|child|シ・こ|子供（こども） child
人|person|ジン・ニン・ひと|日本人（にほんじん） Japanese person
手|hand|シュ・て|手紙（てがみ） letter
足|foot; suffice|ソク・あし・たりる|足（あし） foot
目|eye|モク・め|目（め） eye
口|mouth; opening|コウ・くち|入口（いりぐち） entrance`;
kanji.push(...extraKanji.split('\n').map(s=>s.split('|')));

// New exercises use original, realistic everyday situations.
reading.push(
{title:"A clinic notice",body:"受付は午前九時から十一時半までです。初めて来る方は、保険証を持って、十一時までに受付に来てください。午後は予約した方だけ診察します。",q:"初めて来る人は何時までに受付へ行きますか。",a:["十一時","十一時半","午後一時","九時"],ex:"十一時までに means no later than 11."},
{title:"A garbage collection notice",body:"燃えるごみは月曜日と木曜日の朝八時までに出してください。缶とびんは水曜日です。前の日の夜には出さないでください。",q:"缶はいつ出しますか。",a:["水曜日の朝","火曜日の夜","月曜日の朝","木曜日の夜"],ex:"缶とびんは水曜日 identifies Wednesday."},
{title:"A school email",body:"明日の授業は先生の都合で休みです。次の授業までに教科書の二十ページを読んで、分からない言葉を調べておいてください。",q:"次の授業までに何をしますか。",a:["教科書を読んで言葉を調べる","先生に電話する","二十ページを書く","明日学校に行く"],ex:"〜ておいてください requests preparation."},
{title:"A restaurant sign",body:"ランチは十一時から十四時までです。十四時までに注文すれば、十五時まで店にいることができます。日曜日はランチを休みます。",q:"ランチを注文できるのはいつですか。",a:["土曜日の十三時","日曜日の十二時","月曜日の十四時半","火曜日の十時"],ex:"Lunch orders must be placed by 14:00, and Sundays are excluded."},
{title:"A package delivery slip",body:"荷物をお届けしましたが、お客様がいらっしゃらなかったため、持ち帰りました。もう一度届ける日と時間を電話かインターネットでお知らせください。",q:"お客さんは何を知らせますか。",a:["もう一度届けてほしい日と時間","荷物の値段","店の名前","住所の変更"],ex:"The recipient should arrange redelivery."},
{title:"A park announcement",body:"明日は雨が降るそうです。公園の掃除は雨の場合、来週の日曜日に行います。晴れたら予定どおり九時に入口に集まってください。",q:"雨が降ったらどうなりますか。",a:["掃除は来週の日曜日になる","九時に掃除する","入口で待つ","掃除を毎日する"],ex:"雨の場合 means in case of rain."}
);
listening.push(
{title:"At a clinic",body:"店員：今日はどうしましたか。客：昨日から喉が痛いです。店員：熱はありますか。客：今朝は熱がありませんでした。",q:"お客さんはどこが痛いですか。",a:["喉","頭","足","歯"],ex:"喉が痛い means the throat hurts."},
{title:"Buying shoes",body:"店員：こちらの靴はいかがですか。客：少し小さいです。もう少し大きいサイズはありますか。店員：はい、こちらをどうぞ。",q:"お客さんはどんな靴がほしいですか。",a:["もう少し大きい靴","もっと小さい靴","赤い靴","安い靴"],ex:"もう少し大きい means a little larger."},
{title:"Meeting a friend",body:"男：駅の西口で会いませんか。女：西口は工事中ですよ。東口にしましょう。男：分かりました。",q:"二人はどこで会いますか。",a:["東口","西口","南口","改札の中"],ex:"They change their meeting place to the east exit."},
{title:"A delivery",body:"男：荷物は明日の午前中に届きます。女：午前中は仕事があります。午後六時以降にお願いできますか。男：はい、大丈夫です。",q:"荷物はいつ届けてもらいますか。",a:["明日の午後六時以降","今日の午前中","明日の午前中","来週"],ex:"午後六時以降 means after or at 6 pm."},
{title:"Lunch order",body:"店員：魚の定食と肉の定食があります。客：魚の定食をお願いします。ご飯は少なめにしてください。店員：はい、分かりました。",q:"お客さんは何を少なくしてほしいですか。",a:["ご飯","魚","肉","お茶"],ex:"ご飯は少なめ asks for less rice."},
{title:"At work",body:"女：この資料、今日印刷してくれませんか。男：何枚必要ですか。女：会議に十人来ますが、二枚多くお願いします。男：分かりました。",q:"何枚印刷しますか。",a:["十二枚","十枚","二枚","八枚"],ex:"Ten attendees plus two extra copies is twelve."}
);
