import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useGsap, gsap, DESKTOP_MOTION } from "@/hooks/use-gsap";
import { ENTRANCE, entranceDirection, entranceFrom } from "@/hooks/use-reveal";
import { useOffscreenPause } from "@/hooks/use-offscreen-pause";
import { ButtonLink } from "@/components/site/Button";
import { HeroScene } from "./HeroScene";
import { HeroRoute } from "./HeroRoute";

/**
 * Headline variations. Each is two lines (similar lengths, so the block keeps one height);
 * a leading "*" marks the accent word. The first one is the static headline for screen
 * readers, search engines and reduced-motion visitors.
 */
const HEADLINES: string[][][] = [
  [
    ["Your", "USDT", "journey"],
    ["starts", "*here."],
  ],
  [
    ["A", "*simpler", "way", "to"],
    ["experience", "USDT."],
  ],
  [
    ["A", "new", "approach", "to"],
    ["*digital", "*dollars."],
  ],
];
const plain = (h: string[][]) =>
  h
    .map((line) => line.join(" "))
    .join(" ")
    .replaceAll("*", "");

/* Rotation timing (seconds). */
const WORD_IN = 0.6;
const WORD_IN_STAGGER = 0.11;
const WORD_OUT = 0.38;
const WORD_OUT_STAGGER = 0.07;
const HOLD = 3.2;
const GAP = 0.25;

/**
 * Hero — the original editorial composition around the isometric CityScene:
 * heading in the top-left corner space, copy and actions bottom-left, the city centre-right
 * (bleeding past the container on desktop), and the route leaving the city's east road
 * stub into the page rail. The artwork itself is the original CityScene.
 */
export function Hero() {
  const sceneBox = useRef<HTMLDivElement | null>(null);
  const pauseRef = useOffscreenPause<HTMLDivElement>();

  // Entrance, in reading order: headline → paragraph → actions → city (once, < 2s).
  // Directions follow the layout: the text column enters from the left and the city from
  // the right on desktop; in the stacked tablet/mobile layout everything rises from below.
  const ref = useGsap(({ root }) => {
    const q = gsap.utils.selector(root);
    // [data-hero-anim] elements start hidden via CSS (html.motion-ok), so every tween states
    // its end values explicitly.
    const show = (
      sel: string,
      at: number,
      duration: number = ENTRANCE.duration,
    ) => {
      const el = q(sel)[0];
      if (!el) return;
      tl.fromTo(
        el,
        entranceFrom(entranceDirection(el, root)),
        { opacity: 1, x: 0, y: 0, duration },
        at,
      );
    };
    const heads = q(".pp-hero-headline");
    const words = heads.map((h) => h.querySelectorAll(".pp-hero-word"));
    const wordIn = {
      opacity: 1,
      y: 0,
      duration: WORD_IN,
      stagger: WORD_IN_STAGGER,
      ease: "power3.out",
    };
    const wordOut = {
      opacity: 0,
      y: "-0.22em",
      duration: WORD_OUT,
      stagger: WORD_OUT_STAGGER,
      ease: "power2.in",
    };
    const below = { opacity: 0, y: "0.32em" };

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    // The headline block slides in while its words rise one by one (the word animation is
    // unchanged).
    show(".pp-hero-head", 0, 0.9);
    tl.fromTo(words[0]!, below, wordIn, 0);
    show(".pp-hero-sub", 0.3);
    show(".pp-hero-cta", 0.45);
    show(".pp-hero-scene", 0.55, 1.0);
    tl.from(
      q(".pp-hero-scene .ic-b"),
      { y: 30, opacity: 0, duration: 0.8, stagger: 0.05 },
      0.7,
    );

    if (heads.length < 2) return;

    // Rotation: hold → words leave one by one → next headline's words arrive one by one.
    // It ends in exactly the state it starts in (first headline shown), so it loops cleanly.
    // Headlines share one grid cell, so the block never changes height.
    const rot = gsap.timeline({ paused: true, repeat: -1 });
    heads.forEach((head, i) => {
      const next = (i + 1) % heads.length;
      rot
        .to(words[i]!, { ...wordOut, delay: HOLD })
        .set(head, { autoAlpha: 0 })
        .set(heads[next]!, { autoAlpha: 1 })
        .fromTo(
          words[next]!,
          below,
          { ...wordIn, immediateRender: false },
          `+=${GAP}`,
        );
    });
    gsap.set(heads.slice(1), { autoAlpha: 0 });

    // Run only while the hero is on screen and the tab is visible.
    let started = false;
    let onScreen = true;
    const sync = () => {
      if (started && onScreen && !document.hidden) rot.resume();
      else rot.pause();
    };
    tl.call(() => {
      started = true;
      sync();
    });
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            onScreen = !!e?.isIntersecting;
            sync();
          });
    io?.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      rot.kill();
    };
  });

  // Scroll depth: the city drifts past the heading (desktop only, max 56px, scrubbed).
  useGsap(
    ({ root }) => {
      const hero = root.closest("section") ?? root;
      const scrub = {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };
      gsap.to(hero.querySelectorAll(".pp-hero-depth-scene"), {
        y: -56,
        ease: "none",
        scrollTrigger: scrub,
      });
      gsap.to(hero.querySelectorAll(".pp-hero-depth-head"), {
        y: -24,
        ease: "none",
        scrollTrigger: scrub,
      });
    },
    [],
    DESKTOP_MOTION,
  );

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:h-[min(100svh,880px)] lg:min-h-[680px] lg:pt-0"
    >
      {/* The city stands on a ground plane, not on blobs. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background: "linear-gradient(to top, var(--surface), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="band-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-40"
      />
      <HeroRoute heroRef={ref} sceneRef={sceneBox} />

      <div
        data-reveal-frame
        className="relative z-[1] mx-auto flex h-full max-w-7xl flex-col px-5 pb-16 sm:px-8 md:pb-20 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:pb-20 lg:pl-16 lg:pr-8 lg:pt-32"
      >
        {/* 1. Heading */}
        <div
          className="pp-hero-head pp-hero-depth-head relative z-10 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-end"
          data-hero-anim
        >
          {/* Screen readers and search engines get one stable headline; the rotating
              copy below is visual only. */}
          <h1 id="hero-title" className="sr-only">
            {plain(HEADLINES[0]!)}
          </h1>
          <div
            aria-hidden="true"
            className="grid font-display text-[clamp(2.75rem,12vw,4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground md:text-[clamp(4rem,8.6vw,5.5rem)] lg:max-w-[min(32vw,29rem)] lg:text-[clamp(3.75rem,6vw,5.5rem)]"
          >
            {HEADLINES.map((lines, i) => (
              <p
                key={i}
                className={`pp-hero-headline col-start-1 row-start-1 self-end text-balance ${i > 0 ? "invisible" : ""}`}
              >
                {lines.map((line, l) => (
                  <span key={l}>
                    {line.map((w, k) => {
                      const accent = w.startsWith("*");
                      return (
                        <span key={k}>
                          <span
                            className={`pp-hero-word inline-block will-change-transform ${
                              accent ? "type-accent text-primary-text" : ""
                            }`}
                          >
                            {accent ? w.slice(1) : w}
                          </span>
                          {k < line.length - 1 || l < lines.length - 1
                            ? " "
                            : ""}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* 2. The original isometric city, centre-right, bleeding past the container */}
        <div
          ref={sceneBox}
          className="relative -mr-[4%] mt-8 w-[104%] md:ml-auto md:mr-[-2%] md:w-[88%] lg:col-span-8 lg:col-start-5 lg:row-span-3 lg:row-start-1 lg:mr-[-7vw] xl:mr-[-8vw] lg:mt-20 lg:w-[clamp(720px,62vw,980px)] lg:max-w-none lg:self-start lg:justify-self-end"
        >
          <div className="pp-hero-depth-scene">
            <div ref={pauseRef} className="pp-hero-scene" data-hero-anim>
              <HeroScene />
            </div>
          </div>
        </div>

        {/* 3. Explanation and actions — bottom-left corner space */}
        <div className="relative z-10 mt-10 max-w-[27rem] sm:mt-12 md:max-w-xl lg:col-span-4 lg:col-start-1 lg:row-start-3 lg:mt-6 lg:self-end">
          <p
            className="pp-hero-sub type-lead text-pretty text-muted-foreground"
            data-hero-anim
          >
            Discover Exomaze, a platform we are building to make buying and
            selling USDT in India easier to understand, with every step of an
            order laid out in front of you.
          </p>
          <div
            className="pp-hero-cta mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center"
            data-hero-anim
          >
            <ButtonLink to="/platform">Explore the platform</ButtonLink>
            <a
              href="#how-it-works"
              className="group inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              How it will work
              <ArrowDown
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
