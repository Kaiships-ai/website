// node check.cjs <main url> <branch url>: buy links, first screen, overflow, reduced motion, other pages.
const { chromium, open } = require("./lib.cjs");
(async () => {
  const [A, B] = process.argv.slice(2); const b = await chromium.launch(); let bad = 0;
  const ok = (c, m) => { if (!c) bad++; console.log(c ? "ok  " : "FAIL", m); };
  const buys = async (base) => {
    const out = {};
    await Promise.all(["hero", "bar", "pricing", "final", "nav"].map(async (spot) => {
      const { ctx, page, blocked } = await open(b, base, spot === "nav" ? { w: 1280, h: 800 } : {});
      const el = page.locator(`a[data-umami-event="buy-click"][data-umami-event-spot="${spot}"]`);
      if (spot === "bar") { await page.evaluate(() => document.querySelector("#numbers").scrollIntoView({ behavior: "instant" })); await page.waitForTimeout(800); }
      else await el.scrollIntoViewIfNeeded();
      const buy = page.waitForEvent("requestfailed", { predicate: (r) => /polar\.sh/.test(r.url()), timeout: 8000 }).catch(() => {});
      if (spot === "nav") await el.click({ noWaitAfter: true }); else await el.tap({ noWaitAfter: true });
      await buy;
      out[spot] = [...new Set(blocked.filter((u) => /polar\.sh/.test(u)))].join(" ");
      await ctx.close();
    }));
    return out;
  };
  const [ma, br] = await Promise.all([buys(A), buys(B)]);
  for (const k in ma) ok(ma[k] && ma[k] === br[k] && /utm_source=self-test/.test(br[k]) && /utm_medium=social/.test(br[k]) && /utm_campaign=daily/.test(br[k]), `buy ${k}: ${br[k]}`);
  for (const [n, base] of [["main", A], ["branch", B]]) {
    const { ctx, page } = await open(b, base); await page.waitForTimeout(1500);
    const r = await page.evaluate(() => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; }; return { video: q("#top video"), buy: q("#top [data-buy]") }; });
    ok(r.video.top >= 0 && r.video.bottom <= 664 && r.buy.bottom <= 664, `${n} 390x664 first screen ${JSON.stringify(r)}`); await ctx.close();
  }
  await Promise.all([[320, 568], [360, 640], [375, 667], [390, 664], [390, 844], [412, 720], [600, 700], [1280, 800]].map(async ([w, h]) => {
    const { ctx, page } = await open(b, B, { w, h }); await page.waitForTimeout(600);
    const r = await page.evaluate(() => { scrollTo(9999, 0); const q = (s) => document.querySelector(s).getBoundingClientRect(); const c = q("#top code").right, v = q("#top video"); return { x: scrollX, over: document.documentElement.scrollWidth - innerWidth, right: Math.round(v.right), left: Math.round(q("#top code").left), buy: Math.round(q("#top [data-buy]").bottom), video: `${Math.round(v.width)}x${Math.round(v.height)}` }; });
    ok(r.x === 0 && r.over <= 0 && r.right <= w && r.left >= 0, `${w}x${h} no sideways scroll ${JSON.stringify(r)}`); await ctx.close();
  }));
  { const { ctx, page } = await open(b, B, { reduce: true }); let played = 0;
    for (let i = 0; i < 9; i++) { await page.waitForTimeout(500); played += await page.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).length); await page.evaluate(() => scrollBy({ top: 600, behavior: "instant" })); }
    ok(played === 0, `reduced motion: ${played} videos playing`); await ctx.close(); }
  for (const p of ["/terms", "/privacy", "/blog"]) { const r = await fetch(B + p); ok(r.status === 200, `${p} ${r.status}`); }
  await b.close(); console.log(bad ? `${bad} FAILED` : "ALL OK");
})();
