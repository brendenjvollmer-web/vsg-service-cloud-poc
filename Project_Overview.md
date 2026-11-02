🛡️ VSG Service Cloud POC
BMIS 372 Final Project · Salesforce Service Cloud proof of concept for Vanguard Security Group

Salesforce Agentforce Salesforce CLI VS Code Status

📖 Overview
Our team acts as a Systems Integrator pitching Vanguard Security Group (VSG), a growing subscription security-software company, on Salesforce Service Cloud. We build a working proof of concept in a team Developer Edition org, log every change in a Config Log, and demo it live.

Important

The demo is graded on three things: showing the mandatory requirements working (40%), explaining why our solution is best (40%), and our AI recommendations (20%).

📑 Contents
Grading
Team roles
Key requirements
Case lifecycle
Data validations
Build plan
Repo layout
Tools
Getting started
Everyday workflow
Enabled by hand in Setup
🎯 Grading
Weight	What we're judged on
40%	Demoing the mandatory requirements live in Salesforce
40%	Explaining why our solution is the best
20%	Recommendations for AI (Agentforce) in the solution
👥 Team roles
Everyone rotates through each role during the project.

Role	Responsibility	Owner
Project Manager (PM)	Scope, milestones, keeps the team on track	TBD
Business Analyst (BA)	Documents requirements, expands use cases into user stories	TBD
Implementation Consultant (IC)	Configures Salesforce, updates the Config Log	TBD
Quality Assurance (QA)	Tests the org, logs and escalates bugs	TBD
✅ Key requirements
Legend: 🟢 Done · 🟡 In progress · ⚪ Not started

#	Requirement	Salesforce solution	Status
1	Premium customers email a private address that creates a case	Email-to-Case routing address shared only with High tier customers	⚪
2	Cases go to a High, Medium, or Low Priority queue on creation	Customer Tier field on Account, 3 Case queues, Assignment Rule or Flow	🟡
3	SLAs with escalation and a Task for the account owner	3 Entitlement Processes with First Response and Resolution milestones	⚪
4	SLAs visible on Case and Account	Milestone Tracker on Case page, Entitlements list on Account	⚪
5	Internal Knowledge base reachable from the Case page	Lightning Knowledge, Internal App channel, Knowledge component on Case	⚪
6	Private collaboration space for reps and field techs	Private Chatter group	⚪
7	Field techs work cases and collaborate on mobile	Salesforce mobile app, permission set, compact layouts	⚪
8	Recommend 3 data validations	Validation rules on Account, Case, and Contact	🟡
9	Support Performance dashboard (2+ reports)	Open cases by priority and owner, cases closed per agent	⚪
10	Entitlement Compliance dashboard (2+ reports)	Milestones met vs violated, escalations by tier	⚪
11	Agentforce FAQ Agent demo and AI recommendations	Agentforce Service Agent grounded in Knowledge articles	⚪
⏱️ Service level agreements
Customer tier	First response	Escalate if unresolved	On escalation
🔴 High	10 min	60 min	Task created for account owner
🟠 Medium	30 min	120 min	Task created for account owner
🔵 Low	120 min	240 min	Task created for account owner
Note

"First response" is the First Response milestone. We complete it when the case Status changes to Working.

Warning

Email-to-Case does not attach an entitlement on its own. A record-triggered Flow looks up the account's entitlement and adds it to each new case.

🔄 Case lifecycle
High
Medium
Low
Yes
No
Customer emailor new case
AccountCustomer Tier
High Priorityqueue
Medium Priorityqueue
Low Priorityqueue
Entitlement processstarts SLA timers
Resolvedin time?
Case closed
Escalated + Taskfor account owner
🧹 Data validations
Object	Rule	What it blocks	Why
Account	Customer_Tier_Required	Saving without a Customer Tier	No tier means no correct SLA
Case	Reason_Required_To_Close	Closing without a Case Reason	Keeps contact-reason reporting accurate
Contact	Email_Or_Phone_Required	Saving with no email or phone	Agents can always reach the customer
🗺️ Build plan
Phase	Focus	Key work
0	Setup	Team DE org (PM's email, username like firstname.lastname@bmisfinalproject.edu), tools installed, repo cloned, org authorized
1	Analysis	Assign roles, user stories with acceptance criteria, demo users and sample accounts
2	Case intake and routing	Customer Tier field, 3 queues, assignment rule or Flow, Email-to-Case
3	SLAs and escalation	Entitlement processes, violation actions, entitlement Flow, Milestone Tracker
4	Knowledge and collaboration	Lightning Knowledge, record types, sample articles, private Chatter group
5	Mobile and data quality	Field Technician permission set, compact layouts, validation rules
6	Reports and dashboards	4+ reports, 2 dashboards, sample cases that tell a story
7	AI	Agentforce FAQ Agent, 2 to 3 more AI opportunities with business benefits
8	QA and demo prep	Run the test plan, finish the Config Log, script the demo, build the pitch deck
Tip

For the live demo, shorten the SLA timers to 1 to 2 minutes so violations and escalation Tasks appear while the audience watches.

📁 Repo layout
vsg-service-cloud-poc/
├── README.md                          This file
├── sfdx-project.json                  Salesforce project config
├── .forceignore                       Files the CLI skips
├── docs/
│   ├── config-log.md                  Every org change
│   └── test-plan.md                   QA acceptance tests
└── force-app/main/default/
    ├── objects/
    │   ├── Account/
    │   │   ├── fields/                Customer_Tier__c
    │   │   └── validationRules/       Customer_Tier_Required
    │   ├── Case/validationRules/      Reason_Required_To_Close
    │   └── Contact/validationRules/   Email_Or_Phone_Required
    ├── queues/                        High, Medium, Low Priority Cases
    ├── permissionsets/                VSG_Service_Agent
    ├── flows/                         Phases 2 and 3
    ├── entitlementProcesses/          Phase 3
    ├── flexipages/                    Lightning record pages
    ├── layouts/                       Page and compact layouts
    ├── reports/                       Phase 6
    └── dashboards/                    Phase 6
🧰 Tools
Tool	Use
Salesforce Developer Edition org	The POC and the live demo
Salesforce CLI	Log in, retrieve, and deploy metadata
VS Code + Salesforce Extension Pack	Edit metadata and run CLI commands
GitHub	Version history and team review via pull requests
AI assistant (Claude Code or Agentforce for Developers)	Drafts metadata, flows, Config Log entries, and test cases
🚀 Getting started
1. Install VS Code, the Salesforce Extension Pack, and the Salesforce CLI.

2. Clone the repo and open it in VS Code:

git clone https://github.com/brendenjvollmer-web/vsg-service-cloud-poc.git
cd vsg-service-cloud-poc
code .
3. Log in to the team org:

sf org login web --alias vsg --set-default
4. Deploy and give yourself access:

sf project deploy start --source-dir force-app
sf org assign permset --name VSG_Service_Agent
🔁 Everyday workflow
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
Important

Add a row to docs/config-log.md for every change, whether you deployed it from this repo or clicked it in Setup.

⚙️ Enabled by hand in Setup
These must be switched on before their metadata can deploy. Log each one in the Config Log.

 Email-to-Case (Setup › Email-to-Case)
 Entitlement Management (Setup › Entitlement Settings)
 Lightning Knowledge (Setup › Knowledge Settings)
 Agentforce (Setup › Agentforce Agents)
Built by the VSG POC team for BMIS 372