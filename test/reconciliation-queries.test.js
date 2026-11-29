import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { loadBalanceRefreshItem, recentSyncCounts } from '../src/reconciliation-queries.js';

test('balance refresh retains item_id for the recent sync counts query', () => {
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE items(item_id TEXT PRIMARY KEY,access_token_enc TEXT,last_error TEXT);
    CREATE TABLE sync_runs(item_id TEXT,started_at TEXT,added INTEGER,modified INTEGER,removed INTEGER);
    INSERT INTO items VALUES('item-a','encrypted','');
    INSERT INTO sync_runs VALUES('item-a',datetime('now'),3,2,1);`);

  const item = loadBalanceRefreshItem(db, 'item-a');
  assert.equal(item.item_id, 'item-a');
  const counts = recentSyncCounts(db, item.item_id);
  assert.equal(counts.added, 3);
  assert.equal(counts.modified, 2);
  assert.equal(counts.removed, 1);
  db.close();
});
