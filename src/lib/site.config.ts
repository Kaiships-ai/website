
/**
 * kaiships.ai — all site copy, links, and funnel wiring live here.
 * Edit this file to change content; components never hardcode copy.
 */

export const siteConfig = {
  name: "kaiships.ai",
  domain: "kaiships.ai",
  // kaiships.ai has no DNS yet (checked 2026-10-02); the live site is the Vercel URL.
  url: "https://kai-ships-ai-website.vercel.app",
  tagline: "A reel for what you built with Claude Code.",
  bio: "Kaiships Reel Pack: type one line about what you built and Claude Code makes an animated vertical reel on your own computer. $10 one-time, 7-day refund.",
  keyword: "PACK",

  socials: {
    instagram: "https://instagram.com/kaiparker.stories",
    instagramDm: "https://ig.me/m/kaiparker.stories",
    tiktok: "https://tiktok.com/@kaiships.ai",
    x: "https://x.com/kaiships",
    youtube: "https://youtube.com/@kaiships",
    // "Kai Ship AI Community", invite never expires (checked 2026-11-03).
    discord: "https://discord.gg/MAAJmghmrA",
  },

  // The one paid product: the Reel Pack, $10. Most of it is open source by other
  // people, and the page says so. Numbers were measured on the zip buyers download;
  // don't add one that was not. (The 3D edition is parked on branch kaiships-studio-2.)
  studio: {
    name: "Kaiships Reel Pack",
    price: "$10",
    refundDays: 7,
    checkout: "https://buy.polar.sh/polar_cl_9QCvsYJb2t7qTmFNc3jjPD0Z8x4DEZryDx87O2XjnDw",
    headline: "You built it with Claude Code. Nobody knows yet.",
    sub: "Type one line about it. Claude Code makes an animated reel on your own computer: the problem, your product, the ask. No camera, no editing.",
    badge: "one line in, one reel out",
    // Non-breaking spaces keep the refund sentence on one line on a phone.
    buyNote: "One payment. Can't\u00a0make\u00a0a\u00a0reel\u00a0in\u00a07\u00a0days?\u00a0Refund.",
    // Who makes it and can I use it, both on the first screen (FAQ has the long version).
    maker: "Made by Kai",
    runsOn: "Runs in Claude Code on macOS and Linux.",
    // Every buy button says the outcome, then the price (no surprise at checkout).
    cta: "Get the pack",
    prompt: "/reel it splits dinner bills",
    nav: [
      { label: "See it work", href: "#real-run" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],

    // Clips rendered from the pack, words changed only in the JSON.
    reels: [
      { id: "sims", video: "/pack/sims-loop.mp4", poster: "/pack/sims.jpg", tag: "Splits dinner bills" },
      { id: "ps2", video: "/pack/ps2-loop.mp4", poster: "/pack/ps2.jpg", tag: "Prints shop labels" },
      { id: "breakdown", video: "/pack/breakdown-loop.mp4", poster: "/pack/breakdown.jpg", tag: "Shows every feature" },
      { id: "roblox", video: "/pack/roblox-loop.mp4", poster: "/pack/roblox.jpg", tag: "Cleans your inbox" },
      { id: "anthropic", video: "/pack/anthropic-loop.mp4", poster: "/pack/anthropic.jpg", tag: "The last shot" },
      { id: "minecraft", video: "/pack/minecraft-loop.mp4", poster: "/pack/minecraft.jpg", tag: "Built block by block" },
    ],
    reelsSource: "Made with the pack. The products are made up.",

    // One finished reel, then what it took.
    realRun: {
      eyebrow: "See it work",
      title: ["One line in.", "This came out."],
      lead: "Three shots, three styles, joined into one reel: the problem, the product, the ask.",
      reel: {
        video: "/pack/tabsy.mp4",
        poster: { src: "/pack/tabsy.jpg", srcSet: "/pack/tabsy.webp 540w, /pack/tabsy-720.webp 720w", width: 540, height: 960 },
        playLabel: "Play the reel · 13 s",
        label: "A reel about Tabsy, a made-up app that splits dinner bills",
        title: "Tabsy, a made-up app",
        text: "It has no sound, like every quick reel in the pack. Add a sound when you post it.",
      },
      facts: [
        { k: "You type", t: "One line about what you built." },
        { k: "Time", t: "2 to 4 minutes of rendering for a 12-second reel, on my M5 Mac." },
        { k: "Your first time", t: "One command. Under 2 minutes on my connection." },
        { k: "You get", t: "A 1080×1920 MP4, 30 pictures a second, no watermark." },
      ],
    },

    pricing: {
      title: "Pay once. Keep it.",
      lead: "What you get, what it costs you, and what is free elsewhere.",
      plan: "Kaiships Reel Pack",
      note: "Polar emails you the download.",
      gets: [
        "/reel: three shots about your product, joined into one reel",
        "13 quick animation styles, also to use alone",
        "2 longer explainer styles with a free voice",
        "A guide for Roblox story videos (its author tested it on Windows only)",
        "Example reels to copy",
        "Discord help",
      ],
      costs: [
        { k: "Money", t: "$10 once. No monthly plan. It runs on your own Claude plan (not included)." },
        { k: "Open source", t: "The styles and the Roblox guide are other people's free MIT projects. Your $10 is for /reel, the examples, one tested folder and my help." },
        { k: "Time", t: "Under 2 minutes to set up, then 2 to 4 minutes of rendering per reel (measured on an M5 Mac)." },
        { k: "Risk", t: "Can't make a reel on your computer? Message @kaiparker.stories on Instagram within 7 days and you get your money back." },
      ],
      // What the pack removes next to each alternative. Claims are about the
      // pack only, not about other people's products.
      insteadOf: [
        { k: "Filming yourself", t: "No camera, no retakes, no editing." },
        { k: "Hiring an editor", t: "No fee per video. $10 once, unlimited reels." },
        { k: "Template apps", t: "No monthly plan, and Claude writes the words for your product." },
      ],
    },

    before: {
      title: "What you need.",
      needs: [
        { t: "Claude Code", d: "The pack runs inside it, on your own Claude plan (not included in the $10)." },
        { t: "macOS or Linux", d: "With ffmpeg, Node.js 18+ and Python 3.9+, all free. I tested the pack on a Mac. Windows is not tested." },
      ],
      promise: "It makes the reel. It can't promise views or sales.",
      faq: [
        {
          q: "What if it doesn't work on my machine?",
          a: "Ask in the Discord and I'll help you get it running. If you still can't make a reel, message @kaiparker.stories on Instagram within 7 days and you get your money back.",
          cta: { label: "Join the Discord", href: "https://discord.gg/MAAJmghmrA", event: "discord-click" },
        },
        {
          q: "Isn't this free on GitHub?",
          a: "Most of it, yes. The styles are claude-animation-skills by Artem Novitckii, and the Roblox guide is roblox-in-this-town by laSenu, both under the MIT licence. They did not make or endorse this pack. You pay for /reel, the examples, one tested folder and help when you are stuck. If you like to set things up yourself, use the free versions.",
          links: [
            { label: "claude-animation-skills", href: "https://github.com/artemnovitckii/claude-animation-skills" },
            { label: "roblox-in-this-town", href: "https://github.com/laSenu/roblox-in-this-town" },
          ],
        },
        { q: "What happens after I pay?", a: "Polar emails you the download. Unzip it, run ./install.sh once, open Claude Code and type /reel with one line about what you built." },
        { q: "How long does a reel take?", a: "On my M5 Mac, two 12-second reels took 2 and 4 minutes to render, plus the time Claude needs to write the words. An older computer takes longer. A new scene, instead of new words, takes longer and uses more of your Claude plan." },
        { q: "Does it have sound?", a: "The quick reels have none: add a sound in Instagram or TikTok, or give /reel a music file you may use. The two explainer styles come with a voice; they need about 1 GB more and a longer session." },
        { q: "Can I use the reels for my business?", a: "Yes. Unlimited reels, personal or commercial, with no watermark." },
        { q: "Will my reel get views?", a: "It makes the reel. It can't promise views or sales." },
      ],
    },

    // Bean, the lead studio mascot. It speaks only when clicked.
    bean: {
      hero: { say: ["Hi, I'm Bean.", "One line in, one reel out."] },
      faq: { say: ["Stuck? Ask in the Discord.", "Kai helps there."] },
    },

    final: {
      eyebrow: "Kaiships Reel Pack",
      title: ["Your next reel is", "one line", "away."],
    },
  },

  // Early users of the earlier kit, word for word from the home page on main
  // (site.config reelKit.users before PR #22). Handles are real.
  earlyUsers: [
    {
      name: "Thinh",
      handle: "i.sonnenkinder",
      img: "i_sonnenkinder",
      label: "bought my earlier kit",
      text: "Closed the deal with you and it was worth every penny. I like that the templates aren't stuffed with effects. Looks clean, keeps viewers focused on the content.",
    },
    {
      name: "Hải Phạm",
      handle: "thanh.hai2802",
      img: "thanh_hai2802",
      label: "",
      text: "Gotta admit, the kit's visuals are nothing like the usual templates. I make reels faster and they don't have that AI-slop feel like the scammy stuff online. It makes my content look way more consistent. Are you planning to add more templates?",
    },
    {
      name: "Phạm Tiến Nhật",
      handle: "nhatpt_",
      img: "nhatpt_",
      label: "",
      text: "=))) What I need is a template I can pick up and use right away, not one I have to tear apart before it looks good. No idea how, but this kit does exactly that.",
    },
    {
      name: "Đỗ Văn Long",
      handle: "vlonggg23",
      img: "vlonggg23",
      label: "used it for slides",
      text: "Kai, this blew up. I used the kit to make slides for my team. I only meant to try it, but in the meeting everyone asked me for the link. Looks super sharp, really good!!! =)))",
    },
    {
      name: "Nguyễn Linh",
      handle: "nguyn_nlinhh",
      img: "nguyn_nlinhh",
      label: "used it for slides",
      text: "Really easy to use. I used the kit for an internal presentation and the whole company went \"woahh\".",
    },
    {
      name: "Nguyễn Tuấn Ming",
      handle: "gnikylenol_ndb",
      img: "gnikylenol_ndb",
      label: "asked for this in my DMs",
      text: "I need exactly this kind of template, but I had no idea how to make it. I tried Remotion a few times and the output still looked bad.",
    },
  ],

  // Free guides sent by DM from each reel. One Google Doc or PDF per keyword.
  magnets: [
    { keyword: "SONNET", title: "Which Claude for which task", desc: "Cheat sheet: when Sonnet is enough and when to pay for Opus.", href: "https://docs.google.com/document/d/14CADI_1mycKoCNwsywbgs_PGTJLOHS3IPArNWLGJ5Jk/view" },
    { keyword: "EFFORT", title: "Claude Effort Cheat Sheet", desc: "Which effort setting to use for which job.", href: "https://docs.google.com/document/d/1L_H-sULYJEXkR2ocAfmztiQMkHvrQ43VTYk9I2aPJ5k/view" },
    { keyword: "CODING", title: "4 plugins before you vibe code", desc: "The four Claude Code plugins from my most-watched reel, with install steps.", href: "https://docs.google.com/document/d/1COe3DX17s28oRRF2IRh0tZ42c1gJSEd_YMQ6DK1gvZA/view" },
    { keyword: "FRONTEND", title: "5 Claude Code plugins for better front-end design", desc: "Five plugins that make Claude's UI output look designed.", href: "https://docs.google.com/document/d/1ffMhTUVEFRlfMAdqpp07gRaHUe5ba9cSG8LW3qepvAQ/view" },
    { keyword: "APPLE", title: "Apple design skill for Claude + the 2 prompts", desc: "The skill and the two prompts I use for Apple-style interfaces.", href: "https://docs.google.com/document/d/1-rQAITnIPu3PK5QcEFGinThVmzpLpSQMy7GHpLwbKv0/view" },
    { keyword: "GOOGLE", title: "15 Free Google AI Tools", desc: "Fifteen free AI tools from Google, with links.", href: "https://docs.google.com/document/d/1BfQ57l6npagzcCvpaQHQd0andzhLDDsFr8jCjazpfCk/view" },
    { keyword: "DIE", title: "Claude web-design setup", desc: "The setup from the \"Claude just killed web designers\" reel.", href: "https://docs.google.com/document/d/1ehxOBkuk_Ygja2CABx80MiCcQV4KqbaAdWaloquRixE/view" },
    { keyword: "SKILL", title: "Agent Reach guide", desc: "Read the web from your terminal: install, playbooks, and what to watch for.", href: "/ig/agent-reach-guide/slide1.pdf" },
    { keyword: "TOOLS", title: "Sunday Content Engine playbook", desc: "How I plan a week of content in one sitting.", href: "/ig/sunday-content-engine/slide1.pdf" },
  ],

  hero: {
    eyebrow: "kaiships.ai — Claude Code content systems for solo builders",
    // H1 renders as: {h1Plain} + {h1Accent (serif italic + cursor)}
    h1Plain: "Real Claude Code agents.",
    h1Accent: "No slop.",
    sub: "Claude Code that researches, writes, and renders your Instagram carousels and reels — running on your own machine. You approve and post. It's the Content Machine Kit, tested on a real product before it reached you.",
    primaryCta: {
      label: "Claim a launch seat — $99",
      href: "https://buy.polar.sh/polar_cl_ifrFWJmjWHztffFq6xwQQlWSJQAbOeUbIZ9hD1xW7oi",
    },
    secondaryCta: { label: "Get the free PACK", href: "/pack" },
    terminal: {
      title: "content-machine — zsh",
      command: '/ksa:ideas "ai tools for solo builders"',
      lines: [
        { kind: "ok", text: "12 angles ranked by proof" },
        { kind: "cmd", text: "/ksa:reach 03 --mode carousel" },
        { kind: "ok", text: "8-slide spec — ends in 'comment PACK'" },
        { kind: "cmd", text: "/ksa:cooking" },
        { kind: "ok", text: "slides + 9:16 reel rendered, local VO" },
        { kind: "cmd", text: "/ksa:serve" },
        { kind: "accent", text: "posted to Instagram — or bundled, your call" },
      ],
      prompt: "kai ships daily",
    },
  },

  ship: {
    eyebrow: "What I ship",
    title: "Installable systems,",
    titleAccent: "not prompt lists.",
    sub: "Everything is a file you drop into Claude Code. If it can't be installed and verified, I don't publish it.",
    items: [
      {
        title: "Agent Templates",
        desc: "Autonomous agents for the boring work — inbox triage, file wrangling, content pipelines. Wired, not described.",
        demo: "$ claude agent run inbox-triage",
        icon: "bot",
      },
      {
        title: "Claude Code Skills",
        desc: "Drop-in skills that make Claude Code sharper: verification gates, token control, shipping rituals.",
        demo: "$ npx kaiships add verify-before-trust",
        icon: "zap",
      },
      {
        title: "CLAUDE.md Systems",
        desc: "The operating file that stops agent drift and token burn. Curated, opinionated, battle-run daily.",
        demo: "✓ CLAUDE.md merged — drift guard on",
        icon: "file",
      },
      {
        title: "Weekly Drops",
        desc: "One new skill or agent every week inside the community — built for real problems members actually hit.",
        demo: "→ drop 07: landing-page-weekend",
        icon: "ship",
      },
    ],
  },

  approach: {
    eyebrow: "Approach",
    title: "Built. Verified.",
    titleAccent: "Then shipped.",
    sub: "The same four-step loop runs this business and everything in the library.",
    steps: [
      {
        num: "01",
        title: "Build",
        desc: "On a real product with real stakes — not a demo repo. Every skill and agent earns its place in my daily stack first.",
        detail: "Solo builder. Real deadlines.",
      },
      {
        num: "02",
        title: "Verify",
        desc: "Every claim gets tested before it ships. Costs measured, failure modes documented, screenshots receipts. If I can't verify it, I say so.",
        detail: "Tested > viral.",
      },
      {
        num: "03",
        title: "Ship",
        desc: "Installable files, not screenshots of prompts. You get the exact CLAUDE.md, skill, or agent — drop it in and run.",
        detail: "Files you can install today.",
      },
      {
        num: "04",
        title: "Document",
        desc: "Built in public. What worked, what broke, what it cost — in the ship log, every week, numbers included.",
        detail: "The ship log is the proof.",
      },
    ],
  },

  // Content Machine Kit — the paid product (rung 1: free PACK → Kit → community).
  kit: {
    name: "Content Machine Kit",
    price: "$99",
    regularPrice: "$149",
    seats: "First 20 seats at launch price",
    priceNote: "launch price · one-time · no subscription",
    checkoutUrl: "https://buy.polar.sh/polar_cl_ifrFWJmjWHztffFq6xwQQlWSJQAbOeUbIZ9hD1xW7oi",
    // TODO(kai): public roadmap URL; roadmap link hidden while empty.
    roadmapUrl: "",
    tagline: "Turn Claude Code into your",
    taglineAccent: "content machine.",
    sub: "An installable system that runs on your machine: ideate → carousels + reels → publish to Instagram. No subscription, no hosted middleman — your keys, your repo, your output.",
    included: [
      "5 KSA commands — the full ideate → publish pipeline",
      "Keyless carousel render — no design-tool API needed",
      "9:16 reels with local voiceover",
      "One-click Instagram publish, or a post-ready bundle",
      "Lifetime updates via git pull",
      "Private GitHub repo + Discord access",
    ],
    need: [
      "A Claude subscription — Pro works, Max is comfortable",
      "It's a builder's tool, not no-code — you run it in a terminal",
      "One-click auto-publish needs an Instagram Business/Creator account linked to a Facebook Page — without it you still publish via the post-ready bundle",
      "A pipeline run takes minutes, not seconds",
    ],
    guarantee: "30-day money-back — and you keep the files. Payment and delivery handled by Polar (Merchant of Record); repo + Discord access is granted right after checkout.",
    buyLabel: "Claim a launch seat — $99",
    pageCta: { label: "See the Content Machine Kit", href: "/kit" },
    terminal: {
      title: "content-machine — zsh",
      lines: [
        { kind: "cmd", text: "/ksa:ideas \"ai tools for solo builders\"" },
        { kind: "ok", text: "12 angles ranked by proof" },
        { kind: "cmd", text: "/ksa:reach 03 --mode carousel" },
        { kind: "ok", text: "8-slide spec — ends in 'comment PACK'" },
        { kind: "cmd", text: "/ksa:cooking" },
        { kind: "ok", text: "slides + 9:16 reel rendered, local VO" },
        { kind: "cmd", text: "/ksa:serve" },
        { kind: "accent", text: "posted to Instagram — or bundled, your call" },
      ],
    },
  },

  community: {
    eyebrow: "Community",
    title: "Ship with people who",
    titleAccent: "actually ship.",
    sub: "Two live rungs, priced plainly: the free PACK and a one-time Kit. A community is coming after launch — no high-ticket upsell hiding behind a call booking.",
    free: {
      label: "Free",
      title: "The Starter PACK",
      desc: "A curated CLAUDE.md, model-routing config, 18 tested skills + 4 subagents — installable in minutes. DM the word PACK on Instagram, or drop your email and get the repo instantly.",
      cta: { label: "Get the PACK", href: "/pack" },
    },
    paid: {
      status: "Coming after launch",
      title: "The kaiships community",
      desc: "A living skills library planned for after launch: a new tested skill or agent drop every week, plus direct support when your setup breaks. Not open yet — I ship it once the free PACK and the Kit are earning.",
      bullets: [
        "Planned: weekly skill + agent drops, verified before release",
        "Planned: the full living library — every drop, updated",
        "Planned: direct help from Kai when things break",
        "Early members get first access when the doors open",
      ],
      cta: { label: "Get the PACK while you wait", href: "/pack" },
      note: "Not open yet. Grab the free PACK now — you'll be first to hear when the community opens. No dead links, no pre-sold vaporware.",
    },
  },

  shipLog: {
    eyebrow: "Ship log",
    title: "Built in public,",
    titleAccent: "numbers included.",
    sub: "What shipped, what broke, what it cost.",
    cta: { label: "Read the ship log", href: "/blog" },
  },

  ctaBand: {
    title: "Start with the PACK.",
    sub: "DM the keyword on Instagram, or drop your email — the repo link lands in your inbox and on your screen at the same time.",
    keyword: "PACK",
    dmCta: { label: "DM PACK on Instagram", href: "https://ig.me/m/kaiparker.stories" },
    libraryCta: { label: "Get it by email", href: "/pack" },
  },

  marquee: [
    "verify-before-trust",
    "token-guard",
    "ship-log",
    "inbox-agent",
    "CLAUDE.md",
    "content-pipeline",
    "file-organizer",
    "weekly-ship",
    "landing-weekend",
    "multi-agent panes",
  ],

  footer: {
    links: [
      { label: "Instagram", href: "https://instagram.com/kaiparker.stories" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
    notice: "Not affiliated with Anthropic. Claude Code is a product of Anthropic.",
    legal: "© 2026 Kaiships. All rights reserved.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
