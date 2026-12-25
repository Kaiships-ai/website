"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteConfig } from "@/lib/site.config";
import s from "./night.module.css";
import v from "./sales.module.css";

type Props = { reels: SiteConfig["studio"]["reels"]; source: string };

/** Mounted only for the one card that plays; unmounting frees the decoder. */
function Clip({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
    return () => el.pause();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      aria-hidden
      tabIndex={-1}
      onPlaying={(e) => (e.currentTarget.dataset.ready = "true")}
    />
  );
}

/**
 * Posters you swipe with native scroll-snap. One card plays at a time: the
 * centre one, or the hovered one with a mouse, and none while the hero video
 * is on screen. Reduced motion and Save-Data start paused.
 */
export function StyleGallery({ reels, source }: Props) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [centre, setCentre] = useState(2);
  const [hover, setHover] = useState<number | null>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [heroOn, setHeroOn] = useState(true);
  const [paused, setPaused] = useState(false);

  const show = (i: number, behavior: ScrollBehavior) => {
    const row = rowRef.current;
    const card = row?.children[i] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - row.clientWidth / 2, behavior });
  };

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    // Start with a neighbour on both sides.
    show(2, "instant");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData;
    let first = true;
    const screen = new IntersectionObserver(
      ([e]) => {
        if (first && still) setPaused(true);
        first = false;
        setOnScreen(e.isIntersecting);
      },
      { threshold: 0.35 },
    );
    screen.observe(row);
    const cards = [...row.children];
    const middle = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCentre(cards.indexOf(e.target));
      },
      { root: row, rootMargin: "0px -49.5% 0px -49.5%" },
    );
    cards.forEach((c) => middle.observe(c));
    const heroVideo = document.querySelector("#top video");
    const hero = new IntersectionObserver(([e]) => setHeroOn(e.intersectionRatio >= 0.5), { threshold: 0.5 });
    if (heroVideo) hero.observe(heroVideo);
    return () => {
      screen.disconnect();
      middle.disconnect();
      hero.disconnect();
    };
  }, []);

  const active = hover ?? centre;
  const playing = onScreen && !heroOn && !paused;
  const step = (d: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    show(Math.max(0, Math.min(reels.length - 1, centre + d)), reduce ? "instant" : "smooth");
  };

  return (
    <>
      <ul ref={rowRef} className={v.cards} tabIndex={0} aria-label="Styles, scroll sideways">
        {reels.map((r, i) => (
          <li
            key={r.id}
            data-active={i === active || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            <div className={v.card}>
              <Image src={r.poster} alt="" fill sizes="(max-width: 900px) 62vw, 300px" />
              {playing && i === active ? <Clip src={r.video} /> : null}
              <span className={s.tag}>{r.tag}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className={v.controls}>
        <button type="button" className={v.step} onClick={() => step(-1)} aria-disabled={centre === 0} aria-label="Previous style">
          <svg viewBox="0 0 14 14" aria-hidden>
            <path d="M9 2 4 7l5 5" />
          </svg>
        </button>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the styles" : "Pause the styles"}>
          <svg viewBox="0 0 14 14" aria-hidden>
            {paused ? <path d="M4 2.5v9L11 7z" fill="currentColor" /> : <path d="M4.5 3v8M9.5 3v8" />}
          </svg>
        </button>
        <button type="button" className={v.step} onClick={() => step(1)} aria-disabled={centre === reels.length - 1} aria-label="Next style">
          <svg viewBox="0 0 14 14" aria-hidden>
            <path d="m5 2 5 5-5 5" />
          </svg>
        </button>
        <p>{source}</p>
      </div>
    </>
  );
}
