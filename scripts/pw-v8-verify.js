const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = process.env.V8_EVIDENCE || "E:/puhuowork/two/docs/final-preview/v8";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const result = { base: BASE, viewport: "1440x900", consoleErrors: [], pageErrors: [], failedRequests: [] };

  page.on("console", msg => { if (msg.type() === "error") result.consoleErrors.push(msg.text()); });
  page.on("pageerror", error => result.pageErrors.push(error.message));
  page.on("requestfailed", req => result.failedRequests.push({ url: req.url(), error: req.failure()?.errorText }));

  await page.goto(`${BASE}/?view=m1`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.locator(".v8-cover-button").waitFor({ timeout: 30000 });
  await page.waitForTimeout(1200);
  result.cover = await page.evaluate(() => ({
    visible: !!document.querySelector(".v8-cover-button"),
    deskVideo: !!document.querySelector(".v8-ambient-video"),
    placeholderLabel: document.body.innerText.includes("PLACEHOLDER")
  }));
  await page.screenshot({ path: path.join(OUT, "01-cover.png") });

  await page.locator(".v8-cover-button").hover();
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT, "02-cover-hover.png") });

  await page.locator(".v8-cover-button").click();
  await page.locator(".v8-open-book").waitFor({ timeout: 20000 });
  await page.waitForFunction(() => document.querySelectorAll(".stf__item").length === 16, null, { timeout: 20000 });
  await page.waitForTimeout(1000);

  result.openBook = await page.evaluate(() => ({
    pageElements: document.querySelectorAll(".stf__item").length,
    editorialPages: document.querySelectorAll(".v8-page").length,
    pageCounter: document.querySelector(".v8-flip-wrap .m1-flip-ui")?.innerText ?? null,
    placeholderLabel: document.body.innerText.includes("PLACEHOLDER")
  }));
  await page.screenshot({ path: path.join(OUT, "03-open-book.png") });

  const next = page.locator(".v8-flip-wrap .m1-flip-ui button").nth(1);
  const prev = page.locator(".v8-flip-wrap .m1-flip-ui button").nth(0);
  const spreads = [];
  let servicePlaying = null;
  let servicePausedAfterLeave = null;

  for (let i = 0; i < 8; i++) {
    await page.waitForTimeout(900);
    const snap = await page.evaluate(() => ({
      counter: document.querySelector(".v8-flip-wrap .m1-flip-ui")?.innerText?.replace(/\s+/g, " ").trim() ?? "",
      activeVideos: [...document.querySelectorAll("video[data-book-video]")].filter(v => !v.paused && !v.ended).length,
      videoCount: document.querySelectorAll("video[data-book-video]").length
    }));
    spreads.push(snap);
    await page.screenshot({ path: path.join(OUT, `spread-${String(i + 1).padStart(2, "0")}.png`) });

    if (i === 2) {
      servicePlaying = await page.evaluate(() => {
        const v = document.querySelector(".v8-page--service video[data-book-video]");
        return v ? { exists: true, readyState: v.readyState, playing: !v.paused && !v.ended } : { exists: false };
      });
    }

    if (i < 7) {
      await next.click();
      await page.waitForTimeout(1000);
      if (i === 2) {
        servicePausedAfterLeave = await page.evaluate(() => {
          const v = document.querySelector(".v8-page--service video[data-book-video]");
          return v ? v.paused : null;
        });
      }
    }
  }
  result.spreads = spreads;
  result.servicePlaying = servicePlaying;
  result.servicePausedAfterLeave = servicePausedAfterLeave;

  const beforePrev = await page.locator(".v8-flip-wrap .m1-flip-ui").innerText();
  await prev.click();
  await page.waitForTimeout(900);
  const afterPrev = await page.locator(".v8-flip-wrap .m1-flip-ui").innerText();
  result.previousButtonWorks = beforePrev !== afterPrev;

  await page.keyboard.press("Escape");
  await page.waitForTimeout(850);
  result.returnToCover = await page.locator(".v8-cover-button").count() === 1;

  result.passed = result.openBook.pageElements === 16
    && result.openBook.editorialPages === 16
    && !result.cover.placeholderLabel
    && !result.openBook.placeholderLabel
    && result.previousButtonWorks
    && result.returnToCover
    && result.pageErrors.length === 0;

  fs.writeFileSync(path.join(OUT, "V8_PLAYWRIGHT_RESULT.json"), JSON.stringify(result, null, 2), "utf8");
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
  if (!result.passed) process.exitCode = 1;
})().catch(error => {
  console.error("V8 verification failed:", error);
  process.exit(1);
});
