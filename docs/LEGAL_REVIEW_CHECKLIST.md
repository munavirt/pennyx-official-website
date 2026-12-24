# Legal and compliance review checklist (internal)

Open decisions behind the draft legal pages. Source: *PennyX Legal & Policy Content Pack*, working
draft v0.1 (23 December 2026). This file is not served by the website.

The pages describe each open point as "Still under review" and never guess an answer. A document
goes live only when its items below are closed and sign-off is recorded: follow the steps at the top
of `src/content/legal.ts`. Until then it keeps the draft warning, is `noindex` and is left out of
the sitemap.

"Code shows" notes come from a read-only look at the local `penny-pay-backend` and
`pennyx-customer` source on 23 December 2026. They describe that source, not a production
deployment, and are evidence for the decision, not the decision.

## Conflicts to resolve first

- [ ] **Overall KYC.** The content pack says KYC completes once Aadhaar and PAN are both verified. Code
      shows (`kyc/eligibility.py`, `docs/kyc-api-contract.md`) that both are necessary but not enough:
      full name, date of birth, address and gender are also required, names are compared, and an
      administrator may have to approve (`KYC_AUTO_APPROVE` is off by default). The KYC page says KYC
      may stay under review for this reason.
- [ ] **Manual date-of-birth review.** The page tells customers not to send documents by email or chat
      unless instructed through a verified process. Code shows (`kyc/dob_policy.py`, `kyc/manual_dob.py`)
      evidence is received by email or WhatsApp, never through the portal, and that the feature and its
      approved sources are off by default. The Aadhaar source is a *masked* copy.
- [ ] **Aadhaar number storage.** The portal consent notice (`kyc/notices.py`, `aadhaar-kyc-v1`) already
      tells customers PennyX does not store the full Aadhaar number or OTP. The content pack treats this as
      unconfirmed, so the website does not say it. Confirm it, or correct the notice.
- [ ] **"Authorised verification provider" and "regulatory KYC compliance"** in the same consent notices
      need evidence and approval of the wording.
- [ ] **"NO FEE" badge.** The customer portal's network picker (`NetworkSelectGrid.tsx`) shows it by
      default. Fees are unconfirmed; the website makes no such claim.
- [ ] **Domain.** The website's canonical domain is still `exomaze.in`. The customer app's example
      configuration points to `https://pennyx.in`. No migration was made; it needs its own approval,
      redirects and a change to `SITE_URL` in `src/lib/config.ts` and `public/robots.txt`.

## A. Corporate and regulatory

- [ ] Verify legal name, CIN (U62099KL2023PTC080938), incorporation date and registered office on the MCA
      portal. The site's values match a third-party registry listing only.
- [ ] Is PennyX a virtual-digital-asset service provider / reporting entity under PMLA?
- [ ] FIU-IND registration status and the exact public wording permitted.
- [ ] Any other registrations, licences or restrictions.
- [ ] PennyBlack's role in a transaction (principal, agent, intermediary, other).
- [ ] Hosted wallet, custody, non-custodial or transfer only. Internal docs call the service
      "non-custodial"; the website does not.

## B. Terms, payments and refunds

- [ ] How the Terms are accepted; whether browsing alone counts.
- [ ] Minimum age, residency and location rules.
- [ ] When the three-hour deadline starts. *Code shows:* at order creation, for new orders
      (`orders/api/views.py`). An older acceptance path in `orders/services/workflows.py` restarts it.
- [ ] Must both payment and proof be done within three hours? *Code shows:* only orders still awaiting
      the customer's submission expire; the proof must be uploaded and submitted in time, and an
      expired order cannot be reopened.
- [ ] Paid in time but proof or bank confirmation late.
- [ ] Rate lock and price changes. *Code shows:* the rate is copied to the order at creation and is not
      recalculated later; internal docs call it locked. The website does not promise this.
- [ ] Duplicate, partial, excess, third-party, unreferenced and misdirected payments; reversals.
      *Code shows:* discrepancies open a manual recovery case.
- [ ] Cancellation by the customer at each stage. *Code shows:* no customer cancel endpoint.
- [ ] Refund triggers, approver, destination, deductions and timelines. *Code shows:* refund records with
      a separate request and approval step; no published criteria.
- [ ] Failed, delayed, incorrect or returned USDT transfers.
- [ ] Payment methods, and whether payment must come from the customer's own account. *Code shows:* bank
      transfer for Buy.
- [ ] Fees, spread, taxes, network charges and rate calculation.
- [ ] Order limits. *Code shows:* configurable minimums; none are published.
- [ ] Networks enabled at launch. *Code shows:* only TRC20 for Buy, matching the website.
- [ ] Sell USDT launch status. *Code shows:* a Sell flow is built. The website treats it as not launched.
- [ ] Suspension notice, appeal and funds handling.
- [ ] Liability wording, governing jurisdiction and dispute resolution.

## C. KYC and identity data

- [ ] FinPay Ultra: legal entity, role, contract, sub-processors, production status, and whether to name it.
- [ ] Aadhaar verification method, legal basis, and the roles and authorisations of each party.
- [ ] Which Aadhaar identifier, if any, is stored, and that OTPs never reach logs or databases.
- [ ] Confirm the stored Aadhaar details are name, date of birth, address and gender.
- [ ] Confirm that no biometrics are requested or stored by PennyX or the provider.
- [ ] PAN fields stored and their retention period. *Code shows:* last four digits, a keyed hash, the
      encrypted verified name, and an encrypted full-number field on the model.
- [ ] Manual review: fields inspected, copies, masking, access and retention.
- [ ] Consent notice wording and evidence before Aadhaar and PAN requests.

## D. Privacy, retention and security

- [ ] Data inventory: portal, backend, logs, storage, backups, email/SMS, hosting, providers.
- [ ] Purpose, lawful basis, recipient, location, retention and deletion for each category.
- [ ] Retention period for all 11 categories on the retention page, plus backup expiry.
- [ ] Provider list, processing locations, cross-border transfers and contract safeguards.
- [ ] DPDP Act and Rules provisions in force on the publication date.
- [ ] Data requests, consent withdrawal and breach response procedures.
- [ ] Children: minimum age and how it is enforced.
- [ ] Security sign-off on `/legal/security`, `/security` and the "encrypted" statements.
- [ ] Cookies. The website's code has no analytics, advertising or cookies; it stores only the theme
      choice in local storage, so there is no `/legal/cookies` page. Recheck if any script is added,
      and inventory the customer portal separately.

## E. Support and grievance

- [ ] Official support, legal, privacy and security contacts. The pages link to the Contact page, which
      shows the phone and email supplied by the owner in November 2026.
- [ ] Grievance Officer: name, designation, address, email and phone.
- [ ] Acknowledgement, response and resolution targets.
- [ ] Escalation stages and any external authority that applies.
- [ ] Complaint or ticket tracking is live before it is described as available.

## F. Customer portal

- [ ] Link each portal screen to the canonical policy page (table in the content pack).
- [ ] Record the policy version, customer reference, time and purpose on acceptance.
