import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { GuideScene } from "@/components/illustrations/BrandScenes";
import { GUIDES, readingMinutes } from "@/content/guides";
import { useReveal } from "@/hooks/use-reveal";

export default function LearnPage() {
  const reveal = useReveal();
  return (
    <>
      <PageHero
        crumbs={[["Learn"]]}
        eyebrow="Learn"
        title={
          <>
            USDT, explained{" "}
            <span className="type-accent text-primary-text">plainly</span>.
          </>
        }
        lead="Three short guides for anyone new to USDT, or anyone who wants to transfer it with more confidence. They are general information, not financial advice."
      />
      <section ref={reveal} className="py-16 lg:py-24">
        <Container>
          <ol className="space-y-6 lg:space-y-8">
            {GUIDES.map((g, i) => (
              <li key={g.slug} data-reveal-item>
                <Link
                  to={`/learn/${g.slug}`}
                  className="group grid items-center gap-8 rounded-[2rem] border border-border bg-card p-6 transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-8 md:grid-cols-12 md:gap-12 lg:p-10"
                >
                  <div
                    className={`rounded-3xl px-8 py-6 md:col-span-5 ${i % 2 ? "bg-surface md:order-2" : "bg-accent-soft"}`}
                  >
                    <div className="mx-auto max-w-[300px]">
                      <GuideScene kind={g.art} />
                    </div>
                  </div>
                  <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : ""}`}>
                    <p className="text-sm font-medium text-muted-foreground">
                      <span className="font-display font-semibold text-primary-text">
                        Guide {i + 1}
                      </span>{" "}
                      · {g.tag} · {readingMinutes(g)} min read
                    </p>
                    <h2 className="type-h2 mt-3 text-balance text-foreground transition-colors group-hover:text-primary-text">
                      {g.title}
                    </h2>
                    <p className="type-lead mt-4 max-w-xl text-pretty text-muted-foreground">
                      {g.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                      Read the guide
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
