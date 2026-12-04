const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/handoff/casebook-v3-evidence";
const R = { viewports: {}, video: {}, console: [] };
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });

  for (const [name, vp] of Object.entries({ "448x701": { width: 448, height: 701 }, "1365x900": { width: 1365, height: 900 }, "1920x1080": { width: 1920, height: 1080 } })) {
    const page = await browser.newPage({ viewport: vp });
    const errs = [];
    page.on("pageerror", e => errs.push(e.message.slice(0, 100)));
    page.on("console", m => { if (m.type() === "error") R.console.push(`[${name}] ${m.text().slice(0, 100)}`); });
    await page.goto("http://localhost:3000/?view=cases-v3", { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(8000);
    const cover = await page.evaluate(() => {
      const canvas = document.querySelector(".puhuo-three-canvas");
      const btn = document.querySelector(".puhuo-three-stage__open");
      const pix = canvas ? canvas.getContext("webgl2") : null;
      return { canvas: !!canvas, btn: !!btn && btn.innerText.includes("打开"), scene: !!canvas && canvas.width > 50 };
    });
    await page.screenshot({ path: `${EV}/${name}-1-cover.png` });
    // 开书
    await page.evaluate(() => document.querySelector(".puhuo-three-stage__open")?.click());
    await page.waitForTimeout(3200);
    const opened = await page.evaluate(() => {
      const v = document.querySelector(".cb-page video");
      const title = document.body.innerText.includes("让每一次对话");
      return { title, video: !!v, rs: v ? v.readyState : 0, paused: v ? v.paused : null };
    });
    await page.screenshot({ path: `${EV}/${name}-2-open.png` });
    R.viewports[name] = { cover, opened, pageErrors: errs };
    await page.close();
  }

  // 视频播放细节（桌面视口复测：currentTime 增长）
  {
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
    await page.goto("http://localhost:3000/?view=cases-v3", { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(7000);
    await page.evaluate(() => document.querySelector(".puhuo-three-stage__open")?.click());
    await page.waitForTimeout(2500);
    const t1 = await page.evaluate(() => document.querySelector(".cb-page video")?.currentTime ?? -1);
    await page.waitForTimeout(2200);
    const t2 = await page.evaluate(() => document.querySelector(".cb-page video")?.currentTime ?? -1);
    R.video = { t1: +t1.toFixed(2), t2: +t2.toFixed(2), moving: t2 > t1 + 0.5 };
    const http = await page.evaluate(async () => { const r = await fetch("/assets/case-videos/ai-service-left.mp4", { method: "HEAD" }); return r.status; });
    R.video.httpStatus = http;
    await page.close();
  }

  // 无 WebGL 降级
  {
    const ctx = await browser.newContext({ viewport: { width: 1365, height: 900 } });
    await ctx.addInitScript(() => { const f = () => null; window.WebGLRenderingContext = f; window.WebGL2RenderingContext = f; HTMLCanvasElement.prototype.getContext = () => null; });
    const page = await ctx.newPage();
    await page.goto("http://localhost:3000/?view=cases-v3", { waitUntil: "load", timeout: 90000 });
    await page.waitForTimeout(6000);
    R.noWebgl = await page.evaluate(() => ({ fallback: document.body.innerText.includes("WebGL") || document.body.innerText.includes("纯网页"), hasCanvas: !!document.querySelector(".puhuo-three-canvas") }));
    await page.screenshot({ path: `${EV}/no-webgl-fallback.png` });
    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync(`${EV}/v3-acceptance.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message.slice(0, 200)); process.exit(1); });
