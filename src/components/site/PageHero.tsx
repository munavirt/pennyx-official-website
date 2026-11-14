import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import { useReveal } from "@/hooks/use-reveal";

/** Breadcrumb trail starting at Home. The last crumb (no link) is the current page. */
export function Breadcrumb({
  crumbs,
  className = "",
}: {
  crumbs: [string, string?][];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <li>
          <Link
            to="/"
            className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            Home
          </Link>
        </li>
        {crumbs.map(([label, to]) => (
          <li key={label} className="flex items-center gap-1.5">
            <ChevronRight size={14} aria-hidden="true" />
            {to ? (
              <Link
                to={to}
                className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Inner-page hero. Breadcrumb, eyebrow, H1, lead, optional status and actions; an optional
 * illustration sits beside the text on desktop and below it on mobile.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  status,
  actions,
  art,
  artTone = "soft",
}: {
  crumbs: [string, string?][];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  art?: ReactNode;
  artTone?: "soft" | "surface" | "none";
}) {
  const ref = useReveal();
  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-border pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40"
    >
      <Container>
        <Breadcrumb crumbs={crumbs} className="mb-10" />
        <div
          className={`grid items-center gap-12 ${art ? "lg:grid-cols-12 lg:gap-16" : ""}`}
        >
          <div
            className={art ? "lg:col-span-6" : "max-w-3xl"}
            data-reveal-group
          >
            {eyebrow && (
              <p data-reveal className="type-eyebrow mb-5 text-primary-text">
                {eyebrow}
              </p>
            )}
            <h1 data-reveal className="type-h1 text-balance text-foreground">
              {title}
            </h1>
            {lead && (
              <p
                data-reveal
                className="type-lead mt-6 max-w-2xl text-pretty text-muted-foreground"
              >
                {lead}
              </p>
            )}
            {status && (
              <div data-reveal className="mt-7">
                {status}
              </div>
            )}
            {actions && (
              <div
                data-reveal
                className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                {actions}
              </div>
            )}
          </div>
          {art && (
            <div className="lg:col-span-6" data-reveal-item>
              <div
                className={`mx-auto max-w-[560px] rounded-[2rem] ${
                  artTone === "soft"
                    ? "bg-accent-soft px-6 py-8 sm:px-10"
                    : artTone === "surface"
                      ? "bg-surface px-6 py-8 sm:px-10"
                      : ""
                }`}
              >
                {art}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
