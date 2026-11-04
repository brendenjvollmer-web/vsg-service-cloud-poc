# Config Log

Every change to the team org gets a row, whether it was deployed from this repo or clicked in Setup. Whoever tests the change fills in **Reviewed By**. This matches the layout on slide 17 of the Cognizant kickoff deck, and we can export it to a spreadsheet for the presentation.

New rows are drafted from the org's Setup Audit Trail by `node scripts/config-log-sync.js` ([how it works](../../scripts/README.md)). Drafted rows use Salesforce's wording, so tidy them up to match the rows below. Some changes never reach the audit trail (e.g. Email-to-Case routing addresses), so add those by hand.

- **Changed On** is Mountain Time.
- **Master Account** is the org's original admin login. Before 2026-10-26 it was named Brenden Vollmer, and Brenden now has his own user.

| Component Type | Component or Record Name | Brief Explanation of Change | Changed By | Changed On | Reviewed By |
| --- | --- | --- | --- | --- | --- |
| Company Information | VSG | Renamed the org from "EPIC OrgFarm" to "VSG" | Master Account | 2026-10-19 12:40 |  |
| Company Information | Organization Address | Changed country from "US" to "United States" | Master Account | 2026-10-19 12:40 |  |
| User | Matthew True | Created team member user | Master Account | 2026-10-19 12:40 |  |
| Permission Set License | Matthew True | Assigned licenses: Agentforce Service Agent Builder, Agentforce (Default), Data Cloud, Enhanced Chat User, Einstein Prompt Templates, Service User | Master Account | 2026-10-19 12:40 |  |
| Permission Set Assignment | Matthew True | Assigned permission sets: Agentforce Default Admin, Agentforce Service Agent Configuration, Prompt Template Manager, Data Cloud Architect, Service Cloud User | Master Account | 2026-10-19 12:40 |  |
| User Setting | Matthew True | Turned on Knowledge User so this user can create and edit articles | Master Account | 2026-10-19 12:40 |  |
| User Setting | Matthew True | Set Data.com monthly addition limit to 300 | Matthew True | 2026-10-19 12:56 |  |
| Org Setting | Setup with Agentforce | Enabled Agentforce in Setup | Matthew True | 2026-10-19 13:02 |  |
| User | Bridger Wierson | Created team member user | Matthew True | 2026-10-26 12:50 |  |
| User Role | Master Account | Set role to Eastern Sales Team on the original admin user | Matthew True | 2026-10-26 12:51 |  |
| User | Master Account | Renamed the original admin user from Brenden Vollmer to Master Account so Brenden could have his own login | Matthew True | 2026-10-26 12:56 |  |
| User | Brenden Vollmer | Created team member user | Matthew True | 2026-10-26 12:56 |  |
| User | Catherine Niekamp | Created team member user | Matthew True | 2026-10-26 12:58 |  |
| Queue | High Priority Cases | Created Case queue for High tier customers and premium email; member: Brenden Vollmer | Brenden Vollmer | 2026-11-03 23:35 |  |
| Queue | Medium Priority Cases | Created Case queue for Medium tier customers; member: Brenden Vollmer | Brenden Vollmer | 2026-11-03 23:35 |  |
| Queue | Low Priority Cases | Created Case queue for Low tier customers and anything unmatched; member: Brenden Vollmer | Brenden Vollmer | 2026-11-03 23:36 |  |
| Picklist Value | Case.Origin: Email - Premium | Added Case Origin value that marks cases from the premium support address | Brenden Vollmer | 2026-11-03 23:37 |  |
| Email-to-Case Settings | Email-to-Case | Enabled Email-to-Case and On-Demand Email-to-Case, with thread tokens in subject and body so replies attach to the existing case | Brenden Vollmer | 2026-11-04 00:06 |  |
| Email-to-Case Routing Address | General Support | Routing address for standard support email: Origin = Email, Priority = Low, owner set by assignment rule | Brenden Vollmer (to confirm) | 2026-11-04 (time not recorded) |  |
| Email-to-Case Routing Address | Premium Support | Routing address for premium support email: Origin = Email - Premium, Priority = High, owner = High Priority Cases queue; limited to authorized senders | Brenden Vollmer (to confirm) | 2026-11-04 (time not recorded) |  |
| Page Layout | Case Layout | Edited the Case page layout (Brenden to add what changed) | Brenden Vollmer | 2026-11-04 02:04 |  |
| Case Assignment Rule | VSG Case Routing | Created and activated routing: Origin "Email - Premium" → High queue; Account Customer Priority High / Medium / Low → matching queue; everything else → Low queue (built over 6 saves) | Brenden Vollmer | 2026-11-04 02:10 |  |

<!-- last-synced: 2026-11-04T19:55:51Z -->
