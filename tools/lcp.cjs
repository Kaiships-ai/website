// node lcp.cjs <main url> <branch url> [runs]: largest paint with its element, and when the hero poster arrived.
const { chromium, open } = require("./lib.cjs");
(async () => {
  const bases = process.argv.slice(2, 4), N = +(process.argv[4] || 9), res = [[], []]; const b = await chromium.launch();
  const init = () => { window.__l = []; window.__pic = 0;
    new MutationObserver((_, o) => { const i = document.querySelector("#top img"); if (i) { i.setAttribute("elementtiming", "pic"); o.disconnect(); } }).observe(document, { childList: true, subtree: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__pic ||= Math.round(e.startTime); }).observe({ type: "element", buffered: true }); new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__l.push({ t: Math.round(e.startTime), el: e.element?.tagName, size: e.size }); }).observe({ type: "largest-contentful-paint", buffered: true }); };
  for (let i = 0; i < N; i++) for (const k of i % 2 ? [1, 0] : [0, 1]) {
    const { ctx, page } = await open(b, bases[k], { init, path: "/terms" }); const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable"); await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 100, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.goto(bases[k] + "/?utm_source=self-test"); await page.waitForTimeout(1200);
    res[k].push(await page.evaluate(() => ({ l: window.__l, pic: window.__pic, poster: Math.round(performance.getEntriesByType("resource").find((r) => /monday-hero.*webp/.test(r.name))?.responseEnd) }))); await ctx.close();
  }
  const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
  ["main", "branch"].forEach((n, k) => { const r = res[k]; console.log(n, "LCP median", med(r.map((x) => x.l.at(-1).t)), "all", r.map((x) => x.l.at(-1).t).join(" "), "| hero picture painted, median", med(r.map((x) => x.pic)), "all", r.map((x) => x.pic).join(" "), "|", r.map((x) => x.l.map((e) => `${e.el}:${e.size}@${e.t}`).join(">")).join("  ")); });
  await b.close();
})();
