// ===== 駅データ =====
// 形式: [駅名, 読み, 路線] = 現存駅 / [駅名, 読み, 路線, 廃止年] = 廃止駅
//       [駅名, 読み, 路線, "2027予定"] = 2027年3月廃止予定（まだ現存）
var RAW = [
// ---- 現存：函館本線・千歳線・札沼線 ----
["札幌","さっぽろ","函館本線"],["小樽","おたる","函館本線"],["手稲","ていね","函館本線"],
["江別","えべつ","函館本線"],["野幌","のっぽろ","函館本線"],["苗穂","なえぼ","函館本線"],
["桑園","そうえん","函館本線"],["琴似","ことに","函館本線"],["星置","ほしおき","函館本線"],
["銭函","ぜにばこ","函館本線"],["朝里","あさり","函館本線"],["南小樽","みなみおたる","函館本線"],
["余市","よいち","函館本線"],["仁木","にき","函館本線"],["倶知安","くっちゃん","函館本線"],
["比羅夫","ひらふ","函館本線","2027予定"],["蘭越","らんこし","函館本線"],["熱郛","ねっぷ","函館本線"],
["黒松内","くろまつない","函館本線"],["国縫","くんぬい","函館本線"],["八雲","やくも","函館本線"],
["山崎","やまざき","函館本線","2027予定"],["赤井川","あかいがわ","函館本線","2027予定"],
["鹿部","しかべ","函館本線"],["渡島砂原","おしまさわら","函館本線"],["森","もり","函館本線"],
["大沼公園","おおぬまこうえん","函館本線"],["大沼","おおぬま","函館本線"],["七飯","ななえ","函館本線"],
["五稜郭","ごりょうかく","函館本線"],["函館","はこだて","函館本線"],["新函館北斗","しんはこだてほくと","函館本線"],
["岩見沢","いわみざわ","函館本線"],["美唄","びばい","函館本線"],["砂川","すながわ","函館本線"],
["奈井江","ないえ","函館本線"],["滝川","たきかわ","函館本線"],["深川","ふかがわ","函館本線"],
["旭川","あさひかわ","函館本線"],
["恵庭","えにわ","千歳線"],["千歳","ちとせ","千歳線"],["新千歳空港","しんちとせくうこう","千歳線"],
["北広島","きたひろしま","千歳線"],["島松","しままつ","千歳線"],["長都","おさつ","千歳線"],
["南千歳","みなみちとせ","千歳線"],["植苗","うえなえ","千歳線"],
["篠路","しのろ","札沼線"],["拓北","たくほく","札沼線"],["太美","ふとみ","札沼線"],["当別","とうべつ","札沼線"],
// ---- 現存：室蘭本線・日高本線・石勝線 ----
["苫小牧","とまこまい","室蘭本線"],["伊達紋別","だてもんべつ","室蘭本線"],["東室蘭","ひがしむろらん","室蘭本線"],
["室蘭","むろらん","室蘭本線"],["登別","のぼりべつ","室蘭本線"],["洞爺","とうや","室蘭本線"],
["長万部","おしゃまんべ","室蘭本線"],["栗丘","くりおか","室蘭本線","2027予定"],["栗山","くりやま","室蘭本線"],
["由仁","ゆに","室蘭本線"],["追分","おいわけ","室蘭本線"],["早来","はやきた","室蘭本線"],
["遠浅","とあさ","室蘭本線"],["沼ノ端","ぬまのはた","室蘭本線"],["白老","しらおい","室蘭本線"],
["社台","しゃだい","室蘭本線"],["虎杖浜","こじょうはま","室蘭本線"],["竹浦","たけうら","室蘭本線"],
["北舟岡","きたふなおか","室蘭本線"],["黄金","こがね","室蘭本線"],["崎守","さきもり","室蘭本線"],
["母恋","ぼこい","室蘭本線"],
["勇払","ゆうふつ","日高本線"],["浜厚真","はまあつま","日高本線"],["鵡川","むかわ","日高本線"],
["川端","かわばた","石勝線"],["新夕張","しんゆうばり","石勝線"],["占冠","しむかっぷ","石勝線"],
["トマム","とまむ","石勝線"],
// ---- 現存：富良野線・根室本線 ----
["美瑛","びえい","富良野線"],["富良野","ふらの","富良野線"],["上富良野","かみふらの","富良野線"],
["中富良野","なかふらの","富良野線"],["鹿討","しかうち","富良野線"],["上美瑛","かみびえい","富良野線"],
["北美瑛","きたびえい","富良野線"],["千代ヶ岡","ちよがおか","富良野線"],["西聖和","にしせいわ","富良野線"],
["神楽岡","かぐらおか","富良野線"],
["赤平","あかびら","根室本線"],["芦別","あしべつ","根室本線"],["野花南","のかなん","根室本線"],
["新得","しんとく","根室本線"],["十勝清水","とかちしみず","根室本線"],["御影","みかげ","根室本線"],
["芽室","めむろ","根室本線"],["帯広","おびひろ","根室本線"],["札内","さつない","根室本線"],
["幕別","まくべつ","根室本線"],["池田","いけだ","根室本線"],["豊頃","とよころ","根室本線"],
["浦幌","うらほろ","根室本線"],["白糠","しらぬか","根室本線"],["音別","おんべつ","根室本線"],
["庶路","しょろ","根室本線"],["大楽毛","おたのしけ","根室本線"],["釧路","くしろ","根室本線"],
["東釧路","ひがしくしろ","根室本線"],["遠矢","とおや","根室本線"],["門静","かどしず","根室本線"],
["厚岸","あっけし","根室本線"],["茶内","ちゃない","根室本線"],["浜中","はまなか","根室本線"],
["姉別","あねべつ","根室本線"],["厚床","あっとこ","根室本線"],["別当賀","べっとが","根室本線"],
["落石","おちいし","根室本線"],["昆布盛","こんぶもり","根室本線"],["西和田","にしわだ","根室本線"],
["根室","ねむろ","根室本線"],
// ---- 現存：釧網本線・石北本線 ----
["標茶","しべちゃ","釧網本線"],["摩周","ましゅう","釧網本線"],["釧路湿原","くしろしつげん","釧網本線"],
["細岡","ほそおか","釧網本線"],["塘路","とうろ","釧網本線"],["茅沼","かやぬま","釧網本線"],
["磯分内","いそぶんない","釧網本線"],["美留和","びるわ","釧網本線"],["川湯温泉","かわゆおんせん","釧網本線"],
["札弦","さっつる","釧網本線"],["清里町","きよさとちょう","釧網本線"],["中斜里","なかしゃり","釧網本線"],
["知床斜里","しれとこしゃり","釧網本線"],["止別","やむべつ","釧網本線"],["浜小清水","はまこしみず","釧網本線"],
["藻琴","もこと","釧網本線"],["鱒浦","ますうら","釧網本線"],["網走","あばしり","釧網本線"],
["上川","かみかわ","石北本線"],["北見","きたみ","石北本線"],["新旭川","しんあさひかわ","石北本線"],
["当麻","とうま","石北本線"],["伊香牛","いかうし","石北本線"],["愛別","あいべつ","石北本線"],
["安足間","あんたろま","石北本線"],["白滝","しらたき","石北本線"],["丸瀬布","まるせっぷ","石北本線"],
["瀬戸瀬","せとせ","石北本線"],["遠軽","えんがる","石北本線"],["安国","やすこく","石北本線"],
["生田原","いくたはら","石北本線"],["留辺蘂","るべしべ","石北本線"],["相内","あいのない","石北本線"],
["東相内","ひがしあいのない","石北本線"],["緋牛内","ひうしない","石北本線"],["端野","たんの","石北本線"],
["美幌","びほろ","石北本線"],["女満別","めまんべつ","石北本線"],["呼人","よびと","石北本線"],
// ---- 現存：宗谷本線・道南いさりび鉄道線 ----
["士別","しべつ","宗谷本線"],["名寄","なよろ","宗谷本線"],["稚内","わっかない","宗谷本線"],
["永山","ながやま","宗谷本線"],["比布","ぴっぷ","宗谷本線"],["蘭留","らんる","宗谷本線"],
["塩狩","しおかり","宗谷本線"],["和寒","わっさむ","宗谷本線"],["剣淵","けんぶち","宗谷本線"],
["瑞穂","みずほ","宗谷本線","2027予定"],["多寄","たよろ","宗谷本線"],["風連","ふうれん","宗谷本線"],
["美深","びふか","宗谷本線"],["天塩川温泉","てしおがわおんせん","宗谷本線"],["咲来","さっくる","宗谷本線"],
["音威子府","おといねっぷ","宗谷本線"],["佐久","さく","宗谷本線"],["天塩中川","てしおなかがわ","宗谷本線"],
["問寒別","といかんべつ","宗谷本線"],["糠南","ぬかなん","宗谷本線"],["幌延","ほろのべ","宗谷本線"],
["豊富","とよとみ","宗谷本線"],["兜沼","かぶとぬま","宗谷本線"],["勇知","ゆうち","宗谷本線"],
["南稚内","みなみわっかない","宗谷本線"],
["木古内","きこない","道南いさりび鉄道線"],["七重浜","ななえはま","道南いさりび鉄道線"],
["久根別","くねべつ","道南いさりび鉄道線"],["上磯","かみいそ","道南いさりび鉄道線"],
["茂辺地","もへじ","道南いさりび鉄道線"],["渡島当別","おしまとうべつ","道南いさりび鉄道線"],
["釜谷","かまや","道南いさりび鉄道線"],["泉沢","いずみさわ","道南いさりび鉄道線"],
["札苅","さつかり","道南いさりび鉄道線"],

// ---- 廃止：日高本線（2021年 鵡川〜様似）----
["汐見","しおみ","日高本線",2021],["富川","とみかわ","日高本線",2021],["日高門別","ひだかもんべつ","日高本線",2021],
["豊郷","とよさと","日高本線",2021],["清畠","きよはた","日高本線",2021],["厚賀","あつが","日高本線",2021],
["大狩部","おおかりべ","日高本線",2021],["節婦","せっぷ","日高本線",2021],["新冠","にいかっぷ","日高本線",2021],
["静内","しずない","日高本線",2021],["東静内","ひがししずない","日高本線",2021],["春立","はるたち","日高本線",2021],
["日高東別","ひだかとうべつ","日高本線",2021],["日高三石","ひだかみついし","日高本線",2021],
["蓬栄","ほうえい","日高本線",2021],["本桐","ほんきり","日高本線",2021],["荻伏","おぎふし","日高本線",2021],
["絵笛","えふえ","日高本線",2021],["浦河","うらかわ","日高本線",2021],["東町","ひがしちょう","日高本線",2021],
["日高幌別","ひだかほろべつ","日高本線",2021],["鵜苫","うとま","日高本線",2021],
["西様似","にしさまに","日高本線",2021],["様似","さまに","日高本線",2021],
// ---- 廃止：留萌本線（2016 / 2023 / 2026）----
["瀬越","せごし","留萌本線",2016],["礼受","れうけ","留萌本線",2016],["阿分","あふん","留萌本線",2016],
["信砂","のぶしゃ","留萌本線",2016],["舎熊","しゃぐま","留萌本線",2016],["朱文別","しゅもんべつ","留萌本線",2016],
["箸別","はしべつ","留萌本線",2016],["増毛","ましけ","留萌本線",2016],
["真布","まっぷ","留萌本線",2023],["恵比島","えびしま","留萌本線",2023],["峠下","とうげした","留萌本線",2023],
["幌糠","ほろぬか","留萌本線",2023],["藤山","ふじやま","留萌本線",2023],["大和田","おおわだ","留萌本線",2023],
["留萌","るもい","留萌本線",2023],
["北一已","きたいちやん","留萌本線",2026],["秩父別","ちっぷべつ","留萌本線",2026],
["北秩父別","きたちっぷべつ","留萌本線",2026],["石狩沼田","いしかりぬまた","留萌本線",2026],
// ---- 廃止：札沼線（2020年 北海道医療大学〜新十津川）----
["石狩金沢","いしかりかなざわ","札沼線",2020],["本中小屋","もとなかごや","札沼線",2020],
["中小屋","なかごや","札沼線",2020],["月ヶ岡","つきがおか","札沼線",2020],["知来乙","ちらいおつ","札沼線",2020],
["石狩月形","いしかりつきがた","札沼線",2020],["豊ヶ岡","とよがおか","札沼線",2020],
["札比内","さっぴない","札沼線",2020],["晩生内","おそきない","札沼線",2020],["札的","さってき","札沼線",2020],
["浦臼","うらうす","札沼線",2020],["鶴沼","つるぬま","札沼線",2020],["於札内","おさつない","札沼線",2020],
["南下徳富","みなみしもとっぷ","札沼線",2020],["下徳富","しもとっぷ","札沼線",2020],
["新十津川","しんとつかわ","札沼線",2020],
// ---- 廃止：江差線（2014年 木古内〜江差）----
["渡島鶴岡","おしまつるおか","江差線",2014],["吉堀","よしぼり","江差線",2014],["神明","しんめい","江差線",2014],
["湯ノ岱","ゆのたい","江差線",2014],["宮越","みやこし","江差線",2014],["桂岡","かつらおか","江差線",2014],
["中須田","なかすだ","江差線",2014],["上ノ国","かみのくに","江差線",2014],["江差","えさし","江差線",2014],
// ---- 廃止：根室本線（2024年 富良野〜新得）ほか ----
["布部","ぬのべ","根室本線",2024],["山部","やまべ","根室本線",2024],["下金山","しもかなやま","根室本線",2024],
["金山","かなやま","根室本線",2024],["東鹿越","ひがししかごえ","根室本線",2024],
["幾寅","いくとら","根室本線",2024],["落合","おちあい","根室本線",2024],
["羽帯","はおび","根室本線",2018],["直別","ちょくべつ","根室本線",2019],["尺別","しゃくべつ","根室本線",2019],
["初田牛","はったうし","根室本線",2019],["古瀬","ふるせ","根室本線",2020],["糸魚沢","いといざわ","根室本線",2022],
["花咲","はなさき","根室本線",2016],["東根室","ひがしねむろ","根室本線",2025],["東滝川","ひがしたきかわ","根室本線",2025],
// ---- 廃止：石勝線夕張支線（2019）----
["沼ノ沢","ぬまのさわ","石勝線夕張支線",2019],["南清水沢","みなみしみずさわ","石勝線夕張支線",2019],
["清水沢","しみずさわ","石勝線夕張支線",2019],["鹿ノ谷","しかのたに","石勝線夕張支線",2019],
["夕張","ゆうばり","石勝線夕張支線",2019],
// ---- 廃止：天北線（1989）----
["上音威子府","かみおといねっぷ","天北線",1989],["小頓別","ことんべつ","天北線",1989],
["上頓別","かみとんべつ","天北線",1989],["敏音知","ぴんねしり","天北線",1989],
["中頓別","なかとんべつ","天北線",1989],["下頓別","しもとんべつ","天北線",1989],
["浜頓別","はまとんべつ","天北線",1989],["鬼志別","おにしべつ","天北線",1989],
// ---- 廃止：名寄本線（1989）----
["下川","しもかわ","名寄本線",1989],["一ノ橋","いちのはし","名寄本線",1989],
["上興部","かみおこっぺ","名寄本線",1989],["西興部","にしおこっぺ","名寄本線",1989],
["中興部","なかおこっぺ","名寄本線",1989],["興部","おこっぺ","名寄本線",1989],
["沙留","さるる","名寄本線",1989],["渚滑","しょこつ","名寄本線",1989],["紋別","もんべつ","名寄本線",1989],
["中湧別","なかゆうべつ","名寄本線",1989],["上湧別","かみゆうべつ","名寄本線",1989],["湧別","ゆうべつ","名寄本線",1989],
// ---- 廃止：深名線（1995）----
["多度志","たどし","深名線",1995],["鷹泊","たかどまり","深名線",1995],["幌加内","ほろかない","深名線",1995],
["添牛内","そえうしない","深名線",1995],["朱鞠内","しゅまりない","深名線",1995],
["北母子里","きたもしり","深名線",1995],["天塩弥生","てしおやよい","深名線",1995],
// ---- 廃止：ふるさと銀河線（2006）----
["様舞","さままい","ふるさと銀河線",2006],["本別","ほんべつ","ふるさと銀河線",2006],
["足寄","あしょろ","ふるさと銀河線",2006],["愛冠","あいかっぷ","ふるさと銀河線",2006],
["陸別","りくべつ","ふるさと銀河線",2006],["置戸","おけと","ふるさと銀河線",2006],
["訓子府","くんねっぷ","ふるさと銀河線",2006],["上常呂","かみところ","ふるさと銀河線",2006],
// ---- 廃止：標津線（1989）----
["多和","たわ","標津線",1989],["西春別","にししゅんべつ","標津線",1989],["上春別","かみしゅんべつ","標津線",1989],
["計根別","けねべつ","標津線",1989],["中標津","なかしべつ","標津線",1989],["川北","かわきた","標津線",1989],
["根室標津","ねむろしべつ","標津線",1989],["別海","べっかい","標津線",1989],["奥行臼","おくゆきうす","標津線",1989],
// ---- 廃止：松前線（1988）----
["渡島知内","おしましりうち","松前線",1988],["湯ノ里","ゆのさと","松前線",1988],["千軒","せんげん","松前線",1988],
["渡島福島","おしまふくしま","松前線",1988],["白符","しらふ","松前線",1988],
["渡島吉岡","おしまよしおか","松前線",1988],["及部","およべ","松前線",1988],["松前","まつまえ","松前線",1988],
// ---- 廃止：羽幌線（1987）----
["小平","おびら","羽幌線",1987],["鬼鹿","おにしか","羽幌線",1987],["力昼","りきびる","羽幌線",1987],
["古丹別","こたんべつ","羽幌線",1987],["苫前","とままえ","羽幌線",1987],["羽幌","はぼろ","羽幌線",1987],
["初山別","しょさんべつ","羽幌線",1987],["遠別","えんべつ","羽幌線",1987],["天塩","てしお","羽幌線",1987],
// ---- 廃止：広尾線（1987）・湧網線（1987）・士幌線（1987）----
["愛国","あいこく","広尾線",1987],["幸福","こうふく","広尾線",1987],["中札内","なかさつない","広尾線",1987],
["更別","さらべつ","広尾線",1987],["忠類","ちゅうるい","広尾線",1987],["大樹","たいき","広尾線",1987],
["豊似","とよに","広尾線",1987],["広尾","ひろお","広尾線",1987],
["芭露","ばろう","湧網線",1987],["計呂地","けろち","湧網線",1987],["佐呂間","さろま","湧網線",1987],
["浜佐呂間","はまさろま","湧網線",1987],["常呂","ところ","湧網線",1987],["能取","のとろ","湧網線",1987],
["卯原内","うばらない","湧網線",1987],["二見ヶ岡","ふたみがおか","湧網線",1987],
["士幌","しほろ","士幌線",1987],["上士幌","かみしほろ","士幌線",1987],["糠平","ぬかびら","士幌線",1987],
["十勝三股","とかちみつまた","士幌線",1987],
// ---- 廃止：その他の廃線 ----
["今金","いまかね","瀬棚線",1987],["北檜山","きたひやま","瀬棚線",1987],["瀬棚","せたな","瀬棚線",1987],
["岩内","いわない","岩内線",1985],
["壮瞥","そうべつ","胆振線",1986],["蟠渓","ばんけい","胆振線",1986],["喜茂別","きもべつ","胆振線",1986],
["京極","きょうごく","胆振線",1986],
["三笠","みかさ","幌内線",1987],["幾春別","いくしゅんべつ","幌内線",1987],
["歌志内","うたしない","歌志内線",1988],
["穂別","ほべつ","富内線",1986],["富内","とみうち","富内線",1986],
["津別","つべつ","相生線",1985],["北見相生","きたみあいおい","相生線",1985],
["仁宇布","にうぷ","美幸線",1985],["枝幸","えさし","美幸線",1985],
["雄武","おうむ","興浜北線",1985],["北見枝幸","きたみえさし","興浜北線",1985],
["上渚滑","かみしょこつ","渚滑線",1985],
["上茶路","かみちゃろ","白糠線",1983],["北進","ほくしん","白糠線",1983],
// ---- 廃止：現存路線上の近年の廃駅 ----
["南比布","みなみぴっぷ","宗谷本線",2021],["下士別","しもしべつ","宗谷本線",2021],
["歌内","うたない","宗谷本線",2022],["初野","はつの","宗谷本線",2024],["恩根内","おんねない","宗谷本線",2024],
["南幌延","みなみほろのべ","宗谷本線",2025],["抜海","ばっかい","宗谷本線",2025],
["上白滝","かみしらたき","石北本線",2016],["旧白滝","きゅうしらたき","石北本線",2016],
["下白滝","しもしらたき","石北本線",2016]
];

var STATIONS = RAW.map(function (r) {
return {
name: r[0],
reading: r[1],
route: r[2],
year: (typeof r[3] === "number") ? r[3] : null,
soon: r[3] === "2027予定"
};
});
var GONE = STATIONS.filter(function (s) { return s.year !== null; });
var ALIVE = STATIONS.filter(function (s) { return s.year === null; });

// 難読チャレンジの出題プール（読み間違えやすい駅）
var HARD_NAMES = [
"長万部","標茶","厚岸","士別","稚内","伊達紋別","摩周","美瑛",
"倶知安","熱郛","黒松内","国縫","虎杖浜","母恋","長都","鵡川",
"鹿討","野花南","庶路","大楽毛","姉別","別当賀","昆布盛","塘路",
"磯分内","止別","藻琴","伊香牛","安足間","丸瀬布","留辺蘂","緋牛内",
"女満別","比布","塩狩","咲来","音威子府","問寒別","糠南","兜沼",
"茂辺地","札苅","節婦","新冠","絵笛","様似","増毛","礼受",
"阿分","舎熊","朱文別","真布","晩生内","知来乙","札的","於札内",
"下徳富","幾寅","東鹿越","朱鞠内","幌加内","添牛内","敏音知","鬼志別",
"興部","渚滑","訓子府","陸別","計根別","奥行臼","力昼","芭露",
"計呂地","初山別","抜海","糸魚沢","初田牛","蟠渓"
];

var MODES = {
all:       { label: "全駅クイズ",     count: 15, key: "nandoku_best_all" },
abolished: { label: "廃止駅クイズ",   count: 10, key: "nandoku_best_abolished" },
challenge: { label: "難読チャレンジ", count: 10, key: "nandoku_best_challenge" }
};

// ===== 状態 =====
var state = { mode: "all", questions: [], idx: 0, score: 0, answered: false, log: [] };

function shuffle(arr) {
var a = arr.slice();
for (var i = a.length - 1; i > 0; i--) {
var j = Math.floor(Math.random() * (i + 1));
var t = a[i]; a[i] = a[j]; a[j] = t;
}
return a;
}
function todayStamp() {
var d = new Date();
function p(n) { return (n < 10 ? "0" : "") + n; }
return d.getFullYear() + "." + p(d.getMonth() + 1) + "." + p(d.getDate());
}
function todayJP() {
var d = new Date();
return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
}
function showScreen(id) {
var screens = document.querySelectorAll(".screen");
for (var i = 0; i < screens.length; i++) screens[i].classList.remove("active");
document.getElementById(id).classList.add("active");
window.scrollTo(0, 0);
}
function getBest(key) {
try {
var v = localStorage.getItem(key);
return v === null ? null : JSON.parse(v);
} catch (e) { return null; }
}
function setBest(key, val) {
try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
function rankFor(score, total) {
if (score === total) return "駅名博士";
if (score / total >= 0.8) return "ベテラン乗り鉄";
if (score / total >= 0.5) return "旅人見習い";
return "これからの駅めぐりさん";
}
function statusBadge(q) {
if (q.year !== null) return '<span class="badge gone">' + q.year + '年廃止</span>';
if (q.soon) return '<span class="badge soon">2027年3月廃止予定</span>';
return '<span class="badge alive">現存</span>';
}
function statusText(q) {
if (q.year !== null) return q.year + "年廃止";
if (q.soon) return "2027年3月廃止予定";
return "現存";
}

// ===== トップ画面 =====
function renderCounts() {
document.getElementById("count-total").textContent = STATIONS.length;
document.getElementById("count-alive").textContent = ALIVE.length;
document.getElementById("count-gone").textContent = GONE.length;
document.getElementById("ticket-no").textContent =
"No. " + ("000" + STATIONS.length).slice(-4);
}
function renderBest() {
var lines = [];
Object.keys(MODES).forEach(function (m) {
var best = getBest(MODES[m].key);
var el = document.getElementById("best-" + m);
if (best) {
el.textContent = "最高記録： " + best.score + " / " + best.total + "問（" + best.rank + "）";
el.classList.remove("none");
lines.push(MODES[m].label + "： <b>" + best.score + " / " + best.total + "問</b>　" + best.rank + "（" + best.date + "）");
} else {
el.textContent = "最高記録： まだ記録がありません";
el.classList.add("none");
}
});
var strip = document.getElementById("best-strip");
if (lines.length) {
strip.style.display = "block";
document.getElementById("best-strip-body").innerHTML = lines.join("<br />");
} else {
strip.style.display = "none";
}
}

// ===== クイズ開始 =====
function startQuiz(mode) {
state.mode = mode;
state.idx = 0;
state.score = 0;
state.log = [];
var pool;
if (mode === "abolished") {
pool = GONE;
} else if (mode === "challenge") {
pool = STATIONS.filter(function (s) { return HARD_NAMES.indexOf(s.name) >= 0; });
} else {
pool = STATIONS;
}
state.questions = shuffle(pool).slice(0, MODES[mode].count);
document.getElementById("quiz-mode-label").textContent = MODES[mode].label;
document.getElementById("stamp-date").textContent = todayStamp();
showScreen("screen-quiz");
renderQuestion();
}

// ===== 紛らわしい誤答づくり =====
// 方針: ランダムな駅の読みは明らかに違うので使わない。
//  (1) 正解の読みを1か所だけ変えた「ありそうな誤読」を生成する
//      （清濁の違い・小さい「っ」や「ん」の有無・長音の有無・
//        小さい「ゃゅょ」の違い・母音や似た音への置き換え）
//  (2) 実在の読みの中から、長さ・頭の音・語尾が正解に近いものを選ぶ
// 全駅／廃止駅は (1)2つ＋(2)1つ、難読チャレンジは (1)3つで強めにする。
// 生成した誤読は、実在する駅の読みと一致するものは除く
// （別の駅の正しい読みを誤答にしないため）。
var READING_SET = {};
STATIONS.forEach(function (s) { READING_SET[s.reading] = true; });

var SMALL_KANA = "ゃゅょぁぃぅぇぉ";
function splitMorae(s) {
var out = [];
for (var i = 0; i < s.length; i++) {
var c = s.charAt(i);
if (SMALL_KANA.indexOf(c) >= 0 && out.length) out[out.length - 1] += c;
else out.push(c);
}
return out;
}
function moraVowel(m) {
if (m.length > 1) {
var small = m.charAt(1);
if (small === "ゃ" || small === "ぁ") return "a";
if (small === "ゅ" || small === "ぅ") return "u";
if (small === "ょ" || small === "ぉ") return "o";
if (small === "ぃ") return "i";
if (small === "ぇ") return "e";
}
var c = m.charAt(0);
if ("あかさたなはまやらわがざだばぱ".indexOf(c) >= 0) return "a";
if ("いきしちにひみりぎじぢびぴ".indexOf(c) >= 0) return "i";
if ("うくすつぬふむゆるぐずづぶぷ".indexOf(c) >= 0) return "u";
if ("えけせてねへめれげぜでべぺ".indexOf(c) >= 0) return "e";
if ("おこそとのほもよろをごぞどぼぽ".indexOf(c) >= 0) return "o";
return null; // ん・っ
}
function isPlausibleReading(s) {
if (s.length < 2) return false;
if ("んっをゃゅょぁぃぅぇぉ".indexOf(s.charAt(0)) >= 0) return false;
if (s.charAt(s.length - 1) === "っ") return false;
if (/っっ|んん|っん|んっ/.test(s)) return false;
// 小さい「っ」は か・さ・た・ぱ行の前だけ
for (var i = 0; i < s.length - 1; i++) {
if (s.charAt(i) === "っ" &&
"かきくけこさしすせそたちつてとぱぴぷぺぽ".indexOf(s.charAt(i + 1)) < 0) return false;
}
return true;
}

var DAKU_VARIANTS = {
"か":["が"],"き":["ぎ"],"く":["ぐ"],"け":["げ"],"こ":["ご"],
"さ":["ざ"],"し":["じ"],"す":["ず"],"せ":["ぜ"],"そ":["ぞ"],
"た":["だ"],"ち":["じ"],"つ":["ず"],"て":["で"],"と":["ど"],
"は":["ば","ぱ"],"ひ":["び","ぴ"],"ふ":["ぶ","ぷ"],"へ":["べ","ぺ"],"ほ":["ぼ","ぽ"],
"が":["か"],"ぎ":["き"],"ぐ":["く"],"げ":["け"],"ご":["こ"],
"ざ":["さ"],"じ":["し"],"ず":["す"],"ぜ":["せ"],"ぞ":["そ"],
"だ":["た"],"ぢ":["ち"],"づ":["つ"],"で":["て"],"ど":["と"],
"ば":["は","ぱ"],"び":["ひ","ぴ"],"ぶ":["ふ","ぷ"],"べ":["へ","ぺ"],"ぼ":["ほ","ぽ"],
"ぱ":["は","ば"],"ぴ":["ひ","び"],"ぷ":["ふ","ぶ"],"ぺ":["へ","べ"],"ぽ":["ほ","ぼ"]
};
var SIMILAR_VARIANTS = {
"し":["ち"],"ち":["し"],"つ":["す"],"す":["つ"],
"ふ":["ほ"],"ほ":["ふ"],"は":["わ"],"わ":["は","や"],"や":["わ"],"へ":["え"],"え":["へ"]
};
var VOWEL_ROWS = [
"あいうえお","かきくけこ","さしすせそ","たちつてと","なにぬねの",
"はひふへほ","まみむめも","やゆよ","らりるれろ",
"がぎぐげご","ざじずぜぞ","だぢづでど","ばびぶべぼ","ぱぴぷぺぽ"
];

// 正解の読みを1か所だけ変えた誤読の候補を全部つくる
function generateMisreadings(reading) {
var morae = splitMorae(reading);
var pool = [];
var seen = {};
function add(moraList, type, pos) {
var text = moraList.join("");
if (text === reading || seen[text]) return;
if (READING_SET[text]) return; // 実在の読みは生成誤読にしない
if (!isPlausibleReading(text)) return;
if (Math.abs(splitMorae(text).length - morae.length) > 1) return;
seen[text] = true;
pool.push({ text: text, type: type, pos: pos });
}
function replaced(i, newMora) {
var copy = morae.slice();
copy[i] = newMora;
return copy;
}
function inserted(i, kana) { // morae[i] の前に挿入
var copy = morae.slice();
copy.splice(i, 0, kana);
return copy;
}
function removed(i) {
var copy = morae.slice();
copy.splice(i, 1);
return copy;
}

morae.forEach(function (m, i) {
var base = m.charAt(0);
var tail = m.slice(1); // 小さい「ゃ」など

// 清濁の違い（べ↔ぺ、が↔か など）
(DAKU_VARIANTS[base] || []).forEach(function (v) {
add(replaced(i, v + tail), "daku", i);
});
// 似た音への置き換え（し↔ち、ふ↔ほ、は↔わ など。語末のは↔わ・へ↔えは除く）
(SIMILAR_VARIANTS[base] || []).forEach(function (v) {
if (i === morae.length - 1 &&
("はへえ".indexOf(base) >= 0 || (base === "わ" && v === "は"))) return;
add(replaced(i, v + tail), "similar", i);
});
// 母音の違い（隣の母音へ。さまに→さまね、しゃ→しょ など）
if (m.length === 1 && "あいうえお".indexOf(base) < 0) {
VOWEL_ROWS.forEach(function (row) {
var at = row.indexOf(base);
if (at < 0) return;
[at - 1, at + 1].forEach(function (j) {
if (j < 0 || j >= row.length) return;
var v = row.charAt(j);
if (v === "ぢ") v = "じ";
if (v === "づ") v = "ず";
add(replaced(i, v), "vowel", i);
});
});
} else if (m.length > 1 && "ゃゅょ".indexOf(tail) >= 0) {
var smalls = "ゃゅょ";
var atS = smalls.indexOf(tail);
[atS - 1, atS + 1].forEach(function (j) {
if (j < 0 || j >= smalls.length) return;
add(replaced(i, base + smalls.charAt(j)), "vowel", i);
});
// 小さい「ゃ」を落とす／大きく書く（しゃ→し／しや）
add(replaced(i, base), "small", i);
add(replaced(i, base + "やゆよ".charAt(atS)), "small", i);
}
// 小さい「ゃ」を付ける（しべつ→しゃべつ。語末は不自然なので除く）
if (m.length === 1 && i < morae.length - 1 &&
"きしちにひみりぎじびぴ".indexOf(base) >= 0 &&
"あいうえおんっ".indexOf(morae[i + 1].charAt(0)) < 0) {
add(replaced(i, base + "ゃ"), "small", i);
}
// 小さい「っ」・「ん」を落とす／入れ替える
if (m === "っ") {
add(removed(i), "sokuon", i);
add(replaced(i, "ん"), "sokuon", i);
}
if (m === "ん") {
add(removed(i), "n", i);
add(replaced(i, "っ"), "n", i);
}
// 長音を落とす（こう→こ、けい→け、おお→お）
if (i > 0) {
var prevVowel = moraVowel(morae[i - 1]);
if ((m === "う" && prevVowel === "o") ||
(m === "い" && prevVowel === "e") ||
(m === "お" && prevVowel === "o") ||
(m === "え" && prevVowel === "e")) {
add(removed(i), "long", i);
}
}
// 長音を付ける（こ→こう、け→けい）
var vowel = moraVowel(m);
var next = morae[i + 1];
if (vowel === "o" && next !== "う" && next !== "お" && next !== "っ" && next !== "ん") {
var copyO = morae.slice();
copyO.splice(i + 1, 0, "う");
add(copyO, "long", i);
}
if (vowel === "e" && next !== "い" && next !== "え" && next !== "っ" && next !== "ん") {
var copyE = morae.slice();
copyE.splice(i + 1, 0, "い");
add(copyE, "long", i);
}
// 「あい」↔「えい」の聞き違い（ない→ねい、びえい→びあい）
if (m.length === 1 && next === "い") {
var aiEi = {"あ":"え","か":"け","さ":"せ","た":"て","な":"ね","は":"へ",
"ま":"め","ら":"れ","が":"げ","ざ":"ぜ","だ":"で","ば":"べ","ぱ":"ぺ",
"え":"あ","け":"か","せ":"さ","て":"た","ね":"な","へ":"は","め":"ま",
"れ":"ら","げ":"が","ぜ":"ざ","で":"だ","べ":"ば","ぺ":"ぱ"};
if (aiEi[base]) add(replaced(i, aiEi[base]), "vowel", i);
}
// 「おう」→「おい」の聞き違い（とうや→といや）
if (m === "う" && i > 0 && moraVowel(morae[i - 1]) === "o") {
add(replaced(i, "い"), "vowel", i);
}
// 語頭の母音違い（いわない→えわない、おうむ→あうむ）
if (i === 0 && m.length === 1) {
var headVowel = {"あ":["え"],"え":["あ","い"],"い":["え"],"う":["お"],"お":["あ","え"]};
(headVowel[base] || []).forEach(function (v) {
add(replaced(i, v), "vowel", i);
});
}
// 語末の「え／う」→「い」（ななえ→なない、ましゅう→ましゅい）
if (i === morae.length - 1 && i > 0 && (m === "え" || m === "う") &&
morae[i - 1] !== "い") {
add(replaced(i, "い"), "vowel", i);
}
// 語末の母音を落とす（ないえ→ない、るもい→るも）
if (i === morae.length - 1 && morae.length >= 3 &&
"あいうえお".indexOf(base) >= 0 && m.length === 1) {
add(removed(i), "drop", i);
}
// 語中の「い／え」を落とす（うえなえ→うなえ、いといざわ→いとざわ）
if (i > 0 && i < morae.length - 1 && (m === "い" || m === "え") &&
"あいうえおんっ".indexOf(next.charAt(0)) < 0) {
add(removed(i), "drop", i);
}
// 小さい「っ」を入れる（さく→さっく）
if (i > 0 && morae[i - 1] !== "っ" && morae[i - 1] !== "ん" &&
"かきくけこさしすせそたちつてとぱぴぷぺぽ".indexOf(base) >= 0) {
add(inserted(i, "っ"), "sokuon", i);
}
// 「ん」を入れる（さまに→さんまに、しべつ→しんべつ）
if (i > 0 && morae[i - 1] !== "っ" && morae[i - 1] !== "ん" &&
"かきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもらりるれろがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ".indexOf(base) >= 0) {
add(inserted(i, "ん"), "n", i);
}
});
return pool;
}

// 誤読候補から、種類と位置がなるべく散らばるように選ぶ
function pickMisreadings(pool, count, used) {
var shuffled = shuffle(pool);
var picked = [];
function tryPick(requireNewType, requireNewPos) {
shuffled.forEach(function (cand) {
if (picked.length >= count || used[cand.text]) return;
if (requireNewType && picked.some(function (p) { return p.type === cand.type; })) return;
if (requireNewPos && picked.some(function (p) { return p.pos === cand.pos; })) return;
picked.push(cand);
used[cand.text] = true;
});
}
tryPick(true, true);
tryPick(true, false);
tryPick(false, false);
return picked.map(function (p) { return p.text; });
}

// 実在の読みを、正解との近さ（長さ・頭の音・語尾・編集距離）で並べる
function similarRealReadings(reading) {
var target = splitMorae(reading);
var byReading = {};
STATIONS.forEach(function (s) {
if (s.reading === reading || byReading[s.reading]) return;
var cand = splitMorae(s.reading);
var lenDiff = Math.abs(cand.length - target.length);
if (lenDiff > 1) return; // 長さが大きく違うものは明らかに違うので除く
var prefix = 0;
while (prefix < Math.min(cand.length, target.length) &&
cand[prefix] === target[prefix]) prefix++;
var suffix = 0;
while (suffix < Math.min(cand.length, target.length) - prefix &&
cand[cand.length - 1 - suffix] === target[target.length - 1 - suffix]) suffix++;
// モーラ単位の編集距離
var dp = [];
for (var a = 0; a <= target.length; a++) dp.push([a]);
for (var b = 1; b <= cand.length; b++) dp[0].push(b);
for (var x = 1; x <= target.length; x++) {
for (var y = 1; y <= cand.length; y++) {
dp[x][y] = Math.min(
dp[x - 1][y] + 1,
dp[x][y - 1] + 1,
dp[x - 1][y - 1] + (target[x - 1] === cand[y - 1] ? 0 : 1)
);
}
}
var edit = dp[target.length][cand.length];
var rest = cand.slice();
var shared = 0;
target.forEach(function (m2) {
var at2 = rest.indexOf(m2);
if (at2 >= 0) { shared++; rest.splice(at2, 1); }
});
var charPrefix = 0;
while (charPrefix < Math.min(s.reading.length, reading.length) &&
s.reading.charAt(charPrefix) === reading.charAt(charPrefix)) charPrefix++;
var score = edit * 3 + lenDiff * 2 - prefix * 1.5 - suffix -
shared * 0.5 - charPrefix * 0.3;
byReading[s.reading] = {
reading: s.reading, edit: edit, lenDiff: lenDiff,
prefix: prefix, suffix: suffix, shared: shared,
charPrefix: charPrefix, score: score
};
});
return Object.keys(byReading)
.map(function (r) { return byReading[r]; })
.sort(function (p, q2) { return p.score - q2.score; });
}

function makeDistractors(q) {
var used = {};
used[q.reading] = true;
var result = [];
var pool = generateMisreadings(q.reading);
var realList = similarRealReadings(q.reading);

if (state.mode === "challenge") {
// 難読チャレンジ: 1か所だけ違う誤読を3つ並べて強めに
result = result.concat(pickMisreadings(pool, 3, used));
} else {
// 全駅／廃止駅: 誤読2つ＋長さや頭の音が近い実在の読み1つ
result = result.concat(pickMisreadings(pool, 2, used));
var acceptable = realList.filter(function (c) {
if (used[c.reading]) return false;
if (c.edit <= 1) return true;
if (c.edit === 2) {
return c.prefix >= 2 || c.suffix >= 2 || c.shared >= 2 || c.charPrefix >= 2;
}
return c.edit === 3 && q.reading.length >= 5 &&
(c.prefix >= 2 || c.suffix >= 2);
});
if (acceptable.length) {
// 近い順の上位から、少しだけランダムに選ぶ（毎回同じ誤答にしない）
var top = acceptable.slice(0, 5);
var idx = Math.floor(Math.pow(Math.random(), 1.8) * top.length);
result.push(top[idx].reading);
used[top[idx].reading] = true;
}
}
// 足りなければ誤読→近い実在の読みの順で補う（必ず3つにする）
if (result.length < 3) {
result = result.concat(pickMisreadings(pool, 3 - result.length, used));
}
for (var i = 0; result.length < 3 && i < realList.length; i++) {
if (!used[realList[i].reading]) {
result.push(realList[i].reading);
used[realList[i].reading] = true;
}
}
return result.slice(0, 3);
}

function renderQuestion() {
var q = state.questions[state.idx];
var total = state.questions.length;
state.answered = false;
document.getElementById("q-count").textContent = "第" + (state.idx + 1) + "問 / " + total + "問";
document.getElementById("q-score").textContent = "正解 " + state.score;
document.getElementById("progress-bar").style.width = (state.idx / total * 100) + "%";
document.getElementById("quiz-ticket-no").textContent = "No. " + ("000" + (state.idx + 1)).slice(-4);

var nameEl = document.getElementById("station-name");
nameEl.textContent = q.name;
nameEl.classList.toggle("long", q.name.length >= 5);

// 選択肢：正解 + 紛らわしい誤答3つ（下の makeDistractors 参照）
var options = shuffle(
[{ reading: q.reading }].concat(
makeDistractors(q).map(function (r) { return { reading: r }; })
)
);
var keys = ["A", "B", "C", "D"];
var box = document.getElementById("choices");
box.innerHTML = "";
options.forEach(function (opt, i) {
var b = document.createElement("button");
b.type = "button";
b.className = "choice";
b.innerHTML = '<span class="k">' + keys[i] + '</span><span>' + opt.reading + "</span>";
b.addEventListener("click", function () { answer(opt, b); });
box.appendChild(b);
});

document.getElementById("feedback").classList.remove("show");
document.getElementById("stamp").classList.remove("hit");
document.getElementById("stamp-station").textContent = q.name;
}

function answer(chosen, btn) {
if (state.answered) return;
state.answered = true;
var q = state.questions[state.idx];
var correct = chosen.reading === q.reading;
if (correct) state.score++;
state.log.push({ station: q, correct: correct });

var buttons = document.querySelectorAll("#choices .choice");
buttons.forEach(function (b) {
b.disabled = true;
var txt = b.querySelector("span:last-child").textContent;
if (txt === q.reading) b.classList.add("correct");
else if (b === btn) b.classList.add("wrong");
else b.classList.add("dim");
});

document.getElementById("q-score").textContent = "正解 " + state.score;
var total = state.questions.length;
document.getElementById("progress-bar").style.width = ((state.idx + 1) / total * 100) + "%";

var verdict = document.getElementById("verdict");
var info = document.getElementById("answer-info");
var badges = '<span class="badges"><span class="badge route">' + q.route + "</span>" + statusBadge(q) + "</span>";
if (correct) {
verdict.textContent = "◎ 正解！";
verdict.className = "verdict ok";
info.innerHTML = "「" + q.name + "」は <span class=\"reading\">" + q.reading + "</span> と読みます。" + badges;
var stamp = document.getElementById("stamp");
stamp.classList.remove("hit");
void stamp.offsetWidth;
stamp.classList.add("hit");
} else {
verdict.textContent = "× 残念…";
verdict.className = "verdict ng";
info.innerHTML = "正解は <span class=\"reading\">" + q.reading + "</span> でした。" + badges;
}
document.getElementById("btn-next").textContent =
state.idx + 1 >= total ? "結果を見る →" : "次の問題へ →";
document.getElementById("feedback").classList.add("show");
}

// ===== 結果 =====
function showResult() {
var total = state.questions.length;
var rank = rankFor(state.score, total);
var mode = MODES[state.mode];

document.getElementById("r-score").textContent = state.score;
document.getElementById("r-total").textContent = total;
document.getElementById("r-mode-name").textContent = mode.label + " の結果";
document.getElementById("r-rank").textContent = rank;
document.getElementById("r-stamp-mode").textContent = mode.label;
document.getElementById("r-stamp-date").textContent = todayStamp();
document.getElementById("result-ticket-no").textContent =
"No. " + ("000" + total).slice(-4);

// 最高記録の保存（問題数が変わっても比べられるよう正解率で判定）
var prev = getBest(mode.key);
var isNew = !prev ||
(state.score / total > prev.score / prev.total) ||
(state.score / total === prev.score / prev.total && state.score > prev.score);
if (isNew) {
setBest(mode.key, { score: state.score, total: total, rank: rank, date: todayJP() });
}
var nr = document.getElementById("new-record");
nr.classList.toggle("show", isNew);
nr.textContent = (isNew && !prev)
? "★ 初めての記録を保存しました！"
: "★ 最高記録を更新しました！";

// ふりかえり
var list = document.getElementById("review-list");
list.innerHTML = "";
state.log.forEach(function (item) {
var s = item.station;
var row = document.createElement("div");
row.className = "review-item";
var rt = s.route;
if (s.year !== null) rt += ' ・ <span class="gone">' + s.year + "年廃止</span>";
else if (s.soon) rt += " ・ 2027年3月廃止予定";
row.innerHTML =
'<span class="mark ' + (item.correct ? "ok" : "ng") + '">' + (item.correct ? "◎" : "×") + "</span>" +
'<span class="st">' + s.name + "</span>" +
'<span class="rd">' + s.reading + "</span>" +
'<span class="rt">' + rt + "</span>";
list.appendChild(row);
});

document.getElementById("copy-msg").textContent = "";
showScreen("screen-result");
renderBest();
}

function resultText() {
var total = state.questions.length;
return "難読駅名クイズ「" + MODES[state.mode].label + "」\n" +
state.score + " / " + total + "問 正解！ 称号は「" + rankFor(state.score, total) + "」でした。\n" +
"現存駅も廃止駅も含む全" + STATIONS.length + "駅から出題。（" + todayJP() + "）";
}

// ===== イベント =====
document.getElementById("btn-all").addEventListener("click", function () { startQuiz("all"); });
document.getElementById("btn-abolished").addEventListener("click", function () { startQuiz("abolished"); });
document.getElementById("btn-challenge").addEventListener("click", function () { startQuiz("challenge"); });
document.getElementById("btn-next").addEventListener("click", function () {
state.idx++;
if (state.idx >= state.questions.length) showResult();
else renderQuestion();
});
document.getElementById("btn-again").addEventListener("click", function () { startQuiz(state.mode); });
document.getElementById("btn-top").addEventListener("click", function () { showScreen("screen-start"); });
document.getElementById("btn-back").addEventListener("click", function () { showScreen("screen-start"); });
document.getElementById("btn-copy").addEventListener("click", function () {
var msg = document.getElementById("copy-msg");
var text = resultText();
function done() { msg.textContent = "結果をコピーしました。"; }
function fail() { msg.textContent = "コピーできませんでした。"; }
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done, fail); });
} else {
fallbackCopy(text, done, fail);
}
});
function fallbackCopy(text, done, fail) {
try {
var ta = document.createElement("textarea");
ta.value = text;
ta.style.position = "fixed";
ta.style.opacity = "0";
document.body.appendChild(ta);
ta.select();
var ok = document.execCommand("copy");
document.body.removeChild(ta);
if (ok) done(); else fail();
} catch (e) { fail(); }
}

renderCounts();
renderBest();
