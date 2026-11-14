/**
 * Learning guides. General education about USDT; they make no claims about Exomaze fees,
 * timings or policies, and nothing here describes a live Exomaze service.
 */
export type GuideArt = "usdt" | "transactions" | "mistakes";

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type Guide = {
  slug: string;
  /** Previous URL slug, kept as a permanent redirect. */
  legacySlug: string;
  tag: string;
  title: string;
  /** Shorter title used in cards and navigation. */
  shortTitle: string;
  summary: string;
  description: string;
  art: GuideArt;
  intro: string;
  sections: GuideSection[];
};

export const GUIDES: Guide[] = [
  {
    slug: "what-is-usdt",
    legacySlug: "usdt-explained",
    tag: "Fundamentals",
    title: "What is USDT?",
    shortTitle: "What is USDT?",
    summary:
      "What USDT is, why people use it, and what “stable” does and does not mean.",
    description:
      "A plain-English introduction to USDT (Tether): what a stablecoin is, what people use it for, the risks to understand, and why one token exists on several networks.",
    art: "usdt",
    intro:
      "USDT, also called Tether, is one of the most widely used digital tokens in the world. If you are new to it, this guide covers the essentials in a few minutes.",
    sections: [
      {
        id: "a-digital-dollar-token",
        heading: "A token designed to track the US dollar",
        paragraphs: [
          "USDT is a stablecoin. That means it is a digital token designed to keep a value close to one US dollar, rather than rising and falling the way many cryptocurrencies do.",
          "It is issued by a company called Tether, which says each token is backed by reserves. You hold USDT in a crypto wallet and can send it to another wallet, much like sending a message, without going through a bank.",
        ],
      },
      {
        id: "why-people-use-it",
        heading: "Why people use it",
        items: [
          "To hold a dollar-linked balance inside a crypto wallet.",
          "To move value between wallets, apps and platforms.",
          "To send value to someone without relying on a bank transfer.",
        ],
      },
      {
        id: "what-stable-means",
        heading: "What “stable” does not mean",
        paragraphs: [
          "Stable is a design goal, not a promise. The price of USDT can drift a little away from one dollar, and in unusual market conditions it can move further.",
          "Holding USDT is also not the same as holding rupees in an Indian bank account. It is not a bank deposit, and it is not covered by deposit insurance. Digital assets carry real risks, including technology, market and regulatory risks, so it is important to understand them before you use USDT.",
        ],
      },
      {
        id: "usdt-and-inr",
        heading: "USDT and the Indian rupee",
        paragraphs: [
          "USDT is priced in US dollars, so its value in rupees changes as the rupee–dollar exchange rate changes. A platform that lets you buy or sell USDT with rupees will show its own rate at the time of the transaction.",
          "Rules for digital assets in India, including how they are taxed, are set by the relevant authorities and can change. If you are unsure how they apply to you, speak to a qualified tax or financial professional.",
        ],
      },
      {
        id: "one-token-many-networks",
        heading: "One token, several networks",
        paragraphs: [
          "USDT exists on more than one blockchain network, including TRON, Ethereum and BNB Chain. The token is the same, but each network keeps its own records and uses its own addresses. Which network you use matters every time you send USDT, and our guide to USDT transactions explains why.",
        ],
      },
    ],
  },
  {
    slug: "usdt-transactions",
    legacySlug: "blockchain-networks",
    tag: "How transfers work",
    title: "Understanding USDT transactions",
    shortTitle: "Understanding USDT transactions",
    summary:
      "What happens when USDT moves from one wallet to another, and what to check.",
    description:
      "How a USDT transfer works: wallet addresses, networks such as TRC20, ERC20 and BEP20, network fees, confirmations and transaction hashes.",
    art: "transactions",
    intro:
      "Sending USDT is quick, but it works differently from a bank transfer. Knowing what happens behind the scenes makes it much easier to avoid mistakes.",
    sections: [
      {
        id: "wallets-and-addresses",
        heading: "Wallets and addresses",
        paragraphs: [
          "USDT is held in a wallet. Each wallet has one or more addresses, which are long strings of letters and numbers. To receive USDT, you share an address. To send USDT, you need the recipient's address.",
          "An address is public and safe to share. The private key or recovery phrase that controls the wallet is not, and should never be shared with anyone.",
        ],
      },
      {
        id: "networks",
        heading: "The network carries the transfer",
        paragraphs: [
          "A USDT transfer travels on a specific blockchain network. Common options are TRON, where the token standard is called TRC20, Ethereum (ERC20) and BNB Chain (BEP20).",
          "An address belongs to a particular network. The sender and the recipient must use the same network. If they do not, the transfer may fail or the funds may be sent somewhere they cannot be recovered.",
        ],
      },
      {
        id: "fees",
        heading: "Network fees",
        paragraphs: [
          "Every network charges a small fee to process a transfer. It is paid to the network, not to the person you are sending to, and it is usually paid in the network's own token, such as TRX on TRON, ETH on Ethereum or BNB on BNB Chain.",
          "Fees differ between networks and change with demand. Your wallet or platform should show the fee before you confirm.",
        ],
      },
      {
        id: "confirmations",
        heading: "Confirmations and transaction hashes",
        paragraphs: [
          "Once sent, a transfer is grouped with others and recorded on the blockchain. Each time the network adds more records after it, the transfer gains another confirmation. Most services wait for a set number of confirmations before treating a transfer as complete.",
          "Every transfer has a transaction hash (often shortened to TxID), a unique reference you can look up on a public block explorer to see its status.",
        ],
      },
      {
        id: "irreversible",
        heading: "Transfers are hard to undo",
        paragraphs: [
          "There is no bank in the middle of a blockchain transfer, so there is usually no way to cancel or reverse one after it has been sent. That is why checking the address, the network and the amount before you confirm matters so much.",
        ],
      },
      {
        id: "checklist",
        heading: "Before you send",
        items: [
          "The recipient's address, copied and pasted, then checked at the start and the end.",
          "The network, which must match the recipient's address.",
          "The amount, including whether the network fee is taken from it.",
          "That you have enough of the network's own token to pay the fee, if your wallet needs it.",
        ],
      },
    ],
  },
  {
    slug: "common-mistakes",
    legacySlug: "avoiding-common-mistakes",
    tag: "Staying safe",
    title: "Common mistakes to avoid",
    shortTitle: "Common mistakes to avoid",
    summary: "The slips that cause most USDT problems, and how to avoid them.",
    description:
      "A practical checklist of common USDT mistakes, from choosing the wrong network to falling for scams, and what to do if something goes wrong.",
    art: "mistakes",
    intro:
      "Most problems with USDT come down to a handful of avoidable slips. None of them need technical knowledge to prevent, only a moment's care before you confirm.",
    sections: [
      {
        id: "wrong-network",
        heading: "Choosing the wrong network",
        paragraphs: [
          "This is the most common and most costly mistake. Ethereum and BNB Chain addresses both start with 0x and look almost identical, so it is easy to pick the wrong one. Always confirm which network the recipient expects before you send.",
        ],
      },
      {
        id: "address-errors",
        heading: "Address errors",
        items: [
          "Typing an address by hand instead of copying it.",
          "Checking only the first few characters. Some malicious software replaces a copied address with a similar-looking one, so check the start and the end.",
          "Reusing an old address from your history without confirming it is still correct.",
        ],
      },
      {
        id: "amount-errors",
        heading: "Amount errors",
        paragraphs: [
          "A misplaced decimal point or an extra zero is easy to miss on a small screen. Read the amount again before you confirm, and make sure you understand whether a fee will be deducted from it.",
        ],
      },
      {
        id: "scams",
        heading: "Scams and impersonation",
        items: [
          "No genuine service will ask for your recovery phrase or private key. Anyone who asks is trying to take your funds.",
          "Be wary of messages that create urgency, promise guaranteed returns or ask you to “verify” your wallet.",
          "Open websites by typing the address you know, rather than following links in unexpected messages, emails or social media posts.",
          "Be cautious of anyone offering to help you outside official channels.",
        ],
      },
      {
        id: "records",
        heading: "Not keeping records",
        paragraphs: [
          "Keep the transaction hash, the date, the amount and the addresses involved for every transfer. They help you check what happened and are useful if you ever need to raise a question or work out tax.",
        ],
      },
      {
        id: "if-something-goes-wrong",
        heading: "If something goes wrong",
        paragraphs: [
          "Stop before you send again or try to fix it with another transfer. Look up the transaction hash on a block explorer to see what actually happened, then contact the service you were dealing with through its official channels, with the details ready.",
        ],
      },
    ],
  },
];

const WORDS_PER_MINUTE = 200;

/** Estimated reading time in minutes, from the guide's actual text. */
export function readingMinutes(guide: Guide): number {
  const text = [
    guide.title,
    guide.intro,
    ...guide.sections.flatMap((s) => [
      s.heading,
      ...(s.paragraphs ?? []),
      ...(s.items ?? []),
    ]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export const findGuide = (slug: string | undefined) =>
  GUIDES.find((g) => g.slug === slug);
export const findGuideByLegacySlug = (slug: string | undefined) =>
  GUIDES.find((g) => g.legacySlug === slug);
