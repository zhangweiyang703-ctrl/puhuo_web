const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", e => errors.push("PAGEERROR: " + e.message.slice(0, 150)));
  page.on("console", m => { if (m.type() === "error") errors.push("CONSOLE: " + m.text().slice(0, 150)); });
  await page.goto("http://localhost:3000/?view=ai", { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(7000);
  const tree = await page.evaluate(() => {
    function dump(el, depth = 0, out = []) {
      if (depth > 4 || !el) return out;
      const kids = [...el.children];
      out.push(`${"  ".repeat(depth)}<${el.tagName.toLowerCase()} class="${(el.className + "").slice(0, 50)}" text=${(el.innerText || "").replace(/\s+/g, " ").length}ch kids=${kids.length} box=${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)} disp=${getComputedStyle(el).display}`);
      for (const k of kids.slice(0, 8)) dump(k, depth + 1, out);
      return out;
    }
    const wrap = document.querySelector(".ai-flip-wrap");
    return wrap ? dump(wrap) : [".ai-flip-wrap NOT FOUND"];
  });
  console.log(tree.join("\n"));
  console.log("\nERRORS:", errors.length ? errors.join("\n") : "none");
  const vids = await page.evaluate(() => [...document.querySelectorAll("video")].map(v => ({ src: v.src.slice(-50), rs: v.readyState })));
  console.log("VIDEOS anywhere in DOM:", JSON.stringify(vids));
  await page.locator(".ai-flip-wrap").first().screenshot({ path: "E:/puhuowork/two/docs/audit/evidence/ai-flipwrap.png" });
  await browser.close();
})().catch(e => { console.error("FATAL", e.message); process.exit(1); });
