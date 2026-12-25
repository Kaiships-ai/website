"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site.config";
import v from "./sales.module.css";

const { hero } = siteConfig.studio;

/**
 * The finished video, playing by itself in the first screen. The poster is
 * server-rendered; the light, silent copy starts after hydration and pauses
 * off screen. Reduced motion, Save-Data or a refused autoplay: poster and a
 * play button.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const wants = useRef(true);
  const [state, setState] = useState<"waiting" | "playing" | "stopped">("waiting");
  const [ready, setReady] = useState(false);

  const play = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.play().then(
      () => setState("playing"),
      (e: DOMException) => {
        // AbortError only means it scrolled away before it started.
        if (e.name === "AbortError") return;
        wants.current = false;
        setState("stopped");
      },
    );
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData;
    if (still) wants.current = false;
    const io = new IntersectionObserver(([e]) => {
      // Under half visible, the style gallery may play instead: one video at a time.
      if (e.intersectionRatio < 0.5) el.pause();
      else if (wants.current) play();
      else setState("stopped");
    }, { threshold: 0.5 });
    // The page itself loads first; the video must not compete with it.
    const watch = () => io.observe(el);
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.removeEventListener("load", watch);
      io.disconnect();
    };
  }, []);

  const stopped = state === "stopped";
  return (
    <div className={v.phone}>
      <picture>
        <source type="image/webp" srcSet={hero.poster.srcSet} sizes="(max-width: 900px) 270px, 380px" />
        <img src={hero.poster.src} width={540} height={960} alt={hero.label} fetchPriority="high" decoding="async" />
      </picture>
      <video
        ref={ref}
        src={hero.video}
        width={540}
        height={960}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        data-ready={ready || undefined}
        onPlaying={() => setReady(true)}
      />
      <button
        type="button"
        className={`${v.toggle} ${stopped ? v.toggleBig : ""}`}
        aria-label={stopped ? "Play the video" : "Pause the video"}
        onClick={() => {
          wants.current = stopped;
          if (stopped) play();
          else {
            ref.current?.pause();
            setState("stopped");
          }
        }}
      >
        <svg viewBox="0 0 14 14" aria-hidden>
          {stopped ? (
            <path d="M3 1.5v11l9-5.5z" fill="currentColor" />
          ) : (
            <path d="M3 2h2.6v10H3zM8.4 2H11v10H8.4z" fill="currentColor" />
          )}
        </svg>
      </button>
    </div>
  );
}
