import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { useReveal } from "@/hooks/use-reveal";

const PRINCIPLES = [
  {
    title: "A simple experience",
    body: "One flow for buying and one for selling, written in plain language, with nothing to learn before you start.",
  },
  {
    title: "Transparency at every step",
    body: "The amount, the network and the instructions for your order are laid out before you confirm, and every order has a status you can follow.",
  },
  {
    title: "Account protection",
    body: "Passwords are stored only as hashes, sign-in attempts are rate-limited and sessions use short-lived tokens. These are built but not yet live; our security page explains exactly what is built and what is planned.",
  },
  {
    title: "Built around USDT",
    body: "No other coins, no trading screens and no investment products. Just USDT, on the networks we plan to support.",
  },
];

/** Why Exomaze + Security: one statement, four numbered principles as an editorial list. */
export function WhyPennyX() {
  const ref = useReveal();
  return (
    <SectionShell id="why-exomaze" pad="quiet">
      <div ref={ref} className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              eyebrow="Why Exomaze"
              title={
                <>
                  Designed for clarity,{" "}
                  <span className="type-accent">built with care</span>.
                </>
              }
              lead="Moving money should never feel like guesswork. These are the principles Exomaze is being built on."
            />
            <Link
              to="/security"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Read about security
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
        <ol className="border-t border-border lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <li
              key={p.title}
              data-reveal-item
              className="grid grid-cols-[3.25rem_1fr] gap-x-4 border-b border-border py-8 sm:grid-cols-[5rem_1fr] sm:gap-x-6 sm:py-10"
            >
              <span
                aria-hidden="true"
                className="type-accent text-4xl leading-none text-primary sm:text-5xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="type-h3 text-foreground">{p.title}</h3>
                <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}
