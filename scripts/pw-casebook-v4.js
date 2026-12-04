const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/casebook-v4/evidence";
fs.mkdirSync(EV, { recursive: true });
const R = {};
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on("pageerror", e => errs.push(e.message.slice(0, 100)));
  await page.goto("http://localhost:3000/?view=cases-v4", { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(8000);

  // M1 封面
  R.cover = await page.evaluate(() => ({
    state: document.querySelector(".v4stage")?.getAttribute("data-state"),
    title: document.body.innerText.includes("把 AI 火种"),
    video: !!document.querySelector(".v4-cover video"),
  }));
  await page.screenshot({ path: `${EV}/01-cover.png` });

  // M1 悬停
  await page.mouse.move(720, 450); await page.waitForTimeout(800);
  R.hover = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/02-hover.png` });

  // M1 聚焦+开书
  await page.mouse.click(720, 450);
  await page.waitForTimeout(700);
  R.focused = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/03-focused.png` });
  await page.waitForTimeout(1400);
  R.opened = await page.evaluate(() => ({
    state: document.querySelector(".v4stage")?.getAttribute("data-state"),
    shellCanvas: !!document.querySelector(".v4-shell canvas"),
    pages: document.querySelectorAll(".v4pg").length,
    title: document.body.innerText.includes("让每一次对话"),
  }));
  await page.screenshot({ path: `${EV}/04-opened.png` });

  // M2 视频播放
  await page.waitForTimeout(1500);
  const t1 = await page.evaluate(() => { const v = document.querySelector(".v4pg video"); return v ? v.currentTime : -1; });
  await page.waitForTimeout(2000);
  const t2 = await page.evaluate(() => { const v = document.querySelector(".v4pg video"); return v ? v.currentTime : -1; });
  R.video = { t1: +t1.toFixed(2), t2: +t2.toFixed(2), moving: t2 > t1 + 0.5, paused: await page.evaluate(() => document.querySelector(".v4pg video")?.paused) };
  await page.screenshot({ path: `${EV}/05-service-video.png` });

  // M3 翻页（键盘）
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(1400);
  R.afterTurn = await page.evaluate(() => ({
    state: document.querySelector(".v4stage")?.getAttribute("data-state"),
    title: document.body.innerText.includes("持续生长"),
    videoGone: !document.querySelector(".v4pg video") || document.querySelectorAll(".v4pg video").length === 0,
  }));
  await page.screenshot({ path: `${EV}/06-after-turn.png` });

  // M3 回翻 + Esc 合书
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(1500);
  R.backTurn = await page.evaluate(() => document.body.innerText.includes("让每一次对话"));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(1000);
  R.closed = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/07-closed-back.png` });

  R.pageErrors = errs.slice(0, 5);
  await browser.close();
  fs.writeFileSync(`${EV}/v4-acceptance.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message.slice(0, 200)); process.exit(1); });
