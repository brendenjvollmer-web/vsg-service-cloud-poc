// Drafts Config Log rows from the org's Setup Audit Trail.
//
//   node scripts/config-log-sync.js                    add rows for changes since the last sync
//   node scripts/config-log-sync.js --dry-run          print the rows without writing them
//   node scripts/config-log-sync.js --since 2026-10-20 first run: start from this date
//   node scripts/config-log-sync.js --org myAlias      use a different org alias (default: vsg)
//
// The last-synced time is stored in a comment at the bottom of the Config Log, so
// rows can be reworded freely afterward without being added again. Reviewed By is
// always left blank for whoever tests the change.
const fs = require('fs');
const path = require('path');
const {
  DEFAULT_ORG,
  parseArgs,
  auditTrailSince,
  isNoise,
  describeComponent,
  formatLocal,
  toSoqlDatetime,
} = require('./lib/sf');

const LOG_PATH = path.join(__dirname, '..', 'non-build', 'config-log', 'config-log.md');
const MARKER = /<!-- last-synced: (\S+) -->/;

const args = parseArgs();
const org = args.org || DEFAULT_ORG;

let log = fs.readFileSync(LOG_PATH, 'utf8');
const markerMatch = log.match(MARKER);

let since;
if (args.since) {
  since = new Date(`${args.since}T00:00:00`).toISOString().replace(/\.\d{3}Z$/, 'Z');
} else if (markerMatch) {
  since = markerMatch[1];
} else {
  console.error('No previous sync found. Pass --since YYYY-MM-DD for the first run.');
  process.exit(1);
}

const entries = auditTrailSince(since, org);
const changes = entries.filter((e) => !isNoise(e));

const cell = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();

// Saving the same thing several times in a day (e.g. editing an assignment rule's
// entries one by one) becomes one row stamped with the last save.
const grouped = new Map();
for (const e of changes) {
  const by = e.CreatedBy.Name;
  const key = `${by}|${e.Display}|${formatLocal(e.CreatedDate).slice(0, 10)}`;
  const g = grouped.get(key);
  if (g) {
    g.count++;
    g.entry = e;
  } else {
    grouped.set(key, { entry: e, count: 1 });
  }
}

const rows = [...grouped.values()]
  .sort((a, b) => a.entry.CreatedDate.localeCompare(b.entry.CreatedDate))
  .map(({ entry: e, count }) => {
    const { type, name } = describeComponent(e);
    const by = e.CreatedBy.Name;
    const changedBy = e.DelegateUser ? `${by} (as ${e.DelegateUser})` : by;
    const explanation = count > 1 ? `${e.Display} (${count} saves)` : e.Display;
    return `| ${cell(type)} | ${cell(name)} | ${cell(explanation)} | ${cell(changedBy)} | ${formatLocal(e.CreatedDate)} |  |`;
  });

console.log(
  `${entries.length} audit trail entries since ${since}; ${changes.length} are build changes, ${rows.length} rows after merging repeat saves.`
);
if (rows.length) console.log(rows.join('\n'));

if (args['dry-run']) process.exit(0);

// New sync point: the newest entry we saw, or the old one if nothing came back.
const newest = entries.length ? toSoqlDatetime(entries[entries.length - 1].CreatedDate) : since;
const marker = `<!-- last-synced: ${newest} -->`;

// Rows go at the end of the table, just before the marker (or at the end of the file).
let body = log.replace(MARKER, '').trimEnd();
if (rows.length) body += '\n' + rows.join('\n');
fs.writeFileSync(LOG_PATH, `${body}\n\n${marker}\n`);

console.log(`Added ${rows.length} rows to ${path.relative(process.cwd(), LOG_PATH)}.`);
