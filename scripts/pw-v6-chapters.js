const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(6000);
  await page.mouse.click(720, 450); await page.waitForTimeout(3000);
  const words = ["予人以火", "对话即服务", "让增长可被计算", "一页剧本，一部漫剧", "6560", "演示案例", "共同生长"];
  const out = [];
  for (let n = 1; n <= 7; n++) {
    await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1700);
    const body = await page.evaluate(() => document.body.innerText);
    out.push({ spread: n + 1, expect: words[n - 1], hit: body.includes(words[n - 1]) });
  }
  // 视频可见性（当前漫剧页应有 drama-demo）
  const vids = await page.evaluate(() => [...document.querySelectorAll("video")].filter(v => v.getBoundingClientRect().width > 0).map(v => ({ src: v.currentSrc.slice(-25), rs: v.readyState })));
  console.log(JSON.stringify({ out, visibleVideos: vids }, null, 1));
  await browser.close();
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
