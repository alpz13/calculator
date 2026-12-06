const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, parseInteger } = require('../script.js');

test('add sums two integers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract produces a negative result', () => {
  assert.strictEqual(subtract(3, 5), -2);
});

test('parseInteger rejects a decimal value', () => {
  const result = parseInteger('2.5');
  assert.strictEqual(result.ok, false);
  assert.match(result.reason, /not an integer/);
});

test('parseInteger rejects a non-numeric value', () => {
  const result = parseInteger('abc');
  assert.strictEqual(result.ok, false);
  assert.match(result.reason, /not an integer/);
});
