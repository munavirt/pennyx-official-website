import type { ReactNode } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  LayoutGrid,
  ListOrdered,
  LifeBuoy,
  ShieldCheck,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "@/components/home/Logo";

/**
 * Illustrative previews of the planned Exomaze customer application.
 * They contain no amounts, rates, balances or counts: values are shown as neutral
 * placeholder bars. Every preview carries a visible "Illustrative preview" label.
 */

export function PreviewLabel({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs font-medium text-muted-foreground ${className}`}>
      Illustrative preview of the Exomaze app. Not live data.
    </p>
  );
}

const Bar = ({ w, strong = false }: { w: string; strong?: boolean }) => (
  <span
    aria-hidden="true"
    className={`block h-2 rounded-full ${strong ? "bg-foreground/70" : "bg-foreground/10"}`}
    style={{ width: w }}
  />
);

export const ORDER_STEPS = [
  "Order created",
  "Payment submitted",
  "Under review",
  "Completed",
];

/** Vertical order-status list. `current` is the index of the step in progress. */
export function OrderSteps({
  current = 2,
  compact = false,
}: {
  current?: number;
  compact?: boolean;
}) {
  return (
    <ol className={compact ? "space-y-2.5" : "space-y-3.5"}>
      {ORDER_STEPS.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                done
                  ? "border-primary bg-primary text-white"
                  : active
                    ? "border-primary bg-accent-soft text-primary-text"
                    : "border-input text-transparent"
              }`}
            >
              {done ? (
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              ) : active ? (
                <Clock size={10} aria-hidden="true" />
              ) : null}
            </span>
            <span
              className={`text-[0.8125rem] ${done || active ? "font-medium text-foreground" : "text-muted-foreground"}`}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-[0.6875rem] font-medium text-muted-foreground">
        {label}
      </p>
      <div className="flex h-10 items-center justify-between rounded-xl border border-border bg-background px-3 text-[0.8125rem] text-foreground">
        {children}
      </div>
    </div>
  );
}

/** Phone frame with one planned screen. */
export function PhonePreview({
  screen,
  className = "",
}: {
  screen: "buy" | "sell" | "track" | "account";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-[260px] shrink-0 rounded-[2.25rem] border border-border bg-card p-2.5 shadow-[0_30px_60px_-30px_rgba(20,37,30,0.35)] dark:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="overflow-hidden rounded-[1.75rem] bg-surface">
        <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[0.625rem] font-semibold text-foreground/70">
          <span className="font-display font-bold tracking-[-0.04em]">
            Exomaze
          </span>
          <span className="h-1.5 w-10 rounded-full bg-foreground/15" />
        </div>
        <div className="space-y-4 px-4 pb-5 pt-2">
          {screen === "buy" && (
            <>
              <p className="font-display text-base font-semibold text-foreground">
                Buy USDT
              </p>
              <Field label="You pay (INR)">
                <span className="text-muted-foreground">Enter amount</span>
                <span className="text-xs font-semibold">₹</span>
              </Field>
              <Field label="Network">
                <span>TRC20</span>
                <ChevronDown size={14} aria-hidden="true" />
              </Field>
              <Field label="Receiving wallet">
                <span className="text-muted-foreground">Paste address</span>
              </Field>
              <div className="rounded-xl bg-accent-soft p-3 text-[0.6875rem] leading-relaxed text-foreground">
                The rate for your order is shown here before you confirm.
              </div>
              <div className="flex h-10 items-center justify-center rounded-full bg-primary-strong text-[0.8125rem] font-semibold text-primary-foreground opacity-60">
                Review order
              </div>
            </>
          )}
          {screen === "sell" && (
            <>
              <p className="font-display text-base font-semibold text-foreground">
                Sell USDT
              </p>
              <Field label="You sell (USDT)">
                <span className="text-muted-foreground">Enter amount</span>
                <span className="text-xs font-semibold">USDT</span>
              </Field>
              <Field label="Network">
                <span>BEP20</span>
                <ChevronDown size={14} aria-hidden="true" />
              </Field>
              <Field label="Payout account">
                <span className="text-muted-foreground">
                  Choose bank account
                </span>
                <ChevronDown size={14} aria-hidden="true" />
              </Field>
              <div className="rounded-xl bg-accent-soft p-3 text-[0.6875rem] leading-relaxed text-foreground">
                Transfer details for your order appear after you confirm.
              </div>
              <div className="flex h-10 items-center justify-center rounded-full bg-primary-strong text-[0.8125rem] font-semibold text-primary-foreground opacity-60">
                Review order
              </div>
            </>
          )}
          {screen === "track" && (
            <>
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  Your order
                </p>
                <p className="mt-1 text-[0.6875rem] text-muted-foreground">
                  Buy USDT · TRC20
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-4">
                <OrderSteps current={2} compact />
              </div>
              <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
                <Bar w="70%" />
                <Bar w="45%" />
                <Bar w="58%" />
              </div>
            </>
          )}
          {screen === "account" && (
            <>
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-primary-text">
                  <ShieldCheck size={16} aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <Bar w="7rem" strong />
                  <Bar w="5rem" />
                </div>
              </div>
              {[
                "Profile",
                "Identity verification",
                "Payout accounts",
                "Security",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5 text-[0.8125rem] text-foreground"
                >
                  {item}
                  <ChevronDown
                    size={14}
                    className="-rotate-90 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Desktop dashboard frame: sidebar, two planned actions, recent orders, status panel. */
export function DesktopPreview({ className = "" }: { className?: string }) {
  const nav: [string, typeof LayoutGrid][] = [
    ["Overview", LayoutGrid],
    ["Buy USDT", ArrowDownLeft],
    ["Sell USDT", ArrowUpRight],
    ["Orders", ListOrdered],
    ["Support", LifeBuoy],
  ];
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_80px_-40px_rgba(20,37,30,0.35)] dark:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-background" />
      </div>
      <div className="grid grid-cols-[150px_1fr] md:grid-cols-[180px_1fr]">
        <div className="space-y-1 border-r border-border bg-surface/60 p-3">
          <div className="mb-4 px-2 pt-1">
            <Logo size="sm" />
          </div>
          {nav.map(([label, Icon], i) => (
            <div
              key={label}
              className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[0.75rem] ${i === 0 ? "bg-card font-semibold text-foreground shadow-sm" : "text-muted-foreground"}`}
            >
              <Icon size={14} aria-hidden="true" />
              {label}
            </div>
          ))}
        </div>
        <div className="space-y-4 p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-semibold text-foreground">
                Overview
              </p>
              <Bar w="9rem" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Buy USDT", "Pay in INR", ArrowDownLeft],
              ["Sell USDT", "Receive INR", ArrowUpRight],
            ].map(([title, sub, Icon]) => {
              const I = Icon as typeof LayoutGrid;
              return (
                <div
                  key={title as string}
                  className="rounded-xl border border-border bg-background p-3"
                >
                  <span className="mb-3 flex size-7 items-center justify-center rounded-lg bg-accent-soft text-primary-text">
                    <I size={14} aria-hidden="true" />
                  </span>
                  <p className="text-[0.8125rem] font-semibold text-foreground">
                    {title as string}
                  </p>
                  <p className="text-[0.6875rem] text-muted-foreground">
                    {sub as string}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="grid gap-3 md:grid-cols-[1.3fr_1fr]">
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="mb-3 text-[0.75rem] font-semibold text-foreground">
                Recent orders
              </p>
              <div className="space-y-3">
                {["62%", "48%", "55%"].map((w, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3"
                  >
                    <Bar w={w} />
                    <span className="h-4 w-12 rounded-full bg-accent-soft" />
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden rounded-xl border border-border bg-background p-3 md:block">
              <p className="mb-3 text-[0.75rem] font-semibold text-foreground">
                Order status
              </p>
              <OrderSteps current={2} compact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
