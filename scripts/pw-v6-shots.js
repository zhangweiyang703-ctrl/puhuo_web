const { chromium } = require("playwright");
const EV = "E:/puhuowork/two/docs/final-preview";
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/?view=m1", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(6000);
  await page.mouse.click(720, 450); await page.waitForTimeout(3000);
  const names = ["00-cover-toc", "ch1-brand", "ch2-service", "ch3-growth", "ch4-drama", "ch5-case1", "ch6-case2", "ch7-case3"];
  const videoReport = [];
  for (let n = 0; n < 8; n++) {
    if (n > 0) { await page.locator(".pf-hotzone-r").click(); await page.waitForTimeout(1700); }
    await page.locator(".m1-book-open").first().screenshot({ path: `${EV}/${names[n]}.png` });
    if (n === 4) { // 漫剧页
      videoReport.push(await page.evaluate(() => [...document.querySelectorAll("video")].filter(v => v.getBoundingClientRect().width > 10).map(v => ({ src: v.currentSrc.slice(-22), rs: v.readyState }))));
    }
  }
  console.log(JSON.stringify({ shots: names, dramaPageVideos: videoReport[0] }));
  await browser.close();
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
