const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  for (const view of ["ai", "m1"]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(`http://localhost:3000/?view=${view}`, { waitUntil: "load", timeout: 45000 });
    await page.waitForTimeout(7000);
    if (view === "m1") { try { await page.mouse.click(720, 450); await page.waitForTimeout(3000); } catch {} }
    const r = await page.evaluate(() => ({
      stfParent: document.querySelectorAll(".stf__parent").length,
      stfItems: document.querySelectorAll(".stf__item").length,
      aiFlipBook: document.querySelectorAll(".ai-flip-book").length,
      m1FlipBook: document.querySelectorAll(".m1-flip-book").length,
      pfPages: document.querySelectorAll(".pf-page").length,
      stfItemTexts: [...document.querySelectorAll(".stf__item")].slice(0, 3).map(e => (e.innerText || "").replace(/\s+/g, " ").slice(0, 40)),
      firstStfParentSize: (() => { const p = document.querySelector(".stf__parent"); if (!p) return null; const b = p.getBoundingClientRect(); return `${Math.round(b.width)}x${Math.round(b.height)}`; })()
    }));
    console.log(view, JSON.stringify(r, null, 1));
    await page.close();
  }
  await browser.close();
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
