# VSG Service Cloud POC

Our BMIS 372 final project: a Salesforce Service Cloud proof of concept (POC) for **Vanguard Security Group (VSG)**, pitched to **Cognizant**.

This repo is where we share project files: requirement notes, the Config Log, demo scripts, AI agent plans, and Salesforce metadata as we build.

**Start here:** [Build Sections](docs/build-sections.md) splits the build into nine sections with sizes, dependencies, and build order. The [Project Overview](docs/Project_Overview.md) is the technical reference (SLAs, case lifecycle, CLI setup).

**Grading:** 40% demo of the requirements · 40% why our solution is best · 20% AI recommendations.

---

## Status by section

Update the **Status** column as things get done (Not started → In progress → Done → Tested), and put your name in **Owner** when you take a section.

| # | Section | Size | Depends on | Owner | Status |
|---|---|---|---|---|---|
| 1 | [Foundation](sections/01-foundation) | S | Nothing | | In progress |
| 2 | [Email-to-Case and routing](sections/02-email-to-case-routing) | M | 1 | | In progress |
| 3 | [SLAs and escalation](sections/03-slas-escalation) | L | 1, 2 | | Not started |
| 4 | [Knowledge](sections/04-knowledge) | M | Nothing | | Not started |
| 5 | [Agentforce FAQ agent](sections/05-agentforce-faq-agent) (custom agents as stretch) | M | 4 | | Not started |
| 6 | [Collaboration](sections/06-collaboration) | S | 1 | | Not started |
| 7 | [Mobile](sections/07-mobile) | M | 3, 4 | | Not started |
| 8 | [Data validation](sections/08-data-validation) | S | 1 | | In progress |
| 9 | [Reports and dashboards](sections/09-reports-dashboards) | M | 3 | | Not started |

| Non-build work | Owner | Status |
|---|---|---|
| [Config log](non-build/config-log/config-log.md) | | Not started |
| [AI opportunities](non-build/ai-opportunities) | | In progress |
| [Data quality recommendations](non-build/data-quality) | | Not started |
| [Deck](non-build/deck) | | Not started |
| [Demo script](non-build/demo-script) | | Not started |
| [Testing](non-build/testing) | | Not started |

---

## Folders

| Folder | What goes in it |
|---|---|
| `docs/` | Build Sections, Project Overview, the assignment brief, Cognizant kickoff notes |
| `sections/` | One folder per build section: its checklist, notes, and screenshots |
| `non-build/` | Config Log, AI opportunities, data quality write-up, deck, demo script, testing, weekly status reports |
| `force-app/` | Salesforce metadata (Flows, layouts, agent files) pulled from the org with the Salesforce CLI |
| `scripts/` | [Config Log sync and status report](scripts/README.md), which read the org's Setup Audit Trail |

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
- **Every Salesforce setup change gets a [Config Log](non-build/config-log/config-log.md) row:** Component Type · Component or Record Name · Brief Explanation of Change · Changed By · Changed On · Reviewed By.
- **Never commit passwords, security tokens, or login files.** That includes Salesforce `.sf/` and `.sfdx/` folders and any `.env` file.

---

## Team

Every role (PM, BA, IC, QA) needs to be covered; one person can cover more than one.

| Name | Sections | Non-build work | Roles covered |
|---|---|---|---|
| Brenden Vollmer | | | |
| Matt True | | | |
| | | | |
| | | | |
| | | | |
