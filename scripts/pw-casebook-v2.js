const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/handoff/casebook-v2-evidence";
const R = {};
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message.slice(0, 120)));
  await page.goto("http://localhost:3000/?view=cases-v2", { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(9000);
  R.cover = await page.evaluate(() => ({ closed: !!document.querySelector(".cbk-book-closed"), title: document.body.innerText.includes("把 AI 火种") }));
  await page.screenshot({ path: `${EV}/01-cover.png` });
  await page.mouse.move(720, 450); await page.waitForTimeout(800);
  R.hover = await page.evaluate(() => document.querySelector(".cbk-book-closed")?.className.includes("is-hover"));
  await page.mouse.click(720, 450); await page.waitForTimeout(3500);
  R.opened = await page.evaluate(() => ({ stf: document.querySelectorAll(".stf__item").length, bigTitle: document.body.innerText.includes("让每一次对话") }));
  await page.screenshot({ path: `${EV}/03-opened-spread1.png` });
  const v1 = await page.evaluate(() => { const v = document.querySelector(".cb-page video"); return v ? { rs: v.readyState, t: v.currentTime, w: v.videoWidth } : null; });
  await page.waitForTimeout(2200);
  const v2 = await page.evaluate(() => { const v = document.querySelector(".cb-page video"); return v ? { t: v.currentTime } : null; });
  R.video = v1 && v2 ? { readyState: v1.rs, width: v1.w, moving: v2.t > v1.t + 0.5, t0: +v1.t.toFixed(2), t1: +v2.t.toFixed(2) } : "NO VIDEO";
  R.fullBleed = await page.evaluate(() => {
    const v = document.querySelector(".cb-page video"); const p = document.querySelector(".cb-page");
    if (!v || !p) return null;
    const vb = v.getBoundingClientRect(), pb = p.getBoundingClientRect();
    return { videoW: Math.round(vb.width), pageW: Math.round(pb.width), fullBleed: Math.abs(vb.width - pb.width) < 5 };
  });
  // 键盘翻页
  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(2200);
  R.afterFlip = await page.evaluate(() => ({
    counter: (document.querySelector(".m1-flip-ui span")?.textContent || "").trim(),
    allPaused: [...document.querySelectorAll("video")].every(v => v.paused),
    rightMissing: document.body.innerText.includes("VIDEO PENDING"),
    title2: document.body.innerText.includes("服务在发生"),
  }));
  await page.screenshot({ path: `${EV}/04-spread2.png` });
  await page.locator(".cbk-close").click(); await page.waitForTimeout(2200);
  R.closedBack = await page.evaluate(() => !!document.querySelector(".cbk-book-closed"));
  await page.screenshot({ path: `${EV}/05-closed-back.png` });
  R.pageErrors = errors.slice(0, 5);
  await browser.close();
  fs.writeFileSync(`${EV}/acceptance-data.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message.slice(0, 200)); process.exit(1); });
