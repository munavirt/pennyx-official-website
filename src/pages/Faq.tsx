import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { FAQS, type Faq } from "@/content/faqs";
import { useReveal } from "@/hooks/use-reveal";

const GROUPS: Faq["group"][] = [
  "About Exomaze",
  "USDT and networks",
  "Accounts and orders",
];

export default function FaqPage() {
  const reveal = useReveal();
  return (
    <>
      <PageHero
        crumbs={[["FAQ"]]}
        eyebrow="FAQ"
        title="Frequently asked questions."
        lead="Straight answers about Exomaze, USDT and how the platform will work."
      />
      <section ref={reveal} className="py-16 lg:py-24">
        <Container>
          <div className="space-y-16">
            {GROUPS.map((group) => (
              <div key={group} className="grid gap-8 lg:grid-cols-12 lg:gap-16">
                <h2
                  data-reveal-item
                  className="type-h3 text-foreground lg:col-span-4"
                >
                  {group}
                </h2>
                <div data-reveal-item className="lg:col-span-8">
                  <FaqAccordion
                    items={FAQS.filter((f) => f.group === group)}
                    headingLevel={3}
                    defaultOpen={null}
                  />
                </div>
              </div>
            ))}
          </div>
          <p data-reveal-item className="mt-16 w-fit text-muted-foreground">
            Didn&rsquo;t find your answer?{" "}
            <Link
              to="/contact"
              className="font-semibold text-primary-text underline underline-offset-4"
            >
              Send us a message
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
