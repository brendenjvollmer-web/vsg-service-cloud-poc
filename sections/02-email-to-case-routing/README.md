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
- [ ] Optional: a Flow that flags a case when the sender's account isn't High tier (not built)

## Watch out for

- The rule routes on the Account's Customer Priority, so routing needs no Flow.
- Case Priority now follows the customer (fixed 2026-11-19 with the `Case – Set Priority from Customer` Flow, see section 3). It also overrides the Priority set by the routing address, so a High customer emailing `General Support` gets High.
- Create test cases from the Cases tab. In the practice org, the New button on an Account's Cases list skipped the rule. We haven't tested that here yet.
- The brief says "incoming leads" in this requirement. That's a copy error; it means cases.
- Omni-Channel skills-based routing is the strongest answer to "based on the agent's capabilities." If time is short, queues plus assignment rules is the minimum, and skills routing goes on the Phase 2 roadmap slide.

## Demo moment

Send an email live, then show the case appear in the High queue.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
