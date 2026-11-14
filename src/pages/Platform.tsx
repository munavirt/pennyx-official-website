import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { LAUNCH } from "@/content/launch";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { ButtonLink } from "@/components/site/Button";
import {
  DesktopPreview,
  ORDER_STEPS,
  OrderSteps,
  PhonePreview,
  PreviewLabel,
} from "@/components/product/Previews";
import { useReveal } from "@/hooks/use-reveal";
import { useGsap, gsap, DESKTOP_MOTION } from "@/hooks/use-gsap";

const STEP_HELP = [
  "Your order exists, with the amount, network and wallet or bank account you chose.",
  "You have paid or transferred as instructed and submitted the details.",
  "The Exomaze team is checking the payment or the incoming USDT.",
  "The USDT or the rupee payout has been sent, and the order is closed.",
];

export default function PlatformPage() {
  const reveal = useReveal();
  const parallax = useGsap(
    ({ root }) => {
      gsap.fromTo(
        root.querySelectorAll(".pp-plat-desk"),
        { y: 50, rotateX: 6 },
        {
          y: 0,
          rotateX: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "center center",
            scrub: 0.6,
          },
        },
      );
    },
    [],
    DESKTOP_MOTION,
  );

  return (
    <>
      <PageHero
        crumbs={[["Platform"]]}
        eyebrow="The platform"
        title={
          <>
            A first look at the{" "}
            <span className="type-accent text-primary-text">Exomaze app</span>.
          </>
        }
        lead="Your account, the buying and selling screens and order tracking, as they are designed today. These screens may change as we finish building the app."
      />

      <div ref={reveal}>
        <section
          ref={parallax}
          className="relative overflow-hidden bg-surface py-16 [perspective:1400px] lg:py-24"
        >
          <Container>
            {/* Reveal on the wrapper; the scroll tilt drives .pp-plat-desk itself. */}
            <div className="hidden md:block" data-reveal-item>
              <div className="pp-plat-desk">
                <DesktopPreview />
              </div>
            </div>
            <div className="flex justify-center md:hidden" data-reveal-item>
              <PhonePreview screen="account" />
            </div>
            <PreviewLabel className="mt-6 text-center md:mt-16 md:text-left" />
          </Container>
        </section>

        <section className="py-20 lg:py-28">
          <Container>
            <div className="grid items-center gap-12 md:grid-cols-12 lg:gap-16">
              <div
                className="flex justify-center md:col-span-5 md:order-2"
                data-reveal-item
              >
                <PhonePreview screen="account" />
              </div>
              <div className="md:col-span-7">
                <SectionHeader
                  eyebrow="Your account"
                  title="Everything about you, kept in one place."
                  lead="Your profile, identity verification and the bank accounts for payouts will each have their own clear screen."
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="border-y border-border bg-surface py-20 lg:py-28">
          <Container>
            <SectionHeader
              align="center"
              eyebrow="Buying and selling"
              title="Two screens that ask only for what an order needs."
              lead="Choose the amount, the network and where the USDT or rupees should go. The details for your order are shown before you confirm."
            />
            <div
              className="mt-14 flex flex-col items-center justify-center gap-10 sm:flex-row sm:items-start"
              data-reveal-item
            >
              <figure className="text-center">
                <PhonePreview screen="buy" />
                <figcaption className="mt-4 text-sm font-medium text-muted-foreground">
                  Buy USDT
                </figcaption>
              </figure>
              <figure className="text-center sm:mt-16">
                <PhonePreview screen="sell" />
                <figcaption className="mt-4 text-sm font-medium text-muted-foreground">
                  Sell USDT
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        <section className="py-20 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Order tracking"
                  title="Always know where your order stands."
                  lead="Every order will move through the same four statuses, and every change is recorded."
                />
                <div
                  className="mt-8 max-w-xs rounded-3xl border border-border bg-card p-6"
                  data-reveal-item
                >
                  <OrderSteps current={2} />
                </div>
              </div>
              <dl className="divide-y divide-border border-y border-border lg:col-span-7">
                {ORDER_STEPS.map((step, i) => (
                  <div
                    key={step}
                    data-reveal-item
                    className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
                  >
                    <dt className="font-display font-semibold text-foreground">
                      {step}
                    </dt>
                    <dd className="leading-relaxed text-muted-foreground">
                      {STEP_HELP[i]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      </div>

      <CtaBand
        title={LAUNCH.title}
        body={`${LAUNCH.body} This website never asks for your wallet keys or bank details.`}
      >
        <ButtonLink to="/security" variant="inverse">
          How we approach security
        </ButtonLink>
      </CtaBand>
    </>
  );
}
