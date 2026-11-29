import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');

test('Production Compose defaults background sync to paused and leaves pending rows review-only', () => {
  const compose = read('../compose.portainer.yml');
  assert.match(compose, /SYNC_AUTOMATION_ENABLED: \$\{SYNC_AUTOMATION_ENABLED:-false\}/);
});

test('scheduler and Plaid webhook sync are both gated by the automation flag', () => {
  const server = read('../src/server.js');
  assert.match(server, /if \(config\.syncAutomationEnabled && request\.body\?\.item_id\)/);
  assert.match(server, /const scheduler = config\.syncAutomationEnabled\s*\?/);
  assert.match(server, /syncAutomationEnabled: config\.syncAutomationEnabled/);
});

test('sync keeps lifecycle reviews open and routes pending changes to review', () => {
  const sync = read('../src/sync.js');
  assert.doesNotMatch(sync, /recordReviewResolution/);
  assert.doesNotMatch(sync, /replacePendingInPlace/);
  assert.doesNotMatch(sync, /deleteTransaction/);
  assert.match(sync, /queueReview\(itemId, tx\.transaction_id, 'pending_to_posted_unmatched'/);
  assert.match(sync, /queueReview\(itemId, removed\.transaction_id, reason, payload/);
});
