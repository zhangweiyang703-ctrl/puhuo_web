const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/handoff/casebook-v2-evidence";
const R = {};
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/?view=cases-v2", { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(9000);
  await page.mouse.click(720, 450); await page.waitForTimeout(3500);
  // 视频1播放中
  const v1 = await page.evaluate(() => [...document.querySelectorAll(".cb-page video")].map(v => ({ t: v.currentTime, paused: v.paused, rs: v.readyState, rect: Math.round(v.getBoundingClientRect().width) })));
  await page.screenshot({ path: `${EV}/03-opened-spread1.png` });
  await page.waitForTimeout(2000);
  const v1b = await page.evaluate(() => [...document.querySelectorAll(".cb-page video")].map(v => ({ t: v.currentTime, paused: v.paused })));
  // 翻页
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(2500);
  const v2 = await page.evaluate(() => [...document.querySelectorAll(".cb-page video")].map(v => ({ t: +v.currentTime.toFixed(2), paused: v.paused })));
  R.videosBefore = v1; R.movingFirst = v1b[0] && v1b[0].t > v1[0].t + 0.5;
  R.videosAfterFlip = v2;
  R.allOldPaused = v2.length === 0 || v2.every(v => v.paused);
  R.spread2 = await page.evaluate(() => ({ title2: document.body.innerText.includes("服务在发生"), missing: document.body.innerText.includes("VIDEO PENDING") }));
  await page.screenshot({ path: `${EV}/04-spread2.png` });
  await page.locator(".cbk-close").click(); await page.waitForTimeout(2000);
  R.closedBack = await page.evaluate(() => !!document.querySelector(".cbk-book-closed"));
  await browser.close();
  fs.writeFileSync(`${EV}/acceptance-data.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message.slice(0, 150)); process.exit(1); });
