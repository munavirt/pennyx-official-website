import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/site/Container";
import { GuidePreview } from "@/components/site/GuidePreview";
import { GuideScene } from "@/components/illustrations/BrandScenes";
import { GUIDES, findGuide, readingMinutes } from "@/content/guides";
import { useReveal } from "@/hooks/use-reveal";
import NotFoundPage from "./NotFound";

/** Single guide (/learn/:slug). Keyed by slug so moving between guides replays entrances. */
export default function GuidePage() {
  const { slug } = useParams();
  return <GuideArticle key={slug} slug={slug} />;
}

/** Article with an in-page contents list and related guides. */
function GuideArticle({ slug }: { slug: string | undefined }) {
  const reveal = useReveal();
  const guide = findGuide(slug);
  if (!guide) return <NotFoundPage />;
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div ref={reveal}>
      <article>
        <header className="border-b border-border pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
          <Container>
            <Link
              to="/learn"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              data-reveal-item
            >
              <ArrowLeft size={15} aria-hidden="true" /> All guides
            </Link>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7" data-reveal-group>
                <p
                  data-reveal
                  className="text-sm font-medium text-muted-foreground"
                >
                  <span className="text-primary-text">{guide.tag}</span> ·{" "}
                  {readingMinutes(guide)} min read
                </p>
                <h1
                  data-reveal
                  className="type-h1 mt-4 text-balance text-foreground"
                >
                  {guide.title}
                </h1>
                <p
                  data-reveal
                  className="type-lead mt-6 max-w-2xl text-pretty text-muted-foreground"
                >
                  {guide.intro}
                </p>
              </div>
              <div className="lg:col-span-5" data-reveal-item>
                <div className="mx-auto max-w-[420px] rounded-[2rem] bg-accent-soft px-8 py-8">
                  <GuideScene kind={guide.art} />
                </div>
              </div>
            </div>
          </Container>
        </header>

        <Container className="py-14 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <nav
              aria-label="In this guide"
              className="lg:col-span-3"
              data-reveal-item
            >
              <div className="lg:sticky lg:top-28">
                <p className="type-eyebrow mb-4 text-muted-foreground">
                  In this guide
                </p>
                <ol className="space-y-1 border-l border-border">
                  {guide.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <div className="prose-exomaze max-w-[68ch] lg:col-span-8">
              {guide.sections.map((s) => (
                <section
                  key={s.id}
                  aria-labelledby={s.id}
                  data-reveal-item
                  data-reveal-from="up"
                >
                  <h2 id={s.id}>{s.heading}</h2>
                  {s.paragraphs?.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                  {s.items && (
                    <ul>
                      {s.items.map((it) => (
                        <li key={it.slice(0, 32)}>{it}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <p
                data-reveal-item
                data-reveal-from="up"
                className="!mt-12 rounded-2xl bg-surface p-5 text-sm leading-relaxed text-muted-foreground"
              >
                This guide is general information, not financial, legal or tax
                advice. Exomaze is not live yet; for the networks it supports,
                see <Link to="/networks">supported networks</Link>.
              </p>
            </div>
          </div>
        </Container>
      </article>

      <section
        aria-labelledby="more-guides"
        className="border-t border-border bg-surface py-16 lg:py-20"
      >
        <Container>
          <h2
            id="more-guides"
            data-reveal-item
            className="type-h2 w-fit text-foreground"
          >
            Keep reading
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {others.map((g) => (
              <GuidePreview key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
