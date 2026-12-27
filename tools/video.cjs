// A scene may tap: "tap": { "sel", "at": seconds, "side": "both" | "new" }. The checkout then hangs, never the real one.
// node video.cjs <main url> <branch url> <scenes.json> <out dir>: before | after MP4 and GIF.
const { chromium, open } = require("./lib.cjs"); const fs = require("fs"); const { execFileSync } = require("child_process");
const [A, B, file] = process.argv.slice(2), out = require("path").resolve(process.argv[5]); const scenes = JSON.parse(fs.readFileSync(file)); const W = 1080, H = 1200, PW = 504, PH = 858, PY = 116;
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a]);
(async () => {
  const b = await chromium.launch(); const tmp = out + "/tmp"; fs.mkdirSync(tmp, { recursive: true });
  const record = async (base, s, dir, isNew) => {
    fs.mkdirSync(dir, { recursive: true }); const { ctx, page } = await open(b, base, { dpr: 2 }); await page.waitForTimeout(700);
    if (s.tap) await ctx.route(/polar\.sh/, () => {}); // never answered: a slow checkout
    const pos = (sel, block) => page.evaluate(([sel, block]) => { if (sel === "top") return 0; const r = document.querySelector(sel).getBoundingClientRect(); return Math.max(0, scrollY + (block === "start" ? r.top - 76 : r.top + r.height / 2 - innerHeight / 2 + 10)); }, [sel, block]);
    const from = await pos(s.from, "start"), to = s.to ? await pos(s.to, s.toBlock || "mid") : from;
    await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), from); await page.waitForTimeout(1200);
    // "mark": a selector ringed on the new side, for a change too small to notice by itself.
    if (s.mark && isNew) await page.evaluate((sel) => { const r = document.querySelector(sel).getBoundingClientRect(), d = document.createElement("div"); d.style.cssText = `position:fixed;z-index:9999;left:${r.left - 7}px;top:${r.top - 4}px;width:${r.width + 14}px;height:${r.height + 8}px;border:3px solid #145aff;border-radius:10px;box-sizing:border-box;pointer-events:none`; document.body.append(d); d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 700, fill: "both" }); }, s.mark);
    const cdp = await ctx.newCDPSession(page), frames = [];
    cdp.on("Page.screencastFrame", (e) => { const f = `${dir}/${String(frames.length).padStart(5, "0")}.jpg`; fs.writeFileSync(f, Buffer.from(e.data, "base64")); frames.push([f, e.metadata.timestamp]); cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(() => {}); });
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 780, maxHeight: 1328 });
    if (to !== from) await page.evaluate(([a, z]) => new Promise((ok) => { const wait = 900, len = 1500, t0 = performance.now(); const st = (t) => { const k = Math.min(1, Math.max(0, (t - t0 - wait) / len)); scrollTo({ top: a + (z - a) * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2), behavior: "instant" }); k < 1 ? requestAnimationFrame(st) : ok(); }; requestAnimationFrame(st); }), [from, to]);
    let left = s.sec * 1000 + 300 - (to !== from ? 2400 : 0);
    if (s.tap && (isNew || s.tap.side !== "new")) {
      const at = s.tap.at * 1000, t0 = Date.now(); await page.waitForTimeout(at - 700);
      const q = await page.locator(s.tap.sel).boundingBox(), x = q.x + q.width * (s.tap.x ?? 0.5), y = q.y + q.height / 2;
      // A finger mark, so the tap can be seen.
      await page.evaluate(([x, y]) => { const d = document.createElement("div"); d.style.cssText = `position:fixed;z-index:9999;left:${x - 24}px;top:${y - 24}px;width:48px;height:48px;border-radius:50%;background:rgba(20,90,255,.45);border:3px solid #fff;box-sizing:border-box;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.4)`; document.body.append(d); d.animate([{ opacity: 0, transform: "scale(1.6)" }, { opacity: 1, transform: "scale(1)", offset: 0.5 }, { opacity: 1, transform: "scale(.8)", offset: 0.65 }, { opacity: 0, transform: "scale(1.3)" }], { duration: 1200, fill: "forwards" }); }, [x, y]);
      await page.waitForTimeout(700); await page.touchscreen.tap(x, y); left -= Date.now() - t0;
    }
    await page.waitForTimeout(Math.max(0, left));
    await cdp.send("Page.stopScreencast"); await ctx.close();
    let txt = ""; frames.forEach(([f, t], i) => { const d = (frames[i + 1]?.[1] ?? t + 3) - t; txt += `file '${f}'\nduration ${d.toFixed(4)}\n`; }); fs.writeFileSync(dir + "/list.txt", txt + `file '${frames.at(-1)[0]}'\n`);
    console.log(dir.slice(-4), frames.length, "frames");
  };
  await Promise.all(scenes.map(async (s, i) => { const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
    await p.setContent(`<body style="margin:0;font-family:Inter,sans-serif;color:#0e1122;text-align:center"><style>div{position:absolute}.l{top:28px;width:${PW}px;font:700 34px/60px Inter;border-radius:16px}</style><div class=l style="left:24px;background:#d9dce8">Đang chạy</div><div class=l style="left:552px;background:#ee8148">Bản mới</div><div style="top:${PY - 4}px;left:20px;width:${PW + 4}px;height:${PH + 4}px;border:2px solid #aab"></div><div style="top:${PY - 4}px;left:548px;width:${PW + 4}px;height:${PH + 4}px;border:2px solid #ee8148"></div><div style="top:1012px;left:30px;width:1020px;font:700 44px/56px Inter;white-space:pre-line">${s.caption}</div><div style="top:1140px;left:0;width:1080px;font:600 26px/34px Inter;color:#667">${s.n}</div>`);
    await p.screenshot({ path: `${tmp}/bg${i}.png` }); }));
  for (const [i, s] of scenes.entries()) { // both sides at once, so they stay in step
    await Promise.all([record(A, s, `${tmp}/${i}a`, false), record(B, s, `${tmp}/${i}b`, true)]);
    const v = (n) => `[${n}]fps=30,scale=${PW}:${PH}:flags=lanczos,setsar=1,setpts=PTS-STARTPTS`;
    ff("-loop", "1", "-framerate", "30", "-i", `${tmp}/bg${i}.png`, "-f", "concat", "-safe", "0", "-i", `${tmp}/${i}a/list.txt`, "-f", "concat", "-safe", "0", "-i", `${tmp}/${i}b/list.txt`,
      "-filter_complex", `${v(1)}[a];${v(2)}[b];[0][a]overlay=24:${PY}[x];[x][b]overlay=552:${PY}`, "-t", String(s.sec), "-r", "30", "-c:v", "libx264", "-crf", "20", "-preset", "fast", "-pix_fmt", "yuv420p", `${tmp}/s${i}.mp4`);
  }
  await b.close();
  fs.writeFileSync(`${tmp}/all.txt`, scenes.map((_, i) => `file '${tmp}/s${i}.mp4'`).join("\n"));
  ff("-f", "concat", "-safe", "0", "-i", `${tmp}/all.txt`, "-an", "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${out}/video.mp4`);
  ff("-i", `${out}/video.mp4`, "-vf", "fps=8,scale=540:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle", `${out}/video.gif`);
})();
