/**
 * Text of the legal documents, from "PennyX Legal & Policy Content Pack" working draft v0.1
 * (23 December 2026). NOT APPROVED: see legal.ts for how a document is published.
 *
 * Inline markup in any string: [label](/path) for links and **bold**.
 * `review` marks a point that business or counsel has not decided. It tells the reader so in
 * plain words; the open question itself is tracked in docs/LEGAL_REVIEW_CHECKLIST.md. Never
 * replace one with an assumed answer.
 */
import type { LegalSlug } from "./legal";

export type LegalBlock =
  | string
  | { list: string[]; ordered?: boolean }
  | { sub: string }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { review: string };

export type LegalSection = {
  id: string;
  heading: string;
  body: LegalBlock[];
};

const CONTACT_LINK = "[Contact page](/contact)";

export const LEGAL_TEXT: Record<LegalSlug, LegalSection[]> = {
  /* ---------------------------------------------------------------- */
  terms: [
    {
      id: "about",
      heading: "About these Terms",
      body: [
        "These Terms of Use (“Terms”) govern access to and use of the PennyX website, customer portal, applications and related services (together, the “Platform”). The Platform is operated by **PENNYBLACK LABS PRIVATE LIMITED** (“PennyBlack”, “we”, “us” or “our”). PennyX is a product name; the company you deal with is PennyBlack.",
        "By creating an account or using a service, you agree to the Terms that apply to that activity. If you do not agree, do not use the relevant service. Additional notices, transaction-specific terms and policies may apply and will be shown where relevant.",
        {
          review:
            "How these Terms are accepted, including whether browsing this public website alone involves any acceptance.",
        },
      ],
    },
    {
      id: "eligibility",
      heading: "Who may use PennyX",
      body: [
        "You may use a service only if you are legally capable of entering into a binding contract and satisfy the eligibility requirements communicated for that service. You must provide accurate, current and complete information and keep it updated.",
        "PennyX may restrict access where required by law, a risk review, a failed or incomplete verification, suspected misuse, or a service-specific eligibility rule.",
        {
          review:
            "The minimum age, residency and location requirements. Do not assume that every adult or every resident of India will be eligible.",
        },
      ],
    },
    {
      id: "accounts",
      heading: "Account registration and security",
      body: [
        "You are responsible for maintaining the confidentiality of your login credentials and for activity carried out through your account, except to the extent applicable law provides otherwise. Notify PennyX promptly if you suspect unauthorised access.",
        "You must not:",
        {
          list: [
            "create an account using another person’s identity without lawful authority;",
            "provide false, misleading, altered or forged information or documents;",
            "allow another person to use your account in a way that breaches these Terms or applicable law;",
            "attempt to bypass identity checks, transaction controls or security measures; or",
            "use the Platform for unlawful activity, fraud, money laundering, terrorist financing, sanctions evasion or other prohibited conduct.",
          ],
        },
        "PennyX may request additional information or verification where reasonably required for account security, legal compliance, fraud prevention or service operation.",
      ],
    },
    {
      id: "kyc",
      heading: "KYC and identity verification",
      body: [
        "Access to relevant services is subject to completion of the verification steps displayed in the Platform. PennyX uses separate Aadhaar and PAN verification steps. Both must reach a successful verified status before the Platform marks overall KYC as complete.",
        "A request being submitted, an OTP being generated, a document being uploaded, or a provider returning a technical response does not by itself mean verification is complete. The status displayed in the Platform is authoritative, subject to correction of errors.",
        "Further details are set out in the [KYC & Identity Verification Policy](/legal/kyc-verification) and the [Privacy Policy](/legal/privacy).",
      ],
    },
    {
      id: "services",
      heading: "Services and availability",
      body: [
        "PennyX may make available features relating to USDT purchase, account management, order tracking, identity verification and support. Features may be introduced, changed, suspended or withdrawn, subject to applicable law and any rights that cannot lawfully be excluded.",
        "A feature described as coming soon, disabled or unavailable is not currently offered. **Sell USDT has not launched.** It is not available through PennyX, and nothing on this website is a promise of a sell-side transaction or payout.",
        "The Platform may be unavailable due to maintenance, technical issues, provider outages, network conditions, security incidents or events outside our reasonable control.",
      ],
    },
    {
      id: "buy-orders",
      heading: "Buy USDT orders",
      body: [
        "To buy USDT, you enter an amount in Indian rupees. The Buy USDT screen displays the amount, the applicable conversion rate and other transaction details available at the time you create an order. Review the details carefully before proceeding.",
        "After an order is created, the Platform displays an order reference and payment instructions. You must make payment only using the instructions shown for that specific order and submit the requested payment proof within the displayed deadline.",
        "Uploading a screenshot or other payment proof is not confirmation that funds have been received. The PennyX team reviews the proof and may verify receipt through the relevant payment channel before updating the order status or arranging the corresponding USDT transfer.",
        "Orders have a three-hour payment deadline. An order may expire or be cancelled if the required payment and proof steps are not completed within the validity period displayed for that order. See the [Refund & Cancellation Policy](/legal/refunds-cancellations).",
        "Do not treat a displayed rate as locked, or an order as certain to complete within a particular time, unless the order screen expressly says so.",
        {
          review:
            "How the deadline applies when payment is made on time but proof is delayed, how a rate change affects an existing order, how duplicate, partial or excess payments are handled, and any order limits.",
        },
      ],
    },
    {
      id: "payments",
      heading: "Payment instructions and proof",
      body: [
        "Use only the payment method and account details displayed for your order. Do not rely on payment instructions received from unofficial social-media accounts, private messages or third parties.",
        "You must submit genuine, unaltered payment proof if the Platform requests it. PennyX may ask for additional evidence where a payment cannot be matched or verified. A payment screenshot is evidence supplied by the customer; it is not conclusive proof of settlement.",
        {
          review:
            "The supported payment methods, and whether payment must come from an account in your own name.",
        },
      ],
    },
    {
      id: "networks",
      heading: "USDT, networks and blockchain transfers",
      body: [
        "USDT is a virtual digital asset issued by a third party, not by PennyBlack. USDT may exist on different blockchain networks. A network selected for a transaction must match the network supported and displayed by PennyX for that transaction.",
        "You are responsible for checking the asset, destination address and network before authorising or relying on a transfer. Blockchain transactions may be irreversible. Sending assets to an incorrect address, using an unsupported network, or entering incorrect transaction details may result in permanent loss.",
        "Network availability can change. The networks displayed in the live order flow govern the transaction; do not assume that every network supported by the technology is enabled for every customer or transaction. Our [Networks page](/networks) explains the differences.",
        {
          review:
            "The description of PennyX’s role in a transfer, including its role in relation to customer wallets and assets.",
        },
      ],
    },
    {
      id: "fees",
      heading: "Fees, rates and taxes",
      body: [
        "Any fee, exchange rate, spread, tax or other charge applicable to a transaction will be displayed before you confirm the transaction, where required by law. Review the order summary before proceeding.",
        {
          review:
            "The fee model, how rates are calculated, applicable taxes and who bears blockchain network fees. No statement on this website should be read as a promise that a transaction is free of charge.",
        },
      ],
    },
    {
      id: "prohibited",
      heading: "Prohibited activity and monitoring",
      body: [
        "You must not use PennyX to facilitate unlawful transactions, conceal the source or destination of funds, impersonate another person, evade legal restrictions, manipulate payment evidence, or misuse the Platform.",
        "PennyX may conduct checks and monitoring, request information, delay or restrict a transaction, or report information to competent authorities where required or permitted by applicable law. We may be restricted from telling you about certain checks or reports where law prohibits disclosure.",
      ],
    },
    {
      id: "suspension",
      heading: "Suspension, restriction and closure",
      body: [
        "PennyX may suspend, restrict or close an account or transaction where reasonably necessary for security, legal compliance, fraud prevention, investigation of suspected misuse, provider requirements or protection of customers and the Platform.",
        "Where legally and operationally permissible, we will communicate the relevant status and any steps available to you. Suspension does not remove obligations relating to completed transactions, outstanding amounts, record retention or investigations.",
        {
          review:
            "Notice of suspension, how to appeal, and how funds are handled when an account is restricted.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "Third-party services",
      body: [
        "Identity verification, payment processing, hosting, communications and blockchain services may involve third-party providers. Their services may be subject to separate terms and availability. PennyX remains responsible for its own obligations under applicable law.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property and acceptable use",
      body: [
        "The Platform’s software, branding, design, text and other materials are owned by or licensed to PennyBlack and may not be copied, modified, distributed, reverse engineered or commercially exploited except as permitted by law or with written permission.",
        "You must not interfere with Platform operations, attempt unauthorised access, introduce malicious code, scrape restricted areas, or misuse another customer’s information.",
      ],
    },
    {
      id: "liability",
      heading: "Disclaimers and limitation of liability",
      body: [
        "The Platform is provided subject to applicable law. Nothing in these Terms excludes or limits a liability, customer right or remedy that cannot lawfully be excluded or limited.",
        {
          review:
            "The allocation of liability, including any exclusions, caps and consumer-law exceptions.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to the Platform or these Terms",
      body: [
        "We may update the Platform and these Terms. The current version, version number and effective date will be shown on this page. Where a change requires notice or renewed consent, PennyX will provide the appropriate notice or obtain the required consent before applying the change.",
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      body: [
        "These Terms are governed by the laws of India, subject to mandatory legal protections and the jurisdiction of competent courts.",
        { review: "The court jurisdiction and dispute-resolution process." },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [
        `For questions about these Terms, use the details on our ${CONTACT_LINK}. To raise a complaint, see [Grievance Redressal](/legal/grievance-redressal).`,
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  privacy: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        "PennyX is the platform operated by **PENNYBLACK LABS PRIVATE LIMITED** (“PennyBlack”, “we”, “us” or “our”).",
        "This Policy explains how we handle personal information when you visit the website, create or use an account, complete identity verification, create an order, contact support or otherwise interact with PennyX.",
      ],
    },
    {
      id: "data-we-collect",
      heading: "Information we may collect",
      body: [
        "Depending on the service you use, information may include:",
        { sub: "Account and contact information" },
        {
          list: [
            "Name and contact details you provide.",
            "Account identifiers and customer reference.",
            "Login, authentication and account status information.",
            "Communications and support requests.",
          ],
        },
        { sub: "Identity verification information" },
        {
          list: [
            "The Aadhaar number, or permitted Aadhaar-related identifier, submitted during verification.",
            "Aadhaar OTP challenge and verification status information.",
            "The verification result and permitted demographic details returned through the provider: name, date of birth, address and gender.",
            "The PAN submitted for verification, and the PAN verification status and result.",
            "Evidence submitted for an approved manual review, limited to the document types described in the [KYC & Identity Verification Policy](/legal/kyc-verification).",
            "Provider request and reference identifiers, and verification audit information.",
          ],
        },
        "The customer verification flow does not ask you for fingerprints or iris scans.",
        { sub: "Transaction and payment information" },
        {
          list: [
            "Order reference, amount, displayed rate and order status.",
            "Payment instructions shown for an order.",
            "Payment proof or screenshot submitted by you.",
            "Payment verification notes and transaction references received from payment channels.",
            "USDT transfer details, wallet address, network and transaction hash, where applicable.",
            "Customer-service communications relating to an order.",
          ],
        },
        { sub: "Device, usage and technical information" },
        {
          list: [
            "IP address, browser and device information, logs, timestamps and diagnostic data.",
            "Security events, authentication events and records of actions performed in the Platform.",
            "Cookies or similar technologies, where used (see section 11).",
          ],
        },
      ],
    },
    {
      id: "how-we-use",
      heading: "Why we use information",
      body: [
        "We use personal information only for purposes that are relevant to the service and supported by an appropriate lawful basis, notice or consent as applicable. These purposes may include:",
        {
          list: [
            "creating and maintaining customer accounts;",
            "performing Aadhaar and PAN verification and determining KYC status;",
            "reviewing manual verification requests;",
            "creating, administering and reconciling orders;",
            "reviewing payment evidence and updating transaction status;",
            "facilitating a USDT transfer where the service is available;",
            "providing customer support and handling complaints;",
            "preventing fraud, account misuse, security incidents and unlawful activity;",
            "meeting legal, regulatory, accounting, audit and record-keeping obligations;",
            "maintaining, testing and improving the reliability and security of the Platform; and",
            "communicating service, security, policy and transaction updates.",
          ],
        },
        "We will not use personal information for an unrelated purpose without the notice, consent or other lawful basis required by applicable law.",
      ],
    },
    {
      id: "aadhaar-pan",
      heading: "Aadhaar and PAN information",
      body: [
        "Aadhaar and PAN verification are separate checks. The Platform marks overall KYC complete only when both checks have successfully reached verified status.",
        "Aadhaar verification uses an OTP-based process through the configured verification provider. PAN verification is a separate provider check. A provider response may be pending, unsuccessful or technically unreadable; a technical error is not automatically treated as a definitive identity rejection.",
        "After successful Aadhaar verification, a limited set of details (name, date of birth, address and gender) is stored in your identity profile. The profile is designed to be held in encrypted form, with a history of its versions.",
        {
          review:
            "Which PAN details are stored, in what form and for how long, and the description of how Aadhaar information is processed and by whom.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "When we share information",
      body: [
        "We may share relevant information, limited to what is necessary, with:",
        {
          list: [
            "identity verification providers, for the verification requested by you;",
            "payment service providers or banks, to receive, reconcile or verify payments;",
            "blockchain or network infrastructure providers or counterparties, where needed to process a transfer;",
            "hosting, security, communications, customer-support and technology providers acting on our instructions;",
            "professional advisers, auditors and insurers, where necessary;",
            "law-enforcement, regulators, courts or public authorities, where required or legally permitted; and",
            "a successor or transaction counterparty in a corporate restructuring, subject to appropriate safeguards and applicable law.",
          ],
        },
        "We do not sell personal information to third parties for their independent advertising use.",
        {
          review: "The list of service providers, their roles and safeguards.",
        },
      ],
    },
    {
      id: "international",
      heading: "International processing",
      body: [
        "Some technology or service providers may process information outside India. Where this occurs, PennyBlack will apply the requirements and safeguards applicable to the relevant transfer and processing.",
        { review: "The locations where information is hosted and processed." },
      ],
    },
    {
      id: "security",
      heading: "Security",
      body: [
        "We use technical and organisational measures designed to protect personal information against unauthorised access, disclosure, alteration, loss and misuse. These include encryption for identity information and access-controlled administrative workflows.",
        "No online service can guarantee absolute security. We review security controls and respond to suspected incidents in accordance with applicable legal requirements. See the [Security Overview](/legal/security).",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep information",
      body: [
        "We retain information only for as long as necessary for the purposes described in this Policy, including service delivery, dispute resolution, security, legal and regulatory obligations. Different categories may have different retention periods.",
        "Some records may need to be retained after an account is closed or a customer requests deletion, where retention is required or permitted by law, for fraud prevention, to establish or defend legal claims, or to complete outstanding transactions.",
        "The [Data Retention & Deletion Policy](/legal/data-retention) describes each category.",
      ],
    },
    {
      id: "rights",
      heading: "Your choices and rights",
      body: [
        "Depending on the applicable law and its commencement, you may have rights relating to access to information, correction, completion, updating, erasure, withdrawal of consent, grievance redressal and nomination, or other rights provided by law.",
        "You may contact us using the details below to submit a privacy request. We may need to verify your identity before acting. A request may be limited where applicable law requires or permits us to retain information or where the request affects another person’s rights.",
        "Withdrawal of consent does not invalidate processing already carried out lawfully before withdrawal. It may also mean that PennyX cannot continue a service that depends on the relevant information or verification.",
        {
          review:
            "The rights in force on the publication date, and how requests are handled. India’s data-protection law is being brought into force in stages.",
        },
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "PennyX is not intended for use by children.",
        { review: "The minimum age and how it is checked." },
      ],
    },
    {
      id: "cookies",
      heading: "Cookies and similar technologies",
      body: [
        "This public website does not use analytics or advertising cookies. If you switch between the light and dark theme, your choice is saved in your browser’s local storage so the site can remember it.",
        "The customer portal may use essential cookies or similar technologies to operate, maintain sessions, protect accounts and remember preferences. Any analytics or advertising technologies will be disclosed accurately, with consent controls where required.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this Policy",
      body: [
        "We may update this Policy to reflect changes in our services, processing practices or legal requirements. The latest version and effective date will appear on this page. Where required, we will notify you and obtain consent before applying a material change to processing.",
      ],
    },
    {
      id: "contact",
      heading: "Contact and privacy requests",
      body: [
        `Until a dedicated privacy contact is published here, use the details on our ${CONTACT_LINK}, which also shows the registered office. For complaints, see [Grievance Redressal](/legal/grievance-redressal).`,
        { review: "The dedicated privacy and grievance contacts." },
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  "risk-disclosure": [
    {
      id: "general",
      heading: "Virtual digital assets involve risk",
      body: [
        "USDT is a virtual digital asset issued by a third party. It is not a bank deposit, legal tender, a deposit guaranteed by the Government of India, or a liability of PennyBlack. Its value, availability, transferability and redemption depend on third parties, market conditions, issuer arrangements, applicable law and the relevant blockchain network.",
        "Do not use money you cannot afford to lose. Consider obtaining independent financial, tax and legal advice before transacting.",
      ],
    },
    {
      id: "stablecoins",
      heading: "Stablecoin and issuer risk",
      body: [
        "A stablecoin may seek to maintain a reference value, but that value is not guaranteed. USDT may trade above or below its intended reference value. Risks include issuer, reserve, redemption, banking, regulatory, market and operational risks.",
        "PennyBlack does not control the USDT issuer, its reserves, redemption process or decisions.",
      ],
    },
    {
      id: "technology",
      heading: "Blockchain and network risk",
      body: [
        "Blockchain transactions may be irreversible. Network congestion, outages, protocol changes, validator activity, smart-contract issues, forks, chain reorganisations or other technical events may delay, disrupt or prevent a transfer.",
        "Only use the network displayed and supported for the particular order. A transfer made on the wrong network or to an incorrect address may be unrecoverable. See [USDT networks](/networks).",
      ],
    },
    {
      id: "irreversible",
      heading: "Address and asset risk",
      body: [
        "You are responsible for carefully checking the asset, destination address, network and transaction details before confirming a transfer. Do not copy addresses from unverified messages or rely on a person claiming to be PennyX support to change payment or wallet instructions.",
        "PennyX will never ask you to disclose your password, OTP or authentication secret through an unofficial channel.",
      ],
    },
    {
      id: "price",
      heading: "Price and execution risk",
      body: [
        "Displayed rates may change in accordance with the pricing information shown by PennyX. A rate should not be treated as locked unless the order screen expressly confirms that it is locked and states its validity period.",
        "Order creation, payment submission, proof upload, payment verification and USDT transfer are separate steps. An order may remain pending while payment is reviewed. Uploading proof does not guarantee that payment has been received or that a transfer will be completed.",
        {
          review:
            "The rules on rate validity, repricing, partial payment and settlement, which must match the [Terms of Use](/legal/terms).",
        },
      ],
    },
    {
      id: "fraud",
      heading: "Payment and fraud risk",
      body: [
        "Use only the payment instructions displayed inside your authenticated PennyX account for the relevant order. Verify the beneficiary and amount before paying. Fraudsters may impersonate support staff, create fake websites or send altered payment instructions.",
        "PennyX may request additional information to investigate a payment that cannot be matched. A screenshot alone does not establish that funds have cleared.",
      ],
    },
    {
      id: "availability",
      heading: "Liquidity, delays and service availability",
      body: [
        "Transactions may be delayed or unavailable due to banking hours, payment-channel restrictions, provider outages, blockchain congestion, compliance checks, maintenance or events outside PennyBlack’s control.",
        "Do not assume that a transaction will be completed instantly or within a particular time unless the Platform expressly states an applicable service commitment.",
      ],
    },
    {
      id: "regulatory",
      heading: "Regulatory and tax risk",
      body: [
        "The legal and regulatory treatment of virtual digital assets may change. You are responsible for understanding and meeting tax obligations that apply to you. PennyBlack may be required to collect information, conduct checks, restrict activity or provide information to competent authorities.",
        "Nothing on the Platform is individual investment, legal or tax advice. Do not interpret educational material or support communications as a recommendation to buy, sell or hold a virtual digital asset.",
      ],
    },
    {
      id: "no-guarantee",
      heading: "No guaranteed returns",
      body: [
        "PennyX does not guarantee profit, appreciation, liquidity, redemption at a particular value, or uninterrupted access to any blockchain or service.",
      ],
    },
    {
      id: "acknowledgement",
      heading: "Acknowledgement",
      body: [
        "By proceeding with a transaction, you confirm that you have had an opportunity to review the relevant transaction details and this Risk Disclosure. Where a separate acknowledgement is required, PennyX will present it at the relevant point in the flow and record the applicable version.",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  "kyc-verification": [
    {
      id: "purpose",
      heading: "Purpose",
      body: [
        "PennyX uses identity verification to establish that an account is associated with the person using it, protect customers and the Platform, prevent misuse and meet applicable legal or service requirements.",
        "The exact legal obligations that apply to PennyX depend on its activities and regulatory status. This Policy is not proof of any registration or authorisation.",
      ],
    },
    {
      id: "two-steps",
      heading: "Two separate verification steps",
      body: [
        "PennyX requires both:",
        {
          ordered: true,
          list: ["Aadhaar verification; and", "PAN verification."],
        },
        "These checks are independent. Completing one does not complete the other. Overall KYC is marked complete only after both checks are successfully verified. Where a required detail is missing or needs checking, overall KYC may remain under review until that is resolved.",
      ],
    },
    {
      id: "aadhaar",
      heading: "Aadhaar verification",
      body: [
        "You enter your 12-digit Aadhaar number and request an OTP. The OTP is delivered to the mobile number registered with Aadhaar, subject to the verification provider and telecom/UIDAI systems. You then submit the OTP in PennyX to complete the verification request.",
        "An OTP request is not proof of successful verification. Verification is complete only when PennyX receives and validates a successful verification result and your account status is updated accordingly.",
        "PennyX stores the verified name, date of birth, address and gender in your identity profile. These details are used to confirm who you are and that the account belongs to you, as described in section 9.",
        "The customer flow does not ask you for fingerprints or iris scans.",
        {
          review:
            "The description of the Aadhaar verification method, the role of each party involved and the legal basis for it.",
        },
      ],
    },
    {
      id: "pan",
      heading: "PAN verification",
      body: [
        "PAN verification is a single step, separate from Aadhaar verification, and does not use the Aadhaar OTP. You submit your PAN in the format requested by the Platform. PennyX sends the verification request through its configured provider and updates the PAN status based on the verified response.",
        "Submitting a PAN does not itself complete PAN verification. A technical failure or provider timeout may leave the request pending or require further action; it is not automatically a definitive rejection.",
        { review: "Which PAN details are stored, and for how long." },
      ],
    },
    {
      id: "provider",
      heading: "Verification provider",
      body: [
        "Aadhaar and PAN checks are carried out through a third-party verification provider. Where a provider processes information on PennyX’s behalf, PennyX will use appropriate contractual and security arrangements as required by law.",
      ],
    },
    {
      id: "manual-review",
      heading: "Manual review of date of birth",
      body: [
        "Where the automated result does not settle your date of birth, PennyX may offer a manual review by an authorised reviewer. The document types currently approved for this review are:",
        {
          list: [
            "Aadhaar Card;",
            "PAN Card;",
            "Passport;",
            "Driving Licence; and",
            "Voter ID.",
          ],
        },
        "PennyX may ask you for one of these documents where the automated result requires manual review. Submission does not guarantee approval. An authorised reviewer assesses the document and updates the status in accordance with the internal procedure.",
        "Manual review of a date of birth does not replace Aadhaar or PAN verification, both of which are still required.",
        "Do not send documents through email, chat or an unofficial channel unless PennyX explicitly instructs you through a verified process.",
        {
          review:
            "How documents are submitted, whether copies are kept, masking requirements and who can access them.",
        },
      ],
    },
    {
      id: "statuses",
      heading: "Statuses, errors and further action",
      body: [
        "The Platform may show that a check is not started, in progress, pending, verified, rejected or in need of further action. The status shown in your account is the one that applies.",
        "A provider outage, timeout, unreadable response or technical error is not necessarily a failed identity check. PennyX may ask you to retry, provide clarification or wait for manual review. Do not submit repeated OTP requests unless the Platform permits it; OTP requests may be rate-limited.",
      ],
    },
    {
      id: "misuse",
      heading: "Incorrect information and suspected misuse",
      body: [
        "You must provide your own accurate information and must not submit another person’s identity information without lawful authority. PennyX may restrict verification or account access where information appears altered, inconsistent, fraudulent or associated with misuse.",
      ],
    },
    {
      id: "use",
      heading: "How KYC information is used",
      body: [
        "KYC information is used for identity verification, account integrity, risk and fraud controls, service eligibility and legal or regulatory obligations. Further details are in the [Privacy Policy](/legal/privacy) and the [Data Retention & Deletion Policy](/legal/data-retention).",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [
        `For help with KYC, use the details on our ${CONTACT_LINK}. Never include your Aadhaar number, PAN, password or an OTP in a general enquiry.`,
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  "refunds-cancellations": [
    {
      id: "scope",
      heading: "Scope",
      body: [
        "This Policy applies to Buy USDT orders placed through PennyX when that service is available. Sell USDT has not launched and is not covered; a separate or updated policy will apply if it does.",
        "This is a draft. It does not promise that every order can be cancelled, that refunds are automatic, or that a refund will be made within a particular time.",
      ],
    },
    {
      id: "expiry",
      heading: "Order validity and expiry",
      body: [
        "A Buy USDT order has a three-hour payment deadline. The order screen shows the deadline that applies to your order. If the required payment and proof steps are not completed within the validity period, the order may expire and the Platform may update its status.",
        "Do not pay against an order that has expired. If you still want to buy USDT, create a new order and use the payment instructions shown for it.",
        {
          review:
            "What happens when a payment is made before expiry but proof or bank confirmation arrives later, and whether an expired order can be reviewed.",
        },
      ],
    },
    {
      id: "cancellation",
      heading: "Customer cancellation",
      body: [
        "Do not assume that an order can be cancelled once it has been created.",
        {
          review:
            "The stages at which you may cancel, how to ask, and the point after which cancellation is not possible.",
        },
      ],
    },
    {
      id: "unmatched",
      heading: "Payment received but order not matched",
      body: [
        `If you believe you paid but the order does not show the expected status, contact PennyX using the details on our ${CONTACT_LINK} and provide the order reference and requested evidence. Do not make a second payment unless PennyX has verified the first payment and instructed you through an authenticated channel.`,
        "PennyX may investigate payment references and request additional evidence. Do not send passwords, OTPs or unrelated sensitive information.",
      ],
    },
    {
      id: "incorrect-payments",
      heading: "Duplicate, partial, excess or incorrect payments",
      body: [
        "Before paying, check that the amount and beneficiary match your order. A payment that does not match may delay the order while it is investigated.",
        {
          review:
            "How we handle duplicate, partial or excess payments, payments from another person’s account or to the wrong beneficiary, payments without a valid order reference, and bank reversals or disputes.",
        },
      ],
    },
    {
      id: "refunds",
      heading: "Refund eligibility and method",
      body: [
        "Any refund will ordinarily be made through a verified channel and subject to checks designed to prevent payment diversion and fraud. A refund to a different account or wallet cannot be assumed.",
        {
          review:
            "When a refund is available, who approves it, where it is paid, any deductions or bank charges, and processing times.",
        },
      ],
    },
    {
      id: "price-changes",
      heading: "Price changes and pending orders",
      body: [
        "PennyX can change its displayed rates. Do not treat a rate as locked unless the order screen expressly confirms it and states how long it is valid.",
        {
          review:
            "What happens to an order if the rate changes after it is created and before payment is verified.",
        },
      ],
    },
    {
      id: "transfer-started",
      heading: "USDT transfer already initiated",
      body: [
        "Blockchain transfers may be irreversible once broadcast or confirmed. A refund in Indian rupees may not be available after a USDT transfer has been completed.",
        {
          review:
            "The treatment of failed, delayed, incorrect or returned transfers.",
        },
      ],
    },
    {
      id: "help",
      heading: "How to request help",
      body: [
        `Use the details on our ${CONTACT_LINK} and include your order reference, payment date and the specific issue. Never include your password or OTP. PennyX will communicate the next steps through the verified contact channel.`,
        "If you are not satisfied with the outcome, see [Grievance Redressal](/legal/grievance-redressal).",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  "data-retention": [
    {
      id: "purpose",
      heading: "Purpose",
      body: [
        "PennyX retains information only for as long as it is reasonably necessary for the stated purpose, subject to applicable legal, regulatory, accounting, security and dispute-related requirements. Different categories of information may have different retention periods.",
      ],
    },
    {
      id: "categories",
      heading: "Retention categories",
      body: [
        "These are the categories of information the retention schedule will cover.",
        {
          table: {
            caption: "Categories of information and what each covers",
            head: ["Category", "What it covers"],
            rows: [
              ["Account and contact details", "Customer account and support"],
              [
                "Aadhaar verification result and details",
                "Name, date of birth, address, gender and verification status in your identity profile",
              ],
              [
                "Aadhaar number or identifier",
                "The number or identifier submitted for verification",
              ],
              [
                "Aadhaar OTP challenge data",
                "The OTP challenge and provider request reference",
              ],
              ["PAN information", "PAN verification and status"],
              [
                "Manual date-of-birth review",
                "Information from an approved document used in a manual review",
              ],
              [
                "Order and payment records",
                "INR order, rate, order status, payment proof and reconciliation",
              ],
              [
                "Blockchain transfer records",
                "Network, address, transaction hash and transfer status",
              ],
              [
                "Support tickets and communications",
                "Customer questions and complaints",
              ],
              [
                "Security and audit logs",
                "Access, administrative actions and security events",
              ],
              [
                "Consent and policy records",
                "Version, purpose, customer reference, time and evidence",
              ],
            ],
          },
        },
        {
          review:
            "The retention period for each category. The approved schedule will be published here before this Policy takes effect.",
        },
      ],
    },
    {
      id: "deletion",
      heading: "Deletion and account closure",
      body: [
        `You may request account closure or deletion using the details on our ${CONTACT_LINK}. PennyX may need to verify your identity and may retain certain information where required or permitted by law, for legitimate security purposes, to complete an outstanding transaction, to resolve a dispute, or to establish or defend legal claims.`,
        "Where deletion is required and no retention exception applies, PennyX will arrange deletion or irreversible de-identification in accordance with its approved process.",
        "Closing an account does not automatically erase every transaction, KYC, audit or legal record.",
      ],
    },
    {
      id: "backups",
      heading: "Backups and provider copies",
      body: [
        "Deletion from active systems may not immediately remove information from secure backups or third-party systems.",
        {
          review:
            "How long backups are kept and how service providers delete or return information.",
        },
      ],
    },
    {
      id: "aadhaar-records",
      heading: "Aadhaar-related records",
      body: [
        "Aadhaar-related records may be subject to specific legal and UIDAI requirements, which can differ from those for other information. They will not be given a generic retention period.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      body: [
        `For a data request, use the details on our ${CONTACT_LINK}. Your choices and rights are described in the [Privacy Policy](/legal/privacy#rights).`,
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  "grievance-redressal": [
    {
      id: "contact-us",
      heading: "We want to hear from you",
      body: [
        `If you have a concern about your account, identity verification, payment, order, USDT transfer, privacy or another PennyX service, contact us using the details on our ${CONTACT_LINK}.`,
      ],
    },
    {
      id: "submit",
      heading: "How to submit a complaint",
      body: [
        "Please provide:",
        {
          list: [
            "your customer reference or registered contact detail;",
            "the relevant order reference, if the complaint concerns an order;",
            "a clear description of the issue;",
            "the date and approximate time of the event; and",
            "relevant evidence, with unrelated sensitive information removed.",
          ],
        },
        "Never include your password, OTP, full payment-card credentials or authentication secrets in a complaint.",
      ],
    },
    {
      id: "tracking",
      heading: "Complaint acknowledgement and tracking",
      body: [
        "PennyX will provide a complaint reference or another means of tracking the complaint where supported by the live process.",
        {
          review:
            "How quickly complaints are acknowledged, answered and resolved.",
        },
      ],
    },
    {
      id: "escalation",
      heading: "Escalation",
      body: [
        "If you are not satisfied with the response, you may ask for the complaint to be escalated.",
        {
          review:
            "The Grievance Officer’s name and contact details, the escalation stages, and any external authority that applies to PennyX.",
        },
      ],
    },
    {
      id: "privacy-complaints",
      heading: "Privacy complaints",
      body: [
        "For a privacy or personal-data complaint, use the same contact details and say that your complaint is about privacy. We may need to verify your identity before disclosing or changing account information. See the [Privacy Policy](/legal/privacy).",
      ],
    },
  ],

  /* ---------------------------------------------------------------- */
  security: [
    {
      id: "approach",
      heading: "Our approach",
      body: [
        "PennyX treats the security of customer accounts, identity information and transactions as an important part of operating the Platform.",
        "The Platform has not launched. For what is built, what is planned and what is not available today, see [Security at PennyX](/security).",
      ],
    },
    {
      id: "programme",
      heading: "What our security programme may include",
      body: [
        {
          list: [
            "access controls for customer and administrative systems;",
            "authentication and account-protection measures;",
            "encryption and secure handling of sensitive identity information;",
            "monitoring of service health and suspicious activity;",
            "controlled administrative workflows and audit records;",
            "secure communication with integrated service providers; and",
            "investigation and response processes for suspected incidents.",
          ],
        },
      ],
    },
    {
      id: "limits",
      heading: "What this overview does not promise",
      body: [
        "This is a high-level description, not a guarantee that every risk can be eliminated. No online platform can promise absolute security, and no security certification is claimed here.",
      ],
    },
    {
      id: "protect-yourself",
      heading: "Protecting your account",
      body: [
        "Use only the payment instructions displayed inside your PennyX account, and be wary of anyone claiming to be PennyX support. PennyX will never ask you to disclose your password, OTP or authentication secret through an unofficial channel.",
        "The [Risk Disclosure](/legal/risk-disclosure) explains fraud and transfer risks.",
      ],
    },
    {
      id: "report",
      heading: "Reporting a security concern",
      body: [
        `If you suspect your account has been compromised, contact us promptly using the details on our ${CONTACT_LINK}. How we handle personal information is described in the [Privacy Policy](/legal/privacy).`,
      ],
    },
  ],
};
