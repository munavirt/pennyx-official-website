import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/Button";
import { CityScene } from "@/components/illustrations/CityScene";
import { COMPANY, RELATIONSHIP } from "@/content/company";
import { useReveal } from "@/hooks/use-reveal";
import { useOffscreenPause } from "@/hooks/use-offscreen-pause";

export default function AboutPage() {
  const reveal = useReveal();
  const pause = useOffscreenPause<HTMLDivElement>();
  return (
    <>
      <PageHero
        crumbs={[["About"]]}
        eyebrow="About"
        title={
          <>
            Exomaze, from{" "}
            <span className="type-accent text-primary-text">
              Penny Black Labs
            </span>
            .
          </>
        }
        lead={`${RELATIONSHIP} We are a technology company based in Ernakulam, Kerala, building a USDT platform for people in India.`}
      />

      <div ref={reveal}>
        <section className="py-20 lg:py-28">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="What we are building"
                  title="A clearer way to buy and sell USDT."
                />
                <div
                  className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground"
                  data-reveal-group
                >
                  <p data-reveal>
                    Buying or selling USDT can be confusing, especially the
                    first time. Networks, wallet addresses, payment instructions
                    and verification all have to be right, and mistakes are hard
                    to undo.
                  </p>
                  <p data-reveal>
                    Exomaze is being built to make that process easier to
                    follow: one flow for buying, one for selling, each step
                    explained, and a clear status for every order.
                  </p>
                  <p data-reveal>
                    The platform is under construction and will be available
                    soon. Until then, this website introduces the company, the
                    product and how USDT works.
                  </p>
                </div>
              </div>
              <div ref={pause} className="lg:col-span-6" data-reveal-item>
                <div className="rounded-[2rem] bg-surface p-4 sm:p-8">
                  <CityScene idPrefix="about" viewBox="-130 255 300 195" />
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="border-y border-border bg-surface py-20 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Focus"
                  title="Only USDT. Deliberately."
                  lead="Exomaze is not a general cryptocurrency exchange, a trading platform or an investment product. Keeping to one token lets us keep every screen simple."
                />
              </div>
              <ul className="space-y-0 divide-y divide-border border-y border-border lg:col-span-7">
                {[
                  [
                    "Indian rupees in and out",
                    "Buying with INR and selling for INR, with payouts to your own bank account.",
                  ],
                  [
                    "Three USDT networks",
                    "TRON (TRC20) first, with Ethereum (ERC20) and BNB Chain (BEP20) coming soon.",
                  ],
                  [
                    "Education first",
                    "Guides that explain USDT and its risks in plain English.",
                  ],
                ].map(([t, b]) => (
                  <li key={t} data-reveal-item className="py-6">
                    <h3 className="type-h3 text-foreground">{t}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {b}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section className="py-20 lg:py-28">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Company information"
                  title="The company behind Exomaze."
                />
                <div className="mt-8">
                  <ButtonLink to="/contact" variant="secondary">
                    Contact us
                  </ButtonLink>
                </div>
              </div>
              <dl
                className="divide-y divide-border border-y border-border lg:col-span-7"
                data-reveal-item
              >
                {[
                  ["Company", COMPANY.legalName],
                  ["Incorporated", COMPANY.incorporated],
                  ["CIN", COMPANY.cin],
                  ["Registered office", COMPANY.address.lines.join(", ")],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
                  >
                    <dt className="text-sm font-medium text-muted-foreground">
                      {k}
                    </dt>
                    <dd className="font-medium text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
