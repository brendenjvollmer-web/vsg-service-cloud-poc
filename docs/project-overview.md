<div align="center">

# 🛡️ VSG Service Cloud POC

**BMIS 372 Final Project · Salesforce Service Cloud proof of concept for Vanguard Security Group**

![Salesforce](https://img.shields.io/badge/Salesforce-Service%20Cloud-00A1E0?logo=salesforce&logoColor=white)
![Agentforce](https://img.shields.io/badge/AI-Agentforce-032D60?logo=salesforce&logoColor=white)
![Salesforce CLI](https://img.shields.io/badge/Salesforce%20CLI-sf-1798c1)
![VS Code](https://img.shields.io/badge/Editor-VS%20Code-007ACC?logo=visualstudiocode&logoColor=white)
![Status](https://img.shields.io/badge/Status-In%20progress-yellow)

</div>

---

## 📖 Overview

Our team acts as a **Systems Integrator** pitching **Vanguard Security Group (VSG)**, a growing subscription security-software company, on Salesforce Service Cloud. We build a working proof of concept in a team Developer Edition org, log every change in a Config Log, and demo it live.

> [!IMPORTANT]
> The demo is graded on three things: showing the mandatory requirements working (40%), explaining why our solution is best (40%), and our AI recommendations (20%).

## 📑 Contents

- [Grading](#-grading)
- [Team roles](#-team-roles)
- [Key requirements](#-key-requirements)
- [Case lifecycle](#-case-lifecycle)
- [Data validations](#-data-validations)
- [Build plan](#-build-plan)
- [Repo layout](#-repo-layout)
- [Tools](#-tools)
- [Getting started](#-getting-started)
- [Everyday workflow](#-everyday-workflow)
- [Enabled by hand in Setup](#-enabled-by-hand-in-setup)

---

## 🎯 Grading

| Weight  | What we're judged on                                  |
| :-----: | ----------------------------------------------------- |
| **40%** | Demoing the mandatory requirements live in Salesforce |
| **40%** | Explaining why our solution is the best               |
| **20%** | Recommendations for AI (Agentforce) in the solution   |

## 👥 Team roles

Every role needs to be covered; one person can cover more than one.

| Role                               | Responsibility                                              | Owner |
| ---------------------------------- | ----------------------------------------------------------- | ----- |
| **Project Manager (PM)**           | Scope, milestones, keeps the team on track                  | _TBD_ |
| **Business Analyst (BA)**          | Documents requirements, expands use cases into user stories | _TBD_ |
| **Implementation Consultant (IC)** | Configures Salesforce, updates the Config Log               | _TBD_ |
| **Quality Assurance (QA)**         | Tests the org, logs and escalates bugs                      | _TBD_ |

## ✅ Key requirements

Status lives in the [README](../README.md#status-by-section), tracked by build section.

|  #  | Requirement                                                   | Salesforce solution                                                    | Build section |
| :-: | ------------------------------------------------------------- | ---------------------------------------------------------------------- | :----: |
|  1  | Premium customers email a private address that creates a case | Email-to-Case routing address shared only with High tier customers     | [2](build-sections.md) |
|  2  | Cases go to a High, Medium, or Low Priority queue on creation | Customer Tier field on Account, 3 Case queues, Assignment Rule or Flow | [1, 2](build-sections.md) |
|  3  | SLAs with escalation and a Task for the account owner         | 3 Entitlement Processes with First Response and Resolution milestones  | [3](build-sections.md) |
|  4  | SLAs visible on Case and Account                              | Milestone Tracker on Case page, Entitlements list on Account           | [3](build-sections.md) |
|  5  | Internal Knowledge base reachable from the Case page          | Lightning Knowledge, Internal App channel, Knowledge component on Case | [4](build-sections.md) |
|  6  | Private collaboration space for reps and field techs          | Private Chatter group                                                  | [6](build-sections.md) |
|  7  | Field techs work cases and collaborate on mobile              | Salesforce mobile app, permission set, compact layouts                 | [7](build-sections.md) |
|  8  | Recommend 3 data validations                                  | Validation rules on Account, Case, and Contact                         | [8](build-sections.md) |
|  9  | Support Performance dashboard (2+ reports)                    | Open cases by priority and owner, cases closed per agent               | [9](build-sections.md) |
| 10  | Entitlement Compliance dashboard (2+ reports)                 | Milestones met vs violated, escalations by tier                        | [9](build-sections.md) |
| 11  | Agentforce FAQ Agent demo and AI recommendations              | Agentforce Service Agent grounded in Knowledge articles                | [5](build-sections.md) |

### ⏱️ Service level agreements

| Customer tier | First response | Escalate if unresolved | On escalation                  |
| ------------- | :------------: | :--------------------: | ------------------------------ |
| 🔴 **High**   |     10 min     |         60 min         | Task created for account owner |
| 🟠 **Medium** |     30 min     |        120 min         | Task created for account owner |
| 🔵 **Low**    |    120 min     |        240 min         | Task created for account owner |

> [!NOTE]
> "First response" is the First Response milestone. We complete it when the case Status changes to **Working**.
> [!WARNING]
> Email-to-Case does not attach an entitlement on its own. A record-triggered Flow looks up the account's entitlement and adds it to each new case.

## 🔄 Case lifecycle

```mermaid
flowchart LR
    A[Customer email<br/>or new case] --> B{Account<br/>Customer Tier}
    B -->|High| C[High Priority<br/>queue]
    B -->|Medium| D[Medium Priority<br/>queue]
    B -->|Low| E[Low Priority<br/>queue]
    C & D & E --> F[Entitlement process<br/>starts SLA timers]
    F --> G{Resolved<br/>in time?}
    G -->|Yes| H[Case closed]
    G -->|No| I[Escalated + Task<br/>for account owner]
```

## 🧹 Data validations

| Object  | Rule                       | What it blocks                 | Why                                     |
| ------- | -------------------------- | ------------------------------ | --------------------------------------- |
| Account | `Customer_Tier_Required`   | Saving without a Customer Tier | No tier means no correct SLA            |
| Case    | `Reason_Required_To_Close` | Closing without a Case Reason  | Keeps contact-reason reporting accurate |
| Contact | `Email_Or_Phone_Required`  | Saving with no email or phone  | Agents can always reach the customer    |

## 🗺️ Build plan

The build is split into nine sections. [Build Sections](build-sections.md) has what each one includes, its size, and what it depends on.

| Order | Sections |
| :---: | -------- |
| **1** | Foundation (1), then Email-to-Case and routing (2) and Knowledge (4) side by side |
| **2** | SLAs and escalation (3), started as early as possible since it's the longest |
| **3** | Reports and dashboards (9), with aged cases seeded days before the presentation |
| **Anytime after Foundation** | Collaboration (6), Data validation (8); Mobile (7) once the Case page is mostly done; FAQ agent (5) once Knowledge is published |

> [!TIP]
> For the live demo, shorten the SLA timers to 1 to 2 minutes so violations and escalation Tasks appear while the audience watches.

## 📁 Repo layout

```text
vsg-service-cloud-poc/
├── README.md                          Status by section, team rules
├── docs/
│   ├── build-sections.md              The build split and build order
│   └── project-overview.md            This file
├── sections/                          One folder per build section, each with a checklist
│   ├── 01-foundation/
│   ├── 02-email-to-case-routing/
│   ├── 03-slas-escalation/
│   ├── 04-knowledge/
│   ├── 05-agentforce-faq-agent/
│   ├── 06-collaboration/
│   ├── 07-mobile/
│   ├── 08-data-validation/
│   └── 09-reports-dashboards/
├── non-build/
│   ├── config-log/config-log.md       Every org change
│   ├── ai-opportunities/              AI Shortlist
│   ├── data-quality/
│   ├── deck/
│   ├── demo-script/
│   └── testing/                       How we test each section
│
│   Added once we pull metadata from the org:
├── sfdx-project.json                  Salesforce project config
├── .forceignore                       Files the CLI skips
└── force-app/main/default/
    ├── objects/
    │   ├── Account/
    │   │   ├── fields/                Customer_Tier__c
    │   │   └── validationRules/       Customer_Tier_Required
    │   ├── Case/validationRules/      Reason_Required_To_Close
    │   └── Contact/validationRules/   Email_Or_Phone_Required
    ├── queues/                        High, Medium, Low Priority Cases
    ├── permissionsets/                VSG_Service_Agent
    ├── flows/                         Sections 2 and 3
    ├── entitlementProcesses/          Section 3
    ├── flexipages/                    Lightning record pages
    ├── layouts/                       Page and compact layouts
    ├── reports/                       Section 9
    └── dashboards/                    Section 9
```

## 🧰 Tools

| Tool                                        | Use                                                        |
| ------------------------------------------- | ---------------------------------------------------------- |
| **Salesforce Developer Edition org**        | The POC and the live demo                                  |
| **Salesforce CLI**                          | Log in, retrieve, and deploy metadata                      |
| **VS Code** + **Salesforce Extension Pack** | Edit metadata and run CLI commands                         |
| **GitHub**                                  | Version history and team review via pull requests          |
| **AI assistant** (Claude Code)              | Drafts metadata, flows, Config Log entries, and test cases |

## 🚀 Getting started

**1. Install** [VS Code](https://code.visualstudio.com/), the [Salesforce Extension Pack](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode), and the [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).

**2. Clone** the repo and open it in VS Code:

```bash
git clone https://github.com/brendenjvollmer-web/vsg-service-cloud-poc.git
cd vsg-service-cloud-poc
code .
```

**3. Log in** to the team org:

```bash
sf org login web --alias vsg --set-default
```

**4. Deploy** and give yourself access:

```bash
sf project deploy start --source-dir force-app
sf org assign permset --name VSG_Service_Agent
```

## 🔁 Everyday workflow

```bash
# 1. Get your teammates' changes
git pull
# 2. Push your files to the org
sf project deploy start --source-dir force-app
# 3. Pull a change you made in Setup back into files
sf project retrieve start --metadata "CustomField:Account.Customer_Tier__c"
# 4. Save and share
git add .
git commit -m "Describe the change"
git push
```

> [!IMPORTANT]
> Add a row to [the Config Log](../non-build/config-log/config-log.md) for **every** change, whether you deployed it from this repo or clicked it in Setup.

## ⚙️ Enabled by hand in Setup

These must be switched on before their metadata can deploy. Log each one in the Config Log.

- [ ] **Email-to-Case** (Setup › Email-to-Case)
- [ ] **Entitlement Management** (Setup › Entitlement Settings)
- [ ] **Lightning Knowledge** (Setup › Knowledge Settings)
- [ ] **Agentforce** (Setup › Agentforce Agents)

---

<div align="center">

<sub>Built by the VSG POC team for BMIS 372</sub>

</div>
