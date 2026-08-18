// Generated from the tested web game data. Run: npm run build:douyin
const CARD_DEFS = {
  liubei:{title:"刘备",kind:"人物",icon:"刘",value:5,human:true}, guanyu:{title:"关羽",kind:"人物",icon:"关",value:5,human:true},
  zhangfei:{title:"张飞",kind:"人物",icon:"张",value:5,human:true}, peachgarden:{title:"桃园",kind:"典故地",icon:"桃",value:1},
  forest:{title:"林地",kind:"资源点",icon:"林",value:1,node:true}, quarry:{title:"石岗",kind:"资源点",icon:"石",value:1,node:true},
  field:{title:"麦田",kind:"资源点",icon:"田",value:1,node:true}, well:{title:"水井",kind:"资源点",icon:"井",value:1,node:true},
  ironmine:{title:"铁矿",kind:"资源点",icon:"矿",value:1,node:true}, wood:{title:"木材",kind:"资源",icon:"木",value:1},
  stone:{title:"石料",kind:"资源",icon:"岩",value:1}, grain:{title:"军粮",kind:"食物",icon:"粮",value:1,food:true},
  water:{title:"清水",kind:"资源",icon:"水",value:1}, iron:{title:"精铁",kind:"资源",icon:"铁",value:2}, camp:{title:"营寨",kind:"建筑",icon:"寨",value:4},
  oath:{title:"结义盟书",kind:"典故",icon:"义",value:6}, blade:{title:"青龙偃月刀",kind:"名器",icon:"刀",value:7}, wine:{title:"温酒",kind:"军需",icon:"酒",value:3},
  guanyu_armed:{title:"持刀·关羽",kind:"名将",icon:"武",value:9,human:true}, guanyu_warm:{title:"温酒待战·关羽",kind:"名将",icon:"勇",value:11,human:true},
  huaxiong:{title:"华雄",kind:"敌将",icon:"华",value:0,enemy:true}, caocao:{title:"曹操",kind:"人物",icon:"曹",value:6,human:true}, redhare:{title:"赤兔马",kind:"名驹",icon:"马",value:5},
  provisions:{title:"行军辎重",kind:"军需",icon:"辎",value:5}, guanyu_mounted:{title:"千里单骑·关羽",kind:"名将",icon:"骑",value:12,human:true},
  guanyu_charge:{title:"冲阵·关羽",kind:"名将",icon:"斩",value:15,human:true}, scout:{title:"袁军斥候",kind:"敌军",icon:"哨",value:0,enemy:true},
  yanliang:{title:"颜良",kind:"敌将",icon:"颜",value:0,enemy:true}, gold:{title:"封金",kind:"赏赐",icon:"金",value:8}, seal:{title:"汉寿亭侯印",kind:"官印",icon:"印",value:8},
  guanyu_departed:{title:"挂印·关羽",kind:"名将",icon:"辞",value:16,human:true}, gate:{title:"五关险隘",kind:"地点",icon:"关",value:2},
  guanyu_passed:{title:"过五关·关羽",kind:"名将",icon:"过",value:18,human:true}, lusu:{title:"鲁肃",kind:"人物",icon:"鲁",value:5,human:true},
  boat:{title:"江东轻舟",kind:"载具",icon:"舟",value:6}, guanyu_diplomat:{title:"单刀赴会·关羽",kind:"名将",icon:"会",value:20,human:true},
  river:{title:"襄樊河道",kind:"地点",icon:"江",value:2}, rain:{title:"连日暴雨",kind:"天时",icon:"雨",value:2}, dam:{title:"樊城水寨",kind:"工事",icon:"堰",value:8},
  guanyu_flood:{title:"决水·关羽",kind:"名将",icon:"水",value:22,human:true}, yujin:{title:"于禁七军",kind:"敌军",icon:"七",value:0,enemy:true},
  guanyu_wounded:{title:"中箭·关羽",kind:"负伤名将",icon:"伤",value:10,human:true}, huatuo:{title:"华佗",kind:"人物",icon:"医",value:6,human:true},
  herbfield:{title:"百草坡",kind:"资源点",icon:"药",value:1,node:true}, herb:{title:"草药",kind:"药材",icon:"草",value:2}, medicine:{title:"麻沸药",kind:"药物",icon:"药",value:5},
  guanyu_healed:{title:"刮骨疗毒·关羽",kind:"武圣",icon:"圣",value:30,human:true}, raider:{title:"乱军小兵",kind:"敌军",icon:"兵",value:0,enemy:true}
  ,zhuge:{title:"诸葛亮",kind:"人物",icon:"亮",value:8,human:true}, thatched:{title:"隆中草庐",kind:"地点",icon:"庐",value:3}, zhuge_advisor:{title:"卧龙·诸葛亮",kind:"军师",icon:"龙",value:16,human:true},
  fog:{title:"江上大雾",kind:"天时",icon:"雾",value:2}, arrowfleet:{title:"曹军箭阵",kind:"敌军",icon:"箭",value:0,enemy:true}, zhuge_arrows:{title:"草船借箭·孔明",kind:"军师",icon:"借",value:20,human:true},
  altar:{title:"七星坛",kind:"建筑",icon:"坛",value:6}, stars:{title:"七星灯",kind:"法器",icon:"星",value:5}, zhuge_wind:{title:"借东风·孔明",kind:"军师",icon:"风",value:24,human:true},
  bowang:{title:"博望坡",kind:"地点",icon:"坡",value:2}, xiahoudun:{title:"夏侯惇军",kind:"敌军",icon:"夏",value:0,enemy:true}, firetrap:{title:"火攻伏兵",kind:"军械",icon:"伏",value:7}, zhuge_bowang:{title:"初用兵·孔明",kind:"军师",icon:"谋",value:18,human:true},
  scholars:{title:"江东群儒",kind:"论敌",icon:"儒",value:0,enemy:true}, zhuge_debate:{title:"舌战群儒·孔明",kind:"军师",icon:"辩",value:20,human:true},
  caofleet:{title:"曹操连环船",kind:"敌军",icon:"舰",value:0,enemy:true}, fireboat:{title:"火船",kind:"军械",icon:"火",value:8}, zhuge_redcliffs:{title:"赤壁定策·孔明",kind:"军师",icon:"焰",value:27,human:true},
  zhouyu:{title:"周瑜",kind:"都督",icon:"瑜",value:8,human:true}, jingzhou:{title:"荆州城契",kind:"要地",icon:"荆",value:7}, zhuge_zhouyu:{title:"三气周瑜·孔明",kind:"军师",icon:"气",value:29,human:true},
  menghuo:{title:"孟获",kind:"南中首领",icon:"孟",value:0,enemy:true}, southern_camp:{title:"南中七寨",kind:"地点",icon:"寨",value:5}, zhuge_nanzhong:{title:"七擒孟获·孔明",kind:"丞相",icon:"擒",value:31,human:true},
  emptycity:{title:"西城空城",kind:"地点",icon:"空",value:4}, simayi:{title:"司马懿大军",kind:"敌军",icon:"懿",value:0,enemy:true}, zhuge_empty:{title:"空城退敌·孔明",kind:"丞相",icon:"琴",value:33,human:true},
  woodenox:{title:"木牛流马",kind:"军械",icon:"牛",value:10}, zhuge_legacy:{title:"武侯遗策",kind:"丞相",icon:"侯",value:36,human:true},
  wuzhang:{title:"五丈原",kind:"地点",icon:"原",value:5}, commandstar:{title:"将星灯",kind:"天命",icon:"星",value:7}, simayi_camp:{title:"司马懿魏营",kind:"敌军",icon:"魏",value:0,enemy:true}, wuhou_star:{title:"星落五丈原",kind:"传奇",icon:"魂",value:45,human:true},
  plum:{title:"青梅",kind:"食材",icon:"梅",value:2}, liubei_guest:{title:"客居·刘备",kind:"人物",icon:"玄",value:7,human:true},
  caocao_insight:{title:"识英雄·曹操",kind:"雄主",icon:"识",value:16,human:true}, thirsty_army:{title:"渴行军",kind:"军势",icon:"渴",value:2},
  plumgrove:{title:"望梅林",kind:"虚景",icon:"梅",value:3}, caocao_march:{title:"振军·曹操",kind:"雄主",icon:"令",value:19,human:true},
  oil:{title:"火油",kind:"军需",icon:"油",value:3}, torch:{title:"引火炬",kind:"军械",icon:"炬",value:5}, wuchao:{title:"乌巢粮仓",kind:"敌军要地",icon:"巢",value:0,enemy:true},
  yuanshao:{title:"袁绍大军",kind:"敌军",icon:"袁",value:0,enemy:true}, caocao_guandu:{title:"官渡胜者·曹操",kind:"魏武",icon:"魏",value:25,human:true},
  huarong:{title:"华容古道",kind:"地点",icon:"道",value:2}, guanyu_guard:{title:"守关·关羽",kind:"名将",icon:"关",value:20,human:true},
  caocao_escape:{title:"脱险·曹操",kind:"魏武",icon:"归",value:30,human:true},
  alliance_scroll:{title:"联吴檄文",kind:"谋略",icon:"盟",value:6}, wind_token:{title:"东风符",kind:"法器",icon:"符",value:6},
  stratagem:{title:"荆州锦囊",kind:"谋略",icon:"囊",value:7}, southern_supply:{title:"南中粮盟",kind:"军需",icon:"盟",value:6},
  qin_table:{title:"抚琴疑阵",kind:"奇谋",icon:"琴",value:7}, star_rite:{title:"续命灯阵",kind:"天命",icon:"灯",value:9},
  plum_order:{title:"望梅军令",kind:"军令",icon:"令",value:5}, old_favor:{title:"旧恩信物",kind:"故义",icon:"义",value:8},
  zhaoyun:{title:"赵云",kind:"人物",icon:"赵",value:8,human:true}, changban:{title:"长坂坡",kind:"战场",icon:"坂",value:3}, adou:{title:"幼主阿斗",kind:"要人",icon:"斗",value:5}, caojun_cavalry:{title:"曹军铁骑",kind:"敌军",icon:"骑",value:0,enemy:true}, rescue_route:{title:"长坂救主路线",kind:"谋略",icon:"路",value:6}, zhaoyun_rescued:{title:"救主·赵云",kind:"虎将",icon:"救",value:18,human:true},
  sunlady:{title:"孙夫人船队",kind:"阵营",icon:"孙",value:0,enemy:true}, zhaoyun_river:{title:"截江·赵云",kind:"虎将",icon:"截",value:22,human:true}, hanriver:{title:"汉水空营",kind:"战场",icon:"汉",value:4}, han_caoarmy:{title:"汉水曹军",kind:"敌军",icon:"曹",value:0,enemy:true}, camp_banner:{title:"空营疑旗",kind:"军略",icon:"旗",value:7}, zhaoyun_bold:{title:"一身是胆·赵云",kind:"虎威",icon:"胆",value:27,human:true},
  guiyang:{title:"桂阳郡",kind:"地点",icon:"桂",value:3}, zhaofan:{title:"赵范",kind:"人物",icon:"范",value:4}, marriage_offer:{title:"桂阳婚书",kind:"邀约",icon:"婚",value:6}, zhaoyun_upright:{title:"守义·赵云",kind:"虎将",icon:"义",value:30,human:true}, spear:{title:"龙胆亮银枪",kind:"名器",icon:"枪",value:10}, hande:{title:"韩德父子",kind:"敌将",icon:"韩",value:0,enemy:true}, zhaoyun_legend:{title:"凤鸣山·赵云",kind:"传奇",icon:"凤",value:40,human:true},
  lvbu:{title:"吕布",kind:"人物",icon:"吕",value:9,human:true}, halberd:{title:"方天画戟",kind:"名器",icon:"戟",value:10}, lvbu_flying:{title:"飞将·吕布",kind:"飞将",icon:"飞",value:20,human:true}, hulao:{title:"虎牢关",kind:"战场",icon:"牢",value:4}, three_heroes:{title:"三英战阵",kind:"军阵",icon:"英",value:12}, lvbu_hulao:{title:"虎牢飞将·吕布",kind:"飞将",icon:"虎",value:25,human:true}, yuanmen:{title:"辕门",kind:"地点",icon:"门",value:3}, jiling:{title:"纪灵军",kind:"敌军",icon:"纪",value:0,enemy:true}, lvbu_archer:{title:"射戟·吕布",kind:"神射",icon:"射",value:28,human:true},
  puyang:{title:"濮阳城",kind:"战场",icon:"濮",value:4}, puyang_ambush:{title:"濮阳火伏",kind:"军略",icon:"伏",value:8}, caocao_enemy:{title:"曹操追军",kind:"敌军",icon:"操",value:0,enemy:true}, lvbu_puyang:{title:"濮阳破曹·吕布",kind:"飞将",icon:"破",value:32,human:true}, xiapi:{title:"下邳水城",kind:"战场",icon:"邳",value:4}, flood_order:{title:"决水围城令",kind:"军令",icon:"水",value:7}, caocao_judge:{title:"白门曹军",kind:"敌军",icon:"魏",value:0,enemy:true}, lvbu_end:{title:"白门余烈·吕布",kind:"传奇",icon:"烈",value:42,human:true},
  simayi_young:{title:"司马懿",kind:"人物",icon:"懿",value:8,human:true}, caocao_lord:{title:"魏王曹操",kind:"雄主",icon:"王",value:8}, court_scroll:{title:"征辟诏书",kind:"诏令",icon:"诏",value:4}, hidden_talent:{title:"藏锋策",kind:"谋略",icon:"藏",value:7}, simayi_counselor:{title:"藏锋·司马懿",kind:"谋臣",icon:"锋",value:18,human:true}, march_map:{title:"上庸急行图",kind:"军图",icon:"图",value:5}, rapid_order:{title:"千里急袭令",kind:"军令",icon:"急",value:7}, mengda_rebel:{title:"孟达叛军",kind:"敌军",icon:"达",value:0,enemy:true}, simayi_march:{title:"擒孟达·司马懿",kind:"统帅",icon:"擒",value:24,human:true},
  scout_report:{title:"空城斥候报",kind:"军报",icon:"报",value:6}, zhuge_empty_enemy:{title:"城楼孔明",kind:"疑敌",icon:"琴",value:0,enemy:true}, simayi_cautious:{title:"退空城·司马懿",kind:"统帅",icon:"退",value:27,human:true}, endurance_camp:{title:"五丈原持久营",kind:"营策",icon:"守",value:8}, wuhou_shadow:{title:"武侯遗阵",kind:"敌阵",icon:"侯",value:0,enemy:true}, simayi_wuzhang:{title:"熬胜·司马懿",kind:"太尉",icon:"熬",value:32,human:true}, luoyang_token:{title:"洛阳兵符",kind:"兵符",icon:"符",value:8}, caoshuang:{title:"曹爽禁军",kind:"敌军",icon:"爽",value:0,enemy:true}, simayi_regent:{title:"高平陵·司马懿",kind:"传奇",icon:"陵",value:44,human:true}
};

const HERO_TYPES = ["liubei","guanyu","zhangfei","guanyu_armed","guanyu_warm","guanyu_mounted","guanyu_charge","guanyu_departed","guanyu_passed","guanyu_diplomat","guanyu_flood","guanyu_wounded","guanyu_healed","caocao","lusu","huatuo","zhuge","zhuge_advisor","zhuge_bowang","zhuge_debate","zhuge_arrows","zhuge_wind","zhuge_redcliffs","zhouyu","zhuge_zhouyu","zhuge_nanzhong","zhuge_empty","zhuge_legacy","wuhou_star","liubei_guest","caocao_insight","caocao_march","caocao_guandu","guanyu_guard","caocao_escape","zhaoyun","zhaoyun_rescued","zhaoyun_river","zhaoyun_bold","zhaoyun_upright","zhaoyun_legend","lvbu","lvbu_flying","lvbu_hulao","lvbu_archer","lvbu_puyang","lvbu_end","simayi_young","simayi_counselor","simayi_march","simayi_cautious","simayi_wuzhang","simayi_regent"];
const isHero = type => HERO_TYPES.includes(type);
const countTypes = types => types.reduce((out,type)=>(out[type]=(out[type]||0)+1,out),{});
const exact = (types, wanted) => types.length===wanted.length && wanted.every(type=>types.includes(type));

// 转场只清理剧情卡；玩家采集的通用物资与营寨会一直留在桌面上。
const PERSISTENT_CARD_TYPES = ["wood","stone","grain","water","iron","herb","camp"];
const PHASE_CARRY_TYPES = {
  2:["guanyu"],3:["guanyu_warm"],4:["guanyu_mounted"],5:["guanyu_mounted"],6:["guanyu_departed"],
  7:["guanyu_passed"],8:["guanyu_diplomat"],9:["guanyu_wounded"],10:[],11:["zhuge_advisor"],12:["zhuge_bowang"],13:["zhuge_debate"],
  14:["zhuge_arrows"],15:["zhuge_wind"],16:["zhuge_redcliffs"],17:["zhuge_zhouyu"],18:["zhuge_nanzhong"],19:["zhuge_empty"],20:["zhuge_legacy"],
  21:[],22:["caocao_insight"],23:["caocao_march"],24:["caocao_guandu"],25:[],26:["zhaoyun_rescued"],27:["zhaoyun_river"],28:["zhaoyun_bold"],29:["zhaoyun_upright"],
  30:[],31:["lvbu_flying"],32:["lvbu_hulao"],33:["lvbu_archer"],34:["lvbu_puyang"],35:[],36:["simayi_counselor"],37:["simayi_march"],38:["simayi_cautious"],39:["simayi_wuzhang"]
};
function transitionKeeps(type, phase) {
  return PERSISTENT_CARD_TYPES.includes(type) || (PHASE_CARRY_TYPES[phase] || []).includes(type);
}

const CAMPAIGNS = [
  {id:"guan",title:"关羽列传",start:1,end:9,unlock:1},
  {id:"zhuge",title:"诸葛亮列传",start:10,end:20,unlock:2},
  {id:"cao",title:"曹操列传",start:21,end:24,unlock:3},
  {id:"zhao",title:"赵云列传",start:25,end:29,unlock:4},
  {id:"lvbu",title:"吕布列传",start:30,end:34,unlock:5},
  {id:"sima",title:"司马懿列传",start:35,end:39,unlock:6}
];
function unlockedAfterCampaign(currentLevel, campaignId, won) {
  const campaign = CAMPAIGNS.find(item => item.id === campaignId);
  if (!won || !campaign) return currentLevel;
  return Math.min(CAMPAIGNS.length, Math.max(currentLevel, campaign.unlock + 1));
}
function normalizeCompletedCampaigns(value, unlockedLevel=1) {
  const validIds = new Set(CAMPAIGNS.map(campaign => campaign.id));
  if (Array.isArray(value)) return [...new Set(value.filter(id => validIds.has(id)))];
  return CAMPAIGNS.filter(campaign => campaign.unlock < unlockedLevel).map(campaign => campaign.id);
}
const allCampaignsCompleted = value => normalizeCompletedCampaigns(value,1).length === CAMPAIGNS.length;
function normalizeSavedTask(task) {
  const allowedKinds = new Set(["harvest","oath","craft","transform","gift","battle","depart","timeline","victory"]);
  if (!task || typeof task !== "object" || !allowedKinds.has(task.kind) || !Number.isFinite(task.duration) || task.duration <= 0 || typeof task.label !== "string") return null;
  const duration = Math.min(10000,task.duration);
  const normalized = {
    ...task,
    duration,
    elapsed:Math.max(0,Math.min(duration,Number(task.elapsed)||0))
  };
  if (Array.isArray(task.consume)) normalized.consume = task.consume.filter(type=>typeof type==="string"); else delete normalized.consume;
  if (Array.isArray(task.keep)) normalized.keep = task.keep.filter(type=>typeof type==="string"); else delete normalized.keep;
  return normalized;
}
const RAID_CHAPTERS = [2,6,8,17,23,25,31,33,36,39];
function canSpawnRaid(chapter, types, currentRaiders=0) {
  if (!RAID_CHAPTERS.includes(chapter)) return false;
  if (chapter === 2 && !types.includes("guanyu_warm")) return false;
  return currentRaiders < (chapter === 2 ? 1 : 2);
}
const isRaidableGrain = (type, stackSize, hasTask, selected) => type === "grain" && stackSize === 1 && !hasTask && !selected;

const CHAPTERS = {
  1:{title:"桃园结义",subtitle:"聚义 · 屯粮 · 筑寨",goal:"修筑营寨，立下兴汉根基",result:"义军初成",copy:"桃园盟誓已立，营寨炊烟升起。三人自此同心，共扶汉室。"},
  2:{title:"温酒斩华雄",subtitle:"取铁 · 铸刀 · 温酒",goal:"铸青龙刀，温酒斩华雄",result:"汜水扬名",copy:"酒尚温，华雄已授首。关云长一战震动诸侯。"},
  3:{title:"曹公赠马",subtitle:"曹操登场 · 赤兔认主",goal:"与曹操相会，获得赤兔马",result:"赤兔认主",copy:"曹操赠赤兔，关羽只喜此马日行千里，若知兄长下落便可一日而见。"},
  4:{title:"白马斩颜良",subtitle:"赤兔踏阵 · 万军取首",goal:"关羽骑赤兔，于白马斩颜良",result:"白马解围",copy:"赤兔踏阵，青龙刀落。颜良授首，关云长威震军中。"},
  5:{title:"挂印封金",subtitle:"辞曹寻兄 · 不受厚禄",goal:"将曹操、封金、官印与关羽叠放",result:"挂印辞曹",copy:"关羽封存金银，悬印于堂，只留书信辞曹，踏上寻兄之路。"},
  6:{title:"过五关斩六将",subtitle:"备足辎重 · 闯关寻兄",goal:"备辎重，随关羽闯过五关",result:"五关皆破",copy:"东岭关至黄河渡口，关羽一路闯关，终于与刘备的消息更近一步。"},
  7:{title:"单刀赴会",subtitle:"造舟渡江 · 只身赴宴",goal:"造轻舟，与鲁肃完成江东会谈",result:"单刀赴会",copy:"关羽只带周仓与青龙刀赴宴，谈笑之间全身而退。"},
  8:{title:"水淹七军",subtitle:"筑寨蓄水 · 借雨破敌",goal:"借襄樊河道与暴雨击破于禁七军",result:"威震华夏",copy:"秋雨连绵，汉水暴涨。关羽乘势决水，于禁七军尽没。"},
  9:{title:"刮骨疗毒",subtitle:"采药制麻沸 · 华佗疗伤",goal:"制成麻沸药，请华佗为关羽疗毒",result:"刮骨疗毒",copy:"华佗刮骨去毒，关羽仍饮酒谈笑。关羽篇完成，时间转向隆中。"},
  10:{title:"三顾茅庐",subtitle:"刘备访贤 · 卧龙出山",goal:"刘备三访草庐，请诸葛亮出山",result:"卧龙出山",copy:"刘备三顾隆中，诸葛亮以隆中对定三分天下之策。"},
  11:{title:"火烧博望坡",subtitle:"初出茅庐 · 伏兵火攻",goal:"制作火攻伏兵，在博望坡击破夏侯惇军",result:"孔明初捷",copy:"博望坡火起，夏侯惇军陷入伏兵。孔明初次用兵便令众将心服。"},
  12:{title:"舌战群儒",subtitle:"渡江联吴 · 以辩破局",goal:"让孔明面对江东群儒，促成孙刘联盟",result:"群儒折服",copy:"江东堂上，孔明从容应对群儒诘难，为联吴抗曹打开局面。"},
  13:{title:"草船借箭",subtitle:"轻舟入雾 · 借箭十万",goal:"借江雾与草船取得曹军箭矢",result:"十万箭成",copy:"孔明算定大雾，草船逼近曹营，一夜借得十万余箭。"},
  14:{title:"七星坛借东风",subtitle:"登坛观星 · 东风骤起",goal:"在七星坛借来火攻所需东风",result:"东风已至",copy:"孔明登坛借风，隆冬时节东南风骤起，赤壁火攻时机已成。"},
  15:{title:"火烧赤壁",subtitle:"造火船 · 东风焚舰",goal:"合成火船，借东风焚烧曹操连环船",result:"赤壁大捷",copy:"东风助火，连环船顷刻成焰。曹军大败，三国鼎立之势渐成。"},
  16:{title:"三气周瑜",subtitle:"智取荆州 · 锦囊斗智",goal:"孔明、周瑜与荆州城契完成智斗",result:"锦囊定局",copy:"周瑜屡设奇谋，孔明步步先算。荆州局势终归蜀汉一方。"},
  17:{title:"七擒孟获",subtitle:"攻心为上 · 南中归心",goal:"在南中七寨令孟获心服",result:"南中归心",copy:"七擒七纵，不只求胜，更求心服。孟获终于誓不再反。"},
  18:{title:"空城计",subtitle:"城门大开 · 抚琴退敌",goal:"孔明坐守西城空城，令司马懿退军",result:"一琴退军",copy:"城门洞开，孔明城楼抚琴。司马懿疑有伏兵，最终引军退去。"},
  19:{title:"木牛流马",subtitle:"巧造军械 · 转运蜀粮",goal:"用木材与精铁造出木牛流马，完成北伐后勤",result:"蜀道运粮",copy:"木牛流马穿行栈道，蜀粮得以远运。北伐军抵达五丈原。"},
  20:{title:"星落五丈原",subtitle:"将星欲坠 · 遗策退军",goal:"在五丈原点亮将星，完成武侯最后一策",result:"武侯千秋",copy:"秋风吹过五丈原，将星虽落，遗策仍令魏军不敢进逼。诸葛亮列传至此完成。"},
  21:{title:"青梅煮酒",subtitle:"煮酒论势 · 试探英雄",goal:"温酒佐青梅，曹操与刘备论天下英雄",result:"英雄入彀",copy:"青梅盘中，酒至半酣。曹操以一句“天下英雄，唯使君与操耳”试探刘备。"},
  22:{title:"望梅止渴",subtitle:"军行无水 · 以令振心",goal:"让曹操借望梅之令重振渴行军",result:"军心复振",copy:"前路无水，曹操遥指梅林。士卒口中生津，终于撑过最难行的一程。"},
  23:{title:"官渡烧乌巢",subtitle:"制炬奇袭 · 焚粮破袁",goal:"制成引火炬，奇袭乌巢击破袁绍大军",result:"官渡定势",copy:"乌巢火起，袁军粮道断绝。曹操以少胜多，北方大势由此改写。"},
  24:{title:"华容释曹",subtitle:"败走华容 · 旧义开关",goal:"曹操败走华容，与守关关羽完成最后典故",result:"乱世未完",copy:"华容道上，曹操与关羽再会。旧日恩义化作一线生路，英雄各自奔赴下一段乱世。"},
  25:{title:"长坂坡单骑救主",subtitle:"乱军寻路 · 怀抱幼主",goal:"开辟长坂救主路线，冲破曹军铁骑",result:"单骑救主",copy:"长坂坡烟尘蔽日，赵云怀抱阿斗，七进七出杀透重围。"},
  26:{title:"截江夺阿斗",subtitle:"造舟截江 · 夺回幼主",goal:"造出轻舟，截住孙夫人船队",result:"截江救主",copy:"江面船帆骤转，赵云与张飞截江而上，将幼主安然夺回。"},
  27:{title:"汉水空营",subtitle:"偃旗息鼓 · 大开营门",goal:"布置空营疑旗，令汉水曹军不敢进逼",result:"一身是胆",copy:"赵云大开营门，偃旗息鼓。曹军疑有伏兵，惊退之际反遭追击。"},
  28:{title:"桂阳拒婚",subtitle:"不徇私情 · 守义拒婚",goal:"取得桂阳婚书，由赵云作出取舍",result:"持身守正",copy:"赵范欲以寡嫂相配，赵云不因同姓结亲，更不趁新附之时徇私。"},
  29:{title:"凤鸣山终战",subtitle:"铸枪出阵 · 老将扬威",goal:"铸成龙胆亮银枪，击破韩德父子",result:"老将雄风",copy:"凤鸣山前，赵云虽老，银枪仍似飞雪，连斩韩德诸子，虎威不减。"},
  30:{title:"人中吕布",subtitle:"铸戟得马 · 飞将出世",goal:"铸方天画戟，与赤兔马成就飞将",result:"人中吕布",copy:"方天戟映寒光，赤兔马踏尘而来。人中吕布，马中赤兔。"},
  31:{title:"三英战吕布",subtitle:"虎牢鏖兵 · 三英合阵",goal:"结成三英战阵，在虎牢关大战吕布",result:"虎牢扬名",copy:"虎牢关前，刘关张轮番接战，吕布独斗三英，诸侯军前杀声震天。"},
  32:{title:"辕门射戟",subtitle:"重铸画戟 · 一箭止兵",goal:"重铸方天画戟，在辕门化解纪灵军",result:"一箭解围",copy:"吕布遥指辕门画戟，一箭正中小支。纪灵依约退兵，一场大战消于弦响。"},
  33:{title:"濮阳战曹",subtitle:"布置火伏 · 城中破曹",goal:"布置濮阳火伏，击破曹操追军",result:"濮阳破曹",copy:"濮阳城内火光四起，吕布伏兵齐出，曹操几乎陷于乱军之中。"},
  34:{title:"白门楼",subtitle:"决水围城 · 飞将末路",goal:"形成决水围城令，完成吕布最后一战",result:"飞将余烈",copy:"下邳水漫，白门楼寒。飞将一生纵横，最终只余方天戟影留在乱世。"},
  35:{title:"鹰视狼顾",subtitle:"应诏藏锋 · 入仕魏廷",goal:"借征辟诏书藏起锋芒，取得曹操信任",result:"藏锋入仕",copy:"曹操察其鹰视狼顾，司马懿愈发谨慎，以藏锋之策步入魏廷。"},
  36:{title:"千里擒孟达",subtitle:"急制军令 · 八日奔袭",goal:"制千里急袭令，奇袭上庸孟达",result:"孟达就擒",copy:"不待朝廷回诏，司马懿八日行军千二百里，孟达措手不及。"},
  37:{title:"识破空城",subtitle:"斥候探城 · 谨慎退军",goal:"取得空城斥候报，面对城楼孔明",result:"空城退军",copy:"城楼琴声不乱，司马懿权衡伏兵与退路，最终下令撤军。"},
  38:{title:"五丈原对垒",subtitle:"持久固守 · 熬尽蜀军",goal:"建立五丈原持久营，与武侯遗阵对峙",result:"持久而胜",copy:"任蜀军百般挑战，司马懿坚守不出。秋风落下，五丈原的对峙终有结局。"},
  39:{title:"高平陵之变",subtitle:"兵符起事 · 洛阳夺权",goal:"取得洛阳兵符，击破曹爽禁军",result:"高平陵定局",copy:"洛阳城门骤闭，太傅起兵。高平陵一变，曹魏权柄自此转入司马氏之手。"}
};

function detectRecipe(types, chapter=1){
  const c=countTypes(types), heroes=types.filter(isHero);
  if(exact(types,["liubei","guanyu","zhangfei","peachgarden"])) return {kind:"oath",duration:1500,label:"桃园结义"};
  if(types.length===2&&heroes.length===1&&c.forest) return {kind:"harvest",output:"wood",duration:1100,label:"伐木"};
  if(types.length===2&&heroes.length===1&&c.quarry) return {kind:"harvest",output:"stone",duration:1200,label:"采石"};
  if(types.length===2&&heroes.length===1&&c.field) return {kind:"harvest",output:"grain",duration:1000,label:"收粮"};
  if(types.length===2&&heroes.length===1&&c.well) return {kind:"harvest",output:"water",duration:900,label:"汲水"};
  if(types.length===2&&heroes.length===1&&c.ironmine) return {kind:"harvest",output:"iron",duration:1300,label:"采铁"};
  if(types.length===2&&heroes.length===1&&c.herbfield) return {kind:"harvest",output:"herb",duration:1000,label:"采药"};
  if(types.length===2&&heroes.length===1&&c.raider) return {kind:"battle",consume:["raider"],duration:850,label:"击退乱军"};
  if(chapter!==8&&types.length===3&&heroes.length===1&&c.wood&&c.stone) return {kind:"craft",consume:["wood","stone"],output:"camp",duration:1400,label:"修筑营寨"};
  if(chapter===2&&exact(types,["guanyu","wood","iron"])) return {kind:"transform",consume:["guanyu","wood","iron"],output:"guanyu_armed",duration:1400,label:"铸青龙偃月刀"};
  if([2,15,21,24].includes(chapter)&&exact(types,["grain","water"])) return {kind:"transform",consume:["grain","water"],output:"wine",duration:900,label:"温酒"};
  if(chapter===2&&exact(types,["guanyu_armed","wine"])) return {kind:"transform",consume:["guanyu_armed","wine"],output:"guanyu_warm",duration:900,label:"请战"};
  if(chapter===2&&exact(types,["guanyu_warm","huaxiong"])) return {kind:"victory",consume:["huaxiong"],duration:1600,label:"温酒斩华雄"};
  if(chapter===3&&exact(types,["caocao","guanyu_warm"])) return {kind:"gift",duration:1100,label:"曹公赠马"};
  if((chapter===3||chapter===4)&&exact(types,["guanyu_warm","redhare"])) return {kind:"transform",consume:["guanyu_warm","redhare"],output:"guanyu_mounted",duration:1200,label:"赤兔认主"};
  if(chapter===4&&exact(types,["guanyu_mounted","scout"])) return {kind:"transform",consume:["guanyu_mounted","scout"],output:"guanyu_charge",duration:1000,label:"踏阵破哨"};
  if(chapter===4&&exact(types,["guanyu_charge","yanliang"])) return {kind:"victory",consume:["guanyu_charge","yanliang"],output:"guanyu_mounted",duration:1600,label:"白马斩颜良"};
  if(chapter===5&&exact(types,["caocao","guanyu_mounted","gold","seal"])) return {kind:"depart",consume:["caocao","guanyu_mounted","gold","seal"],output:"guanyu_departed",duration:1500,label:"挂印封金"};
  if(chapter===6&&c.camp===1&&c.grain===2&&types.length===3) return {kind:"transform",consume:["grain","grain"],output:"provisions",keep:["camp"],duration:1200,label:"整备辎重"};
  if(chapter===6&&exact(types,["guanyu_departed","provisions","gate"])) return {kind:"timeline",consume:["guanyu_departed","provisions","gate"],output:"guanyu_passed",duration:1800,label:"过五关斩六将"};
  if(chapter===7&&c.wood===2&&c.water===1&&types.length===3) return {kind:"transform",consume:["wood","wood","water"],output:"boat",duration:1400,label:"建造轻舟"};
  if(chapter===7&&exact(types,["guanyu_passed","boat","lusu"])) return {kind:"timeline",consume:["guanyu_passed","boat","lusu"],output:"guanyu_diplomat",duration:1500,label:"单刀赴会"};
  if(chapter===8&&exact(types,["guanyu_diplomat","wood","stone","river"])) return {kind:"transform",consume:["guanyu_diplomat","wood","stone","river"],output:"guanyu_flood",duration:1600,label:"筑寨蓄水"};
  if(chapter===8&&exact(types,["guanyu_flood","rain","yujin"])) return {kind:"timeline",consume:["guanyu_flood","rain","yujin"],output:"guanyu_wounded",duration:1900,label:"水淹七军"};
  if(chapter===9&&exact(types,["herb","water"])) return {kind:"transform",consume:["herb","water"],output:"medicine",duration:1000,label:"调制麻沸药"};
  if(chapter===9&&exact(types,["guanyu_wounded","huatuo","medicine"])) return {kind:"victory",consume:["guanyu_wounded","huatuo","medicine"],output:"guanyu_healed",duration:1900,label:"刮骨疗毒"};
  if(chapter===10&&exact(types,["liubei","zhuge","thatched"])) return {kind:"timeline",consume:["liubei","zhuge","thatched"],output:"zhuge_advisor",duration:1700,label:"三顾茅庐"};
  if(chapter===11&&exact(types,["wood","oil"])) return {kind:"transform",consume:["wood","oil"],output:"firetrap",duration:1000,label:"布置火攻伏兵"};
  if(chapter===11&&exact(types,["zhuge_advisor","firetrap","bowang","xiahoudun"])) return {kind:"timeline",consume:["zhuge_advisor","firetrap","bowang","xiahoudun"],output:"zhuge_bowang",duration:1900,label:"火烧博望坡"};
  if(chapter===12&&exact(types,["lusu","wood"])) return {kind:"transform",consume:["lusu","wood"],output:"alliance_scroll",duration:1100,label:"拟定联吴檄文"};
  if(chapter===12&&exact(types,["zhuge_bowang","scholars","alliance_scroll"])) return {kind:"timeline",consume:["zhuge_bowang","scholars","alliance_scroll"],output:"zhuge_debate",duration:1800,label:"舌战群儒"};
  if(chapter===13&&exact(types,["zhuge_debate","boat","fog","arrowfleet"])) return {kind:"timeline",consume:["zhuge_debate","boat","fog","arrowfleet"],output:"zhuge_arrows",duration:1800,label:"草船借箭"};
  if(chapter===14&&exact(types,["water","stars"])) return {kind:"transform",consume:["water","stars"],output:"wind_token",duration:1000,label:"绘制东风符"};
  if(chapter===14&&exact(types,["zhuge_arrows","altar","wind_token"])) return {kind:"timeline",consume:["zhuge_arrows","altar","wind_token"],output:"zhuge_wind",duration:1700,label:"七星坛借东风"};
  if(chapter===15&&exact(types,["boat","wood","wine"])) return {kind:"transform",consume:["boat","wood","wine"],output:"fireboat",duration:1400,label:"制造火船"};
  if(chapter===15&&exact(types,["zhuge_wind","fireboat","caofleet"])) return {kind:"timeline",consume:["zhuge_wind","fireboat","caofleet"],output:"zhuge_redcliffs",duration:2100,label:"火烧赤壁"};
  if(chapter===16&&exact(types,["wood","jingzhou"])) return {kind:"transform",consume:["wood","jingzhou"],output:"stratagem",duration:1100,label:"封装荆州锦囊"};
  if(chapter===16&&exact(types,["zhuge_redcliffs","zhouyu","stratagem"])) return {kind:"timeline",consume:["zhuge_redcliffs","zhouyu","stratagem"],output:"zhuge_zhouyu",duration:1800,label:"三气周瑜"};
  if(chapter===17&&exact(types,["grain","southern_camp"])) return {kind:"transform",consume:["grain","southern_camp"],output:"southern_supply",duration:1100,label:"备南中粮盟"};
  if(chapter===17&&exact(types,["zhuge_zhouyu","menghuo","southern_supply"])) return {kind:"timeline",consume:["zhuge_zhouyu","menghuo","southern_supply"],output:"zhuge_nanzhong",duration:2100,label:"七擒孟获"};
  if(chapter===18&&exact(types,["wood","emptycity"])) return {kind:"transform",consume:["wood","emptycity"],output:"qin_table",duration:1100,label:"布置抚琴疑阵"};
  if(chapter===18&&exact(types,["zhuge_nanzhong","qin_table","simayi"])) return {kind:"timeline",consume:["zhuge_nanzhong","qin_table","simayi"],output:"zhuge_empty",duration:1900,label:"空城计"};
  if(chapter===19&&c.wood===2&&c.iron===1&&types.length===3) return {kind:"transform",consume:["wood","wood","iron"],output:"woodenox",duration:1500,label:"制造木牛流马"};
  if(chapter===19&&exact(types,["zhuge_empty","woodenox"])) return {kind:"timeline",consume:["zhuge_empty","woodenox"],output:"zhuge_legacy",duration:1800,label:"木牛流马运蜀粮"};
  if(chapter===20&&exact(types,["grain","commandstar"])) return {kind:"transform",consume:["grain","commandstar"],output:"star_rite",duration:1200,label:"布续命灯阵"};
  if(chapter===20&&exact(types,["zhuge_legacy","wuzhang","star_rite","simayi_camp"])) return {kind:"victory",consume:["zhuge_legacy","wuzhang","star_rite","simayi_camp"],output:"wuhou_star",duration:2300,label:"星落五丈原"};
  if(chapter===21&&exact(types,["caocao","liubei_guest","plum","wine"])) return {kind:"timeline",consume:["caocao","liubei_guest","plum","wine"],output:"caocao_insight",duration:1800,label:"青梅煮酒论英雄"};
  if(chapter===22&&exact(types,["water","plumgrove"])) return {kind:"transform",consume:["water","plumgrove"],output:"plum_order",duration:900,label:"传望梅军令"};
  if(chapter===22&&exact(types,["caocao_insight","thirsty_army","plum_order"])) return {kind:"timeline",consume:["caocao_insight","thirsty_army","plum_order"],output:"caocao_march",duration:1600,label:"望梅止渴"};
  if(chapter===23&&exact(types,["wood","oil"])) return {kind:"transform",consume:["wood","oil"],output:"torch",duration:1000,label:"制作引火炬"};
  if(chapter===23&&exact(types,["caocao_march","torch","wuchao","yuanshao"])) return {kind:"timeline",consume:["caocao_march","torch","wuchao","yuanshao"],output:"caocao_guandu",duration:2100,label:"官渡烧乌巢"};
  if(chapter===24&&exact(types,["wine","guanyu_guard"])) return {kind:"transform",consume:["wine","guanyu_guard"],output:"old_favor",duration:1100,label:"忆旧恩"};
  if(chapter===24&&exact(types,["caocao_guandu","huarong","old_favor"])) return {kind:"victory",consume:["caocao_guandu","huarong","old_favor"],output:"caocao_escape",duration:2000,label:"华容释曹"};
  if(chapter===25&&exact(types,["wood","changban"])) return {kind:"transform",consume:["wood","changban"],output:"rescue_route",duration:1100,label:"开辟救主路线"};
  if(chapter===25&&exact(types,["zhaoyun","rescue_route","adou","caojun_cavalry"])) return {kind:"timeline",consume:["zhaoyun","rescue_route","adou","caojun_cavalry"],output:"zhaoyun_rescued",duration:2200,label:"长坂坡单骑救主"};
  if(chapter===26&&c.wood===2&&c.water===1&&types.length===3) return {kind:"transform",consume:["wood","wood","water"],output:"boat",duration:1400,label:"建造截江轻舟"};
  if(chapter===26&&exact(types,["zhaoyun_rescued","boat","river","sunlady"])) return {kind:"timeline",consume:["zhaoyun_rescued","boat","river","sunlady"],output:"zhaoyun_river",duration:2000,label:"截江夺阿斗"};
  if(chapter===27&&exact(types,["wood","hanriver"])) return {kind:"transform",consume:["wood","hanriver"],output:"camp_banner",duration:1100,label:"布置空营疑旗"};
  if(chapter===27&&exact(types,["zhaoyun_river","camp_banner","han_caoarmy"])) return {kind:"timeline",consume:["zhaoyun_river","camp_banner","han_caoarmy"],output:"zhaoyun_bold",duration:1900,label:"汉水空营"};
  if(chapter===28&&exact(types,["zhaofan","gold"])) return {kind:"transform",consume:["zhaofan","gold"],output:"marriage_offer",duration:1000,label:"递桂阳婚书"};
  if(chapter===28&&exact(types,["zhaoyun_bold","guiyang","marriage_offer"])) return {kind:"timeline",consume:["zhaoyun_bold","guiyang","marriage_offer"],output:"zhaoyun_upright",duration:1700,label:"桂阳拒婚"};
  if(chapter===29&&exact(types,["wood","iron"])) return {kind:"transform",consume:["wood","iron"],output:"spear",duration:1400,label:"铸龙胆亮银枪"};
  if(chapter===29&&exact(types,["zhaoyun_upright","spear","hande"])) return {kind:"victory",consume:["zhaoyun_upright","spear","hande"],output:"zhaoyun_legend",duration:2200,label:"凤鸣山终战"};
  if([30,32].includes(chapter)&&exact(types,["wood","iron"])) return {kind:"transform",consume:["wood","iron"],output:"halberd",duration:1400,label:"铸方天画戟"};
  if(chapter===30&&exact(types,["lvbu","halberd","redhare"])) return {kind:"timeline",consume:["lvbu","halberd","redhare"],output:"lvbu_flying",duration:1900,label:"人中吕布"};
  if(chapter===31&&exact(types,["liubei","guanyu","zhangfei"])) return {kind:"transform",consume:["liubei","guanyu","zhangfei"],output:"three_heroes",duration:1200,label:"结成三英战阵"};
  if(chapter===31&&exact(types,["lvbu_flying","hulao","three_heroes"])) return {kind:"timeline",consume:["lvbu_flying","hulao","three_heroes"],output:"lvbu_hulao",duration:2200,label:"三英战吕布"};
  if(chapter===32&&exact(types,["lvbu_hulao","halberd","yuanmen","jiling"])) return {kind:"timeline",consume:["lvbu_hulao","halberd","yuanmen","jiling"],output:"lvbu_archer",duration:1900,label:"辕门射戟"};
  if(chapter===33&&exact(types,["wood","oil"])) return {kind:"transform",consume:["wood","oil"],output:"puyang_ambush",duration:1100,label:"布置濮阳火伏"};
  if(chapter===33&&exact(types,["lvbu_archer","puyang_ambush","puyang","caocao_enemy"])) return {kind:"timeline",consume:["lvbu_archer","puyang_ambush","puyang","caocao_enemy"],output:"lvbu_puyang",duration:2100,label:"濮阳战曹"};
  if(chapter===34&&exact(types,["water","xiapi"])) return {kind:"transform",consume:["water","xiapi"],output:"flood_order",duration:1100,label:"形成决水围城令"};
  if(chapter===34&&exact(types,["lvbu_puyang","flood_order","caocao_judge"])) return {kind:"victory",consume:["lvbu_puyang","flood_order","caocao_judge"],output:"lvbu_end",duration:2200,label:"白门楼"};
  if(chapter===35&&exact(types,["water","court_scroll"])) return {kind:"transform",consume:["water","court_scroll"],output:"hidden_talent",duration:1000,label:"写藏锋策"};
  if(chapter===35&&exact(types,["simayi_young","caocao_lord","hidden_talent"])) return {kind:"timeline",consume:["simayi_young","caocao_lord","hidden_talent"],output:"simayi_counselor",duration:1800,label:"鹰视狼顾"};
  if(chapter===36&&exact(types,["grain","march_map"])) return {kind:"transform",consume:["grain","march_map"],output:"rapid_order",duration:1000,label:"制千里急袭令"};
  if(chapter===36&&exact(types,["simayi_counselor","rapid_order","mengda_rebel"])) return {kind:"timeline",consume:["simayi_counselor","rapid_order","mengda_rebel"],output:"simayi_march",duration:2100,label:"千里擒孟达"};
  if(chapter===37&&exact(types,["scout","emptycity"])) return {kind:"transform",consume:["scout","emptycity"],output:"scout_report",duration:1000,label:"取得空城斥候报"};
  if(chapter===37&&exact(types,["simayi_march","scout_report","zhuge_empty_enemy"])) return {kind:"timeline",consume:["simayi_march","scout_report","zhuge_empty_enemy"],output:"simayi_cautious",duration:1900,label:"识破空城"};
  if(chapter===38&&exact(types,["grain","simayi_camp"])) return {kind:"transform",consume:["grain","simayi_camp"],output:"endurance_camp",duration:1200,label:"建立持久营"};
  if(chapter===38&&exact(types,["simayi_cautious","endurance_camp","wuhou_shadow"])) return {kind:"timeline",consume:["simayi_cautious","endurance_camp","wuhou_shadow"],output:"simayi_wuzhang",duration:2200,label:"五丈原对垒"};
  if(chapter===39&&exact(types,["wood","seal"])) return {kind:"transform",consume:["wood","seal"],output:"luoyang_token",duration:1100,label:"取得洛阳兵符"};
  if(chapter===39&&exact(types,["simayi_wuzhang","luoyang_token","caoshuang"])) return {kind:"victory",consume:["simayi_wuzhang","luoyang_token","caoshuang"],output:"simayi_regent",duration:2300,label:"高平陵之变"};
  return null;
}
const foodNeeded = types => types.filter(isHero).length;
const canAffordPack = (coins,cost=2) => coins>=cost;


const COMMON_GUIDES = [
  ["采集物资","任一人物＋林地/石岗/麦田/水井/铁矿/百草坡"],
  ["修筑营寨","任一人物＋木材＋石料（第八幕水淹七军除外）"],
  ["击退乱军","任一人物＋乱军小兵"],
  ["保护军粮","将军粮叠放、选中或投入合成，可避开小兵抢夺"]
];
const RECIPE_GUIDES = {
  1:[["桃园结义","刘备＋关羽＋张飞＋桃园"]],
  2:[["采集材料","人物＋林地/铁矿/麦田/水井"],["铸青龙刀","关羽＋木材＋精铁"],["温酒","军粮＋清水"],["请战","持刀·关羽＋温酒"],["斩华雄","温酒待战·关羽＋华雄"]],
  3:[["曹公赠马","曹操＋温酒待战·关羽"],["赤兔认主","关羽＋赤兔马"]],
  4:[["踏阵破哨","千里单骑·关羽＋袁军斥候"],["白马斩颜良","冲阵·关羽＋颜良"]],
  5:[["挂印封金","曹操＋关羽＋封金＋官印"]],
  6:[["整备辎重","营寨＋军粮×2"],["过五关","挂印·关羽＋辎重＋五关险隘"],["击退小兵","任一人物＋乱军小兵"]],
  7:[["建造轻舟","木材×2＋清水"],["单刀赴会","过五关·关羽＋轻舟＋鲁肃"]],
  8:[["筑寨蓄水","单刀赴会·关羽＋木材＋石料＋河道"],["水淹七军","决水·关羽＋暴雨＋于禁七军"],["击退小兵","任一人物＋乱军小兵"]],
  9:[["采药","人物＋百草坡"],["麻沸药","草药＋清水"],["刮骨疗毒","中箭·关羽＋华佗＋麻沸药"]],
  10:[["三顾茅庐","刘备＋诸葛亮＋隆中草庐"]],
  11:[["火攻伏兵","木材＋火油"],["火烧博望坡","卧龙·诸葛亮＋火攻伏兵＋博望坡＋夏侯惇军"]],
  12:[["联吴檄文","鲁肃＋木材"],["舌战群儒","初用兵·孔明＋江东群儒＋联吴檄文"]],
  13:[["草船借箭","舌战群儒·孔明＋轻舟＋江雾＋曹军箭阵"]],
  14:[["绘东风符","清水＋七星灯"],["借东风","草船借箭·孔明＋七星坛＋东风符"]],
  15:[["温酒","军粮＋清水"],["制造火船","轻舟＋木材＋温酒"],["火烧赤壁","借东风·孔明＋火船＋曹操连环船"]],
  16:[["荆州锦囊","木材＋荆州城契"],["三气周瑜","赤壁定策·孔明＋周瑜＋荆州锦囊"]],
  17:[["南中粮盟","军粮＋南中七寨"],["七擒孟获","三气周瑜·孔明＋孟获＋南中粮盟"],["击退小兵","任一人物＋乱军小兵"]],
  18:[["抚琴疑阵","木材＋西城空城"],["空城计","七擒孟获·孔明＋抚琴疑阵＋司马懿大军"]],
  19:[["木牛流马","木材×2＋精铁"],["蜀道运粮","空城退敌·孔明＋木牛流马"]],
  20:[["续命灯阵","军粮＋将星灯"],["星落五丈原","武侯遗策＋五丈原＋续命灯阵＋司马懿魏营"]],
  21:[["温酒","军粮＋清水"],["青梅煮酒","曹操＋客居·刘备＋青梅＋温酒"]],
  22:[["望梅军令","清水＋望梅林"],["望梅止渴","识英雄·曹操＋渴行军＋望梅军令"]],
  23:[["制作引火炬","木材＋火油"],["官渡烧乌巢","振军·曹操＋引火炬＋乌巢粮仓＋袁绍大军"],["击退小兵","任一人物＋乱军小兵"]],
  24:[["温酒","军粮＋清水"],["忆旧恩","温酒＋守关·关羽"],["华容释曹","官渡胜者·曹操＋华容古道＋旧恩信物"]],
  25:[["救主路线","木材＋长坂坡"],["单骑救主","赵云＋救主路线＋幼主阿斗＋曹军铁骑"],["击退小兵","任一人物＋乱军小兵"]],
  26:[["截江轻舟","木材×2＋清水"],["截江夺阿斗","救主·赵云＋轻舟＋襄樊河道＋孙夫人船队"]],
  27:[["空营疑旗","木材＋汉水空营"],["汉水退敌","截江·赵云＋空营疑旗＋汉水曹军"]],
  28:[["桂阳婚书","赵范＋封金"],["桂阳拒婚","一身是胆·赵云＋桂阳郡＋桂阳婚书"]],
  29:[["龙胆亮银枪","木材＋精铁"],["凤鸣山终战","守义·赵云＋龙胆亮银枪＋韩德父子"]],
  30:[["方天画戟","木材＋精铁"],["人中吕布","吕布＋方天画戟＋赤兔马"]],
  31:[["三英战阵","刘备＋关羽＋张飞"],["三英战吕布","飞将·吕布＋虎牢关＋三英战阵"],["击退小兵","任一人物＋乱军小兵"]],
  32:[["方天画戟","木材＋精铁"],["辕门射戟","虎牢飞将·吕布＋方天画戟＋辕门＋纪灵军"]],
  33:[["濮阳火伏","木材＋火油"],["濮阳战曹","射戟·吕布＋濮阳火伏＋濮阳城＋曹操追军"],["击退小兵","任一人物＋乱军小兵"]],
  34:[["决水围城令","清水＋下邳水城"],["白门楼","濮阳破曹·吕布＋决水围城令＋白门曹军"]],
  35:[["藏锋策","清水＋征辟诏书"],["鹰视狼顾","司马懿＋魏王曹操＋藏锋策"]],
  36:[["千里急袭令","军粮＋上庸急行图"],["千里擒孟达","藏锋·司马懿＋千里急袭令＋孟达叛军"],["击退小兵","任一人物＋乱军小兵"]],
  37:[["空城斥候报","袁军斥候＋西城空城"],["识破空城","擒孟达·司马懿＋空城斥候报＋城楼孔明"]],
  38:[["五丈原持久营","军粮＋司马懿魏营"],["五丈原对垒","退空城·司马懿＋持久营＋武侯遗阵"]],
  39:[["洛阳兵符","木材＋汉寿亭侯印"],["高平陵之变","熬胜·司马懿＋洛阳兵符＋曹爽禁军"],["击退小兵","任一人物＋乱军小兵"]]
};
const CHAPTER_SPAWNS = {
  "1": [
    "liubei",
    "guanyu",
    "zhangfei",
    "peachgarden",
    "forest",
    "quarry",
    "field",
    "well"
  ],
  "2": [
    "forest",
    "ironmine",
    "field",
    "well",
    "huaxiong"
  ],
  "3": [
    "caocao"
  ],
  "4": [
    "scout",
    "yanliang"
  ],
  "5": [
    "caocao",
    "gold",
    "seal"
  ],
  "6": [
    "gate",
    "camp",
    "field",
    "grain",
    "grain"
  ],
  "7": [
    "lusu",
    "forest",
    "well"
  ],
  "8": [
    "river",
    "rain",
    "yujin",
    "forest",
    "quarry"
  ],
  "9": [
    "huatuo",
    "herbfield",
    "well"
  ],
  "10": [
    "liubei",
    "zhuge",
    "thatched"
  ],
  "11": [
    "oil",
    "bowang",
    "xiahoudun",
    "forest"
  ],
  "12": [
    "scholars",
    "lusu",
    "forest"
  ],
  "13": [
    "boat",
    "fog",
    "arrowfleet"
  ],
  "14": [
    "altar",
    "stars",
    "well"
  ],
  "15": [
    "caofleet",
    "boat",
    "forest",
    "field",
    "well",
    "grain"
  ],
  "16": [
    "zhouyu",
    "jingzhou",
    "forest"
  ],
  "17": [
    "menghuo",
    "southern_camp",
    "field",
    "grain"
  ],
  "18": [
    "emptycity",
    "simayi",
    "forest"
  ],
  "19": [
    "forest",
    "ironmine",
    "wood",
    "wood",
    "iron"
  ],
  "20": [
    "wuzhang",
    "commandstar",
    "simayi_camp",
    "field",
    "grain"
  ],
  "21": [
    "caocao",
    "liubei_guest",
    "plum",
    "well",
    "grain"
  ],
  "22": [
    "thirsty_army",
    "plumgrove",
    "well"
  ],
  "23": [
    "oil",
    "wuchao",
    "yuanshao",
    "forest"
  ],
  "24": [
    "huarong",
    "guanyu_guard",
    "well",
    "field",
    "grain"
  ],
  "25": [
    "zhaoyun",
    "changban",
    "adou",
    "caojun_cavalry",
    "forest"
  ],
  "26": [
    "river",
    "sunlady",
    "forest",
    "well",
    "field"
  ],
  "27": [
    "hanriver",
    "han_caoarmy",
    "forest"
  ],
  "28": [
    "guiyang",
    "zhaofan",
    "gold"
  ],
  "29": [
    "forest",
    "ironmine",
    "hande"
  ],
  "30": [
    "lvbu",
    "redhare",
    "forest",
    "ironmine"
  ],
  "31": [
    "liubei",
    "guanyu",
    "zhangfei",
    "hulao"
  ],
  "32": [
    "forest",
    "ironmine",
    "yuanmen",
    "jiling"
  ],
  "33": [
    "forest",
    "oil",
    "puyang",
    "caocao_enemy"
  ],
  "34": [
    "well",
    "xiapi",
    "caocao_judge"
  ],
  "35": [
    "simayi_young",
    "caocao_lord",
    "court_scroll",
    "well"
  ],
  "36": [
    "march_map",
    "mengda_rebel",
    "field",
    "grain"
  ],
  "37": [
    "scout",
    "emptycity",
    "zhuge_empty_enemy"
  ],
  "38": [
    "simayi_camp",
    "wuhou_shadow",
    "field",
    "grain"
  ],
  "39": [
    "forest",
    "seal",
    "caoshuang"
  ]
};

module.exports = { CARD_DEFS, HERO_TYPES, isHero, countTypes, PERSISTENT_CARD_TYPES, PHASE_CARRY_TYPES, transitionKeeps, CAMPAIGNS, unlockedAfterCampaign, normalizeCompletedCampaigns, allCampaignsCompleted, normalizeSavedTask, RAID_CHAPTERS, canSpawnRaid, isRaidableGrain, CHAPTERS, detectRecipe, foodNeeded, canAffordPack, COMMON_GUIDES, RECIPE_GUIDES, CHAPTER_SPAWNS };
