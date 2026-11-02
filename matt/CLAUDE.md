# CLAUDE.md: VSG Service Cloud POC (Matt's build)

Instructions for Claude Code working in this folder. Read this whole file before making changes.

## 0. Workspace

- This is Matt's personal build, built from scratch inside `matt/` in the team repo. Teammates' work lives elsewhere in the repo; don't change files outside `matt/` unless asked.
- `matt/` is the Salesforce DX project root. Run every `sf` command from `matt/`; all paths below are relative to it.
- Work on `matt/phase-N` branches. Commit locally; push or merge only with Matt's OK.

## 1. Context

- **Course:** BMIS 372 Final Project (team assignment).
- **Scenario:** We are a Systems Integrator building a Salesforce Service Cloud proof of concept (POC) for **Vanguard Security Group (VSG)**, a growing subscription security-software company.
- **Problem:** VSG can't track service cases, can't tell service levels apart, and cases of every level go unattended.
- **Outcome:** A working POC in a team Developer Edition (DE) org, a Config Log of every change, and a live demo plus pitch.
- **Grading:** 40% demoing the mandatory requirements live, 40% explaining why our solution is best, 20% AI (Agentforce) recommendations.

## 2. Hard constraints

1. **Target org:** only the team DE org, CLI alias `vsg`. Never deploy anywhere else.
2. **Declarative first.** Use fields, queues, assignment rules, entitlement processes, Flows, validation rules, page layouts, and Lightning pages. Write Apex only if no declarative option exists, and ask first.
3. **Source format.** All metadata lives in `force-app/main/default/` in Salesforce DX source format. `sourceApiVersion` is `62.0` in `sfdx-project.json`; keep it consistent.
4. **Validate before deploying.** Run `sf project deploy start --source-dir force-app --dry-run` first. Deploy only after it passes.
5. **Config Log is mandatory.** Every change (deployed or clicked in Setup) gets a row in `docs/config-log.md` in the same commit. Columns: `# | Date | Use case | Object / area | Change | Type | How | Why | By | Tested`.
6. **Test plan.** Every requirement gets at least one row in `docs/test-plan.md` with steps and expected result.
7. **No destructive changes** (deleting fields, objects, or data) without asking first.
8. **Field access.** Every new custom field gets read/edit access in the `VSG_Service_Agent` permission set. Don't edit profiles.
9. **Naming.** API names in `Title_Case_With_Underscores`. Every field, rule, and Flow has a description saying which use case it serves.
10. **Data is not metadata.** Sample records (Accounts, Contacts, Cases, Entitlements, Knowledge articles, Chatter group) go in `data/` as JSON for `sf data import tree`, or are created with `sf data create record`.
11. **Manual Setup steps.** Some features must be enabled by hand before their metadata deploys. When you hit one, stop and give the exact Setup path, then log it in the Config Log with How = Setup:
    - Email-to-Case and On-Demand Email-to-Case (also email address verification)
    - Entitlement Management
    - Lightning Knowledge
    - Agentforce and Einstein
12. **Commits.** One commit per logical change, message format `Phase N: what changed`. Don't push to `main` without OK; use a branch per phase.
13. **Explain in plain language.** Matt has to present this. After each change, explain in 2 to 3 sentences what it does and how to show it in the demo.

## 3. Built so far

| Metadata | Path | Status |
| --- | --- | --- |
| `Account.Customer_Tier__c` picklist: High, Medium, Low (restricted) | `objects/Account/fields/` | Phase 1 |
| Queues: `High_Priority_Cases`, `Medium_Priority_Cases`, `Low_Priority_Cases` (Case) | `queues/` | Phase 1 |
| Validation rule `Account.Customer_Tier_Required` | `objects/Account/validationRules/` | Phase 1 |
| Validation rule `Case.Reason_Required_To_Close` | `objects/Case/validationRules/` | Phase 1 |
| Validation rule `Contact.Email_Or_Phone_Required` | `objects/Contact/validationRules/` | Phase 1 |
| Permission set `VSG_Service_Agent` | `permissionsets/` | Phase 1 |
| Sample accounts (one per tier) and contacts | `data/` | Phase 1 |

## 4. Requirements and acceptance criteria

### R1. Premium email-to-case
- An Email-to-Case routing address exists that is shared only with High tier customers.
- Emails to it create a Case with Origin = Email in the **High Priority Cases** queue.
- **Done when:** an email from a High tier contact creates a case in that queue.

### R2. Priority queues on creation
- Every new Case is assigned to the High, Medium, or Low Priority queue based on its Account's `Customer_Tier__c`.
- Case Priority matches the tier.
- Use a Case Assignment Rule (`assignmentRules/Case.assignmentRules-meta.xml`) set as active, or a record-triggered Flow if the rule can't read the account tier.
- **Done when:** a case on each tier lands in the right queue with the right priority.

### R3. SLAs and escalation

| Tier | First Response milestone | Resolution milestone (escalate if not resolved) |
| --- | --- | --- |
| High | 10 min | 60 min |
| Medium | 30 min | 120 min |
| Low | 120 min | 240 min |

- Enable Entitlement Management. Create Milestone Types `First_Response` and `Resolution`.
- Create 3 Entitlement Processes (`VSG_High_SLA`, `VSG_Medium_SLA`, `VSG_Low_SLA`) with those milestones.
- **Violation actions on Resolution:** set Case `IsEscalated` = true, and create a Task assigned to the **Account Owner** saying the case breached its SLA. Use whatever milestone action type the org supports (Flow-based if available, otherwise workflow task and field update actions).
- **First Response completes** when Case Status changes from New to Working. Build an auto-complete Flow for this.
- **Entitlement attachment:** each Account gets an Entitlement record tied to its tier's process. A record-triggered Flow on Case create looks up the Account's active Entitlement and sets `EntitlementId`. Email-to-Case does not do this on its own.
- **Demo mode:** document how to temporarily shorten timers to 1 to 2 minutes so violations show live.
- **Done when:** an untouched case passes its Resolution time, becomes Escalated, and a Task appears for the account owner.

### R4. SLAs visible on Case and Account
- Case Lightning record page includes the **Milestones** (Milestone Tracker) component and the Entitlement field.
- Account record page shows `Customer_Tier__c` and the **Entitlements** related list.
- Store Lightning pages in `flexipages/` and activate them as org default for the app.

### R5. Knowledge management
- Enable Lightning Knowledge. Record types: FAQ, Article, Best Practice.
- Articles are visible in the **Internal App** channel only (not customer, partner, or public).
- Add the Knowledge component to the Case record page.
- Load the sample knowledge articles from the instructor (Matt will provide them), then publish.
- **Done when:** an agent on a case can search and open an article from the case page.

### R6. Collaboration space
- A **private** Chatter group, `VSG Service Team`, with only service reps and field techs as members.
- **Done when:** a user outside the team can't see the group's posts.

### R7. Mobile app
- Field techs can use the Salesforce mobile app to view and update Cases, see Account and Contact details, and use Chatter.
- Build compact layouts for Case, Account, and Contact; configure mobile navigation; create a `VSG_Field_Technician` permission set.
- **Done when:** the case flow works in the mobile app or Salesforce mobile preview.

### R8. Data validations
- The 3 rules in section 3. Each blocks bad data with a clear error message.
- Optional bonus: a Duplicate Rule on Account or Contact.

### R9. Support Performance dashboard
- At least 2 reports, for example: Open Cases by Priority and Owner, Cases Closed per Agent (this week), Average Case Age by Priority.
- Dashboard `Support Performance` in a shared folder `VSG Service Dashboards`.

### R10. Entitlement Compliance dashboard
- At least 2 reports on the **Cases with Milestones** report type, for example: Milestones Met vs Violated by Tier, Escalated Cases by Tier, Average Time to First Response.
- Dashboard `Entitlement Compliance` in the same folder.
- Seed enough sample cases (met and violated) that the charts tell a story.

### R11. Agentforce
- **Required:** configure and demo the out-of-the-box **Agentforce FAQ Agent** (Agentforce Service Agent) answering from our Knowledge articles.
- **Optional:** more out-of-the-box features (Work Summaries, Service Replies, Case Classification) or a custom agent that fits our design.
- Write `docs/ai-recommendations.md`: 3 or more places AI agents add value in our process, with the expected business benefit of each.
- Note: Agentforce availability depends on the DE org type. If it isn't available, say so before going further.

## 5. Build order

1. Deploy section 3 metadata, assign `VSG_Service_Agent`, load sample High/Medium/Low accounts and contacts from `data/`.
2. R2 assignment, then R1 Email-to-Case.
3. R3 entitlements and milestones, then R4 page layouts.
4. R5 Knowledge and R6 Chatter group.
5. R7 mobile.
6. R9 and R10 reports and dashboards, with seeded cases.
7. R11 Agentforce and the AI recommendations doc.
8. Final pass: every requirement has a passing test-plan row and a Config Log entry; write `docs/demo-script.md` walking one High tier customer from email to SLA to dashboard.

## 6. Useful commands (run from `matt/`)

```bash
sf org login web --alias vsg --set-default
sf project deploy start --source-dir force-app --dry-run
sf project deploy start --source-dir force-app
sf project retrieve start --metadata "<Type>:<Name>"
sf org assign permset --name VSG_Service_Agent
sf data import tree --plan data/sample-plan.json
sf org open
```
