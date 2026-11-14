import { ArrowRight, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { NetworkLogo } from "@/components/illustrations/NetworkLogo";
import {
  NETWORKS,
  NETWORK_AVAILABILITY,
  NETWORK_REMINDER,
  NETWORK_STATUS_LABEL,
  type NetworkStatus,
} from "@/content/networks";
import { useReveal } from "@/hooks/use-reveal";

/**
 * Network availability tag. "Available" is a filled brand tint with a solid dot; "Coming
 * soon" is a neutral outline with a hollow dot, so TRC20 stands out without shouting.
 */
export function NetworkStatusTag({
  status,
  className = "",
}: {
  status: NetworkStatus;
  className?: string;
}) {
  const available = status === "available";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        available
          ? "border-primary/40 bg-accent-soft text-primary-text"
          : "border-border text-muted-foreground"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${available ? "bg-primary" : "border border-current"}`}
      />
      {NETWORK_STATUS_LABEL[status]}
    </span>
  );
}

/** Three networks separated by hairlines — no cards. Shared by the homepage and product pages. */
export function NetworkStrip({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <ul className="grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">
        {NETWORKS.map((n) => (
          <li
            key={n.id}
            data-reveal-item
            className="flex items-start gap-4 border-b border-border py-6 last:border-b-0 sm:border-b-0 sm:px-6 sm:py-8 sm:first:pl-0 lg:px-8"
          >
            <NetworkLogo id={n.id} size={40} className="text-foreground" />
            <div>
              <p className="font-display text-lg font-semibold leading-tight text-foreground">
                {n.name}
              </p>
              <p className="font-display text-sm font-medium text-muted-foreground">
                {n.standard}
              </p>
              <NetworkStatusTag status={n.status} className="mt-2.5" />
              {detailed && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {n.summary}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex gap-3 text-sm leading-relaxed text-foreground">
        <TriangleAlert
          size={18}
          className="mt-0.5 shrink-0 text-warning"
          aria-hidden="true"
        />
        <span>{NETWORK_REMINDER}</span>
      </p>
    </div>
  );
}

export function SupportedNetworks() {
  const ref = useReveal();
  return (
    <SectionShell id="networks" pad="dense">
      <div ref={ref} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow="Networks"
            title="Three networks for USDT."
            lead={NETWORK_AVAILABILITY}
          />
          <Link
            to="/networks"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            About the networks
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <div className="lg:col-span-8 lg:pt-2">
          <NetworkStrip />
        </div>
      </div>
    </SectionShell>
  );
}
