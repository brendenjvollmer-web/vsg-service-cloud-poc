# VSG Service Cloud POC

Our BMIS 372 final project: a Salesforce Service Cloud proof of concept (POC) for **Vanguard Security Group (VSG)**, pitched to **Cognizant**.

This repo is where we share project files: requirement notes, the Config Log, demo scripts, AI agent plans, and Salesforce metadata as we build.

---

## What we're building

VSG is a fast-growing subscription software company. Its customer service process didn't keep up with growth. Our POC shows how Service Cloud fixes that:

| # | Requirement | Status |
|---|---|---|
| 1 | Customer tiers, High / Medium / Low case queues | Not started |
| 2 | Case routing to the right queue on creation | Not started |
| 3 | SLAs (entitlements and milestones): High 10/60 min, Medium 30/120, Low 120/240; escalation creates a task for the account owner | Not started |
| 4 | Email-to-Case: premium-only address that sends cases to the High queue | Not started |
| 5 | SLAs visible on Case and Account record pages | Not started |
| 6 | Knowledge: internal articles and FAQs reachable from the case page | Not started |
| 7 | Private Chatter group for service reps and field techs | Not started |
| 8 | Mobile: field techs view and update cases | Not started |
| 9 | 3 data validation rules | Not started |
| 10 | Dashboards: Support Performance and Entitlement Compliance (2+ reports each) | Not started |
| 11 | AI: the out-of-the-box Agentforce FAQ Agent (required) | Not started |
| 12 | AI: our custom agent, VSG Case Assist | Not started |

Update the **Status** column as things get done (Not started → In progress → Done → Tested).

**Grading:** 40% demo of the requirements · 40% why our solution is best · 20% AI recommendations.

---

## Suggested folders

Git doesn't store empty folders, so these appear as soon as someone adds a file to them. Use them as a guide; rename if something fits better.

| Folder | What goes in it |
|---|---|
| `docs/` | Requirement notes, the assignment brief, Cognizant kickoff notes |
| `config-log/` | The Config Log (every setup change we make) |
| `ai/` | Agent ideas, shortlists, ROI framework, agent instructions |
| `demo/` | Presentation run order, demo scripts, screenshots, backup recordings |
| `salesforce/` | Salesforce metadata (Flows, layouts, agent files) once we start pulling them from the org |

---

## How to add files (no command line needed)

1. Open this repo on github.com.
2. Click **Add file → Upload files**.
3. **Drag whole folders** from your computer onto the page (works in Chrome and Edge).
4. At the bottom, write a short note in the commit message box describing what you added, e.g. `Add Config Log template`.
5. Click **Commit changes**.

To edit a file in the browser, open it and click the **pencil icon**.

**Prefer an app?** GitHub Desktop (desktop.github.com) lets you clone the repo to a folder on your computer. Drop files in that folder, then click **Commit** and **Push**.

---

## Team rules

- **Pull before you work.** In GitHub Desktop, click **Fetch origin / Pull** first so you don't overwrite someone's changes.
- **One person edits a file at a time.** Office files (`.docx`, `.xlsx`, `.pptx`) can't be merged. If two people change one at the same time, someone's work is lost. Say so in the group chat before editing a shared document.
- **Every Salesforce setup change gets a Config Log row:** Component Type · Component or Record Name · Brief Explanation of Change · Changed By · Changed On · Reviewed By.
- **Never commit passwords, security tokens, or login files.** That includes Salesforce `.sf/` and `.sfdx/` folders and any `.env` file.

---

## Team

| Name | Role this sprint (rotates: PM, BA, IC, QA) |
|---|---|
| Brenden Vollmer | |
| | |
| | |
| | |
| | |
