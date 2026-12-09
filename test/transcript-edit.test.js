import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTranscriptEdit } from '../src/review/transcriptEdit.js';

test('a person edit is what Copy and Save release while the auto text is unchanged', () => {
  const out = resolveTranscriptEdit('Mail ••••', 'Mail •••• (fixed)', 'Mail ••••');
  assert.equal(out.text, 'Mail •••• (fixed)');
  assert.equal(out.edit, 'Mail •••• (fixed)');
  assert.equal(out.base, 'Mail ••••');
});

test('an edit is dropped when boxes change the auto-masked reading', () => {
  const out = resolveTranscriptEdit('Mail ••••••', 'Mail •••• (fixed)', 'Mail ••••');
  assert.equal(out.text, 'Mail ••••••');
  assert.equal(out.edit, null);
  assert.equal(out.base, 'Mail ••••••');
});

test('with no edit, the auto-masked reading is used', () => {
  const out = resolveTranscriptEdit('Hello ••••', null, null);
  assert.equal(out.text, 'Hello ••••');
  assert.equal(out.edit, null);
  assert.equal(out.base, 'Hello ••••');
});
