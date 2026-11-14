/**
 * Legal document STRUCTURES ONLY.
 *
 * No approved legal text exists for Exomaze. Each section below describes what the section
 * is for; it is not policy. These pages are marked as drafts, excluded from the sitemap and
 * set to noindex until a qualified Indian legal professional has reviewed final wording.
 */
export type LegalDoc = {
  slug: "terms" | "privacy" | "risk-disclosure";
  title: string;
  description: string;
  summary: string;
  sections: { id: string; heading: string; covers: string }[];
};

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "terms",
    title: "Terms of Use",
    description:
      "Draft structure of the Exomaze Terms of Use, awaiting legal review.",
    summary:
      "The terms that will govern use of this website and, after launch, the Exomaze platform.",
    sections: [
      {
        id: "about",
        heading: "About these terms",
        covers: "Who the terms are between, and when they apply.",
      },
      {
        id: "website",
        heading: "Use of this website",
        covers: "Permitted use of the informational website.",
      },
      {
        id: "eligibility",
        heading: "Eligibility",
        covers: "Who will be able to use the Exomaze platform.",
      },
      {
        id: "accounts",
        heading: "Accounts",
        covers: "Opening and looking after an account, once available.",
      },
      {
        id: "services",
        heading: "Services",
        covers: "What the platform will provide, and its availability.",
      },
      {
        id: "responsibilities",
        heading: "Your responsibilities",
        covers: "Accuracy of information, wallet addresses and networks.",
      },
      {
        id: "liability",
        heading: "Liability",
        covers: "Limits of liability, as permitted by law.",
      },
      {
        id: "changes",
        heading: "Changes to these terms",
        covers: "How changes will be communicated.",
      },
      {
        id: "law",
        heading: "Governing law",
        covers: "The applicable law and jurisdiction.",
      },
      {
        id: "contact",
        heading: "Contact",
        covers: "How to raise a question about these terms.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "Draft structure of the Exomaze Privacy Policy, awaiting legal review.",
    summary: "How personal data will be collected, used, stored and protected.",
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        covers: "The company responsible for your data.",
      },
      {
        id: "data-we-collect",
        heading: "Data we collect",
        covers:
          "The categories of personal data collected, including through this website.",
      },
      {
        id: "how-we-use",
        heading: "How we use data",
        covers: "The purposes for which data is used and the lawful grounds.",
      },
      {
        id: "sharing",
        heading: "Sharing",
        covers: "Who data may be shared with, and why.",
      },
      {
        id: "retention",
        heading: "Retention",
        covers: "How long data is kept.",
      },
      { id: "security", heading: "Security", covers: "How data is protected." },
      {
        id: "rights",
        heading: "Your rights",
        covers:
          "Rights available to you under applicable Indian law, and how to use them.",
      },
      {
        id: "cookies",
        heading: "Cookies and local storage",
        covers: "What this website stores on your device.",
      },
      {
        id: "grievance",
        heading: "Grievance officer",
        covers: "Contact details for privacy complaints.",
      },
      {
        id: "changes",
        heading: "Changes to this policy",
        covers: "How updates will be communicated.",
      },
    ],
  },
  {
    slug: "risk-disclosure",
    title: "Risk Disclosure",
    description:
      "Draft structure of the Exomaze Risk Disclosure, awaiting legal review.",
    summary:
      "The risks of digital assets such as USDT that users should understand.",
    sections: [
      {
        id: "general",
        heading: "General risk",
        covers: "The nature of digital-asset risk.",
      },
      {
        id: "stablecoins",
        heading: "Stablecoin risk",
        covers: "Why USDT may not always hold its intended value.",
      },
      {
        id: "irreversible",
        heading: "Irreversible transfers",
        covers: "Wrong addresses, wrong networks and lost funds.",
      },
      {
        id: "regulatory",
        heading: "Regulatory and tax",
        covers: "Changing rules for digital assets in India.",
      },
      {
        id: "technology",
        heading: "Technology and security",
        covers: "Network outages, wallet compromise and scams.",
      },
      {
        id: "no-advice",
        heading: "No investment advice",
        covers: "Exomaze does not provide financial or investment advice.",
      },
    ],
  },
];

export const findLegalDoc = (slug: string | undefined) =>
  LEGAL_DOCS.find((d) => d.slug === slug);
