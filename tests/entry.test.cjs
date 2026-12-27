const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

function run(outputDir) {
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), stdout);
  return stdout;
}

test('writes one holiday auto-reply to a new directory and replaces stale output', t => {
  const root = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'nested', 'output');
  const reply = run(dir);
  assert.match(reply, /^[^.!?\r\n]+[.!?]\n?$/);
  assert.match(reply, /out for New Year's Day/);
  assert.doesNotMatch(reply, /@|https?:|www\.|\b[\w-]+\.[a-z]{2,}\b/i);
  writeFileSync(join(dir, 'entry.txt'), 'stale');
  assert.equal(run(dir), reply);
});
