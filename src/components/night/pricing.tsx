import Image from "next/image";
import { siteConfig } from "@/lib/site.config";
import { BuyButton } from "./buy-button";
import s from "./night.module.css";
import v from "./sales.module.css";

const { studio } = siteConfig;
const p = studio.pricing;

// Left, right, then the one in front.
const FAN = ["minecraft", "sims", "roblox"].flatMap((id) => studio.reels.filter((r) => r.id === id));

const ICONS = {
  phone: "M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3zM11 18h2",
  mail: "M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5zM3.5 7.5 12 13l8.5-5.5",
  computer: "M6 5h12a1 1 0 0 1 1 1v9H5V6a1 1 0 0 1 1-1zM2.5 18.5h19",
} as const;

/*
 * One card: $10 against what else it costs to get videos, what is in the pack,
 * then the button and the refund. Wide screens put the pack beside the other
 * two. Small print after.
 */
export function Pricing() {
  return (
    <section className={v.sec} id="pricing" aria-labelledby="pricing-title">
      <div className={s.wrap}>
        <div className={v.head}>
          <h2 id="pricing-title" className={`${v.h2} ${s.grad} ${s.arrive}`}>
            {p.title}
          </h2>
          <p className={v.lead}>{p.lead}</p>
        </div>

        <div className={v.plan}>
          <div className={v.offer}>
            {/* Single-column layout only: what the $10 buys, in the empty corner beside it. */}
            <div className={v.fan} aria-hidden>
              {FAN.map((r) => (
                <Image key={r.id} src={r.poster} alt="" width={90} height={160} sizes="96px" />
              ))}
            </div>
            <h3>{p.plan}</h3>
            <p className={v.price}>
              <b>{studio.price}</b> once <small>{p.plus}</small>
            </p>
            <ul className={v.versus}>
              {p.insteadOf.map((x) => (
                <li key={x.k}>
                  <span>{x.k}</span>
                  <b>
                    {x.n} <small>{x.per}</small>
                  </b>
                  {"src" in x ? (
                    <a href={x.src} target="_blank" rel="noopener noreferrer">
                      {x.t}
                      <span className={s.srOnly}> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <em>{x.t}</em>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className={v.box}>
            <h3>You get</h3>
            <ul>
              {p.gets.map((g) => (
                <li key={g.t}>
                  <b>{g.t}</b>
                  <span>{g.d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={v.pay}>
            <BuyButton spot="pricing" className={v.bigBuy} />
            <ol className={v.delivery}>
              {p.delivery.map((d) => (
                <li key={d.icon}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d={ICONS[d.icon]} />
                  </svg>
                  {d.t}
                </li>
              ))}
            </ol>
            <p className={v.refund}>{p.refund}</p>
          </div>
        </div>

        <dl className={v.small}>
          {p.costs.map((c) => (
            <div key={c.k}>
              <dt>{c.k}</dt>
              <dd>{c.t}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
