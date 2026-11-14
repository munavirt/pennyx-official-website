import { useGsap, gsap } from "./use-gsap";

/**
 * Plays `tween` the first time `el` comes into view.
 *
 * Uses IntersectionObserver rather than ScrollTrigger positions: it fires whenever the element
 * is actually visible, so reveals can never be stranded by stale measurements (late font
 * swaps, lazy content, fast scrolling). Elements already scrolled past are shown at once.
 * It fires once, so scrolling back up never replays an entrance.
 * The tween must be created paused inside a gsap context so it is reverted with it.
 */
export function playOnView(
  el: Element,
  tween: gsap.core.Animation,
  margin = "0px 0px -12% 0px",
) {
  if (typeof IntersectionObserver === "undefined") {
    tween.progress(1);
    return () => {};
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) tween.play();
      else if (entry.boundingClientRect.bottom < 0) tween.progress(1);
      else return;
      io.disconnect();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => io.disconnect();
}

/* ------------------------------------------------------------------ */
/* Directional entrances                                               */
/* ------------------------------------------------------------------ */

export type Direction = "left" | "right" | "up";

/** Shared motion values. Distances shrink with the viewport. */
export const ENTRANCE = {
  duration: 0.8,
  stagger: 0.12,
  ease: "power3.out",
} as const;

function distances() {
  const w = typeof window === "undefined" ? 1280 : window.innerWidth;
  if (w >= 1024) return { x: 56, y: 32 };
  if (w >= 768) return { x: 40, y: 28 };
  return { x: 28, y: 22 };
}

/** The `from` state for a direction: transform + opacity only, never layout. */
export function entranceFrom(direction: Direction): gsap.TweenVars {
  const d = distances();
  if (direction === "left") return { opacity: 0, x: -d.x };
  if (direction === "right") return { opacity: 0, x: d.x };
  return { opacity: 0, y: d.y };
}

/**
 * Where an element sits in its layout decides where it enters from. Measured against the
 * nearest [data-reveal-frame] (the page container):
 *  - content in the left part of the frame enters from the left;
 *  - content in the right part enters from the right;
 *  - full-width or centred content (and every single-column mobile stack) rises from below;
 *  - three or more items sharing a row (card grids) rise together, rather than fanning out.
 * `data-reveal-from="left|right|up"` overrides the measurement.
 */
export function entranceDirection(
  el: Element,
  fallbackFrame?: Element,
): Direction {
  const forced = el.getAttribute("data-reveal-from");
  if (forced === "left" || forced === "right" || forced === "up") return forced;
  const frame =
    el.parentElement?.closest("[data-reveal-frame]") ?? fallbackFrame;
  if (!frame) return "up";
  const r = el.getBoundingClientRect();
  const f = frame.getBoundingClientRect();
  if (!r.width || !f.width || r.width > f.width * 0.7) return "up";

  const parent = el.parentElement;
  if (parent) {
    const rowMates = [...parent.children].filter((c) => {
      const b = c.getBoundingClientRect();
      return b.width > 0 && Math.abs(b.top - r.top) < 4;
    });
    if (rowMates.length >= 3) return "up";
  }

  const centre = (r.left + r.right) / 2 - f.left;
  if (centre < f.width * 0.45) return "left";
  if (centre > f.width * 0.55) return "right";
  return "up";
}

/** Position of `el` among siblings on the same row, for a short left-to-right stagger. */
function rowIndex(el: Element) {
  const parent = el.parentElement;
  if (!parent) return 0;
  const top = el.getBoundingClientRect().top;
  const mates = [...parent.children].filter(
    (c) =>
      c.hasAttribute("data-reveal-item") &&
      Math.abs(c.getBoundingClientRect().top - top) < 4,
  );
  return Math.max(0, mates.indexOf(el));
}

/**
 * Elements not rendered at this breakpoint (display: none) are never hidden: they could not
 * be observed entering, and would stay invisible if the window were later resized.
 */
const rendered = (el: Element) => el.getClientRects().length > 0;

/**
 * Shared section reveal. Inside the returned ref:
 *  - each [data-reveal-group] reveals its [data-reveal] children in order (label, heading,
 *    paragraph, actions), all from the group's direction;
 *  - each [data-reveal-item] reveals on its own as it enters (columns, artwork, rows, cards).
 * Directions come from the layout (see entranceDirection). Runs once per element and does
 * nothing under reduced motion (the matchMedia revert leaves everything visible). Content is
 * visible in the pre-rendered HTML; it is only hidden once this script is running.
 */
export function useReveal() {
  return useGsap(({ root }) => {
    const cleanups: (() => void)[] = [];

    root
      .querySelectorAll<HTMLElement>("[data-reveal-group]")
      .forEach((group) => {
        const items = [
          ...group.querySelectorAll<HTMLElement>("[data-reveal]"),
        ].filter(rendered);
        if (!items.length || !rendered(group)) return;
        const tween = gsap.fromTo(
          items,
          entranceFrom(entranceDirection(group, root)),
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: ENTRANCE.duration,
            ease: ENTRANCE.ease,
            stagger: ENTRANCE.stagger,
            paused: true,
          },
        );
        cleanups.push(playOnView(group, tween));
      });

    root.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((el) => {
      if (!rendered(el)) return;
      const tween = gsap.fromTo(el, entranceFrom(entranceDirection(el, root)), {
        opacity: 1,
        x: 0,
        y: 0,
        duration: ENTRANCE.duration,
        ease: ENTRANCE.ease,
        delay: Math.min(rowIndex(el), 4) * ENTRANCE.stagger,
        paused: true,
      });
      cleanups.push(playOnView(el, tween));
    });

    return () => cleanups.forEach((c) => c());
  });
}
