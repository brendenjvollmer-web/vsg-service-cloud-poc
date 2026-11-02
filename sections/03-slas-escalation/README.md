# 3. SLAs and escalation

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| L | 1, 2 | _TBD_ | Not started |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [ ] Entitlement Management turned on
- [ ] Milestones: First Response and Resolution/Escalation
- [ ] Three entitlement processes (times below)
- [ ] Flow that sets `EntitlementId` on new cases from the account
- [ ] Flow that completes the First Response milestone when a rep takes the case
- [ ] Escalation: field update on violation, plus a Flow that creates a Task for the account owner
- [ ] Milestone Tracker and Entitlement field on the Case record page
- [ ] Entitlements related list on the Account record page

| Tier | Addressed within | Escalated at |
| --- | --- | --- |
| High | 10 min | 60 min |
| Medium | 30 min | 120 min |
| Low | 120 min | 240 min |

## Watch out for

- Cases don't pick up an entitlement on their own, and milestones don't complete themselves. Both need Flows.
- A Flow is cleaner than milestone task actions for assigning the Task to `Account.OwnerId`.
- Time-based actions can lag, so pre-stage cases that have already violated their SLA instead of waiting for one live.

## Demo moment

Show the milestone countdown on a new case, then a case created hours earlier that has already violated its SLA and has a Task on the account owner.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
