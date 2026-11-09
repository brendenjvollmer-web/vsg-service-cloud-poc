# 3. SLAs and escalation

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| L | 1, 2 | Bridger | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] Entitlement Management turned on
- [x] Milestones: First Response and Resolution/Escalation
- [x] Three entitlement processes (times below)
- [x] Flow that sets `EntitlementId` on new cases from the account
- [x] Flow that completes the First Response milestone when a rep takes the case
- [x] Escalation: field update on violation, plus a Flow that creates a Task for the account owner
- [x] Milestone Tracker and Entitlement field on the Case record page
- [x] Entitlements related list on the Account record page

| Tier | Addressed within | Escalated at |
| --- | --- | --- |
| High | 10 min | 60 min |
| Medium | 30 min | 120 min |
| Low | 120 min | 240 min |

## Watch out for

- Cases don't pick up an entitlement on their own, and milestones don't complete themselves. Both need Flows.
- A Flow is cleaner than milestone task actions for assigning the Task to `Account.OwnerId`.
- Time-based actions can lag, so pre-stage cases that have already violated their SLA instead of waiting for one live. In testing, the escalation Task arrived about 55 minutes after the deadline.
- **Two tier fields on Account.** Customer Priority (`CustomerPriority__c`) drives routing. Customer Tier (`Customer_Tier__c`) was added in this section, and nothing reads it. Which SLA a case gets comes from the Account's Entitlement record, not from either field. See "Open issues" below.
- Case Priority still doesn't follow the customer (carried over from section 2). Acme is High, but its case 00001033 shows Priority Medium.

## Test results (2026-11-09, team org via CLI)

- New Acme case: Set Entitlement attached "Acme Corp – High SLA". Milestones started at 10 and 60 minutes.
- Owner changed from the High queue to a rep: First Response completed.
- Case marked escalated: Task "SLA Violated – Case #" created for the Account owner at High priority.
- Case 00001034 (Brightline, Medium) passed its 120-minute deadline on its own. It was escalated and got its Task automatically.
- Testing tip: CLI/API updates re-run the VSG Case Routing assignment rule, so owner changes snap back to the queue. Use `sf apex run` to test owner changes.

## Open issues

1. Pick one tier field. Recommended: keep `CustomerPriority__c` (routing uses it) and delete `Customer_Tier__c` from the org and the Project Overview.
2. Entitlements are linked to each account by hand. Changing a customer's tier doesn't change their SLA, and a new account has no SLA until someone adds an entitlement.
3. The 7 open cases from Nov 4 routing tests have no entitlement because they were created before the Set Entitlement flow existed.

## Demo moment

Show the milestone countdown on a new case, then a case created hours earlier that has already violated its SLA and has a Task on the account owner.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
