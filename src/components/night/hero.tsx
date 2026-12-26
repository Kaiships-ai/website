import { siteConfig } from "@/lib/site.config";
import { BuyButton } from "./buy-button";
import { HeroVideo } from "./hero-video";
import { Spotlight } from "./spotlight";
import s from "./night.module.css";
import v from "./sales.module.css";

const { studio } = siteConfig;

/* 1 · The question, the finished video with the line that made it, one button. */
export function Hero() {
  return (
    <section className={v.hero} id="top" aria-labelledby="hero-title">
      <div className={s.glow} aria-hidden />
      <Spotlight />
      <div className={v.heroIn}>
        <div className={v.copy}>
          <h1 id="hero-title" className={`${v.h1} ${s.grad}`}>
            It&apos;s 2026. Why aren&apos;t you making <span className={s.hot}>viral videos</span> with AI?
          </h1>
          <p className={v.sub}>
            {studio.sub[0]} <span>{studio.sub[1]}</span>
          </p>
        </div>
        <div className={v.stage}>
          <div className={v.steps}>
            <p className={v.cmd}>
              <small>You type</small>
              <code>{studio.prompt}</code>
              <i aria-hidden />
            </p>
            {/* Phones only: the second sentence of the intro, which has no room above. */}
            <p className={v.maker}>
              <b>{studio.maker[0]}</b> {studio.maker[1]}
            </p>
          </div>
          <div className={v.got}>
            <HeroVideo />
            <span className={v.gotTag}>You get this</span>
          </div>
        </div>
        <div className={v.buy}>
          <BuyButton spot="hero" className={`${v.bigBuy} ${v.sheen}`} />
          <p>{studio.buyNote}</p>
          <div className={v.under}>
            <span className={v.runsOn}>{studio.runsOn}</span>
            <a className={v.more} href={studio.more.href}>
              {studio.more.label}
              <svg viewBox="0 0 14 14" aria-hidden>
                <path d="M7 2v10M3 8l4 4 4-4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
