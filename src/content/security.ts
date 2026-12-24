/**
 * Security statements for /security.
 *
 * Evidence: a read-only review of the PennyX backend source (Django, November 2026;
 * verification items rechecked December 2026).
 * Nothing has been verified in a production environment, because PennyX has not launched.
 * So no item may use the "verified" status until the project owner confirms it.
 */
export type SecurityStatus =
  "verified" | "in-code" | "partial" | "planned" | "unavailable";

export const STATUS_LABEL: Record<SecurityStatus, string> = {
  verified: "Implemented and verified",
  "in-code": "Built, not yet live",
  partial: "Partially built",
  planned: "Planned",
  unavailable: "Not available",
};

export const STATUS_HELP: Record<SecurityStatus, string> = {
  verified: "Running in production and confirmed by the PennyX team.",
  "in-code":
    "Present in the platform's code. It will be confirmed when PennyX launches.",
  partial: "Some of the work exists; the rest is still being built.",
  planned: "Part of the plan for launch, but not available yet.",
  unavailable: "Not offered at the moment.",
};

export type SecurityItem = {
  title: string;
  body: string;
  status: SecurityStatus;
};

export type SecurityGroup = {
  id: string;
  title: string;
  intro: string;
  items: SecurityItem[];
};

export const SECURITY_GROUPS: SecurityGroup[] = [
  {
    id: "sign-in",
    title: "Signing in",
    intro: "How access to a PennyX account is designed to be protected.",
    items: [
      {
        title: "Token-based sign-in",
        body: "Signed-in sessions use short-lived access tokens. Longer-lived refresh tokens are replaced each time they are used, and old ones are invalidated.",
        status: "in-code",
      },
      {
        title: "Signing out",
        body: "Signing out invalidates the session's refresh token, so it cannot be used again.",
        status: "in-code",
      },
      {
        title: "Limits on repeated attempts",
        body: "Sign-in, verification-code and password-reset requests are rate-limited to slow down automated guessing.",
        status: "in-code",
      },
      {
        title: "Sign out of every device",
        body: "A way to see active sessions and end them all at once is not available.",
        status: "unavailable",
      },
    ],
  },
  {
    id: "passwords",
    title: "Passwords",
    intro: "Passwords are never meant to be stored in a readable form.",
    items: [
      {
        title: "Hashed password storage",
        body: "Passwords are stored as salted hashes using the web framework's standard password hashing, never as plain text.",
        status: "in-code",
      },
      {
        title: "Password rules",
        body: "New passwords are checked against strength rules, such as minimum length and common-password checks.",
        status: "in-code",
      },
      {
        title: "Password reset by one-time code",
        body: "Resetting a password requires a one-time code sent to the account's email address.",
        status: "in-code",
      },
    ],
  },
  {
    id: "verification",
    title: "Verification",
    intro:
      "Confirming that an account belongs to a real person who controls its contact details.",
    items: [
      {
        title: "Email verification",
        body: "New accounts confirm their email address with a one-time code.",
        status: "in-code",
      },
      {
        title: "Identity verification (KYC)",
        body: "Customers verify Aadhaar with an OTP, and PAN as a separate check, before placing orders. Verified identity details are stored in encrypted form.",
        status: "in-code",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders and payments",
    intro: "Checks designed into the planned buying and selling flows.",
    items: [
      {
        title: "Payment receipts reviewed before USDT is sent",
        body: "For a purchase, the customer uploads proof of payment, and the PennyX team reviews it before the order moves forward.",
        status: "in-code",
      },
      {
        title: "Incoming USDT checked before payout",
        body: "For a sale, the incoming USDT transfer is checked before a rupee payout is processed.",
        status: "in-code",
      },
      {
        title: "Order history",
        body: "Every change in an order's status is recorded, so the customer and the team can see what happened and when.",
        status: "in-code",
      },
      {
        title: "Private links to uploaded documents",
        body: "Uploaded receipts and proofs are served through signed, time-limited links rather than public URLs.",
        status: "in-code",
      },
    ],
  },
];

/** Things this page deliberately does not claim. */
export const NOT_CLAIMED = [
  "No independent security audit or certification has been completed.",
  "No regulatory approval or licence is claimed on this website.",
  "No system can guarantee protection. Blockchain transfers in particular cannot usually be reversed.",
];

export const USER_TIPS = [
  "Use a unique password that you do not use anywhere else.",
  "Never share a one-time code, your password, or a wallet recovery phrase with anyone, including someone who says they work for PennyX.",
  "Type the website address yourself instead of following links in unexpected messages.",
  "Check the network and the wallet address before every transfer.",
];
