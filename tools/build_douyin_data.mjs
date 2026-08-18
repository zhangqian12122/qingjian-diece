import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(root, "src/stacklands-game.js");
const mainPath = resolve(root, "src/main.js");
const outputPath = resolve(root, "douyin-minigame/src/game-data.js");

const source = readFileSync(sourcePath, "utf8").replace(/^export\s+/gm, "");
const main = readFileSync(mainPath, "utf8");

function capture(pattern, label) {
  const match = main.match(pattern);
  if (!match) throw new Error(`Unable to extract ${label}`);
  return match[1];
}

const commonGuides = capture(/const COMMON_GUIDES = ([\s\S]*?);\s*const RECIPE_GUIDES =/, "COMMON_GUIDES");
const recipeGuides = capture(/const RECIPE_GUIDES = ([\s\S]*?);\s*const MONTH_NAMES =/, "RECIPE_GUIDES");
const advanceBody = capture(/function advanceTimeline\(phase\) \{([\s\S]*?)\n\}\n\nfunction runRaidSpawn/, "advanceTimeline");
const chapterSpawns = { 1: ["liubei", "guanyu", "zhangfei", "peachgarden", "forest", "quarry", "field", "well"] };
for (const match of advanceBody.matchAll(/if \(phase === (\d+)\) \{([\s\S]*?)\}/g)) {
  chapterSpawns[Number(match[1])] = [...match[2].matchAll(/createCard\("([^"]+)"/g)].map(item => item[1]);
}

const exports = [
  "CARD_DEFS", "HERO_TYPES", "isHero", "countTypes", "PERSISTENT_CARD_TYPES",
  "PHASE_CARRY_TYPES", "transitionKeeps", "CAMPAIGNS", "unlockedAfterCampaign",
  "normalizeCompletedCampaigns", "allCampaignsCompleted", "normalizeSavedTask",
  "RAID_CHAPTERS", "canSpawnRaid", "isRaidableGrain", "CHAPTERS", "detectRecipe",
  "foodNeeded", "canAffordPack", "COMMON_GUIDES", "RECIPE_GUIDES", "CHAPTER_SPAWNS"
];

const output = `// Generated from the tested web game data. Run: npm run build:douyin\n${source}\n\nconst COMMON_GUIDES = ${commonGuides};\nconst RECIPE_GUIDES = ${recipeGuides};\nconst CHAPTER_SPAWNS = ${JSON.stringify(chapterSpawns, null, 2)};\n\nmodule.exports = { ${exports.join(", ")} };\n`;
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, output, "utf8");
console.log(`Generated ${outputPath}`);
