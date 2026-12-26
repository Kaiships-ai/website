// node wait.cjs <branch url> <out dir>: what a tapped buy button shows while the checkout is slow, and that it resets.
const { chromium, open } = require("./lib.cjs"); const fs = require("fs");
(async () => { const [B, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch();
  const st = (p) => p.evaluate(() => document.querySelectorAll("a[data-opening]").length);
  for (const [spot, w] of [["hero", 390], ["bar", 390], ["pricing", 390], ["final", 390], ["nav", 1280]]) {
    const { ctx, page } = await open(b, B, { w, h: w > 900 ? 800 : 664, dpr: 2 }); await page.waitForTimeout(600);
    // A slow checkout, and a statistics server that answers after 2 seconds.
    let asked = 0; const t = { at: 0 };
    await ctx.route(/polar\.sh/, async (r) => { asked++; t.at = Date.now(); await new Promise((k) => setTimeout(k, 2500)); await r.fulfill({ contentType: "text/html", body: "<title>checkout</title>fake checkout" }); });
    // Umami's own behaviour: it holds a link that carries data-umami-event until its server answers (2 s here).
    await page.evaluate(() => { const slow = () => new Promise((k) => setTimeout(k, 2000)); window.umami = { track: slow }; document.addEventListener("click", (e) => { const a = e.target.closest("a[data-umami-event]"); if (a) { e.preventDefault(); slow().then(() => (location.href = a.href)); } }, true); });
    const el = page.locator(`a[data-umami-event-spot="${spot}"]`);
    if (spot === "bar") { await page.evaluate(() => document.querySelector("#numbers").scrollIntoView({ behavior: "instant" })); await page.waitForTimeout(600); } else await el.scrollIntoViewIfNeeded();
    // page.screenshot waits for the navigation, so read the live picture instead.
    const cdp = await ctx.newCDPSession(page); let last = null; cdp.on("Page.screencastFrame", (e) => { last = e.data; cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(() => {}); }); await cdp.send("Page.startScreencast", { format: "jpeg", quality: 90 });
    const size = () => el.evaluate((a) => a.offsetWidth + "x" + a.offsetHeight); const before = await size();
    // The same tap with the navigation cancelled, to read the size while it waits.
    const during = await el.evaluate((a) => { const no = (e) => e.preventDefault(); window.addEventListener("click", no, { once: true }); a.click(); const r = a.offsetWidth + "x" + a.offsetHeight + ("opening" in a.dataset ? " opening" : " NOT MARKED"); window.dispatchEvent(new Event("pageshow")); return r + ("opening" in a.dataset ? " STUCK" : ""); });
    const box = await el.boundingBox(); const t0 = Date.now(); 
    if (w > 900) await page.mouse.click(box.x + 20, box.y + 15); else await page.touchscreen.tap(box.x + 40, box.y + 20);
    await page.waitForTimeout(500); const n = last ? (fs.writeFileSync(`${out}/${spot}.jpg`, Buffer.from(last, "base64")), "shot") : "no shot";
    await page.waitForURL(/polar\.sh/, { timeout: 8000 }); const asked1 = t.at - t0;
    await page.goBack({ waitUntil: "load" }); await page.waitForTimeout(400);
    console.log(spot, n, before, "->", during, "asked after ms", asked1, "requests", asked, "marked after going back", await st(page)); await ctx.close();
  }
  await b.close(); })();
