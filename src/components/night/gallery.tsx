import { siteConfig } from "@/lib/site.config";
import { BuyButton } from "./buy-button";
import { ReelStrip } from "./reel-strip";
import s from "./night.module.css";
import v from "./sales.module.css";

const { studio } = siteConfig;
const g = studio.gallery;

/* 2 · What else it makes, big and moving, then what the hero video took. */
export function Gallery() {
  return (
    <section className={`${v.sec} ${v.gallery}`} id="styles" aria-labelledby="styles-title">
      <div className={s.wrap}>
        <h2 id="styles-title" className={`${v.h2} ${s.grad} ${s.arrive}`}>
          {g.title}
        </h2>
      </div>
      <ReelStrip reels={studio.reels} source={studio.reelsSource} />
      <div className={s.wrap}>
        <div className={v.took}>
          <h3>{g.factsTitle}</h3>
          <dl>
            {g.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>
                  <b>{f.n}</b>
                  <span>{f.t}</span>
                </dd>
              </div>
            ))}
          </dl>
          <BuyButton spot="reel" className={v.bigBuy} />
        </div>
      </div>
    </section>
  );
}
