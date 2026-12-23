const test = require('node:test');
const assert = require('node:assert/strict');
const { analyzePassword } = require('../script.js');

test('eight characters is recognized by the length check', () => {
  assert.equal(analyzePassword('aB234567').checks.length, true);
});

test('a long sample with three groups can be Strong without a symbol', () => {
  const result = analyzePassword('SecurePath2026');
  assert.equal(result.category, 'Strong');
  assert.equal(result.checks.symbol, false);
});

test('missing symbols produce a targeted suggestion', () => {
  const result = analyzePassword('SecurePath2026');
  assert.ok(result.recommendations.some((tip) => tip.includes('special character')));
});
