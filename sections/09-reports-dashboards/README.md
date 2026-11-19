# 9. Reports and dashboards

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| M | 3 | Bridger | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] Seed cases, including aged ones that have already violated SLA
- [x] Support Performance dashboard, 2+ reports (ideas: open cases by owner, cases closed by rep this week, time to close by tier, cases by origin)
- [x] Entitlement Compliance dashboard, 2+ reports on the Cases with Milestones report type (ideas: milestones met vs. violated by tier, cases violated or at risk, actual vs. target first response)

## Watch out for

- Compliance charts need real elapsed time. Seed cases days before the presentation, not the morning of.

## Demo moment

The manager opens both dashboards.

## Test results (2026-11-19)

All 7 reports in **VSG Support Reports** run, and both dashboards in **VSG Dashboards** load (4 and 3 components).

| Report | Result today |
| --- | --- |
| Cases by Origin | 21 cases: Email 9, Phone 8, Web 3, Email - Premium 1 |
| Open Cases by Owner | 17 open, almost all still in queues |
| Cases Closed by Rep – Last 30 Days | 4, but 2 are owned by the Medium queue, so a queue shows up as a "rep" |
| Average Case Age by Tier | Groups by `Customer_Tier__c` |
| Milestones Met vs Violated | 28 milestones, split by violated true/false and tier |
| Cases Violated or At Risk | 19, but the filter is violated only, so nothing "at risk" shows |
| First Response Actual vs Target | Targets 10/30/120 by tier |

Polish before the demo:

- Every open case has already violated its SLA. Create one fresh case on demo day so a countdown is visible.
- Have a rep (not a queue) take and close a few seed cases so "Closed by Rep" reads correctly.
- Rename "Cases Violated or At Risk" or add an at-risk filter.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
