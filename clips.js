// Short hololive clips (added 2026-11-29). Auto captions were cleaned up by ear; lines are our own short excerpts.
(function () {
const W = window.VIDEOS, L = window.LINES;
const add = (v, lines) => { W.push(v); lines.forEach((ls, i) => { L[v.id + ':' + i] = ls; }); };
const q = (q, a, opts, clip, why) => ({ q, a, opts, clip, why });

add({ id:'pekora-negero', yt:'cHWCwAdnTWw', t:'寝ゲロについて話すぺこらとマリン', en:'Pekora on throwing up in your sleep', ch:'hololive clip (polite subtitles)', lvl:'hololive · 2-min clip', len:'1:54', holo:true, tier:'clip',
  about:'The easiest hololive clip: the Japanese subtitles are rewritten in plain, polite textbook Japanese (です/ます). Turn on 字幕 and read along. Silly topic, useful grammar.',
  stops:[
  { at:23, words:[['寝ながら','ねながら','while sleeping'],['吐く','はく','throw up'],['呼吸','こきゅう','breathing'],['危険','きけん','dangerous']],
    qs:[ q('「寝ながら吐く」 〜ながら means…', 'while (doing)', ['before','after','instead of'], [9.5,14.5], 'Verb stem + ながら = while doing. 食べながら = while eating.'),
         q('「これは危険ですよね？」 危険 means…', 'dangerous', ['funny','normal','delicious'], [20.3,23], 'きけん = danger(ous). Same as あぶない.') ] },
  { at:44, words:[['電車','でんしゃ','train'],['揺れ','ゆれ','shaking'],['酔う','よう','get sick (motion) / get drunk'],['なぜ','','why']],
    qs:[ q('「電車の___で酔ってしまったのですか？」', '揺れ', ['音','席','窓'], [23.2,29.8], 'ゆれ = the shaking. 酔う = get motion sick.'),
         q('「なぜ」 means…', 'why', ['when','where','how much'], [37.7,43.5], 'なぜ = why (formal). Casual: どうして / なんで.') ] },
  { at:62, words:[['牡蠣','かき','oyster'],['食中毒','しょくちゅうどく','food poisoning'],['梅酒','うめしゅ','plum wine'],['〜だと思った','〜だとおもった','thought it was …']],
    qs:[ q('What gave her food poisoning?', '牡蠣', ['寿司','卵','肉'], [43.8,47.5], 'かき = oyster.'),
         q('What did she mistake for juice?', '梅酒', ['ビール','ワイン','お茶'], [47.6,55.8], '梅酒ロックをジュースだと思って… = thought plum wine on the rocks was juice.') ] },
  { at:104, words:[['気をつける','きをつける','be careful'],['走り過ぎて','はしりすぎて','running too much'],['思い出しました','おもいだしました','remembered'],['限界','げんかい','limit']],
    qs:[ q('「私達は___なければなりません。」', '気をつけ', ['忘れ','走ら','寝']    , [70.7,74.5], '気をつけなければなりません = we must be careful.'),
         q('「走りすぎて吐きました」 Why did she throw up?', 'She ran too much', ['She ate too much','She slept too long','She sang too much'], [81.4,87], 'Verb stem + すぎる = do too much.') ] }
  ] }, [
  [ { t:[9.5,14.5], ja:'「NEGERO」とは、このように寝ながら吐くということですか？', en:'Does "negero" mean throwing up while asleep, like this?', parts:[['とは','','means… (defining)'],['このように','','like this'],['寝ながら','ねながら','while sleeping'],['吐く','はく','throw up'],['ということですか','','do you mean?']] },
    { t:[14.6,23], ja:'貴方は呼吸が出来ないですよね？これは危険ですよね？', en:"You can't breathe, right? That's dangerous, isn't it?", parts:[['呼吸','こきゅう','breathing'],['出来ない','できない','cannot'],['よね','','right?'],['危険','きけん','dangerous']] } ],
  [ { t:[23.2,29.8], ja:'貴方は電車の揺れで酔ってしまったのですか？', en:'Did you get sick from the train shaking?', parts:[['電車','でんしゃ','train'],['揺れ','ゆれ','shaking'],['で','','because of'],['酔ってしまった','よってしまった','ended up sick']] },
    { t:[37.7,43.5], ja:'貴方はなぜ寝ながら吐いたのですか？', en:'Why did you throw up in your sleep?', parts:[['なぜ','','why'],['吐いた','はいた','threw up']] } ],
  [ { t:[43.8,47.5], ja:'私が吐いたことがあるのは、牡蠣を食べて食中毒になった時です。', en:'The time I threw up was when I ate oysters and got food poisoning.', parts:[['吐いたことがある','はいたことがある','have thrown up before'],['牡蠣','かき','oyster'],['食中毒','しょくちゅうどく','food poisoning'],['になった時','になったとき','when I got']] },
    { t:[47.6,55.8], ja:'初めてアルコール飲料を飲んだ時、梅酒ロックをジュースだと思ってたくさん飲んで吐きました。', en:'The first time I drank alcohol, I thought plum wine on the rocks was juice, drank lots and threw up.', parts:[['初めて','はじめて','for the first time'],['梅酒','うめしゅ','plum wine'],['ジュースだと思って','ジュースだとおもって','thinking it was juice'],['たくさん','','a lot']] } ],
  [ { t:[81.4,87], ja:'以前、貴方は走り過ぎて吐いていませんでしたか？…私は走りすぎて吐きました。', en:"Didn't you throw up from running too much before? …Yes, I did.", parts:[['以前','いぜん','before, previously'],['走り過ぎて','はしりすぎて','running too much'],['吐きました','はきました','threw up']] },
    { t:[98.3,104], ja:'私は限界を超えた時に吐きました。', en:'I threw up when I went past my limit.', parts:[['限界','げんかい','limit'],['超えた時','こえたとき','when I went over']] } ]
]);

add({ id:'fubuki-inochi', yt:'TfoeN2jeRQE', t:'みこちの犬「命」とミオしゃ', en:"Miko's dog Inochi loves Mio", ch:'hololive clip (Fubuki)', lvl:'hololive · 1-min clip', len:'1:00', holo:true, tier:'clip',
  about:"Fubuki tells how Miko's dog Inochi runs to Mio instead of Miko. One minute, casual speech. Watch it several times.",
  stops:[
  { at:15, words:[['命','いのち',"Inochi (the dog's name; means 'life')"],['呼んだら','よんだら','when (she) calls'],['走っていく','はしっていく','run off (to)'],['優先する','ゆうせんする','put first']],
    qs:[ q('Who does Inochi run to first when Mio is there?', 'ミオ', ['みこ','フブキ','ペコラ'], [7.5,14.8], 'みこさんよりミオを優先するんですね. AよりB = B rather than A.'),
         q('「呼んだら」 means…', 'when (someone) calls', ['when it eats','when it sleeps','when it runs']    , [0.7,7.5], '呼ぶ (よぶ) = call. 〜たら = when / if.') ] },
  { at:31, words:[['顔','かお','face'],['なめまくる','','lick like crazy'],['なんや','','what the… (Kansai)'],['胸','むね','chest, heart'],['ざわざわ','','uneasy, stirring']],
    qs:[ q('What does Inochi do to Mio?', '顔をなめまくる', ['顔を噛む','横で寝る','ずっと吠える'], [14.8,20.5], 'なめる = lick. Verb stem + まくる = do it like crazy.'),
         q('「なんだこの胸のざわざわは」 Fubuki feels…', 'uneasy / a bit jealous', ['hungry','sleepy','very happy'], [24.5,31], 'ざわざわ = a restless, uneasy feeling.') ] },
  { at:58, words:[['似てる','にてる','resembles'],['人懐っこい','ひとなつっこい','friendly with people'],['飼い主','かいぬし','(pet) owner'],['草','くさ','grass']],
    qs:[ q('「___に似るんだな、犬は」', '飼い主', ['子ども','猫','先生'], [44.6,51], 'Dogs take after their owners. 似る (にる) = resemble.'),
         q('「みこさんは草食べないですけど」 Miko doesn\'t eat…', 'grass', ['meat','vegetables','sweets'], [53.6,58], 'くさ = grass (and in net slang, "lol").') ] }
  ] }, [
  [ { t:[0.7,7.5], ja:'面白いのが、命ってみこさんが呼んだら走っていくんですけど…', en:'The funny thing is, when Miko calls "Inochi!", it runs over, but…', parts:[['面白いのが','おもしろいのが','the funny thing is'],['呼んだら','よんだら','when she calls'],['走っていく','はしっていく','runs off'],['けど','','but']] },
    { t:[7.5,14.8], ja:'ミオちゃんがいると、命はなんとみこさんよりミオを優先するんですね。', en:'When Mio is there, Inochi actually picks Mio over Miko.', parts:[['いると','','when (she) is there'],['なんと','','believe it or not'],['より','','rather than'],['優先する','ゆうせんする','give priority']] } ],
  [ { t:[14.8,20.5], ja:'ミオの顔をベロベロってなめまくる。', en:"It licks Mio's face all over.", parts:[['顔','かお','face'],['ベロベロ','','lick lick'],['なめまくる','','lick like crazy']] },
    { t:[24.5,31], ja:'なんやこの犬…なんだこの胸のざわざわは。', en:"What's with this dog… what's this uneasy feeling in my chest?", parts:[['なんや','','what (Kansai)'],['犬','いぬ','dog'],['胸','むね','chest'],['ざわざわ','','uneasy stirring']] } ],
  [ { t:[31.3,39.6], ja:'でもやっぱね、すごいみこさんに似てるなって思う時があるんですよね。', en:"But sometimes I really think it looks just like Miko.", parts:[['やっぱ','','after all'],['似てる','にてる','looks like'],['って思う時','っておもうとき','times when I think']] },
    { t:[44.6,51], ja:'人懐っこいところとか。飼い主に似るんだな、犬はって思いました。', en:'Like how friendly it is. I thought, dogs really do take after their owners.', parts:[['人懐っこい','ひとなつっこい','friendly'],['ところ','','side, trait'],['飼い主','かいぬし','owner'],['似る','にる','resemble']] } ]
]);

add({ id:'fubuki-gamble', yt:'1MgrPV0wlZw', t:'店のお金がどんどん減っていくフブキ', en:"Fubuki's shop money keeps vanishing", ch:'hololive clip (Fubuki)', lvl:'hololive · 1-min clip', len:'1:11', holo:true, tier:'clip',
  about:'In a shop game, Fubuki finds the money gone: a cute-voiced worker gambled it. Fast and silly, but short.',
  stops:[
  { at:20, words:[['お金','おかね','money'],['どんどん','','more and more, rapidly'],['減ってる','へってる','is decreasing'],['お小遣い','おこづかい','pocket money']],
    qs:[ q('「お金が___減ってるんだが」', 'どんどん', ['ゆっくり','少し','全然']    , [13.1,16.3], 'どんどん = rapidly, steadily. 減る (へる) = go down.'),
         q('The shop has about as much money as…', "a student's pocket money", ['a bank','a big company','one coin'], [16.4,20], '学生のお小遣いぐらい.') ] },
  { at:37, words:[['寝よう','ねよう',"let's sleep"],['忘れよう','わすれよう',"let's forget"],['声','こえ','voice'],['調子乗る','ちょうしのる','get cocky']],
    qs:[ q('「今日のことは___。」', '忘れよう', ['覚えよう','話そう','書こう'], [20.2,25], 'Volitional form: 忘れる → 忘れよう = let\'s forget.'),
         q('「声が可愛いからって調子乗ってんじゃねえぞ」 means…', "Don't get cocky just because your voice is cute", ['Your voice is very cute','Please sing for me',"I can't hear your voice"], [33,36], '〜からって = just because. Rough, joking speech.') ] },
  { at:69, words:[['明日こそ','あしたこそ','tomorrow for sure'],['勝つ','かつ','win'],['殴らないで','なぐらないで',"don't hit (me)"],['怖い','こわい','scary']],
    qs:[ q('「明日こそ___っぴ」', '勝つ', ['寝る','働く','帰る'], [41.8,47], 'こそ = for sure, this time. っぴ is a cute made-up ending.'),
         q('「殴らないで欲しい」 means…', 'Please don\'t hit me', ['Please hit it',"I want to win","Don't go home"], [41.8,47], '〜ないで欲しい = I want you not to….') ] }
  ] }, [
  [ { t:[13.1,16.3], ja:'おい、なんかお金がどんどん減ってるんだが。', en:'Hey, the money keeps going down…', parts:[['おい','','hey'],['お金','おかね','money'],['どんどん','','steadily'],['減ってる','へってる','is decreasing'],['んだが','','…what gives?']] },
    { t:[16.4,20], ja:'店の金、学生のお小遣いぐらいしかないんですけど。', en:"The shop only has about a student's pocket money.", parts:[['店','みせ','shop'],['学生','がくせい','student'],['お小遣い','おこづかい','pocket money'],['ぐらいしかない','','only about']] } ],
  [ { t:[20.2,25], ja:'まあ、みんな寝よう。今日のことは忘れよう。', en:"Well, let's all sleep. Let's forget about today.", parts:[['寝よう','ねよう',"let's sleep"],['今日のこと','きょうのこと','what happened today'],['忘れよう','わすれよう',"let's forget"]] },
    { t:[33,36], ja:'お前、声が可愛いからって調子乗ってんじゃねえぞ。', en:"Don't get cocky just because your voice is cute.", parts:[['お前','おまえ','you (rough)'],['声','こえ','voice'],['からって','','just because'],['調子乗ってんじゃねえぞ','ちょうしのってんじゃねえぞ',"don't get cocky"]] } ],
  [ { t:[41.8,47], ja:'明日こそ勝つっぴ。だから殴らないで欲しいっぴ。', en:"I'll win tomorrow for sure-ppi. So please don't hit me-ppi.", parts:[['明日こそ','あしたこそ','tomorrow for sure'],['勝つ','かつ','win'],['だから','','so'],['殴らないで欲しい','なぐらないでほしい',"please don't hit me"]] },
    { t:[57.3,61.3], ja:'ちょっとお前、被害者やめろって。', en:'Hey, stop acting like the victim.', parts:[['被害者','ひがいしゃ','victim'],['やめろ','','stop it (rough)']] } ]
]);

add({ id:'miko-lastpiece', yt:'omvmUjK6oGk', t:'最後の一個を食べちゃったフブキ', en:'Who ate the last piece?', ch:'hololive clip (Miko & Fubuki)', lvl:'hololive · 1-min clip', len:'1:05', holo:true, tier:'clip',
  about:'Miko complains that Fubuki ate the last piece, and the crispy edge at that. Very fast, so replay each line.',
  stops:[
  { at:27, words:[['予想','よそう','guess'],['正解','せいかい','correct answer'],['取り返す','とりかえす','get back'],['取り返せない','とりかえせない',"can't get back"]],
    qs:[ q('「これ予想して欲しいわ」 予想 means…', 'guess', ['eat','forget','share'], [8,10.2], 'よそう = prediction, guess.'),
         q('「取り返せないんだ」 means…', "You can't get it back", ['You got it back','Give it back now','I took it'], [24.2,27], 'Potential negative: 取り返す → 取り返せない.') ] },
  { at:53, words:[['真剣','しんけん','serious'],['何も言えなかった','なにもいえなかった',"couldn't say anything"],['最後の一個','さいごのいっこ','the last one'],['食べちゃった','たべちゃった','ate it (oops)']],
    qs:[ q('Who ate the last one?', 'ふぶちゃん', ['みこ','ミオ','スバル'], [41.8,45.2], '最後の一個ふぶちゃんが食べちゃった.'),
         q('「顔が真剣すぎて何も言えなかった」 means…', "Her face was so serious I couldn't say anything", ['Her face was funny','She said a lot','She was sleepy'], [27.7,31.4], 'しんけん = serious. 〜すぎて = too … so.') ] },
  { at:60, words:[['端っこ','はしっこ','edge, corner'],['カリカリ','','crispy'],['ところ','','part']],
    qs:[ q('Which part is the best?', '端っこのカリカリのところ', ['真ん中のやわらかいところ','上のクリーム','下の皿']    , [53.6,58], 'はしっこ = edge. カリカリ = crunchy.') ] }
  ] }, [
  [ { t:[8,10.2], ja:'え、なんだと思う？これ予想して欲しいわ。', en:"Hey, what do you think it is? I want you to guess.", parts:[['なんだと思う','なんだとおもう','what do you think?'],['予想','よそう','guess'],['して欲しい','してほしい','I want you to']] },
    { t:[22.9,27], ja:'取り返した。…取り返せない。取り返せないんだ。', en:"Got it back. …Can't get it back. You can't, huh.", parts:[['取り返した','とりかえした','got it back'],['取り返せない','とりかえせない',"can't get it back"]] } ],
  [ { t:[27.7,31.4], ja:'マジでやってる時のふぶちゃんの顔、真剣すぎてもう何も言えなかった。', en:"Fubu-chan's face when she was going for real was so serious I couldn't say a thing.", parts:[['マジで','','for real'],['やってる時','やってるとき','when doing it'],['真剣すぎて','しんけんすぎて','too serious, so'],['何も言えなかった','なにもいえなかった',"couldn't say anything"]] },
    { t:[41.8,45.2], ja:'最後の一個、ふぶちゃんが食べちゃった。', en:'Fubu-chan ate the last one.', parts:[['最後','さいご','last'],['一個','いっこ','one (piece)'],['食べちゃった','たべちゃった','ate it (and that\'s that)']] } ],
  [ { t:[53.6,58], ja:'端っこのね、カリカリのところね。おいしい。', en:'The edge, the crispy part. So good.', parts:[['端っこ','はしっこ','edge'],['カリカリ','','crispy'],['ところ','','part'],['おいしい','','tasty']] } ]
]);

add({ id:'subaru-monja', yt:'8inS1ACpsF8', t:'みこちのもんじゃの食べ方', en:'How Miko eats monja', ch:'hololive clip (Subaru)', lvl:'hololive · 1-min clip', len:'0:54', holo:true, tier:'clip',
  about:"Subaru describes Miko eating monjayaki 'like a bulldozer'. Short, funny, and full of food words.",
  stops:[
  { at:20, words:[['もんじゃ焼き','もんじゃやき','monjayaki (runny Tokyo pan dish)'],['どうやって','','how'],['手前','てまえ','the side near you'],['寄せる','よせる','pull toward']],
    qs:[ q('「どうやって食べる？」 どうやって means…', 'how', ['why','when','what']    , [0.2,7.2], 'どうやって = in what way.'),
         q('How do you normally eat monja?', 'Pull it toward you and eat', ['Use chopsticks','Eat it cold','Drink it'], [13.6,19.1], '手前に寄せて食べる.') ] },
  { at:44, words:[['ちっちゃい','','tiny'],['ヘラ','','small spatula'],['ブルドーザー','','bulldozer'],['取り方','とりかた','way of taking'],['食べやすい','たべやすい','easy to eat']],
    qs:[ q('Miko ate it like a…', 'ブルドーザー', ['ロボット','猫','電車'], [19.1,28.4], 'ブルドーザーみたいに = like a bulldozer.'),
         q('「手前に寄せたら食べやすいよ」 食べやすい means…', 'easy to eat', ['hard to eat','tasty','too hot'], [37.1,42.4], 'Verb stem + やすい = easy to do.') ] },
  { at:52, words:[['すごかった','','was amazing'],['はちゃめちゃ','','chaotic, a mess'],['いっぱい','','a lot']],
    qs:[ q('「はちゃめちゃだった」 means…', 'It was chaos', ['It was tidy','It was slow','It was boring'], [44.5,47.1], 'はちゃめちゃ = wild mess.') ] }
  ] }, [
  [ { t:[0.2,7.2], ja:'この前ね、みんなでもんじゃ焼き食べてる時に…もんじゃ焼きってさ、どうやって食べる？', en:'The other day, when we were all eating monja… how do you eat monja?', parts:[['この前','このまえ','the other day'],['みんなで','','all together'],['食べてる時に','たべてるときに','while eating'],['どうやって','','how']] },
    { t:[13.6,19.1], ja:'ちょっと手前に寄せて食べるみたいな感じなんだけど…', en:"You kind of pull it toward you and eat it, but…", parts:[['手前に','てまえに','toward you'],['寄せて','よせて','pull and…'],['みたいな感じ','みたいなかんじ','sort of like'],['けど','','but']] } ],
  [ { t:[19.1,28.4], ja:'みこち、ちっちゃいヘラでブルドーザーみたいにガガガって道作って…', en:'Miko was using the tiny spatula like a bulldozer, plowing a road…', parts:[['ちっちゃい','','tiny'],['ヘラ','','spatula'],['みたいに','','like'],['道','みち','road'],['作って','つくって','making']] },
    { t:[37.1,42.4], ja:'手前に寄せたら食べやすいよ、とか言って。', en:'I told her, "It\'s easier to eat if you pull it toward you."', parts:[['寄せたら','よせたら','if you pull it'],['食べやすい','たべやすい','easy to eat'],['とか言って','とかいって','said something like']] } ],
  [ { t:[44.5,49.1], ja:'すごかった。はちゃめちゃだった。でも確かにいっぱいは食べれるよね。', en:"It was something. Total chaos. But you can eat a lot that way, true.", parts:[['はちゃめちゃ','','chaos'],['確かに','たしかに','true, indeed'],['いっぱい','','a lot'],['食べれる','たべれる','can eat (casual)']] } ]
]);

add({ id:'pekora-newbie', yt:'BSkgmMH4tIc', t:'新人さんへの質問に答えるぺこら', en:'Pekora answers "newcomer" questions', ch:'hololive clip (Pekora)', lvl:'hololive · 4-min clip', len:'4:11', holo:true, tier:'clip',
  about:'Pekora answers interview-style questions: favourite food, why she became a VTuber, where her name comes from. The longest clip here, still much easier than a full stream.',
  stops:[
  { at:38, words:[['ひたすら','','single-mindedly'],['頑張る','がんばる','do your best'],['批判','ひはん','criticism'],['それしかない','',"that's all there is"]],
    qs:[ q('「ペコラはひたすら頑張る。それしかない」 means…', "I'll just keep working hard. That's all I can do.", ["I'll stop now.","I'll take a break.",'I need help.'], [19.9,25], 'ひたすら = just keep on. 頑張る = try hard.'),
         q('「批判」 means…', 'criticism', ['praise','support','a question'], [25.1,29], 'ひはん = criticism.') ] },
  { at:64, words:[['好きな食べ物','すきなたべもの','favourite food'],['聞いてよ','きいてよ','ask me!'],['にんじん','','carrot'],['水','みず','water']],
    qs:[ q("What are Pekora's favourite foods?", 'ハンバーガー、にんじん、水', ['ラーメン、寿司、お茶','カレー、パン、牛乳','ケーキ、肉、ジュース'], [47.2,61.4], 'Carrots, of course: she is a rabbit. 水 is the joke.'),
         q('「好きな食べ物とか聞いてよ」 means…', 'Ask me something like my favourite food', ['Tell me your favourite food','I ate my favourite food','Cook my favourite food'], [41.8,47.2], '聞く (きく) = ask. 〜てよ = come on, do ….') ] },
  { at:112, words:[['どうして','','why'],['配信','はいしん','streaming'],['〜から','','because'],['できないなら','','if (I) can\'t']],
    qs:[ q('Why did she want to become a VTuber?', '配信が好きだから', ['お金のため','歌が好きだから','友達に言われたから'], [61.4,71], '配信が好きだからです = because I love streaming.'),
         q('「どうして」 means…', 'why', ['how much','where','who'], [61.4,67.2], 'どうして = why. Same as なぜ / なんで.') ] },
  { at:187, words:[['楽','らく','easy, comfortable'],['仕事','しごと','work, job'],['人による','ひとによる','depends on the person'],['人それぞれ','ひとそれぞれ','everyone is different']],
    qs:[ q('「VTuberは楽ですか」 楽 means…', 'easy', ['fun','famous','rich'], [112.7,115.8], 'らく = easy, not hard. (楽しい = fun, same kanji.)'),
         q('Her answer in the end: 答えは___', '人それぞれ', ['とても楽','とても大変','わからない'], [179.9,184.7], 'ひとそれぞれ = it differs for each person.') ] },
  { at:239, words:[['ありがたい','','grateful'],['数年','すうねん','a few years'],['終わる','おわる','end'],['嬉しい限り','うれしいかぎり','nothing makes me happier']],
    qs:[ q('「とてもありがたいと思っています」 means…', "I'm very grateful", ["I'm very tired","I'm very busy","I'm very sad"], [198.2,201.6], 'ありがたい = thankful.'),
         q('At first she worried VTubers would end in…', '数年', ['数日','数時間','百年'], [207.4,211], 'すうねん = a few years.') ] },
  { at:248, words:[['名前','なまえ','name'],['由来','ゆらい','origin'],['自分で','じぶんで','by myself'],['うさぎ','','rabbit']],
    qs:[ q('Where does the name "Usada Pekora" come from?', 'うさぎ', ['ペンギン','パン','ペコペコ (hungry)'], [239.6,247.7], 'うさぎ (rabbit) → うさだ ぺこら. She thought of it herself.') ] }
  ] }, [
  [ { t:[19.9,25], ja:'ただペコラはひたすらもう頑張る。それしかない。', en:"I'll just keep working hard. That's all there is.", parts:[['ただ','','just'],['ひたすら','','single-mindedly'],['頑張る','がんばる','do my best'],['それしかない','',"there's nothing else"]] },
    { t:[25.1,29], ja:'批判しないでくださいって言ったら、しないでくれるわけじゃないから。', en:"Saying \"please don't criticise me\" doesn't make people stop.", parts:[['批判','ひはん','criticism'],['しないでください','',"please don't"],['って言ったら','っていったら','if you say'],['わけじゃない','',"it's not that…"]] } ],
  [ { t:[41.8,47.2], ja:'新人に聞く質問じゃないんだよ。好きな食べ物とか聞いてよ。', en:"That's not a question for a newcomer. Ask me my favourite food or something.", parts:[['新人','しんじん','newcomer'],['聞く','きく','ask'],['質問','しつもん','question'],['とか','','or something'],['聞いてよ','きいてよ','ask me!']] },
    { t:[47.2,61.4], ja:'好きな食べ物は、えっと、ハンバーガー、にんじん、あと水、辺ですかね。', en:'My favourite foods are… burgers, carrots, and water, I guess.', parts:[['好きな食べ物','すきなたべもの','favourite food'],['えっと','','um'],['にんじん','','carrot'],['あと','','and also'],['辺ですかね','へんですかね','around there, I guess']] } ],
  [ { t:[61.4,71], ja:'どうしてVTuberやりたいって思ったのか…配信が好きだからです。', en:'Why did I want to be a VTuber? Because I love streaming.', parts:[['どうして','','why'],['やりたい','','want to do'],['って思った','っておもった','thought'],['配信','はいしん','streaming'],['好きだから','すきだから','because I like']] },
    { t:[74,80.1], ja:'配信ができないのならば、やってない。', en:"If I couldn't stream, I wouldn't be doing it.", parts:[['できない','','cannot'],['のならば','','if'],['やってない','',"wouldn't be doing it"]] } ],
  [ { t:[112.7,121.5], ja:'VTuberは楽ですかって。自分の好きを仕事にしたら良くないってよく言われてると思うけど…', en:'"Is being a VTuber easy?" People often say turning what you love into a job is a bad idea, but…', parts:[['楽','らく','easy'],['好き','すき','what you love'],['仕事にしたら','しごとにしたら','if you make it your job'],['よく言われてる','よくいわれてる','is often said']] },
    { t:[179.9,184.7], ja:'答えは人それぞれ。これが正しい最適解な気がする。', en:'The answer is different for everyone. I think that is the right answer.', parts:[['答え','こたえ','answer'],['人それぞれ','ひとそれぞれ','depends on the person'],['正しい','ただしい','correct'],['気がする','きがする','I feel']] } ],
  [ { t:[198.2,211], ja:'とてもありがたいと思っています。VTuberというコンテンツは数年で終わっちゃうのかなと思った。', en:"I'm very grateful. I thought VTubers might be over in a few years.", parts:[['ありがたい','','grateful'],['数年で','すうねんで','within a few years'],['終わっちゃう','おわっちゃう','end up finishing'],['のかな','','I wonder']] },
    { t:[221.9,234], ja:'こんなにも長く配信ができて、嬉しい限りです。長く長く続けようと思います。', en:"I'm so happy I've been able to stream this long. I want to keep going for a long, long time.", parts:[['こんなにも','','this much'],['長く','ながく','for a long time'],['嬉しい限り','うれしいかぎり','so very happy'],['続けよう','つづけよう',"let's continue"]] } ],
  [ { t:[239.6,247.7], ja:'ペコラさんの名前の由来は？自分で考えました。うさぎのでうさペコラです。', en:'Where does your name come from? I thought of it myself. Usa from usagi (rabbit), so Usada Pekora.', parts:[['名前','なまえ','name'],['由来','ゆらい','origin'],['自分で','じぶんで','by myself'],['考えました','かんがえました','thought up'],['うさぎ','','rabbit']] } ]
]);
})();
