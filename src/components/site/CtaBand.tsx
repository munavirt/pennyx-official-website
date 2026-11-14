import type { ReactNode } from "react";
import { Container } from "./Container";

/** Closing band for inner pages: a short statement and one or two links. */
export function CtaBand({
  title,
  body,
  children,
}: {
  title: ReactNode;
  body?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-8 rounded-[2rem] bg-ink px-7 py-12 text-ink-foreground sm:px-12 md:flex-row md:items-end md:justify-between lg:px-16 lg:py-16">
          <div className="max-w-xl">
            <h2 className="type-h2 text-balance text-ink-foreground">
              {title}
            </h2>
            {body && (
              <p className="type-lead mt-4 text-pretty text-ink-muted">
                {body}
              </p>
            )}
          </div>
          {children && (
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
