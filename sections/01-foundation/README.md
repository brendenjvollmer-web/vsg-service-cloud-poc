# 1. Foundation

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| S | Nothing | Brenden | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] Customer Priority field on Account (`CustomerPriority__c`, already in the org) with High, Medium, and Low values
- [x] Business Hours set to 24/7 (already in the org)
- [x] Demo users: handled by the team, no action needed in this section
- [x] Sample accounts and contacts: the demo cast in the [AI Shortlist](../../non-build/ai-opportunities/AI-Shortlist.md#demo-cast-shared-fake-customers), plus Pinecrest Dental as the Low customer

## Watch out for

- Set Business Hours to 24/7 before anyone builds entitlement processes in section 3, or the SLA timers pause overnight.
- Dev orgs have very few user licenses, so plan the demo users early.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
