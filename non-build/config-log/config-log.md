# Config Log

Every change to the team org gets a row, whether it was deployed from this repo or clicked in Setup. Whoever tests the change fills in **Reviewed By**. This matches the layout on slide 17 of the Cognizant kickoff deck, and we can export it to a spreadsheet for the presentation.

| Component Type | Component or Record Name | Brief Explanation of Change | Changed By | Changed On | Reviewed By |
| --- | --- | --- | --- | --- | --- |
| Account Records | Acme Corp, Summit Freight, Northwind Logistics, Brightline Health, Cedar Manufacturing, Pinecrest Dental | Created six sample customers with Customer Priority set (2 High, 3 Medium, 1 Low). Names follow the demo cast, with Pinecrest Dental added as the Low customer. | Brenden Vollmer | 2026-11-03 | |
| Contact Records | Dana Reyes, Marcus Hale, Priya Nair, Tom Okafor, Elena Vasquez, Sam Whitlock | Created one contact per sample account. Dana Reyes and Sam Whitlock have real test emails so Email-to-Case can match the sender; the other four have no email yet. | Brenden Vollmer | 2026-11-03 | |
| Queue | High Priority Cases | Created Case queue for High priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Queue | Medium Priority Cases | Created Case queue for Medium priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Queue | Low Priority Cases | Created Case queue for Low priority customers. Member: Brenden Vollmer. | Brenden Vollmer | 2026-11-03 | |
| Picklist Value | Case Origin: Email - Premium | Added value so cases from the premium address can be identified, routed, and reported on. | Brenden Vollmer | 2026-11-03 | |
| Org Setting | Email-to-Case | Enabled Email-to-Case and On-Demand Service. Email threading tokens were switched on with it. | Brenden Vollmer | 2026-11-03 | |
| Routing Address | Premium Support | Created and verified premium address. Sets Priority High, Origin Email - Premium, and Owner High Priority Cases. Accept Email From is limited to brendenjvollmer@gmail.com for testing. | Brenden Vollmer | 2026-11-03 | |
| Case Assignment Rule | VSG Case Routing | Created and activated, replacing Standard. Entry 1 sends Email - Premium cases to the High queue. Entries 2 to 4 route by Account Customer Priority to the High, Medium, and Low queues. | Brenden Vollmer | 2026-11-04 | |
| Page Layout | Case Layout | Case Assignment Checkbox set to show on the edit page and be selected by default, so hand-created cases run the assignment rule. | Brenden Vollmer | 2026-11-04 | |
| Case Assignment Rule | VSG Case Routing | Added entry 5 with no criteria, sending any case that matches nothing above it, such as an unknown sender, to the Low queue. | Brenden Vollmer | 2026-11-04 | |
| Routing Address | General Support | Created and verified general address for all customers. Sets Priority Low and Origin Email, accepts any sender, and leaves the queue to VSG Case Routing. | Brenden Vollmer | 2026-11-04 | |
| Org Setting | Entitlement Settings | Enabled Entitlement Management. Versioning and Simplified SLA Setup left off. | Bridger Wierson | 2026-11-04 | |
| Custom Field | Account.Customer_Tier__c | Created picklist (High, Medium, Low), visible to all profiles and added to all Account layouts. | Bridger Wierson | 2026-11-04 | |
| Account Records | All six sample accounts | Set Customer Tier to match Customer Priority: Acme Corp and Summit Freight High; Brightline Health, Cedar Manufacturing, and Northwind Logistics Medium; Pinecrest Dental Low. | Bridger Wierson | 2026-11-04 | |
| Milestone | First Response | Created milestone type, no recurrence. | Bridger Wierson | 2026-11-04 | |
| Milestone | Resolution/Escalation | Created milestone type, no recurrence. | Bridger Wierson | 2026-11-04 | |
| Entitlement Process | High Tier SLA | Created and activated. Enters on case created date, exits when closed, 24/7 hours. First Response 10 min, Resolution/Escalation 60 min. | Bridger Wierson | 2026-11-04 | |
| Entitlement Process | Medium Tier SLA | Created and activated. Same settings. First Response 30 min, Resolution/Escalation 120 min. | Bridger Wierson | 2026-11-04 | |
| Entitlement Process | Low Tier SLA | Created and activated. Same settings. First Response 120 min, Resolution/Escalation 240 min. | Bridger Wierson | 2026-11-04 | |
| Field Update | Set Case Escalated | Sets Case Escalated = True. Attached as a 0-minute violation action on Resolution/Escalation in all three entitlement processes. | Bridger Wierson | 2026-11-04 | |
| Entitlement Records | Acme Corp – High SLA, Summit Freight – High SLA, Brightline Health – Medium SLA, Cedar Manufacturing – Medium SLA, Northwind Logistics – Medium SLA, Pinecrest Dental – Low SLA | Created one active entitlement per account, matched to its tier's entitlement process (SLA Policy), 24/7 hours, no end date. | Bridger Wierson | 2026-11-04 | |
| Field-Level Security | Case.Entitlement Name | Made visible to all profiles so Flow Builder and users can see it. | Bridger Wierson | 2026-11-04 | |
| Flow | Case – Set Entitlement | Record-triggered (Case created, before save). Finds the account's active entitlement and sets EntitlementId. Fixed a leading space in the AccountId filter found in debug. Activated. | Bridger Wierson | 2026-11-04 | |
| Flow | Case – Complete First Response | Record-triggered (Case updated). When owner changes from a queue to a user, sets CompletionDate on the open First Response case milestone. Activated. | Bridger Wierson | 2026-11-04 | |
| Flow | Case – Escalation Task to Account Owner | Record-triggered (Case updated to Escalated = True). Creates a High priority Task "SLA Violated – Case [number]" for the account owner, related to the case. Activated. | Bridger Wierson | 2026-11-04 | |
| Lightning Record Page | Case Record Page | Added Milestones component to the right sidebar. Activated as org default. | Bridger Wierson | 2026-11-04 | |
| Page Layout | Case Layout, Case (Support) Layout | Added Entitlement Name to Case Information. | Bridger Wierson | 2026-11-04 | |
| Page Layout | Account Layout | Added Entitlements related list. | Bridger Wierson | 2026-11-04 | |
| Permission Set | Entitlement Access | Created with Read on Entitlements and Read on Case.Entitlement Name. Assigned to team and demo users. | Bridger Wierson | 2026-11-04 | |
| User Setting | Bridger Wierson | Enabled Knowledge User. | Bridger Wierson | 2026-11-04 | |
| Org Setting | Knowledge Settings | Enabled Lightning Knowledge, English, single language. Left the Classic-only "create article from case" option off. | Bridger Wierson | 2026-11-04 | |
| Custom Field | Knowledge.Details__c | Created rich text body field (32,768 chars), visible to all profiles, on all layouts. | Bridger Wierson | 2026-11-04 | |
| Record Type | Knowledge: FAQ, Article, Best Practice | Created three Knowledge record types using Knowledge Layout. | Bridger Wierson | 2026-11-04 | |
| Permission Set | Knowledge Author | Created with View Knowledge, Manage Articles, publish permissions, and full Knowledge object access. Assigned to admin and manager users. | Bridger Wierson | 2026-11-04 | |
| Permission Set | Knowledge Reader | Created with Allow View Knowledge and Read on Knowledge. Assigned to rep and field tech users. | Bridger Wierson | 2026-11-04 | |
| Knowledge Articles | Six sample articles (2 FAQ, 2 Article, 2 Best Practice) | Created and published, Visible in Internal App only: camera offline, portal password reset, priority and response times by tier, when to dispatch a field tech, writing a first response, closing a case correctly. | Bridger Wierson | 2026-11-04 | |
| Lightning Record Page | Case Record Page | Added Knowledge component under Milestones, searching on case Subject. | Bridger Wierson | 2026-11-04 | |
| Org Setting | Einstein / Agentforce | Turned on Einstein and Agentforce. Agentforce Data Library not available because the org has no Data Cloud. | Bridger Wierson | 2026-11-05 | |
| Flow | Search VSG Knowledge | Autolaunched flow. Input `question`, output `articlesText`. Gets all published Knowledge__kav articles and returns their Title, Summary, and Details as text. Replaces the Data Library for grounding the FAQ agent. Activated. | Bridger Wierson | 2026-11-05 | |
| Agent Action | Search VSG Knowledge | Created agent action from the Search VSG Knowledge flow, with input and output descriptions. | Bridger Wierson | 2026-11-05 | |
| Agent | VSG FAQ Agent | Created from the Agentforce Service Agent template in the new Agentforce Builder, with a new agent user. | Bridger Wierson | 2026-11-05 | |
| Agent Subagent | General FAQ | Kept from the Asset Library template. Replaced Answer Questions with Knowledge (needs Data Cloud) with the Search VSG Knowledge action and added instructions to answer only from articles. Removed the other template subagents. | Bridger Wierson | 2026-11-05 | |
| Permission Set Assignment | VSG FAQ Agent user | Assigned Knowledge Reader. | Bridger Wierson | 2026-11-05 | |
| Chatter Group | Support & Field Ops | Created private group (no customers) for reps and field techs. Added team and demo users as members. | Bridger Wierson | 2026-11-12 | |
| Org Setting | Login Access Policies | Enabled Administrators Can Log in as Any User for testing and the demo. | Bridger Wierson | 2026-11-12 | |
| Permission Set | Field Technician | Created with Read/Edit on Cases, Read on Accounts, Contacts, Entitlements, and Knowledge, plus Allow View Knowledge. Assigned to the field tech user. | Bridger Wierson | 2026-11-12 | |
| Compact Layout | Case Mobile, Account Mobile, Contact Mobile | Created and set as primary compact layouts for the phone. | Bridger Wierson | 2026-11-12 | |
| Quick Action | Case.Update_Status | Created Update a Record action with Status, Priority, and Case Reason. | Bridger Wierson | 2026-11-12 | |
| Page Layout | Case Layout, Case (Support) Layout | Overrode predefined mobile and Lightning actions. Added Update Status, Post, and Close Case. | Bridger Wierson | 2026-11-12 | |
| Lightning Record Page | Case Record Page – Phone | Cloned Case Record Page, removed Knowledge for phone, activated as org default for Phone only. Desktop keeps Case Record Page. | Bridger Wierson | 2026-11-12 | |
| Mobile Navigation | Salesforce Navigation | Set mobile menu items for field techs. | Bridger Wierson | 2026-11-12 | |
| Custom Field | Account.Customer_Tier__c | Field had been deleted. Undeleted it, renamed the API name from Customer_Tier_del__c back to Customer_Tier__c, and reset field-level security. | Bridger Wierson | 2026-11-12 | |
| Validation Rule | Account.Customer_Tier_Required | Blocks saving an account without a Customer Tier. | Bridger Wierson | 2026-11-12 | |
| Validation Rule | Case.Reason_Required_To_Close | Blocks closing a case without a Case Reason. | Bridger Wierson | 2026-11-12 | |
| Validation Rule | Contact.Email_Or_Phone_Required | Blocks saving a contact with no email, phone, or mobile. | Bridger Wierson | 2026-11-12 | |
| Org Setting | Support Settings | Enabled Show Closed Statuses in Case Status Field. | Bridger Wierson | 2026-11-12 | |
| Matching Rule | Account and Contact matching rules | Activated matching rules for duplicate detection. | Bridger Wierson | 2026-11-12 | |
| Duplicate Rule | Account and Contact duplicate rules | Created and activated. Allow with alert on create and edit, report on create. | Bridger Wierson | 2026-11-12 | |
| Flow | Case – Complete Milestones on Close | Record-triggered (Case updated to Closed). Sets CompletionDate on all open case milestones. Activated. | Bridger Wierson | 2026-11-12 | |
| Case Records | 12 seed cases (00001039 to 00001050) | Created across all six accounts and Email, Phone, and Web origins. Some closed with a Case Reason, some reassigned to reps, and some left open to violate their SLA for the compliance dashboard. | Bridger Wierson | 2026-11-12 | |
| Report Folder | VSG Support Reports | Created and shared with the manager and team. | Bridger Wierson | 2026-11-12 | |
| Report | Open Cases by Owner, Cases by Origin, Cases Closed by Rep – Last 30 Days, Average Case Age by Tier | Created on the Cases report type for the Support Performance dashboard. | Bridger Wierson | 2026-11-12 | |
| Report | Milestones Met vs Violated, Cases Violated or At Risk, First Response Actual vs Target | Created on the Cases with Milestones report type for the Entitlement Compliance dashboard. | Bridger Wierson | 2026-11-12 | |
| Dashboard Folder | VSG Dashboards | Created and shared with the manager and team. | Bridger Wierson | 2026-11-12 | |
| Dashboard | Support Performance | Created with the four support reports. | Bridger Wierson | 2026-11-12 | |
| Dashboard | Entitlement Compliance | Created with the three milestone reports. | Bridger Wierson | 2026-11-12 | |
| Custom Object | Subscription__c | Created for VSG Case Assist. Account lookup, Module picklist (Core, Advanced Threat Reports, Endpoint), Seats, Start Date, End Date, and Status formula (Active or Expired). | Matt True | 2026-11-16 | |
| Custom Object | Release__c | Created for VSG Case Assist. Version as record name, Ship Date, Change Notes. | Matt True | 2026-11-16 | |
| Custom Object | Known_Issue__c | Created for VSG Case Assist. Issue Number as record name, Summary, Keywords (text, so Flows can filter on it), Workaround, Status (Open, Resolved), Fix ETA, Release lookup. | Matt True | 2026-11-16 | |
| Custom Tab | Releases, Known Issues | Created so the records can be opened from the App Launcher. | Matt True | 2026-11-16 | |
| Permission Set | VSG Service Agent | Created with Read, Create, and Edit on Subscription, Release, and Known Issue, read access on all their fields, and the Releases and Known Issues tabs visible. Assigned to Matt True. | Matt True | 2026-11-16 | |
| Flow | Get Customer Subscriptions | Autolaunched. Input `caseId`, output `summary`. Gets the case, then its account's subscriptions, and returns one line per module with status, end date, and seats. Activated. | Matt True | 2026-11-16 | |
| Flow | Find Known Issues | Autolaunched. Input `keyword`, output `result`. Returns open known issues whose Keywords contain the keyword, with workaround and fix date. Activated. | Matt True | 2026-11-16 | |
| Flow | Get Recent Releases | Autolaunched. Output `result`: releases shipped in the window with change notes. V2 added input `daysBack` (default 14), because agent actions need at least one input. V2 activated. | Matt True | 2026-11-16 | |
| Agent Action | Get Customer Subscriptions, Find Known Issues, Get Recent Releases | Created agent actions from the three Flows, with input and output descriptions. | Matt True | 2026-11-16 | |
| Agent | VSG Case Assist | Created internal agent for reps in the new Agentforce Builder. Version 1 committed. | Matt True | 2026-11-16 | |
| Agent Subagent | What They Bought | Answers questions about a customer's modules, seats, and expired subscriptions using Get Customer Subscriptions. Sends renewals to the account owner and never suggests upgrades. | Matt True | 2026-11-16 | |
| Agent Subagent | Known Issues and Releases | Answers "is this a known issue?" using Get Recent Releases, then Find Known Issues. Gives the workaround and fix date, or suggests escalating. | Matt True | 2026-11-16 | |
| Subscription Records | Northwind Logistics (2), Acme Corp (1) | Northwind: Advanced Threat Reports ended 11/13/2026 (Expired) and Core active to 11/13/2027. Acme: Core active. Demo data for Case Assist. | Matt True | 2026-11-16 | |
| Release Records | v3.2.1 | Shipped 11/16/2026. Camera firmware update that changed how cameras reconnect after losing power. Demo data. | Matt True | 2026-11-16 | |
| Known Issue Records | P-14 | Cameras stay offline after a power outage since v3.2.1. Workaround: unplug for 30 seconds. Fix ETA 11/20/2026. Demo data. | Matt True | 2026-11-16 | |
| Case Records | Northwind Logistics: Threat Reports tab is missing | Created as the Case Assist demo case for What They Bought. | Matt True | 2026-11-16 | |
