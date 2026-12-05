import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const COVERAGE_DIMENSIONS = [
  'smoke', 'functional', 'boundary', 'extreme', 'negative_input', 'state_transition',
  'authorization_isolation', 'contract', 'persistence', 'concurrency_idempotency',
  'resilience_recovery', 'compatibility', 'performance_capacity',
  'accessibility_usability', 'deployment_rollback',
];

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(baseFile), target.split('#')[0]);
    assert.ok(fs.existsSync(resolved), `broken link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every allowlisted file', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'professional-testing');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing file: ${relative}`);
  }
});

test('SKILL.md and README.md frontmatter and links are valid', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(skill, /^---\r?\n[\s\S]*?^name:\s*professional-testing\s*$[\s\S]*?\r?\n---/m);
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('schema-v2 manifest, packet, and ledger templates satisfy schema invariants', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/test-cases-manifest.v2.json'), 'utf8'));
  const packet = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/execution-packet.json'), 'utf8'));
  const ledger = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/result-ledger.json'), 'utf8'));

  assert.equal(manifest.schemaVersion, 2);
  assert.deepEqual(Object.keys(manifest.coverageDimensions), COVERAGE_DIMENSIONS);
  for (const tc of manifest.cases) {
    assert.match(tc.id, /^[A-Z0-9][A-Z0-9_-]*-TC-[0-9]{3,}$/);
    assert.ok(manifest.shared.actors[tc.ctx.actor]);
    assert.ok(manifest.shared.environments[tc.ctx.environment]);
    for (const dataId of tc.ctx.data) assert.ok(manifest.shared.data[dataId]);
  }
  assert.equal(packet.packetSchemaVersion, 1);
  assert.equal(packet.selectedCount, packet.cases.length);
  assert.equal(ledger.schemaVersion, 1);
  assert.ok(Array.isArray(ledger.sessions) && ledger.sessions.length > 0);
});

test('no personal home paths or private emails appear in shipped files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.doesNotMatch(content, /\/Users\/|C:\\Users\\|@gmail\.com|@yahoo\.com/i, relative);
  }
});
