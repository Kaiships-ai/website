import { siteConfig } from "@/lib/site.config";
import s from "./night.module.css";

const n = siteConfig.studio.numbers;

/* 2 · Why now: three sourced numbers, then the reader's own zero. */
export function Numbers() {
  return (
    <section className={s.sec} id="numbers" aria-labelledby="numbers-title">
      <div className={s.wrap}>
        <span className={`${s.eyebrow} ${s.arrive}`}>
          <i aria-hidden />
          {n.eyebrow}
        </span>
        <h2 id="numbers-title" className={`${s.h2} ${s.grad} ${s.arrive}`}>
          {n.title[0]}
          <br />
          {n.title[1]}
        </h2>
        <ul className={s.nums}>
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
