# Test Plan: VSG Service Cloud POC (Matt's build)

Result = Pass / Fail / Not run. Run each test as a user with the `VSG_Service_Agent` permission set.

| ID | Req | Test | Steps | Expected result | Result |
|---|---|---|---|---|---|
| T1 | R2 | Tier field exists | Open account **Summit Federal Credit Union** | Customer Tier shows **High**; picklist offers only High, Medium, Low | Not run |
| T2 | R2 | Queues exist | Cases tab, list view dropdown | **High Priority Cases**, **Medium Priority Cases**, **Low Priority Cases** list views are available | Not run |
| T3 | R8 | Account needs a tier | New Account, enter Name only, Save | Save is blocked; error under Customer Tier: "Select a Customer Tier..." | Not run |
| T4 | R8 | Case needs a reason to close | Open any case with blank Case Reason, set Status = Closed, Save | Save is blocked; error under Case Reason: "Select a Case Reason before closing this case." | Not run |
| T5 | R8 | Case closes with a reason | Same case, set Case Reason, Status = Closed, Save | Case saves as Closed | Not run |
| T6 | R8 | Contact needs email or phone | New Contact with Last Name and Account only, Save | Save is blocked: "Enter an Email or a Phone number..." | Not run |
| T7 | R8 | Contact saves with one method | New Contact with Last Name + Phone only, Save | Contact saves | Not run |
