import type { ComponentType } from "react";
import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import {
  AccessVignette,
  ReviewVignette,
  TrackVignette,
} from "@/components/illustrations/Vignettes";
import { VerifyVignette } from "@/components/illustrations/BrandScenes";
import { useGsap, gsap } from "@/hooks/use-gsap";
import { playOnView, useReveal } from "@/hooks/use-reveal";
import { useOffscreenPause } from "@/hooks/use-offscreen-pause";

export const HOW_STEPS: {
  title: string;
  body: string;
  art: ComponentType;
  note?: string;
}[] = [
  {
    title: "Create your account",
    body: "Sign up with your email address and set a secure password.",
    art: AccessVignette,
  },
  {
    title: "Complete verification",
    body: "Verify your Aadhaar with an OTP, and your PAN separately, before your first order.",
    art: VerifyVignette,
  },
  {
    title: "Choose your transaction",
    body: "Buy or sell, pick the amount and network, and check the details before you confirm.",
    art: ReviewVignette,
  },
  {
    title: "Track your order",
    body: "Follow each status change in your account until the order is complete.",
    art: TrackVignette,
  },
];

/**
 * Four planned steps along one route. Desktop: a horizontal line with a node per step that
 * draws across, lighting each step in turn. Mobile/tablet: the same journey runs vertically.
 * The vignettes' idle loops are kept still so only the route moves.
 */
export function HowItWorks() {
  const still = useOffscreenPause<HTMLOListElement>(true);
  const head = useReveal();
  const ref = useGsap(({ root }) => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      paused: true,
    });
    tl.fromTo(
      q(".pp-step-line"),
      { scaleX: 0, scaleY: 0 },
      { scaleX: 1, scaleY: 1, duration: 1.6, ease: "power2.inOut" },
      0,
    );
    q(".pp-step").forEach((el, i) => {
      tl.from(
        el.querySelectorAll(".pp-step-art"),
        { opacity: 0, y: 24, scale: 0.96, duration: 0.6 },
        0.15 + i * 0.35,
      )
        .from(
          el.querySelectorAll(".pp-step-node"),
          { scale: 0, duration: 0.4, ease: "back.out(2)" },
          0.2 + i * 0.35,
        )
        .from(
          el.querySelectorAll(".pp-step-text"),
          { opacity: 0, y: 14, duration: 0.5 },
          0.3 + i * 0.35,
        );
    });
    return playOnView(q(".pp-steps")[0] ?? root, tl);
  });

  return (
    <SectionShell id="how-it-works" pad="product" tone="surface">
      <div ref={ref}>
        <div ref={head} className="grid gap-6 md:grid-cols-12 md:items-end">
          <SectionHeader
            className="md:col-span-8"
            eyebrow="How it will work"
            title="Four steps, from sign-up to a completed order."
          />
          <p
            data-reveal-item
            className="text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground md:col-span-4"
          >
            This is how the PennyX experience is designed. Details may change as
            we finish building the platform.
          </p>
        </div>

        <ol
          ref={still}
          className="pp-steps relative mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-x-10 md:gap-y-14 xl:grid-cols-4 xl:gap-8"
        >
          {/* xl: one horizontal route through all four nodes */}
          <span
            aria-hidden="true"
            className="pp-step-line absolute left-[12.5%] right-[12.5%] top-[calc(12rem+6px)] hidden h-[1.5px] origin-left bg-primary xl:block"
          />
          {/* below xl: a vertical route down the left of the list */}
          <span
            aria-hidden="true"
            className="pp-step-line absolute bottom-4 left-[11px] top-4 w-[1.5px] origin-top bg-primary md:hidden"
          />

          {HOW_STEPS.map((step, i) => {
            const Art = step.art;
            return (
              <li key={step.title} className="pp-step relative pl-10 md:pl-0">
                <div className="pp-step-art mx-auto hidden h-44 w-full max-w-[220px] md:block">
                  <Art />
                </div>
                <span
                  aria-hidden="true"
                  className="pp-step-node absolute left-[5px] top-1 block size-[14px] rounded-full border-[3px] border-background bg-primary ring-1 ring-primary md:relative md:left-auto md:top-auto md:mx-auto md:mt-4 xl:mt-4"
                />
                <div className="pp-step-text md:mt-6 md:text-center">
                  <p className="font-display text-sm font-semibold text-primary-text">
                    Step {i + 1}
                  </p>
                  <h3 className="type-h3 mt-1 text-foreground">{step.title}</h3>
                  <p className="mx-auto mt-2 max-w-[17rem] text-[0.9375rem] leading-relaxed text-muted-foreground md:max-w-xs">
                    {step.body}
                  </p>
                  {step.note && (
                    <p className="mt-3 inline-flex rounded-full border border-primary/40 bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-primary-text">
                      {step.note}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionShell>
  );
}
