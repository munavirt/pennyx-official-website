export type NetworkId = "tron" | "ethereum" | "bnb";

export type NetworkStatus = "available" | "coming-soon";

export const NETWORK_STATUS_LABEL: Record<NetworkStatus, string> = {
  available: "Available",
  "coming-soon": "Coming soon",
};

export type Network = {
  id: NetworkId;
  name: string;
  standard: string;
  /** Short, factual description of the network itself (not of Exomaze). */
  summary: string;
  /**
   * Network availability only. It does not mean the Exomaze platform is open: buying and
   * selling are not available until the platform launches.
   */
  status: NetworkStatus;
};

export const NETWORKS: Network[] = [
  {
    id: "tron",
    name: "TRON",
    standard: "TRC20",
    summary:
      "USDT issued on the TRON blockchain. TRON addresses usually start with a capital T.",
    status: "available",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    standard: "ERC20",
    summary: "USDT issued on Ethereum. Ethereum addresses start with 0x.",
    status: "coming-soon",
  },
  {
    id: "bnb",
    name: "BNB Chain",
    standard: "BEP20",
    summary:
      "USDT issued on BNB Smart Chain. Addresses also start with 0x, so they can look like Ethereum addresses.",
    status: "coming-soon",
  },
];

export const NETWORK_REMINDER =
  "The network you send on must match the network of the receiving address. A transfer sent on the wrong network may be lost and usually cannot be reversed.";

/** One line on network availability, kept separate from the platform launch message. */
export const NETWORK_AVAILABILITY =
  "TRC20 is the network available first. ERC20 and BEP20 are coming soon.";
