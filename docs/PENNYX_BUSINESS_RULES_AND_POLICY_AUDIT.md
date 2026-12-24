# PennyX business rules and policy audit

**Date:** 23 December 2026 · **Status:** internal working document, not customer policy wording

This audit records what the PennyX code and screens do today. It does not approve any rule. No application code or legal page was changed.

## 1. Executive summary

The 50% deduction and 30-day period exist only as text on one customer screen. The backend has no deduction, no 30-day timer and no stored record that a customer accepted the term. The text applies to refunds and disputes in general; **it is not linked to non-CDM payments anywhere in the application**.

The other findings that matter most:

1. **Payment rules conflict.** The customer agrees to pay by “bank transfer or CDM”. After ordering, they are told that bank transfers are not accepted (PAY-02, PAY-03).
2. **The refund pop-up contradicts itself.** It states a 50% deduction and also says PennyX charges no recovery fee (FEE-02).
3. **Sell USDT is built and enabled by default in code.** The website and draft policies say it has not launched (SELL-01).
4. **There is no refund route if USDT cannot be delivered** after PennyX confirms a payment (RS-15).
5. **New customers may be unable to finish KYC.** The provider returns no date of birth, and the manual route that fixes this is off by default (KYC-03).

### Totals

| Item | Count |
|---|---|
| Business rules | 114 |
| Buy USDT rules (BUY) | 25 |
| Sell USDT rules (SELL) | 18 |
| Rules in other areas | 71 |
| Refund and return scenarios | 27 |
| Missing policy disclosures | 23 |
| Conflicts between frontend and backend | 13 |
| Conflicts between draft policies and the application | 8 |
| Business decisions | 23 |
| Legal and compliance issues | 16 |

Refund scenarios are counted separately from rules. Payment-method, pricing and refund rules that also affect Buy or Sell are counted under “other areas”.

### Classes

A rule can have more than one class.

| Class | Meaning | Rules |
|---|---|---|
| A | Implemented and verified | 69 |
| B | Displayed, not enforced | 19 |
| C | Admin-controlled | 39 |
| D | Planned or disabled | 3 |
| E | Business confirmation required | 35 |
| F | Legal review required | 24 |

### How to read the sources

| Prefix | Repository | Commit |
|---|---|---|
| `BE:` | `penny-pay-backend/` | 1c55a22 |
| `CP:` | `pennyx-customer/src/` | 67b8624 |
| `AD:` | `pennyx-admin-layout2/src/` | f71acdd |

All three repositories have uncommitted changes. Line numbers refer to the files on disk on 23 December 2026 and will move as the code changes.

### Limits of this audit

- Files in the backend and customer portal were being edited by someone else during the audit, up to 23:29 on 23 December. The line references were rechecked after those edits, but later changes may move them.
- The production system was not checked. Settings, enabled wallets, live prices, bank accounts and their payment instructions may differ from the defaults in code.
- “Implemented and verified” means confirmed by reading the code. The application and its tests were not run.
- “None found” means a search of the three repositories found nothing. A process staff follow outside the software would not appear here.

## 2. Buy USDT business rules

#### BUY-01 · KYC and an active account are required

An order is refused unless the account is active and overall KYC is approved. A production configuration cannot switch this check off.

- **Class:** A
- **Source:** `BE:kyc/services.py:151`, `BE:backend/settings.py:673`
- **Customer sees:** “KYC verification is required before placing or settling orders.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/kyc-verification`. Covered: Terms §4 and KYC policy §2.
- **Open question:** None

#### BUY-02 · Minimum order is ₹10,000

Smaller amounts are refused. The value is a server setting.

- **Class:** A
- **Source:** `BE:backend/settings.py:765`, `BE:orders/api/serializers.py:430`
- **Customer sees:** “Minimum BUY order amount is ₹10,000.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Terms §7 lists order limits as undecided.
- **Open question:** Is ₹10,000 the approved minimum for publication?

#### BUY-03 · Maximum order is ₹15,00,000 on screen only

The portal stops amounts above ₹15,00,000. The backend has no maximum; its comment says the business decision is pending.

- **Class:** B, E
- **Source:** `CP:lib/pennypay/config.ts:17`, `CP:pages/buy/BuyAmount.jsx:209`, `BE:backend/settings.py:766`
- **Customer sees:** “Maximum order is ₹15,00,000”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`. Missing: No limit is mentioned.
- **Open question:** What is the approved maximum?

#### BUY-04 · No daily, monthly or open-order limit was found

Nothing in order creation limits how many orders a customer opens or their total value. Only identical repeats are blocked (BUY-08).

- **Class:** E
- **Source:** `BE:orders/api/views.py:461`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/terms`. Missing: Terms §7 lists order limits as undecided.
- **Open question:** Are cumulative limits required?

#### BUY-05 · An admin can switch Buy off

The published price record carries a Buy on/off flag. No active price also means no orders.

- **Class:** C
- **Source:** `BE:orders/api/views.py:512`, `BE:price/service.py:85`
- **Customer sees:** “Buy service is currently unavailable.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Covered: Terms §6 says services may be suspended.
- **Open question:** None

#### BUY-06 · The customer must choose an active PennyX bank account

The order copies the chosen account's details, so later changes to that account do not alter the order.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:550`, `AD:components/bank-accounts/bank-accounts-page.tsx:696`
- **Customer sees:** Bank account selector on the Buy review screen
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: Terms §8 says to use only the displayed account.
- **Open question:** None

#### BUY-07 · Order ID and payment reference

The backend creates “BUY-” plus eight characters. The portal asks the customer to use the order ID as payment reference, but a payment without it is not refused automatically.

- **Class:** A, B
- **Source:** `BE:orders/api/views.py:130`
- **Customer sees:** Order ID shown as the payment reference
- **Enforced in backend:** Partly: ID creation only
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: Terms §7 mentions an order reference, not its use in the payment.
- **Open question:** What happens to a payment without a reference?

#### BUY-08 · Repeat order protection

The same request within 10 seconds returns the first order instead of creating a second one.

- **Class:** A
- **Source:** `BE:backend/settings.py:770`, `BE:orders/services/workflows.py:148`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Not mentioned. Low priority.
- **Open question:** None

#### BUY-09 · Three-hour payment deadline starts at order creation

The deadline is the creation time plus three hours. It is fixed in code, not configurable.

- **Class:** A
- **Source:** `BE:orders/api/views.py:537`
- **Customer sees:** Countdown on the payment screen
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: The three hours are covered. The start point is not stated.
- **Open question:** None

#### BUY-10 · Paying is not enough: proof must be submitted in time

The order stops expiring only when the customer uploads a receipt and submits the payment. Paying in time without submitting still lets the order expire.

- **Class:** A
- **Source:** `BE:orders/api/views.py:970`, `BE:orders/tasks.py:27`
- **Customer sees:** “Complete your transfer before the payment window expires.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: Refund policy §2 mentions proof steps but marks late proof as undecided.
- **Open question:** The screen speaks only of the transfer. Should it also say that proof is due by the deadline?

#### BUY-11 · Receipt format, size and number

JPG, JPEG, PNG or PDF; 5 MB per file; at most 10 receipts per order. Uploaded receipts are kept and not replaced.

- **Class:** A
- **Source:** `BE:core/uploads.py:14`, `BE:orders/services/storage.py:61`, `BE:orders/api/views.py:761`
- **Customer sees:** Upload errors
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: File limits are not mentioned.
- **Open question:** None

#### BUY-12 · No more receipts after submission

Uploading is possible only while the order waits for payment. An underpaid order has its own upload step (BUY-19).

- **Class:** A
- **Source:** `BE:orders/api/views.py:761`
- **Customer sees:** Upload is refused
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Not mentioned.
- **Open question:** None

#### BUY-13 · UTR is optional but cannot be reused

A customer may submit without a bank reference (UTR). If given, it must not belong to another order.

- **Class:** A
- **Source:** `BE:orders/api/views.py:1059`
- **Customer sees:** “This payment reference has already been submitted for another order.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: UTR is not mentioned.
- **Open question:** None

#### BUY-14 · Proof is not confirmation of payment

An admin must match the payment to the bank statement and record a unique bank reference before confirming.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:1272`, `BE:orders/api/views.py:1302`, `BE:orders/api/views.py:1211`
- **Customer sees:** Order status “payment verification”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Covered: Terms §7–8.
- **Open question:** None

#### BUY-15 · No verification or delivery time is set for customers

No code sets a customer-facing time for checking payment or sending USDT.

- **Class:** E
- **Source:** `BE:orders/api/views.py:1520`
- **Customer sees:** None found
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/terms`. Covered: The draft avoids promising a time.
- **Open question:** Will PennyX publish a target time?

#### BUY-16 · A ₹50 difference can be accepted, but the Admin Portal has no control for it

The backend lets an admin accept a payment within ₹50 of the order amount. The current Admin Portal only has a label for the result, so in practice small differences go to review.

- **Class:** C, E
- **Source:** `BE:backend/settings.py:791`, `BE:orders/services/workflows.py:497`, `AD:lib/orders/status.ts:106`
- **Customer sees:** None
- **Enforced in backend:** Yes, in the backend
- **Status:** Not reachable from the Admin Portal
- **Policy page:** `/legal/terms`. Missing: Not mentioned.
- **Open question:** Should a tolerance exist, and should customers be told?

#### BUY-17 · A different amount puts the order under review

Any other difference is marked underpaid or overpaid, the order moves to payment discrepancy and a review case opens.

- **Class:** A
- **Source:** `BE:orders/api/views.py:1191`, `BE:orders/services/workflows.py:408`
- **Customer sees:** “We received more than your order amount. PennyX is reviewing the difference and will update you.” (overpaid)
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: Refund policy §5 says a mismatch may delay the order. Outcomes are undecided.
- **Open question:** None

#### BUY-18 · USDT is released only for a fully funded order

Confirmation is refused if verified funds do not cover the order or its agreed revised amount.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:534`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: The draft does not state this rule.
- **Open question:** None

#### BUY-19 · An underpaid customer has two choices

Pay the exact remaining amount with one receipt, or continue with the amount received at the locked rate. An admin confirms either choice. A refund is not offered on this screen; the customer must contact support or receive an offer.

- **Class:** A, C
- **Source:** `BE:orders/services/mismatch.py:7`, `BE:orders/services/mismatch.py:396`, `BE:orders/services/mismatch.py:408`
- **Customer sees:** “Pay remaining” or “continue with received amount” card
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Partial payment is marked undecided.
- **Open question:** Should a refund be a visible third choice?

#### BUY-20 · Overpayment can be approved on the original order

An admin can continue the original order. The excess stays refundable, but nothing refunds it automatically.

- **Class:** C
- **Source:** `BE:orders/services/workflows.py:731`, `BE:orders/services/workflows.py:822`
- **Customer sees:** See BUY-17
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Excess payment is marked undecided.
- **Open question:** Is the excess always returned in full, and when?

#### BUY-21 · An admin can reject a payment

A reason is required. Rejection does not return money; a refund is a separate step.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:1422`, `AD:components/orders/action-panel.tsx:314`
- **Customer sees:** Rejection reason and status
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: The separate refund step is not explained.
- **Open question:** None

#### BUY-22 · KYC is checked again when payment is confirmed

If the customer is no longer approved or active, the order cannot progress.

- **Class:** A
- **Source:** `BE:orders/api/views.py:1302`, `BE:kyc/services.py:130`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/kyc-verification`. Missing: Not mentioned.
- **Open question:** What happens to money already paid?

#### BUY-23 · USDT delivery is recorded with a transaction hash and proof

Delivery is manual. Completion needs a recorded transaction and transfer proof.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:1597`, `BE:orders/api/views.py:1786`, `BE:orders/api/views.py:1930`
- **Customer sees:** Transaction hash in order details
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: The draft mentions a transfer after review.
- **Open question:** None

#### BUY-24 · Refund and payment acknowledgements are not saved

The portal requires both checkboxes, but sends only the bank account ID when it creates the order. The backend stores no acceptance, wording version or time.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:147`, `CP:pages/buy/BuyReview.jsx:160`
- **Customer sees:** “Please accept both mandatory confirmations to create your order.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Contradicts: Risk Disclosure §10 says PennyX will record the applicable version of an acknowledgement.
- **Open question:** Should acceptance be stored with version and time?

#### BUY-25 · Sample bank details can appear on screen

If PennyX accounts are loading or cannot be loaded, the review screen shows a sample account under a company name that is not PENNYBLACK LABS PRIVATE LIMITED, and the order button stays usable. The backend still requires a real active account. The payment screen uses the same sample values for any missing detail.

- **Class:** B, E
- **Source:** `CP:pages/buy/BuyReview.jsx:111`, `CP:pages/buy/BuyPayment.jsx:142`
- **Customer sees:** Sample beneficiary “PennyX Solutions Pvt Ltd”
- **Enforced in backend:** No
- **Status:** Fallback in the live screens
- **Policy page:** `/legal/terms`. Contradicts: Terms name PENNYBLACK LABS PRIVATE LIMITED as the operator.
- **Open question:** Confirm the real beneficiary name. Should the screen block instead of showing sample details?

## 3. Sell USDT business rules

Sell is implemented from order creation to payout. An admin setting switches it on or off, and the default is on. ERC20 and BEP20 are shown as coming soon in the portal. Whether customers can use Sell in production needs your confirmation.

#### SELL-01 · Sell USDT is built and enabled in code

Sell works end to end and is in the customer portal navigation. The admin price record switches it on or off; the default is on. The website and draft policies say it has not launched. Production status cannot be seen from the repository.

- **Class:** A, C, E
- **Source:** `BE:orders/api/views.py:2400`, `BE:price/models.py:28`, `CP:components/pennypay/app-shell.tsx:29`, `BE:orders/api/views.py:2463`
- **Customer sees:** Sell menu item; “Sell service is currently unavailable.” when off
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Contradicts: Terms §6 and Refund policy §1 say Sell has not launched.
- **Open question:** Is Sell live for customers today?

#### SELL-02 · KYC and an active account are required

The same check as Buy, repeated during settlement.

- **Class:** A
- **Source:** `BE:orders/api/views.py:2400`, `BE:kyc/services.py:130`
- **Customer sees:** “KYC verification is required before placing or settling orders.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/kyc-verification`. Covered: Terms §4, for relevant services in general.
- **Open question:** None

#### SELL-03 · Minimum sale is 500 USDT

Smaller amounts are refused. The portal still offers quick-pick amounts below 500.

- **Class:** A
- **Source:** `BE:backend/settings.py:767`, `CP:pages/sell/SellAmount.jsx:14`
- **Customer sees:** Minimum amount error
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Sell is excluded from the drafts.
- **Open question:** Is 500 USDT approved? Remove the smaller presets?

#### SELL-04 · Maximum sale is 100,000 USDT on screen only

The backend has no maximum; its comment says the decision is pending.

- **Class:** B, E
- **Source:** `CP:lib/pennypay/config.ts:19`, `BE:backend/settings.py:768`, `CP:pages/sell/SellAmount.jsx:219`
- **Customer sees:** “Maximum order is 100,000 USDT”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** What is the approved maximum?

#### SELL-05 · Payout is USDT × the rate at order creation

The amount is rounded to two decimals and stored with the order.

- **Class:** A
- **Source:** `BE:orders/api/views.py:2497`
- **Customer sees:** Payout shown on the review screen
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-06 · Transfer window is 20 minutes

The deadline is creation plus 20 minutes, fixed in code. The review pop-up refers to a payment window without giving its length.

- **Class:** A
- **Source:** `BE:orders/api/views.py:2506`, `CP:pages/sell/SellReview.jsx:625`
- **Customer sees:** “Complete your transfer before the payment window expires.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** Is 20 minutes realistic given network delays?

#### SELL-07 · Deposits go to the wallet shown on the order

Each network needs one active wallet that customers may select. The wallet is copied to the order.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:2490`, `BE:core/api/serializers.py:103`
- **Customer sees:** Deposit address on the payment screen
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-08 · Submission needs hash, sending wallet and proof

All three are required. A transaction hash cannot be used for another order.

- **Class:** A
- **Source:** `BE:orders/api/views.py:2868`, `BE:orders/api/views.py:2676`
- **Customer sees:** Field errors
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-09 · The exact USDT amount must arrive on the chosen network

An admin checks the transaction, amount, addresses and confirmations. A different amount opens a review case.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:3120`, `CP:pages/sell/SellPayment.jsx:466`
- **Customer sees:** “Transfer the exact USDT amount using the … network.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-10 · Required network confirmations

TRC20 20, ERC20 12 and BEP20 15. These are server settings.

- **Class:** A
- **Source:** `BE:backend/settings.py:801`, `BE:backend/settings.py:802`, `BE:backend/settings.py:803`
- **Customer sees:** “PennyX processes transfers once the required on-chain block confirmations are reached on the network.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Missing: The numbers are not published.
- **Open question:** None

#### SELL-11 · Payout by bank transfer or UPI

An admin pays manually and records a unique reference and receipt. Bank modes are IMPS, NEFT or RTGS.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:4279`, `BE:orders/api/views.py:3592`, `BE:orders/api/serializers.py:954`
- **Customer sees:** Bank and UPI options on the payout screen
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-12 · Payout account ownership is only self-declared

The customer ticks a box. The backend checks format and that a saved account belongs to the user's profile, but does not compare the account holder's name with KYC. The portal still calls the account “verified”.

- **Class:** B, E, F
- **Source:** `CP:pages/sell/SellPayout.jsx:601`, `CP:pages/sell/SellReview.jsx:524`, `CP:pages/sell/SellPayout.jsx:659`, `BE:orders/api/serializers.py:1024`
- **Customer sees:** “The payout details are correct and belong to me.” / “verified destination account”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/kyc-verification`. Missing: Sell is excluded.
- **Open question:** Must payouts go only to an account in the KYC name?

#### SELL-13 · The portal promises instant payout

Two screens say payout is immediate or instant. Payout is a manual admin step with no deadline in code.

- **Class:** B, E, F
- **Source:** `CP:pages/sell/SellReview.jsx:643`, `CP:pages/sell/SellPayout.jsx:815`, `BE:orders/api/views.py:4279`
- **Customer sees:** “INR is dispatched immediately…” / “Receive INR payouts instantly on your UPI ID.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Contradicts: Risk Disclosure §7 tells customers not to assume instant completion.
- **Open question:** What payout time can PennyX meet?

#### SELL-14 · Failed payouts are recorded and retried

An admin records the failure and tries again.

- **Class:** C
- **Source:** `BE:orders/api/views.py:3711`
- **Customer sees:** Order status and notification
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** How long may retries take?

#### SELL-15 · Under-transfer can be topped up, settled or returned

The customer may send the remainder, or an admin offers a payout for the verified amount at the locked rate or a refund.

- **Class:** A, C
- **Source:** `AD:components/orders/review/review-case-detail.tsx:176`, `AD:components/orders/review/review-case-detail.tsx:190`
- **Customer sees:** Offer on the order page
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-16 · An admin can reject a transfer

A reason is required. Rejection does not return USDT.

- **Class:** A, C
- **Source:** `BE:orders/api/views.py:3348`
- **Customer sees:** Rejection reason and status
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** None

#### SELL-17 · Sell acknowledgements are not saved

Two confirmations are required in the portal but no acceptance is stored.

- **Class:** B, E, F
- **Source:** `CP:pages/sell/SellReview.jsx:120`
- **Customer sees:** “Please accept both mandatory confirmations to create your sell order.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Contradicts: Risk Disclosure §10 says the version will be recorded.
- **Open question:** Store acceptance with version and time?

#### SELL-18 · Expired Sell orders

Only an order still waiting for USDT expires. A submitted transfer stops expiry.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:203`, `BE:orders/services/workflows.py:254`
- **Customer sees:** “This order has expired. If you have already transferred USDT, please contact PennyX Support.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** None

## 4. Payment methods and CDM restrictions

### 4.1 The 50% deduction and 30-day rule

The rule as you described it: non-CDM transfers are prohibited, their return can take up to 30 days, and 50% is deducted. This is what the repository shows.

| Question | Finding |
|---|---|
| 1. Where does it appear? | Only on the Buy review screen: a mandatory checkbox and a pop-up (PAY-01). It is not in the backend, Admin Portal, notifications, website or draft policies. |
| 2. What triggers it? | The checkbox names no trigger. The pop-up names payment disputes, unverified sender accounts and banking partner investigations. Neither names non-CDM transfers. The CDM-only rule is on a different screen and has no stated consequence. |
| 3. Is it enforced? | No. It is display text only. |
| 4. How is 50% calculated? | Not defined. No calculation exists. An admin could only type a smaller refund amount. |
| 5. What is it 50% of? | Not stated. **Business confirmation required.** |
| 6. Are there exceptions? | None stated. **Business confirmation required.** |
| 7. When do the 30 days begin? | Not stated. The pop-up says “30 calendar days” only. **Business confirmation required.** |
| 8. Is it a refund workflow or only text? | Only text. The refund workflow has no deduction field and no deadline (REF-08, REF-09). |

**Earlier wording.** The Git history of the Buy review screen (commit `c623d40`, changed in `d7887ea`) shows a softer version. Its pop-up said “up to 50%”, tied the deduction to non-compliant sender accounts, user error and interbank dispute reversals, and called the terms provisional until formally confirmed. The current text says “a 50% deduction” and no longer carries that notice. No record of a formal confirmation was found.

### 4.2 Rules

#### PAY-01 · 50% deduction and up to 30 days

A mandatory checkbox says refunds can take up to 30 days with a 50% deduction, without naming a trigger. A pop-up applies it to payment disputes, unverified sender accounts and banking investigations. Neither mentions non-CDM transfers.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:513`, `CP:pages/buy/BuyReview.jsx:516`, `CP:pages/buy/BuyReview.jsx:609`, `CP:pages/buy/BuyReview.jsx:627`
- **Customer sees:** “Refunds can take up to 30 days, with a 50% deduction.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: No draft or content pack mentions it.
- **Open question:** See the eight questions in section 4.1.

#### PAY-02 · Only CDM deposits are accepted (payment screen)

After the order is created, the payment screen accepts only Cash Deposit Machine deposits and refuses bank transfers and third-party accounts. It states no 50% or 30-day consequence.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyPayment.jsx:445`, `CP:pages/buy/BuyPayment.jsx:468`
- **Customer sees:** “Bank transfers and payments from third-party accounts are not accepted.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Payment methods are marked undecided.
- **Open question:** Is CDM the only accepted method?

#### PAY-03 · Bank transfer or CDM is accepted (review screen)

Before the order is created, the customer must agree to pay by bank transfer or CDM. The pop-up allows IMPS, NEFT, RTGS and CDM. This conflicts with PAY-02.

- **Class:** B, E
- **Source:** `CP:pages/buy/BuyReview.jsx:470`, `CP:pages/buy/BuyReview.jsx:618`
- **Customer sees:** “I'll pay by bank transfer or CDM. No other payment method is accepted.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Payment methods are marked undecided.
- **Open question:** Which screen states the real rule?

#### PAY-04 · Third-party payments

The payment screen says they are not accepted. The review pop-up says they will be delayed and reviewed. The backend neither detects nor refuses them.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyPayment.jsx:445`, `CP:pages/buy/BuyReview.jsx:618`, `BE:orders/services/workflows.py:420`
- **Customer sees:** “…will be delayed and subject to dispute review.” / “…are not accepted.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Account ownership is marked undecided.
- **Open question:** Refused, or accepted after review?

#### PAY-05 · No sender-name check exists

The sender's name can be noted on a review case. Nothing compares it with the KYC name when a payment is matched.

- **Class:** E
- **Source:** `BE:orders/models.py:1358`, `BE:orders/api/views.py:1272`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/terms`, `/legal/kyc-verification`. Missing: Marked undecided.
- **Open question:** How should staff treat a name mismatch? CDM slips may not show a sender name.

#### PAY-06 · Every order is recorded as a bank transfer

The backend always stores BANK_TRANSFER as payment method, so reports cannot separate CDM from other payments.

- **Class:** A
- **Source:** `BE:orders/api/views.py:554`, `AD:components/settings/notifications-section.tsx:42`
- **Customer sees:** None
- **Enforced in backend:** Yes, but only one value exists
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Not mentioned.
- **Open question:** Should staff record the actual method?

#### PAY-07 · Admins can add free-text payment instructions

Each bank account can carry instructions that appear on the order page. The main payment screen shows its own fixed text instead, so the two could disagree. Live values cannot be seen here.

- **Class:** C, E
- **Source:** `BE:core/models.py:10`, `CP:pages/OrderDetail.jsx:1593`
- **Customer sees:** “Instructions” on the order page
- **Enforced in backend:** No
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Partial: Terms §8 says to follow the order's instructions.
- **Open question:** What do the live instructions say?

#### PAY-08 · Several CDM deposits can support one order

The receipt screen accepts several CDM slips. No rule says whether a payment may be split.

- **Class:** B, E
- **Source:** `CP:pages/buy/BuyReceipt.jsx:322`
- **Customer sees:** CDM receipt upload
- **Enforced in backend:** Partly: up to 10 files
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Not mentioned.
- **Open question:** Are split deposits allowed?

#### PAY-09 · UPI is not offered for Buy payments

The review screen excludes other methods. UPI appears only for Sell payouts and refunds.

- **Class:** B
- **Source:** `CP:pages/buy/BuyReview.jsx:473`
- **Customer sees:** “No other payment method is accepted.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/terms`. Missing: Methods are marked undecided.
- **Open question:** None

## 5. Refund and return conditions

### 5.1 Rules for all refunds

#### REF-01 · Only verified money can be refunded

The refund may not exceed funds PennyX has verified, less earlier refunds and settlements. A customer's claim is not enough.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:870`, `BE:orders/services/workflows.py:933`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Partial: Refund policy §6 mentions checks, not this limit.
- **Open question:** None

#### REF-02 · Every refund is raised by an admin

There is no automatic refund and no customer refund button. Customers contact support, or accept an offer.

- **Class:** A, C
- **Source:** `BE:orders/services/workflows.py:863`, `BE:orders/api/recovery_views.py:7`
- **Customer sees:** “Refunds are subject to administrative review and case-specific approval.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/refunds-cancellations`. Partial: Refund policy says refunds are not automatic.
- **Open question:** None

#### REF-03 · Refunds depend on order status

Allowed for rejected, discrepancy, expired and cancelled orders. In any other status only an overpayment can be refunded.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:818`, `BE:orders/services/workflows.py:819`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Eligibility is marked undecided.
- **Open question:** See scenario RS-15.

#### REF-04 · One active refund per order

A second refund is refused while one is in progress.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:925`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Not mentioned. Low priority.
- **Open question:** None

#### REF-05 · Refund stages

Raised, approved, processing, completed. It can also fail and be retried, or be cancelled.

- **Class:** A, C
- **Source:** `BE:orders/services/workflows.py:997`, `BE:orders/services/workflows.py:1136`, `BE:orders/services/workflows.py:1148`, `BE:orders/services/workflows.py:1194`
- **Customer sees:** “Refund initiated”, “Refund in progress”, “Refund completed”, “Refund delayed”, “Refund cancelled”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Stages are not described.
- **Open question:** When may PennyX cancel a refund?

#### REF-06 · Completion needs a payment reference and proof

A rupee refund needs a unique bank reference and proof. A USDT refund needs a transaction hash, proof or on-chain check, and a stated network fee.

- **Class:** A
- **Source:** `BE:orders/services/workflows.py:1019`, `BE:orders/services/workflows.py:1124`
- **Customer sees:** Refund reference in order details
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Not described.
- **Open question:** None

#### REF-07 · Refund destination is not checked against the payer

For Buy, an admin types bank or UPI details; only the format is checked. For Sell, the default is the sending wallet, but an admin may enter another.

- **Class:** C, E, F
- **Source:** `BE:orders/api/recovery_views.py:351`, `BE:orders/api/recovery_views.py:367`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/refunds-cancellations`. Partial: Refund policy §6 says refunds ordinarily use a verified channel.
- **Open question:** Must a refund go to the original payer's account?

#### REF-08 · No refund time is implemented

The only stated period is the portal's “up to 30 calendar days”. The backend has no refund deadline, timer or reminder.

- **Class:** E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:627`, `BE:orders/services/workflows.py:863`
- **Customer sees:** “up to 30 calendar days”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/refunds-cancellations`. Missing: Times are marked undecided.
- **Open question:** What is the approved period, and when does it start?

#### REF-09 · A deduction has nowhere to be recorded

A rupee refund has an amount but no deduction, percentage or reason-for-deduction field. An admin could refund half by typing a smaller amount. The rest would still count as refundable. Cases settled through an accepted offer cannot be resolved while such a balance remains. A refund raised directly from a case closes the case anyway, with no record of why money was kept.

- **Class:** A, F
- **Source:** `BE:orders/models.py:1124`, `BE:orders/services/settlement.py:472`, `BE:orders/services/workflows.py:1190`
- **Customer sees:** None
- **Enforced in backend:** No deduction rule exists
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Deductions are marked undecided.
- **Open question:** If a deduction is approved, how will it be recorded?

#### REF-10 · The customer pays the network fee on a USDT refund

The fee is entered by an admin and deducted from the refund. Zero is allowed. There is no cap other than being less than the refund.

- **Class:** A, C, F
- **Source:** `BE:orders/services/workflows.py:873`, `BE:orders/services/workflows.py:948`, `AD:components/orders/review/refunds-page.tsx:346`
- **Customer sees:** “The network fee is shown in the offer.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/refunds-cancellations`. Missing: Sell is excluded.
- **Open question:** How is the fee set and capped?

#### REF-11 · Resolution offers

An admin can offer to collect the remainder, settle part of the order, or refund. The customer accepts or rejects. Offers last 48 hours unless the admin sets another period.

- **Class:** A, C
- **Source:** `BE:backend/settings.py:784`, `BE:orders/services/review.py:346`, `BE:orders/services/review.py:608`
- **Customer sees:** Offer on the order page
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Offers and the 48 hours are not mentioned.
- **Open question:** What happens if the customer never answers?

#### REF-12 · A case can be closed because no money was found

An admin needs a note of at least 10 characters.

- **Class:** C, F
- **Source:** `BE:orders/services/workflows.py:781`, `BE:notifications/catalog.py:136`
- **Customer sees:** “We could not locate funds for order … Contact support if you have proof of payment.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/refunds-cancellations`, `/legal/grievance-redressal`. Missing: Not mentioned.
- **Open question:** Is there an appeal route and time limit?

### 5.2 Scenarios

No scenario has a refund deadline in code, and none has an automatic percentage deduction. A one-table view is in [the gap matrix](PENNYX_POLICY_GAP_MATRIX.md).

#### RS-01 · Payment by a non-CDM method (Buy)

- **Trigger:** The customer pays by bank transfer although the payment screen requires CDM.
- **Customer action:** Contact support
- **Admin action:** No specific action exists. Staff would use reject, or a review case.
- **Status change:** None specific. Reject gives REJECTED.
- **Refund or return:** Not defined. Possible if verified funds are held.
- **Deduction:** Business rule: 50%. In the app, 50% is not linked to this scenario. None in code.
- **Period:** Business rule: up to 30 days. Not set in code.
- **Exceptions:** None stated
- **Customer sees:** “Bank transfers and payments from third-party accounts are not accepted.”
- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyPayment.jsx:445`, `CP:pages/buy/BuyReview.jsx:516`

#### RS-02 · Payment from another person's account (Buy)

- **Trigger:** The money comes from a third party.
- **Customer action:** Contact support
- **Admin action:** Staff must notice it; no check exists. The sender's name can be noted on a case.
- **Status change:** None specific
- **Refund or return:** Not defined
- **Deduction:** The pop-up suggests 50% through “unverified sender accounts”. None in code.
- **Period:** Pop-up: up to 30 days. Not set in code.
- **Exceptions:** None stated
- **Customer sees:** “Third-party transfers or payments from unverified bank accounts will be delayed and subject to dispute review.”
- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:618`, `BE:orders/services/workflows.py:420`

#### RS-03 · Payment dispute or banking investigation (Buy)

- **Trigger:** A bank holds, disputes or freezes a payment.
- **Customer action:** Contact support
- **Admin action:** No dedicated status or case reason
- **Status change:** None specific
- **Refund or return:** Not defined
- **Deduction:** Pop-up: 50%. None in code.
- **Period:** Pop-up: up to 30 calendar days. Not set in code.
- **Exceptions:** None stated
- **Customer sees:** “The 30-day resolution timeline and 50% deduction terms apply to payment disputes, unverified sender accounts, or banking partner investigations.”
- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:609`, `CP:pages/buy/BuyReview.jsx:627`

#### RS-04 · Order expired without payment (Buy)

- **Trigger:** Three hours pass with no submitted payment.
- **Customer action:** None. Create a new order.
- **Admin action:** None
- **Status change:** PAYMENT_PENDING → EXPIRED
- **Refund or return:** Nothing to return
- **Deduction:** None
- **Period:** Not applicable
- **Exceptions:** Expiry pauses during a review
- **Customer sees:** “This order has expired. If you have already made payment, please contact PennyX Support.”
- **Class:** A
- **Source:** `BE:orders/tasks.py:27`

#### RS-05 · Paid in time, proof sent late (Buy)

- **Trigger:** The payment was made before expiry but proof was late.
- **Customer action:** Contact support with proof
- **Admin action:** Open a case, verify the money, then reopen the order or refund
- **Status change:** EXPIRED → PAYMENT_VERIFICATION if reopened
- **Refund or return:** Yes, once verified
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** Reopening needs approved KYC
- **Customer sees:** Expired-order message, as RS-04
- **Class:** C, E
- **Source:** `BE:orders/models.py:1301`, `BE:orders/services/workflows.py:628`

#### RS-06 · Paid but never submitted (Buy)

- **Trigger:** The customer paid and did not submit the payment.
- **Customer action:** Contact support with proof
- **Admin action:** Open a case, verify the money, then reopen the order or refund
- **Status change:** EXPIRED → PAYMENT_VERIFICATION if reopened
- **Refund or return:** Yes, once verified
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** As RS-05
- **Customer sees:** Expired-order message, as RS-04
- **Class:** C, E
- **Source:** `BE:orders/models.py:1302`

#### RS-07 · Paid after expiry (Buy)

- **Trigger:** The payment was made after the deadline.
- **Customer action:** Contact support with proof
- **Admin action:** Open a case, verify the money, then reopen the order or refund
- **Status change:** EXPIRED stays, or → PAYMENT_VERIFICATION
- **Refund or return:** Yes, once verified
- **Deduction:** None in code. The pop-up says no recovery fee applies.
- **Period:** Not set
- **Exceptions:** The old rate still applies if reopened
- **Customer sees:** “If you transferred funds for an expired order… please contact PennyX Support directly for manual assistance.”
- **Class:** C, E
- **Source:** `BE:orders/models.py:1303`, `CP:pages/buy/BuyReview.jsx:636`

#### RS-08 · Paid after cancellation (Buy)

- **Trigger:** The order was already cancelled.
- **Customer action:** Contact support with proof
- **Admin action:** Open a case, verify the money, then reopen the order or refund
- **Status change:** CANCELLED stays, or → PAYMENT_VERIFICATION
- **Refund or return:** Yes, once verified
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** No current action creates a cancelled order (CAN-01)
- **Customer sees:** “Order was cancelled by administration.”
- **Class:** C, D, E
- **Source:** `BE:orders/models.py:1304`

#### RS-09 · Underpayment (Buy)

- **Trigger:** Less than the order amount arrives.
- **Customer action:** Pay the remainder, or continue with the amount received. To get a refund, contact support or accept an offer.
- **Admin action:** Verify the remainder, confirm the revised amount, or refund
- **Status change:** PAYMENT_DISCREPANCY → PAYMENT_CONFIRMED, or REJECTED if refunded
- **Refund or return:** Yes, up to the verified amount
- **Deduction:** None in code
- **Period:** Offer lasts 48 hours. Refund time not set.
- **Exceptions:** A ₹50 tolerance exists in the backend only
- **Customer sees:** “The amount received did not match the order amount. The order was closed and a refund is being processed.” (if refunded)
- **Class:** A, C
- **Source:** `BE:orders/services/mismatch.py:396`, `BE:orders/services/workflows.py:1158`

#### RS-10 · Overpayment (Buy)

- **Trigger:** More than the order amount arrives.
- **Customer action:** Wait for review or answer an offer
- **Admin action:** Continue the order and refund the excess, or refund everything
- **Status change:** PAYMENT_DISCREPANCY → continues, or REJECTED
- **Refund or return:** Yes: the excess, or all if closed
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** The excess is not refunded automatically
- **Customer sees:** “We received more than your order amount. PennyX is reviewing the difference and will update you.”
- **Class:** A, C, E
- **Source:** `BE:orders/services/workflows.py:731`, `BE:orders/services/workflows.py:822`

#### RS-11 · Duplicate payment (Buy)

- **Trigger:** The customer pays twice for one order.
- **Customer action:** Contact support with both references
- **Admin action:** Open a case as duplicate payment, verify it and refund
- **Status change:** Order status unchanged, or as the case requires
- **Refund or return:** Yes, for verified extra funds
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** Each bank reference counts once
- **Customer sees:** None specific
- **Class:** C, E
- **Source:** `BE:orders/models.py:1308`

#### RS-12 · Payment that matches no order (Buy)

- **Trigger:** Money arrives without a usable order reference.
- **Customer action:** Contact support with proof
- **Admin action:** Link it to an order through a case
- **Status change:** Depends on the order
- **Refund or return:** Yes, if linked and verified
- **Deduction:** None in code
- **Period:** Pop-up: up to 30 days. Not set in code.
- **Exceptions:** No tool holds money that has no order
- **Customer sees:** “When a payment cannot be matched… refund investigations and processing may take up to 30 calendar days.”
- **Class:** B, C, E
- **Source:** `BE:orders/models.py:1309`, `CP:pages/buy/BuyReview.jsx:627`

#### RS-13 · No money found (Buy)

- **Trigger:** The customer says they paid; PennyX finds nothing.
- **Customer action:** Send more proof
- **Admin action:** Close the case with a note
- **Status change:** Case → CLOSED_NO_FUNDS
- **Refund or return:** No
- **Deduction:** Not applicable
- **Period:** Not set
- **Exceptions:** Contact support with new proof
- **Customer sees:** “We could not locate funds for order … Contact support if you have proof of payment.”
- **Class:** C, F
- **Source:** `BE:orders/services/workflows.py:781`

#### RS-14 · Payment rejected after money arrived (Buy)

- **Trigger:** An admin rejects a payment that was received.
- **Customer action:** Wait, or contact support
- **Admin action:** Raise a separate refund
- **Status change:** PAYMENT_SUBMITTED or PAYMENT_VERIFICATION → REJECTED
- **Refund or return:** Yes, once verified
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** The refund is flagged, not started
- **Customer sees:** Rejection reason
- **Class:** A, C, E
- **Source:** `BE:orders/api/views.py:1422`

#### RS-15 · USDT cannot be delivered after payment is confirmed (Buy)

- **Trigger:** PennyX confirmed the payment but the transfer fails or cannot be made.
- **Customer action:** Contact support
- **Admin action:** Retry the transfer. The refund service refuses this status unless there is an overpayment.
- **Status change:** PAYMENT_CONFIRMED, USDT_PROCESSING or USDT_SENT: no refund route
- **Refund or return:** No route in code
- **Deduction:** Not applicable
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** None found
- **Class:** A, E, F
- **Source:** `BE:orders/services/workflows.py:818`, `BE:orders/services/workflows.py:917`

#### RS-16 · Customer gave a wrong wallet or network (Buy)

- **Trigger:** USDT was sent to the details the customer entered.
- **Customer action:** None effective
- **Admin action:** None
- **Status change:** COMPLETED
- **Refund or return:** No route in code
- **Deduction:** Not applicable
- **Period:** Not applicable
- **Exceptions:** None stated
- **Customer sees:** “Sending USDT to the wrong address or network means the funds are lost for good.”
- **Class:** B, F
- **Source:** `CP:pages/buy/BuyRecipient.jsx:322`

#### RS-17 · Bank reverses the payment (Buy)

- **Trigger:** A bank takes back money after the order progressed.
- **Customer action:** Not defined
- **Admin action:** Not defined
- **Status change:** No status or case reason
- **Refund or return:** Not defined
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** None found
- **Class:** E, F
- **Source:** `BE:orders/models.py:1300`

#### RS-18 · Customer changes their mind (Buy)

- **Trigger:** The customer no longer wants the order.
- **Customer action:** Before paying: let it expire. After paying: contact support.
- **Admin action:** No cancel action. Reject and refund is possible.
- **Status change:** PAYMENT_PENDING → EXPIRED
- **Refund or return:** Not defined after payment
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** None found
- **Class:** E, F
- **Source:** `BE:orders/api/views.py:461`

#### RS-19 · Order expired without a transfer (Sell)

- **Trigger:** 20 minutes pass with no submission.
- **Customer action:** None. Create a new order.
- **Admin action:** None
- **Status change:** USDT_PENDING → EXPIRED
- **Refund or return:** Nothing to return
- **Deduction:** None
- **Period:** Not applicable
- **Exceptions:** None stated
- **Customer sees:** “This order has expired. If you have already transferred USDT, please contact PennyX Support.”
- **Class:** A
- **Source:** `BE:orders/services/workflows.py:254`

#### RS-20 · USDT arrives after expiry (Sell)

- **Trigger:** The transfer was late or not submitted.
- **Customer action:** Contact support with the transaction hash
- **Admin action:** Open a case, verify the money, then reopen the order or refund
- **Status change:** EXPIRED → USDT_VERIFICATION if reopened
- **Refund or return:** Yes, once verified
- **Deduction:** Network fee only
- **Period:** Not set
- **Exceptions:** Reopening needs a hash and approved KYC
- **Customer sees:** Expired-order message, as RS-19
- **Class:** C, E
- **Source:** `BE:orders/models.py:1305`

#### RS-21 · Too little USDT sent (Sell)

- **Trigger:** Less than the order amount arrives.
- **Customer action:** Send the remainder, or answer an offer
- **Admin action:** Verify, offer a smaller payout or refund
- **Status change:** USDT_DISCREPANCY → continues, or REJECTED
- **Refund or return:** Yes, up to the verified amount
- **Deduction:** Network fee only
- **Period:** Offer lasts 48 hours. Refund time not set.
- **Exceptions:** None stated
- **Customer sees:** Offer text written by the admin
- **Class:** A, C
- **Source:** `AD:components/orders/review/review-case-detail.tsx:176`

#### RS-22 · Too much USDT sent (Sell)

- **Trigger:** More than the order amount arrives.
- **Customer action:** Answer an offer
- **Admin action:** Refund the excess, or everything
- **Status change:** USDT_DISCREPANCY → continues, or REJECTED
- **Refund or return:** Yes
- **Deduction:** Network fee only
- **Period:** Not set
- **Exceptions:** The excess is not refunded automatically
- **Customer sees:** “We will refund the extra … to your wallet. The network fee is shown in the offer.”
- **Class:** A, C, E
- **Source:** `AD:components/orders/review/review-case-detail.tsx:246`

#### RS-23 · USDT sent on another network (Sell)

- **Trigger:** The transfer used a different network from the order.
- **Customer action:** Contact support
- **Admin action:** Record the funds and return them on the sending network
- **Status change:** Case reason WRONG_NETWORK; no payout
- **Refund or return:** Yes, if PennyX can access the funds
- **Deduction:** Network fee only
- **Period:** Not set
- **Exceptions:** Never paid out in rupees
- **Customer sees:** “Transfers sent via any other network cannot be recovered.”
- **Class:** A, B, E
- **Source:** `BE:orders/models.py:1310`, `AD:components/orders/review/order-resolution.tsx:512`

#### RS-24 · A token other than USDT is sent (Sell)

- **Trigger:** The customer sends another asset.
- **Customer action:** Not defined
- **Admin action:** The chain check can detect it, but no case reason exists
- **Status change:** Verification fails
- **Refund or return:** Not defined
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** None found
- **Class:** E, F
- **Source:** `BE:orders/services/blockchain.py:220`

#### RS-25 · Transfer rejected by an admin (Sell)

- **Trigger:** An admin rejects a submitted transfer.
- **Customer action:** Wait, or contact support
- **Admin action:** Raise a separate refund
- **Status change:** USDT_SUBMITTED or USDT_VERIFICATION → REJECTED
- **Refund or return:** Yes, once verified
- **Deduction:** Network fee only
- **Period:** Not set
- **Exceptions:** Rejection alone returns nothing
- **Customer sees:** Rejection reason
- **Class:** A, C, E
- **Source:** `BE:orders/api/views.py:3348`

#### RS-26 · Rupee payout fails (Sell)

- **Trigger:** The bank or UPI payout does not go through.
- **Customer action:** Correct the details with support if asked
- **Admin action:** Record the failure and retry
- **Status change:** INR_PAYOUT stays until paid
- **Refund or return:** A new payout, not a USDT refund
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** Payout status notification
- **Class:** C, E
- **Source:** `BE:orders/api/views.py:3711`

#### RS-27 · Payout sent to wrong details from the customer (Sell)

- **Trigger:** The rupees reached another person's account.
- **Customer action:** Not defined
- **Admin action:** Not defined
- **Status change:** COMPLETED
- **Refund or return:** Not defined
- **Deduction:** None in code
- **Period:** Not set
- **Exceptions:** None stated
- **Customer sees:** “The payout details are correct and belong to me.”
- **Class:** B, E, F
- **Source:** `CP:pages/sell/SellPayout.jsx:601`

## 6. Order cancellation and expiry

#### CAN-01 · Customers cannot cancel an order

There is no cancel button or endpoint. An unpaid order is left to expire. No admin cancel action was found either, although a cancelled status and message exist.

- **Class:** A, E
- **Source:** `BE:orders/api/serializers.py:65`
- **Customer sees:** “Order was cancelled by administration.”
- **Enforced in backend:** Yes: no route exists
- **Status:** Not implemented
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: Refund policy §3 says not to assume cancellation is possible.
- **Open question:** Should customers be able to cancel before paying?

#### CAN-02 · Unpaid Buy orders expire automatically

A background job expires orders still waiting for payment after the deadline. Late actions by the customer also trigger expiry.

- **Class:** A
- **Source:** `BE:orders/tasks.py:27`, `BE:orders/services/workflows.py:229`
- **Customer sees:** “This order has expired. If you have already made payment, please contact PennyX Support.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Covered: Terms §7 and Refund policy §2.
- **Open question:** None

#### CAN-03 · Submitted Buy orders do not expire

Once the customer submits payment, the deadline no longer applies.

- **Class:** A
- **Source:** `BE:orders/tasks.py:82`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: The draft does not say this. An older backend document says the opposite.
- **Open question:** None

#### CAN-04 · Expiry pauses while an order is under review

An open review case can hold the deadline.

- **Class:** A, C
- **Source:** `BE:orders/services/workflows.py:366`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Missing: Not mentioned.
- **Open question:** None

#### CAN-05 · An expired order can be reopened

Only an admin can reopen it, with a note of at least 10 characters and approved KYC. It returns to verification at the original rate.

- **Class:** A, C
- **Source:** `BE:orders/services/workflows.py:628`, `BE:orders/services/workflows.py:646`
- **Customer sees:** Order reopened notification
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Missing: Marked undecided.
- **Open question:** When will PennyX reopen instead of refunding?

#### CAN-06 · Refunding a mismatched order closes it as rejected

The order ends as rejected, not cancelled or refunded.

- **Class:** A, C
- **Source:** `BE:orders/services/workflows.py:315`
- **Customer sees:** “The amount received did not match the order amount. The order was closed and a refund is being processed.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/refunds-cancellations`. Missing: Not described.
- **Open question:** None

#### CAN-07 · A reminder is sent in the last 15 minutes

Applies to unpaid Buy and Sell orders if the background worker is running.

- **Class:** A
- **Source:** `BE:notifications/services.py:347`
- **Customer sees:** Deadline notification
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Missing: Not mentioned. Low priority.
- **Open question:** None

## 7. Pricing and rate-locking rules

#### PRC-01 · Admins set the rates

Rates can start now or at a scheduled time. Published prices are kept as history. How PennyX calculates a rate is not in the code.

- **Class:** C
- **Source:** `BE:price/service.py:55`, `BE:price/api/views.py:91`
- **Customer sees:** Rate on the Buy and Sell screens
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Partial: Terms §10 marks rate calculation as undecided.
- **Open question:** How should the rate source and spread be described?

#### PRC-02 · The final rate is taken when the order is created

The backend reads the rate from the database at creation and ignores any rate from the browser. It can differ from the rate the customer saw a moment earlier.

- **Class:** A
- **Source:** `BE:price/service.py:118`, `BE:orders/api/views.py:504`
- **Customer sees:** Rate on the created order
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Missing: Not mentioned.
- **Open question:** Should the customer confirm again if the rate has changed?

#### PRC-03 · The rate is locked for the order

The order keeps its rate. The displayed promise lasts until the deadline, but the code never changes the rate, including after reopening or for a partial settlement.

- **Class:** A
- **Source:** `BE:orders/api/serializers.py:30`, `BE:price/api/views.py:33`, `AD:components/pricing/create-pricing-dialog.tsx:354`
- **Customer sees:** “Your rate is locked for this order until the payment deadline. Rate changes after you place the order do not affect it.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`, `/legal/refunds-cancellations`. Contradicts: The drafts say not to treat a rate as locked unless the order screen says so. The API provides that wording, so the rule can now be stated.
- **Open question:** Is the lock meant to survive the deadline and reopening?

#### PRC-04 · No limit on a rate change

Admins get a warning if Buy is below Sell. A large-change warning exists but no threshold is set.

- **Class:** C
- **Source:** `BE:backend/settings.py:840`, `BE:price/api/views.py:74`
- **Customer sees:** None
- **Enforced in backend:** Yes, as warnings
- **Status:** Off by default
- **Policy page:** `/legal/terms`. Missing: Internal control. Need not be published.
- **Open question:** None

#### PRC-05 · Older slippage check

Code for a 0.50% price movement check at order acceptance exists but is not part of the current flow.

- **Class:** D
- **Source:** `BE:orders/services/workflows.py:1250`, `BE:orders/services/workflows.py:1341`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Unused code
- **Policy page:** `/legal/terms`. Missing: Must not be described as a current rule.
- **Open question:** Can the old route be removed?

## 8. KYC and identity verification

#### KYC-01 · Aadhaar and PAN must both be verified

Both are required, but they are not enough on their own (KYC-02 to KYC-05).

- **Class:** A
- **Source:** `BE:kyc/eligibility.py:311`, `BE:kyc/eligibility.py:313`
- **Customer sees:** “Complete Aadhaar and PAN verification to receive KYC approval.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`, `/legal/terms`. Contradicts: Terms §4 and Privacy §4 say KYC is complete once both are verified.
- **Open question:** None

#### KYC-02 · Four identity details are required

Name, date of birth, address and gender must all be present.

- **Class:** A
- **Source:** `BE:kyc/eligibility.py:43`
- **Customer sees:** “Your … couldn't be confirmed from your Aadhaar verification, so our team needs to review your details.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`. Partial: KYC policy §2 mentions missing details in general terms.
- **Open question:** None

#### KYC-03 · The provider currently returns no date of birth

Without it, an admin cannot approve the customer. The manual date-of-birth route that would fix this is off by default. If it is off in production, new customers may be unable to finish KYC.

- **Class:** A, D, E
- **Source:** `BE:kyc/eligibility.py:37`, `BE:backend/settings.py:700`, `BE:kyc/eligibility.py:317`
- **Customer sees:** “Your identity check is being reviewed.”
- **Enforced in backend:** Yes
- **Status:** Off by default
- **Policy page:** `/legal/kyc-verification`. Partial: KYC policy §6 describes the review as available.
- **Open question:** Is manual review switched on in production?

#### KYC-04 · Names on Aadhaar and PAN are compared

Only an exact match passes. Different order, initials or spelling go to manual review.

- **Class:** A, C
- **Source:** `BE:kyc/services.py:228`, `BE:kyc/eligibility.py:323`
- **Customer sees:** “The names on your Aadhaar and PAN records don't match exactly, so our team is reviewing them.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`. Missing: Name comparison is not described.
- **Open question:** None

#### KYC-05 · Automatic approval is off

Even a clean result goes to an admin for approval by default.

- **Class:** C
- **Source:** `BE:backend/settings.py:682`, `BE:kyc/services.py:662`
- **Customer sees:** “Your KYC is awaiting approval.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/kyc-verification`. Partial: The drafts mention review only where something is missing.
- **Open question:** How long does approval take?

#### KYC-06 · Compliance hold

An account can be held for manual review even when both checks pass.

- **Class:** C, F
- **Source:** `BE:kyc/eligibility.py:327`, `BE:kyc/models.py:148`
- **Customer sees:** “Your identity check is being reviewed.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/kyc-verification`, `/legal/terms`. Missing: Not mentioned.
- **Open question:** What may customers be told?

#### KYC-07 · Manual date-of-birth documents

Five document types were approved in the project notes. The setting that lists accepted documents is empty by default, and the code also knows birth certificates and “other”.

- **Class:** C, D, E
- **Source:** `BE:backend/settings.py:701`, `BE:kyc/dob_policy.py:36`
- **Customer sees:** None
- **Enforced in backend:** Yes, when switched on
- **Status:** Off by default
- **Policy page:** `/legal/kyc-verification`. Covered: KYC policy §6 lists the five.
- **Open question:** Confirm that the live setting lists only these five.

#### KYC-08 · Date-of-birth evidence arrives by email or WhatsApp

The code records email or WhatsApp as the channel. The portal has no upload. No document or document number is stored.

- **Class:** C, E, F
- **Source:** `BE:kyc/dob_policy.py:42`, `BE:kyc/manual_dob.py:5`
- **Customer sees:** Customers are told to contact support
- **Enforced in backend:** Yes, when switched on
- **Status:** Off by default
- **Policy page:** `/legal/kyc-verification`, `/legal/privacy`, `/legal/data-retention`. Contradicts: KYC policy §6 warns against sending documents by email or chat unless PennyX asks.
- **Open question:** Which channel is approved, and how are messages deleted?

#### KYC-09 · Aadhaar OTP limits

Waiting time grows from 58 seconds to 30 minutes. There are up to 3 resends, 5 wrong codes per OTP, one active OTP, and 10 attempts an hour.

- **Class:** A
- **Source:** `BE:backend/settings.py:719`, `BE:backend/settings.py:733`, `BE:backend/settings.py:734`, `BE:backend/settings.py:737`
- **Customer sees:** “Please wait before requesting another OTP…”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`. Partial: KYC policy §7 says requests may be limited, without numbers.
- **Open question:** None

#### KYC-10 · One PAN per customer

A PAN already used on another account is refused. The message does not give that reason.

- **Class:** A
- **Source:** `BE:kyc/services.py:1669`, `BE:kyc/api/responses.py:59`
- **Customer sees:** “We couldn't verify your PAN details. Please check the information entered.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`. Missing: Not mentioned.
- **Open question:** Should the policy state one account per PAN?

#### KYC-11 · Consent is required and recorded

The backend records the notice version and a fingerprint of its text for Aadhaar and PAN. The notices refer to an “authorised” provider and “regulatory” compliance.

- **Class:** A, F
- **Source:** `BE:kyc/notices.py:36`, `BE:kyc/models.py:314`
- **Customer sees:** “I authorise PennyX to verify my identity via Aadhaar OTP…”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`, `/legal/privacy`. Partial: Privacy policy does not reproduce the consent wording.
- **Open question:** Is there evidence for “authorised” and “regulatory”?

#### KYC-12 · Aadhaar number storage claim

The consent notice says the full Aadhaar number and OTP are not stored. The drafts treat this as unconfirmed.

- **Class:** A, F
- **Source:** `BE:kyc/notices.py:36`
- **Customer sees:** “PennyX does not store my full Aadhaar number or OTP.”
- **Enforced in backend:** Stated in the notice; stored data was not tested
- **Status:** Active in code
- **Policy page:** `/legal/privacy`, `/legal/data-retention`. Partial: Privacy §4 marks Aadhaar processing as undecided.
- **Open question:** Ask engineering to confirm across logs and provider records.

#### KYC-13 · PAN retention is undecided

New checks keep the last four characters, a protected fingerprint and the verified name in encrypted form. A field for older full PANs remains.

- **Class:** E, F
- **Source:** `BE:kyc/models.py:8`
- **Customer sees:** None
- **Enforced in backend:** Not applicable
- **Status:** Decision pending
- **Policy page:** `/legal/privacy`, `/legal/data-retention`. Partial: Marked undecided, as required.
- **Open question:** Keep, limit or delete older PAN data?

#### KYC-14 · A rejected customer cannot restart

After rejection, new Aadhaar and PAN requests are refused and the customer is sent to support. An admin can ask for a retry only while the case is under review.

- **Class:** A, C
- **Source:** `BE:kyc/services.py:827`, `BE:kyc/services.py:2186`
- **Customer sees:** “Your identity verification could not be approved. Please contact PennyX Support.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/kyc-verification`, `/legal/grievance-redressal`. Missing: No reapplication rule is given.
- **Open question:** Can a customer reapply or appeal?

## 9. Wallet and blockchain restrictions

#### WAL-01 · Buy delivers USDT on TRC20 only

The backend refuses other networks for Buy. The portal marks ERC20 and BEP20 as coming soon.

- **Class:** A
- **Source:** `BE:orders/services/validations.py:86`, `CP:components/pennypay/NetworkSelector.tsx:14`
- **Customer sees:** “Only TRC20 is supported.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: Terms §9 defers to the order screen.
- **Open question:** None

#### WAL-02 · Sell networks depend on admin wallets

If an admin enables an ERC20 or BEP20 wallet, the backend accepts Sell on that network while the portal still shows it as coming soon.

- **Class:** C, E
- **Source:** `BE:orders/api/views.py:2490`
- **Customer sees:** “… network is currently unavailable for selling.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Missing: Sell is excluded.
- **Open question:** Which networks are approved for Sell?

#### WAL-03 · Wallet address checks

TRON addresses are fully checked. For ERC20 and BEP20 only the format is checked, so a typing error could pass. No check shows who owns a wallet.

- **Class:** A
- **Source:** `BE:orders/services/validations.py:92`
- **Customer sees:** Invalid address errors
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Partial: Terms §9 makes the customer responsible for the address.
- **Open question:** None

#### WAL-04 · Transfers cannot be undone

The customer must confirm the wallet details. Changing the address or network clears the confirmation.

- **Class:** B
- **Source:** `CP:pages/buy/BuyRecipient.jsx:322`
- **Customer sees:** “Transfers can't be undone. Sending USDT to the wrong address or network means the funds are lost for good.”
- **Enforced in backend:** No
- **Status:** Text only
- **Policy page:** `/legal/risk-disclosure`, `/legal/terms`. Covered: Risk Disclosure §3–4.
- **Open question:** None

#### WAL-05 · Wrong-network Sell transfers: two different answers

The Sell review screen says they cannot be recovered. The refund code and Admin Portal can return them on the sending network, with the fee paid by the customer. They are never paid out in rupees.

- **Class:** A, B, E
- **Source:** `CP:pages/sell/SellReview.jsx:481`, `AD:components/orders/review/order-resolution.tsx:512`, `BE:orders/services/workflows.py:836`
- **Customer sees:** “Transfers sent via any other network cannot be recovered.”
- **Enforced in backend:** Partly: a return route exists
- **Status:** Active in code
- **Policy page:** `/legal/risk-disclosure`, `/legal/refunds-cancellations`. Partial: Risk Disclosure says such a transfer may be unrecoverable, which fits both.
- **Open question:** Is recovery offered, and is it best effort?

## 10. Customer account restrictions

#### ACC-01 · Email and phone must be verified

Customers cannot sign in until both are confirmed.

- **Class:** A
- **Source:** `BE:accounts/api/serializers.py:339`
- **Customer sees:** “Please verify your email before logging in.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/terms`, `/legal/security`. Missing: Not mentioned.
- **Open question:** None

#### ACC-02 · Sign-in lock

Five failed attempts within 15 minutes lock sign-in for 15 minutes.

- **Class:** A
- **Source:** `BE:backend/settings.py:643`, `BE:backend/settings.py:645`
- **Customer sees:** Sign-in error
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/security`. Missing: Not mentioned.
- **Open question:** None

#### ACC-03 · Email code limits

Six digits, valid for 10 minutes, three attempts, 60 seconds between requests.

- **Class:** A
- **Source:** `BE:backend/settings.py:651`, `BE:backend/settings.py:653`, `BE:backend/settings.py:655`
- **Customer sees:** Resend countdown
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/security`. Missing: Not mentioned. Low priority.
- **Open question:** None

#### ACC-04 · Changing a phone number needs a code

The number must be new, unused by another account and confirmed by OTP.

- **Class:** A
- **Source:** `BE:accounts/api/serializers.py:717`
- **Customer sees:** “This phone number is already registered to another account.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/security`, `/legal/terms`. Missing: Not mentioned.
- **Open question:** None

#### ACC-05 · An admin can suspend an account

The customer is signed out everywhere and cannot sign in or order. A reason is stored if entered, but is not required. No customer notice was found in this action.

- **Class:** C, F
- **Source:** `BE:accounts/api/admin_views.py:222`, `BE:accounts/api/admin_views.py:235`
- **Customer sees:** “Your account is inactive.” / “This account is suspended.”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`, `/legal/grievance-redressal`. Partial: Terms §12 allows suspension; notice and appeal are undecided.
- **Open question:** Notice, reason and appeal process?

#### ACC-06 · Suspension with an open order

A suspended customer cannot sign in to see an order or accept an offer. No rule covers their paid money or USDT.

- **Class:** E, F
- **Source:** `BE:kyc/services.py:139`, `BE:accounts/api/admin_views.py:222`
- **Customer sees:** “This account is suspended.”
- **Enforced in backend:** Partly: progress is blocked
- **Status:** No defined rule
- **Policy page:** `/legal/terms`, `/legal/refunds-cancellations`. Partial: Terms §12 marks handling of funds as undecided.
- **Open question:** Hold, refund or complete such orders?

#### ACC-07 · Maintenance mode

An admin can block all customer access with a message. Order deadlines have no visible pause for it.

- **Class:** C
- **Source:** `BE:core/middleware.py:85`
- **Customer sees:** “PennyX is currently undergoing scheduled platform maintenance…”
- **Enforced in backend:** Yes
- **Status:** Depends on admin action or setting
- **Policy page:** `/legal/terms`. Partial: Terms §6 covers unavailability, not deadlines.
- **Open question:** Should deadlines pause during maintenance?

#### ACC-08 · Support tickets

Files may be JPG, PNG, WEBP or PDF up to 5 MB. A closed or resolved ticket cannot be answered until support reopens it.

- **Class:** A, C
- **Source:** `BE:support/api/views.py:195`, `BE:support/api/serializers.py:23`
- **Customer sees:** “This ticket is closed or resolved. Reopen it through support before replying.”
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/grievance-redressal`. Missing: Tickets are not described.
- **Open question:** None

#### ACC-09 · No complaint route or response time

There is no complaint category, escalation level or response time. The portal says requests are reviewed in order of submission.

- **Class:** E, F
- **Source:** `BE:support/models.py:12`, `CP:pages/support/CreateTicketPage.jsx:517`
- **Customer sees:** “Our specialists review all requests in order of submission.”
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/grievance-redressal`. Partial: The Grievance page marks officer and timelines as undecided.
- **Open question:** Officer, levels and response times?

#### ACC-10 · No account deletion feature found

A search found no customer or admin function to delete an account. Most KYC records are protected from deletion in the database.

- **Class:** E, F
- **Source:** `BE:kyc/models.py:121`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/data-retention`, `/legal/privacy`. Partial: Retention §3 lets customers request deletion. There is no built process behind it.
- **Open question:** Who handles deletion requests, and how?

#### ACC-11 · Request limits

Repeated requests are slowed or refused. Examples: 10 sign-in attempts a minute, 10 registrations an hour and 5 password changes an hour. Values are server settings.

- **Class:** A
- **Source:** `BE:backend/settings.py:513`, `BE:backend/settings.py:528`, `BE:backend/settings.py:530`
- **Customer sees:** “Too many verification attempts. Please wait…” (KYC); other screens vary
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/security`. Missing: Not mentioned. Low priority.
- **Open question:** None

## 11. Fees and deductions

The only deduction implemented in code is the network fee on USDT refunds (REF-10). The 50% deduction is text only (PAY-01).

#### FEE-01 · The portal shows zero fees

Both review screens show ₹0 total. The figure is fixed in the portal. The backend charges no order fee, but PennyX earns through the rate difference.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:265`, `CP:pages/sell/SellReview.jsx:264`, `CP:lib/pennypay/fees.ts:6`, `CP:components/pennypay/NetworkSelector.tsx:13`
- **Customer sees:** “Fees · ₹0 total”; “NO FEE” badge on TRC20
- **Enforced in backend:** No fee is charged in code
- **Status:** Text only
- **Policy page:** `/legal/terms`. Partial: Terms §10 says not to read any statement as a promise that a transaction is free.
- **Open question:** May PennyX say “₹0 fees” without mentioning the spread?

#### FEE-02 · “Zero recovery fee” conflicts with a 50% deduction

The pop-up that states the 50% deduction also says PennyX charges no recovery fee. A backend comment and API field support zero.

- **Class:** B, E, F
- **Source:** `CP:pages/buy/BuyReview.jsx:636`, `BE:backend/settings.py:794`, `BE:orders/api/recovery_views.py:462`
- **Customer sees:** “PennyX does not charge any recovery fee (₹0.00).”
- **Enforced in backend:** The backend reports ₹0.00
- **Status:** Text only
- **Policy page:** `/legal/refunds-cancellations`, `/legal/terms`. Missing: Neither statement appears in the drafts.
- **Open question:** What is the 50%, if it is not a recovery fee?

#### FEE-03 · Sellers pay their own sending fee

The network fee is paid from the customer's wallet, outside PennyX.

- **Class:** A
- **Source:** `CP:lib/pennypay/fees.ts:10`
- **Customer sees:** None found on the review screen, which shows ₹0
- **Enforced in backend:** Not applicable
- **Status:** Active in code
- **Policy page:** `/legal/terms`. Partial: Terms §10 marks network fees as undecided.
- **Open question:** Say this beside “₹0 total”?

#### FEE-04 · No tax handling found

A search for TDS, GST and section 194S found nothing in orders, pricing or either portal.

- **Class:** E, F
- **Source:** `BE:orders/api/views.py:2400`
- **Customer sees:** None
- **Enforced in backend:** No
- **Status:** Not implemented
- **Policy page:** `/legal/terms`, `/legal/risk-disclosure`. Partial: Terms §10 marks taxes as undecided.
- **Open question:** Does any tax have to be deducted, reported or shown?

## 12. Admin-controlled decisions

### 12.1 Admin rules

#### ADM-01 · One admin can approve and complete a refund

Approval by a second person exists in code but is off.

- **Class:** C
- **Source:** `BE:backend/settings.py:824`, `BE:orders/services/workflows.py:97`
- **Customer sees:** None
- **Enforced in backend:** Yes, when switched on
- **Status:** Off by default
- **Policy page:** `/legal/security`. Missing: Must not be claimed as a control.
- **Open question:** Switch on before launch?

#### ADM-02 · 24-hour review target is internal

The setting only prompts staff. Cases never close automatically and customers are not told the target.

- **Class:** C, E
- **Source:** `BE:backend/settings.py:780`
- **Customer sees:** None
- **Enforced in backend:** Yes, as an internal prompt
- **Status:** Active in code
- **Policy page:** `/legal/grievance-redressal`, `/legal/refunds-cancellations`. Missing: Not mentioned.
- **Open question:** Publish it, or keep it internal?

#### ADM-03 · Admin actions are logged

Suspensions, prices, refunds and case decisions create audit records.

- **Class:** A
- **Source:** `BE:accounts/api/admin_views.py:233`, `BE:price/api/views.py:151`
- **Customer sees:** None
- **Enforced in backend:** Yes
- **Status:** Active in code
- **Policy page:** `/legal/security`, `/legal/privacy`. Covered: Security Overview describes access-controlled admin work.
- **Open question:** None

#### ADM-04 · Support contact details disagree

The API sends one support address, the portal shows another, and the portal's legal links use a third domain from this website's.

- **Class:** B, E
- **Source:** `BE:orders/api/serializers.py:89`, `CP:lib/pennypay/config.ts:34`, `CP:lib/pennypay/config.ts:40`
- **Customer sees:** Support address on order messages and portal pages
- **Enforced in backend:** Not applicable
- **Status:** Active in code
- **Policy page:** `/legal/grievance-redressal`, `/legal/terms`. Contradicts: The website uses its own contact page.
- **Open question:** Which address and domain are official?

### 12.2 All rules that depend on an admin

| Rule | What the admin decides |
|---|---|
| BUY-05 | An admin can switch Buy off |
| BUY-06 | The customer must choose an active PennyX bank account |
| BUY-14 | Proof is not confirmation of payment |
| BUY-16 | A ₹50 difference can be accepted, but the Admin Portal has no control for it |
| BUY-19 | An underpaid customer has two choices |
| BUY-20 | Overpayment can be approved on the original order |
| BUY-21 | An admin can reject a payment |
| BUY-23 | USDT delivery is recorded with a transaction hash and proof |
| SELL-01 | Sell USDT is built and enabled in code |
| SELL-07 | Deposits go to the wallet shown on the order |
| SELL-09 | The exact USDT amount must arrive on the chosen network |
| SELL-11 | Payout by bank transfer or UPI |
| SELL-14 | Failed payouts are recorded and retried |
| SELL-15 | Under-transfer can be topped up, settled or returned |
| SELL-16 | An admin can reject a transfer |
| PAY-07 | Admins can add free-text payment instructions |
| REF-02 | Every refund is raised by an admin |
| REF-05 | Refund stages |
| REF-07 | Refund destination is not checked against the payer |
| REF-10 | The customer pays the network fee on a USDT refund |
| REF-11 | Resolution offers |
| REF-12 | A case can be closed because no money was found |
| CAN-04 | Expiry pauses while an order is under review |
| CAN-05 | An expired order can be reopened |
| CAN-06 | Refunding a mismatched order closes it as rejected |
| PRC-01 | Admins set the rates |
| PRC-04 | No limit on a rate change |
| KYC-04 | Names on Aadhaar and PAN are compared |
| KYC-05 | Automatic approval is off |
| KYC-06 | Compliance hold |
| KYC-07 | Manual date-of-birth documents |
| KYC-08 | Date-of-birth evidence arrives by email or WhatsApp |
| KYC-14 | A rejected customer cannot restart |
| WAL-02 | Sell networks depend on admin wallets |
| ACC-05 | An admin can suspend an account |
| ACC-07 | Maintenance mode |
| ACC-08 | Support tickets |
| ADM-01 | One admin can approve and complete a refund |
| ADM-02 | 24-hour review target is internal |

## 13. Customer-facing warnings and disclosures

Exact wording found in the application. “No” means the backend does not enforce what the text says.

| Rule | Wording | Enforced |
|---|---|---|
| BUY-01 | “KYC verification is required before placing or settling orders.” | Yes |
| BUY-02 | “Minimum BUY order amount is ₹10,000.” | Yes |
| BUY-03 | “Maximum order is ₹15,00,000” | No |
| BUY-05 | “Buy service is currently unavailable.” | Yes |
| BUY-10 | “Complete your transfer before the payment window expires.” | Yes |
| BUY-13 | “This payment reference has already been submitted for another order.” | Yes |
| BUY-14 | Order status “payment verification” | Yes |
| BUY-17 | “We received more than your order amount. PennyX is reviewing the difference and will update you.” (overpaid) | Yes |
| BUY-19 | “Pay remaining” or “continue with received amount” card | Yes |
| BUY-24 | “Please accept both mandatory confirmations to create your order.” | No |
| BUY-25 | Sample beneficiary “PennyX Solutions Pvt Ltd” | No |
| SELL-01 | Sell menu item; “Sell service is currently unavailable.” when off | Yes |
| SELL-02 | “KYC verification is required before placing or settling orders.” | Yes |
| SELL-04 | “Maximum order is 100,000 USDT” | No |
| SELL-06 | “Complete your transfer before the payment window expires.” | Yes |
| SELL-09 | “Transfer the exact USDT amount using the … network.” | Yes |
| SELL-10 | “PennyX processes transfers once the required on-chain block confirmations are reached on the network.” | Yes |
| SELL-12 | “The payout details are correct and belong to me.” / “verified destination account” | No |
| SELL-13 | “INR is dispatched immediately…” / “Receive INR payouts instantly on your UPI ID.” | No |
| SELL-17 | “Please accept both mandatory confirmations to create your sell order.” | No |
| SELL-18 | “This order has expired. If you have already transferred USDT, please contact PennyX Support.” | Yes |
| PAY-01 | “Refunds can take up to 30 days, with a 50% deduction.” | No |
| PAY-02 | “Bank transfers and payments from third-party accounts are not accepted.” | No |
| PAY-03 | “I'll pay by bank transfer or CDM. No other payment method is accepted.” | No |
| PAY-04 | “…will be delayed and subject to dispute review.” / “…are not accepted.” | No |
| PAY-07 | “Instructions” on the order page | No |
| PAY-09 | “No other payment method is accepted.” | No |
| REF-02 | “Refunds are subject to administrative review and case-specific approval.” | Yes |
| REF-05 | “Refund initiated”, “Refund in progress”, “Refund completed”, “Refund delayed”, “Refund cancelled” | Yes |
| REF-08 | “up to 30 calendar days” | No |
| REF-10 | “The network fee is shown in the offer.” | Yes |
| REF-12 | “We could not locate funds for order … Contact support if you have proof of payment.” | Yes |
| CAN-01 | “Order was cancelled by administration.” | Yes: no route exists |
| CAN-02 | “This order has expired. If you have already made payment, please contact PennyX Support.” | Yes |
| CAN-06 | “The amount received did not match the order amount. The order was closed and a refund is being processed.” | Yes |
| PRC-03 | “Your rate is locked for this order until the payment deadline. Rate changes after you place the order do not affect it.” | Yes |
| KYC-01 | “Complete Aadhaar and PAN verification to receive KYC approval.” | Yes |
| KYC-02 | “Your … couldn't be confirmed from your Aadhaar verification, so our team needs to review your details.” | Yes |
| KYC-03 | “Your identity check is being reviewed.” | Yes |
| KYC-04 | “The names on your Aadhaar and PAN records don't match exactly, so our team is reviewing them.” | Yes |
| KYC-05 | “Your KYC is awaiting approval.” | Yes |
| KYC-06 | “Your identity check is being reviewed.” | Yes |
| KYC-09 | “Please wait before requesting another OTP…” | Yes |
| KYC-10 | “We couldn't verify your PAN details. Please check the information entered.” | Yes |
| KYC-11 | “I authorise PennyX to verify my identity via Aadhaar OTP…” | Yes |
| KYC-12 | “PennyX does not store my full Aadhaar number or OTP.” | Stated in the notice; stored data was not tested |
| KYC-14 | “Your identity verification could not be approved. Please contact PennyX Support.” | Yes |
| WAL-01 | “Only TRC20 is supported.” | Yes |
| WAL-02 | “… network is currently unavailable for selling.” | Yes |
| WAL-04 | “Transfers can't be undone. Sending USDT to the wrong address or network means the funds are lost for good.” | No |
| WAL-05 | “Transfers sent via any other network cannot be recovered.” | Partly: a return route exists |
| ACC-01 | “Please verify your email before logging in.” | Yes |
| ACC-04 | “This phone number is already registered to another account.” | Yes |
| ACC-05 | “Your account is inactive.” / “This account is suspended.” | Yes |
| ACC-06 | “This account is suspended.” | Partly: progress is blocked |
| ACC-07 | “PennyX is currently undergoing scheduled platform maintenance…” | Yes |
| ACC-08 | “This ticket is closed or resolved. Reopen it through support before replying.” | Yes |
| ACC-09 | “Our specialists review all requests in order of submission.” | No |
| ACC-11 | “Too many verification attempts. Please wait…” (KYC); other screens vary | Yes |
| FEE-01 | “Fees · ₹0 total”; “NO FEE” badge on TRC20 | No fee is charged in code |
| FEE-02 | “PennyX does not charge any recovery fee (₹0.00).” | The backend reports ₹0.00 |

### Conflicts between frontend and backend

| # | Topic | Conflict | Rules |
|---|---|---|---|
| 1 | Accepted payment method | Review screen: bank transfer or CDM. Payment screen: CDM only. The backend stores every order as a bank transfer. | PAY-02, PAY-03, PAY-06 |
| 2 | 50% deduction and 30 days | The portal states both. The backend implements neither. | PAY-01, REF-08, REF-09 |
| 3 | 50% deduction and zero recovery fee | The same pop-up states both. The backend supports only the zero fee. | PAY-01, FEE-02 |
| 4 | Third-party payments | One screen refuses them, another delays them, and the backend does not check. | PAY-04, PAY-05 |
| 5 | Acknowledgements | The portal makes acceptance mandatory. The backend stores nothing. | BUY-24, SELL-17 |
| 6 | Maximum order | The portal enforces ₹15,00,000 and 100,000 USDT. The backend has no maximum. | BUY-03, SELL-04 |
| 7 | Sell minimum | The portal offers 100 and 250 USDT. The backend refuses anything below 500. | SELL-03 |
| 8 | Payout speed | The portal says immediate. The backend relies on a manual admin step. | SELL-13 |
| 9 | “Verified” payout account | The portal calls the account verified. The backend does not verify ownership. | SELL-12 |
| 10 | Wrong-network transfers | The portal says they cannot be recovered. The backend has a return route. | WAL-05 |
| 11 | Sell networks | The portal shows ERC20 and BEP20 as coming soon. The backend accepts them once a wallet is enabled. | WAL-02 |
| 12 | Support address | The API and the portal give different support addresses. | ADM-04 |
| 13 | Payment tolerance | The backend can accept a ₹50 difference. The Admin Portal has no control for it. | BUY-16 |

## 14. Existing policies that do not match application behaviour

| # | Draft policy says | Where | Application | Rules |
|---|---|---|---|---|
| 1 | Sell USDT has not launched | Terms §6; Refund policy §1; website FAQ | Sell is enabled by default in code and is in the portal menu. | SELL-01 |
| 2 | KYC is complete once Aadhaar and PAN are verified | Terms §4; Privacy §4 | Matching names, a date of birth and, by default, admin approval are also needed. | KYC-01 to KYC-05 |
| 3 | Do not treat a rate as locked unless the screen says so | Terms §7; Risk §5; Refund policy §7 | The API supplies a clear rate-lock statement and the code honours it. | PRC-03 |
| 4 | Acknowledgements are recorded with their version | Risk Disclosure §10 | Order acknowledgements are not saved. KYC consent is. | BUY-24, SELL-17 |
| 5 | Do not send documents by email or chat unless asked | KYC policy §6 | The code expects date-of-birth evidence by email or WhatsApp. | KYC-08 |
| 6 | Do not assume instant completion | Risk Disclosure §7 | The portal promises immediate Sell payouts. | SELL-13 |
| 7 | Operator is PENNYBLACK LABS PRIVATE LIMITED | All policies | Sample bank details use another company name. | BUY-25 |
| 8 | Contact and legal page addresses | All policies | The portal links to a different domain and the API uses a different support address. | ADM-04 |

An older backend document, `docs/orders/BUY_SELL_ORDER_FLOW.md`, is also out of date. It says submitted orders can expire and allows 10 MB receipts. The code does neither.

## 15. Missing documentation

These points affect customers but are not explained in the draft policies or the content pack.

| # | Missing disclosure | Rules |
|---|---|---|
| 1 | The 50% deduction, its trigger and its base | PAY-01 |
| 2 | The up-to-30-day period and when it starts | PAY-01, REF-08 |
| 3 | Accepted and prohibited payment methods, including CDM | PAY-02, PAY-03 |
| 4 | Third-party payments and name mismatch | PAY-04, PAY-05 |
| 5 | Whether several deposits may pay one order | PAY-08 |
| 6 | Minimum and maximum Buy amounts | BUY-02, BUY-03 |
| 7 | Proof must be submitted, not only paid, within three hours | BUY-10 |
| 8 | Receipt formats and limits; optional UTR | BUY-11, BUY-13 |
| 9 | Choices after underpayment | BUY-19 |
| 10 | Treatment of overpayment and duplicates | BUY-20 |
| 11 | All Sell USDT terms, if Sell is live | SELL-01 to SELL-18 |
| 12 | Resolution offers and the 48-hour limit | REF-11 |
| 13 | Refund stages, eligibility by status and admin approval | REF-03, REF-05 |
| 14 | Network fee deducted from USDT refunds | REF-10 |
| 15 | Refund destination rules | REF-07 |
| 16 | Closing a case because no money was found, and how to challenge it | REF-12 |
| 17 | Reopening an expired order | CAN-05 |
| 18 | Rate is fixed at order creation and stays locked | PRC-02, PRC-03 |
| 19 | Name comparison and compliance holds in KYC | KYC-04, KYC-06 |
| 20 | One PAN per customer; no restart after rejection | KYC-10, KYC-14 |
| 21 | Email and phone checks and the sign-in lock | ACC-01, ACC-02 |
| 22 | What happens to open orders when an account is suspended | ACC-06 |
| 23 | Support ticket rules | ACC-08 |

## 16. Business-owner decisions required

“Must” items block accurate policies. “Should” items leave a visible gap. “Could” items are internal choices.

| # | Priority | Decision | Rules |
|---|---|---|---|
| 1 | Must | Which payment methods are accepted: CDM only, or CDM and bank transfer? | PAY-02, PAY-03 |
| 2 | Must | Does the 50% deduction apply? If so: which cases, on which amount, with what exceptions? | PAY-01 |
| 3 | Must | When does the 30-day period start and end, and what happens if PennyX misses it? | PAY-01, REF-08 |
| 4 | Must | How does the 50% deduction fit with “zero recovery fee”? | FEE-02 |
| 5 | Must | Are third-party payments refused, or accepted after review? What about a name mismatch? | PAY-04, PAY-05 |
| 6 | Must | Is Sell USDT live? If so, on which networks? | SELL-01, WAL-02 |
| 7 | Must | Is manual date-of-birth review switched on? Without it, can new customers pass KYC? | KYC-03, KYC-07 |
| 8 | Must | What happens if PennyX cannot deliver USDT after confirming payment? | RS-15 |
| 9 | Must | Who is the real bank account holder shown to customers? | BUY-25 |
| 10 | Must | Which support address and website domain are official? | ADM-04 |
| 11 | Should | What are the approved minimum and maximum amounts? Are daily limits needed? | BUY-02, BUY-03, BUY-04, SELL-03, SELL-04 |
| 12 | Should | May customers cancel before or after paying? | CAN-01, RS-18 |
| 13 | Should | Is an overpayment or duplicate always returned in full, and by when? | BUY-20, RS-10, RS-11 |
| 14 | Should | When is a late payment honoured at the old rate, and when is it refunded? | CAN-05, RS-05 to RS-07 |
| 15 | Should | Must refunds and payouts go only to an account in the customer's own name? | REF-07, SELL-12 |
| 16 | Should | What payout, delivery and review times can PennyX meet? | BUY-15, SELL-13, ADM-02 |
| 17 | Should | Are wrong-network returns offered? How is the network fee set? | WAL-05, REF-10 |
| 18 | Should | What happens to open orders when an account is suspended? | ACC-06 |
| 19 | Should | Should acceptance of terms be stored with version and time? | BUY-24, SELL-17 |
| 20 | Should | Can a rejected customer reapply or appeal? | KYC-14 |
| 21 | Could | Should the ₹50 tolerance be used? | BUY-16 |
| 22 | Could | Should a second admin approve refunds? | ADM-01 |
| 23 | Could | Should deadlines pause during maintenance? | ACC-07 |

## 17. Legal/compliance review required

This list raises questions for counsel. It is not legal advice, and no rule here is declared valid or invalid.

| # | Issue | What to review | Rules |
|---|---|---|---|
| 1 | 50% deduction | Contractual basis, proportionality, whether it could be treated as a penalty or an unfair term, how prominently it is disclosed, how it is calculated, and exceptions such as bank faults or PennyX errors. See section 17.1. | PAY-01 |
| 2 | Up-to-30-day return period | Whether the length is reasonable, when it starts, and what customers are told while waiting. See section 17.1. | PAY-01, REF-08 |
| 3 | Conflicting statements at the point of agreement | The customer agrees to one payment rule and is shown another after ordering. The same pop-up states a 50% deduction and no recovery fee. | PAY-02, PAY-03, FEE-02 |
| 4 | Evidence of acceptance | No stored record that a customer accepted the terms, or which version. | BUY-24, SELL-17 |
| 5 | Cash deposits | Tax, anti-money-laundering and banking treatment of customers depositing cash into a company account. | PAY-02 |
| 6 | Third-party payments and payouts | Anti-money-laundering treatment, and refunds to a person who is not the customer. | PAY-04, REF-07, SELL-12 |
| 7 | Network fee taken from refunds | Disclosure and limits, especially when PennyX rejects the transfer. | REF-10 |
| 8 | Money kept or not returned | No defined route when delivery fails, a bank reverses a payment, a wrong token arrives or a payout goes to the wrong person. | RS-15, RS-17, RS-24, RS-27 |
| 9 | Closing a case with no refund | Fair notice, evidence and a way to challenge the decision. | REF-12 |
| 10 | “Instant”, “verified” and “₹0 fees” claims | Whether these statements could mislead customers. | SELL-12, SELL-13, FEE-01 |
| 11 | KYC notices | Support for “authorised provider”, “regulatory compliance” and the Aadhaar storage statement. | KYC-11, KYC-12 |
| 12 | KYC documents by email or WhatsApp | Privacy, security and deletion of identity documents in those channels. | KYC-08 |
| 13 | PAN data and deletion | Retention of older PAN data, and how deletion requests are met when records are protected from deletion. | KYC-13, ACC-10 |
| 14 | Suspension | Notice, reason, appeal and treatment of customer funds. | ACC-05, ACC-06 |
| 15 | Complaints | Grievance Officer, escalation and response times. | ACC-09 |
| 16 | Tax | Whether any tax must be deducted, reported or disclosed on virtual digital asset transactions. | FEE-04 |

### 17.1 The 50% deduction and 30-day return

The condition remains in the application unchanged. Counsel should review these points separately:

| Point | What the audit found |
|---|---|
| Contractual basis | Shown as a checkbox and pop-up. It is not in the Terms or Refund policy, and acceptance is not stored. |
| Proportionality | No cost, loss or reason for the 50% is given in the code or documents. |
| Disclosure | Shown before the order is created. The checkbox names no trigger, and the same pop-up says no recovery fee is charged. |
| Calculation | No base, rounding rule or record of the amount kept. |
| Exceptions | None stated, including for bank faults, PennyX errors, or a customer misled by the conflicting payment wording. |
| Timing | No start date, no progress updates and no consequence if 30 days pass. |

Until this review is complete, the next policy version should show these terms as under review, not as settled.
