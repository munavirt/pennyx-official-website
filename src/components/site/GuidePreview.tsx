import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GuideScene } from "@/components/illustrations/BrandScenes";
import { readingMinutes, type Guide } from "@/content/guides";

/**
 * Guide preview. `feature` = large editorial block (art above, big title); `row` = compact
 * horizontal entry (art beside the text). The whole block is one link.
 */
export function GuidePreview({
  guide,
  variant = "row",
  headingLevel = 3,
}: {
  guide: Guide;
  variant?: "feature" | "row";
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const minutes = readingMinutes(guide);
  const meta = (
    <p className="text-xs font-medium text-muted-foreground">
      <span className="text-primary-text">{guide.tag}</span> · {minutes} min
      read
    </p>
  );
  const cta = (
    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
      Read the guide
      <ArrowRight
        size={15}
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1"
      />
    </span>
  );

  if (variant === "feature") {
    return (
      <Link
        to={`/learn/${guide.slug}`}
        data-reveal-item
        className="group block h-full rounded-[2rem] border border-border bg-card p-6 transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-8"
      >
        <div className="rounded-3xl bg-accent-soft px-8 py-8">
          <div className="mx-auto max-w-[340px]">
            <GuideScene kind={guide.art} />
          </div>
        </div>
        <div className="mt-7">
          {meta}
          <H className="type-h2 mt-3 text-balance text-foreground transition-colors group-hover:text-primary-text">
            {guide.title}
          </H>
          <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            {guide.summary}
          </p>
          {cta}
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/learn/${guide.slug}`}
      data-reveal-item
      className="group grid grid-cols-[7.5rem_1fr] items-center gap-5 rounded-3xl border border-border bg-card p-5 transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:grid-cols-[10rem_1fr] sm:gap-7 sm:p-6"
    >
      <div className="rounded-2xl bg-surface p-3">
        <GuideScene kind={guide.art} />
      </div>
      <div>
        {meta}
        <H className="type-h3 mt-2 text-balance text-foreground transition-colors group-hover:text-primary-text">
          {guide.title}
        </H>
        <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground sm:block">
          {guide.summary}
        </p>
        {cta}
      </div>
    </Link>
  );
}
