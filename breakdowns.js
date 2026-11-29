// Key sentence breakdowns per quiz stop: window.LINES['videoId:stopIndex'] = [{ t:[from,to], ja, en, parts:[[word, reading, meaning]] }]
// One or two short lines per stop, so a learner can follow what was just said. Auto-caption lines were cleaned up by ear-friendly guesswork.
window.LINES = {
// ---- Pekora ----
'pekora-talk:0': [
  { t:[418,425], ja:'ちょ待って、水飲む。', en:'Hang on, wait, I\'m getting some water.', parts:[['ちょ','','= ちょっと, a sec'],['待って','まって','wait'],['水','みず','water'],['飲む','のむ','(I\'ll) drink']] },
  { t:[403,412], ja:'喉枯れとるわ。', en:'My throat\'s gone hoarse.', parts:[['喉','のど','throat'],['枯れとる','かれとる','is dried out (dialect of 枯れている)'],['わ','','sentence ending, emphasis']] } ],
'pekora-talk:1': [
  { t:[450,457], ja:'今日ちょっともうゲームする気にも起きないだろう', en:'(I figured) today I wouldn\'t even feel like playing a game.', parts:[['今日','きょう','today'],['ちょっと','','kind of'],['もう','','just, already'],['ゲームする','','play a game'],['気にも起きない','きにもおきない','not even feel like it'],['だろう','','probably']] },
  { t:[470,476], ja:'ちょっと雑談にしてみた', en:'So I tried making it a chat stream.', parts:[['ちょっと','','a little'],['雑談','ざつだん','chatting'],['にしてみた','','tried making it into']] } ],
'pekora-talk:2': [
  { t:[549,558], ja:'みんなに笑顔を届け、元気な配信をすべき', en:'I should bring everyone smiles and do a lively stream.', parts:[['みんなに','','to everyone'],['笑顔','えがお','smiles'],['を届け','をとどけ','deliver, and'],['元気な','げんきな','lively'],['配信','はいしん','stream'],['をすべき','','should do']] } ],
'pekora-talk:3': [
  { t:[643,649], ja:'ポエム思いつかない、どうしよう。', en:'I can\'t think of a poem. What do I do?', parts:[['ポエム','','poem'],['思いつかない','おもいつかない','can\'t come up with'],['どうしよう','','what should I do?']] } ],
'pekora-talk:4': [
  { t:[709,714], ja:'まだ信じられなくない？', en:'You still can\'t believe it, right?', parts:[['まだ','','still'],['信じられなくない？','しんじられなくない','isn\'t it unbelievable? (casual)']] },
  { t:[713,720], ja:'みなとあくあが卒業だって。いや、信じられないよね。', en:'That Minato Aqua is graduating... no, it\'s unbelievable, right?', parts:[['卒業','そつぎょう','graduation (leaving hololive)'],['だって','','they say'],['いや','','no / I mean'],['信じられない','しんじられない','can\'t believe it'],['よね','','right?']] } ],
'pekora-talk:5': [
  { t:[872,880], ja:'しかもその時ご飯の約束もしてたから', en:'And since we\'d also made plans to go eat at that time...', parts:[['しかも','','what\'s more'],['その時','そのとき','at that time'],['ご飯','ごはん','meal'],['の約束','のやくそく','plan / promise for'],['もしてた','','had also made'],['から','','so, because']] } ],
'pekora-talk:6': [
  { t:[1055,1064], ja:'急いでやりたい。いろんなことを遊びたい、アクアと。', en:'I want to do it quickly. I want to play all kinds of things with Aqua.', parts:[['急いで','いそいで','in a hurry'],['やりたい','','want to do'],['いろんな','','all kinds of'],['ことを','','things'],['遊びたい','あそびたい','want to play'],['アクアと','','with Aqua']] } ],

// ---- Miko ----
'miko-return:0': [
  { t:[560,577], ja:'1週間お休みをいただいて、たくさんご心配もご迷惑もおかけしたかな', en:'I took a week off, and I think I caused you a lot of worry and trouble.', parts:[['1週間','いっしゅうかん','one week'],['お休みをいただいて','おやすみを…','I took time off (polite)'],['たくさん','','a lot of'],['ご心配','ごしんぱい','worry'],['ご迷惑','ごめいわく','trouble'],['おかけした','','caused (humble)'],['かな','','I guess']] },
  { t:[598,604], ja:'ちゃんと休めた？ 休めた。', en:'"Did you rest properly?" I did.', parts:[['ちゃんと','','properly'],['休めた','やすめた','was able to rest']] } ],
'miko-return:1': [
  { t:[746,753], ja:'実家に帰省したりとかしてました。', en:'I did things like going back to my family home.', parts:[['実家','じっか','parents\' home'],['に','','to'],['帰省','きせい','going home for a visit'],['したりとか','','doing things like'],['してました','','was doing']] } ],
'miko-return:2': [
  { t:[861,871], ja:'実家に犬が2匹いるのと、猫が1匹いるから', en:'There are two dogs and one cat at my family home, so...', parts:[['実家に','じっかに','at my family home'],['犬','いぬ','dog'],['2匹','にひき','two (animals)'],['いるのと','','there are, and'],['猫','ねこ','cat'],['1匹','いっぴき','one (animal)'],['いるから','','there is, so']] } ],
'miko-return:3': [
  { t:[883,890], ja:'やっぱり犬って上下関係があるんだなってことが分かりました。', en:'I found out that dogs really do have a pecking order.', parts:[['やっぱり','','as expected'],['犬って','いぬって','dogs (topic)'],['上下関係','じょうげかんけい','ranking, pecking order'],['があるんだな','','there is (I realise)'],['ってことが分かりました','…わかりました','I understood that']] } ],
'miko-return:4': [
  { t:[968,980], ja:'もうね、めっちゃ雪景色だった。', en:'It was a total snowscape.', parts:[['もうね','','honestly'],['めっちゃ','','super (casual)'],['雪景色','ゆきげしき','snowy scenery'],['だった','','was']] },
  { t:[988,997], ja:'大谷さんのパネルがあって、それと写真撮りました。', en:'There was an Ohtani cutout, and I took a photo with it.', parts:[['大谷さん','おおたにさん','Shohei Ohtani'],['パネル','','cardboard cutout'],['があって','','there was, and'],['それと','','with that'],['写真','しゃしん','photo'],['撮りました','とりました','took']] } ],
'miko-return:5': [
  { t:[1061,1072], ja:'活動ってありがたいなと思いましたね。時間が本当に長く感じた。', en:'I realised how grateful I am for my work. Time felt really long.', parts:[['活動','かつどう','activities (her streaming work)'],['ありがたい','','something to be grateful for'],['と思いました','とおもいました','I thought'],['時間','じかん','time'],['本当に','ほんとうに','really'],['長く感じた','ながくかんじた','felt long']] } ],
'miko-return:6': [
  { t:[1144,1155], ja:'すいちゃんからLINEで、ハッシュタグのみんなの投稿あるよって', en:'Sui-chan told me on LINE, "There are posts from everyone on the hashtag."', parts:[['すいちゃん','','Hoshimachi Suisei'],['から','','from'],['LINEで','','on LINE'],['ハッシュタグ','','hashtag'],['みんなの','','everyone\'s'],['投稿','とうこう','posts'],['あるよ','','there are'],['って','','(she said)']] } ],

// ---- Fubuki ----
'fubuki-arcade:0': [
  { t:[697,707], ja:'ゲームセンターで一緒に太鼓の達人やったりとか', en:'We did stuff like playing Taiko no Tatsujin together at the arcade.', parts:[['ゲームセンター','','arcade'],['で','','at'],['一緒に','いっしょに','together'],['太鼓の達人','たいこのたつじん','Taiko no Tatsujin'],['やったりとか','','did things like']] } ],
'fubuki-arcade:1': [
  { t:[737,753], ja:'マリンちゃんのフィギュアをとったんですよ。…動かない、動かない！', en:'I went for a Marine figure... it won\'t move, it won\'t move!', parts:[['マリンちゃんの','','Marine\'s'],['フィギュア','','figure'],['をとった','','went for / got'],['んですよ','','you see'],['動かない','うごかない','won\'t move']] } ],
'fubuki-arcade:2': [
  { t:[815,829], ja:'ちっちゃい女の子とお母さんがいて…めちゃめちゃ本当に取れなくて', en:'There was a little girl and her mom... and they really couldn\'t get it.', parts:[['ちっちゃい','','tiny'],['女の子','おんなのこ','girl'],['お母さん','おかあさん','mom'],['がいて','','were there, and'],['めちゃめちゃ','','extremely'],['本当に','ほんとうに','really'],['取れなくて','とれなくて','couldn\'t get it']] } ],
'fubuki-arcade:3': [
  { t:[868,882], ja:'自分のお財布から100円入れて…お母さんも必死だったんですよね。', en:'She put in 100 yen from her own wallet... and her mom was trying desperately too.', parts:[['自分の','じぶんの','her own'],['お財布','おさいふ','wallet'],['から','','from'],['100円','ひゃくえん','100 yen'],['入れて','いれて','put in'],['必死','ひっし','desperate, all-out'],['だったんですよね','','was, you know']] } ],
'fubuki-arcade:4': [
  { t:[983,999], ja:'結果的に取れなかったんですよ。白上は正義の味方になれなかったんです。', en:'In the end I couldn\'t get it. Shirakami couldn\'t be the hero.', parts:[['結果的に','けっかてきに','in the end'],['取れなかった','とれなかった','couldn\'t get it'],['白上','しらかみ','Shirakami (herself)'],['正義の味方','せいぎのみかた','hero, ally of justice'],['になれなかった','','couldn\'t become']] } ],
'fubuki-arcade:5': [
  { t:[1059,1068], ja:'帰りのタクシーで帰ろうと思って並んでる列の一番先頭に', en:'When I lined up for a taxi home, right at the front of the line...', parts:[['帰りの','かえりの','for going home'],['タクシーで','','by taxi'],['帰ろうと思って','かえろうとおもって','thinking I\'d go home'],['並んでる','ならんでる','lining up'],['列','れつ','queue'],['一番先頭','いちばんせんとう','the very front']] } ],
'fubuki-arcade:6': [
  { t:[1114,1122], ja:'あの子を笑顔にしたかった白上のお話でした。', en:'That was the story of Shirakami, who wanted to make that girl smile.', parts:[['あの子','あのこ','that kid'],['を笑顔に','をえがおに','into a smile'],['したかった','','wanted to make'],['お話でした','おはなしでした','was the story']] } ],

// ---- Akane: sakura ----
'akane-sakura:0': [
  { t:[11,18], ja:'東京駅から君津駅までは電車で約1時間半かかります。', en:'From Tokyo Station to Kimitsu Station takes about an hour and a half by train.', parts:[['東京駅','とうきょうえき','Tokyo Station'],['から','','from'],['君津駅','きみつえき','Kimitsu Station'],['まで','','to'],['電車で','でんしゃで','by train'],['約','やく','about'],['1時間半','いちじかんはん','1.5 hours'],['かかります','','takes']] },
  { t:[26,31], ja:'今日はみなさんといっしょに桜を見に行きたいと思います。', en:'Today I\'d like to go see the cherry blossoms with you all.', parts:[['今日は','きょうは','today'],['みなさんと','','with everyone'],['いっしょに','','together'],['桜','さくら','cherry blossoms'],['を見に','をみに','to see'],['行きたいと思います','いきたいとおもいます','I\'d like to go']] } ],
'akane-sakura:1': [
  { t:[50,55], ja:'のどが渇いたので、自動販売機で飲み物を買いたいと思います。', en:'I\'m thirsty, so I\'d like to buy a drink from a vending machine.', parts:[['のどが渇いた','のどがかわいた','I\'m thirsty'],['ので','','so'],['自動販売機で','じどうはんばいきで','at a vending machine'],['飲み物','のみもの','a drink'],['を買いたい','をかいたい','want to buy']] } ],
'akane-sakura:2': [
  { t:[73,81], ja:'この綾鷹というお茶を買いたいと思います。140円です。', en:'I\'ll buy this tea called Ayataka. It\'s 140 yen.', parts:[['この','','this'],['綾鷹','あやたか','Ayataka (a tea brand)'],['という','','called'],['お茶','おちゃ','tea'],['140円','ひゃくよんじゅうえん','140 yen']] },
  { t:[106,112], ja:'おつりが出てきます。', en:'The change comes out.', parts:[['おつり','','change (money back)'],['が出てきます','がでてきます','comes out']] } ],
'akane-sakura:3': [
  { t:[173,178], ja:'ニュースによるともう東京は満開だそうです。', en:'According to the news, Tokyo is already in full bloom.', parts:[['ニュースによると','','according to the news'],['もう','','already'],['東京は','とうきょうは','Tokyo'],['満開','まんかい','full bloom'],['だそうです','','I hear']] },
  { t:[185,192], ja:'まだまだ1割2割くらいしか咲いてないですね。', en:'Only about 10 to 20 percent is blooming so far.', parts:[['まだまだ','','still (not yet)'],['1割2割','いちわりにわり','10–20%'],['くらい','','about'],['しか…ない','','only'],['咲いて','さいて','blooming']] } ],
'akane-sakura:4': [
  { t:[222,229], ja:'あそこに黄色い花が咲いてるの見えるかな？菜の花です。', en:'Can you see the yellow flowers blooming over there? They\'re nanohana.', parts:[['あそこに','','over there'],['黄色い','きいろい','yellow'],['花','はな','flowers'],['咲いてる','さいてる','blooming'],['見えるかな','みえるかな','can you see?'],['菜の花','なのはな','rapeseed flowers']] } ],
'akane-sakura:5': [
  { t:[336,345], ja:'今週ね天気が悪そうなんですよ。一気に散ってしまう可能性があったので', en:'The weather looks bad this week, so the blossoms might all fall at once.', parts:[['今週','こんしゅう','this week'],['天気','てんき','weather'],['悪そう','わるそう','looks bad'],['一気に','いっきに','all at once'],['散ってしまう','ちってしまう','end up falling'],['可能性','かのうせい','possibility']] } ],
'akane-sakura:6': [
  { t:[487,500], ja:'コンビニでお酒や飲み物、食べ物を買ってきて、桜を見ながら飲んだり食べたり', en:'We\'d buy drinks and food at the konbini, then eat and drink while watching the blossoms.', parts:[['コンビニで','','at the konbini'],['お酒','おさけ','alcohol'],['や','','and'],['食べ物','たべもの','food'],['買ってきて','かってきて','buy and bring'],['見ながら','みながら','while watching'],['飲んだり食べたり','のんだりたべたり','drinking and eating']] } ],
'akane-sakura:7': [
  { t:[682,694], ja:'さっき買ったお茶を飲むのを忘れていました。冷たくておいしい。', en:'I forgot to drink the tea I bought earlier. It\'s cold and tasty.', parts:[['さっき','','earlier'],['買った','かった','bought'],['お茶','おちゃ','tea'],['飲むのを','のむのを','drinking'],['忘れていました','わすれていました','had forgotten'],['冷たくて','つめたくて','cold, and'],['おいしい','','tasty']] } ],

// ---- Akane: Tokyo walk ----
'akane-tokyo:0': [
  { t:[7,14], ja:'東京駅から新橋駅まで歩いていきたいと思います。', en:'I\'d like to walk from Tokyo Station to Shimbashi Station.', parts:[['東京駅から','とうきょうえきから','from Tokyo Station'],['新橋駅まで','しんばしえきまで','to Shimbashi Station'],['歩いて','あるいて','on foot'],['いきたいと思います','','I\'d like to go']] },
  { t:[14,21], ja:'この道をまずはまっすぐ進んでみたいと思います。', en:'First I\'ll try going straight along this road.', parts:[['この道','このみち','this road'],['まずは','','first'],['まっすぐ','','straight'],['進んでみたい','すすんでみたい','want to try going']] } ],
'akane-tokyo:1': [
  { t:[65,70], ja:'人が多い。今日日曜日ですからね。', en:'So many people. It\'s Sunday today, after all.', parts:[['人が多い','ひとがおおい','lots of people'],['今日','きょう','today'],['日曜日','にちようび','Sunday'],['ですからね','','because it is, you see']] },
  { t:[83,91], ja:'今日は3時から新橋にある焼肉のお店で撮影をする予定なんです。', en:'Today I\'m planning to film at a yakiniku restaurant in Shimbashi from 3 o\'clock.', parts:[['3時から','さんじから','from 3:00'],['新橋にある','しんばしにある','in Shimbashi'],['焼肉','やきにく','Japanese BBQ'],['お店','おみせ','restaurant'],['撮影','さつえい','filming'],['予定','よてい','plan']] } ],
'akane-tokyo:2': [
  { t:[106,113], ja:'でも自撮り棒を持って撮るのは恥ずかしい。', en:'But filming with a selfie stick is embarrassing.', parts:[['でも','','but'],['自撮り棒','じどりぼう','selfie stick'],['を持って','をもって','holding'],['撮る','とる','to film'],['のは','','(doing that) is'],['恥ずかしい','はずかしい','embarrassing']] } ],
'akane-tokyo:3': [
  { t:[142,149], ja:'もしここに来たい人がいたら最寄り駅は二重橋前駅です。', en:'If you want to come here, the nearest station is Nijubashimae.', parts:[['もし','','if'],['来たい','きたい','want to come'],['人がいたら','ひとがいたら','if there are people'],['最寄り駅','もよりえき','nearest station'],['二重橋前駅','にじゅうばしまええき','Nijubashimae Station']] } ],
'akane-tokyo:4': [
  { t:[251,262], ja:'けっこう広いんですよね。テニスコートとかもあるし、池もあるし噴水もあります。', en:'It\'s pretty big. There are tennis courts, a pond and a fountain too.', parts:[['けっこう','','quite'],['広い','ひろい','spacious'],['とかも','','things like… also'],['あるし','','there is, and'],['池','いけ','pond'],['噴水','ふんすい','fountain']] } ],
'akane-tokyo:5': [
  { t:[317,330], ja:'日比谷公園、明治36年開園。明治36年は1903年。', en:'Hibiya Park, opened in Meiji 36. Meiji 36 is 1903.', parts:[['日比谷公園','ひびやこうえん','Hibiya Park'],['明治36年','めいじさんじゅうろくねん','Meiji year 36'],['開園','かいえん','park opening']] } ],
'akane-tokyo:6': [
  { t:[358,364], ja:'東京駅から新橋駅まではJRで2駅です。', en:'From Tokyo to Shimbashi is two stops on the JR line.', parts:[['JRで','','on JR (rail)'],['2駅','ふたえき','two stations']] },
  { t:[380,388], ja:'たぶん東京駅から新橋駅まで歩いたら20分くらいなんじゃないかなと思います。', en:'I think walking from Tokyo to Shimbashi takes about 20 minutes.', parts:[['たぶん','','probably'],['歩いたら','あるいたら','if you walk'],['20分','にじゅっぷん','20 minutes'],['くらい','','about'],['なんじゃないかな','','isn\'t it? (soft guess)']] } ],
'akane-tokyo:7': [
  { t:[403,410], ja:'好きなことを仕事にしなきゃダメですか？っていう質問です。', en:'The question was: "Do you have to make what you love your job?"', parts:[['好きなこと','すきなこと','things you love'],['を仕事に','をしごとに','into a job'],['しなきゃダメ','','must do'],['っていう','','called'],['質問','しつもん','question']] } ],
'akane-tokyo:8': [
  { t:[612,619], ja:'でも実は私今胃の調子があんまり良くない。', en:'But actually, my stomach isn\'t feeling great right now.', parts:[['実は','じつは','actually'],['私','わたし','I'],['今','いま','now'],['胃','い','stomach'],['の調子','のちょうし','condition'],['あんまり良くない','あんまりよくない','not very good']] } ],
'akane-tokyo:9': [
  { t:[721,731], ja:'SNSで見るその人の生活は、その人の生活のうちのほんの少しです。', en:'The life you see on social media is only a tiny part of that person\'s life.', parts:[['SNSで見る','SNSでみる','that you see on social media'],['その人の','そのひとの','that person\'s'],['生活','せいかつ','life'],['のうちの','','out of'],['ほんの少し','ほんのすこし','just a tiny bit']] } ],
};
