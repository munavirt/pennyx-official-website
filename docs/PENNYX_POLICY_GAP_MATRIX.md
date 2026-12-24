# PennyX policy gap matrix

Companion to [the business rules audit](PENNYX_BUSINESS_RULES_AND_POLICY_AUDIT.md), 23 December 2026. Internal working document.

It compares 114 rules with the content pack (v0.1) and the eight draft legal pages, which use the pack's text. “Decision” means the rule needs a business decision (class E) before it can be written as policy.

## Summary

| Coverage | Rules |
|---|---|
| Rules that the draft policies contradict | 9 |
| Rules missing completely | 63 |
| Rules partly covered | 33 |
| Rules already covered | 9 |
| **Total** | 114 |
| Of these, needing a business decision | 35 |

## Rules that the draft policies contradict

| Rule | Title | Policy page | Comparison | Decision |
|---|---|---|---|---|
| BUY-24 | Refund and payment acknowledgements are not saved | `/legal/terms`, `/legal/risk-disclosure` | Risk Disclosure §10 says PennyX will record the applicable version of an acknowledgement. | Yes |
| BUY-25 | Sample bank details can appear on screen | `/legal/terms` | Terms name PENNYBLACK LABS PRIVATE LIMITED as the operator. | Yes |
| SELL-01 | Sell USDT is built and enabled in code | `/legal/terms`, `/legal/refunds-cancellations` | Terms §6 and Refund policy §1 say Sell has not launched. | Yes |
| SELL-13 | The portal promises instant payout | `/legal/terms`, `/legal/risk-disclosure` | Risk Disclosure §7 tells customers not to assume instant completion. | Yes |
| SELL-17 | Sell acknowledgements are not saved | `/legal/terms`, `/legal/risk-disclosure` | Risk Disclosure §10 says the version will be recorded. | Yes |
| PRC-03 | The rate is locked for the order | `/legal/terms`, `/legal/risk-disclosure`, `/legal/refunds-cancellations` | The drafts say not to treat a rate as locked unless the order screen says so. The API provides that wording, so the rule can now be stated. | No |
| KYC-01 | Aadhaar and PAN must both be verified | `/legal/kyc-verification`, `/legal/terms` | Terms §4 and Privacy §4 say KYC is complete once both are verified. | No |
| KYC-08 | Date-of-birth evidence arrives by email or WhatsApp | `/legal/kyc-verification`, `/legal/privacy`, `/legal/data-retention` | KYC policy §6 warns against sending documents by email or chat unless PennyX asks. | Yes |
| ADM-04 | Support contact details disagree | `/legal/grievance-redressal`, `/legal/terms` | The website uses its own contact page. | Yes |

## Rules missing completely

| Rule | Title | Policy page | Comparison | Decision |
|---|---|---|---|---|
| BUY-02 | Minimum order is ₹10,000 | `/legal/terms` | Terms §7 lists order limits as undecided. | No |
| BUY-03 | Maximum order is ₹15,00,000 on screen only | `/legal/terms` | No limit is mentioned. | Yes |
| BUY-04 | No daily, monthly or open-order limit was found | `/legal/terms` | Terms §7 lists order limits as undecided. | Yes |
| BUY-08 | Repeat order protection | `/legal/terms` | Not mentioned. Low priority. | No |
| BUY-11 | Receipt format, size and number | `/legal/terms` | File limits are not mentioned. | No |
| BUY-12 | No more receipts after submission | `/legal/terms` | Not mentioned. | No |
| BUY-13 | UTR is optional but cannot be reused | `/legal/terms` | UTR is not mentioned. | No |
| BUY-16 | A ₹50 difference can be accepted, but the Admin Portal has no control for it | `/legal/terms` | Not mentioned. | Yes |
| BUY-19 | An underpaid customer has two choices | `/legal/terms`, `/legal/refunds-cancellations` | Partial payment is marked undecided. | No |
| BUY-20 | Overpayment can be approved on the original order | `/legal/terms`, `/legal/refunds-cancellations` | Excess payment is marked undecided. | No |
| BUY-22 | KYC is checked again when payment is confirmed | `/legal/terms`, `/legal/kyc-verification` | Not mentioned. | No |
| SELL-03 | Minimum sale is 500 USDT | `/legal/terms` | Sell is excluded from the drafts. | No |
| SELL-04 | Maximum sale is 100,000 USDT on screen only | `/legal/terms` | Sell is excluded. | Yes |
| SELL-05 | Payout is USDT × the rate at order creation | `/legal/terms` | Sell is excluded. | No |
| SELL-06 | Transfer window is 20 minutes | `/legal/terms`, `/legal/refunds-cancellations` | Sell is excluded. | No |
| SELL-07 | Deposits go to the wallet shown on the order | `/legal/terms` | Sell is excluded. | No |
| SELL-08 | Submission needs hash, sending wallet and proof | `/legal/terms` | Sell is excluded. | No |
| SELL-09 | The exact USDT amount must arrive on the chosen network | `/legal/terms`, `/legal/refunds-cancellations` | Sell is excluded. | No |
| SELL-10 | Required network confirmations | `/legal/terms`, `/legal/risk-disclosure` | The numbers are not published. | No |
| SELL-11 | Payout by bank transfer or UPI | `/legal/terms` | Sell is excluded. | No |
| SELL-12 | Payout account ownership is only self-declared | `/legal/terms`, `/legal/kyc-verification` | Sell is excluded. | Yes |
| SELL-14 | Failed payouts are recorded and retried | `/legal/terms`, `/legal/refunds-cancellations` | Sell is excluded. | No |
| SELL-15 | Under-transfer can be topped up, settled or returned | `/legal/terms`, `/legal/refunds-cancellations` | Sell is excluded. | No |
| SELL-16 | An admin can reject a transfer | `/legal/terms`, `/legal/refunds-cancellations` | Sell is excluded. | No |
| SELL-18 | Expired Sell orders | `/legal/refunds-cancellations` | Sell is excluded. | No |
| PAY-01 | 50% deduction and up to 30 days | `/legal/terms`, `/legal/refunds-cancellations` | No draft or content pack mentions it. | Yes |
| PAY-02 | Only CDM deposits are accepted (payment screen) | `/legal/terms`, `/legal/refunds-cancellations` | Payment methods are marked undecided. | Yes |
| PAY-03 | Bank transfer or CDM is accepted (review screen) | `/legal/terms`, `/legal/refunds-cancellations` | Payment methods are marked undecided. | Yes |
| PAY-04 | Third-party payments | `/legal/terms`, `/legal/refunds-cancellations` | Account ownership is marked undecided. | Yes |
| PAY-05 | No sender-name check exists | `/legal/terms`, `/legal/kyc-verification` | Marked undecided. | Yes |
| PAY-06 | Every order is recorded as a bank transfer | `/legal/terms` | Not mentioned. | No |
| PAY-08 | Several CDM deposits can support one order | `/legal/terms` | Not mentioned. | Yes |
| PAY-09 | UPI is not offered for Buy payments | `/legal/terms` | Methods are marked undecided. | No |
| REF-03 | Refunds depend on order status | `/legal/refunds-cancellations` | Eligibility is marked undecided. | No |
| REF-04 | One active refund per order | `/legal/refunds-cancellations` | Not mentioned. Low priority. | No |
| REF-05 | Refund stages | `/legal/refunds-cancellations` | Stages are not described. | No |
| REF-06 | Completion needs a payment reference and proof | `/legal/refunds-cancellations` | Not described. | No |
| REF-08 | No refund time is implemented | `/legal/refunds-cancellations` | Times are marked undecided. | Yes |
| REF-09 | A deduction has nowhere to be recorded | `/legal/refunds-cancellations` | Deductions are marked undecided. | No |
| REF-10 | The customer pays the network fee on a USDT refund | `/legal/refunds-cancellations` | Sell is excluded. | No |
| REF-11 | Resolution offers | `/legal/terms`, `/legal/refunds-cancellations` | Offers and the 48 hours are not mentioned. | No |
| REF-12 | A case can be closed because no money was found | `/legal/refunds-cancellations`, `/legal/grievance-redressal` | Not mentioned. | No |
| CAN-04 | Expiry pauses while an order is under review | `/legal/terms` | Not mentioned. | No |
| CAN-05 | An expired order can be reopened | `/legal/terms`, `/legal/refunds-cancellations` | Marked undecided. | No |
| CAN-06 | Refunding a mismatched order closes it as rejected | `/legal/refunds-cancellations` | Not described. | No |
| CAN-07 | A reminder is sent in the last 15 minutes | `/legal/terms` | Not mentioned. Low priority. | No |
| PRC-02 | The final rate is taken when the order is created | `/legal/terms`, `/legal/risk-disclosure` | Not mentioned. | No |
| PRC-04 | No limit on a rate change | `/legal/terms` | Internal control. Need not be published. | No |
| PRC-05 | Older slippage check | `/legal/terms` | Must not be described as a current rule. | No |
| KYC-04 | Names on Aadhaar and PAN are compared | `/legal/kyc-verification` | Name comparison is not described. | No |
| KYC-06 | Compliance hold | `/legal/kyc-verification`, `/legal/terms` | Not mentioned. | No |
| KYC-10 | One PAN per customer | `/legal/kyc-verification` | Not mentioned. | No |
| KYC-14 | A rejected customer cannot restart | `/legal/kyc-verification`, `/legal/grievance-redressal` | No reapplication rule is given. | No |
| WAL-02 | Sell networks depend on admin wallets | `/legal/terms` | Sell is excluded. | Yes |
| ACC-01 | Email and phone must be verified | `/legal/terms`, `/legal/security` | Not mentioned. | No |
| ACC-02 | Sign-in lock | `/legal/security` | Not mentioned. | No |
| ACC-03 | Email code limits | `/legal/security` | Not mentioned. Low priority. | No |
| ACC-04 | Changing a phone number needs a code | `/legal/security`, `/legal/terms` | Not mentioned. | No |
| ACC-08 | Support tickets | `/legal/grievance-redressal` | Tickets are not described. | No |
| ACC-11 | Request limits | `/legal/security` | Not mentioned. Low priority. | No |
| FEE-02 | “Zero recovery fee” conflicts with a 50% deduction | `/legal/refunds-cancellations`, `/legal/terms` | Neither statement appears in the drafts. | Yes |
| ADM-01 | One admin can approve and complete a refund | `/legal/security` | Must not be claimed as a control. | No |
| ADM-02 | 24-hour review target is internal | `/legal/grievance-redressal`, `/legal/refunds-cancellations` | Not mentioned. | Yes |

## Rules partly covered

| Rule | Title | Policy page | Comparison | Decision |
|---|---|---|---|---|
| BUY-06 | The customer must choose an active PennyX bank account | `/legal/terms` | Terms §8 says to use only the displayed account. | No |
| BUY-07 | Order ID and payment reference | `/legal/terms` | Terms §7 mentions an order reference, not its use in the payment. | No |
| BUY-09 | Three-hour payment deadline starts at order creation | `/legal/terms`, `/legal/refunds-cancellations` | The three hours are covered. The start point is not stated. | No |
| BUY-10 | Paying is not enough: proof must be submitted in time | `/legal/terms`, `/legal/refunds-cancellations` | Refund policy §2 mentions proof steps but marks late proof as undecided. | No |
| BUY-17 | A different amount puts the order under review | `/legal/terms`, `/legal/refunds-cancellations` | Refund policy §5 says a mismatch may delay the order. Outcomes are undecided. | No |
| BUY-18 | USDT is released only for a fully funded order | `/legal/terms` | The draft does not state this rule. | No |
| BUY-21 | An admin can reject a payment | `/legal/terms`, `/legal/refunds-cancellations` | The separate refund step is not explained. | No |
| BUY-23 | USDT delivery is recorded with a transaction hash and proof | `/legal/terms` | The draft mentions a transfer after review. | No |
| PAY-07 | Admins can add free-text payment instructions | `/legal/terms` | Terms §8 says to follow the order's instructions. | Yes |
| REF-01 | Only verified money can be refunded | `/legal/refunds-cancellations` | Refund policy §6 mentions checks, not this limit. | No |
| REF-02 | Every refund is raised by an admin | `/legal/refunds-cancellations` | Refund policy says refunds are not automatic. | No |
| REF-07 | Refund destination is not checked against the payer | `/legal/refunds-cancellations` | Refund policy §6 says refunds ordinarily use a verified channel. | Yes |
| CAN-01 | Customers cannot cancel an order | `/legal/terms`, `/legal/refunds-cancellations` | Refund policy §3 says not to assume cancellation is possible. | Yes |
| CAN-03 | Submitted Buy orders do not expire | `/legal/terms`, `/legal/refunds-cancellations` | The draft does not say this. An older backend document says the opposite. | No |
| PRC-01 | Admins set the rates | `/legal/terms` | Terms §10 marks rate calculation as undecided. | No |
| KYC-02 | Four identity details are required | `/legal/kyc-verification` | KYC policy §2 mentions missing details in general terms. | No |
| KYC-03 | The provider currently returns no date of birth | `/legal/kyc-verification` | KYC policy §6 describes the review as available. | Yes |
| KYC-05 | Automatic approval is off | `/legal/kyc-verification` | The drafts mention review only where something is missing. | No |
| KYC-09 | Aadhaar OTP limits | `/legal/kyc-verification` | KYC policy §7 says requests may be limited, without numbers. | No |
| KYC-11 | Consent is required and recorded | `/legal/kyc-verification`, `/legal/privacy` | Privacy policy does not reproduce the consent wording. | No |
| KYC-12 | Aadhaar number storage claim | `/legal/privacy`, `/legal/data-retention` | Privacy §4 marks Aadhaar processing as undecided. | No |
| KYC-13 | PAN retention is undecided | `/legal/privacy`, `/legal/data-retention` | Marked undecided, as required. | Yes |
| WAL-01 | Buy delivers USDT on TRC20 only | `/legal/terms` | Terms §9 defers to the order screen. | No |
| WAL-03 | Wallet address checks | `/legal/terms`, `/legal/risk-disclosure` | Terms §9 makes the customer responsible for the address. | No |
| WAL-05 | Wrong-network Sell transfers: two different answers | `/legal/risk-disclosure`, `/legal/refunds-cancellations` | Risk Disclosure says such a transfer may be unrecoverable, which fits both. | Yes |
| ACC-05 | An admin can suspend an account | `/legal/terms`, `/legal/grievance-redressal` | Terms §12 allows suspension; notice and appeal are undecided. | No |
| ACC-06 | Suspension with an open order | `/legal/terms`, `/legal/refunds-cancellations` | Terms §12 marks handling of funds as undecided. | Yes |
| ACC-07 | Maintenance mode | `/legal/terms` | Terms §6 covers unavailability, not deadlines. | No |
| ACC-09 | No complaint route or response time | `/legal/grievance-redressal` | The Grievance page marks officer and timelines as undecided. | Yes |
| ACC-10 | No account deletion feature found | `/legal/data-retention`, `/legal/privacy` | Retention §3 lets customers request deletion. There is no built process behind it. | Yes |
| FEE-01 | The portal shows zero fees | `/legal/terms` | Terms §10 says not to read any statement as a promise that a transaction is free. | Yes |
| FEE-03 | Sellers pay their own sending fee | `/legal/terms` | Terms §10 marks network fees as undecided. | No |
| FEE-04 | No tax handling found | `/legal/terms`, `/legal/risk-disclosure` | Terms §10 marks taxes as undecided. | Yes |

## Rules already covered

| Rule | Title | Policy page | Comparison | Decision |
|---|---|---|---|---|
| BUY-01 | KYC and an active account are required | `/legal/terms`, `/legal/kyc-verification` | Terms §4 and KYC policy §2. | No |
| BUY-05 | An admin can switch Buy off | `/legal/terms` | Terms §6 says services may be suspended. | No |
| BUY-14 | Proof is not confirmation of payment | `/legal/terms`, `/legal/risk-disclosure` | Terms §7–8. | No |
| BUY-15 | No verification or delivery time is set for customers | `/legal/terms` | The draft avoids promising a time. | Yes |
| SELL-02 | KYC and an active account are required | `/legal/terms`, `/legal/kyc-verification` | Terms §4, for relevant services in general. | No |
| CAN-02 | Unpaid Buy orders expire automatically | `/legal/terms`, `/legal/refunds-cancellations` | Terms §7 and Refund policy §2. | No |
| KYC-07 | Manual date-of-birth documents | `/legal/kyc-verification` | KYC policy §6 lists the five. | Yes |
| WAL-04 | Transfers cannot be undone | `/legal/risk-disclosure`, `/legal/terms` | Risk Disclosure §3–4. | No |
| ADM-03 | Admin actions are logged | `/legal/security`, `/legal/privacy` | Security Overview describes access-controlled admin work. | No |

## Refund and return scenarios

Each scenario is separate. Sources and customer messages are in section 5.2 of the audit.

| ID | Side | Scenario | Refund or return | Deduction | Period | Class |
|---|---|---|---|---|---|---|
| RS-01 | Buy | Payment by a non-CDM method | Not defined. Possible if verified funds are held. | Business rule: 50%. In the app, 50% is not linked to this scenario. None in code. | Business rule: up to 30 days. Not set in code. | B, E, F |
| RS-02 | Buy | Payment from another person's account | Not defined | The pop-up suggests 50% through “unverified sender accounts”. None in code. | Pop-up: up to 30 days. Not set in code. | B, E, F |
| RS-03 | Buy | Payment dispute or banking investigation | Not defined | Pop-up: 50%. None in code. | Pop-up: up to 30 calendar days. Not set in code. | B, E, F |
| RS-04 | Buy | Order expired without payment | Nothing to return | None | Not applicable | A |
| RS-05 | Buy | Paid in time, proof sent late | Yes, once verified | None in code | Not set | C, E |
| RS-06 | Buy | Paid but never submitted | Yes, once verified | None in code | Not set | C, E |
| RS-07 | Buy | Paid after expiry | Yes, once verified | None in code. The pop-up says no recovery fee applies. | Not set | C, E |
| RS-08 | Buy | Paid after cancellation | Yes, once verified | None in code | Not set | C, D, E |
| RS-09 | Buy | Underpayment | Yes, up to the verified amount | None in code | Offer lasts 48 hours. Refund time not set. | A, C |
| RS-10 | Buy | Overpayment | Yes: the excess, or all if closed | None in code | Not set | A, C, E |
| RS-11 | Buy | Duplicate payment | Yes, for verified extra funds | None in code | Not set | C, E |
| RS-12 | Buy | Payment that matches no order | Yes, if linked and verified | None in code | Pop-up: up to 30 days. Not set in code. | B, C, E |
| RS-13 | Buy | No money found | No | Not applicable | Not set | C, F |
| RS-14 | Buy | Payment rejected after money arrived | Yes, once verified | None in code | Not set | A, C, E |
| RS-15 | Buy | USDT cannot be delivered after payment is confirmed | No route in code | Not applicable | Not set | A, E, F |
| RS-16 | Buy | Customer gave a wrong wallet or network | No route in code | Not applicable | Not applicable | B, F |
| RS-17 | Buy | Bank reverses the payment | Not defined | None in code | Not set | E, F |
| RS-18 | Buy | Customer changes their mind | Not defined after payment | None in code | Not set | E, F |
| RS-19 | Sell | Order expired without a transfer | Nothing to return | None | Not applicable | A |
| RS-20 | Sell | USDT arrives after expiry | Yes, once verified | Network fee only | Not set | C, E |
| RS-21 | Sell | Too little USDT sent | Yes, up to the verified amount | Network fee only | Offer lasts 48 hours. Refund time not set. | A, C |
| RS-22 | Sell | Too much USDT sent | Yes | Network fee only | Not set | A, C, E |
| RS-23 | Sell | USDT sent on another network | Yes, if PennyX can access the funds | Network fee only | Not set | A, B, E |
| RS-24 | Sell | A token other than USDT is sent | Not defined | None in code | Not set | E, F |
| RS-25 | Sell | Transfer rejected by an admin | Yes, once verified | Network fee only | Not set | A, C, E |
| RS-26 | Sell | Rupee payout fails | A new payout, not a USDT refund | None in code | Not set | C, E |
| RS-27 | Sell | Payout sent to wrong details from the customer | Not defined | None in code | Not set | B, E, F |

The draft Refund & Cancellation Policy covers expiry (RS-04) and tells customers how to report an unmatched payment (RS-12). It marks the treatment of the other Buy scenarios as undecided and excludes Sell.
