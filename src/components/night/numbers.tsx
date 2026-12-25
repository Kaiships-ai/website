import { siteConfig } from "@/lib/site.config";
import s from "./night.module.css";
import v from "./sales.module.css";

const n = siteConfig.studio.numbers;

/* 2 · Why now: three sourced numbers, then the reader's own zero. */
export function Numbers() {
  return (
    <section className={v.sec} id="numbers" aria-labelledby="numbers-title">
      <div className={s.wrap}>
        <h2 id="numbers-title" className={`${v.h2} ${s.grad} ${s.arrive}`}>
          {n.title[0]}
{" "}
          {n.title[1]}
        </h2>
        <ul className={`${s.nums} ${v.nums}`}>
          {n.items.map((x) => (
            <li key={x.n}>
              <b className={"hot" in x ? s.hot : undefined}>{x.n}</b>
              <span>{x.t}</span>
              {"src" in x ? (
                <a href={x.src.href} target="_blank" rel="noopener noreferrer">
                  {x.src.label}
                  <span className={s.srOnly}> (opens in a new tab)</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
