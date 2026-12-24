import { Link } from "react-router-dom";
import { COMPANY, PRODUCT_LINE, RELATIONSHIP } from "@/content/company";
import { GUIDES } from "@/content/guides";
import { LEGAL_DOCS } from "@/content/legal";
import { Logo } from "./Logo";

const GROUPS: { title: string; links: [string, string][] }[] = [
  {
    title: "Product",
    links: [
      ["Platform", "/platform"],
      ["Buy USDT", "/buy-usdt"],
      ["Sell USDT", "/sell-usdt"],
      ["Networks", "/networks"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["Learn overview", "/learn"],
      ...GUIDES.map((g): [string, string] => [
        g.shortTitle,
        `/learn/${g.slug}`,
      ]),
      ["FAQ", "/faq"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Security", "/security"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: LEGAL_DOCS.map((d): [string, string] => [
      d.navLabel,
      `/legal/${d.slug}`,
    ]),
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-12 pt-16 sm:px-8 md:grid-cols-[1.1fr_2fr] lg:px-12 lg:pt-20">
        <div className="max-w-sm">
          <Link
            to="/"
            aria-label="PennyX home"
            className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Logo size="lg" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {PRODUCT_LINE}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="type-eyebrow mb-4 text-foreground">{g.title}</p>
              <ul className="space-y-1">
                {g.links.map(([label, to]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="inline-flex min-h-9 items-center py-1 text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs leading-relaxed text-muted-foreground sm:px-8 md:flex-row md:items-start md:justify-between lg:px-12">
          <p>
            {RELATIONSHIP} CIN {COMPANY.cin}. Registered office:{" "}
            {COMPANY.address.lines.join(", ")}.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {COMPANY.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
