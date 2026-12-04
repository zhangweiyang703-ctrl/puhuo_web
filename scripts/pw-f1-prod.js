/* F-1 测试 D：生产环境验证 */
const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/audit/evidence/f1-fix";
const R = {};
async function probeAI(page) {
  return await page.evaluate(() => {
    const body = document.body.innerText || "";
    return { book: !!document.querySelector(".ai-flip-book"), stfItems: document.querySelectorAll(".stf__item").length,
      title: body.includes("AI 客服"), copyNew: body.includes("每一次应答") || body.includes("恰如其分"),
      sysTabs: ["会话", "知识库", "流程"].filter(t => body.includes(t)),
      videos: [...document.querySelectorAll("video")].map(v => ({ rs: v.readyState, w: v.videoWidth })) };
  });
}
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  { // AI
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/?view=ai", { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(5000);
    R.ai = await probeAI(page);
    await page.screenshot({ path: `${EV}/prod-ai.png` });
    await page.close();
  }
  { // M1
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(4000);
    await page.mouse.click(720, 450); await page.waitForTimeout(3000);
    R.m1 = await page.evaluate(() => {
      const body = document.body.innerText || "";
      return { stfItems: document.querySelectorAll(".stf__item").length,
        words: ["火种", "信笺"].filter(w => body.includes(w)),
        videos: [...document.querySelectorAll("video")].map(v => ({ rs: v.readyState })) };
    });
    await page.screenshot({ path: `${EV}/prod-m1-opened.png` });
    const btn = page.locator(".m1-flip-ui button").nth(1);
    if (await btn.count()) { await btn.click(); await page.waitForTimeout(1800); }
    R.m1.afterFlip = await page.evaluate(() => document.querySelectorAll(".stf__item").length);
    await page.screenshot({ path: `${EV}/prod-m1-flipped.png` });
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(`${EV}/f1-prod-results.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, (k, v) => k === "videos" && Array.isArray(v) ? v.length + "个" : v, 1));
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
