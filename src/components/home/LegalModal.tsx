import { X } from "lucide-react";
import { useEffect } from "react";

export type LegalDocType =
  | "terms"
  | "privacy"
  | "risk"
  | "help"
  | "contact"
  | null;

interface LegalModalProps {
  type: LegalDocType;
  onClose: () => void;
}

const CONTENT: Record<
  NonNullable<LegalDocType>,
  { title: string; subtitle: string; body: string[] }
> = {
  terms: {
    title: "Terms & Conditions",
    subtitle: "Terms of service and usage guidelines for PennyX.",
    body: [
      "1. Platform Purpose: PennyX provides informational resources and guided software interfaces for cryptocurrency order tracking and payment coordination.",
      "2. Independent Orders: All exchange orders, rates, and settlement parameters are finalized within the PennyX platform prior to user confirmation.",
      "3. User Responsibilities: Users must guarantee that all account information, bank accounts, and receiving cryptocurrency wallet addresses are accurate and belong to the registered user.",
      "4. Compliance & Verification: Transactions are subject to compliance verification in accordance with applicable regulatory standards.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we collect, protect and process your data.",
    body: [
      "1. Data Minimization: We collect only the essential personal details required to verify identity, satisfy regulatory requirements, and securely process financial transactions.",
      "2. Security Architecture: Industry-standard encryption, multi-layered access permissions, and automated monitoring protect your records at rest and in transit.",
      "3. No Third-Party Sales: We never sell, lease, or monetize personal user data to third parties.",
      "4. Data Rights: You may request access to, correction of, or deletion of your account records in accordance with platform retention regulations.",
    ],
  },
  risk: {
    title: "Risk Disclosure",
    subtitle: "Important risk warning regarding digital assets.",
    body: [
      "1. Digital Asset Volatility: While stablecoins like USDT are designed to track fiat currency benchmarks, digital assets and blockchain protocols carry inherent operational and technological risks.",
      "2. Network Irreversibility: Blockchain transactions are immutable once confirmed. Sending funds to an incorrect network address or unsupported protocol will result in permanent loss.",
      "3. Regulatory Environment: Digital asset policies and banking guidelines are subject to change by relevant authorities. Users should ensure compliance with local regulations.",
    ],
  },
  help: {
    title: "Help Center",
    subtitle: "Frequently accessed support resources and guides.",
    body: [
      "Need assistance with an ongoing order? The fastest way to get help is directly inside your PennyX account by tapping 'Get Support' on your order details screen.",
      "Common topics covered in our knowledge base:",
      "• Order verification and payment upload troubleshooting",
      "• Choosing between TRC-20, ERC-20, and BEP-20 networks",
      "• Processing times for bank transfers and blockchain confirmations",
    ],
  },
  contact: {
    title: "Contact Us",
    subtitle: "Reach our dedicated operations and customer support team.",
    body: [
      "For general queries, business partnerships, or customer assistance:",
      "• Email Support: support@pennyx.io",
      "• Compliance & Inquiries: compliance@pennyx.io",
      "• In-App Live Desk: Available 24/7 for signed-in users on the PennyX web and mobile platform.",
    ],
  },
};

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [type, onClose]);

  if (!type) return null;

  const doc = CONTENT[type];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div>
            <h2 id="modal-title" className="font-display text-2xl font-bold text-foreground">
              {doc.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{doc.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-2 text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
          {doc.body.map((paragraph, idx) => (
            <p key={idx} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
