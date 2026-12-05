import test from 'node:test';
import assert from 'node:assert/strict';
import {
  defaultLanguagePrefs, loadLanguagePrefs, saveLanguagePrefs, normalizeLanguagePrefs,
  languagesFromPrefs, prefsFromLanguages,
} from '../src/prefs/languages.js';

test('default language prefs are English only', () => {
  const prefs = loadLanguagePrefs({ getItem() { return null; } });
  assert.deepEqual(prefs, defaultLanguagePrefs());
  assert.deepEqual(languagesFromPrefs(prefs), ['en']);
});

test('Hindi can be turned on and English stays on', () => {
  const prefs = saveLanguagePrefs({ hi: true, en: false }, {
    setItem() {},
  });
  assert.equal(prefs.hi, true);
  assert.equal(prefs.en, true);
  assert.deepEqual(languagesFromPrefs(prefs), ['en', 'hi']);
  assert.deepEqual(prefsFromLanguages(['en', 'hi']), { en: true, hi: true });
});

test('broken storage does not enable Hindi', () => {
  assert.deepEqual(loadLanguagePrefs({ getItem() { return '{'; } }), defaultLanguagePrefs());
  const weird = normalizeLanguagePrefs({ hi: 'yes', en: false, ta: true });
  assert.equal(weird.hi, false);
  assert.equal(weird.en, true);
  assert.equal(weird.ta, undefined);
});
