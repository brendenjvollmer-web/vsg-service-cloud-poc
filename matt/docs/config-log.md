# Config Log: VSG Service Cloud POC (Matt's build)

Every change to the org, deployed or clicked in Setup, gets one row. Tested = Pending until verified in the org.

| # | Date | Use case | Object / area | Change | Type | How | Why | By | Tested |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-11-02 | Setup | Project | Created Salesforce DX project (`sfdx-project.json`, API 62.0) | Project | CLI | Keeps every change as versioned source we can deploy and show | Matt True (Claude Code) | N/A |
| 2 | 2026-11-02 | R2, R3 | Account | Field `Customer_Tier__c`: restricted picklist High / Medium / Low | Custom field | Deploy | Tier drives queue, priority, and SLA for every case | Matt True (Claude Code) | Pending |
| 3 | 2026-11-02 | R2 | Case queues | Queues `High_Priority_Cases`, `Medium_Priority_Cases`, `Low_Priority_Cases` (Case) | Queue | Deploy | One work pool per service level so no case goes unattended | Matt True (Claude Code) | Pending |
| 4 | 2026-11-02 | R8 | Account | Validation rule `Customer_Tier_Required` | Validation rule | Deploy | An account with no tier can't be routed or given an SLA | Matt True (Claude Code) | Pending |
| 5 | 2026-11-02 | R8 | Case | Validation rule `Reason_Required_To_Close` | Validation rule | Deploy | Closed cases always say why the customer called, for reporting | Matt True (Claude Code) | Pending |
| 6 | 2026-11-02 | R8 | Contact | Validation rule `Email_Or_Phone_Required` | Validation rule | Deploy | Agents must be able to reach the customer within the SLA | Matt True (Claude Code) | Pending |
| 7 | 2026-11-02 | All | Security | Permission set `VSG_Service_Agent`: read/create/edit Account, Contact, Case; read/edit `Customer_Tier__c` | Permission set | Deploy | Grants access without editing profiles | Matt True (Claude Code) | Pending |
| 8 | 2026-11-02 | All | Data | Sample data: 3 accounts (one per tier), 6 contacts | Data | CLI (`sf data import tree`) | Gives each tier a customer to demo with | Matt True (Claude Code) | Pending |
