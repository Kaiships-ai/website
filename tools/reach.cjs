// node reach.cjs <url...>: 390x664 and 360x640, how much of the page has no buy button on screen, and where.
const { chromium, open } = require(process.env.LIB || "./lib.cjs");
(async () => { const b = await chromium.launch();
 for (const base of process.argv.slice(2)) await Promise.all([[390,664],[360,640]].map(async ([w,h]) => { const { ctx, page } = await open(b, base, { w, h });
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight); const gaps = []; let n = 0;
  for (let y = 0; y <= H; y += 60) { await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await page.waitForTimeout(330); n++;
   const ok = await page.evaluate(() => [...document.querySelectorAll("a[data-buy],a[data-umami-event-spot]")].some((a) => { const r = a.getBoundingClientRect(); if (!r.width) return false; const x = r.left + r.width/2, y = r.top + r.height/2; if (y < 0 || y > innerHeight) return false; const e = document.elementFromPoint(x, y); return e && (e === a || a.contains(e)); }));
   if (!ok) gaps.push(y); }
  console.log(base, w+"x"+h, "no buy button on", Math.round(100*gaps.length/n)+"%", "of positions:", gaps.join(",")); await ctx.close(); }));
 await b.close(); })();
