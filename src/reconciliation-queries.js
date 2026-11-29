export function loadBalanceRefreshItem(database, itemId) {
  return database.prepare(`SELECT item_id,access_token_enc,last_error FROM items WHERE item_id=?`).get(itemId);
}

export function recentSyncCounts(database, itemId) {
  return database.prepare(`SELECT COALESCE(SUM(added),0) AS added,COALESCE(SUM(modified),0) AS modified,
    COALESCE(SUM(removed),0) AS removed FROM sync_runs
    WHERE item_id=? AND started_at>=datetime('now','-7 days')`).get(itemId);
}
