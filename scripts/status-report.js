// Writes a status report covering the last week (or --days N) to non-build/status-reports/.
//
//   node scripts/status-report.js              last 7 days
//   node scripts/status-report.js --days 14
//   node scripts/status-report.js --org myAlias
//
// It combines the README status table, org changes from the Setup Audit Trail,
// recent commits, the metadata retrieved into force-app/, and Config Log rows
// still waiting on a reviewer.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { DEFAULT_ORG, parseArgs, auditTrailSince, isNoise, formatLocal } = require('./lib/sf');

const ROOT = path.join(__dirname, '..');
const args = parseArgs();
const org = args.org || DEFAULT_ORG;
const days = Number(args.days) || 7;
const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
const sinceIso = since.toISOString().replace(/\.\d{3}Z$/, 'Z');
const today = formatLocal(new Date().toISOString()).slice(0, 10);

// Rows of the first markdown table at or after the text matching `heading`.
function tableAfter(markdown, heading) {
  const start = markdown.search(heading);
  if (start < 0) return [];
  const lines = markdown.slice(start).split(/\r?\n/);
  const rows = [];
  let inTable = false;
  for (const line of lines) {
    if (line.trim().startsWith('|')) {
      inTable = true;
      rows.push(line.trim().slice(1, -1).split('|').map((c) => c.trim()));
    } else if (inTable) {
      break;
    }
  }
  return rows.slice(2); // drop header and separator
}

const out = [];
out.push(`# Status report: ${today}`, '');
out.push(`Covers the last ${days} days (since ${formatLocal(since.toISOString())}).`, '');

// 1. Section status from the README
const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const sections = tableAfter(readme, /## Status by section/);
const nonBuild = tableAfter(readme, /\| Non-build work/);
const strip = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

out.push('## Section status', '');
out.push('| # | Section | Owner | Status |', '| --- | --- | --- | --- |');
for (const [num, name, , , owner, status] of sections) {
  out.push(`| ${num} | ${strip(name)} | ${owner || '_unassigned_'} | ${status} |`);
}
out.push('');
const statusCounts = {};
for (const row of sections) statusCounts[row[5]] = (statusCounts[row[5]] || 0) + 1;
out.push(Object.entries(statusCounts).map(([s, n]) => `${n} ${s}`).join(' · '), '');

if (nonBuild.length) {
  out.push('| Non-build work | Owner | Status |', '| --- | --- | --- |');
  for (const [name, owner, status] of nonBuild) {
    out.push(`| ${strip(name)} | ${owner || '_unassigned_'} | ${status} |`);
  }
  out.push('');
}

// 2. Org changes from the Setup Audit Trail
out.push('## Changes in the org', '');
try {
  const changes = auditTrailSince(sinceIso, org).filter((e) => !isNoise(e));
  if (!changes.length) {
    out.push('No setup changes in this period.', '');
  } else {
    const byPerson = {};
    for (const e of changes) {
      const who = e.CreatedBy ? e.CreatedBy.Name : 'Unknown';
      byPerson[who] = (byPerson[who] || 0) + 1;
    }
    out.push(
      `${changes.length} setup changes: ` +
        Object.entries(byPerson).map(([who, n]) => `${who} (${n})`).join(', ') + '.',
      ''
    );
    const bySection = {};
    for (const e of changes) (bySection[e.Section || 'Other'] ||= []).push(e);
    for (const [section, list] of Object.entries(bySection).sort()) {
      out.push(`**${section}** (${list.length})`, '');
      for (const e of list) {
        out.push(`- ${formatLocal(e.CreatedDate)}: ${e.Display} (${e.CreatedBy ? e.CreatedBy.Name : 'Unknown'})`);
      }
      out.push('');
    }
  }
} catch (err) {
  out.push(`_Could not read the Setup Audit Trail from org "${org}": ${err.message.split('\n')[0]}_`, '');
}

// 3. Commits to the repo
out.push('## Repo commits', '');
try {
  const log = execSync(`git log --since="${since.toISOString()}" --no-merges --pretty=format:"%ad|%an|%s" --date=short`, {
    cwd: ROOT,
    encoding: 'utf8',
  }).trim();
  if (!log) out.push('No commits in this period.');
  for (const line of log ? log.split('\n') : []) {
    const [date, author, ...subject] = line.split('|');
    out.push(`- ${date} ${author}: ${subject.join('|')}`);
  }
} catch (err) {
  out.push(`_Could not read git history: ${err.message.split('\n')[0]}_`);
}
out.push('');

// 4. Metadata retrieved into force-app/
out.push('## Metadata in the repo', '');
const metaRoot = path.join(ROOT, 'force-app', 'main', 'default');
const counts = {};
function walk(dir, type) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, type || entry.name);
    else if (entry.name.endsWith('-meta.xml')) counts[type] = (counts[type] || 0) + 1;
  }
}
walk(metaRoot);
if (!Object.keys(counts).length) {
  out.push('Nothing retrieved yet. Run `sf project retrieve start --metadata <type>` to pull built pieces into `force-app/`.');
} else {
  out.push('| Folder | Files |', '| --- | --- |');
  for (const [type, n] of Object.entries(counts).sort()) out.push(`| ${type} | ${n} |`);
}
out.push('');

// 5. Config Log rows waiting on a reviewer
out.push('## Config Log', '');
const configLog = fs.readFileSync(path.join(ROOT, 'non-build', 'config-log', 'config-log.md'), 'utf8');
const logRows = tableAfter(configLog, /\| Component Type/);
const unreviewed = logRows.filter((r) => !r[5]);
out.push(`${logRows.length} rows logged; ${unreviewed.length} still need a reviewer.`, '');
for (const r of unreviewed.slice(0, 15)) out.push(`- ${r[4]}: ${r[2]} (${r[3]})`);
if (unreviewed.length > 15) out.push(`- …and ${unreviewed.length - 15} more`);
out.push('');

const outDir = path.join(ROOT, 'non-build', 'status-reports');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${today}.md`);
fs.writeFileSync(outPath, out.join('\n'));
console.log(`Wrote ${path.relative(process.cwd(), outPath)}`);
