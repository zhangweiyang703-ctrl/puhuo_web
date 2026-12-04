const { chromium } = require("playwright");
const fs = require("fs");
const EV = "E:/puhuowork/two/docs/casebook-v4/evidence";
const R = { network: {}, console: [] };
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const failed = [], resources = [];
  page.on("pageerror", e => R.console.push("PAGEERROR: " + e.message.slice(0, 100)));
  page.on("console", m => { if (m.type() === "error") R.console.push("CONSOLE: " + m.text().slice(0, 100)); });
  page.on("requestfailed", r => failed.push(`${r.url().slice(-60)} :: ${r.failure()?.errorText}`));
  page.on("response", r => { if (r.url().includes("/assets/")) resources.push(`${r.status()} ${r.url().split("/").pop()}`); });

  await page.goto("http://localhost:3000/?view=cases-v4", { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(8000);
  R.coverState = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/01-cover.png` });
  await page.mouse.move(720, 450); await page.waitForTimeout(600);
  R.hoverState = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.mouse.click(720, 450); await page.waitForTimeout(2100);
  R.openState = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/04-opened.png` });

  const t1 = await page.evaluate(() => document.querySelector(".v4pg video")?.currentTime ?? -1);
  await page.waitForTimeout(2000);
  const t2 = await page.evaluate(() => document.querySelector(".v4pg video")?.currentTime ?? -1);
  const pausedMid = await page.evaluate(() => document.querySelector(".v4pg video")?.paused);
  R.video = { t1: +t1.toFixed(2), t2: +t2.toFixed(2), moving: t2 > t1 + 0.5, playingMid: !pausedMid };
  await page.screenshot({ path: `${EV}/05-service-video.png` });

  await page.keyboard.press("ArrowRight"); await page.waitForTimeout(300);
  await page.screenshot({ path: `${EV}/06a-turning.png` });
  await page.waitForTimeout(1300);
  R.afterTurn = await page.evaluate(() => ({
    state: document.querySelector(".v4stage")?.getAttribute("data-state"),
    title: document.body.innerText.includes("持续生长"),
    anyPlayingVideo: [...document.querySelectorAll(".v4pg video")].some(v => !v.paused),
  }));
  await page.screenshot({ path: `${EV}/06-after-turn.png` });
  await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(1500);
  R.backTurn = await page.evaluate(() => document.body.innerText.includes("让每一次对话"));
  await page.keyboard.press("Escape"); await page.waitForTimeout(1000);
  R.closedState = await page.evaluate(() => document.querySelector(".v4stage")?.getAttribute("data-state"));
  await page.screenshot({ path: `${EV}/07-closed-back.png` });

  R.network = { assetRequests: resources, failedRequests: failed.slice(0, 8), consoleErrors: R.console.slice(0, 8) };
  delete R.console;
  await browser.close();
  fs.writeFileSync(`${EV}/v4-acceptance-full.json`, JSON.stringify(R, null, 2), "utf-8");
  console.log(JSON.stringify(R, null, 1));
})().catch(e => { console.error("FATAL", e.message.slice(0, 200)); process.exit(1); });
