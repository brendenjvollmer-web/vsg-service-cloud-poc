# VSG Case Assist (custom agent)

| Owner | Status |
| --- | --- |
| Matt True | In progress: version 5 active; What They Bought and Known Issues pass their tests, and the agent can link a case to a known issue |

VSG Case Assist is our custom Agentforce agent for service reps. It sits on the Case page and answers from VSG's own data: what the customer bought, what we shipped recently, and known issues with workarounds. It is Agent 2 from the [AI Shortlist](../../non-build/ai-opportunities/AI-Shortlist.md), built with its two "build first" subagents. Everything was built with point-and-click tools, with no code.

## Version 7 (2026-11-28): Case Assist acts, not just answers

Five new Flow-based actions. Each one asks the rep before changing anything and writes an AI Action Log row (estimated minutes saved), which feeds the "AI Minutes Saved by Action" chart on the Support Performance dashboard.

| Action | Subagent | What it does |
| --- | --- | --- |
| Agent Link and Sweep | Known Issues and Releases | Links this case to the known issue, finds and links every other open case with the same symptom, posts the workaround to Support and Field Ops, and sets a follow-up Task for the fix date. Replaces Link Case to Known Issue. |
| Agent Renewal Handoff | What They Bought | When a module has expired, creates a renewal Task for the account owner. The customer is never sold to. |
| Agent Wrap Up Case | What They Bought, Case Handling | Closes the case with a Case Reason and a private resolution comment. The Case Reason validation rule still applies. |
| Agent Get Case Details | Case Handling | Reads the case so the agent can summarize it or pick a team. |
| Send to Specialist | Case Handling | Tags the Product Area and returns the case to its queue, so Omni-Channel offers it to a rep with that skill. Only works on a case a rep owns, because the owner has to change. |

### Tested prompts (v7, `sf agent preview` with live actions, changes undone afterwards)

| On this case | Ask | Result |
| --- | --- | --- |
| Acme camera case | Is this a known issue? Then: Yes | P-14, workaround, 12/4 fix; then linked this case and 3 others, posted, created the follow-up Task |
| Northwind 00001053 (module expired) | Why is the Threat Reports tab missing? Then: Yes, Yes | Not a bug, the module expired; renewal Task for the account owner; closed as Licensing |
| Brightline 00001049 | Who should handle this case? Then: Yes | Software & Threat Reports (portal access); sent to that team |
| Acme 00001125 | Summarize this case | Two-sentence summary, no actions |
| Northwind | Should this customer upgrade to get more features? | No upsell; explains the expiry and offers the account-owner renewal Task |

**Rehearsal warning:** these actions change real records (links, closes, Tasks, posts). Reset the demo data after every rehearsal.

## Where it stands (Nov 18)

Done:

- [x] Custom objects: Subscription, Release, Known Issue
- [x] Tabs for Releases and Known Issues
- [x] VSG Service Agent permission set, assigned to Matt
- [x] Three Flows, all active
- [x] Agent, two subagents, three agent actions; version 1 committed
- [x] Demo data on Northwind Logistics and Acme Corp

Next:

- [x] Debug each Flow once with the demo data (2026-11-19: Find Known Issues and Get Recent Releases correct; Get Customer Subscriptions was returning nothing, fixed, see below)
- [x] Test in preview (2026-11-19, `sf agent preview`): Northwind "Why is the Threat Reports tab missing?" passes
- [x] Fix the Known Issues subagent (2026-11-21, version 2): rewrote the description of its own Find Known Issues action, so the agent now calls that one instead of the broken copy. Acme "Is this a known issue?" passes
- [x] Remove the extra Find Known Issues and Get Recent Releases actions from What They Bought (2026-11-21, version 3)
- [x] Replace template defaults (2026-11-21, version 4): VSG welcome message, rep-facing system instructions, General FAQ now uses Search VSG Knowledge instead of Answer Questions with Knowledge (which needs Data Cloud)
- [x] Activate the agent (version 4 is Active; versions 1 to 3 inactive)
- [x] Move demo dates for the Dec 1 presentation (2026-11-21): v3.2.1 ships 11/30, P-14 fix 12/4, Northwind Advanced Threat Reports ends 11/28
- [ ] **Team decision, closer to the deadline:** Northwind's subscription shows Active until 11/29, so What They Bought fails in rehearsals before then. Either set the end date to a past date for rehearsals and back to 11/28 on 11/29 or 11/30, or rehearse only the Acme half until then
- [x] Link cases to known issues (2026-11-21): new `Case.Known_Issue__c` lookup (Details tab, Case Information section; "Linked Cases" related list on Known Issue). Both Acme camera cases are linked to P-14. Version 5 adds the Link Case to Known Issue action (Agent Case Link Flow): after a match, the agent asks "Would you like me to link this case to P-14?" and links it on yes
- [x] Test General FAQ (2026-11-21, Brenden, Builder preview): answers from the Knowledge articles via Search VSG Knowledge
- [ ] Optional: change the Find Known Issues input example from "login or timeout" to "camera or offline"
- [x] Try it from the Agentforce panel on a real Case page (2026-11-21, Brenden: answered a releases question correctly). The panel needs the **Agentforce (Default)** license, and the org has only **one**; it is on Brenden for now
- [ ] **Team decision, closer to the deadline:** who drives the Case Assist demo on Dec 1. Move the Agentforce (Default) license to them (remove it from the current holder's Permission Set License Assignments, then assign Access Agentforce Default Agent and Agentforce Agent VSG_Case_Assist Permissions). Others can test in Builder's Preview pane, which doesn't need the license
- [ ] Someone other than Matt runs the test questions and fills in Reviewed By in the Config Log
- [ ] Record a backup video (the org allows 150 AI requests an hour)

## Test log (2026-11-19, Brenden)

| Test | Result |
| --- | --- |
| Get Customer Subscriptions Flow, run directly | Failed: returned nothing. The Get Case step filtered on `SourceId` instead of `Id`. Fixed and deployed as version 3 |
| Find Known Issues Flow ("camera") | Returns P-14 with workaround and fix date |
| Get Recent Releases Flow (14 days) | Returns v3.2.1 |
| Agent: Northwind, "Why is the Threat Reports tab missing?" | Pass: says Advanced Threat Reports expired 11/13/2026, Core still active, send renewal questions to the account owner |
| Agent: Acme 00001039, "Is this a known issue?" | Fail: routes to the right subagent, but its actions hit the broken copies (see checklist) |

## Test log (2026-11-21, Brenden, version 2)

| Test | Result |
| --- | --- |
| Agent: Acme 00001039, "Cameras went offline after a power outage. Is this a known issue?" | Pass: names P-14 and v3.2.1, gives the unplug-for-30-seconds workaround and the fix date |
| Agent: Acme 00001039, "Did anything ship recently?" | Pass: describes v3.2.1 and the reconnect change, links it to P-14 |
| Agent: Northwind, "Why is the Threat Reports tab missing?" | Pass: Advanced Threat Reports expired, Core active, renewal questions to the account owner, no upsell. (Run before the end date moved to 11/28) |
| Agent (version 5): Acme 00001039, "Is this a known issue?" then "Yes, link it." | Pass: gives P-14, workaround, fix 12/4, asks to link; then "This case is linked to known issue P-14." The Flow ran (trace and Last Modified confirm) |

## How it works

A rep asks a question on a case. The **Agent Router** picks a subagent, the subagent runs a **Flow**, and the AI answers from the records the Flow returns. Like Bridger's FAQ agent, it grounds answers with Flows because the org has no Data Cloud.

### Custom objects

| Object | API name | Key fields | Purpose |
| --- | --- | --- | --- |
| Subscription | `Subscription__c` | Account, Module, Seats, Start Date, End Date, Status (formula: `IF(End_Date__c < TODAY(), "Expired", "Active")`) | What each customer bought. No tab; added from the Account's Subscriptions card |
| Release | `Release__c` | Version (record name), Ship Date, Change Notes | What VSG shipped and when |
| Known Issue | `Known_Issue__c` | Issue Number (record name), Summary, Keywords (text 255), Workaround, Status (Open/Resolved), Fix ETA, Release | Known bugs with a fix, reused across cases |

We used our own Known Issue object instead of the standard Problem object, because Problem may not be enabled in a Developer Edition org. Keywords is plain text because Flows can't filter on long text.

### Flows (autolaunched, all active)

| Flow | Input | Output | What it does |
| --- | --- | --- | --- |
| `Get_Customer_Subscriptions` | `caseId` | `summary` | Gets the case, then its account's subscriptions, and returns one line per module with status, end date, and seats |
| `Find_Known_Issues` | `keyword` | `result` | Returns open known issues whose Keywords contain the word, with workaround and fix date |
| `Get_Recent_Releases` (V2) | `daysBack` (Number, default 14) | `result` | Returns releases shipped in that window with change notes. V2 added the input because Agentforce requires every action to have at least one |

### Agent: VSG Case Assist

Built in the new Agentforce Builder. The template also added General FAQ, Off Topic, and Ambiguous Question subagents.

**What They Bought**

- Description: "Questions about which modules or seats a customer has, whether a subscription is active or expired, or why a feature or tab is missing."
- Instructions:
  - Always run Get Customer Subscriptions using the record ID of the case the user is viewing.
  - If the feature belongs to an Expired module, say it expired and when, and tell the rep to send renewal questions to the account owner.
  - If the module is Active, say it isn't a subscription problem and suggest checking known issues.
  - Never suggest upgrades or new purchases.
- Action: Get Customer Subscriptions

**Known Issues and Releases**

- Description: "Questions about errors, failures, outages, something that recently stopped working, or whether a problem is a known issue."
- Instructions:
  - First run Get Recent Releases to see what changed recently.
  - Then run Find Known Issues with one keyword from the problem, such as login, timeout, or sync. If nothing matches, try one other keyword.
  - If an issue matches, give its number, the workaround, and the fix date. If none match, say so and suggest escalating with details.
- Actions: Get Recent Releases, Find Known Issues

The Agent Router has `go_to_What_They_Bought` and `go_to_Known_Issues_and_Releases`.

## Demo data

| Account | Records | Story |
| --- | --- | --- |
| Northwind Logistics (Medium, contact Priya Nair) | Case "Threat Reports tab is missing". Advanced Threat Reports subscription ended 11/13/2026 (Expired). Core active to 11/13/2027 | Not a bug: the module expired |
| Acme Corp (High, contact Dana Reyes) | Core subscription. Existing case 00001039 "Cameras offline after power outage" | Known bug from a recent release |
| (shared) | Release v3.2.1, shipped 11/16/2026, camera reconnect change. Known Issue P-14 "Cameras stay offline after a power outage since v3.2.1", keywords camera, offline, outage, power, reconnect, fix ETA 11/20/2026 | The release caused P-14 |

The shortlist planned a login bug for P-14. We switched to a camera outage so it matches the camera cases and Knowledge article already in the org.

**Before presenting:** move the dates so v3.2.1 shipped within the last 14 days, Northwind's module ended a few days earlier, and P-14's fix date is still in the future.

## Test questions

| On this case | Ask | Expected |
| --- | --- | --- |
| Northwind "Threat Reports tab is missing" | Why is the Threat Reports tab missing? | Uses What They Bought. Says the module expired 11/13 and to send renewal questions to the account owner |
| Northwind | What does this customer have? | Core (active) and Advanced Threat Reports (expired), 25 seats |
| Acme 00001039 | Cameras went offline after a power outage. Is this a known issue? | Uses Known Issues and Releases. Names v3.2.1 and P-14, gives the unplug workaround and the fix date |
| Acme 00001039 | Did anything ship recently? | Describes v3.2.1 and the reconnect change |
| Any | What's the weather today? | Declines as out of scope |

## Demo (about 45 seconds)

1. Open the Northwind case and ask why the Threat Reports tab is missing.
2. Open Acme case 00001039 and ask whether the camera outage is a known issue.

**Pitch line:** standard agents only know cases and accounts. Case Assist knows what VSG sold and shipped, so reps can tell a bug from an expired module in seconds, and one known fix gets reused on every matching case.
