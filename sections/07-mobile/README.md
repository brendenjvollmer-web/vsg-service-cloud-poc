# 7. Mobile

| Size | Depends on | Owner | Status |
| --- | --- | --- | --- |
| M | 3, 4 (Case page mostly done) | Bridger | Done |

See [Build Sections](../../docs/build-sections.md) for how this fits the rest of the build.

## Checklist

- [x] Field Technician permission set
- [x] Phone version of the Case record page (`Case Record Page – Phone`)
- [x] Compact layouts (Case, Account, Contact Mobile)
- [x] Quick actions: Update Status, Post, Close Case
- [x] Mobile navigation menu
- [ ] Phone mirroring set up for the demo

## Watch out for

- Use the regular Salesforce mobile app. The Field Service app needs a separate license.

## Demo moment

Mirror a phone on screen, update a case on it, then refresh the desktop to show the change.

## Not tested yet

The pieces exist in the org (checked 2026-11-19), but nobody has tried them on a phone. Someone other than Bridger should log in on the Salesforce mobile app, update a case with Update Status, and post on it, then fill in Reviewed By in the Config Log.

## Notes and files

Put requirement notes, screenshots, and exported metadata for this section in this folder. Log every org change in the [Config Log](../../non-build/config-log/config-log.md).
