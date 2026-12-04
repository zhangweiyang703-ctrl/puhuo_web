/* F-1 修复验证 · A(AI客服) B(M1) C(生命周期) */
const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/audit/evidence/f1-fix";
fs.mkdirSync(EV, { recursive: true });
const R = { A: {}, B: {}, C: [] };

async function probeAI(page) {
  return await page.evaluate(() => {
    const body = document.body.innerText || "";
    const stfItems = document.querySelectorAll(".stf__item").length;
    const stfParent = document.querySelectorAll(".stf__parent").length;
    const book = !!document.querySelector(".ai-flip-book");
    const vids = [...document.querySelectorAll("video")].map(v => ({ rs: v.readyState, w: v.videoWidth, h: v.videoHeight, src: (v.currentSrc || "").slice(-30) }));
    return { book, stfParent, stfItems,
      title: body.includes("AI 客服"), copyNew: body.includes("每一次应答") || body.includes("恰如其分"),
      sysTabs: ["会话", "知识库", "流程"].filter(t => body.includes(t)),
      videos: vids, textLen: body.replace(/\s+/g, " ").length };
  });
}

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });

  /* ---------- 测试 A：AI 客服 ---------- */
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/?view=ai", { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(8000); // dev 热编译+动画
    R.A = await probeAI(page);
    await page.screenshot({ path: `${EV}/dev-ai.png` });
    const vids = page.locator("video");
    if (await vids.count()) { try { await vids.first().screenshot({ path: `${EV}/dev-ai-video.png` }); } catch {} }
    await page.close();
  }

  /* ---------- 测试 B：M1 ---------- */
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(6000);
    await page.mouse.click(720, 450); await page.waitForTimeout(3200); // 开书
    R.B = await page.evaluate(() => {
      const body = document.body.innerText || "";
      const items = document.querySelectorAll(".stf__item").length;
      const vids = [...document.querySelectorAll("video")].map(v => ({ rs: v.readyState, src: (v.currentSrc || "").slice(-30) }));
      return { stfItems: items, words: ["火种", "信笺"].filter(w => body.includes(w)), videos: vids };
    });
    await page.screenshot({ path: `${EV}/dev-m1-opened.png` });
    // 翻一页再验证
    const btn = page.locator(".m1-flip-ui button").nth(1);
    if (await btn.count()) { await btn.click(); await page.waitForTimeout(2000); }
    R.B.afterFlip = await page.evaluate(() => ({ counter: (document.querySelector(".m1-flip-ui span")?.textContent || "").trim(), stfItems: document.querySelectorAll(".stf__item").length }));
    await page.screenshot({ path: `${EV}/dev-m1-flipped.png` });
    await page.close();
  }

  /* ---------- 测试 C：生命周期（路由进出 ×3 + reload ×2）---------- */
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    for (let round = 1; round <= 3; round++) {
      await page.goto("http://localhost:3000/?view=export", { waitUntil: "load" }); await page.waitForTimeout(1500);
      await page.goto("http://localhost:3000/?view=ai", { waitUntil: "load" }); await page.waitForTimeout(6000);
      const ai = await probeAI(page);
      await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load" }); await page.waitForTimeout(5000);
      await page.mouse.click(720, 450); await page.waitForTimeout(2800);
      const m1ok = await page.evaluate(() => document.querySelectorAll(".stf__item").length);
      R.C.push({ round, aiBook: ai.book, aiStf: ai.stfItems, aiCopy: ai.copyNew, aiVideos: ai.videos.length, m1Stf: m1ok });
    }
    for (let r = 1; r <= 2; r++) {
      await page.reload({ waitUntil: "load" }); await page.waitForTimeout(5000);
      await page.mouse.click(720, 450); await page.waitForTimeout(2600);
      const stf = await page.evaluate(() => document.querySelectorAll(".stf__item").length);
      R.C.push({ reload: r, m1Stf: stf });
    }
    await page.screenshot({ path: `${EV}/dev-lifecycle-final-m1.png` });
    await page.close();
  }

  await browser.close();
  fs.writeFileSync(`${EV}/f1-dev-results.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, (k, v) => k === "videos" && Array.isArray(v) ? v.length + "个" : v, 1));
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
