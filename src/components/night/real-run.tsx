import { siteConfig } from "@/lib/site.config";
import { BuyButton } from "./buy-button";
import { VideoFacade } from "./video-facade";
import s from "./night.module.css";

const { studio } = siteConfig;
const run = studio.realRun;

/*
 * 2 · Proof the buyer can check: one finished reel with sound, what it took, and a
 * buy button right after it, where belief peaks. Plays only when pressed.
 */
export function RealRun() {
  return (
    <section className={s.sec} id="real-run" aria-labelledby="run-title">
      <div className={s.wrap}>
        <span className={`${s.eyebrow} ${s.arrive}`}>
          <i aria-hidden />
          {run.eyebrow}
        </span>
        <h2 id="run-title" className={`${s.h2} ${s.grad} ${s.arrive}`}>
          {run.title[0]}
          <br />
          {run.title[1]}
        </h2>
        <p className={`${s.lead} ${s.arrive}`}>{run.lead}</p>

        <div className={s.made}>
          <div className={s.madePhone}>
            <VideoFacade
              sources={[{ src: run.reel.video }]}
              poster={run.reel.poster}
              sizes="(max-width: 900px) 246px, 286px"
              playLabel={run.reel.playLabel}
              iconOnly
              event="reel-play"
              label={run.reel.label}
            />
          </div>
          <div className={s.madeText}>
            <span className={s.eyebrow}>
              <i aria-hidden />
              What it made
            </span>
            <h3>{run.reel.title}</h3>
            <p>{run.reel.text}</p>
            <dl className={s.facts}>
              {run.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.t}</dd>
                </div>
              ))}
            </dl>
            <div className={s.madeBuy}>
              <BuyButton spot="reel" />
              <p className={s.btnNote}>{studio.buyNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
