import test from 'node:test';
import assert from 'node:assert/strict';
import { redactDocument } from '../src/index.js';

const defaultScope = { regions: ['US', 'CA', 'GB', 'IN'], languages: ['en'] };

test('redacts an email and reports that detector', () => {
  const out = redactDocument('Write jane.doe@example.com about the filing.');
  assert.match(out.text, /^Write •+ about the filing\.$/);
  assert.equal(out.text.includes('jane.doe'), false);
  assert.deepEqual(out.findings, [{ type: 'email', label: 'Emails', count: 1 }]);
  assert.deepEqual(out.scope, defaultScope);
  assert.deepEqual(out.warnings, []);
});

test('leaves text that has no private fields', () => {
  const out = redactDocument('The hearing is on Tuesday.');
  assert.equal(out.text, 'The hearing is on Tuesday.');
  assert.deepEqual(out.findings, []);
  assert.deepEqual(out.scope, defaultScope);
  assert.deepEqual(out.warnings, []);
});

test('returns an empty document for empty input', () => {
  assert.deepEqual(redactDocument(''), { text: '', findings: [], scope: defaultScope, warnings: [] });
  assert.deepEqual(redactDocument(null), { text: '', findings: [], scope: defaultScope, warnings: [] });
});
