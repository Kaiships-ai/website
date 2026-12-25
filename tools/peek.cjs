// node peek.cjs <base url> <out dir>: the hero, gallery and price card at each size.
const { chromium, open } = require("./lib.cjs"); const fs = require("fs");
(async () => { const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch();
 await Promise.all([[390,664,0],[390,664,1],[360,640,0],[390,844,0],[1280,800,0]].map(async ([w,h,d]) => { const { ctx, page } = await open(b, base, { w, h, dark: !!d });
  for (const [n, sel] of [["1hero", null],["2styles","#styles ul"],["3price","#pricing [data-buy]"]]) { if (sel) await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center", behavior: "instant" }), sel); await page.waitForTimeout(1800); await page.screenshot({ path: `${out}/${w}x${h}${d?"d":"l"}-${n}.png` }); } await ctx.close(); }));
 await b.close(); })();
