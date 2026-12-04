const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/final-preview/v7";
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const R = {};
  await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(8000);
  R.cover = await page.evaluate(() => !!document.querySelector(".m1-book-closed"));
  await page.screenshot({ path: `${EV}/01-cover.png` });
  await page.mouse.click(720, 450); await page.waitForTimeout(3200);
  R.opened16 = await page.evaluate(() => document.querySelectorAll(".stf__item").length === 16);
  await page.screenshot({ path: `${EV}/02-opened.png` });
  await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1700);
  await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1900);
  // 此时应为第叁跨页 = AI 客服
  const body = await page.evaluate(() => document.body.innerText);
  R.chinese = body.includes("对话即服务") && body.includes("秒级应答");
  R.demoUI = body.includes("客服工作台") && body.includes("前端演示数据");
  await page.screenshot({ path: `${EV}/03-service-spread.png` });
  // 视频行为
  R.video = await page.evaluate(() => {
    const v = document.querySelector(".emf video");
    if (!v) return { exists: false };
    const b = v.getBoundingClientRect();
    const book = document.querySelector(".m1-book-open")?.getBoundingClientRect();
    return { exists: true, readyState: v.readyState, autoplaying: !v.paused && !v.ended,
      w: Math.round(b.width), inBounds: book ? b.right <= book.right + 2 && b.bottom <= book.bottom + 2 : null };
  });
  // 离页暂停
  await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1800);
  R.pausedAfterLeave = await page.evaluate(() => {
    const v = document.querySelector(".emf video");
    return v ? v.paused : null;
  });
  await page.screenshot({ path: `${EV}/04-next-spread.png` });
  R.flip = true;
  console.log(JSON.stringify(R, null, 1));
  await browser.close();
})().catch(e => { console.error("FATAL", e.message.slice(0, 150)); process.exit(1); });
