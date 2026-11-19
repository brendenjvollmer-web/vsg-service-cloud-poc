# 5. Agentforce FAQ agent

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| M | 4 | Bridger | Tested |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] In Agent Builder: New, then Add from Asset Library, then General FAQ
- [x] Ground the agent in the published Knowledge articles
- [x] A few test questions that work every time

**Stretch:** the custom agents in the [AI Shortlist](../../non-build/ai-opportunities/AI-Shortlist.md), starting with VSG Case Assist. Only after the required features work.

**VSG Case Assist** (Matt True): active. "What They Bought" works as of 2026-11-19; "Known Issues and Releases" still fails inside the agent. Details in [case-assist.md](case-assist.md).

## Watch out for

- The dev org allows 150 AI requests per hour. Don't rehearse right before presenting, and record a backup video.
- Open question for the professor: does Service Agent + General FAQ count as the "Agentforce FAQ Agent"?

## Demo moment

The FAQ agent answers a question from the Knowledge base.

## Test questions (passed 2026-11-09 with `sf agent preview`)

| Question | Answered from |
| --- | --- |
| A customer's camera shows offline. How do I fix it? | "How do I fix a camera that shows offline?" |
| How fast do we have to respond to a High tier customer? | "Case priority and response times by customer tier" (10 min / 60 min) |
| What should I check before closing a case? | "Closing a case correctly" |
| What is VSG's holiday PTO policy? | Declined politely, since it's off-topic (expected) |

How it works: the General FAQ subagent runs the `Search VSG Knowledge` Flow, which returns the text of every published article, then answers from the matching one and names it. To run the preview from the CLI, run it inside an SFDX project folder.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
