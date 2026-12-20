import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const EXCLUDED_DOMAIN_TOKEN = ['our', 'anos'].join('');
const FORBIDDEN_PATTERNS = [
  { label: 'Excluded brand/domain reference', regex: new RegExp(EXCLUDED_DOMAIN_TOKEN, 'i') },
  { label: 'Private repo link (atum-localization)', regex: /github\.com\/[^\s"'`]*atum-localization/i },
  { label: 'Private repo link (atum-icons)', regex: /github\.com\/[^\s"'`]*atum-icons/i },
  { label: 'Private repo link (atum-ui)', regex: /github\.com\/[^\s"'`]*atum-?ui/i },
  { label: 'Placeholder lorem ipsum', regex: /lorem\s+ipsum/i },
];

const SCAN_DIRS = ['src', 'public', 'index.html', 'scripts', 'dist'];
const SKIP_FILES = new Set(['check-exclusions.mjs']);

function walk(target) {
  const full = path.join(ROOT, target);
  if (!fs.existsSync(full)) return [];
  const stat = fs.statSync(full);
  if (stat.isFile()) return [full];

  const results = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const child = path.join(full, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(path.relative(ROOT, child)));
    } else if (!SKIP_FILES.has(entry.name)) {
      results.push(child);
    }
  }
  return results;
}

const files = SCAN_DIRS.flatMap(walk);
let violations = 0;

for (const file of files) {
  if (!/\.(ts|tsx|js|mjs|jsx|css|html|json|xml|txt|svg|md)$/i.test(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      console.error(`[FAIL] ${rule.label} in ${path.relative(ROOT, file)}`);
      violations += 1;
    }
  }
}

if (violations > 0) {
  console.error(`Found ${violations} exclusion violation(s).`);
  process.exit(1);
}

console.log(`[PASS] Checked ${files.length} files — zero exclusion violations.`);
