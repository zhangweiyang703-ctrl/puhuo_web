const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "load", timeout: 30000 });
  await page.waitForTimeout(3000);
  console.log("title:", await page.title());
  console.log("body text length:", (await page.locator("body").innerText()).length);
  await browser.close();
  console.log("EDGE CHANNEL LAUNCH: SUCCESS");
})().catch(e => { console.error("LAUNCH FAIL:", e.message.split("\n")[0]); process.exit(1); });
