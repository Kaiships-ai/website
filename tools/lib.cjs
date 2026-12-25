// Shared by every script: a browser that can never reach checkout or analytics.
const { chromium } = require("playwright");
const BLOCK = [/^https?:\/\/([^/]*\.)?polar\.sh\//, /kstats-kaiships/, /_vercel\/(insights|speed-insights)/, /va\.vercel-scripts/];
const UTM = "?utm_source=self-test&utm_medium=social&utm_campaign=daily";
async function open(browser, base, opt = {}) {
  const { w = 390, h = 664, dark = false, reduce = false, dpr = 1, mobile = w < 900, path = "/" + UTM } = opt;
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile,
    colorScheme: dark ? "dark" : "light", reducedMotion: reduce ? "reduce" : "no-preference",
  });
  const blocked = [];
  await ctx.route((u) => BLOCK.some((r) => r.test(u.href)), (r) => { blocked.push(r.request().url()); return r.abort(); });
  // Anything else off this machine is refused too.
  await ctx.route((u) => !/^(localhost|127\.)/.test(u.hostname) && !BLOCK.some((r) => r.test(u.href)) && u.protocol.startsWith("http"), (r) => r.abort());
  const page = await ctx.newPage();
  if (opt.init) await page.addInitScript(opt.init);
  await page.goto(base + path, { waitUntil: "load" });
  return { ctx, page, blocked };
}
module.exports = { chromium, open, UTM };
