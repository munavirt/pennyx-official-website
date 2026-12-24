import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronDown, FileWarning } from "lucide-react";
import { Container } from "@/components/site/Container";
import { COMPANY } from "@/content/company";
import {
  LEGAL_DOCS,
  findLegalDoc,
  isDraft,
  type LegalDoc,
} from "@/content/legal";
import {
  LEGAL_TEXT,
  type LegalBlock,
  type LegalSection,
} from "@/content/legal-text";
import { useReveal } from "@/hooks/use-reveal";
import NotFoundPage from "./NotFound";

/**
 * Legal reading layout: document details, contents on the left, text on the right.
 * Drafts keep a visible warning and stay out of search (see content/legal.ts).
 */
export default function LegalPage() {
  const { doc: slug } = useParams();
  const doc = findLegalDoc(slug);
  if (!doc) return <NotFoundPage />;
  // Keyed by document so moving between legal pages replays entrances.
  return <LegalDocument key={doc.slug} doc={doc} />;
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

/** Renders the inline markup used in legal-text.ts: [label](/path) and **bold**. */
function inline(text: string): ReactNode {
  return text
    .split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/)
    .map((part, i): ReactNode => {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (link)
        return (
          <Link key={i} to={link[2]!}>
            {link[1]}
          </Link>
        );
      const bold = /^\*\*(.+)\*\*$/.exec(part);
      if (bold) return <strong key={i}>{bold[1]}</strong>;
      return <Fragment key={i}>{part}</Fragment>;
    });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{inline(block)}</p>;
  if ("sub" in block) return <h3>{block.sub}</h3>;
  if ("review" in block)
    return (
      <p className="border-l-2 border-warning/50 pl-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
        <strong className="font-semibold text-foreground">
          Still under review:
        </strong>{" "}
        {inline(block.review)}
      </p>
    );
  if ("table" in block) {
    const { caption, head, rows } = block.table;
    return (
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((c) => (
                <td key={c}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  const List = block.ordered ? "ol" : "ul";
  return (
    <List>
      {block.list.map((item) => (
        <li key={item}>{inline(item)}</li>
      ))}
    </List>
  );
}

/** Id of the section currently being read, for the contents list. */
function useActiveSection(sections: LegalSection[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    // A thin band below the header: whichever section crosses it is being read.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setActive(e.target.getAttribute("aria-labelledby"));
      },
      { rootMargin: "-20% 0px -75% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id)?.closest("section");
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [sections]);
  return active;
}

function Contents({
  sections,
  active,
}: {
  sections: LegalSection[];
  active: string | null;
}) {
  return (
    <ol className="space-y-0.5 border-l border-border">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            aria-current={active === s.id ? "location" : undefined}
            className="-ml-px flex gap-2 border-l border-transparent py-2 pl-4 text-sm leading-snug text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current]:border-primary aria-[current]:font-medium aria-[current]:text-foreground lg:py-1.5"
          >
            <span className="tabular-nums">{i + 1}.</span>
            {s.heading}
          </a>
        </li>
      ))}
    </ol>
  );
}

function LegalDocument({ doc }: { doc: LegalDoc }) {
  const reveal = useReveal();
  const sections = LEGAL_TEXT[doc.slug];
  const active = useActiveSection(sections);
  const details: [string, ReactNode][] = [
    ["Version", doc.version],
    [
      "Last updated",
      <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>,
    ],
    [
      "Effective from",
      doc.effective ? (
        <time dateTime={doc.effective}>{formatDate(doc.effective)}</time>
      ) : (
        "Not yet in effect"
      ),
    ],
    ["Company", COMPANY.legalName],
  ];

  return (
    <article ref={reveal}>
      <header className="border-b border-border pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-40 print:pt-0">
        <Container>
          <div className="max-w-3xl" data-reveal-group>
            <p data-reveal className="type-eyebrow text-primary-text">
              Legal
            </p>
            <h1
              data-reveal
              className="type-h1 mt-4 text-balance text-foreground"
            >
              {doc.title}
            </h1>
            <p
              data-reveal
              className="type-lead mt-5 max-w-2xl text-muted-foreground"
            >
              {doc.summary}
            </p>
            {isDraft(doc) && (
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
                    Draft — not a published policy.
                  </strong>{" "}
                  This text is awaiting review by a qualified legal professional
                  in India and may change before {COMPANY.product} launches. It
                  is not in effect, and nothing on this page creates any
                  obligation.
                </p>
              </div>
            )}
            <dl
              data-reveal
              className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm"
            >
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </header>

      {/* The text itself is never hidden for an entrance, so it can be searched and printed. */}
      <Container className="py-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav
            aria-label="Contents"
            className="min-w-0 lg:col-span-4 xl:col-span-3 print:hidden"
          >
            <details className="group rounded-2xl border border-border lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                Contents
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 pt-1">
                <Contents sections={sections} active={active} />
              </div>
            </details>
            <div className="hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100svh-9rem)] lg:overflow-y-auto">
              <p className="type-eyebrow mb-4 text-muted-foreground">
                Contents
              </p>
              <Contents sections={sections} active={active} />
            </div>
          </nav>

          <div className="min-w-0 max-w-[68ch] lg:col-span-8">
            <div className="prose-pennyx">
              {sections.map((s, i) => (
                <section key={s.id} aria-labelledby={s.id}>
                  <h2 id={s.id}>
                    {i + 1}. {s.heading}
                  </h2>
                  {s.body.map((block, b) => (
                    <Block key={b} block={block} />
                  ))}
                </section>
              ))}
            </div>

            <nav
              aria-labelledby="other-documents"
              className="mt-16 border-t border-border pt-8 print:hidden"
            >
              <h2
                id="other-documents"
                className="type-eyebrow text-muted-foreground"
              >
                Other documents
              </h2>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {LEGAL_DOCS.filter((d) => d.slug !== doc.slug).map((d) => (
                  <li key={d.slug}>
                    <Link
                      to={`/legal/${d.slug}`}
                      className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-foreground transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {d.title}
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </article>
  );
}
