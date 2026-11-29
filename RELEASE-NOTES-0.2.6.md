# Actual Plaid Sync 0.2.6 (candidate)

This guarded diagnostic follow-up builds on 0.2.5. It keeps automated sync paused by default and prevents sync from automatically changing lifecycle reviews or deleting removed pending transactions. It does not claim to fix the observed SQLite binding failure.

## Changes

- Default scheduled and webhook-triggered sync to paused; manual **Sync now** and **Sync Item** remain available.
- Route pending-to-posted and removed-transaction events to Review instead of automatically replacing/deleting transactions or resolving reviews.
- Expose the automation state in `/api/status` and show it prominently in the dashboard.
- Preserve the per-Item Plaid status indicator and safe sync-stage diagnostics from 0.2.5.

No Starting Balances are adjusted. Posted transactions are not deleted. Diagnostic migrations affect only the companion SQLite database; a verified backup and separate Production Stack approval are required before deployment.

## Validation

Production remains paused. The read-only ledger comparison found eight additional Plaid-imported rows since the 2026-11-09 baseline, with no existing row modifications/removals and unchanged Starting Balance rows. Keep reviews open and require explicit confirmation before running a controlled diagnostic sync.
