import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Runs a GSAP setup function scoped to a container ref. Uses gsap.matchMedia so the
 * animations are created only while the query matches (motion allowed by default), and are
 * reverted — leaving the final, fully visible state — when the query stops matching (for
 * example the visitor turns reduced motion on, or resizes below the desktop breakpoint)
 * or the component unmounts. ScrollTriggers created inside are cleaned up with it.
 */
export function useGsap(
  setup: (ctx: { gsap: typeof gsap; root: HTMLElement }) => void | (() => void),
  deps: unknown[] = [],
  query: string = NO_REDUCED_MOTION,
) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);
    mm.add(query, () => setup({ gsap, root }));
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return rootRef;
}

export { gsap, ScrollTrigger };
