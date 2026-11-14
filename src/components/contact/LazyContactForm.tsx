import { lazy, Suspense } from "react";

/**
 * The contact form (with react-hook-form and zod) is loaded on demand, keeping it out of the
 * homepage's main bundle. Pre-rendered HTML already contains the form, so there is no shift.
 */
const ContactForm = lazy(() =>
  import("./ContactForm").then((m) => ({ default: m.ContactForm })),
);

export function LazyContactForm() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[600px] rounded-[1.5rem] border border-border bg-card" />
      }
    >
      <ContactForm />
    </Suspense>
  );
}
