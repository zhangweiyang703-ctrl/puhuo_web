const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const views = ["book", "m1", "cases-v2", "cases-v3", "cases-v4"];
const result = {};

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  for (const view of views) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    const response = await page.goto(`http://localhost:3000/?view=${view}`, {
      waitUntil: "load",
      timeout: 60000,
    });
    await page.waitForTimeout(2500);
    result[view] = {
      status: response?.status(),
      bodyLength: (await page.locator("body").innerText()).length,
      applicationError: (await page.locator("body").innerText()).includes("Application error"),
      errors: errors.slice(0, 5),
    };
    await page.close();
  }
  await browser.close();

  const output = path.resolve("docs/casebook-v4/evidence/route-regression.json");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
