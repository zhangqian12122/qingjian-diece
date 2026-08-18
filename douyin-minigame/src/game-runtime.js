const {
  CARD_DEFS, CHAPTERS, CAMPAIGNS, PERSISTENT_CARD_TYPES, RAID_CHAPTERS,
  RECIPE_GUIDES, COMMON_GUIDES, CHAPTER_SPAWNS, detectRecipe, isHero,
  transitionKeeps, unlockedAfterCampaign, normalizeCompletedCampaigns
} = require("./game-data.js");

const api = typeof tt !== "undefined" ? tt : null;
if (!api) throw new Error("青简叠策抖音版必须在抖音小游戏环境中运行");

const canvas = api.createCanvas();
const ctx = canvas.getContext("2d");
const system = api.getSystemInfoSync ? api.getSystemInfoSync() : { windowWidth: 1280, windowHeight: 720, pixelRatio: 1 };
const ratio = Math.max(1, Math.min(3, system.pixelRatio || 1));
const W = system.windowWidth || 1280;
const H = system.windowHeight || 720;
canvas.width = Math.round(W * ratio);
canvas.height = Math.round(H * ratio);
ctx.scale(ratio, ratio);

const COLORS = {
  ink: "#16120f", paper: "#e8ddc8", paper2: "#d6c5a4", red: "#a8322d",
  gold: "#c9994d", jade: "#385c4c", enemy: "#6f2825", white: "#fffaf0",
  shadow: "rgba(11,8,6,.36)", wash: "rgba(255,250,240,.10)"
};
const SAVE_KEY = "luanshi-diece-douyin-v1";
const state = {
  screen: "menu", campaignId: "guan", chapter: 1, stacks: [], nextId: 1,
  coins: 4, heroHealth: 3, unlockedCampaign: 1, completedCampaigns: [],
  dragging: null, selectedId: null, story: null, result: null, paused: false,
  handbookChapter: 1, raidTime: 0, attackTime: 0, moonTime: 0, saveTime: 0,
  hint: "拖动卡牌叠放；点击错误卡堆后可拆开", hintUntil: 0, last: Date.now()
};

function loadMeta() {
  try {
    const saved = api.getStorageSync(SAVE_KEY);
    const data = typeof saved === "string" ? JSON.parse(saved) : saved;
    if (!data || typeof data !== "object") return;
    state.unlockedCampaign = Math.max(1, Math.min(CAMPAIGNS.length, data.unlockedCampaign || 1));
    state.completedCampaigns = normalizeCompletedCampaigns(data.completedCampaigns, state.unlockedCampaign);
    if (data.activeRun && data.activeRun.version === 1) state.savedRun = data.activeRun;
  } catch (_) {}
}

function saveMeta(includeRun = true) {
  const payload = {
    unlockedCampaign: state.unlockedCampaign,
    completedCampaigns: state.completedCampaigns,
    activeRun: includeRun && state.screen === "game" ? {
      version: 1, campaignId: state.campaignId, chapter: state.chapter,
      coins: state.coins, heroHealth: state.heroHealth, moonTime: state.moonTime,
      stacks: state.stacks.map(s => ({ x: s.x, y: s.y, types: [...s.types], task: s.task ? { ...s.task } : null }))
    } : null
  };
  try { api.setStorageSync(SAVE_KEY, payload); } catch (_) {}
}

function vibrate(long = false) {
  try { (long && api.vibrateLong ? api.vibrateLong : api.vibrateShort)?.call(api); } catch (_) {}
}

function campaign(id = state.campaignId) {
  return CAMPAIGNS.find(item => item.id === id) || CAMPAIGNS[0];
}

function rounded(x, y, w, h, r = 10) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.closePath();
}

function fillRound(x, y, w, h, color, r = 10) {
  rounded(x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
}

function text(value, x, y, size = 18, color = COLORS.ink, align = "left", weight = "normal") {
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.font = `${weight} ${size}px sans-serif`; ctx.fillText(String(value), x, y);
}

function wrap(value, x, y, maxWidth, lineHeight, size = 18, color = COLORS.ink, maxLines = 4) {
  const chars = [...String(value)]; let line = ""; let row = 0;
  ctx.font = `${size}px sans-serif`; ctx.fillStyle = color; ctx.textAlign = "left"; ctx.textBaseline = "top";
  for (let i = 0; i < chars.length && row < maxLines; i++) {
    const test = line + chars[i];
    if (ctx.measureText(test).width > maxWidth && line) { ctx.fillText(line, x, y + row * lineHeight); line = chars[i]; row++; }
    else line = test;
  }
  if (line && row < maxLines) ctx.fillText(line, x, y + row * lineHeight);
}

function button(id, label, x, y, w, h, style = "dark") {
  const color = style === "red" ? COLORS.red : style === "light" ? COLORS.paper2 : COLORS.ink;
  fillRound(x, y, w, h, color, 8);
  ctx.strokeStyle = style === "light" ? COLORS.ink : COLORS.gold; ctx.lineWidth = 1.5; rounded(x, y, w, h, 8); ctx.stroke();
  text(label, x + w / 2, y + h / 2 + 1, Math.max(13, Math.min(18, h * .38)), style === "light" ? COLORS.ink : COLORS.white, "center", "bold");
  hitAreas.push({ id, x, y, w, h });
}

function background() {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#201914"); g.addColorStop(.52, "#3d3025"); g.addColorStop(1, "#171312");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = .16; ctx.strokeStyle = COLORS.gold; ctx.lineWidth = 1;
  for (let i = -H; i < W; i += 44) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H, H); ctx.stroke(); }
  ctx.globalAlpha = 1;
}

let hitAreas = [];

function drawMenu() {
  background();
  text("青 简 叠 策", W / 2, 62, Math.min(46, W * .055), COLORS.paper, "center", "bold");
  text("六部列传 · 三十九段典故 · 拖动叠卡定乱世", W / 2, 102, 17, COLORS.gold, "center");
  const cardW = Math.min(185, (W - 76) / 3), cardH = Math.min(116, (H - 230) / 2);
  const totalW = cardW * 3 + 28 * 2, startX = (W - totalW) / 2;
  CAMPAIGNS.forEach((item, index) => {
    const row = Math.floor(index / 3), col = index % 3, x = startX + col * (cardW + 28), y = 135 + row * (cardH + 24);
    const locked = item.unlock > state.unlockedCampaign, complete = state.completedCampaigns.includes(item.id);
    fillRound(x, y, cardW, cardH, locked ? "#352f2a" : "#e7dbc3", 10);
    ctx.strokeStyle = item.id === state.campaignId ? COLORS.gold : "rgba(201,153,77,.5)"; ctx.lineWidth = item.id === state.campaignId ? 3 : 1; rounded(x, y, cardW, cardH, 10); ctx.stroke();
    text(locked ? "锁" : (complete ? "成" : CARD_DEFS[chapterHero(item.start)]?.icon || "传"), x + 28, y + 29, 22, locked ? "#777" : COLORS.red, "center", "bold");
    text(item.title, x + cardW / 2, y + 53, 21, locked ? "#777" : COLORS.ink, "center", "bold");
    text(locked ? "完成上一列传解锁" : `${item.end - item.start + 1} 幕典故${complete ? " · 已完成" : ""}`, x + cardW / 2, y + 84, 13, locked ? "#777" : COLORS.jade, "center");
    if (!locked) hitAreas.push({ id: `campaign:${item.id}`, x, y, w: cardW, h: cardH });
  });
  const y = H - 72;
  button("start", state.completedCampaigns.includes(state.campaignId) ? "重温列传" : "进入列传", W / 2 - 150, y, 140, 44, "red");
  if (state.savedRun) button("resume", "继续军记", W / 2 + 10, y, 140, 44, "dark");
  text(`已解锁 ${state.unlockedCampaign}/6 · 已完成 ${state.completedCampaigns.length}/6`, 24, H - 24, 14, COLORS.gold);
}

function chapterHero(chapter) {
  if (chapter <= 9) return "guanyu"; if (chapter <= 20) return "zhuge"; if (chapter <= 24) return "caocao";
  if (chapter <= 29) return "zhaoyun"; if (chapter <= 34) return "lvbu"; return "simayi_young";
}

function cardSize() {
  return { w: Math.max(72, Math.min(92, W * .09)), h: Math.max(92, Math.min(118, H * .19)) };
}

function drawCard(type, x, y, offset, selected, task) {
  const def = CARD_DEFS[type] || { title: type, kind: "未知", icon: "?" };
  const { w, h } = cardSize(); const yy = y + offset;
  ctx.save(); ctx.shadowColor = COLORS.shadow; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
  fillRound(x, yy, w, h, def.enemy ? "#d7b6aa" : def.human ? "#eadfc4" : "#d9cfb8", 8);
  ctx.restore();
  ctx.strokeStyle = selected ? COLORS.gold : def.enemy ? COLORS.enemy : COLORS.ink; ctx.lineWidth = selected ? 4 : 1.3; rounded(x, yy, w, h, 8); ctx.stroke();
  fillRound(x + 7, yy + 7, w - 14, 23, def.enemy ? COLORS.enemy : def.human ? COLORS.red : COLORS.jade, 5);
  text(def.kind, x + w / 2, yy + 19, 11, COLORS.white, "center");
  text(def.icon, x + w / 2, yy + h * .52, Math.min(38, w * .42), def.enemy ? COLORS.enemy : COLORS.ink, "center", "bold");
  const title = def.title.length > 7 ? def.title.slice(0, 7) : def.title;
  text(title, x + w / 2, yy + h - 17, Math.max(11, Math.min(14, w / 6)), COLORS.ink, "center", "bold");
  if (task) {
    const p = Math.max(0, Math.min(1, task.elapsed / task.duration));
    ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(x + 7, yy + h - 7, w - 14, 3);
    ctx.fillStyle = COLORS.red; ctx.fillRect(x + 7, yy + h - 7, (w - 14) * p, 3);
  }
}

function drawGame() {
  background();
  ctx.fillStyle = "rgba(232,221,200,.92)"; ctx.fillRect(8, 8, W - 16, H - 16);
  ctx.fillStyle = "rgba(39,30,23,.10)"; ctx.fillRect(8, 8, W - 16, 54);
  const local = state.chapter - campaign().start + 1;
  text(`${campaign().title} · 第${local}幕`, 22, 27, 14, COLORS.jade, "left", "bold");
  text(CHAPTERS[state.chapter].title, 22, 49, 22, COLORS.ink, "left", "bold");
  text(`铜钱 ${state.coins}  ·  士气 ${"●".repeat(state.heroHealth)}${"○".repeat(Math.max(0, 3-state.heroHealth))}`, W - 24, 28, 14, COLORS.red, "right", "bold");
  text(CHAPTERS[state.chapter].goal, W - 24, 50, 13, COLORS.jade, "right");
  button("menu", "返回", 18, 72, 65, 34, "dark");
  button("handbook", "手札", 91, 72, 65, 34, "dark");
  button("pack", "物资 2", W - 164, 72, 72, 34, "red");
  button("split", "拆开", W - 84, 72, 65, 34, state.selectedId ? "light" : "dark");
  const { h } = cardSize();
  state.stacks.forEach(stack => {
    stack.types.forEach((type, index) => drawCard(type, stack.x, stack.y, index * 14, stack.id === state.selectedId, index === stack.types.length - 1 ? stack.task : null));
    if (stack.types.length > 1) text(`×${stack.types.length}`, stack.x + 9, stack.y + h + (stack.types.length - 1) * 14 - 7, 12, COLORS.red, "left", "bold");
  });
  const hint = Date.now() < state.hintUntil ? state.hint : "拖动卡牌叠放 · 金色框卡堆可点击“拆开”";
  fillRound(18, H - 44, W - 36, 29, "rgba(25,20,16,.82)", 6);
  text(hint, W / 2, H - 29, 13, COLORS.paper, "center");
  if (RAID_CHAPTERS.includes(state.chapter)) text("⚔ 乱军会袭击军粮", W / 2, 88, 13, COLORS.enemy, "center", "bold");
  if (state.paused) { ctx.fillStyle = "rgba(12,9,7,.65)"; ctx.fillRect(0,0,W,H); text("军议暂停", W/2,H/2,36,COLORS.paper,"center","bold"); }
}

function drawHandbook() {
  background(); ctx.fillStyle = COLORS.paper; ctx.fillRect(18, 18, W - 36, H - 36);
  const chapter = state.handbookChapter;
  text("合 成 手 札", W / 2, 49, 30, COLORS.ink, "center", "bold");
  text(`${chapter}/39 · ${CHAPTERS[chapter].title}`, W / 2, 82, 17, COLORS.red, "center", "bold");
  button("handbook-prev", "上一幕", 34, 34, 82, 38, "dark");
  button("handbook-next", "下一幕", W - 116, 34, 82, 38, "dark");
  button("handbook-close", "返回牌局", W - 126, H - 66, 94, 38, "red");
  const guides = [...COMMON_GUIDES, ...(RECIPE_GUIDES[chapter] || [])];
  const cols = W > 900 ? 2 : 1, colW = (W - 90) / cols;
  guides.slice(0, cols * 7).forEach(([name, formula], index) => {
    const col = index % cols, row = Math.floor(index / cols), x = 42 + col * colW, y = 118 + row * 62;
    fillRound(x, y, colW - 18, 50, index < COMMON_GUIDES.length ? "#d7ccb4" : "#eee5d3", 6);
    text(name, x + 12, y + 16, 15, COLORS.red, "left", "bold");
    wrap(formula, x + 12, y + 27, colW - 42, 15, 12, COLORS.ink, 2);
  });
  text("说明：任意顺序叠放；资源与营寨跨幕保留，剧情人物会随时间线退场。", 34, H - 35, 13, COLORS.jade);
}

function drawStory() {
  drawGame(); ctx.fillStyle = "rgba(12,9,7,.72)"; ctx.fillRect(0,0,W,H);
  const pw = Math.min(630, W - 80), ph = Math.min(310, H - 80), x = (W-pw)/2, y=(H-ph)/2;
  fillRound(x,y,pw,ph,COLORS.paper,12); ctx.strokeStyle=COLORS.gold;ctx.lineWidth=3;rounded(x,y,pw,ph,12);ctx.stroke();
  text(state.story.title, W/2, y+52, 29, COLORS.red, "center", "bold");
  text(CHAPTERS[state.chapter].subtitle, W/2, y+83, 14, COLORS.jade, "center");
  wrap(state.story.copy, x+42, y+112, pw-84, 28, 18, COLORS.ink, 4);
  button("story-continue", state.story.finish ? "完成列传" : "继续时间线", W/2-72, y+ph-58, 144, 40, "red");
}

function drawResult() {
  background();
  text(state.result.win ? "列 传 完 成" : "军 势 已 败", W/2, H*.25, 42, state.result.win ? COLORS.gold : "#d98776", "center", "bold");
  text(state.result.title, W/2, H*.36, 27, COLORS.paper, "center", "bold");
  wrap(state.result.copy, W*.2, H*.43, W*.6, 27, 18, COLORS.paper, 4);
  button("result-menu", "返回主界面", W/2-75, H*.70, 150, 44, "red");
}

function render() {
  hitAreas = [];
  if (state.screen === "menu") drawMenu();
  else if (state.screen === "handbook") drawHandbook();
  else if (state.screen === "story") drawStory();
  else if (state.screen === "result") drawResult();
  else drawGame();
}

function showHint(message, ms = 2200) { state.hint = message; state.hintUntil = Date.now() + ms; }

function openStory(title, copy, action, finish = false) {
  state.story = { title, copy, action, finish }; state.screen = "story"; state.paused = true; vibrate(false);
}

function spawn(type, x, y) {
  const { w, h } = cardSize();
  state.stacks.push({ id: state.nextId++, x: Math.max(12, Math.min(W-w-12, x)), y: Math.max(118, Math.min(H-h-54, y)), types: [type], task: null });
}

function layoutSpawns(types) {
  const { w, h } = cardSize(), left = 24, right = W - w - 24, top = 126, bottom = H - h - 58;
  types.forEach((type, index) => {
    const lane = index % 3, side = index % 2 === 0 ? left : right;
    const x = index < 4 ? left + lane * Math.min(w + 22, W*.14) : side;
    const y = top + (index % 4) * Math.max(38, (bottom-top)/3);
    spawn(type, x, y);
  });
}

function startCampaign(id) {
  state.campaignId = id; state.chapter = campaign(id).start; state.coins = 4; state.heroHealth = 3;
  state.stacks = []; state.nextId = 1; state.raidTime = state.attackTime = state.moonTime = 0; state.paused = false; state.screen = "game";
  layoutSpawns(CHAPTER_SPAWNS[state.chapter] || []); state.handbookChapter = state.chapter;
  showHint(CHAPTERS[state.chapter].goal, 4000); saveMeta();
}

function resumeRun() {
  const run = state.savedRun; if (!run) return;
  const camp = CAMPAIGNS.find(c => c.id === run.campaignId); if (!camp || run.chapter < camp.start || run.chapter > camp.end) return;
  state.campaignId=run.campaignId;state.chapter=run.chapter;state.coins=run.coins||0;state.heroHealth=run.heroHealth||3;state.moonTime=run.moonTime||0;
  state.stacks=(run.stacks||[]).filter(s=>Array.isArray(s.types)).map(s=>({id:state.nextId++,x:s.x,y:s.y,types:s.types.filter(t=>CARD_DEFS[t]),task:s.task||null}));
  state.screen="game";state.paused=false;state.handbookChapter=state.chapter;showHint("军记已恢复");
}

function advance(next) {
  state.stacks = state.stacks.filter(stack => {
    stack.types = stack.types.filter(type => transitionKeeps(type, next)); return stack.types.length;
  });
  state.chapter = next; state.handbookChapter = next; state.moonTime = state.raidTime = state.attackTime = 0;
  layoutSpawns(CHAPTER_SPAWNS[next] || []); state.screen = "game"; state.paused = false;
  showHint(CHAPTERS[next].goal, 4000); saveMeta();
}

function finishCampaign() {
  if (!state.completedCampaigns.includes(state.campaignId)) state.completedCampaigns.push(state.campaignId);
  state.unlockedCampaign = unlockedAfterCampaign(state.unlockedCampaign, state.campaignId, true);
  state.savedRun = null; saveMeta(false);
  state.result = { win:true, title:campaign().title, copy:`${CHAPTERS[state.chapter].copy} 下一部列传已解锁，可回到主界面继续。` };
  state.screen = "result"; state.paused = true;
}

function fail(reason) {
  state.result = { win:false, title:"本幕需要重整", copy:reason }; state.screen="result";state.paused=true;vibrate(true);saveMeta();
}

function stackById(id) { return state.stacks.find(s => s.id === id); }
function removeStack(stack) { state.stacks = state.stacks.filter(s => s !== stack); if (state.selectedId === stack.id) state.selectedId = null; }

function consume(stack, types) {
  for (const type of types || []) { const index=stack.types.indexOf(type); if(index>=0) stack.types.splice(index,1); }
  if (!stack.types.length) removeStack(stack);
}

function split(stack) {
  if (!stack || stack.task || stack.types.length < 2) return;
  const types=[...stack.types], x=stack.x,y=stack.y;removeStack(stack);
  types.forEach((type,index)=>spawn(type,x+(index%4)*38,y+Math.floor(index/4)*45));showHint("卡堆已拆开");
}

function completeTask(stack) {
  const task=stack.task; if(!task)return; stack.task=null;
  if(task.kind==="harvest"){
    const heroIndex=stack.types.findIndex(isHero); const hero=stack.types.splice(heroIndex,1)[0];
    if(!stack.types.length)removeStack(stack);spawn(hero,W*.39,H*.28);spawn(task.output,W*.28,H*.54);showHint(`${CARD_DEFS[task.output].title}到手`);
  } else if(task.kind==="oath"){
    const x=stack.x,y=stack.y;split(stack);spawn("oath",x,y);state.coins+=2;
    openStory("桃园结义","刘备、关羽、张飞在桃园盟誓。自此同心，共扶汉室。",()=>advance(2));
  } else if(task.kind==="craft"){
    consume(stack,task.consume);spawn("camp",stack.x+70,stack.y);showHint("营寨建成");
  } else if(task.kind==="transform"){
    const x=stack.x,y=stack.y;consume(stack,task.consume);spawn(task.output,x,y);showHint(`${CARD_DEFS[task.output].title}完成`);
    if(task.output==="guanyu_mounted"&&state.chapter===3) openStory("赤兔认主",CHAPTERS[3].copy,()=>advance(4));
  } else if(task.kind==="gift"){
    const x=stack.x,y=stack.y;split(stack);spawn("redhare",x+80,y);openStory("曹公赠马","曹操赏识关羽，赠以赤兔名驹。让关羽与赤兔马相合。",()=>{state.screen="game";state.paused=false;});
  } else if(task.kind==="battle"){
    consume(stack,task.consume);showHint("乱军已击退");vibrate(false);
  } else if(task.kind==="depart"||task.kind==="timeline"){
    const x=stack.x,y=stack.y;consume(stack,task.consume);spawn(task.output,x,y);const next=state.chapter+1;
    openStory(CHAPTERS[state.chapter].title,CHAPTERS[state.chapter].copy,()=>advance(next));
  } else if(task.kind==="victory"){
    const x=stack.x,y=stack.y;consume(stack,task.consume);if(task.output)spawn(task.output,x,y);const c=campaign();
    if(state.chapter<c.end)openStory(CHAPTERS[state.chapter].title,CHAPTERS[state.chapter].copy,()=>advance(state.chapter+1));
    else openStory(CHAPTERS[state.chapter].title,CHAPTERS[state.chapter].copy,finishCampaign,true);
  }
  saveMeta();
}

function merge(moving, target) {
  if (!moving || !target || moving===target || moving.task || target.task) return;
  target.types.push(...moving.types); removeStack(moving); state.selectedId=target.id;
  const recipe=detectRecipe(target.types,state.chapter);
  if(recipe){target.task={...recipe,elapsed:0};showHint(recipe.label,2600);vibrate(false);}
  else showHint("暂无完整配方：继续叠入，或点击拆开",2600);
  saveMeta();
}

function buyPack() {
  if(state.coins<2){showHint("铜钱不足");return;}state.coins-=2;
  const pool=["wood","stone","grain","water","iron","herb"]; const count=2+Math.floor(Math.random()*2);
  for(let i=0;i<count;i++)spawn(pool[Math.floor(Math.random()*pool.length)],W*.42+i*44,H*.44+i*18);
  showHint(`物资包开出 ${count} 张卡`);saveMeta();
}

function raidTick(dt) {
  if(!RAID_CHAPTERS.includes(state.chapter))return;
  state.raidTime+=dt;state.attackTime+=dt;
  const raiders=state.stacks.filter(s=>s.types.includes("raider"));
  if(state.raidTime>=15000&&raiders.length<(state.chapter===2?1:2)){
    state.raidTime=0;spawn("raider",W-cardSize().w-28,130+raiders.length*145);showHint("乱军来袭：先护军粮！",3000);vibrate(true);
  }
  if(state.attackTime>=9000&&raiders.length){
    state.attackTime=0;const grain=state.stacks.find(s=>s.types.length===1&&s.types[0]==="grain"&&!s.task);
    if(grain){removeStack(grain);showHint("乱军抢走一份军粮！",3000);}else{state.heroHealth--;showHint("乱军冲击主将，士气下降！",3000);if(state.heroHealth<=0)fail("乱军突破防线。重整本幕后应先护粮，再让人物叠放乱军小兵将其击退。");}
  }
}

function moonTick(dt) {
  state.moonTime+=dt;if(state.moonTime<90000)return;state.moonTime=0;
  const heroCount=state.stacks.reduce((n,s)=>n+s.types.filter(isHero).length,0);let need=Math.max(1,heroCount);const grains=[];
  state.stacks.forEach(s=>s.types.forEach((t,i)=>{if(t==="grain")grains.push([s,i]);}));
  if(grains.length<need){fail(`月末需要 ${need} 份军粮，目前只有 ${grains.length} 份。可让人物叠麦田采粮，或购买物资包。`);return;}
  for(let i=0;i<need;i++){const [s]=grains[i];const idx=s.types.indexOf("grain");if(idx>=0)s.types.splice(idx,1);}
  state.stacks.filter(s=>!s.types.length).forEach(removeStack);showHint(`月末消耗 ${need} 份军粮`,2600);
}

function update() {
  const now=Date.now(),dt=Math.min(100,now-state.last);state.last=now;
  if(state.screen==="game"&&!state.paused){
    state.stacks.forEach(stack=>{if(stack.task){stack.task.elapsed+=dt;if(stack.task.elapsed>=stack.task.duration)completeTask(stack);}});
    raidTick(dt);moonTick(dt);state.saveTime+=dt;if(state.saveTime>=5000){state.saveTime=0;saveMeta();}
  }
  render();requestAnimationFrame(update);
}

function point(event) {
  const touch=(event.touches&&event.touches[0])||(event.changedTouches&&event.changedTouches[0])||event;
  return {x:touch.clientX??touch.x??0,y:touch.clientY??touch.y??0};
}

function hitButton(x,y){return hitAreas.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h);}
function hitStack(x,y){
  const {w,h}=cardSize();for(let i=state.stacks.length-1;i>=0;i--){const s=state.stacks[i],height=h+(s.types.length-1)*14;if(x>=s.x&&x<=s.x+w&&y>=s.y&&y<=s.y+height)return s;}return null;
}

function handleButton(id){
  if(id.startsWith("campaign:")){state.campaignId=id.split(":")[1];return;}
  if(id==="start")startCampaign(state.campaignId);
  else if(id==="resume")resumeRun();
  else if(id==="menu"){saveMeta();state.screen="menu";state.paused=false;}
  else if(id==="handbook"){state.handbookChapter=state.chapter;state.screen="handbook";}
  else if(id==="handbook-close"){state.screen="game";}
  else if(id==="handbook-prev")state.handbookChapter=Math.max(1,state.handbookChapter-1);
  else if(id==="handbook-next")state.handbookChapter=Math.min(39,state.handbookChapter+1);
  else if(id==="pack")buyPack();
  else if(id==="split")split(stackById(state.selectedId));
  else if(id==="story-continue"){const action=state.story?.action;state.story=null;if(action)action();else{state.screen="game";state.paused=false;}}
  else if(id==="result-menu"){state.screen="menu";state.paused=false;state.result=null;}
}

function onStart(event){
  const p=point(event),buttonHit=hitButton(p.x,p.y);if(buttonHit){state.pressedButton=buttonHit.id;return;}
  if(state.screen!=="game"||state.paused)return;const stack=hitStack(p.x,p.y);if(!stack||stack.task)return;
  state.selectedId=stack.id;state.dragging={id:stack.id,dx:p.x-stack.x,dy:p.y-stack.y,startX:p.x,startY:p.y,moved:false};
  state.stacks=state.stacks.filter(s=>s!==stack);state.stacks.push(stack);
}
function onMove(event){if(!state.dragging)return;const p=point(event),s=stackById(state.dragging.id);if(!s)return;
  if(Math.hypot(p.x-state.dragging.startX,p.y-state.dragging.startY)>6)state.dragging.moved=true;
  const {w,h}=cardSize();s.x=Math.max(12,Math.min(W-w-12,p.x-state.dragging.dx));s.y=Math.max(114,Math.min(H-h-52,p.y-state.dragging.dy));
}
function onEnd(event){
  const p=point(event);if(state.pressedButton){const id=state.pressedButton;state.pressedButton=null;const h=hitButton(p.x,p.y);if(h&&h.id===id)handleButton(id);return;}
  if(!state.dragging)return;const moving=stackById(state.dragging.id),moved=state.dragging.moved;state.dragging=null;if(!moving)return;
  if(moved){let target=null,best=85;for(const s of state.stacks){if(s===moving||s.task)continue;const d=Math.hypot(s.x-moving.x,s.y-moving.y);if(d<best){best=d;target=s;}}if(target)merge(moving,target);else saveMeta();}
}

loadMeta();
api.onTouchStart(onStart); api.onTouchMove(onMove); api.onTouchEnd(onEnd); if(api.onTouchCancel)api.onTouchCancel(onEnd);
if(api.onHide)api.onHide(()=>saveMeta());
if(api.onShow)api.onShow(()=>{state.last=Date.now();});
requestAnimationFrame(update);
