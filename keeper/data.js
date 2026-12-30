/* ผู้พิทักษ์แนวขนฟู: ข้อมูลเกมและคำ 3 ภาษา แก้ตัวเลขความยากและข้อความได้ที่ไฟล์นี้ที่เดียว
   ลำดับคำทุกที่คือ [ไทย, อังกฤษ, ญี่ปุ่น] */

/* สีด้าย (ปุยที่ห่อเหรียญของปลาแต่ละชนิด) */
export const THREADS = { mint: '#58D8C4', orange: '#F58A3A', yellow: '#FFD03A', blue: '#4478EE', cream: '#F3E6D2', red: '#EE5A55', gold: '#C2B25A', brown: '#A67C55' };

/* ปลา: cost ราคา, w ความกว้างตอนโตเต็มวัย, val เหรียญต่อครั้ง, every วินาทีต่อครั้ง, hungry ความหิวเร็ว, at ด่านที่ปลดล็อก */
export const FISH = {
  chromis:  { cost: 50,   w: 78,  val: 7,  every: 8,  hungry: 1.0, at: 1,  thread: 'mint',   coats: 4, pearls: 20,
    n: ['สลิดหินเขียว', 'Green chromis', 'デバスズメダイ'], sci: 'Chromis viridis', t: ['อยู่ครบ 4 ตัวขึ้นไป ปล่อยเหรียญเร็วขึ้น', 'Makes coins faster in a group of 4 or more', '4匹以上そろうと、コインを出すのが早くなる'],
    f: ['ว่ายเป็นฝูงเหนือปะการังกิ่ง พอมีอันตรายก็มุดเข้าไปหลบในกิ่งพร้อมกัน', 'Schools hover over branching corals and dive between the branches together when danger comes.', '枝サンゴの上で群れて泳ぎ、危険を感じるといっせいに枝の間へ隠れます。'] },
  clown:    { cost: 100,  w: 92,  val: 12, every: 9,  hungry: 1.0, at: 1,  thread: 'orange', coats: 4, pearls: 30,
    n: ['ปลาการ์ตูนส้มขาว', 'Clownfish', 'カクレクマノミ'], sci: 'Amphiprion ocellaris', t: ['หวงบ้าน ไล่ศัตรูที่เข้ามาใกล้', 'Guards its home and nips enemies nearby', '縄張り意識が強く、近づいた敵をつつく'],
    f: ['เกิดมาเป็นตัวผู้ทุกตัว ตัวที่ใหญ่ที่สุดในกลุ่มจะเปลี่ยนเป็นตัวเมีย', 'Every one starts life as a male. The largest in the group turns into the female.', '生まれたときは全員オス。群れでいちばん大きい個体がメスになります。'] },
  yellow:   { cost: 180,  w: 98,  val: 19, every: 10, hungry: .6,  at: 3,  thread: 'yellow', coats: 4, pearls: 50,
    n: ['แทงค์เหลือง', 'Yellow tang', 'キイロハギ'], sci: 'Zebrasoma flavescens', t: ['เล็มสาหร่ายกินเอง จึงหิวช้า', 'Grazes on algae, so it gets hungry slowly', '藻を食べるので、おなかがすきにくい'],
    f: ['ใช้ปากแหลมเล็มสาหร่ายบนหินทั้งวัน ช่วยไม่ให้สาหร่ายขึ้นคลุมปะการัง', 'It picks algae off the rocks all day, which keeps corals from being smothered.', 'とがった口で一日じゅう岩の藻を食べ、サンゴが藻に覆われるのを防ぎます。'] },
  blue:     { cost: 300,  w: 108, val: 30, every: 11, hungry: 1.0, at: 5,  thread: 'blue',   coats: 4, pearls: 80,
    n: ['แทงค์ฟ้า', 'Blue tang', 'ナンヨウハギ'], sci: 'Paracanthurus hepatus', t: ['โตเร็วกว่าตัวอื่น', 'Grows up faster than the others', 'ほかの魚より早く育つ'],
    f: ['มีเงี่ยงคมซ่อนอยู่ที่โคนหาง กางออกมาใช้ป้องกันตัว', 'A sharp spine is tucked away at the base of its tail for defence.', '尾のつけ根に鋭いトゲを隠していて、身を守るときに使います。'] },
  fugu:     { cost: 450,  w: 106, val: 44, every: 12, hungry: 1.1, at: 8,  thread: 'cream',  coats: 1, pearls: 120,
    n: ['ปักเป้าเสือ', 'Tiger puffer', 'トラフグ'], sci: 'Takifugu rubripes', t: ['พองตัวดันศัตรูกระเด็น ไม่กลัวใคร', 'Puffs up, bounces enemies away and never panics', 'ふくらんで敵をはじき返す。こわがらない'],
    f: ['พองตัวด้วยการกลืนน้ำเข้าท้องอย่างรวดเร็ว ทำให้ผู้ล่ากลืนได้ยาก', 'It inflates by gulping water into its stomach, which makes it hard to swallow.', '水をいっきに飲みこんでふくらみ、敵に飲みこまれにくくします。'] },
  nodoguro: { cost: 650,  w: 118, val: 58, every: 12, hungry: 1.0, at: 10, thread: 'red',    coats: 1, pearls: 200, ep: 'https://www.youtube.com/shorts/Yosiq-0Jtvc',
    n: ['โนโดกุโระ', 'Nodoguro', 'のどぐろ'], sci: 'Doederleinia berycoides', t: ['ปล่อยเหรียญได้มากเป็นพิเศษในอ่าวกลางคืน', 'Makes far more coins in the night bay', '夜の入り江ではコインがたくさん出る'],
    f: ['ชื่อแปลว่าคอดำ เพราะข้างในคอเป็นสีดำ ชื่อทางการคืออากามุตสึ และเป็นมาสคอตของช่องซับซากานะ', 'The name means “black throat”. Its official name is akamutsu, and it is the SubSakana mascot.', '「のどが黒い」のが名前の由来。標準和名はアカムツで、サブサカナのマスコットです。'] },
  hokke:    { cost: 800,  w: 146, val: 64, every: 13, hungry: .8,  at: 13, thread: 'gold',   coats: 4, pearls: 250,
    n: ['ชิมะฮอกเกะ', 'Shima hokke', 'しまほっけ'], sci: 'Pleurogrammus monopterygius', t: ['ชอบน้ำเย็น ปล่อยเหรียญได้มากในทะเลเหนือ', 'Loves the cold and makes far more coins up north', '冷たい海が大好き。北の海ではコインがたくさん出る'],
    f: ['ตัวผู้เฝ้าไข่จนกว่าจะฟัก และเปลี่ยนเป็นสีเหลืองสดในช่วงนั้น', 'The male guards the eggs until they hatch and turns bright yellow while he does it.', 'オスは卵がかえるまで守り、その間は体が鮮やかな黄色になります。'] },
  kue:      { cost: 1300, w: 176, val: 92, every: 14, hungry: 1.3, at: 17, thread: 'brown', coats: 1, pearls: 400, ep: 'https://www.youtube.com/shorts/lhimei-7NaE',
    n: ['คุเอะ', 'Kue grouper', 'クエ'], sci: 'Epinephelus bruneus', t: ['ตัวโตเต็มวัยงับศัตรูตัวเล็กได้', 'A grown one can gulp down small enemies', '大人になると小さな敵をひと口で追いはらう'],
    f: ['ปลาเก๋าตัวใหญ่ของญี่ปุ่น เริ่มชีวิตเป็นตัวเมีย พอโตแล้วบางตัวเปลี่ยนเป็นตัวผู้', 'A big Japanese grouper. It starts out female, and some turn male as they grow.', '日本の大型のハタ。はじめはメスで、大きくなるとオスに変わる個体がいます。'] },
};

/* ผู้ช่วย: at = ผ่านด่านนี้แล้วพาไปด้วยได้ฟรี, cost = ราคาเรียกมาช่วยระหว่างด่าน (เรียกได้ทุกตัวตั้งแต่ด่านแรก) */
export const HELPERS = {
  seahorse: { at: 1,  cost: 250, n: ['ม้าน้ำ', 'Seahorse', 'タツノオトシゴ'], t: ['ว่ายเก็บเหรียญให้', 'Collects coins for you', 'コインを集めてくれる'], f: ['ตัวผู้เป็นฝ่ายอุ้มท้องและคลอดลูก', 'It is the male that carries the babies and gives birth.', 'おなかで赤ちゃんを育てて産むのはオスです。'] },
  crab:     { at: 2,  cost: 250, n: ['ปูเสฉวน', 'Hermit crab', 'ヤドカリ'], t: ['โยนอาหารฟรีให้ปลาที่หิว', 'Tosses free food to hungry fish', 'おなかのすいた魚に無料でエサを投げる'], f: ['พอตัวโตขึ้นก็ต้องหาเปลือกหอยใบใหม่ที่ใหญ่กว่าเดิม', 'As it grows, it has to move into a bigger shell.', '体が大きくなると、もっと大きな貝殻に引っ越します。'] },
  clam:     { at: 3,  cost: 350, n: ['หอยมือเสือ', 'Giant clam', 'シャコガイ'], t: ['สร้างไข่มุกให้แตะเก็บ ได้เหรียญก้อนโต', 'Makes pearls worth a big pile of coins', 'コインにかわる真珠を作る'], f: ['มีสาหร่ายจิ๋วอยู่ในเนื้อ คอยสังเคราะห์แสงสร้างอาหารให้', 'Tiny algae live inside its flesh and make food from sunlight.', '体の中に小さな藻がすみ、光合成で栄養を作ってくれます。'] },
  shrimp:   { at: 5,  cost: 300, n: ['กุ้งพยาบาล', 'Cleaner shrimp', 'アカシマシラヒゲエビ'], t: ['ล้างคราบและปลอบปลาที่ตกใจ', 'Cleans dirty fish and calms scared ones', '汚れを落とし、おびえた魚をなだめる'], f: ['ปลาจะมาหยุดรอให้กุ้งกินปรสิตออกจากตัว', 'Fish line up and wait while it eats the parasites off them.', '魚は順番を待って、体の寄生虫を食べてもらいます。'] },
  triton:   { at: 7,  cost: 350, n: ['หอยสังข์แตร', 'Giant triton', 'ホラガイ'], t: ['ไล่ดาวมงกุฎหนามออกจากปะการัง', 'Drives crown-of-thorns off the corals', 'オニヒトデをサンゴから追いはらう'], f: ['เป็นสัตว์ไม่กี่ชนิดที่ล่าดาวมงกุฎหนามโตเต็มวัยกินได้', 'One of the few animals that hunts adult crown-of-thorns starfish.', '大人のオニヒトデを食べる数少ない生きものです。'] },
  jelly:    { at: 9,  cost: 400, n: ['แมงกะพรุน', 'Jellyfish', 'クラゲ'], t: ['ส่องแสงให้ปลาปล่อยเหรียญเร็วขึ้น', 'Its glow makes fish drop coins faster', '光で魚がコインを出すのを早める'], f: ['ไม่มีสมองและไม่มีหัวใจ', 'It has no brain and no heart.', '脳も心臓もありません。'] },
  octopus:  { at: 11, cost: 700, n: ['หมึกยักษ์', 'Octopus', 'タコ'], t: ['พ่นหมึกให้ศัตรูหยุดนิ่ง', 'Inks enemies and stops them in their tracks', '墨をはいて敵の動きを止める'], f: ['มีหัวใจ 3 ดวง และเลือดสีฟ้า', 'It has three hearts and blue blood.', '心臓が3つあり、血は青い色です。'] },
  dolphin:  { at: 14, cost: 900, n: ['โลมา', 'Dolphin', 'イルカ'], t: ['พุ่งผ่านแนว ชนศัตรูและกวาดเหรียญ', 'Dashes through, bumping enemies and sweeping up coins', '駆けぬけて敵にぶつかり、コインも集める'], f: ['เป็นสัตว์เลี้ยงลูกด้วยนม ต้องขึ้นมาหายใจที่ผิวน้ำ', 'It is a mammal and has to come up to breathe.', '哺乳類なので、息をするために水面へ上がります。'] },
};

/* ศัตรู: สิ่งที่ทำร้ายแนวปะการังจริง */
export const ENEMIES = {
  bag:    { hp: 9,  w: 92,  v: 46, at: 1, n: ['ถุงลอย', 'Drifting bag', 'ただようレジ袋'], t: ['ครอบปลาไว้แล้วกลืน ต้องรีบขัดออก', 'Smothers a fish, then swallows it. Scrub fast', '魚にかぶさって飲みこむ。急いで追いはらおう'], f: ['เต่าทะเลกินถุงพลาสติกเพราะเข้าใจผิดว่าเป็นแมงกะพรุน', 'Sea turtles eat plastic bags because they take them for jellyfish.', 'ウミガメはレジ袋をクラゲとまちがえて食べてしまいます。'] },
  thorn:  { hp: 16, w: 120, v: 26, at: 5, n: ['ดาวมงกุฎหนาม', 'Crown-of-thorns', 'オニヒトデ'], t: ['คลานไปกัดปะการังที่ถักแล้ว', 'Crawls up and eats finished corals', '編み終わったサンゴを食べにくる'], f: ['กินเนื้อปะการัง ถ้าระบาดหนักแนวปะการังทั้งแนวเสียหายได้', 'It eats living coral. A big outbreak can ruin a whole reef.', '生きたサンゴを食べ、大発生するとサンゴ礁全体が傷つきます。'] },
  bottle: { hp: 12, w: 74,  v: 74, at: 3, n: ['ขวดจอมดูด', 'Sippy bottle', 'すいとりボトル'], t: ['ดูดเหรียญไปเก็บไว้ ไล่ทันได้คืน', 'Sucks up coins. Stop it to get it back', 'コインを吸いこむ。倒すと返ってくる'], f: ['ขวดพลาสติกแตกเป็นชิ้นเล็กลงเรื่อยๆ จนกลายเป็นไมโครพลาสติก', 'Plastic bottles break into smaller and smaller pieces and become microplastics.', 'ペットボトルは少しずつ砕けて、マイクロプラスチックになります。'] },
  oil:    { hp: 14, w: 100, v: 40, at: 9, n: ['ก้อนคราบน้ำมัน', 'Oil blob', '油のかたまり'], t: ['ทำปลาเลอะ และแตกเป็นสองก้อน', 'Dirties fish and splits in two', '魚を汚し、2つに分かれる'], f: ['น้ำมันที่รั่วลงทะเลเกาะตัวสัตว์และทำให้ขนนกกันน้ำไม่ได้', 'Spilled oil coats animals and stops bird feathers from keeping water out.', '流れ出た油は生きものにつき、鳥の羽は水をはじけなくなります。'] },
  net:    { hp: 24, w: 124, v: 42, at: 13, n: ['อวนผี', 'Ghost net', 'ゴーストネット'], t: ['คลุมปลาทีละหลายตัว ช่วยไม่ทันปลาตาย', 'Traps several fish and kills them if you are slow', '何匹もつかまえる。助けないと死んでしまう'], f: ['อวนที่ถูกทิ้งยังจับสัตว์ทะเลต่อไปได้เอง ทั้งที่ไม่มีคนใช้', 'A lost net goes on catching animals with nobody there.', '捨てられた網は、だれも使っていなくても生きものをとり続けます。'] },
  heat:   { hp: 20, w: 104, v: 34, at: 17, n: ['ก้อนคลื่นร้อน', 'Heat puff', '熱波のかたまり'], t: ['ทำให้ปลาทั้งแนวหิวเร็วขึ้น', 'Makes the whole reef hungry faster', 'みんなのおなかがすくのを早める'], f: ['น้ำที่ร้อนกว่าปกตินานหลายสัปดาห์ทำให้ปะการังขับสาหร่ายออกจนกลายเป็นสีขาว', 'When water stays too warm for weeks, corals push out their algae and turn white.', '高い水温が何週間も続くと、サンゴは藻を失って白くなります。'] },
};
/* บอส: hp พลัง, w/h ขนาดบนจอ, v ความเร็ว, hold = ต้องแตะกี่ครั้งจึงปล่อยปลาที่จับไว้, kids ลูกน้อง, atk ท่าที่ใช้วนกันไป
   ท่า: dash พุ่งชน, spikes ยิงหนามรอบตัว, rain ของตกจากข้างบน, suck ดูดปลากับเหรียญ, nova คลื่นกระแทกวงกว้าง */
export const BOSS = {
  bag:    { hp: 360,  w: 214, h: 350, v: 32, hold: 6,  kids: ['bag'],            atk: ['dash', 'suck'],           col: '#C2263B', n: ['พญาถุงยักษ์', 'The Great Bag', '大王レジ袋'], t: ['ครอบปลาทีละตัว พุ่งชน และดูดทุกอย่างเข้าปาก', 'Smothers fish one by one, charges, and sucks everything in', '魚をつかまえ、突進し、なんでも吸いこむ'] },
  thorn:  { hp: 640,  w: 330, h: 204, v: 40, hold: 0,  kids: ['thorn'],          atk: ['spikes', 'dash'],         col: '#B23BA6', n: ['ราชินีดาวหนาม', 'Thorn Queen', 'オニヒトデの女王'], t: ['ยิงหนามรอบตัว แตะหนามให้แตกก่อนโดนปลาได้', 'Fires thorns all around. Tap a thorn to pop it before it hits', 'トゲを四方に飛ばす。トゲはタップでこわせる'] },
  bottle: { hp: 900,  w: 218, h: 279, v: 60, hold: 0,  kids: ['bottle'],         atk: ['suck', 'spikes'],         col: '#2F9E77', n: ['จอมขวดเขมือบ', 'Guzzler', 'がぶのみボトル'], t: ['ดูดเหรียญไปเก็บไว้ในท้อง ชนะแล้วได้คืนทั้งหมด', 'Swallows your coins. Beat it to get them all back', 'コインを飲みこむ。倒せばぜんぶ返ってくる'] },
  oil:    { hp: 1200,  w: 310, h: 265, v: 32, hold: 0,  kids: ['oil'],            atk: ['rain', 'nova'],           col: '#7B4FD0', n: ['เจ้าคราบดำ', 'Big Slick', '黒油大王'], t: ['ทำฝนน้ำมันตกใส่ปลา ปลาที่เลอะไม่ปล่อยเหรียญ', 'Rains oil on the fish. Dirty fish make no coins', '油の雨をふらせる。汚れた魚はコインを出さない'] },
  can:    { hp: 1300, w: 330, h: 230, v: 46, hold: 0,  kids: ['bottle', 'bag'],  atk: ['dash', 'spikes', 'dash'], col: '#B3202C', n: ['ปูกระป๋องสนิม', 'Rust Claw', 'さびカニ缶'], t: ['พุ่งหนีบเร็วมาก และยิงเศษกระป๋อง', 'Charges fast with its claws and fires scraps of tin', '猛スピードで突進し、缶のかけらを飛ばす'] },
  net:    { hp: 1600, w: 226, h: 370, v: 34, hold: 11, kids: ['net'],            atk: ['suck', 'nova'],           col: '#38C8AC', n: ['เจ้าแห่งอวนผี', 'Master of Nets', 'ゴーストネットの主'], t: ['คลุมปลาทีเดียวหลายตัว แตะรัวๆ ให้มันปล่อย', 'Nets several fish at once. Tap fast to make it let go', '何匹もまとめてつかまえる。連打で放させよう'] },
  heat:   { hp: 1700, w: 290, h: 287, v: 32, hold: 0,  kids: ['heat', 'bag'],    atk: ['nova', 'rain', 'dash'],   col: '#F0551E', n: ['สุริยันคลื่นร้อน', 'The Heatwave', '熱波の太陽'], t: ['ปล่อยคลื่นร้อนเป็นวง ทั้งแนวหิวเร็วขึ้น', 'Sends out rings of heat and makes the whole reef hungry', '熱の輪を放ち、みんなのおなかがすく'] },
  tide:   { hp: 2300, w: 330, h: 346, v: 38, hold: 0,  kids: ['oil', 'heat'],    atk: ['spikes', 'nova', 'suck', 'rain', 'dash'], col: '#E23B4E', n: ['อสูรน้ำแดง', 'The Red Tide', '赤潮の魔王'], t: ['บอสตัวสุดท้าย ใช้ได้ทุกท่า', 'The last boss. It knows every attack', '最後のボス。すべての技を使う'] },
};
/* บอสของแต่ละด่าน (นับด่านแรกเป็น 0) มาทีละตัวตามลำดับ และลำดับของศึกบอสรวด */
export const BOSS_AT = { 3: ['bag'], 7: ['thorn'], 11: ['bottle', 'oil'], 15: ['can', 'net'], 19: ['heat', 'tide'] }, RUSH = ['bag', 'thorn', 'bottle', 'oil', 'can', 'net', 'heat', 'tide'];

/* ฉากหลัง 10 แบบ เปลี่ยนแค่ภาพ ไม่เปลี่ยนกติกาของด่าน: haze สีน้ำที่คลุมตอนเล่น, sea สีพื้นก่อนภาพมา, dark = ฉากมืด */
export const SCENES = {
  blue:    { haze: '#69B9D2', sea: '#4FA5C0', n: ['ลานทรายฟู', 'Fluffy Flats', 'ふわふわ砂地'] },
  sunset:  { haze: '#DDA2B6', sea: '#CE8AA3', n: ['สวนยามเย็น', 'Sunset Garden', '夕暮れの庭'] },
  night:   { haze: '#1D2552', sea: '#1B2049', dark: 1, n: ['อ่าวกลางคืน', 'Night Bay', '夜の入り江'] },
  cold:    { haze: '#8DB0C6', sea: '#6E93AE', n: ['ทะเลเหนือ', 'Northern Sea', '北の海'] },
  hot:     { haze: '#EBB67F', sea: '#D99A63', n: ['แนวร้อน', 'Warm Reef', '熱いサンゴ礁'] },
  kelp:    { haze: '#7CBB97', sea: '#4A9A83', n: ['ป่าสาหร่ายเคลป์', 'Kelp Forest', '海藻の森'] },
  wreck:   { haze: '#5BA3AC', sea: '#3C8996', n: ['อ่าวเรือจม', 'Shipwreck Cove', '沈没船の入り江'] },
  torii:   { haze: '#A9CCDC', sea: '#79B0C8', n: ['โทริอิใต้ทะเล', 'Sunken Torii', '海の鳥居'] },
  crystal: { haze: '#3E3374', sea: '#382C66', dark: 1, n: ['ถ้ำคริสตัล', 'Crystal Cave', '水晶の洞窟'] },
  volcano: { haze: '#5A2C3C', sea: '#472236', dark: 1, n: ['ภูเขาไฟใต้ทะเล', 'Undersea Volcano', '海底火山'] },
};

/* โซน: โซนละ 4 ด่าน ด่านสุดท้ายมีบอส */
export const ZONES = [
  { bg: 'blue',   boss: 'bag',   n: ['ลานทรายฟู', 'Fluffy Flats', 'ふわふわ砂地'],      t: ['น้ำใส คลื่นเบา เหมาะกับเริ่มต้น', 'Clear water and a gentle start', '水が澄んだ、はじまりの海'] },
  { bg: 'sunset', boss: 'thorn', n: ['สวนยามเย็น', 'Sunset Garden', '夕暮れの庭'],     t: ['กระแสน้ำพัดอาหารให้ลอยเฉียง', 'A current carries the food sideways', '海流でエサがななめに流れる'] },
  { bg: 'night',  boss: 'oil',   n: ['อ่าวกลางคืน', 'Night Bay', '夜の入り江'],        t: ['ปลาง่วง ปล่อยเหรียญช้าลง ยกเว้นโนโดกุโระ', 'Sleepy fish make coins slower, except nodoguro', '眠くてコインが出にくい。のどぐろは元気'] },
  { bg: 'cold',   boss: 'net',   n: ['ทะเลเหนือ', 'Northern Sea', '北の海'],           t: ['น้ำเย็น ปลาโตช้า ยกเว้นชิมะฮอกเกะ', 'Fish grow slowly in the cold, except shima hokke', '寒くて育ちにくい。しまほっけは元気'] },
  { bg: 'hot',    boss: 'heat',  n: ['แนวร้อน', 'Warm Reef', '熱いサンゴ礁'],          t: ['น้ำอุ่นเกินไป ปลาหิวเร็ว', 'The water is too warm and fish get hungry fast', '水温が高く、おなかがすきやすい'] },
];

/* ด่าน: corals = จำนวนปะการังที่ต้องถัก, need = ด้ายต่อสีต่อต้น, cash = เหรียญตั้งต้น, foe = [ศัตรูที่มา], gap = วินาทีระหว่างรอบ, par = วินาทีสำหรับดาวดวงที่สาม */
const L = (corals, need, cash, foe, gap, par, use) => ({ corals, need, cash, foe, gap, par, use });
export const LEVELS = [
  L(3, 6, 200, ['bag'], 50, 210, ['chromis', 'clown']),
  L(4, 7, 200, ['bag'], 44, 260, ['chromis', 'clown']),
  L(4, 8, 250, ['bag', 'bottle'], 42, 370, ['chromis', 'clown', 'yellow']),
  L(4, 9, 250, ['bag', 'bottle'], 42, 360, ['chromis', 'clown', 'yellow']),
  L(5, 9, 250, ['thorn', 'bag'], 42, 430, ['clown', 'yellow', 'blue']),
  L(5, 10, 250, ['thorn', 'bottle'], 40, 390, ['chromis', 'yellow', 'blue']),
  L(6, 10, 250, ['thorn', 'bag', 'bottle'], 38, 420, ['chromis', 'clown', 'blue']),
  L(5, 11, 300, ['thorn', 'bag'], 38, 540, ['clown', 'blue', 'fugu']),
  L(6, 11, 300, ['oil', 'bag'], 38, 660, ['yellow', 'blue', 'fugu']),
  L(6, 12, 300, ['oil', 'bottle', 'thorn'], 36, 490, ['chromis', 'fugu', 'nodoguro']),
  L(7, 12, 300, ['oil', 'bag', 'thorn'], 35, 540, ['clown', 'fugu', 'nodoguro']),
  L(6, 13, 350, ['oil', 'bottle'], 35, 650, ['blue', 'fugu', 'nodoguro']),
  L(6, 13, 350, ['net', 'bag'], 36, 620, ['yellow', 'nodoguro', 'hokke']),
  L(7, 13, 350, ['net', 'bottle', 'thorn'], 34, 600, ['chromis', 'fugu', 'hokke']),
  L(7, 14, 350, ['net', 'oil', 'bag'], 33, 640, ['blue', 'nodoguro', 'hokke']),
  L(7, 14, 400, ['net', 'thorn'], 33, 790, ['fugu', 'nodoguro', 'hokke']),
  L(7, 14, 400, ['heat', 'bag', 'bottle'], 33, 680, ['blue', 'hokke', 'kue']),
  L(8, 15, 400, ['heat', 'thorn', 'net'], 32, 740, ['fugu', 'nodoguro', 'kue']),
  L(8, 15, 450, ['heat', 'oil', 'net', 'bottle'], 30, 780, ['clown', 'hokke', 'kue']),
  L(8, 16, 500, ['heat', 'thorn', 'net', 'oil'], 30, 900, ['nodoguro', 'hokke', 'kue']),
];

/* อัปเกรดในด่าน */
export const UPGRADES = {
  food:  { cost: [150, 500],             n: ['อาหารดี', 'Better food', 'いいエサ'],     t: ['อิ่มนาน โตไว', 'Fills more, grows faster', '腹もちがよく、早く育つ'] },
  count: { cost: [100, 300, 800],        n: ['อาหารเพิ่ม', 'More food', 'エサの数'],    t: ['ให้พร้อมกันได้หลายเม็ด', 'Drop more at once', '一度にたくさんあげられる'] },
  brush: { cost: [200, 600, 1500, 3200], n: ['แปรงฟอง', 'Bubble brush', '泡ブラシ'],    t: ['ไล่ศัตรูแรงขึ้น', 'Scrub enemies harder', '敵を追いはらう力が上がる'] },
};
export const FOOD_MAX = [10, 14, 20, 30], BRUSH = [1.6, 3, 5, 8.5, 14], FILL = [45, 62, 85], GROW = [1, 1.5, 2.2];

/* ความสำเร็จ: k = สถิติที่นับ, g = เป้า */
export const ACH = [
  { id: 'fluff1', k: 'puffs', g: 200, p: 10, n: ['นักเก็บเหรียญ', 'Coin picker', 'コインあつめ'], t: ['เก็บเหรียญครบ 200 อัน', 'Pick up 200 coins', 'コインを200枚集める'] },
  { id: 'fluff2', k: 'puffs', g: 3000, p: 60, n: ['คลังเหรียญ', 'Coin vault', 'コインの倉庫'], t: ['เก็บเหรียญครบ 3,000 อัน', 'Pick up 3,000 coins', 'コインを3,000枚集める'] },
  { id: 'feed1', k: 'meals', g: 100, p: 10, n: ['พี่เลี้ยงปลา', 'Fish sitter', 'お世話係'], t: ['ปลากินอาหารครบ 100 มื้อ', 'Serve 100 meals', 'エサを100回食べさせる'] },
  { id: 'grow1', k: 'grown', g: 30, p: 20, n: ['ฟูฟ่องทั้งแนว', 'Full fluff', 'ふわふわ満開'], t: ['เลี้ยงปลาจนฟูฟ่อง 30 ตัว', 'Raise 30 fish to full fluff', '30匹をふわふわ満開まで育てる'] },
  { id: 'scrub1', k: 'foes', g: 50, p: 15, n: ['นักเก็บกวาด', 'Reef cleaner', 'おそうじ係'], t: ['ไล่ศัตรู 50 ตัว', 'Clear 50 enemies', '敵を50体追いはらう'] },
  { id: 'scrub2', k: 'foes', g: 500, p: 60, n: ['ทะเลใสปิ๊ง', 'Spotless sea', 'ぴかぴかの海'], t: ['ไล่ศัตรู 500 ตัว', 'Clear 500 enemies', '敵を500体追いはらう'] },
  { id: 'knit1', k: 'knits', g: 10, p: 10, n: ['มือใหม่หัดถัก', 'First stitches', 'はじめての編みもの'], t: ['ถักปะการัง 10 ต้น', 'Knit 10 corals', 'サンゴを10株編む'] },
  { id: 'knit2', k: 'knits', g: 100, p: 60, n: ['ช่างถักแนวปะการัง', 'Master knitter', '編みものの達人'], t: ['ถักปะการัง 100 ต้น', 'Knit 100 corals', 'サンゴを100株編む'] },
  { id: 'boss1', k: 'bosses', g: 1, p: 20, n: ['ล้มยักษ์', 'Giant tamer', '大物退治'], t: ['ชนะบอสตัวแรก', 'Beat your first boss', '初めてボスに勝つ'] },
  { id: 'boss2', k: 'bosses', g: 5, p: 80, n: ['ผู้พิทักษ์ตัวจริง', 'True keeper', '真の番人'], t: ['ชนะบอส 5 ครั้ง', 'Beat bosses 5 times', 'ボスに5回勝つ'] },
  { id: 'star1', k: 'stars', g: 15, p: 30, n: ['เก็บดาว', 'Star gazer', '星あつめ'], t: ['ได้ดาวรวม 15 ดวง', 'Earn 15 stars', '星を15個集める'] },
  { id: 'star2', k: 'stars', g: 60, p: 200, n: ['ดาวเต็มฟ้า', 'Full sky', '満天の星'], t: ['ได้ดาวครบ 60 ดวง', 'Earn all 60 stars', '星を60個すべて集める'] },
];

export const T = {
  title: ['ผู้พิทักษ์แนวขนฟู', 'Fluffy Reef Keeper', 'ふわふわリーフの番人'],
  sub: ['เลี้ยงปลา เก็บเหรียญ ถักปะการังให้กลับมามีสี', 'Raise fish, gather coins and knit the reef back to life', '魚を育て、コインを集めて、サンゴを編みなおそう'],
  story: ['ผจญภัย', 'Adventure', 'ぼうけん'], cont: ['เล่นต่อ', 'Continue', 'つづきから'], endless: ['เฝ้าแนวไม่รู้จบ', 'Endless watch', 'エンドレス'], sprint: ['เก็บเหรียญ 5 นาที', 'Five-minute rush', '5分間チャレンジ'], rush: ['ศึกบอสรวด', 'Boss rush', 'ボスラッシュ'], tank: ['ตู้ของฉัน', 'My tank', 'わたしの水槽'],
  endlessT: ['อยู่ให้นานที่สุด', 'Last as long as you can', 'どこまで守れるかな'], sprintT: ['เก็บให้ได้มากที่สุด', 'Gather as much as you can', 'できるだけたくさん集めよう'], rushT: ['บอส 8 ตัวติดกัน', 'Eight bosses in a row', 'ボス8体と連戦'], tankT: ['เลี้ยงสบายๆ สะสมไข่มุก', 'A cosy tank that earns pearls', 'のんびり育てて真珠をためる'],
  book: ['สมุดทะเล', 'Sea book', '海の図鑑'], ach: ['ความสำเร็จ', 'Achievements', '実績'], set: ['ตั้งค่า', 'Settings', '設定'], how: ['วิธีเล่น', 'How to play', '遊び方'], back: ['กลับ', 'Back', 'もどる'], home: ['กลับอควาเรียมขนฟู', 'Back to Fluffy Aquarium', 'ふわふわ水族館へ'],
  locked: ['ผ่านด่าน {n} เพื่อปลดล็อก', 'Clear level {n} to unlock', 'ステージ{n}クリアで解放'], best: ['ดีที่สุด', 'Best', 'ベスト'], level: ['ด่าน', 'Level', 'ステージ'], boss: ['บอส', 'Boss', 'ボス'],
  goal: ['ถักปะการัง {n} ต้น', 'Knit {n} corals', 'サンゴを{n}株編む'], goalBoss: ['ถักปะการัง {n} ต้น แล้วสู้กับ{b}', 'Knit {n} corals, then face {b}', 'サンゴを{n}株編んで、{b}に勝つ'], par: ['ดาวดวงที่ 3: จบใน {t}', 'Third star: finish in {t}', '3つ目の星: {t}以内'], noLoss: ['ดาวดวงที่ 2: ไม่มีปลาตาย', 'Second star: no fish dies', '2つ目の星: 魚を1匹も死なせない'],
  pick: ['เลือกผู้ช่วย ({a}/{b})', 'Choose helpers ({a}/{b})', 'なかまを選ぶ ({a}/{b})'], noHelp: ['ผ่านด่านแรกแล้วจะได้ผู้ช่วยตัวแรกฟรี ระหว่างนี้ใช้เหรียญเรียกผู้ช่วยในด่านได้', 'Clear level 1 to get your first free helper. You can also hire helpers with coins during a level', 'ステージ1をクリアすると最初のなかまが無料で来ます。ステージ中はコインで呼ぶこともできます'], go: ['เริ่มเลย', 'Start', 'スタート'], foesT: ['ที่จะเจอ', 'You will meet', '出てくる敵'],
  pause: ['พักก่อน', 'Paused', 'ポーズ'], resume: ['เล่นต่อ', 'Resume', 'つづける'], retry: ['เริ่มใหม่', 'Restart', 'やりなおす'], quit: ['ออกไปหน้าแรก', 'Save and leave', '保存して出る'], quitT: ['เกมเซฟไว้ให้แล้ว กลับมาเล่นต่อได้', 'Your game is saved. Come back any time.', 'ゲームは保存されます。いつでも続きから遊べます。'],
  win: ['แนวกลับมามีสีแล้ว', 'The reef is glowing again', 'サンゴに色がもどった'], lose: ['ปลาตายหมดแล้ว', 'All the fish are gone', '魚がいなくなってしまった'], loseT: ['ลองให้อาหารบ่อยขึ้น และรีบไล่ศัตรูก่อนถึงตัวปลา', 'Feed a little more often and scrub enemies before they reach the fish.', 'エサをこまめにあげて、敵は魚に届く前に追いはらおう。'], next: ['ด่านต่อไป', 'Next level', '次のステージ'], map: ['แผนที่', 'Map', 'マップ'], time: ['เวลา', 'Time', 'タイム'], lost: ['ปลาที่ตาย', 'Fish lost', '死んだ魚'], got: ['เหรียญที่เก็บได้', 'Coins gathered', '集めたコイン'], newHelper: ['ผู้ช่วยใหม่: {n}', 'New helper: {n}', '新しいなかま: {n}'], newFish: ['ปลาใหม่: {n}', 'New fish: {n}', '新しい魚: {n}'], newSlot: ['พาผู้ช่วยไปได้ {n} ตัวแล้ว', 'You can now bring {n} helpers', 'なかまを{n}匹連れていけるようになった'], score: ['คะแนน', 'Score', 'スコア'], over: ['จบรอบ', 'Round over', 'おしまい'], record: ['สถิติใหม่', 'New best', '新記録'], allDone: ['ครบทั้ง 20 ด่านแล้ว ขอบคุณที่ดูแลแนวปะการัง', 'All 20 levels cleared. Thank you for looking after the reef.', '全20ステージクリア。サンゴ礁を守ってくれてありがとう。'],
  warn: ['{n} กำลังมา', '{n} incoming', '{n}が来る'], bossWarn: ['{n} มาแล้ว แตะรัวๆ', '{n} is here. Tap fast!', '{n}が現れた！連打しよう'], hungry: ['{n} หิวแล้ว', '{n} is hungry', '{n}はおなかぺこぺこ'], eatenF: ['{n} ถูกกินไปแล้ว', '{n} was eaten', '{n}が食べられてしまった'], starved: ['{n} อดตายแล้ว', '{n} starved', '{n}は餓死してしまった'], poor: ['เหรียญไม่พอ', 'Not enough coins', 'コインが足りない'], full: ['อาหารในน้ำเต็มแล้ว', 'Enough food in the water', 'エサはもう十分'], max: ['เต็มแล้ว', 'Max', '最大'], knit: ['ถักเสร็จ 1 ต้น', 'One coral finished', '1株編めた'], eaten: ['ปะการังถูกกัด ต้องถักใหม่', 'A coral was eaten. Knit it again', 'サンゴが食べられた。もう一度編もう'], needT: ['ยังขาดด้าย', 'More thread needed', '糸が足りない'], saved: ['เซฟแล้ว', 'Saved', '保存しました'], fishFull: ['ปลาเต็มแนวแล้ว', 'The reef is full', '魚はもういっぱい'],
  how1: ['แตะในน้ำเพื่อให้อาหาร ให้ได้ฟรี ปลาที่หิวจะสีซีด ถ้าปล่อยไว้นานจะตาย', 'Tap the water to drop food. It’s free. Hungry fish turn pale, and die if you wait too long.', '水をタップしてエサをあげよう。エサは無料。おなかがすくと色がうすくなり、放っておくと死んでしまう。'], how2: ['ปลาโตแล้วปล่อยเหรียญหุ้มปุยลอยขึ้นมา แตะหรือลากผ่านเพื่อเก็บ ได้ทั้งเหรียญและด้ายสีของปลาตัวนั้น', 'Grown fish send up coins wrapped in fluff. Tap or swipe them for coins and thread in that fish’s colour.', '育った魚は、毛糸に包まれたコインを出す。タップやスワイプで集めると、コインとその魚の色の糸が手に入る。'], how3: ['ด้ายครบตามสีเมื่อไร แตะปะการังสีขาวเพื่อถักให้กลับมามีสี', 'When you have the right thread, tap a white coral to knit its colour back.', '糸がそろったら、白いサンゴをタップして色を編みもどそう。'], how4: ['มีศัตรูมา แตะรัวๆ หรือกดค้างที่ตัวมันเพื่อขัดออกไป ปลาที่โดนจับมีแถบพลังบนหัว หมดเมื่อไรคือตาย', 'When an enemy comes, tap it fast or hold on it to scrub it away. A caught fish shows a health bar, and dies when it runs out.', '敵が来たら、連打か長押しで追いはらおう。つかまった魚には体力バーが出て、なくなると死んでしまう。'],
  tut1: ['ซื้อปลาตัวแรกที่แถบด้านล่าง', 'Buy your first fish from the bar below', '下のバーから最初の魚を買おう'], tut2: ['แตะในน้ำใกล้ๆ ปลาเพื่อให้อาหาร', 'Tap the water near the fish to feed it', '魚の近くをタップしてエサをあげよう'], tut3: ['ปลาโตแล้ว แตะเหรียญที่ลอยขึ้นมา', 'It has grown! Tap the coin floating up', '育ったね！うかんでくるコインをタップしよう'], tut4: ['เก็บด้ายให้ครบสี แล้วแตะปะการังสีขาว', 'Gather the colours shown, then tap the white coral', '必要な色の糸を集めて、白いサンゴをタップしよう'],
  pearls: ['ไข่มุก', 'pearls', '真珠'], away: ['ระหว่างที่ไม่อยู่ ปลาเก็บไข่มุกไว้ให้ {n} เม็ด', 'Your fish found {n} pearls while you were away', '留守の間に真珠が{n}個たまったよ'], addFish: ['เพิ่มปลา', 'Add a fish', '魚をふやす'], scene: ['ฉาก', 'Scene', '背景'], coat: ['ชุดสี', 'Coat', 'もよう'], rename: ['ตั้งชื่อ', 'Name', '名前'], bye: ['ปล่อยกลับทะเล', 'Release to the sea', '海に帰す'], byeQ: ['แตะอีกครั้งเพื่อยืนยัน', 'Tap again to confirm', 'もう一度タップで決定'], tankFull: ['ตู้เต็มแล้ว (12 ตัว)', 'The tank is full (12 fish)', '水槽はいっぱい (12匹)'], tankTip: ['แตะปลาเพื่อลูบและแต่งตัว', 'Tap a fish to stroke it and change its coat', '魚をタップしてなでたり着がえたりしよう'], poorP: ['ไข่มุกไม่พอ ได้จากการผ่านด่านและเก็บดาว', 'Not enough pearls. Earn them from levels and stars.', '真珠が足りない。ステージと星でもらえるよ。'],
  atLevel: ['ใช้ได้ในผจญภัยตั้งแต่ด่าน {n}', 'In Adventure from level {n}', 'ぼうけんではステージ{n}から'], meetAt: ['เจอครั้งแรกที่ด่าน {n}', 'First seen at level {n}', 'ステージ{n}で初登場'], skillT: ['สกิล', 'Skill', 'スキル'], doesT: ['ทำอะไร', 'What it does', 'すること'], statF: ['ราคา {c} เหรียญ โตเต็มวัยให้ {v} x 2 เหรียญ ทุก {s} วินาที ฟูฟ่องให้ x 3.4', 'Costs {c} coins. An adult gives {v} x 2 coins every {s} s, and x 3.4 at full fluff', '価格{c}コイン。大人は{s}秒ごとに{v}×2コイン、ふわふわ満開で×3.4'], statE: ['พลัง {h}', 'Health {h}', '体力{h}'],
  hire: ['เรียกผู้ช่วย', 'Hire help', 'なかまを呼ぶ'], hireB: ['ผู้ช่วย', 'Helper', 'なかま'], hireT: ['เกมหยุดรออยู่ ผู้ช่วยที่เรียกจะอยู่จนจบด่านนี้', 'The game is paused. A hired helper stays until the level ends', 'ゲームは止まっています。呼んだなかまはステージの終わりまでいてくれます'], hired: ['{n} มาช่วยแล้ว', '{n} is here to help', '{n}が来てくれた'], here: ['อยู่ในทีมแล้ว', 'On your team', '参加中'], coins: ['เหรียญ', 'coins', 'コイン'],
  swap: ['แนวเต็ม ปล่อย{n}กลับทะเล 1 ตัว', 'The reef was full, so one {n} went back to the sea', 'いっぱいなので、{n}を1匹海に帰した'],
  and: [' และ', ' and ', 'と'], bg: ['ฉากหลัง', 'Background', '背景'], bgT: ['เปลี่ยนแค่ภาพ กติกาของด่านเหมือนเดิม', 'Changes the picture only. The level’s rules stay the same', '変わるのは見た目だけ。ステージのルールは同じです'], bgAuto: ['ตามด่าน', 'Match the level', 'ステージに合わせる'],
  shield: ['โล่ขึ้นแล้ว จัดการลูกน้องก่อน', 'Shield up! Clear its helpers first', 'バリア発生！先に手下を倒そう'], shieldOff: ['โล่แตกแล้ว ลุยเลย', 'The shield is down. Go!', 'バリアが消えた！今だ'], rage: ['{n} โกรธแล้ว', '{n} is furious', '{n}が怒った'], stopIt: ['แตะรัวๆ ขัดท่า!', 'Tap fast to stop it!', '連打で止めよう！'], broke: ['ขัดท่าได้!', 'Stopped!', '止めた！'], freed: ['ปล่อยแล้ว!', 'Freed!', '助けた！'], bosses: ['บอส', 'Bosses', 'ボス'], bossAt: ['บอสด่าน {n}', 'Boss of level {n}', 'ステージ{n}のボス'], how5: ['บอสง้างท่าก่อนโจมตีทุกครั้ง แตะที่ตัวมันรัวๆ ให้ทันเพื่อขัดท่า ถ้ามีโล่ให้ไล่ลูกน้องก่อน', 'A boss winds up before every attack. Tap it fast to stop the attack. If it has a shield, clear its helpers first.', 'ボスは攻撃の前に力をためる。急いで連打すれば止められる。バリアがあるときは、先に手下を追いはらおう。'],
  fishes: ['ปลา', 'Fish', '魚'], helpers: ['ผู้ช่วย', 'Helpers', 'なかま'], foes: ['สิ่งที่ทำร้ายทะเล', 'What harms the sea', '海を傷つけるもの'], watch: ['ดูคลิปของช่อง', 'Watch our clip', '動画を見る'], unknown: ['ยังไม่เคยเจอ', 'Not met yet', 'まだ会っていない'],
  lang: ['ภาษา', 'Language', '言語'], sound: ['เสียงเอฟเฟกต์', 'Sound effects', '効果音'], music: ['เพลง', 'Music', '音楽'], on: ['เปิด', 'On', 'オン'], off: ['ปิด', 'Off', 'オフ'],
  admin: ['โหมดแอดมิน', 'Admin mode', '管理者モード'], adminT: ['ปลดล็อกทุกด่าน ปลา ผู้ช่วย และโหมด ใช้เซฟแยก ไม่กระทบเกมจริง', 'Unlocks every level, fish, helper and mode. It has its own save, so your real game is safe.', 'すべてのステージ・魚・なかま・モードを解放。専用のセーブなので本編には影響しません。'], adminC: ['รหัสแอดมิน', 'Admin code', '管理者コード'], adminGo: ['เปิดใช้', 'Turn on', 'オンにする'], adminOff: ['ออกจากโหมดแอดมิน', 'Leave admin mode', '管理者モードを終了'], adminBad: ['รหัสไม่ถูกต้อง', 'Wrong code', 'コードが違います'], adminAcc: ['อยู่ในโหมดแอดมิน ออกก่อนจึงจะล็อกอินได้', 'Leave admin mode to log in', 'ログインするには管理者モードを終了してください'],
  aCoin: ['+5,000 เหรียญ', '+5,000 coins', 'コイン+5,000'], aThread: ['ด้ายครบทุกสี', 'All threads', '糸をぜんぶ'], aGrow: ['ปลาโตเต็มที่', 'Grow all fish', '魚を全部育てる'], aGod: ['ปลาอมตะ', 'Fish can’t die', '魚が無敵'], aFast: ['เร็ว 3 เท่า', '3x speed', '3倍速'], aFoe: ['เรียกศัตรู', 'Call an enemy', '敵を呼ぶ'], aBoss: ['เรียกบอส', 'Call a boss', 'ボスを呼ぶ'], aClear: ['ไล่ศัตรูหมด', 'Clear enemies', '敵を消す'], aWin: ['ชนะด่านนี้', 'Win this level', 'クリアする'],
  login: ['เข้าสู่ระบบ', 'Log in', 'ログイン'], signup: ['สมัครใหม่', 'Sign up', '新規登録'], user: ['ชื่อผู้ใช้', 'Username', 'ユーザー名'], pass: ['รหัสผ่าน', 'Password', 'パスワード'], userH: ['a–z, 0–9 และ _ ยาว 3–16 ตัว', '3–16 characters: a–z, 0–9 and _', '3〜16文字（a–z、0–9、_）'], passH: ['อย่างน้อย 8 ตัว อย่าใช้ซ้ำกับเว็บอื่น', 'At least 8 characters. Don’t reuse one from another site', '8文字以上。ほかのサイトと同じものは使わないでください'], google: ['เข้าด้วย Google', 'Continue with Google', 'Googleで続ける'], or: ['หรือ', 'or', 'または'], logout: ['ออกจากระบบ', 'Log out', 'ログアウト'], why: ['ล็อกอินแล้วเล่นต่อได้ทุกเครื่อง ไม่ล็อกอินก็เล่นได้ เกมจะเซฟไว้ในเครื่องนี้', 'Log in to play on any device. You can also play without it, and the game saves on this device.', 'ログインするとどの端末でも続きから遊べます。しなくても、この端末に保存されます。'],
  forgot: ['บัญชีแบบชื่อผู้ใช้กู้รหัสผ่านไม่ได้ ถ้าผูก Google ไว้จะเข้าได้เสมอ', 'A username account can’t recover a lost password. Link Google and you can always get in.', 'ユーザー名だけのアカウントはパスワードを再発行できません。Googleと連携すれば安心です。'], linkG: ['ผูกกับ Google', 'Link Google', 'Googleと連携'], linked: ['ผูกกับ Google แล้ว', 'Google linked', 'Google連携済み'], del: ['ลบบัญชีและเซฟบนคลาวด์', 'Delete account and cloud save', 'アカウントとクラウドの保存を削除'], delQ: ['แตะอีกครั้งเพื่อลบถาวร', 'Tap again to delete for good', 'もう一度タップで完全に削除'], hi: ['สวัสดี {n}', 'Hi, {n}', 'こんにちは、{n}'], cloudOk: ['เซฟขึ้นคลาวด์แล้ว', 'Saved to the cloud', 'クラウドに保存済み'], cloudWait: ['กำลังเซฟ', 'Saving', '保存中'], cloudBad: ['ยังเซฟขึ้นคลาวด์ไม่ได้ เก็บไว้ในเครื่องก่อน', 'Can’t reach the cloud. Saved on this device for now', 'クラウドに保存できません。この端末に保存しました'], guest: ['ผู้เล่นทั่วไป เซฟในเครื่องนี้', 'Guest, saved on this device', 'ゲスト（この端末に保存）'], soon: ['ระบบล็อกอินกำลังจะเปิด ตอนนี้เกมเซฟไว้ในเครื่องนี้ให้อัตโนมัติ', 'Log in is coming soon. For now the game saves on this device by itself.', 'ログインは準備中です。今はこの端末に自動で保存されます。'], priv: ['เก็บแค่ชื่อผู้ใช้หรือบัญชี Google กับข้อมูลเซฟของเกม ลบได้ทุกเมื่อ', 'We store only your username or Google account and your game save. Delete them any time.', '保存するのはユーザー名またはGoogleアカウントと、ゲームのデータだけです。いつでも削除できます。'],
  eUser: ['ชื่อผู้ใช้ไม่ถูกแบบ', 'That username won’t work', 'ユーザー名の形式が正しくありません'], ePass: ['รหัสผ่านต้องยาวอย่างน้อย 8 ตัว', 'The password needs at least 8 characters', 'パスワードは8文字以上にしてください'], eTaken: ['มีคนใช้ชื่อนี้แล้ว', 'That username is taken', 'そのユーザー名は使われています'], eWrong: ['ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 'Wrong username or password', 'ユーザー名またはパスワードが違います'], eMany: ['ลองหลายครั้งเกินไป รอสักครู่แล้วลองใหม่', 'Too many tries. Wait a moment and try again', '試行回数が多すぎます。少し待ってください'], eNet: ['ต่อเน็ตไม่ได้ ลองใหม่อีกครั้ง', 'No connection. Please try again', '接続できません。もう一度お試しください'], ePopup: ['หน้าต่าง Google ถูกปิดหรือถูกบล็อก ลองอีกครั้ง', 'The Google window was closed or blocked. Try again', 'Googleの画面が閉じられたかブロックされました'], eUsedG: ['บัญชี Google นี้ผูกกับผู้เล่นคนอื่นแล้ว', 'That Google account belongs to another player', 'そのGoogleアカウントは別のプレイヤーが使用中です'], eAgain: ['เพื่อความปลอดภัย ออกจากระบบแล้วเข้าใหม่ก่อนลบ', 'For safety, log out and in again before deleting', '安全のため、ログインし直してから削除してください'], eAny: ['ทำไม่สำเร็จ ลองใหม่อีกครั้ง', 'That didn’t work. Please try again', 'うまくいきませんでした。もう一度お試しください'],
};
