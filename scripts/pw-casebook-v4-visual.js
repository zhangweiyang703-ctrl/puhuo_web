const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const evidenceDir = path.resolve(process.env.V4_EVIDENCE || "docs/casebook-v4/evidence");
fs.mkdirSync(evidenceDir, { recursive: true });

const result = {
  generatedAt: new Date().toISOString(),
  viewport: { width: 1440, height: 900 },
  states: {},
  video: {},
  network: { assets: [], failed: [] },
  consoleErrors: [],
  pageErrors: [],
};

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });

  page.on("console", (message) => {
    if (message.type() === "error") result.consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => result.pageErrors.push(error.message));
  page.on("response", (response) => {
    const url = response.url();
    if (url.includes("/assets/") || url.includes("/_next/static/")) {
      result.network.assets.push(`${response.status()} ${url.split("/").pop()}`);
    }
  });
  page.on("requestfailed", (request) => {
    result.network.failed.push(`${request.url()} :: ${request.failure()?.errorText}`);
  });

  await page.goto("http://localhost:3000/?view=cases-v4", { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(6500);
  result.states.cover = await page.getAttribute(".v4stage", "data-state");
  await page.screenshot({ path: path.join(evidenceDir, "01-cover.png") });

  await page.mouse.move(720, 450);
  await page.waitForTimeout(700);
  result.states.hover = await page.getAttribute(".v4stage", "data-state");
  await page.screenshot({ path: path.join(evidenceDir, "02-hover.png") });

  await page.mouse.click(720, 450);
  await page.waitForTimeout(270);
  result.states.focused = await page.getAttribute(".v4stage", "data-state");
  await page.screenshot({ path: path.join(evidenceDir, "03-focused.png") });

  await page.waitForTimeout(520);
  result.states.opening = await page.getAttribute(".v4stage", "data-state");
  await page.screenshot({ path: path.join(evidenceDir, "04-opening.png") });

  await page.waitForTimeout(1900);
  result.states.opened = await page.getAttribute(".v4stage", "data-state");
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(evidenceDir, "05-service-video.png"), animations: "disabled" });

  result.stage = await page.evaluate(() => window.__V4_STAGE__);
  result.video.first = await page.evaluate(() => window.__V4_CASE_VIDEO__);
  const firstFrame = await page.evaluate(() => {
    const canvas = document.querySelector(".v4-webgl");
    if (!(canvas instanceof HTMLCanvasElement)) return null;
    const sample = document.createElement("canvas");
    sample.width = 96;
    sample.height = 60;
    const context = sample.getContext("2d");
    if (!context) return null;
    context.drawImage(canvas, 0, 0, sample.width, sample.height);
    return sample.toDataURL("image/png");
  });
  result.video.canvasSignatureFirst = crypto.createHash("sha1").update(firstFrame).digest("hex");
  await page.waitForTimeout(2100);
  result.video.second = await page.evaluate(() => window.__V4_CASE_VIDEO__);
  const secondFrame = await page.evaluate(() => {
    const canvas = document.querySelector(".v4-webgl");
    if (!(canvas instanceof HTMLCanvasElement)) return null;
    const sample = document.createElement("canvas");
    sample.width = 96;
    sample.height = 60;
    const context = sample.getContext("2d");
    if (!context) return null;
    context.drawImage(canvas, 0, 0, sample.width, sample.height);
    return sample.toDataURL("image/png");
  });
  result.video.canvasSignatureSecond = crypto.createHash("sha1").update(secondFrame).digest("hex");
  result.video.timeAdvanced =
    Number(result.video.second?.currentTime) > Number(result.video.first?.currentTime) + 0.5;
  result.video.playing = result.video.second?.paused === false;
  result.video.renderFramesChanged = result.video.canvasSignatureFirst !== result.video.canvasSignatureSecond;
  await page.screenshot({ path: path.join(evidenceDir, "06-video-playing.png") });

  result.dom = await page.evaluate(() => ({
    webglCanvas: Boolean(document.querySelector(".v4-webgl")),
    css3dLayer: Boolean(document.querySelector(".v4-css3d")),
    overlay: Boolean(document.querySelector(".v4-overlay-content")),
    playingVideos: [...document.querySelectorAll("video")].filter((video) => !video.paused).length,
    loadedVideoElements: document.querySelectorAll("video").length,
    caseSourceIsHidden: (() => {
      const video = document.querySelector(".v4-source-video");
      return video ? Number(getComputedStyle(video).opacity) < 0.01 : false;
    })(),
    forbiddenText: /LOADING|PENDING|VIDEO ERROR|待批量|占位/.test(document.body.innerText),
  }));

  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(330);
  result.states.closing = await page.getAttribute(".v4stage", "data-state");
  result.video.pauseOnTurn = await page.evaluate(() => window.__V4_CASE_VIDEO__);
  await page.screenshot({ path: path.join(evidenceDir, "07-page-turn-closing.png") });

  await page.waitForTimeout(1250);
  result.states.closedAfterTurn = await page.getAttribute(".v4stage", "data-state");
  result.video.released = await page.evaluate(() => ({
    sourceElementCount: document.querySelectorAll(".v4-source-video").length,
    metric: window.__V4_CASE_VIDEO__ || null,
  }));
  result.ambientAfterClose = await page.evaluate(() => {
    const video = document.querySelector(".v4-cover video");
    return video ? { paused: video.paused, currentTime: video.currentTime } : null;
  });
  await page.screenshot({ path: path.join(evidenceDir, "08-closed-after-turn.png") });

  await page.mouse.click(720, 450);
  await page.waitForTimeout(2300);
  result.states.reopened = await page.getAttribute(".v4stage", "data-state");
  await page.waitForTimeout(700);
  result.video.resumedFirst = await page.evaluate(() => window.__V4_CASE_VIDEO__);
  await page.waitForTimeout(1700);
  result.video.resumedSecond = await page.evaluate(() => window.__V4_CASE_VIDEO__);
  result.video.resumeSucceeded =
    result.video.resumedSecond?.paused === false &&
    Number(result.video.resumedSecond?.currentTime) > Number(result.video.resumedFirst?.currentTime);
  await page.screenshot({ path: path.join(evidenceDir, "09-reopened-and-resumed.png") });

  fs.writeFileSync(path.join(evidenceDir, "v4-visual-acceptance.json"), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
