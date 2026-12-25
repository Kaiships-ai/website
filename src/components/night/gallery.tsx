import { siteConfig } from "@/lib/site.config";
import { StyleGallery } from "./style-gallery";
import s from "./night.module.css";
import v from "./sales.module.css";

const { studio } = siteConfig;
const g = studio.gallery;

/* 2 · What else it makes, big, then what one video takes. */
export function Gallery() {
  return (
    <section className={v.sec} id="styles" aria-labelledby="styles-title">
      <div className={s.wrap}>
        <h2 id="styles-title" className={`${v.h2} ${v.mid} ${s.grad} ${s.arrive}`}>
          {g.title}
        </h2>
      </div>
      <StyleGallery reels={studio.reels} source={studio.reelsSource} />
      <div className={s.wrap}>
        <ul className={v.facts}>
          {g.facts.map((f) => (
            <li key={f.n}>
              <b>{f.n}</b>
              <span>{f.t}</span>
            </li>
          ))}
        </ul>
        <p className={v.quiet}>{g.sound}</p>
      </div>
    </section>
  );
}
