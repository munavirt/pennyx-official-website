import { ArrowRight, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Container";
import { NetworkStatusTag } from "@/components/home/SupportedNetworks";
import { NetworkLogo } from "@/components/illustrations/NetworkLogo";
import {
  NETWORKS,
  NETWORK_AVAILABILITY,
  NETWORK_REMINDER,
} from "@/content/networks";
import { useReveal } from "@/hooks/use-reveal";

export default function NetworksPage() {
  const reveal = useReveal();
  return (
    <>
      <PageHero
        crumbs={[["Networks"]]}
        eyebrow="Networks"
        title="The networks Exomaze supports."
        lead={`USDT exists on several blockchain networks. Exomaze is built around three of them. ${NETWORK_AVAILABILITY}`}
      />
      <section ref={reveal} className="py-16 lg:py-24">
        <Container>
          <ul className="divide-y divide-border border-y border-border">
            {NETWORKS.map((n) => (
              <li
                key={n.id}
                data-reveal-item
                className="grid items-center gap-6 py-10 md:grid-cols-12 md:gap-10"
              >
                <div className="flex items-center gap-5 md:col-span-5">
                  <span className="flex size-20 shrink-0 items-center justify-center rounded-3xl border border-border bg-card text-foreground">
                    <NetworkLogo id={n.id} size={44} />
                  </span>
                  <div>
                    <h2 className="type-h3 text-foreground">{n.name}</h2>
                    <p className="font-display text-2xl font-semibold text-muted-foreground">
                      {n.standard}
                    </p>
                  </div>
                </div>
                <p className="leading-relaxed text-muted-foreground md:col-span-5">
                  {n.summary}
                </p>
                <p className="md:col-span-2 md:text-right">
                  <NetworkStatusTag status={n.status} />
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-8 rounded-3xl border border-warning/30 bg-warning-soft p-7 sm:p-10 md:grid-cols-[auto_1fr] md:items-start">
            <TriangleAlert
              size={28}
              className="text-warning"
              aria-hidden="true"
            />
            <div>
              <h2 className="type-h3 text-foreground">
                The network must always match
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-foreground">
                {NETWORK_REMINDER}
              </p>
              <Link
                to="/learn/usdt-transactions"
                className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] hover:text-primary-text"
              >
                Understanding USDT transactions
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            Network logos are the trademarks of their respective owners and are
            shown only to identify each network.
          </p>
        </Container>
      </section>
    </>
  );
}
