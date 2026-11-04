# Build Sections

The build breaks into nine sections, none assigned yet. Size is a rough guess at effort (S, M, L) so we can match sections to how much time each person has. Each section has its own folder under [`sections/`](../sections) with a checklist.

## Build sections

| # | Section | What gets built | Size | Depends on |
| --- | --- | --- | --- | --- |
| 1 | [Foundation](../sections/01-foundation) | Customer Priority field on Account (`CustomerPriority__c`); Business Hours set to 24/7; demo users (rep, field tech, manager); sample accounts and contacts | S | Nothing |
| 2 | [Email-to-Case and routing](../sections/02-email-to-case-routing) | Email-to-Case turned on; premium routing address (Priority = High, Origin = Email); High, Medium, and Low queues; Case Assignment Rules by account tier; optional Flow that flags a sender whose account isn't High | M | 1 |
| 3 | [SLAs and escalation](../sections/03-slas-escalation) | Entitlement Management; First Response and Resolution/Escalation milestones; three entitlement processes (10/60, 30/120, 120/240 min); Flow that sets EntitlementId from the account; Flow that completes First Response; escalation field update plus Flow that creates a Task for the account owner; Milestone Tracker on Case; Entitlements related list on Account | L | 1, 2 |
| 4 | [Knowledge](../sections/04-knowledge) | Lightning Knowledge on (can't be turned off later); FAQ, Article, and Best Practice record types; Internal App channel only; sample articles loaded and published; Knowledge component on the Case page | M | Nothing |
| 5 | [Agentforce FAQ agent](../sections/05-agentforce-faq-agent) | General FAQ agent from the Asset Library, grounded in the Knowledge articles; a few test questions that work every time | M | 4 |
| 6 | [Collaboration](../sections/06-collaboration) | Private Chatter group with reps and field techs as members | S | 1 (demo users) |
| 7 | [Mobile](../sections/07-mobile) | Phone version of the Case page; compact layouts; quick actions (update status, post); mobile nav menu; phone mirroring set up for the demo | M | 3, 4 (Case page mostly done) |
| 8 | [Data validation](../sections/08-data-validation) | Three validation rules (no close without Case Reason or notes; Account needs Customer Tier; Contact needs email or phone); duplicate rules on Account and Contact as a bonus | S | 1 |
| 9 | [Reports and dashboards](../sections/09-reports-dashboards) | Seed cases, including aged ones that have already violated SLA; Support Performance dashboard (2+ reports); Entitlement Compliance dashboard (2+ reports on Cases with Milestones) | M | 3 |

## Build order

Foundation goes first since almost everything sits on it. After that:

1. Foundation (1), then Email-to-Case (2) and Knowledge (4) can run side by side.
2. SLAs (3) starts once the queues exist. It's the longest section, so it should start as early as possible.
3. Reports (9) need the SLAs working, and the aged cases have to be seeded days before the presentation so the compliance charts show real elapsed time.

Collaboration (6) and Data validation (8) are small and can fill gaps anytime after Foundation.

## Non-build work

These also need someone, and they suit people with less org time or stronger presenting skills. Each has a folder under [`non-build/`](../non-build).

| Item | What it involves |
| --- | --- |
| [Config log](../non-build/config-log) | Spreadsheet like slide 17 of the kickoff deck (component type, name, change, changed by, date, reviewed by), kept current as we build |
| [AI opportunities](../non-build/ai-opportunities) | Ideas beyond the FAQ agent (case summaries, drafted replies, email classification, SLA risk flags, articles from closed cases), each tied to a VSG pain point |
| [Data quality recommendations](../non-build/data-quality) | The "why" behind the three validation rules, for the deck |
| [Deck](../non-build/deck) | Team and roles, VSG's problem, pain point to feature map, demo, data quality, AI, Phase 2 roadmap, config log, Q&A |
| [Demo script](../non-build/demo-script) | The single-case story from email to dashboard, who clicks what, and a backup plan if something lags live |
| [Testing](../non-build/testing) | Running each section against its requirement before we call it done |

## To decide as a group

- Who takes which sections, based on time available
- Who presents which parts of the demo and deck
- The presentation date, so we can work backward to a seed-data deadline
