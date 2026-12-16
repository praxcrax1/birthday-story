import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.env.STORY_URL ?? "http://127.0.0.1:4183";
const output = path.resolve("../outputs/review", process.argv[2] ?? "current");
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: process.env.STORY_BROWSER || undefined });
const errors = new Set();
async function review(width,height) {
  const page = await browser.newPage({ viewport: { width,height } });
  page.on("pageerror",error => errors.add(error.message));
  page.on("console",msg => { if (msg.type() === "error") errors.add(msg.text()); });
  page.on("request",r => { if (new URL(r.url()).origin !== new URL(base).origin) errors.add("External request: " + r.url()); });
  await page.goto(base);
  await page.locator("#cover[data-long]").waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.title(),"For Akanksha");
  const scenes = page.locator("main section");
  const count = await scenes.count();
  const tiles = [];
  const thumbWidth = width < 500 ? 156 : 320;
  const thumbHeight = Math.round(height / width * thumbWidth);
  const columns = width < 500 ? 6 : 4;
  for (let i=0; i<count; i++) {
    const scene = scenes.nth(i);
    const id = await scene.getAttribute("id");
    await scene.evaluate(el => el.scrollIntoView({block:"center", behavior:"instant"}));
    await scene.locator("xpath=self::*[@data-active='true']").waitFor({ timeout: 6500 });
    await page.waitForFunction(sceneId => {
      const images = document.getElementById(sceneId).querySelectorAll("img");
      return [...images].every(image => image.complete && image.naturalWidth > 0);
    }, id);
    await scene.evaluate(async el => {
      await Promise.all(Array.from(el.querySelectorAll("img"), img => img.decode()));
      el.getAnimations({subtree:true}).forEach(a => { if (Number.isFinite(a.effect?.getComputedTiming().endTime)) a.finish(); });
    });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Overflow in " + id);
    if (await scene.getAttribute("data-chapter") === "3") assert.equal(await page.locator("button:visible").evaluateAll(nodes => nodes.filter(n => { const r=n.getBoundingClientRect(); return r.bottom>0 && r.top<innerHeight; }).length),0);
    if (i === 0) assert.equal(await page.locator("audio").evaluate(el => el.paused), true, "Cover should not start audio before scrolling");
    if (i === 1) assert.equal(await page.locator("audio").evaluate(el => el.paused), false, "Scrolling down should start audio");
    const png = await page.screenshot({path:path.join(output,`${width}-${String(i+1).padStart(2,"0")}-${id}.png`)});
    if (i === 0) await page.locator("#cover").click({ position: { x: 40, y: 120 } });
    tiles.push({input:await sharp(png).resize(thumbWidth,thumbHeight).png().toBuffer(),left:i%columns*(thumbWidth+3),top:Math.floor(i/columns)*(thumbHeight+3)});
  }
  await sharp({create:{width:columns*(thumbWidth+3),height:Math.ceil(count/columns)*(thumbHeight+3),channels:3,background:"#453d3b"}}).composite(tiles).jpeg({quality:91}).toFile(path.join(output,`sheet-${width}.jpg`));
  await page.reload();
  await page.waitForFunction(()=>scrollY===0);
  await page.close();
  console.log(`Reviewed ${count} scenes at ${width}×${height}`);
}
try {
  await review(390,844);
  await review(1280,800);
  assert.deepEqual([...errors],[]);
} finally { await browser.close(); }
