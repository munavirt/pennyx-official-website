import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { SectionHeader } from "@/components/site/SectionHeader";
import {
  SECURITY_GROUPS,
  STATUS_HELP,
  STATUS_LABEL,
  NOT_CLAIMED,
  USER_TIPS,
  type SecurityStatus,
} from "@/content/security";
import { useReveal } from "@/hooks/use-reveal";

const STATUS_STYLE: Record<SecurityStatus, string> = {
  verified: "border-primary bg-primary-strong text-primary-foreground",
  "in-code": "border-primary/40 bg-accent-soft text-primary-text",
  partial: "border-warning/40 bg-warning-soft text-warning",
  planned: "border-input bg-background text-foreground",
  unavailable: "border-border bg-surface text-muted-foreground",
};

function StatusTag({ status }: { status: SecurityStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function SecurityPage() {
  const reveal = useReveal();
  const used = Array.from(
    new Set(SECURITY_GROUPS.flatMap((g) => g.items.map((i) => i.status))),
  );
  return (
    <>
      <PageHero
        crumbs={[["Security"]]}
        eyebrow="Security"
        title="What is built, what is planned, and what is not."
        lead="Exomaze has not launched, so nothing on this page is running in production yet. Each item says plainly where it stands, based on the platform's current code."
      />
      <div ref={reveal}>
        <section className="border-b border-border bg-surface py-10">
          <Container>
            <h2 className="type-eyebrow mb-5 text-muted-foreground">
              How to read this page
            </h2>
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {used.map((s) => (
                <div key={s}>
                  <dt>
                    <StatusTag status={s} />
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {STATUS_HELP[s]}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {SECURITY_GROUPS.map((g, gi) => (
          <section
            key={g.id}
            aria-labelledby={`sec-${g.id}`}
            className={`py-16 lg:py-20 ${gi ? "border-t border-border" : ""}`}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                  <h2 id={`sec-${g.id}`} className="type-h2 text-foreground">
                    {g.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {g.intro}
                  </p>
                </div>
                <ul className="divide-y divide-border border-y border-border lg:col-span-8">
                  {g.items.map((item) => (
                    <li key={item.title} data-reveal-item className="py-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                        <h3 className="type-h3 text-foreground">
                          {item.title}
                        </h3>
                        <StatusTag status={item.status} />
                      </div>
                      <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        ))}

        <section className="border-t border-border bg-surface py-16 lg:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <SectionHeader
                  eyebrow="Keeping yourself safe"
                  title="What you can do"
                />
                <ul className="mt-8 space-y-4">
                  {USER_TIPS.map((t) => (
                    <li
                      key={t}
                      data-reveal-item
                      className="flex gap-3 leading-relaxed text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[1.5px] w-4 shrink-0 bg-primary"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-border bg-background p-7 sm:p-9">
                <h2 className="type-h3 text-foreground">
                  What we do not claim
                </h2>
                <ul className="mt-5 space-y-3">
                  {NOT_CLAIMED.map((t) => (
                    <li
                      key={t}
                      className="leading-relaxed text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
