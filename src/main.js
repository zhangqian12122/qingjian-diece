import { CARD_DEFS, CHAPTERS, CAMPAIGNS, RAID_CHAPTERS, PERSISTENT_CARD_TYPES, detectRecipe, foodNeeded, canAffordPack, isHero, transitionKeeps, unlockedAfterCampaign, normalizeCompletedCampaigns, allCampaignsCompleted, normalizeSavedTask, canSpawnRaid, isRaidableGrain } from "./stacklands-game.js?v=0.5.13";
import { PlatformBridge } from "./platform.js?v=0.5.13";
import { SoundEngine } from "./audio.js?v=0.5.13";

const $ = selector => document.querySelector(selector);
const platform = new PlatformBridge();
const ui = {
  start: $("#start-screen"), game: $("#game-screen"), board: $("#board"), layer: $("#cards-layer"),
  moon: $("#moon"), moonProgress: $("#moon-progress"), coins: $("#coins"), food: $("#food-count"),
  quest: $("#quest-text"), hint: $("#hint"), pack: $("#pack-btn"), sell: $("#sell-zone"),
  pause: $("#pause-btn"), pauseCover: $("#pause-cover"), recipes: $("#recipes-panel"),
  story: $("#story-panel"), storyTitle: $("#story-title"), storyCopy: $("#story-copy"), storyHero: $("#story-hero"), storyMeta: $("#story-meta"), storySubtitle: $("#story-subtitle"), storyProgress: $("#story-progress"),
  result: $("#result-screen"), resultSeal: $("#result-seal"), resultTitle: $("#result-title"),
  resultCopy: $("#result-copy"), resultMoon: $("#result-moon"), resultCards: $("#result-cards"), best: $("#best-moon"), completed: $("#completed-count"),
  chapterLabel: $("#chapter-label"), recipeList: $("#recipe-list"), heroHealth: $("#hero-health"),
  campaignSelect: $("#campaign-select"), timelinePreview: $("#timeline-preview"), timelineTrack: $("#timeline-track"), resume: $("#resume-btn"),
  tutorial: $("#tutorial-panel"), saveStatus: $("#save-status"), threat: $("#threat-status")
};
const state = {
  cards: new Map(), stacks: new Map(), nextCard: 1, nextStack: 1, coins: 4, moon: 1,
  moonTime: 0, moonLength: 60000, paused: false, running: false, enemySpawned: false,
  oath: false, discovered: new Set(), drag: null, tapSelectedStackId:null, suppressClick:null, last: 0, chapter: 1, campaignId:"guan", milestones: new Set(), heroHealth: 3, raidTime: 0, attackTime: 0, saveTime: 0, mergeHints: new Map(), recipeView: "current"
};
let hintTimer = 0;
let saveStatusTimer = 0;
const RAID_SPAWN_MS = 15000;
const RAID_ATTACK_MS = 9000;
let save = platform.load();
save.unlockedCampaign = Math.max(1, Math.min(CAMPAIGNS.length, save.unlockedCampaign || 1));
save.completedCampaigns = normalizeCompletedCampaigns(save.completedCampaigns, save.unlockedCampaign);
save.soundEnabled = save.soundEnabled !== false;
platform.save(save);
const sound = new SoundEngine(save.soundEnabled);
let selectedCampaignId = CAMPAIGNS[save.unlockedCampaign - 1].id;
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
const MONTH_NAMES = ["一","二","三","四","五","六","七","八","九","十","十一"];
const CAMPAIGN_HERO_GLYPHS = { guan:"关", zhuge:"诸", cao:"曹", zhao:"赵", lvbu:"吕", sima:"司" };
const getCampaign = (id = state.campaignId) => CAMPAIGNS.find(item => item.id === id) || CAMPAIGNS[0];
const localChapter = () => state.chapter - getCampaign().start + 1;

function renderCampaignMenu() {
  ui.best.textContent = save.unlockedCampaign;
  ui.completed.textContent = save.completedCampaigns.length;
  ui.start.classList.toggle("all-complete", allCampaignsCompleted(save.completedCampaigns));
  $("#all-complete-badge").classList.toggle("hidden", !allCampaignsCompleted(save.completedCampaigns));
  ui.campaignSelect.innerHTML = CAMPAIGNS.map(campaign => {
    const locked = campaign.unlock > save.unlockedCampaign;
    const completed = save.completedCampaigns.includes(campaign.id);
    return `<button class="chapter-card ${campaign.id===selectedCampaignId?"selected":""} ${completed?"completed":""}" data-campaign="${campaign.id}" ${locked?"disabled":""}><small>${locked?"尚未解锁":(completed?"列传完成":`${campaign.end-campaign.start+1}段典故`)}</small><b>${campaign.title}</b><span>${locked?"完成上一列传解锁":(completed?"点击重温":"点击选择")}</span></button>`;
  }).join("");
  const selected = getCampaign(selectedCampaignId);
  const titles = Array.from({length:selected.end-selected.start+1},(_,i)=>CHAPTERS[selected.start+i].title);
  const previewCount = 3;
  ui.timelinePreview.innerHTML = `${titles.slice(0,previewCount).map(title=>`<span>${title}</span>`).join("<i>→</i>")}${titles.length>previewCount?`<i>→</i><span>另 ${titles.length-previewCount} 段</span>`:""}`;
  $("#start-btn").textContent = `进入${selected.title}`;
  const activeRun = usableActiveRun();
  ui.resume.classList.toggle("hidden", !activeRun);
  if (activeRun) {
    const campaign = getCampaign(activeRun.campaignId);
    ui.resume.textContent = `继续${campaign.title} · 第${activeRun.chapter-campaign.start+1}幕（自动存档）`;
  }
  ui.campaignSelect.querySelectorAll("button:not(:disabled)").forEach(button => button.addEventListener("click", () => { selectedCampaignId = button.dataset.campaign; renderCampaignMenu(); }));
}
function refreshTimeline() {
  const campaign = getCampaign();
  const length = campaign.end - campaign.start + 1;
  ui.timelineTrack.innerHTML = Array.from({length},(_,index)=>`<i class="${index<localChapter()?"active":""}"></i>`).join("");
  ui.timelineTrack.style.gridTemplateColumns = `repeat(${length},1fr)`;
  const common = `<section class="recipe-section common"><h3>通用军务</h3>${COMMON_GUIDES.map(([name,formula]) => `<div class="recipe"><b>${name}</b><span>${formula}</span></div>`).join("")}</section>`;
  const chapters = Object.entries(RECIPE_GUIDES).filter(([phase]) => {
    const chapter = Number(phase);
    if (chapter < campaign.start || chapter > campaign.end) return false;
    return state.recipeView === "all" || chapter === state.chapter;
  }).map(([phase, recipes]) => {
    const chapter = Number(phase);
    const status = chapter < state.chapter ? "completed" : (chapter === state.chapter ? "current" : "future");
    const statusText = status === "completed" ? "已完成" : (status === "current" ? "当前" : "后续");
    return `<section class="recipe-section ${status}"><h3>第${MONTH_NAMES[chapter-campaign.start]}幕 · ${CHAPTERS[phase].title}<em>${statusText}</em></h3>${recipes.map(([name,formula]) => `<div class="recipe"><b>${name}</b><span>${formula}</span></div>`).join("")}</section>`;
  }).join("");
  ui.recipeList.innerHTML = common + chapters;
  $("#recipes-current").classList.toggle("active", state.recipeView === "current");
  $("#recipes-all").classList.toggle("active", state.recipeView === "all");
  $("#recipes-current").setAttribute("aria-pressed", String(state.recipeView === "current"));
  $("#recipes-all").setAttribute("aria-pressed", String(state.recipeView === "all"));
}
renderCampaignMenu();
refreshTimeline();

function boardSize() { return { w: ui.board.clientWidth, h: ui.board.clientHeight }; }
function findOpenBoardSpot(preferredX, preferredY) {
  const { w, h } = boardSize();
  const offsets = [[0,0],[98,0],[-98,0],[0,128],[0,-128],[98,128],[-98,128],[98,-128],[-98,-128],[196,0],[-196,0]];
  const isFree = (x,y) => [...state.stacks.values()].every(stack => Math.abs(stack.x-x) >= 82 || Math.abs(stack.y-y) >= 108);
  for (const [dx,dy] of offsets) {
    const x = Math.max(5, Math.min(w - 93, preferredX + dx));
    const y = Math.max(8, Math.min(h - 124, preferredY + dy));
    if (isFree(x,y)) return { x, y };
  }
  let best = null, bestDistance = Infinity;
  for (let y = 8; y <= Math.max(8,h-124); y += 112) for (let x = 5; x <= Math.max(5,w-93); x += 94) {
    if (!isFree(x,y)) continue;
    const distance = (x-preferredX)**2 + (y-preferredY)**2;
    if (distance < bestDistance) { best = {x,y}; bestDistance = distance; }
  }
  if (best) return best;
  return { x:Math.max(5,Math.min(w-93,preferredX)), y:Math.max(8,Math.min(h-124,preferredY)) };
}
function makeStack(x, y) {
  const id = `s${state.nextStack++}`;
  state.stacks.set(id, { id, cards: [], x, y, task: null });
  return state.stacks.get(id);
}
function createCard(type, x, y, stack = null) {
  const def = CARD_DEFS[type];
  if (!stack && state.stacks.size) {
    const openSpot = findOpenBoardSpot(x, y);
    x = openSpot.x; y = openSpot.y;
  }
  const id = `c${state.nextCard++}`;
  const el = document.createElement("div");
  el.className = `game-card type-${type}${def.enemy?" type-enemy":""}`;
  el.dataset.id = id;
  el.innerHTML = `<div class="card-art">${def.icon}</div><b class="card-title">${def.title}</b><span class="card-kind">${def.kind}</span><span class="card-count hidden"></span><div class="card-progress hidden"><i></i></div>`;
  ui.layer.append(el);
  const target = stack || makeStack(x, y);
  const card = { id, type, el, stackId: target.id };
  state.cards.set(id, card);
  target.cards.push(id);
  state.discovered.add(type);
  el.addEventListener("pointerdown", onPointerDown);
  el.addEventListener("click", onCardClick);
  el.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onCardClick(event); }
  });
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `${def.title}，${def.kind}`);
  render();
  return card;
}
function deleteCard(id) {
  const card = state.cards.get(id);
  if (!card) return;
  const stack = state.stacks.get(card.stackId);
  if (stack) stack.cards = stack.cards.filter(cardId => cardId !== id);
  card.el.remove();
  state.cards.delete(id);
  if (stack && !stack.cards.length) {
    state.stacks.delete(stack.id);
    if (state.tapSelectedStackId === stack.id) { state.tapSelectedStackId = null; state.mergeHints.clear(); }
  }
}
function spawnNear(type, stack, dx = 105) {
  const { w, h } = boardSize();
  return createCard(type, Math.max(6, Math.min(w - 95, stack.x + dx)), Math.max(8, Math.min(h - 125, stack.y + 18)));
}
function render() {
  const raiderPresent = [...state.cards.values()].some(item => item.type === "raider");
  for (const stack of state.stacks.values()) {
    stack.cards.forEach((id, index) => {
      const card = state.cards.get(id);
      const topCard = index === stack.cards.length - 1;
      card.el.style.setProperty("--x", `${stack.x}px`);
      card.el.style.setProperty("--y", `${stack.y + index * 18}px`);
      card.el.style.setProperty("--rot", `${index % 2 ? 1.2 : -.8}deg`);
      card.el.style.zIndex = String(10 + index + (state.drag?.stackId === stack.id ? 500 : 0));
      card.el.classList.toggle("locked", Boolean(stack.task));
      card.el.classList.toggle("tap-selected", state.tapSelectedStackId === stack.id);
      card.el.classList.toggle("recipe-ready", topCard && state.mergeHints.get(stack.id) === "ready");
      card.el.classList.toggle("recipe-possible", topCard && state.mergeHints.get(stack.id) === "possible");
      card.el.classList.toggle("task-active", topCard && Boolean(stack.task));
      card.el.classList.toggle("task-battle", topCard && ["battle","timeline","victory"].includes(stack.task?.kind));
      const looseGrain = card.type === "grain" && isRaidableGrain(card.type, stack.cards.length, Boolean(stack.task), stack.id === state.tapSelectedStackId);
      card.el.classList.toggle("grain-danger", topCard && looseGrain && raiderPresent);
      card.el.classList.toggle("raider-hunting", topCard && card.type === "raider");
      if (topCard && stack.task) card.el.dataset.task = stack.task.label;
      else delete card.el.dataset.task;
      const count = card.el.querySelector(".card-count");
      count.textContent = stack.cards.length;
      count.classList.toggle("hidden", stack.cards.length < 2 || index !== stack.cards.length - 1);
      const progress = card.el.querySelector(".card-progress");
      progress.classList.toggle("hidden", !stack.task || index !== stack.cards.length - 1);
      if (stack.task) progress.querySelector("i").style.width = `${Math.min(100, stack.task.elapsed / stack.task.duration * 100)}%`;
    });
  }
  updateHud();
}

function stackTypes(stack) { return stack.cards.map(id => state.cards.get(id)?.type).filter(Boolean); }
function canCompleteWithBoard(baseStacks, maxAdditional = 2) {
  const baseIds = new Set(baseStacks.map(stack => stack.id));
  const candidates = [...state.stacks.values()].filter(stack => !baseIds.has(stack.id) && !stack.task);
  const baseTypes = baseStacks.flatMap(stackTypes);
  const search = (types, start, depth) => {
    if (detectRecipe(types, state.chapter)) return true;
    if (depth >= maxAdditional) return false;
    for (let index = start; index < candidates.length; index++) {
      if (search([...types, ...stackTypes(candidates[index])], index + 1, depth + 1)) return true;
    }
    return false;
  };
  return search(baseTypes, 0, 0);
}
function rebuildMergeHints() {
  state.mergeHints.clear();
  const selected = state.stacks.get(state.tapSelectedStackId);
  if (!selected || selected.task) return;
  for (const target of state.stacks.values()) {
    if (target.id === selected.id || target.task) continue;
    const combinedTypes = [...stackTypes(selected), ...stackTypes(target)];
    if (detectRecipe(combinedTypes, state.chapter)) state.mergeHints.set(target.id, "ready");
    else if (canCompleteWithBoard([selected, target])) state.mergeHints.set(target.id, "possible");
  }
}
function updateHud() {
  const types = [...state.cards.values()].map(card => card.type);
  const grainCount = types.filter(type => type === "grain").length;
  const supplyNeed = foodNeeded(types);
  ui.moon.textContent = state.moon;
  ui.coins.textContent = state.coins;
  ui.food.textContent = grainCount;
  ui.food.parentElement.classList.toggle("resource-danger", grainCount < supplyNeed && state.moonTime >= state.moonLength * .65);
  ui.heroHealth.textContent = state.heroHealth;
  ui.pack.disabled = !canAffordPack(state.coins) || !state.running;
  ui.moonProgress.style.width = `${state.moonTime / state.moonLength * 100}%`;
  ui.pause.textContent = state.paused ? "▶" : "Ⅱ";
  updateThreat(types, grainCount, supplyNeed);
  updateQuest(types);
}
function updateThreat(types, grainCount, supplyNeed) {
  const raiders = [...state.cards.values()].filter(card => card.type === "raider");
  const canRaid = canSpawnRaid(state.chapter, types, raiders.length);
  let message = "", danger = false;
  if (raiders.length) {
    const seconds = Math.max(1, Math.ceil((RAID_ATTACK_MS - state.attackTime) / 1000));
    message = `敌袭：${seconds}秒后抢粮`;
    danger = seconds <= 3;
  } else if (canRaid && state.raidTime >= RAID_SPAWN_MS - 6000) {
    message = `敌情：${Math.max(1,Math.ceil((RAID_SPAWN_MS-state.raidTime)/1000))}秒后可能来袭`;
  } else if (grainCount < supplyNeed && state.moonTime >= state.moonLength * .65) {
    message = `缺粮：月末还需${supplyNeed-grainCount}份`;
    danger = true;
  }
  ui.threat.textContent = message;
  ui.threat.classList.toggle("hidden", !message);
  ui.threat.classList.toggle("danger", danger);
}
function updateQuest(types) {
  let text = CHAPTERS[state.chapter].goal;
  if (state.chapter === 1) {
    text = "将刘备、关羽、张飞叠到桃园";
  }
  if (state.chapter === 2) {
    if (!types.includes("guanyu_armed") && !types.includes("guanyu_warm")) text = "关羽＋木材＋精铁，铸青龙偃月刀";
    else if (!types.includes("wine") && !types.includes("guanyu_warm")) text = "军粮＋清水，备一杯温酒";
    else if (!types.includes("guanyu_warm")) text = "持刀关羽＋温酒，请战华雄";
    else text = "温酒待战·关羽迎战华雄";
  }
  if (state.chapter === 3) {
    text = types.includes("redhare") ? "温酒待战·关羽＋赤兔马" : "将曹操叠到温酒待战·关羽上";
  }
  if (state.chapter === 4) text = types.includes("guanyu_charge") ? "冲阵·关羽迎战颜良" : "千里单骑·关羽先破袁军斥候";
  if (state.chapter === 5) text = "曹操＋关羽＋封金＋官印，触发挂印封金";
  if (state.chapter === 6) text = types.includes("provisions") ? "挂印·关羽＋行军辎重＋五关险隘" : "营寨＋两份军粮，整备行军辎重";
  if (state.chapter === 7) text = types.includes("boat") ? "过五关·关羽＋轻舟＋鲁肃" : "两份木材＋清水，建造江东轻舟";
  if (state.chapter === 8) text = types.includes("guanyu_flood") ? "决水·关羽＋暴雨＋于禁七军" : "关羽＋木材＋石料＋襄樊河道";
  if (state.chapter === 9) text = types.includes("medicine") ? "中箭·关羽＋华佗＋麻沸药" : "采草药并与清水合成麻沸药";
  if (state.chapter === 10) text = "刘备＋诸葛亮＋隆中草庐";
  if (state.chapter === 11) text = types.includes("firetrap") ? "卧龙·诸葛亮＋火攻伏兵＋博望坡＋夏侯惇军" : "木材＋火油，布置火攻伏兵";
  if (state.chapter === 12) text = types.includes("alliance_scroll") ? "初用兵·孔明＋江东群儒＋联吴檄文" : "先伐木，再让鲁肃起草联吴檄文";
  if (state.chapter === 13) text = "舌战群儒·孔明＋轻舟＋江雾＋曹军箭阵";
  if (state.chapter === 14) text = types.includes("wind_token") ? "草船借箭·孔明＋七星坛＋东风符" : "先汲清水，与七星灯绘成东风符";
  if (state.chapter === 15) text = types.includes("fireboat") ? "借东风·孔明＋火船＋曹操连环船" : "先温酒，再用轻舟＋木材＋温酒造火船";
  if (state.chapter === 16) text = types.includes("stratagem") ? "赤壁定策·孔明＋周瑜＋荆州锦囊" : "先伐木，与荆州城契封装锦囊";
  if (state.chapter === 17) text = types.includes("southern_supply") ? "三气周瑜·孔明＋孟获＋南中粮盟" : "用军粮安抚南中七寨，小心乱军袭粮";
  if (state.chapter === 18) text = types.includes("qin_table") ? "七擒孟获·孔明＋抚琴疑阵＋司马懿大军" : "先伐木，将西城空城布成抚琴疑阵";
  if (state.chapter === 19) text = types.includes("woodenox") ? "空城退敌·孔明＋木牛流马" : "木材×2＋精铁，制造木牛流马";
  if (state.chapter === 20) text = types.includes("star_rite") ? "武侯遗策＋五丈原＋续命灯阵＋司马懿魏营" : "先以军粮供灯，布置续命灯阵";
  if (state.chapter === 21) text = types.includes("wine") ? "曹操＋客居·刘备＋青梅＋温酒" : "军粮＋清水，温一壶酒";
  if (state.chapter === 22) text = types.includes("plum_order") ? "识英雄·曹操＋渴行军＋望梅军令" : "先汲清水，与望梅林合成望梅军令";
  if (state.chapter === 23) text = types.includes("torch") ? "振军·曹操＋引火炬＋乌巢粮仓＋袁绍大军" : "木材＋火油，制作引火炬";
  if (state.chapter === 24) text = types.includes("old_favor") ? "官渡胜者·曹操＋华容古道＋旧恩信物" : (types.includes("wine") ? "温酒＋守关·关羽，唤起旧恩" : "先用军粮＋清水温酒");
  if (state.chapter === 25) text = types.includes("rescue_route") ? "赵云＋救主路线＋幼主阿斗＋曹军铁骑" : "先伐木，与长坂坡开辟救主路线";
  if (state.chapter === 26) text = types.includes("boat") ? "救主·赵云＋轻舟＋襄樊河道＋孙夫人船队" : "先备木材×2与清水，建造截江轻舟";
  if (state.chapter === 27) text = types.includes("camp_banner") ? "截江·赵云＋空营疑旗＋汉水曹军" : "先伐木，与汉水空营布置疑旗";
  if (state.chapter === 28) text = types.includes("marriage_offer") ? "一身是胆·赵云＋桂阳郡＋桂阳婚书" : "赵范＋封金，递出桂阳婚书";
  if (state.chapter === 29) text = types.includes("spear") ? "守义·赵云＋龙胆亮银枪＋韩德父子" : "采木采铁，铸龙胆亮银枪";
  if (state.chapter === 30) text = types.includes("halberd") ? "吕布＋方天画戟＋赤兔马" : "采木采铁，铸方天画戟";
  if (state.chapter === 31) text = types.includes("three_heroes") ? "飞将·吕布＋虎牢关＋三英战阵" : "先将刘备、关羽、张飞结成三英战阵";
  if (state.chapter === 32) text = types.includes("halberd") ? "虎牢飞将·吕布＋方天画戟＋辕门＋纪灵军" : "重铸方天画戟，再赴辕门";
  if (state.chapter === 33) text = types.includes("puyang_ambush") ? "射戟·吕布＋濮阳火伏＋濮阳城＋曹操追军" : "先用木材＋火油布置濮阳火伏";
  if (state.chapter === 34) text = types.includes("flood_order") ? "濮阳破曹·吕布＋决水围城令＋白门曹军" : "先以清水＋下邳水城形成围城令";
  if (state.chapter === 35) text = types.includes("hidden_talent") ? "司马懿＋魏王曹操＋藏锋策" : "清水＋征辟诏书，写下藏锋策";
  if (state.chapter === 36) text = types.includes("rapid_order") ? "藏锋·司马懿＋千里急袭令＋孟达叛军" : "军粮＋上庸急行图，制定急袭令";
  if (state.chapter === 37) text = types.includes("scout_report") ? "擒孟达·司马懿＋空城斥候报＋城楼孔明" : "袁军斥候＋西城空城，取得斥候报";
  if (state.chapter === 38) text = types.includes("endurance_camp") ? "退空城·司马懿＋五丈原持久营＋武侯遗阵" : "军粮＋司马懿魏营，建立持久营";
  if (state.chapter === 39) text = types.includes("luoyang_token") ? "熬胜·司马懿＋洛阳兵符＋曹爽禁军" : "先伐木，与官印合成洛阳兵符";
  ui.chapterLabel.textContent = `第${MONTH_NAMES[localChapter()-1]}幕 · ${CHAPTERS[state.chapter].title}`;
  ui.quest.textContent = text;
}
function showHint(text) {
  if (!text) return;
  ui.hint.textContent = text;
  ui.hint.classList.add("show");
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => ui.hint.classList.remove("show"), 1200);
}

function updateSoundButtons() {
  $("#start-sound-btn").textContent = `音效 ${save.soundEnabled ? "开" : "关"}`;
  $("#start-sound-btn").setAttribute("aria-label", save.soundEnabled ? "关闭音效" : "开启音效");
  $("#sound-btn").textContent = save.soundEnabled ? "♫" : "×";
  $("#sound-btn").setAttribute("aria-label", save.soundEnabled ? "关闭音效" : "开启音效");
  $("#sound-btn").classList.toggle("muted", !save.soundEnabled);
}
function toggleSound() {
  save.soundEnabled = !save.soundEnabled;
  sound.setEnabled(save.soundEnabled);
  platform.save(save);
  updateSoundButtons();
  if (save.soundEnabled) sound.play("select");
}

function onPointerDown(event) {
  if (!state.running || state.paused) return;
  const card = state.cards.get(event.currentTarget.dataset.id);
  const stack = state.stacks.get(card.stackId);
  if (stack.task) { showHint(`${stack.task.label}进行中`); return; }
  const index = stack.cards.indexOf(card.id);
  const movingIds = stack.cards.splice(index);
  let moving = stack;
  if (stack.cards.length) {
    moving = makeStack(stack.x, stack.y + index * 18);
    moving.cards = movingIds;
    for (const id of movingIds) state.cards.get(id).stackId = moving.id;
  } else stack.cards = movingIds;
  state.drag = { stackId: moving.id, originStackId: stack.id, split: moving.id !== stack.id, pointerId: event.pointerId, startX:event.clientX, startY:event.clientY, moved:false, offsetX: event.clientX - moving.x, offsetY: event.clientY - moving.y };
  card.el.setPointerCapture(event.pointerId);
  for (const id of moving.cards) state.cards.get(id).el.classList.add("dragging");
  card.el.addEventListener("pointermove", onPointerMove);
  card.el.addEventListener("pointerup", onPointerUp, { once: true });
  card.el.addEventListener("pointercancel", onPointerUp, { once: true });
  render();
}
function onPointerMove(event) {
  if (!state.drag || event.pointerId !== state.drag.pointerId) return;
  if (Math.hypot(event.clientX-state.drag.startX,event.clientY-state.drag.startY) > 7) state.drag.moved = true;
  if (!state.drag.moved) return;
  const stack = state.stacks.get(state.drag.stackId);
  const rect = ui.board.getBoundingClientRect();
  const { w, h } = boardSize();
  stack.x = Math.max(0, Math.min(w - 88, event.clientX - rect.left - state.drag.offsetX));
  stack.y = Math.max(0, Math.min(h - 116 - stack.cards.length * 18, event.clientY - rect.top - state.drag.offsetY));
  const sellRect = ui.sell.getBoundingClientRect();
  ui.sell.classList.toggle("over", event.clientX >= sellRect.left && event.clientX <= sellRect.right && event.clientY >= sellRect.top && event.clientY <= sellRect.bottom);
  render();
}
function onPointerUp(event) {
  if (!state.drag) return;
  const drag = state.drag;
  const moving = state.stacks.get(state.drag.stackId);
  for (const id of moving.cards) {
    const el = state.cards.get(id).el;
    el.classList.remove("dragging");
    el.removeEventListener("pointermove", onPointerMove);
  }
  ui.sell.classList.remove("over");
  if (!drag.moved && drag.split) {
    const origin = state.stacks.get(drag.originStackId);
    if (origin) {
      for (const id of moving.cards) { origin.cards.push(id); state.cards.get(id).stackId = origin.id; }
      state.stacks.delete(moving.id);
    }
  } else if (drag.moved) {
    const sellRect = ui.sell.getBoundingClientRect();
    if (event.clientX >= sellRect.left && event.clientX <= sellRect.right && event.clientY >= sellRect.top && event.clientY <= sellRect.bottom) sellStack(moving);
    else {
      const target = findDropTarget(moving);
      if (target) mergeStacks(moving, target);
    }
  }
  state.suppressClick = drag.moved ? { cardId:event.currentTarget.dataset.id, until:performance.now()+500 } : null;
  state.drag = null;
  render();
}
function onCardClick(event) {
  if (state.suppressClick) {
    const suppress = state.suppressClick;
    state.suppressClick = null;
    if (suppress.cardId === event.currentTarget.dataset.id && performance.now() < suppress.until) return;
  }
  if (!state.running || state.paused) return;
  const card = state.cards.get(event.currentTarget.dataset.id);
  if (!card) return;
  const target = state.stacks.get(card.stackId);
  if (!target || target.task) return;
  if (!state.tapSelectedStackId) {
    sound.play("select");
    state.tapSelectedStackId = target.id;
    rebuildMergeHints();
    const ready = [...state.mergeHints.values()].filter(value => value === "ready").length;
    const possible = [...state.mergeHints.values()].filter(value => value === "possible").length;
    showHint(ready ? `已选${CARD_DEFS[card.type].title}：金光目标可立即合成` : (possible ? `已选${CARD_DEFS[card.type].title}：虚线目标可接续配方` : `已选${CARD_DEFS[card.type].title}，再点一叠卡牌`));
  } else if (state.tapSelectedStackId === target.id) {
    state.tapSelectedStackId = null;
    state.mergeHints.clear();
    if (target.cards.length > 1) { separateStack(target); showHint("已拆开这叠卡牌"); }
    else showHint("已取消选择");
  } else {
    const moving = state.stacks.get(state.tapSelectedStackId);
    state.tapSelectedStackId = null;
    state.mergeHints.clear();
    if (moving && !moving.task) mergeStacks(moving, target);
  }
  render();
}
function findDropTarget(moving) {
  let best = null, bestDistance = 90;
  for (const stack of state.stacks.values()) {
    if (stack.id === moving.id || stack.task) continue;
    const distance = Math.hypot(stack.x - moving.x, stack.y + (stack.cards.length - 1) * 18 - moving.y);
    if (distance < bestDistance) { bestDistance = distance; best = stack; }
  }
  return best;
}
function mergeStacks(moving, target) {
  if (state.tapSelectedStackId === moving.id || state.tapSelectedStackId === target.id) state.tapSelectedStackId = null;
  state.mergeHints.clear();
  for (const id of moving.cards) { target.cards.push(id); state.cards.get(id).stackId = target.id; }
  state.stacks.delete(moving.id);
  checkStack(target);
}
function sellStack(stack) {
  let earned = 0;
  for (const id of [...stack.cards]) {
    const card = state.cards.get(id);
    if (CARD_DEFS[card.type].enemy || isHero(card.type) || card.type === "camp") continue;
    earned += CARD_DEFS[card.type].value;
    deleteCard(id);
  }
  if (earned) { state.coins += earned; showHint(`换得 ${earned} 枚铜钱`); platform.event("cards_sold", { earned }); }
  else showHint("人物、营寨和敌将不可出售");
}
function checkStack(stack) {
  const types = stack.cards.map(id => state.cards.get(id).type);
  const recipe = detectRecipe(types, state.chapter);
  if (!recipe) {
    if (types.length > 1) {
      state.tapSelectedStackId = stack.id;
      rebuildMergeHints();
      const top = state.cards.get(stack.cards.at(-1));
      top.el.classList.add("invalid");
      setTimeout(() => top.el.classList.remove("invalid"), 280);
      showHint(state.mergeHints.size ? "合法半成品：虚线或金光卡牌可继续叠入" : "此组合暂无配方：再点此叠即可拆开");
    }
    return;
  }
  state.mergeHints.clear();
  stack.task = { ...recipe, elapsed: 0 };
  sound.play("craft");
  saveRunCheckpoint();
  showHint(recipe.label);
  platform.event("recipe_started", { kind: recipe.kind });
  render();
}
function separateStack(stack) {
  state.tapSelectedStackId = null;
  state.mergeHints.clear();
  const ids = [...stack.cards];
  stack.cards = [];
  state.stacks.delete(stack.id);
  ids.forEach((id, index) => {
    const next = makeStack(Math.max(5, stack.x + (index - 1.5) * 68), Math.max(8, stack.y + index % 2 * 25));
    next.cards = [id];
    state.cards.get(id).stackId = next.id;
  });
}
function openStory(title, copy, onClose = null) {
  sound.play("story");
  state.paused = true;
  const campaign = getCampaign();
  const chapterIndex = localChapter();
  const chapterCount = campaign.end - campaign.start + 1;
  ui.storyHero.textContent = CAMPAIGN_HERO_GLYPHS[campaign.id] || "典";
  ui.storyHero.className = `story-hero hero-${campaign.id}`;
  ui.storyMeta.textContent = `${campaign.title} · 第${MONTH_NAMES[chapterIndex-1]}幕`;
  ui.storySubtitle.textContent = CHAPTERS[state.chapter].subtitle;
  ui.storyProgress.innerHTML = Array.from({length:chapterCount},(_,index)=>`<i class="${index<chapterIndex?"active":""} ${index===chapterIndex-1?"current":""}"></i>`).join("");
  ui.storyProgress.setAttribute("aria-label", `${campaign.title}进度 ${chapterIndex}/${chapterCount}`);
  ui.storyTitle.textContent = title;
  ui.storyCopy.textContent = copy;
  ui.story._onClose = onClose;
  ui.story.classList.remove("hidden");
  platform.event("story_unlocked", { title });
  render();
}
function completeTask(stack) {
  const task = stack.task;
  stack.task = null;
  if (task.kind === "harvest") {
    const humanId = stack.cards.find(id => isHero(state.cards.get(id).type));
    stack.cards = stack.cards.filter(id => id !== humanId);
    const { w, h } = boardSize();
    const workerSpot = findOpenBoardSpot(w*.40, h*.27);
    const worker = makeStack(workerSpot.x, workerSpot.y);
    worker.cards = [humanId];
    state.cards.get(humanId).stackId = worker.id;
    const outputSpot = findOpenBoardSpot(w*.25, h*.48);
    createCard(task.output, outputSpot.x, outputSpot.y);
    showHint(`${CARD_DEFS[task.output].title}到手`);
  } else if (task.kind === "oath") {
    state.oath = true;
    separateStack(stack);
    spawnAt("oath", stack.x, stack.y);
    state.coins += 2;
    openStory("第一月 · 桃园结义", "刘备、关羽、张飞在桃园盟誓。从这一刻起，汜水关战事开启，华雄与新的合成材料才会出现。", () => advanceTimeline(2));
  } else if (task.kind === "craft") {
    for (const type of task.consume) deleteCard(stack.cards.find(id => state.cards.get(id).type === type));
    spawnNear("camp", stack, 102);
    showHint("营寨建成！");
  } else if (task.kind === "transform") {
    const { x, y } = stack;
    const keep = task.keep || [];
    for (const type of task.consume) deleteCard(stack.cards.find(id => state.cards.get(id)?.type === type));
    const liveStack = [...state.stacks.values()].find(s => s.id === stack.id);
    if (liveStack && liveStack.cards.length) createCard(task.output, x + 96, y + 10);
    else createCard(task.output, x, y);
    showHint(`${CARD_DEFS[task.output].title}完成`);
    if (task.output === "guanyu_armed") openStory("青龙偃月", "传说青龙偃月刀重八十二斤。本作把典故变为装备链：先采铁与木，再让关羽持刀。", null);
    if (task.output === "guanyu_warm") openStory("温酒请战", "曹操命人斟热酒壮行，关羽请酒暂且放下，提刀出帐。下一步让他迎战华雄。", null);
    if (task.output === "guanyu_mounted") openStory("第三月 · 赤兔认主", "赤兔得遇关羽，人马相合。白马之围随即传来，颜良此时才会登场。", () => advanceTimeline(4));
  } else if (task.kind === "gift") {
    separateStack(stack);
    spawnAt("redhare", stack.x + 90, stack.y + 20);
    openStory("第三月 · 曹公赠马", "温酒斩华雄后，曹操赏识关羽，赠以赤兔名驹。现在让关羽与赤兔马相合。", null);
  } else if (task.kind === "battle") {
    for (const type of task.consume) deleteCard(stack.cards.find(id => state.cards.get(id)?.type === type));
    platform.vibrate([30, 30, 60]);
    if (task.consume.includes("raider")) showHint("乱军小兵已击退");
    else openStory("前哨已破", "敌军前哨被冲散。", null);
  } else if (task.kind === "depart" || task.kind === "timeline") {
    const { x, y } = stack;
    for (const type of task.consume) deleteCard(stack.cards.find(id => state.cards.get(id)?.type === type));
    createCard(task.output, x, y);
    const next = state.chapter + 1;
    openStory(`${CHAPTERS[state.chapter].title}`, CHAPTERS[state.chapter].copy, () => advanceTimeline(next));
  } else if (task.kind === "victory") {
    for (const type of task.consume) deleteCard(stack.cards.find(id => state.cards.get(id)?.type === type));
    if (task.output) createCard(task.output, stack.x, stack.y);
    platform.vibrate([40, 30, 80]);
    const campaign = getCampaign();
    if (state.chapter < campaign.end) openStory(CHAPTERS[state.chapter].title, CHAPTERS[state.chapter].copy, () => advanceTimeline(state.chapter + 1));
    else openStory(CHAPTERS[state.chapter].title, CHAPTERS[state.chapter].copy, () => finish(true));
  }
  platform.event("recipe_completed", { kind: task.kind });
  if (!state.paused) sound.play("success");
  render();
}
function spawnAt(type, x, y) { return createCard(type, Math.max(5,x), Math.max(8,y)); }
function clearStoryCards(phase) {
  for (const card of [...state.cards.values()]) if (!transitionKeeps(card.type, phase)) deleteCard(card.id);
}
function arrangePersistentCards() {
  const { w, h } = boardSize();
  const resourceStacks = [...state.stacks.values()].filter(stack => stack.cards.length && stack.cards.every(id => {
    const type = state.cards.get(id)?.type;
    return PERSISTENT_CARD_TYPES.includes(type) && type !== "camp";
  }));
  const slots = [[w*.25,h*.46],[w*.52,h*.46],[w*.25,h*.72],[w*.52,h*.72],[w*.385,h*.59]];
  resourceStacks.forEach((stack,index) => {
    const [x,y] = slots[index % slots.length];
    stack.x = Math.max(5, Math.min(w - 93, x + Math.floor(index / slots.length) * 10));
    stack.y = Math.max(8, Math.min(h - 124, y + Math.floor(index / slots.length) * 10));
  });
  for (const stack of state.stacks.values()) {
    if (stack.cards.some(id => state.cards.get(id)?.type === "camp")) { stack.x = Math.max(5, Math.min(w - 93, w*.385)); stack.y = Math.max(8, Math.min(h - 124, h*.13)); }
  }
}
function clampStacksToBoard() {
  if (!state.running) return;
  const { w, h } = boardSize();
  for (const stack of state.stacks.values()) {
    stack.x = Math.max(5, Math.min(w - 93, stack.x));
    stack.y = Math.max(8, Math.min(h - 124, stack.y));
  }
}
function validSavedRun(run) {
  if (!run || ![2,3,4].includes(run.version) || !Array.isArray(run.stacks)) return null;
  const campaign = CAMPAIGNS.find(item => item.id === run.campaignId);
  if (!campaign || campaign.unlock > save.unlockedCampaign || !Number.isInteger(run.chapter) || run.chapter < campaign.start || run.chapter > campaign.end) return null;
  return run;
}
function usableActiveRun() { return validSavedRun(save.activeRun); }
function usableChapterStartRun() { return validSavedRun(save.chapterStartRun); }
function showSavedStatus() {
  ui.saveStatus.classList.add("show");
  clearTimeout(saveStatusTimer);
  saveStatusTimer = setTimeout(() => ui.saveStatus.classList.remove("show"), 1600);
}
function saveRunCheckpoint(notify = false, markChapterStart = false) {
  if (!state.running) return;
  const snapshot = {
    version:4, campaignId:state.campaignId, chapter:state.chapter, coins:state.coins, heroHealth:state.heroHealth,
    moonTime:Math.round(state.moonTime), raidTime:Math.round(state.raidTime), attackTime:Math.round(state.attackTime),
    discovered:[...state.discovered],
    stacks:[...state.stacks.values()].filter(stack => stack.cards.length).map(stack => ({
      x:Math.round(stack.x), y:Math.round(stack.y), types:stack.cards.map(id => state.cards.get(id)?.type).filter(Boolean),
      task:stack.task ? normalizeSavedTask(stack.task) : null
    }))
  };
  save.activeRun = snapshot;
  if (markChapterStart) save.chapterStartRun = JSON.parse(JSON.stringify(snapshot));
  platform.save(save);
  state.saveTime = 0;
  if (notify) showSavedStatus();
}
function advanceTimeline(phase) {
  state.tapSelectedStackId = null;
  state.mergeHints.clear();
  clearStoryCards(phase);
  arrangePersistentCards();
  state.chapter = phase; state.moon = phase - getCampaign().start + 1; state.moonTime = 0; state.paused = false;
  const { w, h } = boardSize();
  if (phase === 2) {
    createCard("forest",8,h*.06); createCard("ironmine",w-98,h*.06); createCard("field",8,h*.68); createCard("well",w-98,h*.68); createCard("huaxiong",w-98,h*.34);
    showHint("华雄现身：采木采铁，取水温酒");
  }
  if (phase === 3) { createCard("caocao",w*.56,h*.24); showHint("曹操登场：将他叠到关羽上"); }
  if (phase === 4) { createCard("scout",w*.54,h*.18); createCard("yanliang",w-98,h*.38); showHint("先破袁军斥候，再与颜良决战"); }
  if (phase === 5) { createCard("caocao",w*.62,h*.18); createCard("gold",w*.18,h*.62); createCard("seal",w*.48,h*.64); showHint("曹操厚赏：关羽将挂印封金"); }
  if (phase === 6) { createCard("gate",w-98,h*.20); createCard("camp",8,h*.12); createCard("field",8,h*.67); createCard("grain",w*.38,h*.67); createCard("grain",w*.60,h*.67); showHint("备好辎重，小心乱军袭粮"); }
  if (phase === 7) { createCard("lusu",w-98,h*.22); createCard("forest",8,h*.12); createCard("well",8,h*.62); showHint("造舟渡江，单刀赴会"); }
  if (phase === 8) { createCard("river",w*.44,h*.58); createCard("rain",w-98,h*.10); createCard("yujin",w-98,h*.36); createCard("forest",8,h*.08); createCard("quarry",8,h*.55); showHint("筑寨蓄水，提防乱军"); }
  if (phase === 9) { createCard("huatuo",w-98,h*.22); createCard("herbfield",8,h*.12); createCard("well",8,h*.62); showHint("华佗登场：采药疗伤"); }
  if (phase === 10) { createCard("liubei",w*.16,h*.38); createCard("zhuge",w*.58,h*.35); createCard("thatched",w*.38,h*.65); showHint("诸葛亮篇开启：刘备三顾隆中"); }
  if (phase === 11) { createCard("oil",w*.18,h*.62); createCard("bowang",w*.48,h*.58); createCard("xiahoudun",w-98,h*.28); createCard("forest",8,h*.08); showHint("初出茅庐：布置博望坡火攻"); }
  if (phase === 12) { createCard("scholars",w*.55,h*.30); createCard("lusu",w-98,h*.54); createCard("forest",8,h*.08); showHint("先备联吴檄文，再舌战江东群儒"); }
  if (phase === 13) { createCard("boat",w*.18,h*.60); createCard("fog",w*.48,h*.12); createCard("arrowfleet",w-98,h*.34); showHint("江雾已起：草船借箭"); }
  if (phase === 14) { createCard("altar",w*.22,h*.57); createCard("stars",w*.62,h*.55); createCard("well",8,h*.10); showHint("汲水绘符，再登七星坛借东风"); }
  if (phase === 15) { createCard("caofleet",w-98,h*.30); createCard("boat",w*.22,h*.58); createCard("forest",8,h*.08); createCard("field",8,h*.62); createCard("well",w-98,h*.65); createCard("grain",w*.48,h*.68); showHint("制造火船，火烧赤壁"); }
  if (phase === 16) { createCard("zhouyu",w-98,h*.25); createCard("jingzhou",w*.40,h*.62); createCard("forest",8,h*.08); showHint("先制荆州锦囊，再与周瑜斗智"); }
  if (phase === 17) { createCard("menghuo",w-98,h*.25); createCard("southern_camp",w*.38,h*.62); createCard("field",8,h*.62); createCard("grain",w*.62,h*.66); showHint("军粮安抚七寨；乱军会趁机袭粮"); }
  if (phase === 18) { createCard("emptycity",w*.36,h*.62); createCard("simayi",w-98,h*.26); createCard("forest",8,h*.08); showHint("先布抚琴疑阵，再诱司马懿退军"); }
  if (phase === 19) { createCard("forest",8,h*.08); createCard("ironmine",w-98,h*.08); createCard("wood",w*.28,h*.62); createCard("wood",w*.48,h*.65); createCard("iron",w*.68,h*.62); showHint("巧造木牛流马，转运北伐军粮"); }
  if (phase === 20) { createCard("wuzhang",w*.28,h*.60); createCard("commandstar",w*.54,h*.58); createCard("simayi_camp",w-98,h*.25); createCard("field",8,h*.62); createCard("grain",w*.70,h*.68); showHint("先供粮续灯，再完成五丈原最后一策"); }
  if (phase === 21) { createCard("caocao",w*.15,h*.30); createCard("liubei_guest",w*.58,h*.31); createCard("plum",w*.42,h*.58); createCard("well",8,h*.62); createCard("grain",w-98,h*.66); showHint("曹操篇开启：青梅煮酒论英雄"); }
  if (phase === 22) { createCard("thirsty_army",w*.58,h*.31); createCard("plumgrove",w*.35,h*.61); createCard("well",8,h*.62); showHint("先取清水传望梅军令，再振军心"); }
  if (phase === 23) { createCard("oil",w*.18,h*.62); createCard("wuchao",w-98,h*.17); createCard("yuanshao",w-98,h*.44); createCard("forest",8,h*.08); showHint("制引火炬，奇袭乌巢；小心乱军抢粮"); }
  if (phase === 24) { createCard("huarong",w*.35,h*.60); createCard("guanyu_guard",w-98,h*.26); createCard("well",8,h*.62); createCard("field",8,h*.10); createCard("grain",w*.62,h*.66); showHint("先温酒忆旧恩，再走华容最后一步"); }
  if (phase === 25) { createCard("zhaoyun",w*.16,h*.30); createCard("changban",w*.45,h*.58); createCard("adou",w*.62,h*.18); createCard("caojun_cavalry",w-98,h*.38); createCard("forest",8,h*.08); showHint("赵云篇开启：先开辟长坂救主路线"); }
  if (phase === 26) { createCard("river",w*.38,h*.60); createCard("sunlady",w-98,h*.28); createCard("forest",8,h*.08); createCard("well",8,h*.62); createCard("field",w-98,h*.66); showHint("备木备水造舟，缺粮可从麦田补给"); }
  if (phase === 27) { createCard("hanriver",w*.38,h*.60); createCard("han_caoarmy",w-98,h*.28); createCard("forest",8,h*.08); showHint("布置空营疑旗，汉水退敌"); }
  if (phase === 28) { createCard("guiyang",w*.36,h*.62); createCard("zhaofan",w-98,h*.25); createCard("gold",w*.62,h*.60); showHint("桂阳来书：赵云将作出守义之选"); }
  if (phase === 29) { createCard("forest",8,h*.08); createCard("ironmine",w-98,h*.08); createCard("hande",w-98,h*.38); showHint("铸龙胆枪，完成凤鸣山终战"); }
  if (phase === 30) { createCard("lvbu",w*.16,h*.30); createCard("redhare",w*.55,h*.24); createCard("forest",8,h*.08); createCard("ironmine",w-98,h*.08); showHint("吕布篇开启：铸戟得赤兔"); }
  if (phase === 31) { createCard("liubei",w*.12,h*.28); createCard("guanyu",w*.38,h*.30); createCard("zhangfei",w*.62,h*.28); createCard("hulao",w*.42,h*.64); showHint("先结三英战阵，再战虎牢飞将"); }
  if (phase === 32) { createCard("forest",8,h*.08); createCard("ironmine",w-98,h*.08); createCard("yuanmen",w*.40,h*.62); createCard("jiling",w-98,h*.38); showHint("重铸画戟，一箭止兵"); }
  if (phase === 33) { createCard("forest",8,h*.08); createCard("oil",w*.25,h*.62); createCard("puyang",w*.50,h*.60); createCard("caocao_enemy",w-98,h*.32); showHint("布置濮阳火伏，小心乱军抢粮"); }
  if (phase === 34) { createCard("well",8,h*.12); createCard("xiapi",w*.40,h*.62); createCard("caocao_judge",w-98,h*.30); showHint("决水围城，走向白门楼终章"); }
  if (phase === 35) { createCard("simayi_young",w*.16,h*.30); createCard("caocao_lord",w-98,h*.26); createCard("court_scroll",w*.48,h*.60); createCard("well",8,h*.62); showHint("司马懿篇开启：应诏藏锋"); }
  if (phase === 36) { createCard("march_map",w*.42,h*.60); createCard("mengda_rebel",w-98,h*.30); createCard("field",8,h*.62); createCard("grain",w*.64,h*.66); showHint("军粮制急令，八日奔袭上庸"); }
  if (phase === 37) { createCard("scout",w*.24,h*.60); createCard("emptycity",w*.52,h*.60); createCard("zhuge_empty_enemy",w-98,h*.28); showHint("先取得斥候报，再判断空城虚实"); }
  if (phase === 38) { createCard("simayi_camp",w*.38,h*.60); createCard("wuhou_shadow",w-98,h*.28); createCard("field",8,h*.62); createCard("grain",w*.64,h*.66); showHint("以粮筑持久营，对垒五丈原"); }
  if (phase === 39) { createCard("forest",8,h*.08); createCard("seal",w*.42,h*.60); createCard("caoshuang",w-98,h*.30); showHint("取得洛阳兵符，发动高平陵之变"); }
  state.raidTime = 0; state.attackTime = 0;
  refreshTimeline(); render(); saveRunCheckpoint(false, true);
}

function runRaidSpawn() {
  if (!RAID_CHAPTERS.includes(state.chapter)) return;
  const raiders = [...state.cards.values()].filter(card => card.type === "raider");
  const types = [...state.cards.values()].map(card => card.type);
  if (!canSpawnRaid(state.chapter, types, raiders.length)) return;
  const { w, h } = boardSize();
  createCard("raider", w - 100, Math.max(20, h * (.22 + raiders.length * .19)));
  state.attackTime = 0;
  sound.play("warning");
  showHint("乱军来袭：会先抢军粮！");
}
function runRaidAttack() {
  const raider = [...state.cards.values()].find(card => card.type === "raider" && !state.stacks.get(card.stackId)?.task);
  if (!raider) return;
  const grain = [...state.cards.values()].find(card => {
    const stack = state.stacks.get(card.stackId);
    return stack && isRaidableGrain(card.type, stack.cards.length, Boolean(stack.task), stack.id === state.tapSelectedStackId);
  });
  if (grain) { deleteCard(grain.id); deleteCard(raider.id); sound.play("warning"); showHint("乱军抢走一份军粮后撤离"); platform.vibrate(25); return; }
  state.heroHealth--;
  deleteCard(raider.id);
  showHint(`乱军冲阵后撤离，士气剩余 ${state.heroHealth}`);
  platform.vibrate([30,20,30]);
  if (state.heroHealth <= 0) finish(false, "morale");
}
function openPack() {
  if (!canAffordPack(state.coins)) return;
  state.coins -= 2;
  sound.play("pack");
  const pool = ["wood", "stone", "grain", "grain", "forest", "field", "quarry"];
  const { w, h } = boardSize();
  for (let index = 0; index < 3; index++) setTimeout(() => {
    createCard(pool[Math.floor(Math.random() * pool.length)], Math.max(8, Math.min(w - 96, w * .28 + index * 58)), Math.max(15, h * .2 + index * 24));
    if (index === 2) showHint("获得三张物资卡");
    platform.vibrate(8);
  }, index * 170);
  platform.event("pack_opened");
  render();
}
function feedMoon() {
  const types = [...state.cards.values()].map(card => card.type);
  const need = foodNeeded(types);
  const grains = [...state.cards.values()].filter(card => card.type === "grain");
  state.moonTime = 0;
  if (grains.length < need) {
    for (const grain of grains) deleteCard(grain.id);
    showHint("军粮不足，人心溃散");
    finish(false, "grain");
    return;
  }
  for (let index = 0; index < need; index++) deleteCard(grains[index].id);
  showHint(`本月补给消耗 ${need} 份军粮`);
  platform.event("month_supply", { phase: state.chapter, food: need });
  render();
}
function tick(now) {
  const dt = Math.min(50, now - state.last || 0);
  state.last = now;
  if (state.running && !state.paused) {
    state.moonTime += dt;
    state.saveTime += dt;
    if (state.saveTime >= 7000 && ![...state.stacks.values()].some(stack => stack.task)) saveRunCheckpoint(true);
    if (state.moonTime >= state.moonLength) feedMoon();
    if (RAID_CHAPTERS.includes(state.chapter)) {
      state.raidTime += dt; state.attackTime += dt;
      if (state.raidTime >= RAID_SPAWN_MS) { state.raidTime = 0; runRaidSpawn(); }
      if (state.attackTime >= RAID_ATTACK_MS) { state.attackTime = 0; runRaidAttack(); }
    }
    for (const stack of [...state.stacks.values()]) if (stack.task) {
      stack.task.elapsed += dt;
      if (stack.task.elapsed >= stack.task.duration) completeTask(stack);
    }
  }
  render();
  requestAnimationFrame(tick);
}
function clearGame() {
  for (const card of state.cards.values()) card.el.remove();
  state.cards.clear(); state.stacks.clear(); state.nextCard = 1; state.nextStack = 1;
  state.coins = 4; state.moon = 1; state.moonTime = 0; state.paused = false; state.running = true;
  state.enemySpawned = false; state.oath = false; state.discovered.clear(); state.milestones.clear(); state.drag = null; state.tapSelectedStackId = null; state.suppressClick = null; state.won = false; state.heroHealth = 3; state.raidTime = 0; state.attackTime = 0; state.saveTime = 0; state.mergeHints.clear();
}
function startGame() {
  clearGame();
  state.campaignId = selectedCampaignId;
  state.chapter = getCampaign().start;
  ui.start.classList.add("hidden"); ui.result.classList.add("hidden"); ui.story.classList.add("hidden"); ui.pauseCover.classList.add("hidden"); ui.game.classList.remove("hidden");
  const { w, h } = boardSize();
  if (state.chapter === 1) {
    createCard("liubei", w*.08,h*.34); createCard("guanyu",w*.36,h*.31); createCard("zhangfei",w*.64,h*.34); createCard("peachgarden",w*.38,h*.62);
    [[w*.25,h*.08],[w*.50,h*.08],[w*.25,h*.80]].forEach(([x,y]) => createCard("grain",x,y));
    showHint("点选一张卡，再点另一叠卡即可合成");
  } else {
    advanceTimeline(state.chapter);
    for(let i=0;i<3;i++) createCard("grain",w-98-i*22,h*.70+i*18);
  }
  refreshTimeline();
  saveRunCheckpoint(false, true);
  if (!save.tutorialSeen) setTimeout(() => openTutorial(), 350);
  platform.event("game_start", { campaign: state.campaignId, chapter: state.chapter });
  render();
}
function restoreSavedRun(run, message) {
  if (!run) { renderCampaignMenu(); return; }
  clearGame();
  state.campaignId = run.campaignId; state.chapter = run.chapter; state.moon = run.chapter - getCampaign().start + 1;
  state.coins = Number.isFinite(run.coins) ? run.coins : 4; state.heroHealth = Number.isFinite(run.heroHealth) ? run.heroHealth : 3;
  state.moonTime = run.version >= 4 ? Math.max(0,Math.min(state.moonLength-1,Number(run.moonTime)||0)) : 0;
  state.raidTime = run.version >= 4 ? Math.max(0,Math.min(RAID_SPAWN_MS-1,Number(run.raidTime)||0)) : 0;
  state.attackTime = run.version >= 4 ? Math.max(0,Math.min(RAID_ATTACK_MS-1,Number(run.attackTime)||0)) : 0;
  ui.start.classList.add("hidden"); ui.result.classList.add("hidden"); ui.story.classList.add("hidden"); ui.pauseCover.classList.add("hidden"); ui.game.classList.remove("hidden");
  for (const savedStack of run.stacks) {
    const types = Array.isArray(savedStack.types) ? savedStack.types.filter(type => CARD_DEFS[type]) : [];
    if (!types.length) continue;
    const stack = makeStack(Number(savedStack.x)||8, Number(savedStack.y)||8);
    for (const type of types) createCard(type, stack.x, stack.y, stack);
    if (run.version >= 4) stack.task = normalizeSavedTask(savedStack.task);
  }
  for (const type of run.discovered || []) if (CARD_DEFS[type]) state.discovered.add(type);
  refreshTimeline(); showHint(message || `已恢复第${localChapter()}幕自动存档`);
  platform.event("game_resumed", { campaign:state.campaignId, chapter:state.chapter });
  render();
}
function resumeGame() { restoreSavedRun(usableActiveRun()); }
function restartChapter() {
  const run = usableChapterStartRun();
  if (!run || run.campaignId !== state.campaignId || run.chapter !== state.chapter) {
    showHint("本幕开场军记不可用");
    return;
  }
  ui.result.classList.add("hidden");
  restoreSavedRun(run, `已重整第${run.chapter-getCampaign(run.campaignId).start+1}幕`);
  saveRunCheckpoint(false, true);
}
function finish(win, reason = "") {
  if (!state.running) return;
  state.running = false; state.paused = true; state.won = win;
  sound.play(win ? "success" : "defeat");
  const campaign = getCampaign();
  let unlockedCopy = "";
  if (win && !save.completedCampaigns.includes(campaign.id)) save.completedCampaigns.push(campaign.id);
  const fullChronicle = win && allCampaignsCompleted(save.completedCampaigns);
  ui.resultSeal.textContent = fullChronicle ? "统" : (win ? "胜" : "败");
  ui.resultTitle.textContent = fullChronicle ? "六部列传 · 青简终卷" : (win ? `${campaign.title}完成` : (reason === "morale" ? "军心溃散" : "军粮告罄"));
  ui.result.classList.toggle("full-chronicle", fullChronicle);
  if (win && campaign.unlock < CAMPAIGNS.length) {
    save.unlockedCampaign = unlockedAfterCampaign(save.unlockedCampaign, campaign.id, true);
    selectedCampaignId = CAMPAIGNS[save.unlockedCampaign - 1].id;
    unlockedCopy = ` 已解锁${getCampaign(selectedCampaignId).title}。`;
  }
  if (win) { delete save.activeRun; delete save.chapterStartRun; }
  ui.resultCopy.textContent = fullChronicle ? "关羽之义、孔明之谋、曹操之雄、赵云之勇、吕布之烈、司马懿之忍，六部列传至此合卷。青简全鉴已解锁，所有典故均可自由重温。" : (win ? CHAPTERS[state.chapter].copy + ` ${campaign.title}完成徽记已收入军记。` + unlockedCopy : (reason === "morale" ? "乱军突破防线，主将士气归零。重整本幕时应先护粮、再击退乱军。" : "月末军粮不足。重整本幕后，可优先采麦或开物资包备粮。 "));
  ui.resultMoon.textContent = `${state.moon}幕`; ui.resultCards.textContent = `${state.discovered.size}种`;
  ui.result.classList.remove("hidden");
  $("#restart-btn").classList.toggle("hidden", win);
  $("#retry-btn").classList.toggle("primary-btn", win);
  $("#retry-btn").classList.toggle("secondary-btn", !win);
  if (win) platform.save(save);
  renderCampaignMenu();
  platform.event("game_over", { win, campaign: state.campaignId, chapter: state.chapter });
}

function showMainMenu() {
  state.running = false; state.paused = false;
  ui.result.classList.add("hidden"); ui.story.classList.add("hidden"); ui.pauseCover.classList.add("hidden"); ui.game.classList.add("hidden"); ui.start.classList.remove("hidden");
  renderCampaignMenu();
}
function continueGame() {
  if (!state.running) return;
  state.paused = false;
  ui.pauseCover.classList.add("hidden");
  render();
}
function saveAndExit() {
  saveRunCheckpoint();
  showMainMenu();
}

function openTutorial() {
  if (!state.running) return;
  state.paused = true;
  ui.pauseCover.classList.add("hidden");
  ui.tutorial.classList.remove("hidden");
  render();
}
function closeTutorial() {
  ui.tutorial.classList.add("hidden");
  save.tutorialSeen = true;
  platform.save(save);
  state.paused = false;
  showHint("先看顶部军令，再叠放对应卡牌");
  render();
}

$("#start-btn").addEventListener("click", startGame);
$("#start-sound-btn").addEventListener("click", toggleSound);
$("#sound-btn").addEventListener("click", toggleSound);
ui.resume.addEventListener("click", resumeGame);
$("#retry-btn").addEventListener("click", showMainMenu);
$("#restart-btn").addEventListener("click", restartChapter);
$("#continue-btn").addEventListener("click", continueGame);
$("#restart-chapter-btn").addEventListener("click", restartChapter);
$("#save-exit-btn").addEventListener("click", saveAndExit);
$("#help-btn").addEventListener("click", openTutorial);
$("#tutorial-close").addEventListener("click", closeTutorial);
$("#tutorial-go").addEventListener("click", closeTutorial);
ui.pack.addEventListener("click", openPack);
ui.pause.addEventListener("click", () => { if (!state.running) return; if (state.paused) continueGame(); else { state.paused = true; ui.pauseCover.classList.remove("hidden"); render(); } });
$("#recipes-btn").addEventListener("click", () => { state.recipeView = "current"; refreshTimeline(); state.paused = true; ui.recipes.classList.remove("hidden"); render(); });
$("#recipes-current").addEventListener("click", () => { state.recipeView = "current"; refreshTimeline(); });
$("#recipes-all").addEventListener("click", () => { state.recipeView = "all"; refreshTimeline(); });
$("#recipes-close").addEventListener("click", () => { ui.recipes.classList.add("hidden"); state.paused = false; render(); });
$("#story-close").addEventListener("click", () => {
  ui.story.classList.add("hidden");
  const callback = ui.story._onClose; ui.story._onClose = null;
  if (callback) callback(); else state.paused = false;
  render();
});
window.addEventListener("resize", () => { clampStacksToBoard(); render(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && state.running) { saveRunCheckpoint(); state.paused = true; ui.pauseCover.classList.remove("hidden"); render(); } });
updateSoundButtons();
requestAnimationFrame(tick);
