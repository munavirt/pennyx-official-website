import { ButtonLink } from "@/components/site/Button";
import { LAUNCH } from "@/content/launch";
import { LandmarkScene } from "@/components/illustrations/BrandScenes";
import { RouteSegment } from "@/components/route/RouteSegment";
import { useGsap, gsap } from "@/hooks/use-gsap";
import {
  ENTRANCE,
  entranceDirection,
  entranceFrom,
  playOnView,
} from "@/hooks/use-reveal";
import { useOffscreenPause } from "@/hooks/use-offscreen-pause";

/**
 * Final CTA: the page rail ends here, turning into the panel; the Exomaze landmark is
 * the illustration where the route arrives.
 */
export function FinalCta() {
  const pause = useOffscreenPause<HTMLDivElement>();
  const ref = useGsap(({ root }) => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      paused: true,
    });
    const text = q(".pp-cta-text")[0];
    const art = q(".pp-cta-art")[0];
    const done = { opacity: 1, x: 0, y: 0, duration: ENTRANCE.duration };
    tl.from(q(".pp-cta-panel"), { opacity: 0, y: 30, duration: 0.8 });
    if (text)
      tl.fromTo(
        text.children,
        entranceFrom(entranceDirection(text, root)),
        { ...done, stagger: ENTRANCE.stagger },
        0.2,
      );
    if (art)
      tl.fromTo(
        art,
        entranceFrom(entranceDirection(art, root)),
        { ...done, duration: 1 },
        0.35,
      );
    return playOnView(root, tl);
  });

  return (
    <section
      ref={ref}
      id="cta"
      aria-labelledby="cta-title"
      className="relative px-5 pb-20 pt-6 sm:px-8 lg:pb-28"
    >
      <RouteSegment className="bottom-1/2" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[27px] top-0 z-[5] hidden h-1/2 w-8 rounded-bl-[1.5rem] border-b-[1.5px] border-l-[1.5px] border-primary lg:block"
      />
      <div data-reveal-frame className="relative mx-auto max-w-7xl lg:pl-16">
        <div className="pp-cta-panel relative overflow-hidden rounded-[2.25rem] border border-primary/25 bg-accent-soft">
          <div className="grid items-center gap-4 lg:grid-cols-12">
            <div className="pp-cta-text px-7 pt-12 sm:px-12 lg:col-span-6 lg:py-20 lg:pl-16 lg:pr-0">
              <p className="type-eyebrow text-primary-text">Exomaze</p>
              <h2
                id="cta-title"
                className="type-h2 mt-4 text-balance text-foreground"
              >
                We&rsquo;re building something{" "}
                <span className="type-accent">for you</span>.
              </h2>
              <p className="type-lead mt-5 max-w-md text-pretty text-muted-foreground">
                {LAUNCH.body}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ButtonLink to="/platform">Explore the platform</ButtonLink>
                <ButtonLink to="/learn" variant="text" arrow={false}>
                  Read the guides
                </ButtonLink>
              </div>
            </div>
            <div
              ref={pause}
              className="pp-cta-art px-6 pb-8 sm:px-12 lg:col-span-6 lg:py-10 lg:pr-12"
            >
              <div className="mx-auto max-w-[560px]">
                <LandmarkScene />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
