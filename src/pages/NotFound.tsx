import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/site/Button";
import { Container } from "@/components/site/Container";
import { CityScene } from "@/components/illustrations/CityScene";
import { useReveal } from "@/hooks/use-reveal";

const USEFUL: [string, string][] = [
  ["The platform", "/platform"],
  ["Learn about USDT", "/learn"],
  ["Frequently asked questions", "/faq"],
  ["Contact", "/contact"],
];

/** Branded 404. Pre-rendered as 404.html (served with status 404, noindex). */
export default function NotFoundPage() {
  const reveal = useReveal();
  return (
    <section ref={reveal} className="pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-40">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6" data-reveal-group>
            <p data-reveal className="type-eyebrow text-primary-text">
              Error 404
            </p>
            <h1
              data-reveal
              className="type-h1 mt-4 text-balance text-foreground"
            >
              This road doesn&rsquo;t lead anywhere.
            </h1>
            <p
              data-reveal
              className="type-lead mt-5 max-w-md text-muted-foreground"
            >
              The page you were looking for could not be found. It may have
              moved, or the link may be wrong.
            </p>
            <div data-reveal className="mt-8">
              <ButtonLink to="/">Back to the homepage</ButtonLink>
            </div>
            <ul
              data-reveal
              className="mt-10 grid gap-x-8 gap-y-1 border-t border-border pt-6 sm:grid-cols-2"
            >
              {USEFUL.map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6" aria-hidden="true" data-reveal-item>
            <div className="mx-auto max-w-[520px] rounded-[2rem] bg-surface p-6 opacity-90">
              <CityScene idPrefix="lost" viewBox="40 150 340 230" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
