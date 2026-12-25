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
