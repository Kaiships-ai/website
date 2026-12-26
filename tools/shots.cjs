// node shots.cjs <base url> <out dir>: every size, light and dark, one screen at a time.
const { chromium, open } = require("./lib.cjs");
const fs = require("fs");
(async () => {
  const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  await Promise.all([[390, 844], [390, 664], [360, 640], [1280, 800]].flatMap((z) => [[...z, false], [...z, true]]).map(async ([w, h, dark]) => {
    const { ctx, page } = await open(b, base, { w, h, dark });
    await page.waitForTimeout(1500);
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    const info = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth - innerWidth, video: document.querySelector("#top video")?.error?.message, ct: document.querySelector("#top video")?.currentTime }));
    console.log(w, h, dark ? "dark" : "light", "height", H, "screens", (H / h).toFixed(1), JSON.stringify(info));
    let i = 0;
    for (let y = 0; y < H; y += h - 60) { await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y); await page.waitForTimeout(700); await page.screenshot({ path: `${out}/${w}x${h}-${dark ? "d" : "l"}-${String(i++).padStart(2, "0")}.png` }); }
    await ctx.close();
  }));
  await b.close();
})();
