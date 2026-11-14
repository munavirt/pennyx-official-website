import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { GuidePreview } from "@/components/site/GuidePreview";
import { GUIDES } from "@/content/guides";
import { useReveal } from "@/hooks/use-reveal";

/** Learn: one featured guide, two compact ones beside it. */
export function Insights() {
  const ref = useReveal();
  const [first, ...rest] = GUIDES;
  return (
    <SectionShell id="learn" pad="product" tone="surface">
      <div ref={ref}>
        <SectionHeader
          eyebrow="Learn"
          title={
            <>
              Understand USDT <span className="type-accent">before</span> you
              use it.
            </>
          }
          lead="Three short guides, written in plain English. No jargon, and nothing to sell."
        />
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            {first && <GuidePreview guide={first} variant="feature" />}
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:gap-8">
            {rest.map((g) => (
              <GuidePreview key={g.slug} guide={g} />
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
