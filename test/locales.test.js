import test from 'node:test';
import assert from 'node:assert/strict';
import { createDetector } from '../src/detect/patterns.js';

test('Hindi-labelled Aadhaar is found when hi is in scope', () => {
  const detector = createDetector({ regions: ['IN'], languages: ['en', 'hi'] });
  const text = 'आधार संख्या: 2341 2341 2346 जारी';
  const hits = detector.findSensitive(text, ['aadhaar']);
  assert.equal(hits.length, 1);
  assert.equal(text.slice(hits[0].start, hits[0].end), '2341 2341 2346');
  assert.equal(detector.ocrLanguages, 'eng+hin');
});

test('Devanagari digits map to ASCII without moving offsets', () => {
  const detector = createDetector({ regions: ['IN'], languages: ['hi'] });
  const text = 'आधार: २३४१ २३४१ २३४६';
  const hits = detector.findSensitive(text, ['aadhaar']);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].start, text.indexOf('२'));
  assert.equal(text.slice(hits[0].start, hits[0].end), '२३४१ २३४१ २३४६');
});

test('rejects a language pack whose digits are not one code unit', () => {
  assert.throws(
    () => createDetector({
      regions: ['IN'],
      languages: [{
        schema: 1,
        id: 'xx',
        scripts: ['Latin'],
        ocr: [],
        digits: { '१०': '10' },
      }],
    }),
    /one UTF-16 code unit/,
  );
});
