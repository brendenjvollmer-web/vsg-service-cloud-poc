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
| Milestone Type | First Response, Resolution/Escalation | Created the two milestones used by all three SLA processes. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Entitlement Process | High Tier SLA | Created and activated. 24/7 hours, starts at case creation, exits when the case closes. First Response 10 min, Resolution/Escalation 60 min with Set Case Escalated on violation. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Entitlement Process | Medium Tier SLA | Created and activated. First Response 30 min, Resolution/Escalation 120 min with Set Case Escalated on violation. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Entitlement Process | Low Tier SLA | Created and activated. First Response 120 min, Resolution/Escalation 240 min with Set Case Escalated on violation. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Field Update | Set Case Escalated | Sets Case Escalated (`IsEscalated`) to true. Runs when a Resolution/Escalation milestone is violated. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Custom Field | Account: Customer Tier (`Customer_Tier__c`) | Created High/Medium/Low picklist and added it to all four Account layouts. Duplicates Customer Priority (`CustomerPriority__c`), which routing uses. Nothing reads this field. See section 3 notes. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Entitlement Records | Acme Corp, Summit Freight (High SLA); Brightline Health, Cedar Manufacturing, Northwind Logistics (Medium SLA); Pinecrest Dental (Low SLA) | Created one active entitlement per sample account on the matching tier process. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Field-Level Security | Case: Entitlement | Made the Case Entitlement field visible and editable on every profile. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Flow | Case – Set Entitlement | Before-save on Case create. Finds the Account's active entitlement and sets it on the case, which starts the milestones (version 2 active). | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Flow | Case – Complete First Response | After-save on Case update. When the owner changes to a user (a rep takes the case from the queue), completes the open First Response milestone. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Flow | Case – Escalation Task to Account Owner | After-save on Case update. When a case becomes escalated, creates a High priority Task "SLA Violated – Case #" for the Account owner. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Lightning Page | Case Record Page | Created and set as org default. Includes the Milestones tracker and the Knowledge sidebar. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Page Layout | Case Layout (all four), Account Layout | Added the Entitlement field to Case layouts and the Entitlements related list to the Account Layout. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Permission Set | Entitlement Access | Read on Account and Entitlement, read-only Case Entitlement field. Assigned to Brenden, Matthew, Bridger, and Master Account. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Org Setting | Lightning Knowledge | Turned on Knowledge and Lightning Knowledge (can't be turned off). Created the default Knowledge article type and approval processes. Knowledge User turned on for Bridger. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Record Type | Knowledge: FAQ, Article, Best Practice | Created three article record types and added a Details rich text field. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Permission Set | Knowledge Author | Full article permissions (create, edit, publish, archive, translate). Assigned to Brenden, Matthew, Bridger, and Master Account. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Permission Set | Knowledge Reader | View Knowledge and read on Knowledge. Assigned to all five team users and later the agent user. | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Knowledge Articles | 000001000 to 000001005 | Published six internal articles: 2 FAQ (camera offline, portal password reset), 2 Article (response times by tier, dispatching a field technician), 2 Best Practice (first response, closing a case). | Bridger Wierson | 2026-11-04 | Brenden Vollmer |
| Flow | Search VSG Knowledge | Autolaunched flow that returns the title, summary, and details of every published article. The FAQ agent's grounding action (version 2 active). | Bridger Wierson | 2026-11-05 | Brenden Vollmer |
| Agent | VSG FAQ Agent | Agentforce Service Agent with a General FAQ subagent that runs Search VSG Knowledge before every answer and cites the article title. Created the EinsteinServiceAgent agent user and its permission sets. Active. | Bridger Wierson | 2026-11-05 | Brenden Vollmer |
