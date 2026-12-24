export type Faq = {
  id: string;
  question: string;
  answer: string[];
  group: "About PennyX" | "USDT and networks" | "Accounts and orders";
};

/** Every answer describes PennyX as it stands today: not launched, nothing dated. */
export const FAQS: Faq[] = [
  {
    id: "what-is-pennyx",
    group: "About PennyX",
    question: "What is PennyX?",
    answer: [
      "PennyX is a USDT platform being built for people in India by PENNYBLACK LABS PRIVATE LIMITED. It is designed to let you buy USDT with Indian rupees and sell USDT for rupees, with each step of an order explained as you go.",
    ],
  },
  {
    id: "is-it-available",
    group: "About PennyX",
    question: "Is PennyX available right now?",
    answer: [
      "Not yet. We're building the platform, and it will be available soon. This website introduces PennyX; you cannot open an account or place an order through it.",
    ],
  },
  {
    id: "launch-date",
    group: "About PennyX",
    question: "When will buying and selling launch?",
    answer: [
      "We have not announced a launch date. When buying and selling become available, this website will be updated to say so.",
    ],
  },
  {
    id: "exchange",
    group: "About PennyX",
    question: "Is PennyX a crypto exchange or an investment platform?",
    answer: [
      "No. PennyX is focused only on USDT. It is not designed for trading other cryptocurrencies and it does not give investment advice.",
    ],
  },
  {
    id: "what-is-usdt",
    group: "USDT and networks",
    question: "What is USDT?",
    answer: [
      "USDT, also called Tether, is a stablecoin: a digital token designed to keep a value close to one US dollar. It exists on several blockchain networks, so the same USDT can be sent on TRON, Ethereum, BNB Chain and others.",
    ],
  },
  {
    id: "networks",
    group: "USDT and networks",
    question: "Which networks will PennyX support?",
    answer: [
      "PennyX works with USDT on TRON (TRC20), Ethereum (ERC20) and BNB Chain (BEP20). TRC20 is the network available first; ERC20 and BEP20 are coming soon.",
    ],
  },
  {
    id: "wrong-network",
    group: "USDT and networks",
    question: "What happens if the wrong network is selected?",
    answer: [
      "If USDT is sent on a network that the receiving address does not use, the transfer may fail or the funds may end up somewhere they cannot be recovered. Blockchain transfers usually cannot be reversed, so the network must be checked every time.",
    ],
  },
  {
    id: "before-transfer",
    group: "USDT and networks",
    question: "What should I check before transferring USDT?",
    answer: [
      "Check the receiving address character by character, confirm the network matches the address, and check the amount. Copy and paste addresses rather than typing them, and be wary of anyone who asks you to send funds urgently.",
    ],
  },
  {
    id: "kyc",
    group: "Accounts and orders",
    question: "What is KYC, and will PennyX need it?",
    answer: [
      "KYC (Know Your Customer) is the process of confirming who a customer is. PennyX will need it before you can place an order.",
      "There are two separate checks: Aadhaar, confirmed with an OTP sent to the mobile number registered with Aadhaar, and PAN. Both must be verified before KYC is complete.",
    ],
  },
  {
    id: "tracking",
    group: "Accounts and orders",
    question: "How will order tracking work?",
    answer: [
      "The plan is for every order to have a status you can follow in your account, from creation through payment and verification to completion. Uploading payment proof does not complete an order: the PennyX team reviews the payment first. The exact steps may change before launch.",
    ],
  },
  {
    id: "contact",
    group: "Accounts and orders",
    question: "How can I contact PennyX?",
    answer: [
      "Call or email us using the details on our contact page. The page also has an enquiry form, which is still being connected.",
    ],
  },
];

export const HOME_FAQ_IDS = [
  "what-is-pennyx",
  "is-it-available",
  "launch-date",
  "networks",
  "wrong-network",
];

export const faqsById = (ids: string[]) =>
  ids
    .map((id) => FAQS.find((f) => f.id === id))
    .filter((f): f is Faq => Boolean(f));
