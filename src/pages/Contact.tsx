import { Breadcrumb } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  ContactMethods,
  ContactPill,
} from "@/components/contact/ContactMethods";
import { useReveal } from "@/hooks/use-reveal";

/**
 * /contact — a company contact page: introduction, phone, email and registered office on
 * the left; the shared enquiry form, larger and pinned while you read, on the right.
 */
export default function ContactPage() {
  const reveal = useReveal();
  return (
    <section
      ref={reveal}
      className="relative pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <Container>
        <Breadcrumb crumbs={[["Contact"]]} className="mb-10" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <div className="lg:col-span-5" data-reveal-group>
            <div data-reveal>
              <ContactPill>Contact Exomaze</ContactPill>
            </div>
            <h1
              data-reveal
              className="mt-6 text-balance font-display text-[clamp(2.5rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground"
            >
              Let&rsquo;s talk about{" "}
              <span className="type-accent text-primary-text">
                what&rsquo;s next
              </span>
              .
            </h1>
            <p
              data-reveal
              className="type-lead mt-6 max-w-xl text-pretty text-muted-foreground"
            >
              Have a question about Exomaze or Penny Black Labs? We&rsquo;d be
              happy to hear from you. Call or email our team directly.
            </p>

            <div data-reveal className="mt-10">
              <ContactMethods variant="detailed" />
            </div>

            <p
              data-reveal
              className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground"
            >
              Exomaze has not launched, so there are no customer accounts or
              orders yet. Once the platform is available, help with an order
              will be handled inside your account.
            </p>
          </div>

          <div className="lg:col-span-7" data-reveal-item>
            <ContactForm size="large" className="lg:sticky lg:top-28" />
          </div>
        </div>
      </Container>
    </section>
  );
}
