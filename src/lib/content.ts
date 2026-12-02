export type Style = "省錢" | "舒適" | "寬裕";

export type Place = {
  slug: string;
  name: string;
  region: string;
  province: string;
  tagline: string;
  summary: string;
  bestMonths: number[];
  avoid: string;
  daysSuggested: number;
  themes: string[];
  highlights: { name: string; note: string }[];
  food: string[];
  foodDay: number;
  tickets: number;
  local: number;
  lodge: Record<Style, number>;
  rail: string;
  altitude?: string;
  image: string;
  rhythm: { title: string; blocks: string[] }[];
};

export type Stay = {
  id: string;
  city: string;
  name: string;
  area: string;
  kind: string;
  price: number;
  note: string;
};

export type PackageTrip = {
  id: string;
  title: string;
  days: number;
  cities: string[];
  season: string;
  pace: string;
  summary: string;
  outline: { day: string; text: string }[];
};

export type Guide = {
  slug: string;
  title: string;
  kicker: string;
  minutes: number;
  summary: string;
  sections: { h: string; p: string[] }[];
};

export type Corridor = {
  name: string;
  span: string;
  time: string;
  fare: string;
  note: string;
  stops: string[];
};

export const REGIONS = ["華北", "華東", "華南", "華中", "西南", "西北"] as const;
export const THEMES = ["古都", "山水", "美食", "古城", "海島", "山岳"] as const;

export const places: Place[] = [
  {
    slug: "beijing",
    name: "北京",
    region: "華北",
    province: "北京",
    tagline: "中軸線上的宮城，城外的山。",
    summary:
      "第一次來，四天夠把故宮、一座皇家園林和一段長城走完，還留一個晚上給胡同。旺季預約比早起更重要。",
    bestMonths: [4, 5, 9, 10],
    avoid: "國慶與五一，故宮和長城會堵到走不動。冬天乾冷，室內外溫差大。",
    daysSuggested: 4,
    themes: ["古都", "美食"],
    highlights: [
      { name: "故宮", note: "中軸線從午門走到御花園。須官網或官方平台預約，周一常閉。" },
      { name: "慕田峪長城", note: "比八達嶺人少。索道上、滑道下，來回約半天。" },
      { name: "天壇", note: "清晨看本地人活動，祈年殿留到人少的側門方向。" },
      { name: "頤和園", note: "昆明湖要走，不要只在長廊拍照。" },
    ],
    food: ["烤鴨", "銅鍋涮肉", "炸醬麵", "卤煮", "豆汁兒（可挑戰）"],
    foodDay: 160,
    tickets: 320,
    local: 45,
    lodge: { 省錢: 320, 舒適: 720, 寬裕: 1600 },
    rail: "京滬走北京南，往西安、廣州多走北京西。城市內地鐵蓋得住主要景點。",
    image: "/places/beijing.jpg",
    rhythm: [
      {
        title: "中軸線",
        blocks: ["上午故宮，門票與講解提前約。", "景山看一眼光線，再去北海或直接回酒店休息。", "晚上鮮魚口或簋街，烤鴨不必趕網紅店。"],
      },
      {
        title: "長城",
        blocks: ["慕田峪或金山嶺，全日。", "市區晚餐改吃涮肉，不要把城牆和市中心硬塞同一晚的表演。"],
      },
      {
        title: "園林與胡同",
        blocks: ["頤和園或天壇二選一做主場，另一個若有餘力再補。", "下午南鑼鼓巷外圍的小胡同，比主街安靜。"],
      },
      {
        title: "博物館日",
        blocks: ["國家博物館或首都博物館，預約。", "留白半天買伴手禮、整理行李，避免最後一天還跑郊區。"],
      },
    ],
  },
  {
    slug: "shanghai",
    name: "上海",
    region: "華東",
    province: "上海",
    tagline: "外灘是背景，街道才是正文。",
    summary:
      "上海適合當進出門戶：兩天看江與租界街道，第三天把蘇州或朱家角接上去。別把行程全排在陸家嘴拍照。",
    bestMonths: [3, 4, 5, 10, 11],
    avoid: "梅雨季六七月路面濕、景區室內排隊更長。夏天濕熱。",
    daysSuggested: 3,
    themes: ["美食", "古城"],
    highlights: [
      { name: "外灘與北外灘", note: "黃昏過江一次就夠，白天把時間留給街道。" },
      { name: "武康路一帶", note: "走路，不趕景點打卡清單。" },
      { name: "豫園與城隍廟外圍", note: "園林值得進，廟市小吃擇一兩樣即可。" },
      { name: "上海博物館", note: "人民廣場場館，青銅與陶瓷夠看一個上午。" },
    ],
    food: ["生煎", "小籠", "本幫紅燒", "蔥油拌麵", "排骨年糕"],
    foodDay: 170,
    tickets: 180,
    local: 40,
    lodge: { 省錢: 380, 舒適: 820, 寬裕: 1800 },
    rail: "長途幾乎都在上海虹橋。市區用地鐵，高峰避開 2 號線觀光站。",
    image: "/places/shanghai.jpg",
    rhythm: [
      {
        title: "浦西走路",
        blocks: ["上午博物館。", "復興公園到武康路慢走。", "傍晚外灘，晚餐離開外灘主街兩條巷。"],
      },
      {
        title: "老城與河",
        blocks: ["豫園清晨開門先進。", "下午可去上生新所或徐匯濱江，二選一。", "晚上生煎當小吃，正餐另找本幫菜。"],
      },
      {
        title: "出城或留白",
        blocks: ["一日蘇州、朱家角或迪士尼，只選一個。", "若翌日有早班高鐵，這天晚上不要排郊區。"],
      },
    ],
  },
  {
    slug: "xian",
    name: "西安",
    region: "西北",
    province: "陝西",
    tagline: "城牆把黃昏圍起來。",
    summary:
      "兵馬俑要留足半天到一天，城牆留一個日落。回民街吃東西可以，不必在主街買伴手禮。",
    bestMonths: [4, 5, 9, 10],
    avoid: "暑期高溫。清明與國慶城牆和兵馬俑都擠。",
    daysSuggested: 3,
    themes: ["古都", "美食"],
    highlights: [
      { name: "兵馬俑", note: "跟官方或博物館講解，一號坑先看全貌再看細節。" },
      { name: "西安城牆", note: "南門上牆，騎行或步行到永寧門附近看日落。" },
      { name: "陝西歷史博物館", note: "基本陳列極好，須預約，不要假定當天有票。" },
      { name: "大雁塔與大唐不夜城", note: "夜景可看，表演不是必選。" },
    ],
    food: ["肉夾饃", "羊肉泡饃", "biangbiang 麵", "涼皮", "柿子糊塌"],
    foodDay: 120,
    tickets: 360,
    local: 50,
    lodge: { 省錢: 260, 舒適: 560, 寬裕: 1200 },
    rail: "西安北是高鐵主站。往成都、北京西方向班次多。兵馬俑用地鐵加接駁或包車半日。",
    image: "/places/xian.jpg",
    rhythm: [
      {
        title: "兵馬俑",
        blocks: ["全日臨潼：兵馬俑為主，體力夠再加華清池。", "回市區吃泡饃，不要在景區解決正餐。"],
      },
      {
        title: "城牆",
        blocks: ["上午博物館。", "下午上城牆，把日落留在城牆上。", "晚上回民街只吃，不久留。"],
      },
      {
        title: "城南或碑林",
        blocks: ["碑林或興慶宮，節奏放慢。", "傍晚大雁塔南廣場看一眼即可，把時間還給晚餐。"],
      },
    ],
  },
  {
    slug: "chengdu",
    name: "成都",
    region: "西南",
    province: "四川",
    tagline: "茶館比景點更像這座城。",
    summary:
      "熊貓基地要開門就到。市區真正舒服的是人民公園的茶，和一頓不趕時間的火鍋。都江堰與樂山不要同一天。",
    bestMonths: [3, 4, 10, 11],
    avoid: "七八月又熱又濕。春節市區很多小店休息。",
    daysSuggested: 4,
    themes: ["美食", "古城"],
    highlights: [
      { name: "熊貓基地", note: "上午動物活躍。預約入場，不要中午才到。" },
      { name: "人民公園鶴鳴茶社", note: "點一蓋碗，看老成都耗一個下午也不浪費。" },
      { name: "都江堰", note: "比青城山更適合第一次。可一日往返。" },
      { name: "寬窄巷子外圍", note: "主巷商業，往小巷走才有吃飯的地方。" },
    ],
    food: ["火鍋", "串串", "鍾水餃", "甜水面", "兔頭（可挑戰）"],
    foodDay: 140,
    tickets: 280,
    local: 40,
    lodge: { 省錢: 280, 舒適: 600, 寬裕: 1300 },
    rail: "成都東接西安、重慶極方便。成渝高鐵約一個半小時。",
    image: "/places/chengdu.jpg",
    rhythm: [
      {
        title: "熊貓",
        blocks: ["清晨熊貓基地。", "下午回市區喝茶，晚上火鍋，不要再排夜遊。" ],
      },
      {
        title: "水利",
        blocks: ["都江堰一日。", "晚上回成都，串串當夜宵即可。"],
      },
      {
        title: "茶館",
        blocks: ["人民公園或寬窄巷子外的小茶館。", "武侯祠若想看，放上午，下午留白。"],
      },
      {
        title: "市井",
        blocks: ["奎星樓街、玉林一帶走路找吃。", "整理行李，翌日若去重慶，下午的高鐵就很從容。"],
      },
    ],
  },
  {
    slug: "chongqing",
    name: "重慶",
    region: "西南",
    province: "重慶",
    tagline: "樓在山上，路在樓裡。",
    summary:
      "這座城用腳走會累，用索道、輕軌和渡輪就對了。洪崖洞是夜景，不是白天的目的地。火鍋比景點清單重要。",
    bestMonths: [3, 4, 5, 10, 11],
    avoid: "夏天是出名的火爐。雨天石階滑。",
    daysSuggested: 3,
    themes: ["美食", "山水"],
    highlights: [
      { name: "長江索道", note: "過江一次，看山城斷面。" },
      { name: "李子壩", note: "輕軌穿樓，看一班車經過即可，不必久留。" },
      { name: "洪崖洞", note: "對岸或索道上看夜景，比擠進裡面拍照舒服。" },
      { name: "磁器口", note: "早去。主街買貨可跳過，後街老房子值得。" },
    ],
    food: ["老火鍋", "小麵", "酸辣粉", "烤魚", "涼糕"],
    foodDay: 130,
    tickets: 140,
    local: 35,
    lodge: { 省錢: 260, 舒適: 560, 寬裕: 1200 },
    rail: "重慶北、重慶西都有長途。住解放碑、較場口一帶，夜景和軌道都方便。",
    image: "/places/chongqing.jpg",
    rhythm: [
      {
        title: "過江",
        blocks: ["上午磁器口。", "下午輕軌到李子壩看一班車，再坐索道過江。", "晚上對岸看洪崖洞，回渝中吃火鍋。"],
      },
      {
        title: "山城走路",
        blocks: ["十八梯、山城巷擇一慢走，穿防滑鞋。", "下午可去鵝嶺或李子壩附近的步道。"],
      },
      {
        title: "留白或武隆",
        blocks: ["武隆天生三橋是另一整天，不要和夜景硬接。", "若只在城裡，這天專門吃：小麵當早餐，火鍋當晚餐。"],
      },
    ],
  },
  {
    slug: "guilin",
    name: "桂林",
    region: "華南",
    province: "廣西",
    tagline: "山在江上排隊。",
    summary:
      "桂林市區看山，陽朔才把日子過慢。灕江不必坐全程，楊堤到興坪一段就夠。遇龍河適合騎行，不是趕景點。",
    bestMonths: [4, 5, 9, 10, 11],
    avoid: "六月前後雨水多，江面風景仍在，但石階滑。暑假西街很吵。",
    daysSuggested: 4,
    themes: ["山水", "古城"],
    highlights: [
      { name: "灕江精華段", note: "楊堤至興坪。竹筏或渡船看當天水位。" },
      { name: "遇龍河", note: "租車騎行，中途下河比在西街逛街值。" },
      { name: "興坪古鎮", note: "看 20 元人民幣背景那張風景的角度，早點到。" },
      { name: "靖江王府", note: "若多留桂林市區半天，這裡比東西巷安靜。" },
    ],
    food: ["桂林米粉", "啤酒魚", "油茶", "田螺", "荔浦芋扣肉"],
    foodDay: 110,
    tickets: 260,
    local: 55,
    lodge: { 省錢: 240, 舒適: 520, 寬裕: 1100 },
    rail: "桂林北、桂林站都要用，去陽朔多半是客運或包車，約 1.5 小時。",
    image: "/places/guilin.jpg",
    rhythm: [
      {
        title: "進城",
        blocks: ["上午兩江四湖或象鼻山，二選一。", "下午到陽朔，住西街外圍。"],
      },
      {
        title: "遇龍河",
        blocks: ["騎行或竹筏，全日放慢。", "晚上不要排表演，把時間給啤酒魚。"],
      },
      {
        title: "灕江",
        blocks: ["精華段船或筏。", "興坪停留看山形，傍晚回陽朔。"],
      },
      {
        title: "回桂林",
        blocks: ["上午十里畫廊或留在客棧。", "下午返桂林北站，預留塞車。"],
      },
    ],
  },
  {
    slug: "hangzhou",
    name: "杭州",
    region: "華東",
    province: "浙江",
    tagline: "西湖不需要行程表。",
    summary:
      "兩天足夠：一天繞湖，一天靈隱或龍井。湖濱酒店方便但吵，住湖西或南山路更安靜。",
    bestMonths: [3, 4, 9, 10, 11],
    avoid: "清明、五一西湖邊幾乎走不動。梅雨天適合喝茶，不適合爬山。",
    daysSuggested: 2,
    themes: ["山水", "古城"],
    highlights: [
      { name: "西湖", note: "白堤或蘇堤選一條走完。騎行可以，節假日改步行。" },
      { name: "靈隱寺", note: "飛來峰與寺院一起算半天。香火旺，步速慢。" },
      { name: "龍井", note: "茶園走路，品茶看價錢再坐。不一定要買茶葉。" },
      { name: "中國茶葉博物館", note: "想弄懂龍井，比在景區聽推銷有用。" },
    ],
    food: ["片兒川", "西湖醋魚", "東坡肉", "龍井蝦仁", "定勝糕"],
    foodDay: 150,
    tickets: 160,
    local: 40,
    lodge: { 省錢: 340, 舒適: 760, 寬裕: 1600 },
    rail: "杭州東是主站。到上海虹橋約一小時，到蘇州約一個半到兩小時。",
    image: "/places/hangzhou.jpg",
    rhythm: [
      {
        title: "繞湖",
        blocks: ["清晨蘇堤或白堤。", "中午湖西吃飯。", "下午斷橋到岳廟，量力。傍晚音樂噴泉可看可走。"],
      },
      {
        title: "山與茶",
        blocks: ["靈隱一個上午。", "下午龍井或茶葉博物館。", "晚上河坊街只逛一圈，正餐換地方。"],
      },
    ],
  },
  {
    slug: "suzhou",
    name: "蘇州",
    region: "華東",
    province: "江蘇",
    tagline: "一座園林，半日就夠慢。",
    summary:
      "不要一天跑四座園。拙政園加平江路，或者留園加山塘，已經是完整的一天。適合夾在上海與杭州中間。",
    bestMonths: [3, 4, 10, 11],
    avoid: "園林旺季需要分時段預約。盛夏園裡仍熱。",
    daysSuggested: 2,
    themes: ["古城", "山水"],
    highlights: [
      { name: "拙政園", note: "上午第一時段。和蘇博可以放同一天。" },
      { name: "平江路", note: "傍晚走路，比主街購物有意思。" },
      { name: "留園或網師園", note: "第二座園挑小的，網師園傍晚尤其好。" },
      { name: "蘇州博物館", note: "貝聿銘的院子，週一閉館，須留意。" },
    ],
    food: ["松鼠桂魚", "蘇式麵", "生煎", "桂花糕", "響油鱔糊"],
    foodDay: 140,
    tickets: 200,
    local: 30,
    lodge: { 省錢: 300, 舒適: 640, 寬裕: 1400 },
    rail: "蘇州站靠近老城，蘇州北較偏。往上海最快約半小時。",
    image: "/places/suzhou.jpg",
    rhythm: [
      {
        title: "大園",
        blocks: ["拙政園開門即入。", "中午平江路附近吃麵。", "下午蘇博，傍晚再沿河走。"],
      },
      {
        title: "小園",
        blocks: ["網師園或留園。", "下午可去金雞湖，但老城才是這趟的理由。", "晚上回上海或杭州的高鐵很多，不用趕早。"],
      },
    ],
  },
  {
    slug: "huangshan",
    name: "黃山",
    region: "華東",
    province: "安徽",
    tagline: "雲海不是每天都給。",
    summary:
      "想看日出或雲海，就在山上住一晚。別當日往返。西海大峽谷和光明頂是精華，宏村可放在下山那天。",
    bestMonths: [4, 5, 10, 11],
    avoid: "冰雪季步道關閉多，不要臨時起意。暑假索道排隊很長。",
    daysSuggested: 3,
    themes: ["山岳", "山水"],
    highlights: [
      { name: "西海大峽谷", note: "下行步道費膝，量力，必要时坐索道。" },
      { name: "光明頂", note: "看雲海的開闊處，風大。" },
      { name: "迎客松", note: "必經，拍照點讓一讓後來的人。" },
      { name: "宏村", note: "下山後若還有半天，清晨最安靜。" },
    ],
    food: ["臭鱖魚", "毛豆腐", "徽州餅", "筍乾燒肉"],
    foodDay: 130,
    tickets: 380,
    local: 60,
    lodge: { 省錢: 360, 舒適: 780, 寬裕: 1500 },
    rail: "高鐵到黃山北，再轉景區大巴約一小時。山上住宿貴而且要早訂。",
    altitude: "光明頂約海拔 1860 米，多數人無礙，台階多。",
    image: "/places/huangshan.jpg",
    rhythm: [
      {
        title: "上山",
        blocks: ["上午雲谷或太平索道上山。", "下午只走一段精華，把膝蓋留到明天。", "山上早吃晚饭，天亮前可能要起。"],
      },
      {
        title: "精華",
        blocks: ["西海大峽谷、光明頂、迎客松，按體力刪減。", "不要為了打卡走完全部石階。"],
      },
      {
        title: "下山",
        blocks: ["索道下，回湯口。", "若時間夠，宏村半日；不夠就直接去黃山北站。"],
      },
    ],
  },
  {
    slug: "zhangjiajie",
    name: "張家界",
    region: "華中",
    province: "湖南",
    tagline: "石柱從雲裡長出來。",
    summary:
      "武陵源和天門山要分開兩天。景區內有環保車，不要自己開車硬闖核心區。霧大的日子石柱反而好看。",
    bestMonths: [4, 5, 9, 10],
    avoid: "冰雪季部分玻璃棧道關閉。暑假袁家界極擠。",
    daysSuggested: 3,
    themes: ["山岳", "山水"],
    highlights: [
      { name: "袁家界", note: "石柱最集中。早進，看完就走，不必反复坐電梯。" },
      { name: "天子山", note: "看峰林全貌，雲霧流動時停留。" },
      { name: "金鞭溪", note: "平路，適合下山前把腳換個方式用。" },
      { name: "天門山", note: "單獨一天。玻璃棧道恐高可改索道與寺廟。" },
    ],
    food: ["土家腊肉", "三下鍋", "米豆腐", "葛根粉"],
    foodDay: 110,
    tickets: 520,
    local: 50,
    lodge: { 省錢: 280, 舒適: 580, 寬裕: 1200 },
    rail: "張家界西站是高鐵。武陵源與市區有距離，住武陵源鎮可省一個早上。",
    image: "/places/zhangjiajie.jpg",
    rhythm: [
      {
        title: "武陵源",
        blocks: ["袁家界上午。", "天子山看雲。", "金鞭溪若膝蓋還行，作為收尾。"],
      },
      {
        title: "天門山",
        blocks: ["索道上山，走能走的棧道。", "下午回市區，不要再排另一個景區。"],
      },
      {
        title: "緩衝",
        blocks: ["市區或溪布街休息。", "趕車去下一城，預留景區到高鐵站的時間。"],
      },
    ],
  },
  {
    slug: "lijiang",
    name: "麗江",
    region: "西南",
    province: "雲南",
    tagline: "古城之外，還有雪山。",
    summary:
      "古城酒吧街不是麗江的全部。束河安靜得多。玉龍雪山海拔高，有不適就下山，不要硬走冰川公園。",
    bestMonths: [3, 4, 5, 9, 10, 11],
    avoid: "雨季七八月雪山容易看不到。假期古城客棧吵。",
    daysSuggested: 3,
    themes: ["古城", "山岳"],
    highlights: [
      { name: "麗江古城", note: "清晨和大水車一帶。晚上主街很吵，住外側。" },
      { name: "束河古鎮", note: "半日走路，茶馬古道的石頭還在。" },
      { name: "玉龍雪山", note: "冰川公園海拔約 4500 米以上。量力，藍月谷輕鬆很多。" },
      { name: "白沙", note: "壁畫與村子，想避開古城時的選項。" },
    ],
    food: ["雞豆涼粉", "臘排骨", "雲南米線", "酥油茶"],
    foodDay: 120,
    tickets: 340,
    local: 45,
    lodge: { 省錢: 260, 舒適: 560, 寬裕: 1300 },
    rail: "麗江沒有方便的高鐵連到成都。多半飛麗江三義，或經昆明轉運。",
    altitude: "古城約 2400 米。第一晚少喝酒、放慢走。雪山更高，有高反史就不要上冰川公園。",
    image: "/places/lijiang.jpg",
    rhythm: [
      {
        title: "適應海拔",
        blocks: ["抵達後只在古城慢走，不排雪山。", "早睡。酥油茶可試，酒精先停。"],
      },
      {
        title: "雪山",
        blocks: ["上午玉龍雪山，不適立刻下到藍月谷。", "下午休息，不要再排激烈活動。"],
      },
      {
        title: "束河",
        blocks: ["束河或白沙半日。", "晚上若還想逛古城，就吃東西就走。"],
      },
    ],
  },
  {
    slug: "xiamen",
    name: "廈門",
    region: "華南",
    province: "福建",
    tagline: "海風把步調放慢。",
    summary:
      "鼓浪嶼要船票和上島後的走路計劃。沙坡尾、環島路和一碗沙茶麵，比把所有園區打卡完更像廈門。",
    bestMonths: [3, 4, 5, 10, 11],
    avoid: "颱風季留意船班。暑假鼓浪嶼中午暴曬。",
    daysSuggested: 3,
    themes: ["海島", "美食"],
    highlights: [
      { name: "鼓浪嶼", note: "渡輪往返。龍頭路人多，往內厝澳和植物園走會安靜。" },
      { name: "沙坡尾", note: "避風塢改造過，傍晚適合，不必逛太久的商店。" },
      { name: "環島路", note: "租單車一段即可，黃厝沙灘看海。" },
      { name: "南普陀與廈大", note: "校園預約政策常變，不開放就改海邊。" },
    ],
    food: ["沙茶麵", "海蠣煎", "土筍凍", "燒肉粽", "花生湯"],
    foodDay: 130,
    tickets: 150,
    local: 40,
    lodge: { 省錢: 300, 舒適: 640, 寬裕: 1400 },
    rail: "廈門北是高鐵主站，往福州、深圳方向。鼓浪嶼從市區碼頭走，不要訂在北站旁。",
    image: "/places/xiamen.jpg",
    rhythm: [
      {
        title: "鼓浪嶼",
        blocks: ["早上第一班船。", "島上走路，中午避開龍頭路最擠的店。", "下午回島，沙坡尾看船。" ],
      },
      {
        title: "海邊",
        blocks: ["環島路騎行或巴士。", "下午曾厝垵可略，把時間給沙灘和晚餐的沙茶麵。"],
      },
      {
        title: "老城",
        blocks: ["八市早點。", "中山路走路。", "若要離開，預留到廈門北站約 40–70 分鐘。"],
      },
    ],
  },
];

export const stays: Stay[] = [
  { id: "bj-hutong", city: "beijing", name: "胡同小院客棧", area: "南鑼鼓巷外圍", kind: "客棧", price: 480, note: "晚間安靜比主街重要。步行可到地鐵。" },
  { id: "bj-wangfu", city: "beijing", name: "王府井商務酒店", area: "東城", kind: "商務", price: 780, note: "去故宮近，早出晚歸方便。" },
  { id: "bj-design", city: "beijing", name: "白塔寺設計酒店", area: "西城", kind: "設計酒店", price: 1280, note: "胡同尺度，適合兩人，家庭房要先問。" },
  { id: "sh-bund", city: "shanghai", name: "外灘後街酒店", area: "黃浦", kind: "商務", price: 980, note: "面對江的房貴很多，側街一樣能走路到外灘。" },
  { id: "sh-french", city: "shanghai", name: "衡復公寓", area: "徐匯", kind: "設計酒店", price: 860, note: "適合把上海當走路的城市。" },
  { id: "xa-wall", city: "xian", name: "城牆根酒店", area: "碑林", kind: "商務", price: 520, note: "上城牆方便，回民街走路可到。" },
  { id: "xa-inn", city: "xian", name: "回坊側面客棧", area: "蓮湖", kind: "客棧", price: 320, note: "主街吵，選橫巷。" },
  { id: "cd-tea", city: "chengdu", name: "少城茶館旁酒店", area: "青羊", kind: "設計酒店", price: 640, note: "人民公園、寬窄巷子都在步行圈。" },
  { id: "cd-south", city: "chengdu", name: "玉林路公寓", area: "武侯", kind: "客棧", price: 360, note: "吃飯選擇多，去熊貓基地要早出發。" },
  { id: "cq-jie", city: "chongqing", name: "較場口江景酒店", area: "渝中", kind: "商務", price: 560, note: "夜景好，石階多，行李不要太大。" },
  { id: "cq-inn", city: "chongqing", name: "山城巷客棧", area: "渝中", kind: "客棧", price: 340, note: "風景優先，隔音要問。" },
  { id: "gl-west", city: "guilin", name: "陽朔西街外客棧", area: "陽朔", kind: "客棧", price: 380, note: "離西街五分鐘，晚上才睡得著。" },
  { id: "gl-city", city: "guilin", name: "兩江四湖酒店", area: "秀峰", kind: "商務", price: 520, note: "適合只住市區一晚再去陽朔。" },
  { id: "hz-lake", city: "hangzhou", name: "南山路湖景", area: "西湖", kind: "設計酒店", price: 980, note: "清晨走蘇堤。週末請早訂。" },
  { id: "hz-inn", city: "hangzhou", name: "滿覺隴茶村民宿", area: "西湖區", kind: "客棧", price: 460, note: "去龍井近，回湖濱要一段車程。" },
  { id: "sz-ping", city: "suzhou", name: "平江路河畔客棧", area: "姑蘇", kind: "客棧", price: 520, note: "看河，不看馬路。" },
  { id: "sz-biz", city: "suzhou", name: "觀前商務酒店", area: "姑蘇", kind: "商務", price: 480, note: "去拙政園、火車站都直。" },
  { id: "hs-top", city: "huangshan", name: "北海山上賓館", area: "黃山景區", kind: "山間", price: 1400, note: "旺季幾乎必滿。條件普通，換的是天亮的雲。" },
  { id: "hs-base", city: "huangshan", name: "湯口酒店", area: "湯口", kind: "商務", price: 420, note: "不上山過夜就住這裡，清晨再上索道。" },
  { id: "zj-core", city: "zhangjiajie", name: "武陵源鎮酒店", area: "武陵源", kind: "商務", price: 520, note: "省掉每天從市區進山。" },
  { id: "zj-city", city: "zhangjiajie", name: "市區商務酒店", area: "永定", kind: "商務", price: 360, note: "看天門山、趕高鐵更方便。" },
  { id: "lj-old", city: "lijiang", name: "古城外側客棧", area: "古城邊", kind: "客棧", price: 420, note: "有庭院，避開酒吧街低音。" },
  { id: "lj-shu", city: "lijiang", name: "束河院子", area: "束河", kind: "客棧", price: 480, note: "安靜，去雪山要早叫車。" },
  { id: "xm-gulang", city: "xiamen", name: "鼓浪嶼內厝澳民宿", area: "鼓浪嶼", kind: "客棧", price: 680, note: "行李要自己搬上島，只建議住一晚。" },
  { id: "xm-port", city: "xiamen", name: "沙坡尾附近酒店", area: "思明", kind: "設計酒店", price: 620, note: "渡輪、吃飯、海邊都順。" },
];

export const packages: PackageTrip[] = [
  {
    id: "jinghang",
    title: "京杭古典七日",
    days: 7,
    cities: ["beijing", "suzhou", "hangzhou", "shanghai"],
    season: "四、五、九、十月",
    pace: "中等，含一次長途高鐵",
    summary: "從宮城到園林再到西湖，最後在上海散掉。適合第一次用高鐵把華北和江南接起來的人。",
    outline: [
      { day: "第 1–3 日", text: "北京：故宮、慕田峪、一座皇家園林。第三天下午前結束市區行程。" },
      { day: "第 4 日", text: "北京南到上海虹橋，轉或續到蘇州。傍晚平江路走路，不排園林。" },
      { day: "第 5 日", text: "拙政園與蘇博，下午高鐵去杭州。" },
      { day: "第 6 日", text: "西湖與靈隱，二選一做深、另一個做淺。" },
      { day: "第 7 日", text: "上午到上海，外灘留在黃昏。當晚飛或翌日離開。" },
    ],
  },
  {
    id: "shudi",
    title: "巴蜀慢食五日",
    days: 5,
    cities: ["chengdu", "chongqing"],
    season: "三、四、十、十一月",
    pace: "慢，城市之間只花一個半小時",
    summary: "茶館、熊貓、火鍋和山城夜色。不進九寨，不把假期耗在車上。",
    outline: [
      { day: "第 1 日", text: "抵達成都，人民公園蓋碗茶，晚上火鍋。" },
      { day: "第 2 日", text: "清晨熊貓基地，下午留白。" },
      { day: "第 3 日", text: "都江堰或市區擇一，傍晚成渝高鐵去重慶。" },
      { day: "第 4 日", text: "索道、李子壩、對岸夜景。" },
      { day: "第 5 日", text: "磁器口早上，下午離開。不要加武隆，除非多留一天。" },
    ],
  },
  {
    id: "shanshui",
    title: "桂林陽朔四日",
    days: 4,
    cities: ["guilin"],
    season: "四、五、九、十月",
    pace: "慢，以陽朔為住站",
    summary: "把漓江精華段和遇龍河拆開，不在西街把兩個晚上坐掉。",
    outline: [
      { day: "第 1 日", text: "桂林市區看山，下午進陽朔。" },
      { day: "第 2 日", text: "遇龍河騎行或竹筏。" },
      { day: "第 3 日", text: "楊堤到興坪。" },
      { day: "第 4 日", text: "上午留在客棧，下午返桂林趕車或飛機。" },
    ],
  },
  {
    id: "silk",
    title: "長安三日",
    days: 3,
    cities: ["xian"],
    season: "四、五、九、十月",
    pace: "緊湊但不含華山",
    summary: "兵馬俑、博物館、城牆日落。華山要另加兩天，不要塞進這三天。",
    outline: [
      { day: "第 1 日", text: "兵馬俑全日。" },
      { day: "第 2 日", text: "陝歷博與城牆日落。" },
      { day: "第 3 日", text: "碑林或城南，下午離開。" },
    ],
  },
  {
    id: "yunhai",
    title: "黃山雲海三日",
    days: 3,
    cities: ["huangshan"],
    season: "四月、十一月看天氣",
    pace: "費腿，山上住一晚",
    summary: "不保證雲海。保證的是你不必當天上下山，把膝蓋和天亮交給山上那一晚。",
    outline: [
      { day: "第 1 日", text: "黃山北站轉景區，索道上山，只走一段。" },
      { day: "第 2 日", text: "西海大峽谷與光明頂，量力刪階梯。" },
      { day: "第 3 日", text: "下山。時間夠則宏村清晨，不夠直接回高鐵。" },
    ],
  },
  {
    id: "island",
    title: "廈門鼓浪三日",
    days: 3,
    cities: ["xiamen"],
    season: "三到五月、十到十一月",
    pace: "鬆",
    summary: "一座島、一段海岸、一碗沙茶麵。適合接在上海或深圳前後，不適合和武夷山硬擠。",
    outline: [
      { day: "第 1 日", text: "早上上鼓浪嶼，下午回沙坡尾。" },
      { day: "第 2 日", text: "環島路。" },
      { day: "第 3 日", text: "八市與中山路，午後去廈門北。" },
    ],
  },
];

export const guides: Guide[] = [
  {
    slug: "first-time",
    title: "第一次去中國，先處理這四件事",
    kicker: "行前",
    minutes: 6,
    summary: "證件、支付、網路、語言。把這四件弄清楚，行程表才有意義。",
    sections: [
      {
        h: "證件不要猜",
        p: [
          "香港中國籍居民多用回鄉證；台灣居民多用台胞證。持外國護照的，是否免簽、免簽幾日、過境是否適用，每年都在改。",
          "出發前以中國駐當地使領館、移民機關和航空公司當日說明為準。山河紀不提供簽證法律意見。",
          "景區預約、12306 購票很多要實名，證件姓名與拼音要和車票一致。",
        ],
      },
      {
        h: "錢怎麼付",
        p: [
          "大城市餐飲和地鐵幾乎都掃碼。支付寶、微信支付已能綁部分境外卡，但仍建議準備少量人民幣現金，給小店、山區和機器故障的時候。",
          "香港的八達通不能直接當內地交通卡。地鐵可用乘車碼或購票機。",
        ],
      },
      {
        h: "網路與地圖",
        p: [
          "部分你習慣的網站和通訊軟件在境內打不開。最省事的做法是用香港或台灣電信商的漫遊，或先下載離線地圖。",
          "導航用高德或百度。不要把整趟行程建在需要即時翻譯網頁的前提上。",
        ],
      },
      {
        h: "招牌是簡體",
        p: [
          "這份站用繁體，街上是簡體。地名拼音也要會看：Beijing、Xi'an、Chengdu。菜單可以拍照，但點餐前先問價，景區主街尤其如此。",
        ],
      },
    ],
  },
  {
    slug: "rail",
    title: "高鐵：從西九龍到 12306",
    kicker: "交通",
    minutes: 7,
    summary: "中國境內最值得優先用的交通。班次準、市區到市區，比飛機少掉兩端的機場時間。",
    sections: [
      {
        h: "在哪裡買",
        p: [
          "12306 是官方渠道。境外證件有時要用網頁或車站窗口，不一定每個 App 流程都順。熱門時段（周五下午、周日晚、假期前後）盡早鎖票。",
          "香港西九龍有往廣東各站的頻密班次，也有長途。長途班表會調整，不要把某一班寫死，行前再搜一次「香港西九龍」。",
        ],
      },
      {
        h: "車站不是城市中心的同義詞",
        p: [
          "虹橋、北京南、西安北、成都東、廈門北，多半在城邊。訂酒店時看的是景區和地鐵，不是站名好聽。",
          "同城往往有兩個站。蘇州和蘇州北、重慶北和重慶西，票面寫錯站就等於行程重來。",
        ],
      },
      {
        h: "車上與到站",
        p: [
          "二等座夠用。大件行李放車廂連接處。到站前十分鐘開始移動，不要等車停才從中間擠出去。",
          "實名制，證件隨身。電子客票居多，仍建議截圖訂單編號。",
        ],
      },
    ],
  },
  {
    slug: "money",
    title: "預算怎麼抓才不會看起來很便宜、走起來很貴",
    kicker: "預算",
    minutes: 5,
    summary: "景點門票可以查，吃和住才是每天的大頭。山河紀的數字是參考價，不是報價。",
    sections: [
      {
        h: "拆開五項",
        p: [
          "住宿按房計，不是按人。兩人住一間，預算會好看很多。",
          "城際交通按人計。京滬二等座大約五百多元人民幣，短途江南通常幾十到一百多。",
          "餐飲在大城市一人一餐 40–80 元很普通，景區主街和夜市套餐會跳。",
          "門票：故宮、兵馬俑、黃山、張家界、玉龍雪山是大額；胡同、西湖、外灘則幾乎不花錢。",
          "市區交通一天 30–60 元通常夠，景區環保車另計。",
        ],
      },
      {
        h: "港幣只是換算",
        p: [
          "頁面上的港幣按 1 人民幣約 1.09 港幣估算，方便香港出發的人有感覺。真正換匯看當天匯率。",
        ],
      },
    ],
  },
  {
    slug: "calendar",
    title: "什麼時候人會突然變多",
    kicker: "季節",
    minutes: 4,
    summary: "天氣合適的時候，往往也是票最難買的時候。",
    sections: [
      {
        h: "避開的峰值",
        p: [
          "春節、清明、五一、端午、中秋、國慶。國慶長城、故宮、西湖、洪崖洞會超出平時的擁擠預期。",
          "暑假還要加上家庭客：張家界、廈門、成都熊貓基地。",
        ],
      },
      {
        h: "比較從容的窗口",
        p: [
          "四月中下旬、五月中旬以後、九月下旬到十月中旬之前，南北都相對好走。",
          "十一月的江南仍然適合園林，北方開始乾冷。三月的西南通常先暖起來。",
        ],
      },
      {
        h: "不要跟天氣賭氣",
        p: [
          "黃山雲海、玉龍雪山、漓江煙雨都可能看不到。行程要在「看不到招牌風景」時仍然成立，例如茶館、博物館、吃。",
        ],
      },
    ],
  },
  {
    slug: "food",
    title: "吃：主街之外",
    kicker: "飲食",
    minutes: 5,
    summary: "每座城留兩樣非吃不可的，其餘隨遇。不要把胃排滿網紅清單。",
    sections: [
      {
        h: "怎麼點才不會被推銷帶著走",
        p: [
          "先問這桌大概多少錢。火鍋、烤魚、景區套餐最容易在鍋底和飲料上加價。",
          "回民街、寬窄巷子、西街可以吃，伴手禮換條街買。",
          "辣度：成都和重慶預設偏辣，可以說微辣，但微辣仍可能比香港的辣更辣。",
        ],
      },
      {
        h: "飲食需要",
        p: [
          "素食在寺廟附近較容易，西北城市肉食比例高，提前想好早餐。",
          "自來水不要直接喝。酒店熱水壺或瓶裝水即可。",
        ],
      },
    ],
  },
  {
    slug: "altitude",
    title: "上海拔與石階",
    kicker: "身體",
    minutes: 4,
    summary: "這份站裡真正要留意海拔的是麗江和玉龍雪山；要留意膝蓋的是黃山和張家界。",
    sections: [
      {
        h: "麗江",
        p: [
          "古城約 2400 米。第一晚不要喝酒、不要立刻上雪山。頭痛、噁心就休息，不要再往高處走。",
          "冰川公園更高。有高反史、心肺問題，改去藍月谷和束河，風景不會因此作廢。",
        ],
      },
      {
        h: "山路",
        p: [
          "黃山下行比上行更傷膝。張家界玻璃棧道恐高可改路線，不必強迫自己。",
          "重慶的坡是日常，箱子用帶輪、但輪子在石階上沒有用，行李盡量精簡。",
        ],
      },
    ],
  },
];

export const corridors: Corridor[] = [
  {
    name: "京滬高鐵",
    span: "北京南—上海虹橋",
    time: "約 4.5–6 小時",
    fare: "二等座約 ¥550",
    note: "連接華北與江南最順的一條。中間南京南、濟南西都可以截走。",
    stops: ["北京南", "濟南西", "南京南", "上海虹橋"],
  },
  {
    name: "京廣高鐵",
    span: "北京西—廣州南",
    time: "全程約 8 小時",
    fare: "二等座約 ¥860",
    note: "去武漢、長沙方向用它。張家界通常要在長沙轉，不要幻想一班直達景區門口。",
    stops: ["北京西", "鄭州東", "武漢", "長沙南", "廣州南"],
  },
  {
    name: "徐蘭高鐵",
    span: "西安北往東、往西",
    time: "西安—北京西約 4.5–6 小時",
    fare: "二等座約 ¥520",
    note: "長安進出的主軸。華山在這條線上，但本站的三日套裝故意不含華山。",
    stops: ["西安北", "華山北", "洛陽龍門", "鄭州東"],
  },
  {
    name: "成渝高鐵",
    span: "成都東—重慶",
    time: "約 1.5 小時",
    fare: "二等座約 ¥150",
    note: "巴蜀五日的關鍵。比飛機省掉兩個機場。",
    stops: ["成都東", "成都", "永川東", "重慶"],
  },
  {
    name: "滬寧杭",
    span: "上海—蘇州—杭州",
    time: "上海到蘇州約 30 分鐘；上海到杭州約 1 小時",
    fare: "多在 ¥40–80",
    note: "江南段不要開車硬扛。站名核對蘇州／蘇州北、杭州東。",
    stops: ["上海虹橋", "蘇州", "杭州東"],
  },
  {
    name: "東南沿海",
    span: "杭州—廈門—深圳",
    time: "杭州到廈門約 6 小時級",
    fare: "二等座約 ¥450–700",
    note: "想慢就坐；想省一天就飛。廈門北到鼓浪嶼碼頭還要再算一程。",
    stops: ["杭州東", "寧波", "福州", "廈門北", "深圳北"],
  },
];

export const HKD_PER_CNY = 1.09;

export function cny(amount: number): string {
  return `¥${Math.round(amount).toLocaleString("zh-Hant")}`;
}

export function hkd(amountCny: number): string {
  return `HK$${Math.round(amountCny * HKD_PER_CNY).toLocaleString("zh-Hant")}`;
}

export function getPlace(slug: string): Place | undefined {
  return places.find((p) => p.slug === slug);
}

export function getStay(id: string): Stay | undefined {
  return stays.find((s) => s.id === id);
}

export function getPackage(id: string): PackageTrip | undefined {
  return packages.find((p) => p.id === id);
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function monthLabel(month: number): string {
  return `${month} 月`;
}

export function seasonNote(place: Place, month = new Date().getMonth() + 1): string {
  if (place.bestMonths.includes(month)) return "這個月大致對時";
  const next = place.bestMonths.find((m) => m >= month) ?? place.bestMonths[0];
  return `更適合 ${place.bestMonths.map((m) => `${m}月`).join("、")}，下一個窗口約在 ${next} 月`;
}

export const legTable: Record<string, { minutes: number; fare: number; mode: string }> = {
  "beijing|shanghai": { minutes: 330, fare: 553, mode: "京滬高鐵二等座" },
  "beijing|xian": { minutes: 330, fare: 515, mode: "高鐵二等座" },
  "beijing|chengdu": { minutes: 460, fare: 780, mode: "高鐵二等座（或改飛機約 3 小時）" },
  "shanghai|suzhou": { minutes: 30, fare: 40, mode: "高鐵二等座" },
  "shanghai|hangzhou": { minutes: 60, fare: 73, mode: "高鐵二等座" },
  "suzhou|hangzhou": { minutes: 95, fare: 118, mode: "高鐵二等座" },
  "hangzhou|huangshan": { minutes: 150, fare: 226, mode: "高鐵到黃山北，不含景區接駁" },
  "hangzhou|xiamen": { minutes: 360, fare: 520, mode: "高鐵二等座" },
  "shanghai|xiamen": { minutes: 420, fare: 680, mode: "高鐵二等座（飛機通常更快）" },
  "chengdu|chongqing": { minutes: 90, fare: 154, mode: "成渝高鐵二等座" },
  "chengdu|xian": { minutes: 210, fare: 263, mode: "高鐵二等座" },
  "chengdu|lijiang": { minutes: 120, fare: 980, mode: "飛機經濟艙參考" },
  "chongqing|zhangjiajie": { minutes: 300, fare: 320, mode: "火車參考，班次要再查" },
  "guilin|xiamen": { minutes: 100, fare: 750, mode: "飛機較順" },
  "shanghai|guilin": { minutes: 150, fare: 900, mode: "飛機經濟艙參考" },
  "beijing|zhangjiajie": { minutes: 180, fare: 1100, mode: "多半要經長沙轉，此為飛機參考" },
};

export function legBetween(a: string, b: string) {
  const key = [a, b].sort().join("|");
  return (
    legTable[key] ?? {
      minutes: 150,
      fare: 900,
      mode: "此段沒有收進常用高鐵表，先按飛機經濟艙估算",
    }
  );
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h <= 0) return `${m} 分鐘`;
  if (m === 0) return `${h} 小時`;
  return `${h} 小時 ${m} 分`;
}
