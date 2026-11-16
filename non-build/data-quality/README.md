# Data quality recommendations

| Owner | Status |
| --- | --- |
| Bridger | Done |

The "why" behind the three validation rules in [section 8](../../sections/08-data-validation), written up for the deck. VSG asked for guidance on keeping data clean for reporting, so each rule ties back to a report or SLA it protects.

## Slide

**Headline:** Clean data in, trustworthy SLAs and dashboards out

| Rule | What it blocks | What it protects |
| --- | --- | --- |
| `Customer_Tier_Required` (Account) | Saving an account with no Customer Tier | Which SLA a customer gets, queue routing, the tier-based compliance charts |
| `Reason_Required_To_Close` (Case) | Closing a case with no Case Reason | Knowing why cases happen, closed-case reporting, future AI-written articles |
| `Email_Or_Phone_Required` (Contact) | Saving a contact with no email or phone | Email-to-Case matching the sender to the right account, field techs reaching customers |
| Bonus: duplicate rules (Account, Contact) | Quietly creating a second "Acme Corp" | One case history per customer, accurate counts on every dashboard |

**Line to say:** "VSG asked us to recommend three validations. We built them, so you'll see one fire in the demo."

The slide gets about 30 seconds in the presentation. The notes below are for speaker notes and Q&A.

## Speaker notes

### 1. Customer Tier required (Account)

- Customer Tier decides which entitlement process an account gets: 10/60, 30/120, or 120/240 minutes.
- An account with no tier gets the wrong SLA or none, which is the "unattended cases" pain point VSG described.
- **Protects:** the First Response and escalation timers, the Task to the account owner, *Milestones Met vs Violated*, and *Average Case Age by Tier*.

### 2. Case Reason required to close (Case)

- Without a reason, closed cases tell management nothing about what customers struggle with.
- **Protects:** *Cases Closed by Rep – Last 30 Days*, any future "Cases by Reason" report, and Phase 2 AI. Generating Knowledge articles from closed cases needs a reason to group cases by.
- It also makes closing a deliberate step, which is when our flow completes the remaining milestones.

### 3. Email or phone required (Contact)

- Email-to-Case links an incoming email to a contact by the sender's address. The contact gives the account, the account gives the tier, and the tier gives the SLA.
- If a contact has no email, a premium customer's email can't be matched. It falls to the Low queue and gets the wrong SLA.
- **Protects:** routing accuracy, *Cases by Origin*, and field techs being able to call the customer from the mobile app.

### Bonus: duplicate rules (Account, Contact)

- Two "Acme Corp" records split the case history, and a case on the duplicate gets no entitlement or SLA.
- **Protects:** every dashboard count and the single customer view reps need.

## Broader best practices

VSG asked for guidance, not just rules, so these go in the notes or Q&A:

- Use restricted picklists instead of free text for anything we report on (Tier, Priority, Reason, Origin).
- Prefer validation rules over page-layout required fields. Validation rules apply to every save (UI, mobile, imports, integrations), not just the edit form.
- Name a data owner for each object and give the manager a monthly "records missing key fields" report.
- Phase 2: switch duplicate rules from alert to block after cleanup, and use Data 360 to unify customer records.

## Open item before presenting

Routing in [section 2](../../sections/02-email-to-case-routing) uses **Customer Priority** (`CustomerPriority__c`). The SLAs in [section 3](../../sections/03-slas-escalation) and the `Customer_Tier_Required` rule use **Customer Tier** (`Customer_Tier__c`). Two fields for the same idea is itself a data quality problem a reviewer could catch. Decide as a team:

- Point the `VSG Case Routing` assignment rule at Customer Tier and retire Customer Priority, or
- Keep both and list consolidation on the Phase 2 roadmap slide.
