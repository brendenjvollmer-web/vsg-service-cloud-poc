# AI Shortlist: Our Best Agentforce Ideas for VSG

The strongest AI ideas from our brainstorming, cut down to what's worth the team's time. Everything here started as a proposal for the group to decide on.

> **Update (Nov 18):** Agent 2, VSG Case Assist, is built with its What They Bought and Known Issues subagents, and testing is next. Two changes from the plan: it uses a custom Known Issue object instead of the standard Problem object, and P-14 is a camera outage instead of a login bug. See [case-assist.md](../../sections/05-agentforce-faq-agent/case-assist.md).

**AI is 20% of the grade.** The brief's AI goal, in its own words: help VSG **"enhance our customer service agent's ability to close cases"** and **"see Salesforce's AI capabilities in action."** The one hard requirement is to configure and demo the out-of-the-box **Agentforce FAQ Agent**. Custom agents are encouraged.

---

## Quick glossary

| Term | Plain meaning |
|---|---|
| **Agentforce** | Salesforce's AI agent platform |
| **Agent** | An AI assistant that can answer questions **and take actions** in Salesforce (update a case, look up a record) |
| **Subagent** | One job inside an agent, e.g. "answer billing questions." The agent picks the right subagent for each question. (Older docs call these "topics.") |
| **Action** | A step the agent can take, usually a **Flow** (a no-code automation built by clicking) |
| **Out of the box (OOTB)** | Pieces Salesforce already provides; we configure them |
| **Custom** | Pieces we build: our own agent, objects, Flows |
| **Custom object** | A new table of data, e.g. `Subscription__c` for what each customer bought (custom names end in `__c`) |
| **Problem record** | A standard Salesforce record for "one underlying bug causing many cases" |
| **Knowledge** | Salesforce's library of help articles and FAQs |
| **SLA / milestone** | The response and escalation timers on a case (High: 10 min / 60 min, etc.) |

---

## The big idea: three agents, one per audience

Instead of a pile of separate AI tricks, the AI is organized as **three agents, one for each kind of user**. Judges see one coherent story:

> **Customers** get answers at the front desk → **reps** close what's left with Case Assist → **leaders** see what service costs and whether the AI paid for itself.

| Agent | Used by | What it does | Type |
|---|---|---|---|
| **1. Customer Front Desk** | Customers | Answers customer emails and questions from Knowledge articles. **This is the required FAQ Agent.** | Out of the box, configured |
| **2. VSG Case Assist** | Service reps (and field techs) | Sits on the case page and knows VSG's business: what the customer bought, known bugs, standard fix steps, billing | Custom |
| **3. VSG Service Insights** | Service and finance leaders | Which cases are about to miss their SLA, what each customer and tier costs to serve, whether the AI paid off | Mix |

A storyline links all three: **the Problem lifecycle** (see below). One bug affects many customers, and each agent plays its part.

---

## Agent 1: Customer Front Desk (the required FAQ Agent)

**Built from:** the out-of-the-box **Agentforce Service Agent** with its **General FAQ** subagent. Our org has no template literally named "FAQ Agent"; this is the closest match. *(We need the professor to confirm this counts.)*

### Inbox Pre-Check
- **Normally used for:** a chat window on a website.
- **Our use:** it **works the premium email inbox**. When a premium customer emails, the agent reads it. If a Knowledge article covers the question, it answers. If details are missing, it asks for them. Either way, it writes a case summary before a rep even opens the case.
- **Why it's good:** the premium 10-minute first-response SLA is met every time, and it rides on the Email-to-Case demo we have to do anyway.
- **Demo:** ★★★ · **Time:** ~30 s

### Self-Improving FAQ
- **Normally used for:** answering from articles.
- **Our use:** every question it **can't** answer is logged, and the AI **drafts a new article** for a human to approve. Articles that keep failing get flagged as outdated. The FAQ gets better every week.
- **Demo:** ★★★ · **Time:** ~45 s

**Open question:** the brief says Knowledge is **internal only**, but a customer-facing agent needs some articles customers can see. Plan: make a small FAQ set customer-visible and keep the rest internal. **Needs professor confirmation.**

---

## Agent 2: VSG Case Assist (the reps' agent)

**Why custom:** out-of-the-box agents only know generic records (cases, accounts, contacts). A custom agent can know **VSG's business**, and that's what a rep needs to close a case, the brief's stated AI goal.

**Four subagents, used in this order on a case.** Each step narrows the problem:

### 1. What They Bought: "Is this a bug, or something they don't have?"
- **Builds:** a `Subscription__c` object (modules, seats, dates) + one Flow.
- **Demo moment:** Northwind says *"the Threat Reports tab is missing."* The agent replies: *"Their Advanced module expired 3 days ago. That's why it disappeared. Send the renewal question to the account owner."*
- **The rep never sells.** The renewal goes to the account owner.
- **Demo:** ★★★ · **Time:** ~20 s · **Difficulty:** easy

### 2. Known Issues & Releases: "Is this already known? What changed recently?"
- **Builds:** the standard **Problem** object + a `Release__c` object (version, ship date, change notes) + 2 Flows.
- **Demo moment:** Acme says logins have failed since Tuesday. The agent replies: *"v3.2.1 shipped Monday and changed the login timeout. Problem P-14 matches; the workaround is attached; the fix ships Friday."*
- **Why it's good:** the first rep solves it once and the next 20 reuse the fix.
- **Demo:** ★★★ · **Time:** ~25 s · **Difficulty:** easy

### 3. Guided Playbooks: "What are the standard steps for this?"
- **Builds:** a subagent written in **Agent Script** (Agentforce's way to make the AI follow fixed steps instead of improvising) + a few case fields.
- **Demo moment:** a rep runs the "Firewall connectivity playbook" on Cedar's case. The agent walks through the checks in order, records each result, and either fixes the problem or hands it to engineering with every check already documented.
- **Pitch line:** *"We used AI where judgment helps and fixed rules where consistency matters."*
- **Demo:** ★★★ · **Time:** ~30 s · **Difficulty:** medium (Agent Script is new to all of us)

### 4. Billing Check: "Why is this bill different, and did we bill what we sold?"
- **Why it matters most to these judges:** Cognizant's team does **Revenue Management** (quoting, billing, contracts). Their own kickoff slide says *"sales quotes one thing, billing charges another, and customers lose trust."* This subagent catches exactly that.
- **Builds:** invoice objects + Flows.
- **Three steps:**
  1. **Explain the change:** *"Brightline's invoice is $1,240 higher: 8 seats added Oct 3 ($930) + module renewed at the new price ($310)."*
  2. **Compare sold vs. billed:** *"Summit bought 50 seats at Premium; we billed 60 seats at Standard."*
  3. **Open a dispute:** small credits the rep approves; big ones go to finance with the evidence attached.
- **Bonus automation:** a scan across all accounts finds **under-billed** customers. Nobody calls to complain about being undercharged, so this is the only way to find that money.
- **Demo:** ★★★ · **Time:** ~30 s · **Difficulty:** medium
- Billing data is simulated; we say so openly ("in production this reads from VSG's billing system").

---

## Agent 3: VSG Service Insights (the leaders' agent)

**Why it fits these judges:** it connects service data to **pricing**, the "P" in CPQ (Cognizant's world), and it's our most direct ROI story.

| Subagent | Leader asks | Example answer | Demo |
|---|---|---|---|
| **Breach Radar** | "Which premium cases will miss their SLA in the next hour?" | Lists them and offers to reassign them to whoever's free. Built on the out-of-the-box **SLA Insights**. | ★★★ ~30 s |
| **Cost Driver Finder** | "Where does Acme's support cost come from?" | *"60% of Acme's support cost is login cases from bug P-14. Fixing that bug saves more than answering faster."* | ★★★ ~10 s |
| **Tier Check** | "Does the Premium tier make money? Can we deliver it?" | *"Premium costs $9,200 per account to deliver and is priced at $7,500. The tier is underpriced."* | ★★★ ~15 s |
| **"Did it pay?"** | "Did Agentforce pay for itself this month?" | Cases helped × cost per case, minus AI cost. Every AI action logs its contribution. | ★★ ~10 s |

**Wording rule:** say *"Premium customers are our most valuable accounts; the Premium **support tier** is priced too low."* Never just "Premium loses money."

**Guardrail:** costs use **averages**, never individual reps. This agent measures **accounts and tiers, not people**.

---

## The storyline that ties it together: the Problem lifecycle

**The idea:** a bug in VSG's product causes a wave of cases. Answering cases faster doesn't make fewer arrive; **fixing the cause does.** (Salesforce's own help desk resolves 85% of questions with AI, but case volume dropped only 5%.)

| Stage | What happens | Which agent |
|---|---|---|
| **1. Detect** | **Pattern Spotter** notices *"14 cases this week mention login failure after the v3.2.1 update"* and opens **Problem P-14** | Automation |
| **2. Tell reps** | Any rep on a new login case is told "P-14 matches; workaround attached" | Case Assist |
| **3. Tell customers** | A customer who emails about it gets the workaround automatically | Front Desk |
| **4. Fix and notify** | Engineering marks P-14 resolved; every rep with a linked case is notified in Chatter | Automation |
| **5. Learn** | If the lesson is worth keeping, a Knowledge article is drafted for approval | Front Desk |

**Demo:** ★★★ · **Time:** ~40 s (stages 1 and 3 live). It also covers the Knowledge and Chatter requirements.

---

## Two more ideas worth considering

### Escalation Briefing (rides on a requirement)
The brief requires a **task for the account owner** when a case escalates. We make that task useful: the AI briefs the account owner on what broke, how long the customer waited, contract value, renewal date, and a suggested opening line.
**Demo:** ★★ · **Time:** ~15 s · **Difficulty:** easy

### Proving Ground (answers "why should we trust it?")
We run fake test cases (flagged so they never pollute real reports) through the real system. Best two tests to show:
- **"Is it safe?"** 50 trick attempts on the customer agent (fake executives, false urgency, instructions hidden in an email). *"48 of 50 blocked; we fixed the 2 that got through."* A teammate can try one live.
- **"Does it pay?"** The same 50 questions with the agent **off**, then **on**, scored with a dollar column.

**Why Cognizant will like it:** their project process has a dedicated QA/UAT phase. This *is* that phase, as a tool VSG keeps after go-live.
**Demo:** ★★★ · **Time:** 30–45 s per test

---

## Suggested priority (for the group to decide)

| Priority | Ideas | Why |
|---|---|---|
| **Build first** | Front Desk (required FAQ Agent + Inbox Pre-Check) · Case Assist: **What They Bought** + **Known Issues** | Required piece + the two easiest, highest-impact custom subagents |
| **Build next** | **Billing Check** · Problem lifecycle (Pattern Spotter) · Service Insights: Cost Driver Finder + Tier Check · Escalation Briefing | Strongest tie to Cognizant's Revenue Management world |
| **If time allows** | Guided Playbooks · Breach Radar · Self-Improving FAQ · Proving Ground · "Did it pay?" | Great moments, but more setup or newer tech |

**Realistic for a ~10-minute presentation:** 2–3 minutes of AI. Show **2–3 moments live** and put the rest in a short recorded clip or one slide.

---

## Demo cast (shared fake customers)

Every example uses the same accounts, so the story stays consistent. **All numbers are placeholders.**

| Account | Tier | Its story |
|---|---|---|
| **Acme Corp** | Premium | Hit hardest by login bug P-14. Pays $40k/year; cost $18k to support, 60% of it from P-14 |
| **Northwind Logistics** | Standard | "Threat Reports tab missing": its module expired 3 days ago |
| **Brightline Health** | Standard | Invoice $1,240 higher, an honest change (seats added + renewal price) |
| **Summit Freight** | Premium | Sold 50 seats at Premium, billed 60 at Standard: a real billing error |
| **Cedar Manufacturing** | Medium | Firewall connectivity problem, worked through a Guided Playbook |

**The bug:** version 3.2.1 shipped Monday and changed the login timeout. 14 login-failure cases arrive over 48 hours across several accounts. That becomes Problem P-14.

---

## Ground rules we agreed on

- **No upselling customers** during service. The AI explains and fixes; it never pitches upgrades.
- **AI never grades reps.** It can gather data for dashboards, but humans evaluate people. Costs use averages, never individual reps.
- **Judges watch; teammates drive.** No demo depends on a judge sending an email or typing.
- **Steer away from cybersecurity themes**, even though VSG is a security company.
- **Fake data is labeled as fake** in the pitch.

---

## Practical limits to know

- Our Developer Edition org allows **150 AI requests per hour**. Don't rehearse right before presenting, and **pre-record a backup video** of every AI moment.
- Every AI idea depends on the **required features being built first** (queues, SLAs, Email-to-Case, Knowledge). The AI reads that data.

## Questions for the professor

1. Does the **Service Agent + General FAQ** count as the "Agentforce FAQ Agent"?
2. May a **small set of FAQ articles be customer-visible** so the FAQ Agent can answer customers, given the brief says Knowledge is internal only?
