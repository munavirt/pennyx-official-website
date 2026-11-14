import { SectionShell } from "@/components/route/SectionShell";
import { LazyContactForm as ContactForm } from "@/components/contact/LazyContactForm";
import {
  ContactMethods,
  ContactPill,
} from "@/components/contact/ContactMethods";
import { useReveal } from "@/hooks/use-reveal";

/**
 * Homepage contact: an editorial introduction (with phone and email) beside the shared
 * enquiry form, which sits as a white card on the section's soft surface.
 */
export function Contact() {
  const ref = useReveal();
  return (
    <SectionShell id="contact" pad="product" tone="surface">
      <div
        ref={ref}
        className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"
      >
        <div className="lg:col-span-5" data-reveal-group>
          <div data-reveal>
            <ContactPill>Get in touch</ContactPill>
          </div>
          <h2 data-reveal className="type-h2 mt-6 text-balance text-foreground">
            Let&rsquo;s talk about{" "}
            <span className="type-accent text-primary-text">
              what&rsquo;s next
            </span>
            .
          </h2>
          <p
            data-reveal
            className="type-lead mt-5 max-w-md text-pretty text-muted-foreground"
          >
            Have a question about Exomaze or Penny Black Labs? We&rsquo;d be
            happy to hear from you.
          </p>
          <div data-reveal className="mt-8">
            <ContactMethods />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal-item>
          <ContactForm />
        </div>
      </div>
    </SectionShell>
  );
}
