import { useEffect, useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";
import { ScrollTrigger } from "@/hooks/use-gsap";

/**
 * Accessible accordion (disclosure pattern): each question is a button with aria-expanded
 * controlling a labelled region. One answer open at a time; the first is open by default.
 */
export function FaqAccordion({
  items,
  headingLevel = 3,
  defaultOpen = 0,
}: {
  items: Faq[];
  headingLevel?: 3 | 4;
  defaultOpen?: number | null;
}) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const H = headingLevel === 3 ? "h3" : "h4";

  // Heights change: let pinned/scroll-triggered content below recalculate.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 320);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((faq, i) => {
        const isOpen = open === i;
        const qid = `${uid}-q-${i}`;
        const aid = `${uid}-a-${i}`;
        return (
          <div key={faq.id}>
            <H className="m-0">
              <button
                type="button"
                id={qid}
                aria-expanded={isOpen}
                aria-controls={aid}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.0625rem] font-medium text-foreground transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-lg"
              >
                <span>{faq.question}</span>
                <Plus
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45 text-primary-text" : "text-muted-foreground"}`}
                />
              </button>
            </H>
            <div
              id={aid}
              role="region"
              aria-labelledby={qid}
              hidden={!isOpen}
              className="pb-6 pr-8"
            >
              {faq.answer.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="max-w-2xl text-[0.9875rem] leading-relaxed text-muted-foreground"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
