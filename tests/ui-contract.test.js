import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("六传主界面在常见手机高度保持完整可达", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  assert.match(css, /\.start-screen\{[^}]*overflow-y:auto[^}]*touch-action:pan-y/);
  assert.match(css, /@media\(min-height:580px\) and \(max-height:940px\)[^{]*\{[^}]*\.start-screen/);
});

test("前端资源版本与发行版本同步", async () => {
  const [html, main, pkg] = await Promise.all([
    readFile(new URL("../index.html", import.meta.url), "utf8"),
    readFile(new URL("../src/main.js", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8")
  ]);
  const version = JSON.parse(pkg).version;
  assert.match(html, new RegExp(`main\\.js\\?v=${version}`));
  assert.match(main, new RegExp(`stacklands-game\\.js\\?v=${version}`));
  assert.match(main, new RegExp(`platform\\.js\\?v=${version}`));
  assert.match(main, new RegExp(`audio\\.js\\?v=${version}`));
});
