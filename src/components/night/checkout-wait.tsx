"use client";

import { useEffect } from "react";

/**
 * The checkout opens in the same tab and can take seconds on a phone. Until it
 * shows, the tapped buy button says so (night.module.css, [data-opening]).
 * It only marks the button: the link and CheckoutUtm do their work untouched.
 */
export function CheckoutWait({ checkout }: { checkout: string }) {
  useEffect(() => {
    let timer = 0;
    const clear = () => {
      window.clearTimeout(timer);
      document.querySelectorAll("a[data-opening]").forEach((a) => {
        a.removeAttribute("data-opening");
        (a as HTMLAnchorElement).style.minWidth = "";
      });
    };
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // opens elsewhere
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(a instanceof HTMLAnchorElement) || !a.href.startsWith(checkout)) return;
      clear();
      a.style.minWidth = `${a.offsetWidth}px`; // the arrow leaves; the button keeps its size
      a.dataset.opening = "";
      timer = window.setTimeout(clear, 10_000); // it never opened: offer the button again
    };
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", clear); // back from the checkout
    return () => {
      clear();
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", clear);
    };
  }, [checkout]);
  return null;
}
