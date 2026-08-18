import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.cwd(), "douyin-minigame");
const requireGame = createRequire(resolve(root, "package.json"));

test("Douyin package contains the required mini-game entry files", () => {
  for (const file of ["game.js", "game.json", "project.config.json", "src/game-runtime.js", "src/game-data.js"]) {
    assert.doesNotThrow(() => readFileSync(resolve(root, file)));
  }
  const game = JSON.parse(readFileSync(resolve(root, "game.json"), "utf8"));
  const project = JSON.parse(readFileSync(resolve(root, "project.config.json"), "utf8"));
  assert.equal(game.deviceOrientation, "landscape");
  assert.equal(project.projectType, "game");
});

test("generated Douyin data retains all campaigns, chapters and spawn sets", () => {
  const data = requireGame(resolve(root, "src/game-data.js"));
  assert.equal(data.CAMPAIGNS.length, 6);
  assert.equal(Object.keys(data.CHAPTERS).length, 39);
  assert.equal(Object.keys(data.CHAPTER_SPAWNS).length, 39);
  for (let chapter = 1; chapter <= 39; chapter++) {
    assert.ok(data.CHAPTER_SPAWNS[chapter].length >= 1, `chapter ${chapter} has playable cards`);
    assert.ok(Array.isArray(data.RECIPE_GUIDES[chapter]), `chapter ${chapter} has handbook recipes`);
  }
});

test("Douyin runtime is native Canvas code without browser DOM dependencies", () => {
  const source = readFileSync(resolve(root, "src/game-runtime.js"), "utf8");
  assert.doesNotMatch(source, /\bdocument\b|\blocalStorage\b|querySelector|createElement/);
  assert.match(source, /tt|getStorageSync|onTouchStart|createCanvas/);
});

test("Douyin runtime uses the 青简叠策 player-facing brand", () => {
  const source = readFileSync(resolve(root, "src/game-runtime.js"), "utf8");
  assert.match(source, /青 简 叠 策/);
  assert.doesNotMatch(source, /乱\s*世\s*叠\s*策/);
});

test("Douyin runtime boots against a mocked mini-game API", () => {
  const noop = () => {};
  const gradient = { addColorStop: noop };
  const context = new Proxy({
    createLinearGradient: () => gradient,
    measureText: value => ({ width: String(value).length * 12 })
  }, { get(target, key) { return key in target ? target[key] : noop; }, set(target, key, value) { target[key] = value; return true; } });
  const handlers = {};
  globalThis.tt = {
    createCanvas: () => ({ getContext: () => context, width: 0, height: 0 }),
    getSystemInfoSync: () => ({ windowWidth: 960, windowHeight: 540, pixelRatio: 1 }),
    getStorageSync: () => null, setStorageSync: noop,
    onTouchStart: fn => { handlers.start = fn; }, onTouchMove: fn => { handlers.move = fn; },
    onTouchEnd: fn => { handlers.end = fn; }, onTouchCancel: noop, onHide: noop, onShow: noop,
    vibrateShort: noop, vibrateLong: noop
  };
  globalThis.requestAnimationFrame = fn => { handlers.frame = fn; return 1; };
  assert.doesNotThrow(() => requireGame(resolve(root, "src/game-runtime.js")));
  assert.equal(typeof handlers.start, "function");
  assert.equal(typeof handlers.end, "function");
  assert.equal(typeof handlers.frame, "function");
  delete globalThis.tt; delete globalThis.requestAnimationFrame;
});
