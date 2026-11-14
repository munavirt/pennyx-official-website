import { useEffect, useRef } from "react";

/**
 * Pauses continuous illustration loops (CSS animations and SVG SMIL) while the element is
 * off-screen. With `still`, loops stay paused permanently (used where several illustrations
 * sit side by side, so only one thing moves at a time).
 */
export function useOffscreenPause<T extends HTMLElement = HTMLDivElement>(
  still = false,
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const svgs = () =>
      Array.from(el.querySelectorAll("svg")) as SVGSVGElement[];
    const set = (paused: boolean) => {
      if (paused) el.setAttribute("data-paused", "");
      else el.removeAttribute("data-paused");
      for (const svg of svgs()) {
        try {
          if (paused) svg.pauseAnimations();
          else svg.unpauseAnimations();
        } catch {
          /* SMIL unsupported: CSS pause still applies */
        }
      }
    };

    if (still) {
      set(true);
      return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => set(!entry?.isIntersecting),
      {
        rootMargin: "80px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  return ref;
}
