import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/Button";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { HOME_FAQ_IDS, faqsById } from "@/content/faqs";
import { useReveal } from "@/hooks/use-reveal";

/** Homepage FAQ: five selected questions; the full list lives on /faq. */
export function Faq() {
  const ref = useReveal();
  return (
    <SectionShell id="faq" pad="product">
      <div ref={ref} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="FAQ"
            title="The practical answers, up front."
          />
          <div data-reveal-item className="mt-8 w-fit">
            <ButtonLink to="/faq" variant="secondary">
              All questions
            </ButtonLink>
          </div>
        </div>
        <div data-reveal-item className="lg:col-span-8">
          <FaqAccordion items={faqsById(HOME_FAQ_IDS)} />
        </div>
      </div>
    </SectionShell>
  );
}
