# 2. Email-to-Case and routing

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| M | 1 | _TBD_ | In progress |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [ ] Email-to-Case turned on
- [ ] Premium routing address with Priority = High and Origin = Email, shared only with High tier accounts
- [ ] High, Medium, and Low Priority Case queues
- [ ] Case Assignment Rules that send cases to the right queue by account tier
- [ ] Optional: a Flow that flags a case when the sender's account isn't High tier

## Watch out for

- The brief says "incoming leads" in this requirement. That's a copy error; it means cases.
- Omni-Channel skills-based routing is the strongest answer to "based on the agent's capabilities." If time is short, queues plus assignment rules is the minimum, and skills routing goes on the Phase 2 roadmap slide.

## Demo moment

Send an email live, then show the case appear in the High queue.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
