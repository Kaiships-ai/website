// node perf.cjs <main url> <branch url>: LCP, layout shift, scroll frames, 3 runs each, alternating, median.
const { chromium, open } = require("./lib.cjs");
(async () => {
  const bases = process.argv.slice(2), names = ["main", "branch"], res = [[], []]; const b = await chromium.launch();
  const init = () => { window.__cls = 0; window.__lcp = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true }); };
  await (await open(b, bases[0])).ctx.close(); await (await open(b, bases[1])).ctx.close(); // warm both
  for (let i = 0; i < 3; i++) for (const k of [0, 1]) {
    const { ctx, page } = await open(b, bases[k], { init, path: "/terms" });
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable"); await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 100, downloadThroughput: 4e6 / 8, uploadThroughput: 1e6 / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.goto(bases[k] + "/?utm_source=self-test"); await page.waitForTimeout(2000);
    const lcp = await page.evaluate(() => window.__lcp);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    const f = await page.evaluate(() => new Promise((done) => { const t = []; let last = performance.now(); const end = document.documentElement.scrollHeight - innerHeight; const step = (now) => { t.push(now - last); last = now; scrollBy({ top: 24, behavior: "instant" }); if (scrollY < end - 2) requestAnimationFrame(step); else { t.sort((a, b) => a - b); done({ p50: t[t.length >> 1], p95: t[Math.floor(t.length * 0.95)] }); } }; requestAnimationFrame(step); }));
    res[k].push({ lcp, cls: await page.evaluate(() => window.__cls), ...f }); await ctx.close();
  }
  const med = (a) => a.sort((x, y) => x - y)[1];
  for (const k of [0, 1]) { console.log(names[k], "runs", JSON.stringify(res[k])); console.log(names[k], "median", Object.fromEntries(["lcp", "cls", "p50", "p95"].map((m) => [m, +med(res[k].map((r) => r[m])).toFixed(4)]))); }
  await b.close();
})();
