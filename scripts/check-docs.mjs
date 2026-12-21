// Repository document validation only; this does not test an application.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const errors = [];
const ignored = new Set(['.git', 'node_modules', '.next', '.impeccable']);
function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (ignored.has(entry.name) || entry.isSymbolicLink()) return [];
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
const markdown = walk(root).filter((path) => path.endsWith('.md'));
let links = 0;
for (const path of markdown) {
  const name = relative(root, path).split(sep).join('/');
  const body = readFileSync(path, 'utf8');
  const prose = body.replace(/```[\s\S]*?```/g, '');
  for (const match of prose.matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
    const target = match[1];
    if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(target)) continue;
    const local = decodeURIComponent(target.split('#')[0]);
    if (!existsSync(resolve(dirname(path), local))) {
      errors.push(`${name}: broken local link: ${target}`);
    }
    links += 1;
  }
  if (!body.endsWith('\n')) errors.push(`${name}: missing final newline`);
  if (/\r/.test(body)) errors.push(`${name}: CRLF instead of LF`);
  if (body.split('\n').some((line) => /[\t ]+$/.test(line))) {
    errors.push(`${name}: trailing whitespace`);
  }
  if (name !== 'MEMORY.md' && !name.includes('/archive/')) {
    for (const stale of [
      'Use exactly three pilot service categories',
      'Do not ship product features first.',
      'do not justify build by CV value',
      'RLS can be tightened/disabled',
      'terms-20180207',
    ]) {
      if (body.includes(stale)) errors.push(`${name}: stale policy: ${stale}`);
    }
  }
}
const adrDirectory = join(root, 'docs', 'architecture', 'adr');
const adrs = markdown.filter((path) => dirname(path) === adrDirectory && /^\d{4}-.+\.md$/.test(basename(path)));
const index = readFileSync(join(adrDirectory, 'README.md'), 'utf8');
const ids = new Set();
for (const path of adrs) {
  const body = readFileSync(path, 'utf8');
  const name = basename(path);
  const id = name.slice(0, 4);
  if (ids.has(id)) errors.push(`Duplicate ADR ID: ${id}`);
  ids.add(id);
  if (!index.includes(`](${name})`)) errors.push(`ADR not indexed: ${name}`);
  for (const section of ['Context', 'Options considered', 'Decision', 'Consequences', 'Rollback', 'Revisit trigger']) {
    if (!body.includes(`## ${section}\n`)) errors.push(`${name}: missing ${section}`);
  }
  if (!/^- Status: (proposed|accepted|superseded|rejected)$/m.test(body)) {
    errors.push(`${name}: invalid status`);
  }
}
const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const nodeVersion = readFileSync(join(root, '.nvmrc'), 'utf8').trim();
if (!/^\d+\.\d+\.\d+$/.test(nodeVersion) || manifest.engines.node !== nodeVersion) {
  errors.push('Node pin mismatch: package.json vs .nvmrc');
}
if (!/^pnpm@\d+\.\d+\.\d+$/.test(manifest.packageManager)) errors.push('pnpm must be pinned');
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log(`PASS: ${markdown.length} Markdown files, ${links} local path links, ${adrs.length} ADRs, runtime pins.`);
  console.log('Scope: local paths and document structure only; no external URL, anchor, UI, app or provider verification.');
}
