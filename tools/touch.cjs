// node touch.cjs <main url> <branch url>: a finger on the style gallery, and the price card's reading order.
const { chromium, open } = require("./lib.cjs");
const [A, B] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const drag = async (dx, dy) => {
    const { page, ctx } = await open(b, B);
    await page.waitForTimeout(800);
    await page.evaluate(() => document.querySelector("#styles ul").scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(1000);
    const c = await ctx.newCDPSession(page);
    const st = () => page.evaluate(() => [document.querySelector("#styles li[data-active]").innerText, "loop " + document.querySelector("#styles li video")?.loop, Math.round(document.querySelector("#styles ul").scrollLeft), Math.round(scrollY)].join(" | "));
    const l = [await st()];
    await c.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 250, y: 350 }] });
    for (let i = 1; i <= 12; i++) {
      await c.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 250 + (dx * i) / 12, y: 350 + (dy * i) / 12 }] });
      await page.waitForTimeout(16);
    }
    await c.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.waitForTimeout(900); l.push(await st());
    await page.waitForTimeout(6000); l.push(await st());
    console.log("drag", dx, dy, l);
  };
  const card = async (n, base) => {
    const { page } = await open(b, base);
    console.log(n, await page.evaluate(() => {
      const q = (s) => document.querySelector(s).getBoundingClientRect();
      const btn = q("#pricing [data-buy]"), last = [...document.querySelectorAll("#pricing ul li")].at(-1).getBoundingClientRect();
      return { nameToButtonBottom: Math.round(btn.bottom - q("#pricing h3").top), lastItemBelowButtonTop: Math.round(last.bottom - btn.top), page: document.documentElement.scrollHeight };
    }));
  };
  await Promise.all([drag(-200, 0), drag(0, -60), card("main", A), card("branch", B)]);
  await b.close();
})();
