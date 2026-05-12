"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";

const lenisEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const lenisOptions = {
  duration: 1.2,
  easing: lenisEasing,
};

/** Offset for fixed navbar so section headings are not hidden. */
const HEADER_SCROLL_OFFSET = -88;

function AnchorSmoothScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

      const el = (e.target as Node | null)?.parentElement;
      const start = e.target instanceof Element ? e.target : el;
      if (!start) return;

      const anchor = start.closest("a[href]");
      if (!anchor || !(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === "_blank") return;
      if (anchor.hasAttribute("download")) return;

      const hrefAttr = anchor.getAttribute("href");
      if (!hrefAttr || !hrefAttr.startsWith("#") || hrefAttr === "#") return;

      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

      e.preventDefault();
      lenis.scrollTo(hrefAttr, {
        offset: HEADER_SCROLL_OFFSET,
        duration: 1.35,
        easing: lenisEasing,
      });
      window.history.pushState(null, "", hrefAttr);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      <AnchorSmoothScroll />
      {children}
    </ReactLenis>
  );
}
