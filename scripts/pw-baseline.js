/* PUHUO V5 · Playwright 真实浏览器基线测试 */
const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/audit/evidence";
fs.mkdirSync(EV, { recursive: true });

const R = { views: {}, ai: {}, m1: {}, meta: {} };

async function newTab(browser, url, name) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [], failed = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("requestfailed", r => failed.push(`${r.url().slice(0, 120)} :: ${r.failure()?.errorText}`));
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(6000); // 等 hydration + dev 编译
  return { page, errors, failed, name };
}

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  R.meta.viewport = "1440x900"; R.meta.time = new Date().toISOString();

  /* ---------- 五视图基线 ---------- */
  for (const [name, url] of [
    ["root", "http://localhost:3000/"],
    ["m1", "http://localhost:3000/?view=m1"],
    ["ai", "http://localhost:3000/?view=ai"],
    ["export", "http://localhost:3000/?view=export"],
    ["book", "http://localhost:3000/?view=book"],
  ]) {
    try {
      const { page, errors, failed } = await newTab(browser, url, name);
      await page.screenshot({ path: `${EV}/view-${name}.png`, fullPage: false });
      const text = await page.locator("body").innerText().catch(() => "");
      R.views[name] = {
        url, consoleErrors: errors.slice(0, 8), failedRequests: failed.slice(0, 8),
        textLength: text.length, textSample: text.replace(/\s+/g, " ").slice(0, 120),
        renderSize: await page.evaluate(() => `${document.documentElement.clientWidth}x${document.documentElement.clientHeight}`)
      };
      await page.close();
    } catch (e) { R.views[name] = { error: e.message.slice(0, 200) }; }
  }

  /* ---------- AI 客服页深度审计 ---------- */
  {
    const { page, errors, failed } = await newTab(browser, "http://localhost:3000/?view=ai", "ai-deep");
    await page.waitForTimeout(2500);
    const body = await page.locator("body").innerText().catch(() => "");
    R.ai = {
      titleFloat: body.includes("AI 客服") || body.includes("AI客服"),
      copyNew: body.includes("每一次应答") || body.includes("恰如其分"),
      copyOld: body.includes("重新组织") || body.includes("让重复咨询"),
      systemTabs: ["会话", "知识库", "流程"].map(t => body.includes(t)),
      consoleErrors: errors.slice(0, 10), failedRequests: failed.slice(0, 10),
    };
    // 视频详情
    R.ai.videos = await page.evaluate(() =>
      [...document.querySelectorAll("video")].map(v => ({
        src: (v.currentSrc || v.src || "").slice(-60), readyState: v.readyState,
        w: v.videoWidth, h: v.videoHeight, paused: v.paused, duration: v.duration,
        box: (() => { const b = v.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; })(),
        visibleInViewport: (() => { const b = v.getBoundingClientRect(); return b.width > 0 && b.bottom > 0 && b.top < innerHeight; })()
      }))
    );
    // 书页与容器几何
    R.ai.dom = await page.evaluate(() => {
      const g = s => { const el = document.querySelector(s); if (!el) return null;
        const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height),
                 z: cs.zIndex, overflow: cs.overflow, scrollW: el.scrollWidth, clientW: el.clientWidth,
                 scrollH: el.scrollHeight, clientH: el.clientHeight,
                 overflowX: el.scrollWidth > el.clientWidth, overflowY: el.scrollHeight > el.clientHeight }; };
      const pages = [...document.querySelectorAll(".pf-page")].map((p, i) => {
        const b = p.getBoundingClientRect();
        return { i, x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height),
                 textLen: (p.innerText || "").length,
                 childCount: p.querySelectorAll("*").length };
      });
      // 中心点元素遮挡检测
      const vp = { cx: 720, cy: 450 };
      const atCenter = document.elementFromPoint(vp.cx, vp.cy);
      const rightPage = pages.filter(p => p.x >= 720).sort((a, b) => a.y - b.y)[0];
      const atRight = rightPage ? document.elementFromPoint(rightPage.x + rightPage.w / 2, rightPage.y + rightPage.h / 2) : null;
      return { pages, floatTitle: g(".ai-float-title"), rightMid: g(".ai-right-mid"), leftMid: g(".ai-left-mid"),
               videoBox: g(".ai-video"), centerTopEl: atCenter ? `${atCenter.tagName}.${(atCenter.className + "").slice(0, 40)}` : null,
               rightPageTopEl: atRight ? `${atRight.tagName}.${(atRight.className + "").slice(0, 40)}` : null };
    });
    // 局部截图
    for (const sel of [".ai-float-title", ".ai-video", ".m1-page, .pf-page"]) {
      try { const el = page.locator(sel).first(); if (await el.count()) await el.screenshot({ path: `${EV}/ai-crop-${sel.replace(/[^a-z-]/gi, "")}.png` }); } catch {}
    }
    const pgs = page.locator(".pf-page");
    for (let i = 0; i < Math.min(4, await pgs.count()); i++) {
      try { await pgs.nth(i).screenshot({ path: `${EV}/ai-page-${i}.png` }); } catch {}
    }
    // 翻页测试：点右页
    try {
      const before = await page.locator(".pf-page").count();
      await page.mouse.click(1080, 450); await page.waitForTimeout(1600);
      const afterText = await page.locator("body").innerText().catch(() => "");
      R.ai.flipTest = { pagesBefore: before, textAfterFlip: afterText.replace(/\s+/g, " ").slice(0, 100) };
      await page.screenshot({ path: `${EV}/view-ai-afterflip.png` });
    } catch (e) { R.ai.flipTest = { error: e.message.slice(0, 120) }; }
    await page.close();
  }

  /* ---------- M1 交互链路 ---------- */
  {
    const { page, errors, failed } = await newTab(browser, "http://localhost:3000/?view=m1", "m1-deep");
    await page.screenshot({ path: `${EV}/m1-0-closed.png` });
    try {
      await page.mouse.click(720, 450); await page.waitForTimeout(2800); // 开书动画
      await page.screenshot({ path: `${EV}/m1-1-opened.png` });
      const body = await page.locator("body").innerText().catch(() => "");
      R.m1 = { openedText: body.replace(/\s+/g, " ").slice(0, 150), consoleErrors: errors.slice(0, 8) };
      // 翻页
      const btn = page.locator(".m1-flip-ui button").nth(1);
      if (await btn.count()) { await btn.click(); await page.waitForTimeout(1800); await page.screenshot({ path: `${EV}/m1-2-flipped.png` }); R.m1.flip = "clicked"; }
      // 魔法照片视频
      R.m1.videos = await page.evaluate(() => [...document.querySelectorAll("video")].map(v => ({
        src: (v.currentSrc || "").slice(-40), readyState: v.readyState, w: v.videoWidth, h: v.videoHeight })));
    } catch (e) { R.m1 = { error: e.message.slice(0, 200) }; }
    await page.close();
  }

  await browser.close();
  fs.writeFileSync(`${EV}/baseline-data.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify({ views: Object.fromEntries(Object.entries(R.views).map(([k, v]) => [k, { textLen: v.textLength, errs: v.consoleErrors?.length, fail: v.failedRequests?.length, err: v.error }])),
    ai: { title: R.ai.titleFloat, copyNew: R.ai.copyNew, videos: R.ai.videos?.length, pages: R.ai.dom?.pages?.length, overflowRight: R.ai.dom?.rightMid?.overflowY, centerEl: R.ai.dom?.centerTopEl, rightEl: R.ai.dom?.rightPageTopEl },
    m1: { videos: R.m1.videos?.length, flip: R.m1.flip } }, null, 1));
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
