import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/Button";
import { useGsap, gsap, DESKTOP_MOTION } from "@/hooks/use-gsap";
import { useReveal } from "@/hooks/use-reveal";
import dashboard1040 from "@/assets/showcase/pennyx-dashboard-desktop-1040.webp";
import dashboard1920 from "@/assets/showcase/pennyx-dashboard-desktop-1920.webp";
import order560 from "@/assets/showcase/pennyx-order-mobile-560.webp";
import order900 from "@/assets/showcase/pennyx-order-mobile-900.webp";

const FEATURES = [
  ["Your account", "Profile, verification and payout accounts in one place."],
  [
    "Buy and sell screens",
    "Amount, network and wallet, with the details shown before you confirm.",
  ],
  [
    "Order tracking",
    "A clear status for every order, from creation to completion.",
  ],
  ["Help inside the app", "Raise a question about an order from your account."],
];

/**
 * Platform showcase: the deep-green band of the page. Both devices are captures of the real
 * customer portal with demonstration data: the dashboard, and the same order being tracked on
 * a phone. On desktop the two layers drift at different speeds; on mobile the phone, which is
 * the readable one at that width, sits centred over the foot of the dashboard.
 */
export function Showcase() {
  const reveal = useReveal();
  const parallax = useGsap(
    ({ root }) => {
      const scrub = {
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      };
      gsap.fromTo(
        root.querySelectorAll(".pp-par-desk"),
        { y: 40 },
        { y: -30, ease: "none", scrollTrigger: scrub },
      );
      gsap.fromTo(
        root.querySelectorAll(".pp-par-phone"),
        { y: 110 },
        { y: -70, ease: "none", scrollTrigger: scrub },
      );
    },
    [],
    DESKTOP_MOTION,
  );

  return (
    <SectionShell
      id="platform"
      pad="product"
      className="bg-ink text-ink-foreground"
      node={false}
    >
      <div ref={reveal}>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <SectionHeader
            tone="inverse"
            className="md:col-span-7"
            eyebrow="The platform"
            title={
              <>
                Everything about your orders,{" "}
                <span className="type-accent text-primary">in one place</span>.
              </>
            }
          />
          <div className="md:col-span-5" data-reveal-group>
            <p data-reveal className="type-lead text-pretty text-ink-muted">
              A first look at the PennyX app we are building. These screens are
              illustrative and will change as we get closer to launch.
            </p>
            <div data-reveal className="mt-6">
              <ButtonLink to="/platform" variant="inverse">
                See the platform
              </ButtonLink>
            </div>
          </div>
        </div>

        <div
          ref={parallax}
          data-reveal-item
          className="relative mt-14 md:mt-20"
        >
          <div className="relative">
            <div className="pp-par-desk md:w-[80%]">
              <img
                src={dashboard1040}
                srcSet={`${dashboard1040} 1040w, ${dashboard1920} 1920w`}
                sizes="(min-width: 1280px) 950px, (min-width: 768px) 76vw, 92vw"
                width={1920}
                height={1266}
                loading="lazy"
                decoding="async"
                alt="PennyX dashboard on desktop: USDT purchased, order counts, verified identity, recent activity and the Buy USDT panel."
                className="block h-auto w-full rounded-[2.28%/3.46%] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.65)]"
              />
            </div>
            <div className="pp-par-phone relative mx-auto -mt-[14%] w-[58%] max-w-[17rem] md:absolute md:right-0 md:top-[8%] md:mt-0 md:w-[25%] md:max-w-none">
              <img
                src={order560}
                srcSet={`${order560} 560w, ${order900} 900w`}
                sizes="(min-width: 1280px) 296px, (min-width: 768px) 24vw, 56vw"
                width={900}
                height={1882}
                loading="lazy"
                decoding="async"
                alt="PennyX order tracking on a phone: a Buy USDT order on TRC20 with payment submitted and verification in progress."
                className="block h-auto w-full rounded-[15%/7.17%] shadow-[0_36px_70px_-24px_rgba(0,0,0,0.6),0_4px_36px_rgba(16,40,28,0.28)]"
              />
            </div>
          </div>
          <p className="mt-8 text-xs text-ink-muted md:mt-20">
            PennyX customer portal shown with demonstration data.
          </p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([title, body]) => (
            <li key={title} data-reveal-item className="bg-ink p-6">
              <h3 className="font-display text-base font-semibold text-ink-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
