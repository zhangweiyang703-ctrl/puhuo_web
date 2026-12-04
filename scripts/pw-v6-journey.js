/* V6 完整体验验证 */
const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/final-preview";
fs.mkdirSync(EV, { recursive: true });
const R = {};
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(7000);

  // 1 合书
  R.closed = await page.evaluate(() => !!document.querySelector(".m1-book-closed"));
  await page.screenshot({ path: `${EV}/01-closed.png` });
  // 2 悬停
  await page.mouse.move(720, 450); await page.waitForTimeout(900);
  R.hoverClass = await page.evaluate(() => document.querySelector(".m1-book-closed")?.className.includes("is-hover"));
  await page.screenshot({ path: `${EV}/02-hover.png` });
  // 3 点击聚焦+开书
  await page.mouse.click(720, 450); await page.waitForTimeout(3200);
  R.opened = await page.evaluate(() => document.querySelectorAll(".stf__item").length);
  R.toc = await page.evaluate(() => document.body.innerText.includes("目 录"));
  await page.screenshot({ path: `${EV}/03-opened.png` });
  // 4 七章逐跨页：右热区 ×7 + 截图 + 内容词
  const words = ["予人以火", "AI 客服", "AI 获客", "AI 漫剧", "真实，即说服力", "深耕行业", "共同生长"];
  R.chapters = [];
  for (let i = 0; i < 7; i++) {
    const shot = await page.locator(".m1-book-open").first().screenshot({ path: `${EV}/ch${i + 1}-${["brand","service","growth","drama","case1","case2","case3"][i]}.png` }).catch(() => null);
    const body = await page.evaluate(() => document.body.innerText);
    R.chapters.push({ i: i + 1, word: words[i], hit: body.includes(words[i]) });
    if (i < 6) { await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1700); }
  }
  // 5 翻页中间态
  await page.locator(".pf-hotzone-l").click(); await page.waitForTimeout(450);
  await page.screenshot({ path: `${EV}/04-flipping.png` });
  await page.waitForTimeout(1500);
  // 6 键盘
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(1600);
  R.keyboard = await page.evaluate(() => document.querySelectorAll(".stf__item").length);
  // 7 视频状态（第2章 AI 客服页）
  R.videosTotal = await page.evaluate(() => document.querySelectorAll("video").length);
  // 8 关闭
  await page.locator(".m1-close").click(); await page.waitForTimeout(2200);
  R.closedBack = await page.evaluate(() => !!document.querySelector(".m1-book-closed"));
  await page.screenshot({ path: `${EV}/05-closed-back.png` });
  // 9 HUD 隐藏确认（生产态无 ?dev）
  R.hudHidden = await page.evaluate(() => !document.querySelector(".m1-asset-hud"));
  await browser.close();
  fs.writeFileSync(`${EV}/v6-journey.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
