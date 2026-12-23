const test = require('node:test');
const assert = require('node:assert/strict');
const { analyzePassword } = require('../script.js');

test('empty string returns an empty state', () => assert.equal(analyzePassword('').empty, true));
test('non-string input is rejected', () => assert.throws(() => analyzePassword(null), TypeError));
test('short sample is Weak', () => assert.equal(analyzePassword('Ab1!').category, 'Weak'));
test('8 characters with 2 types is Moderate', () => assert.equal(analyzePassword('abcdefgh1').category, 'Moderate'));
test('12+ characters and 3+ types is Strong', () => assert.equal(analyzePassword('LongSample123!').category, 'Strong'));
test('8 digits alone remains Weak', () => assert.equal(analyzePassword('12345678').category, 'Weak'));
test('recommendations warn against reuse', () => assert.ok(analyzePassword('abc').recommendations.some(t => t.includes('never reuse'))));