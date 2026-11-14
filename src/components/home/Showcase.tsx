import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/Button";
import { DesktopPreview, PhonePreview } from "@/components/product/Previews";
import { useGsap, gsap, DESKTOP_MOTION } from "@/hooks/use-gsap";
import { useReveal } from "@/hooks/use-reveal";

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
 * Platform showcase: the deep-green band of the page. A desktop dashboard preview with a
 * phone preview overlapping it; on desktop the two layers drift at different speeds.
 * On mobile the dashboard is replaced by two phone screens designed for the width.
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
              A first look at the Exomaze app we are building. These screens are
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
          {/* Desktop + tablet: dashboard with an overlapping phone */}
          <div className="relative hidden md:block">
            <div className="pp-par-desk md:mr-[18%] lg:mr-[22%]">
              <DesktopPreview />
            </div>
            <div className="pp-par-phone absolute -bottom-10 right-0 md:scale-90 lg:right-[2%] lg:scale-100">
              <PhonePreview screen="track" />
            </div>
          </div>
          {/* Mobile: two phone screens side by side, scrolled horizontally */}
          <div
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:hidden"
            tabIndex={0}
            aria-label="App screen previews"
          >
            <PhonePreview screen="buy" className="snap-center" />
            <PhonePreview screen="track" className="snap-center" />
          </div>
          <p className="mt-6 text-xs text-ink-muted md:mt-16">
            Illustrative preview of the Exomaze app. Not live data.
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
