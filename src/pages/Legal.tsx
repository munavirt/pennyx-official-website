import { Link, useParams } from "react-router-dom";
import { FileWarning } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LEGAL_DOCS, findLegalDoc } from "@/content/legal";
import { useReveal } from "@/hooks/use-reveal";
import NotFoundPage from "./NotFound";

/**
 * Legal reading layout. No approved legal text exists, so each section shows only what it
 * will cover. Pages are noindex and excluded from the sitemap until reviewed.
 */
export default function LegalPage() {
  const { doc: slug } = useParams();
  // Keyed by document so moving between legal pages replays entrances.
  return <LegalDoc key={slug} slug={slug} />;
}

function LegalDoc({ slug }: { slug: string | undefined }) {
  const reveal = useReveal();
  const doc = findLegalDoc(slug);
  if (!doc) return <NotFoundPage />;

  return (
    <article ref={reveal}>
      <header className="border-b border-border pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-40">
        <Container>
          <div className="max-w-3xl" data-reveal-group>
            <p data-reveal className="type-eyebrow text-primary-text">
              Legal
            </p>
            <h1 data-reveal className="type-h1 mt-4 text-foreground">
              {doc.title}
            </h1>
            <p
              data-reveal
              className="type-lead mt-5 max-w-2xl text-muted-foreground"
            >
              {doc.summary}
            </p>
            <div
              data-reveal
              role="note"
              className="mt-8 flex max-w-3xl gap-3 rounded-2xl border border-warning/30 bg-warning-soft p-5 text-sm leading-relaxed text-foreground"
            >
              <FileWarning
                size={18}
                className="mt-0.5 shrink-0 text-warning"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold">
                  Draft structure — not a published policy.
                </strong>{" "}
                The final text of this document is being prepared and will be
                reviewed by a qualified legal professional in India before
                Exomaze launches. Nothing on this page creates any obligation.
              </p>
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Sections" className="lg:col-span-3" data-reveal-item>
            <div className="lg:sticky lg:top-28">
              <p className="type-eyebrow mb-4 text-muted-foreground">
                Contents
              </p>
              <ol className="space-y-1 border-l border-border">
                {doc.sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground hover:border-primary hover:text-foreground"
                    >
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="type-eyebrow mb-3 mt-10 text-muted-foreground">
                Other documents
              </p>
              <ul className="space-y-1">
                {LEGAL_DOCS.filter((d) => d.slug !== doc.slug).map((d) => (
                  <li key={d.slug}>
                    <Link
                      to={`/legal/${d.slug}`}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="prose-exomaze max-w-[68ch] lg:col-span-8">
            {doc.sections.map((s, i) => (
              <section
                key={s.id}
                aria-labelledby={s.id}
                data-reveal-item
                data-reveal-from="up"
              >
                <h2 id={s.id}>
                  {i + 1}. {s.heading}
                </h2>
                <p className="text-muted-foreground">
                  <em>To be completed after legal review.</em> This section will
                  cover: {s.covers.charAt(0).toLowerCase() + s.covers.slice(1)}
                </p>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </article>
  );
}
