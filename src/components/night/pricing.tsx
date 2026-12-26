import { siteConfig } from "@/lib/site.config";
import { BuyButton } from "./buy-button";
import s from "./night.module.css";
import v from "./sales.module.css";

const { studio } = siteConfig;
const p = studio.pricing;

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
            <p className={v.delivery}>{p.delivery}</p>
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
