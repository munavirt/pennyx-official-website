import type { ReactNode } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, CONTACT } from "@/content/company";

/** Round icon chip: ink on light surfaces, light on dark ones. */
function Chip({ children, large }: { children: ReactNode; large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-ink text-ink-foreground transition-colors duration-200 group-hover:bg-primary-strong dark:bg-foreground dark:text-background dark:group-hover:bg-primary ${large ? "size-12" : "size-10"}`}
    >
      {children}
    </span>
  );
}

/** Editorial label for both contact layouts: a soft pill with a small ink chip. */
export function ContactPill({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-accent-soft py-1 pl-1 pr-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">
      <span
        aria-hidden="true"
        className="flex size-6 items-center justify-center rounded-full bg-ink text-ink-foreground dark:bg-foreground dark:text-background"
      >
        <MessageCircle size={12} />
      </span>
      {children}
    </p>
  );
}

const linkRow =
  "group flex min-h-11 items-center gap-3.5 rounded-full pr-2 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

/**
 * The owner-supplied phone and email (and, in the detailed variant, the registered office).
 * `compact`: two tappable rows for the homepage. `detailed`: labelled rows for /contact.
 */
export function ContactMethods({
  variant = "compact",
  className = "",
}: {
  variant?: "compact" | "detailed";
  className?: string;
}) {
  if (variant === "compact") {
    return (
      <ul
        className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 ${className}`}
      >
        <li>
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${COMPANY.shortName} on ${CONTACT.phone}`}
            className={linkRow}
          >
            <Chip>
              <Phone size={16} />
            </Chip>
            <span className="text-[0.9375rem] font-medium group-hover:text-primary-text">
              {CONTACT.phone}
            </span>
          </a>
        </li>
        <li>
          <a
            href={CONTACT.emailHref}
            aria-label={`Email ${COMPANY.shortName} at ${CONTACT.email}`}
            className={linkRow}
          >
            <Chip>
              <Mail size={16} />
            </Chip>
            <span className="break-all text-[0.9375rem] font-medium group-hover:text-primary-text">
              {CONTACT.email}
            </span>
          </a>
        </li>
      </ul>
    );
  }

  const rows = [
    {
      label: "Phone",
      value: CONTACT.phone,
      href: CONTACT.phoneHref,
      aria: `Call ${COMPANY.shortName} on ${CONTACT.phone}`,
      icon: <Phone size={18} />,
    },
    {
      label: "Email",
      value: CONTACT.email,
      href: CONTACT.emailHref,
      aria: `Email ${COMPANY.shortName} at ${CONTACT.email}`,
      icon: <Mail size={18} />,
    },
  ];

  return (
    <div className={className}>
      <ul className="divide-y divide-border border-y border-border">
        {rows.map((r) => (
          <li key={r.label}>
            <a
              href={r.href}
              aria-label={r.aria}
              className="group flex items-center gap-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Chip large>{r.icon}</Chip>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {r.label}
                </span>
                <span className="mt-1 block break-all font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary-text sm:text-xl">
                  {r.value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex gap-5">
        <Chip large>
          <MapPin size={18} />
        </Chip>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Registered office
          </p>
          <address className="mt-1.5 not-italic leading-relaxed text-foreground">
            <span className="block font-medium">{COMPANY.legalName}</span>
            {COMPANY.address.lines.map((l) => (
              <span key={l} className="block text-muted-foreground">
                {l}
              </span>
            ))}
          </address>
        </div>
      </div>
    </div>
  );
}
