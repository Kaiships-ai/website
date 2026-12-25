"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Carries utm_source / utm_medium / utm_campaign from the landing URL to Polar checkout links.
 * Polar copies these query params into the checkout session metadata, so each
 * order shows which reel/email sold it. Stored in sessionStorage so they survive
 * in-site navigation. No visual output.
 *
 * It also counts the tap. A checkout link must not carry `data-umami-event`:
 * Umami then holds the tap until its server answers, so a slow statistics
 * server keeps a buyer waiting. Sent from here, the event outlives the page.
 */
const KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;

function read(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function CheckoutUtm({ checkout }: { checkout: string }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const k of KEYS) {
      const v = params.get(k);
      if (v) {
        try {
          sessionStorage.setItem(k, v);
        } catch {}
      }
    }

    const onClick = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return; // a right-click opens nothing
      const a = (e.target as Element | null)?.closest?.("a[href*='buy.polar.sh']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      for (const k of KEYS) {
        const v = read(k);
        if (v && !url.searchParams.has(k)) url.searchParams.set(k, v);
      }
      a.href = url.toString();
      const data: Record<string, string> = { path: window.location.pathname };
      for (const k of KEYS) {
        const v = url.searchParams.get(k);
        if (v) data[k] = v;
      }
      track("checkout_click", data);
      // Other products' checkout links are not a buy-click of the pack.
      if (!a.href.startsWith(checkout)) return;
      const spot = a.dataset.umamiEventSpot;
      track("buy-click", spot ? { spot } : undefined);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, [checkout]);
  return null;
}
