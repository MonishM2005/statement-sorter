# Problem research: monthly expense review and recurring charges

## Product hypothesis

For someone reviewing a bank or UPI statement at month end, similarly named debits can blend into one-off purchases. A local report that highlights a conservative recurring-payment pattern may make those charges easier to notice and verify. This is a problem hypothesis for the project, not a claim about the participant's personal experience or a measured user outcome.

## Public context

- Business Standard reported a LocalCircles survey with more than 44,000 responses from users of app/software subscription services across 331 districts in India. The report says about 67% of respondents who bought through app or SaaS platforms reported that a purchase turned out to be a subscription trap. This is a self-reported online survey; it should not be read as a representative estimate for all Indian consumers. [Business Standard, 12 February 2024](https://www.business-standard.com/industry/news/67-of-consumers-experienced-subscription-trap-localcircles-survey-124021201322_1.html)
- RBI's Digital Payments - E-mandate Framework, 2026 applies to recurring transactions using cards, PPIs, and UPI. It includes issuer pre-transaction and post-transaction notification requirements. This establishes recurring digital payments as a real payment-management context; it does not show that users fail to notice them. [RBI notification, 21 April 2026](https://rbi.org.in/scripts/FS_Notification.aspx?Id=13374&Mode=0&fn=9)

## Product scope derived from that context

- The CLI performs a retrospective review of transactions already present in a local CSV. It does not read bank accounts, identify active mandates, predict the next debit, pause/cancel a payment, or replace an issuer or UPI app's mandate-management tools.
- A candidate is only a pattern worth checking. Similar amount and timing cannot establish the customer's intent, merchant identity, active subscription status, or tax treatment.
- No statement leaves the device. Examples in Git and CI are synthetic.

## Success measures

- Functional fixture measure: expected recurring examples are flagged, while credits and charges outside the documented timing/amount tolerance are not. These behaviors are covered in tests; they are not evidence of population-wide accuracy.
- Participant usability measure: pending. Ask the participant to inspect the synthetic report and confirm whether the candidate explanation is understandable and what next review action they would take.
- Real-statement validation: pending. Do not request unredacted financial data; ask for sanitized headers or descriptions only if a bank-specific adaptation is needed.

## Research limitations

These sources support the relevance of recurring-payment review, not a quantified need for this particular CLI. The survey source describes app/SaaS purchases, not bank-statement review behavior, and the RBI source describes payment rules rather than consumer pain. The project still needs direct participant feedback on its report and a real, sanitized task description.
