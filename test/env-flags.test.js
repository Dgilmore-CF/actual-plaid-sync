import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBooleanFlag } from '../src/env-flags.js';

test('boolean environment flags honor the explicit fallback and accepted true values', () => {
  assert.equal(parseBooleanFlag(undefined, false), false);
  assert.equal(parseBooleanFlag(undefined, true), true);
  for (const value of ['true', 'TRUE', '1', 'yes', 'on']) assert.equal(parseBooleanFlag(value), true);
  for (const value of ['false', '0', 'no', 'off', 'unexpected']) assert.equal(parseBooleanFlag(value), false);
});
