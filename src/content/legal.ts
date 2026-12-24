/**
 * Legal documents: titles, versions and publication status. The text itself lives in
 * legal-text.ts, which only the legal page loads (this file is in the main bundle).
 *
 * PUBLISHING A DOCUMENT. Every document is a draft while `effective` is null: it shows the
 * draft warning, is noindex and stays out of the sitemap. After written legal/compliance
 * approval, and once docs/LEGAL_REVIEW_CHECKLIST.md is clear for that document:
 *  1. replace its `review` notes in legal-text.ts with the approved wording;
 *  2. set `version`, `updated` and `effective` here.
 * Keep superseded versions (git history plus the compliance archive); never overwrite the
 * record of a version a customer accepted.
 */
export type LegalSlug =
  | "terms"
  | "privacy"
  | "risk-disclosure"
  | "kyc-verification"
  | "refunds-cancellations"
  | "data-retention"
  | "grievance-redressal"
  | "security";

export type LegalDoc = {
  slug: LegalSlug;
  title: string;
  /** Shorter label for the footer. */
  navLabel: string;
  /** Meta description. */
  description: string;
  /** Introduction under the page title. */
  summary: string;
  version: string;
  /** ISO date of the last change to the text. */
  updated: string;
  /** ISO date the approved policy takes effect; null while it is a draft. */
  effective: string | null;
};

const DRAFT = {
  version: "0.1 (draft)",
  updated: "2026-12-23",
  effective: null,
} as const;

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "terms",
    title: "Terms of Use",
    navLabel: "Terms of Use",
    description:
      "Draft PennyX Terms of Use: accounts, identity verification, Buy USDT orders, payments, networks and acceptable use.",
    summary:
      "The terms that apply when you access the PennyX website or use services made available through the PennyX platform.",
    ...DRAFT,
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    navLabel: "Privacy Policy",
    description:
      "Draft PennyX Privacy Policy: the personal information we collect, why we use it, who we share it with and the choices you have.",
    summary:
      "How PennyX collects, uses, stores, shares and protects personal information when you use the Platform.",
    ...DRAFT,
  },
  {
    slug: "risk-disclosure",
    title: "Risk Disclosure",
    navLabel: "Risk Disclosure",
    description:
      "Draft PennyX Risk Disclosure: stablecoin, blockchain network, address, price, payment, regulatory and tax risks.",
    summary:
      "Important risks to understand before using services involving USDT and blockchain networks.",
    ...DRAFT,
  },
  {
    slug: "kyc-verification",
    title: "KYC & Identity Verification Policy",
    navLabel: "KYC & Verification Policy",
    description:
      "Draft PennyX KYC policy: how the separate Aadhaar OTP and PAN checks work, manual date-of-birth review and what each status means.",
    summary:
      "Why PennyX verifies customer identity and how the Aadhaar and PAN verification steps work.",
    ...DRAFT,
  },
  {
    slug: "refunds-cancellations",
    title: "Refund & Cancellation Policy",
    navLabel: "Refund & Cancellation Policy",
    description:
      "Draft PennyX policy on Buy USDT order expiry, cancellation, payments that cannot be matched and refund requests.",
    summary:
      "How PennyX handles order expiry, cancellation, payment mismatches and refund requests.",
    ...DRAFT,
  },
  {
    slug: "data-retention",
    title: "Data Retention & Deletion Policy",
    navLabel: "Data Retention Policy",
    description:
      "Draft PennyX policy on the categories of information we keep, how retention is decided and how deletion requests are handled.",
    summary:
      "How PennyX determines how long different categories of information are kept and how deletion requests are handled.",
    ...DRAFT,
  },
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal",
    navLabel: "Grievance Redressal",
    description:
      "How to raise a complaint about your PennyX account, identity verification, payment, order or privacy. Draft under review.",
    summary:
      "How to raise a complaint about your PennyX account, KYC verification or transaction.",
    ...DRAFT,
  },
  {
    slug: "security",
    title: "Security Overview",
    navLabel: "Security",
    description:
      "A high-level overview of how PennyX approaches account, identity and transaction security. Draft under review.",
    summary:
      "A high-level overview of how PennyX approaches account and information security.",
    ...DRAFT,
  },
];

export const isDraft = (doc: LegalDoc) => doc.effective === null;

export const findLegalDoc = (slug: string | undefined) =>
  LEGAL_DOCS.find((d) => d.slug === slug);
