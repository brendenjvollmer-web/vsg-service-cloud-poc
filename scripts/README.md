# Scripts

Two scripts that read the team org through the Salesforce CLI. They need [Node](https://nodejs.org) and a CLI login to the org under the alias `vsg`:

```bash
sf org login web --alias vsg --set-default
```

Pass `--org <alias>` to either script to use a different alias.

## Config Log sync

```bash
node scripts/config-log-sync.js --dry-run   # preview the new rows
node scripts/config-log-sync.js             # add them to the Config Log
```

Reads the org's Setup Audit Trail and adds a draft row to [config-log.md](../non-build/config-log/config-log.md) for every Setup change since the last sync. It catches changes clicked in Setup by anyone on the team, not just ones deployed from this repo.

- It skips account housekeeping (password resets, email verification, username changes) and Salesforce's own background jobs.
- Saving the same thing several times in one day becomes one row, e.g. "(5 saves)".
- Edit the rows freely afterward. The last-synced time is kept in a comment at the bottom of the Config Log, so edited rows won't be added again.
- **Reviewed By** is always left blank for whoever tests the change.

## Status report

```bash
node scripts/status-report.js            # last 7 days
node scripts/status-report.js --days 14
```

Writes `non-build/status-reports/<date>.md`, covering section status from the README, org changes by person and area, recent commits, metadata retrieved into `force-app/`, and Config Log rows still waiting on a reviewer.

## Pulling built pieces into the repo

After building something in Setup, pull it into `force-app/` so it's versioned:

```bash
sf project retrieve start --metadata "Queue:High_Priority_Cases" "AssignmentRules:Case"
```
