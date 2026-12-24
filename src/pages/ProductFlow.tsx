import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { LAUNCH } from "@/content/launch";
import { SectionHeader } from "@/components/site/SectionHeader";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { CtaBand } from "@/components/site/CtaBand";
import { ButtonLink } from "@/components/site/Button";
import { PhonePreview, PreviewLabel } from "@/components/product/Previews";
import { BuyScene, SellScene } from "@/components/illustrations/BrandScenes";
import { NetworkStrip } from "@/components/home/SupportedNetworks";
import { faqsById } from "@/content/faqs";
import { useReveal } from "@/hooks/use-reveal";

type Kind = "buy" | "sell";

const COPY: Record<
  Kind,
  {
    crumb: string;
    eyebrow: string;
    title: string;
    lead: string;
    steps: [string, string][];
    previewTitle: string;
    previewBody: string;
    faq: string[];
  }
> = {
  buy: {
    crumb: "Buy USDT",
    eyebrow: "Buy USDT",
    title: "Buy USDT with Indian rupees.",
    lead: "Here is how buying USDT on PennyX will work: choose an amount in INR, pay as instructed for your order, and receive USDT in your own wallet.",
    steps: [
      [
        "Start an order",
        "Enter the amount in rupees, see the conversion rate, choose a network and paste the wallet address where you want to receive USDT.",
      ],
      [
        "Review the details",
        "Check the amount, the rate and the network for your order before you confirm anything.",
      ],
      [
        "Pay as instructed",
        "Your order gets a reference and its own payment instructions. Pay and upload proof before the three-hour payment deadline, or the order may expire.",
      ],
      [
        "Verification and delivery",
        "Uploading proof does not confirm a payment. The PennyX team checks it first, and the USDT is sent only once the payment is verified. You can follow every step.",
      ],
    ],
    previewTitle: "One screen to start, one to follow.",
    previewBody:
      "The buying screen asks only for what an order needs. Once it is placed, the order page shows where things stand.",
    faq: [
      "is-it-available",
      "launch-date",
      "kyc",
      "before-transfer",
      "wrong-network",
    ],
  },
  sell: {
    crumb: "Sell USDT",
    eyebrow: "Sell USDT",
    title: "Sell USDT for Indian rupees.",
    lead: "Here is how selling USDT on PennyX will work: transfer USDT from your wallet and receive rupees in your own bank account.",
    steps: [
      [
        "Start an order",
        "Enter how much USDT you want to sell, choose the network and pick the bank account for your payout.",
      ],
      [
        "Review the details",
        "Check the amount, the rate and the network for your order before you confirm anything.",
      ],
      [
        "Transfer your USDT",
        "Send the USDT to the address shown for your order, on the same network, and submit the transfer details.",
      ],
      [
        "Verification and payout",
        "The PennyX team checks the incoming transfer, then the rupees are paid to your bank account.",
      ],
    ],
    previewTitle: "Clear about where the money goes.",
    previewBody:
      "The selling screen keeps the network and the payout account in view, because those are the details that matter most.",
    faq: [
      "is-it-available",
      "launch-date",
      "kyc",
      "wrong-network",
      "before-transfer",
    ],
  },
};

export function ProductFlow({ kind }: { kind: Kind }) {
  const c = COPY[kind];
  const reveal = useReveal();
  return (
    <>
      <PageHero
        crumbs={[[c.crumb]]}
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        art={kind === "buy" ? <BuyScene /> : <SellScene />}
        artTone={kind === "buy" ? "soft" : "surface"}
      />

      <div ref={reveal}>
        <section className="py-20 lg:py-28">
          <Container>
            <SectionHeader
              eyebrow="The process"
              title="Four steps, each one explained."
            />
            <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {c.steps.map(([title, body], i) => (
                <li
                  key={title}
                  data-reveal-item
                  className="bg-background p-7 lg:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="type-accent text-4xl text-primary"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-h3 mt-6 text-foreground">{title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-muted-foreground">
              The process may change before launch. Rates, charges and timings
              are not published yet and will be shown in the platform for each
              order.
            </p>
          </Container>
        </section>

        <section className="bg-surface py-20 lg:py-28">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Product preview"
                  title={c.previewTitle}
                  lead={c.previewBody}
                />
                <PreviewLabel className="mt-6" />
              </div>
              <div
                className="flex justify-center gap-5 overflow-hidden lg:col-span-7 lg:justify-end"
                data-reveal-item
              >
                <PhonePreview screen={kind} />
                <PhonePreview
                  screen="track"
                  className="hidden sm:block sm:translate-y-10"
                />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-20 lg:py-28">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <SectionHeader eyebrow="Networks" title="Networks" />
              </div>
              <div className="lg:col-span-8">
                <NetworkStrip />
              </div>
            </div>
          </Container>
        </section>

        <section className="border-t border-border py-20 lg:py-28">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <SectionHeader eyebrow="FAQ" title="Before you start" />
                <div className="mt-8">
                  <ButtonLink to="/faq" variant="secondary">
                    All questions
                  </ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={faqsById(c.faq)} headingLevel={3} />
              </div>
            </div>
          </Container>
        </section>
      </div>

      <CtaBand title={LAUNCH.title} body={LAUNCH.body}>
        <ButtonLink to="/learn" variant="inverse">
          Read the guides
        </ButtonLink>
      </CtaBand>
    </>
  );
}
