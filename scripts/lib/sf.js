// Small helpers shared by the scripts in this folder.
const { execSync } = require('child_process');

const DEFAULT_ORG = 'vsg';

// Pull --flag value pairs out of process.argv. Bare flags become true.
function parseArgs(argv = process.argv.slice(2)) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith('--')) continue;
    const key = argv[i].slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) {
      args[key] = true;
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

// Run a SOQL query through the Salesforce CLI and return the records.
// SOQL here must not contain double quotes (datetime literals are unquoted).
function query(soql, org = DEFAULT_ORG) {
  let out;
  try {
    out = execSync(`sf data query --query "${soql}" --target-org ${org} --json`, {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    // sf exits non-zero on errors but still prints JSON to stdout.
    out = err.stdout;
    if (!out) throw err;
  }
  const result = JSON.parse(out);
  if (result.status !== 0) {
    throw new Error(`Salesforce query failed: ${result.message || out}`);
  }
  return result.result.records;
}

// Setup Audit Trail entries after a given ISO timestamp, oldest first.
function auditTrailSince(sinceIso, org = DEFAULT_ORG) {
  const where = sinceIso ? ` WHERE CreatedDate > ${sinceIso}` : '';
  return query(
    'SELECT Id, CreatedDate, CreatedBy.Name, Section, Action, Display, DelegateUser ' +
      `FROM SetupAuditTrail${where} ORDER BY CreatedDate ASC`,
    org
  );
}

// Account housekeeping (logins, passwords, email checks) rather than build changes.
const NOISE_ACTIONS = new Set([
  'PasswordChange',
  'changedpassword',
  'resetpassword',
  'suOrgAdminLogin',
  'suOrgAdminLogout',
  'loginasgrantedtopartnerbt',
  'suNetworkAdminLogin',
  'suNetworkAdminLogout',
  'changedUserEmailVerifiedStatusVerified',
  'changedUserEmailVerifiedStatusUnverified',
  'useremailchangesent',
  'changedusername',
  'changedcommunitynickname',
  'connectedAppOauthApprove',
  'queueObjectAdded', // always logged alongside createdqueue
]);

// Salesforce's own background jobs, plus the "Organization setup action: X has
// changed" entries that repeat a readable entry logged a second earlier.
function isNoise(entry) {
  const by = entry.CreatedBy && entry.CreatedBy.Name;
  return (
    !by ||
    by === 'Automated Process' ||
    NOISE_ACTIONS.has(entry.Action) ||
    (entry.Action || '').startsWith('value_') ||
    (entry.Display || '').startsWith('Organization setup action:')
  );
}

// Config Log "Component Type" and "Component or Record Name" for common actions.
// Anything not listed falls back to the audit trail's Section and a blank name.
const COMPONENTS = [
  [/^createdqueue$/, 'Queue', /Created Queue (.+)/],
  [/^queueMemberAdded$/, 'Queue Member', /to Queue (.+)/],
  [/caseassrule$/, 'Case Assignment Rule', /Case Assignment Rule (.+)/],
  [/layout$/, 'Page Layout', /page layout (.+)/],
  [/Picklist/i, 'Picklist Value', /Added value (.+) to (.+) picklist/, (m) => `${m[2]}: ${m[1]}`],
  [/^createduser$/, 'User', /Created new user (.+?) \(/],
  [/^changedrole/, 'User Role', /for user (.+?) from/],
  [/^PermSetAssign$/, 'Permission Set Assignment', /Permission set (.+?):/],
  [/^PermSetLicenseAssign$/, 'Permission Set License', /license (.+?):/],
  [/^emailtocaseon$|^ondemandemailtocaseon$/, 'Email-to-Case Settings', /Enabled (.+)/],
  [/^createdcf|^createdCustomField|customfield/i, 'Custom Field', /field (.+?)( \(|$)/],
  [/validationrule/i, 'Validation Rule', /validation rule (.+?)( on|$)/i],
  [/flow/i, 'Flow', /flow (.+?)( version|$)/i],
  [/entitlement/i, 'Entitlement Process', /process (.+)/i],
];

function describeComponent(entry) {
  for (const [action, type, pattern, format] of COMPONENTS) {
    if (!action.test(entry.Action || '')) continue;
    const m = (entry.Display || '').match(pattern);
    return { type, name: m ? (format ? format(m) : m[1]).trim() : '' };
  }
  return { type: entry.Section || 'Org Setting', name: '' };
}

// "2026-11-04T20:15:00.000+0000" -> "2026-11-04 13:15" in the local time zone.
function formatLocal(iso) {
  const d = new Date(iso.replace(/\+0000$/, 'Z'));
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Salesforce returns "+0000"; SOQL wants "Z".
function toSoqlDatetime(iso) {
  return new Date(iso.replace(/\+0000$/, 'Z')).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

module.exports = {
  DEFAULT_ORG,
  parseArgs,
  query,
  auditTrailSince,
  isNoise,
  describeComponent,
  formatLocal,
  toSoqlDatetime,
};
