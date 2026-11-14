import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionShell } from "@/components/route/SectionShell";
import { SectionHeader } from "@/components/site/SectionHeader";
import { BuyScene, SellScene } from "@/components/illustrations/BrandScenes";
import { useReveal } from "@/hooks/use-reveal";
import { useOffscreenPause } from "@/hooks/use-offscreen-pause";

function Row({
  kicker,
  title,
  body,
  to,
  linkLabel,
  art,
  flip,
}: {
  kicker: string;
  title: string;
  body: string;
  to: string;
  linkLabel: string;
  art: ReactNode;
  flip?: boolean;
}) {
  const pause = useOffscreenPause<HTMLDivElement>();
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
      <div
        ref={pause}
        data-reveal-item
        className={`relative md:col-span-7 ${flip ? "md:order-2" : ""} rounded-[2rem] ${flip ? "bg-surface" : "bg-accent-soft"} px-6 py-8 sm:px-10 sm:py-10`}
      >
        <div className="mx-auto max-w-[520px]">{art}</div>
      </div>
      <div
        data-reveal-group
        className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}
      >
        <p data-reveal className="type-eyebrow text-primary-text">
          {kicker}
        </p>
        <h3 data-reveal className="type-h2 mt-4 text-balance text-foreground">
          {title}
        </h3>
        <p
          data-reveal
          className="type-lead mt-4 text-pretty text-muted-foreground"
        >
          {body}
        </p>
        <Link
          data-reveal
          to={to}
          className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-primary-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {linkLabel}
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

export function BuySellServices() {
  const ref = useReveal();
  return (
    <SectionShell id="services" pad="product">
      <div ref={ref}>
        <SectionHeader
          eyebrow="Buy and sell"
          title={
            <>
              Two directions, <span className="type-accent">one</span> clear
              process.
            </>
          }
          lead="Exomaze is being built around just two things: buying USDT with rupees, and selling USDT for rupees."
        />
        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          <Row
            kicker="Buy USDT"
            title="Pay in rupees, receive USDT in your wallet."
            body="Choose an amount in INR and the network you want, check the details, then pay using the instructions shown for your order."
            to="/buy-usdt"
            linkLabel="How buying will work"
            art={<BuyScene />}
          />
          <Row
            flip
            kicker="Sell USDT"
            title="Send USDT, receive rupees in your bank account."
            body="Choose how much USDT to sell and where the rupees should go, transfer the USDT, and follow the order until the payout is made."
            to="/sell-usdt"
            linkLabel="How selling will work"
            art={<SellScene />}
          />
        </div>
      </div>
    </SectionShell>
  );
}
