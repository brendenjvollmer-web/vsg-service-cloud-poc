# 2. Email-to-Case and routing

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| M | 1 | Brenden | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] Email-to-Case turned on
- [x] Premium routing address (`Premium Support`) with Priority = High and Origin = Email - Premium, limited by Accept Email From
- [x] General routing address (`General Support`) for all other customers
- [x] High, Medium, and Low Priority Case queues
- [x] Case Assignment Rule (`VSG Case Routing`) that sends cases to the right queue by the Account's Customer Priority, with a catch-all to the Low queue
- [x] Flows that set Product Area from the subject and the Account on emailed cases (2026-11-24)
- [x] Omni-Channel skills-based routing (2026-11-24), see "Skills-based routing" below
- [ ] Optional: a Flow that flags a case when the sender's account isn't High tier (not built)

## Watch out for

- The rule routes on the Account's Customer Priority, so routing needs no Flow.
- Case Priority now follows the customer (fixed 2026-11-19 with the `Case – Set Priority from Customer` Flow, see section 3). It also overrides the Priority set by the routing address, so a High customer emailing `General Support` gets High.
- Create test cases from the Cases tab. In the practice org, the New button on an Account's Cases list skipped the rule. We haven't tested that here yet.
- The brief says "incoming leads" in this requirement. That's a copy error; it means cases.
- Emailed cases have only a Contact while before-save Flows run. Test with Contact only, because setting the Account yourself hides problems.

## Skills-based routing (built 2026-11-24)

This covers "assigned based on the agent's capabilities."

1. `Case – Set Account from Contact` (Trigger Order 1) fills in the Account on emailed cases.
2. `Case – Set Product Area` reads the subject and picks Cameras & Hardware, Software & Threat Reports, Billing & Accounts, or leaves it blank.
3. The case goes to the High, Medium, or Low queue, as before.
4. The queue's routing configuration hands it to Omni-Channel (priority 1, 2, or 3).
5. `Case Product Area to Skill` says which skill is needed. Omni rings an available rep who has it. No Product Area means any available rep.
6. The rep accepts, then sets Status to Working, which completes First Response.

| Rep | Skills |
| --- | --- |
| Brenden | Cameras & Hardware, Software & Threat Reports |
| Bridger | Billing & Accounts |

| Live test (2026-11-24) | Result |
| --- | --- |
| 00001102 "Cameras offline at the loading dock" (Premium Support) | Rang Brenden, accepted in 13 seconds |
| 00001103 "Invoice total is wrong this month" (Premium Support) | Waiting for Billing & Accounts; never offered to Brenden, who was available |
| 00001125 "cameras offline at the front gate" (General Support) | Rang Brenden, High SLA attached, First Response completed on Working |

Good to know:

- Not tested yet: Bridger going Available and receiving the billing case.
- Omni makes the rep the owner when the case rings, before Accept.
- Cases already in a queue when Omni was attached don't ring. Updating one through the CLI re-runs the assignment rule and may send it to Omni.
- A rep needs three things: the Service Cloud User license (the org has 2), the VSG Service Agent permission set, and a service resource with skills.

## Demo moment

Set yourself to Available for Cases and send a camera email: it rings, you accept, set Working, and First Response completes. Then send a billing email: it waits for a billing rep instead of ringing you.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
