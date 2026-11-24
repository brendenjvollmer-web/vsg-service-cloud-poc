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
- [x] Flow that completes the First Response milestone when a rep sets the case to Working (since 2026-11-24; before that, when the owner changed to a rep)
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
- There are two tier fields again (see "Open issues"). Customer Priority (`CustomerPriority__c`) drives routing; Customer Tier (`Customer_Tier__c`) is required by a validation rule and used by the tier reports. Which SLA a case gets still comes from the Account's Entitlement record.
- Fixed 2026-11-19: Case Priority now follows the customer. The `Case – Set Priority from Customer` Flow copies the Account's Customer Priority onto each new case. Cases created before that keep their old Priority.

## Test results (2026-11-09, team org via CLI)

- New Acme case: Set Entitlement attached "Acme Corp – High SLA". Milestones started at 10 and 60 minutes.
- Owner changed from the High queue to a rep: First Response completed.
- Case marked escalated: Task "SLA Violated – Case #" created for the Account owner at High priority.
- Case 00001034 (Brightline, Medium) passed its 120-minute deadline on its own. It was escalated and got its Task automatically.
- Testing tip: CLI/API updates re-run the VSG Case Routing assignment rule, so owner changes snap back to the queue. Use `sf apex run` to test owner changes.

## Retest (2026-11-19, team org, rolled back)

All of the above passed again: High, Medium, and Low cases got the right queue, entitlement, and milestone targets (10/60, 30/120, 120/240). First Response completed on the owner change, escalation created the Task for the account owner, and closing a case completed its open milestones.

## Changes (2026-11-24)

- Emailed cases were getting no entitlement, because the Account is blank while before-save Flows run. Fixed with `Case – Set Account from Contact`. Emailed cases from before the fix still have none.
- `Case – Complete First Response` now runs when Status changes to Working. Omni-Channel's owner change didn't complete the milestone.

## Open issues

1. **Two tier fields.** Brenden deleted `Customer_Tier__c` on 11/9; Bridger restored it on 11/12 for the validation rule and reports. Routing still reads `CustomerPriority__c`, and nothing keeps the two in sync: the org accepts an account with Priority Low and Tier High. Pick one before the demo, or list it on the Phase 2 slide.
2. Entitlements are linked to each account by hand. Changing a customer's tier doesn't change their SLA, and a new account has no SLA until someone adds an entitlement.
3. The 7 open cases from Nov 4 routing tests have no entitlement because they were created before the Set Entitlement flow existed.

## Demo moment

Show the milestone countdown on a new case, then a case created hours earlier that has already violated its SLA and has a Task on the account owner.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
