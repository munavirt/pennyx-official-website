import { SITE_URL } from "@/lib/config";
import { COMPANY } from "@/content/company";
import { GUIDES, readingMinutes } from "@/content/guides";
import { LEGAL_DOCS, isDraft } from "@/content/legal";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** false = noindex (drafts, 404). */
  index: boolean;
  /** Included in sitemap.xml. */
  sitemap: boolean;
  ogType?: "website" | "article";
  jsonLd?: Record<string, unknown>[];
};

const BRAND = "PennyX";
const t = (title: string) => `${title} | ${BRAND}`;

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.legalName,
  alternateName: COMPANY.shortName,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/pennyx-wordmark.png`,
  brand: { "@type": "Brand", name: COMPANY.product },
  foundingDate: COMPANY.incorporatedIso,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CIN",
    value: COMPANY.cin,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.locality,
    addressRegion: COMPANY.address.region,
    postalCode: COMPANY.address.postalCode,
    addressCountry: COMPANY.address.country,
  },
};

const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND,
  url: `${SITE_URL}/`,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumb = (trail: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const page = (
  path: string,
  title: string,
  description: string,
  crumb?: string,
): PageMeta => ({
  path,
  title,
  description,
  index: true,
  sitemap: true,
  ogType: "website",
  ...(crumb
    ? {
        jsonLd: [
          breadcrumb([
            ["Home", "/"],
            [crumb, path],
          ]),
        ],
      }
    : {}),
});

export const PAGES: PageMeta[] = [
  {
    ...page(
      "/",
      "PennyX — Buying and selling USDT in India",
      "PennyX is building a better way to buy and sell USDT in India. The platform is under construction and will be available soon. Learn how it will work and read our guides.",
    ),
    jsonLd: [ORGANIZATION, WEBSITE],
  },
  page(
    "/buy-usdt",
    t("Buy USDT with INR"),
    "How buying USDT with Indian rupees will work on PennyX, step by step. The platform is under construction and will be available soon.",
    "Buy USDT",
  ),
  page(
    "/sell-usdt",
    t("Sell USDT for INR"),
    "How selling USDT for Indian rupees will work on PennyX, from transfer to payout. The platform is under construction and will be available soon.",
    "Sell USDT",
  ),
  page(
    "/platform",
    t("The platform"),
    "A preview of the PennyX experience: your account, buying and selling screens and order tracking, on desktop and mobile.",
    "Platform",
  ),
  page(
    "/networks",
    t("USDT networks: TRC20, ERC20, BEP20"),
    "The USDT networks on PennyX: TRON (TRC20) is available first, Ethereum (ERC20) and BNB Chain (BEP20) are coming soon. Plus why the network must always match.",
    "Networks",
  ),
  page(
    "/learn",
    t("Learn about USDT"),
    "Short, plain-English guides to USDT: what it is, how transactions work, and the common mistakes to avoid.",
    "Learn",
  ),
  ...GUIDES.map((g): PageMeta => ({
    path: `/learn/${g.slug}`,
    title: t(g.title),
    description: g.description,
    index: true,
    sitemap: true,
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.title,
        description: g.description,
        inLanguage: "en-IN",
        timeRequired: `PT${readingMinutes(g)}M`,
        mainEntityOfPage: `${SITE_URL}/learn/${g.slug}`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumb([
        ["Home", "/"],
        ["Learn", "/learn"],
        [g.title, `/learn/${g.slug}`],
      ]),
    ],
  })),
  page(
    "/about",
    t("About Penny Black Labs"),
    "PennyX is a product of PENNYBLACK LABS PRIVATE LIMITED, a company registered in Ernakulam, Kerala. Here is what we are building and why.",
    "About",
  ),
  page(
    "/security",
    t("Security"),
    "How PennyX is designed to protect accounts and orders, with a clear distinction between what is built, what is planned and what is not available.",
    "Security",
  ),
  page(
    "/contact",
    t("Contact"),
    "Send a general enquiry to the PennyX team at Penny Black Labs.",
    "Contact",
  ),
  page(
    "/faq",
    t("Frequently asked questions"),
    "Answers about PennyX, its availability, USDT, the supported networks, KYC and order tracking.",
    "FAQ",
  ),
  ...LEGAL_DOCS.map((d): PageMeta => ({
    path: `/legal/${d.slug}`,
    title: t(isDraft(d) ? `${d.title} (draft)` : d.title),
    description: d.description,
    // Drafts must not be indexed as though they were published policies.
    index: !isDraft(d),
    sitemap: !isDraft(d),
    ogType: "website",
  })),
];

export const NOT_FOUND_META: PageMeta = {
  path: "/404",
  title: t("Page not found"),
  description: "This page could not be found.",
  index: false,
  sitemap: false,
};

/** Old guide URLs → new guide URLs (permanent). */
export const REDIRECTS: { from: string; to: string }[] = GUIDES.map((g) => ({
  from: `/learn/${g.legacySlug}`,
  to: `/learn/${g.slug}`,
}));

export function getMeta(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND_META;
}

export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const canonical = (path: string) =>
  `${SITE_URL}${path === "/" ? "/" : path}`;

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Head tags as an HTML string, used by the pre-renderer. */
export function headHtml(meta: PageMeta): string {
  const url = canonical(meta.path);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.index ? "index, follow" : "noindex, follow"}" />`,
    meta.index ? `<link rel="canonical" href="${url}" />` : "",
    `<meta property="og:site_name" content="PennyX" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${meta.ogType ?? "website"}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    meta.index ? `<meta property="og:url" content="${url}" />` : "",
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="PennyX — your USDT journey, made simpler" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...(meta.jsonLd ?? []).map(
      (j) =>
        `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`,
    ),
  ];
  return tags.filter(Boolean).join("\n    ");
}
