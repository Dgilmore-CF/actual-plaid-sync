# Actual Plaid Sync 0.2.7

This patch fixes the reconciliation-stage SQLite binding failure found in Production: the balance refresh now loads the Item ID required by the recent-sync-count query. It includes a regression test for that query.

## Safety and diagnostics

- Keep scheduled and webhook-triggered sync paused by default; manual sync remains available.
- Keep pending-to-posted and removed-transaction changes in Review for an explicit operator decision.
- Preserve the 0.2.5 per-Item Plaid status indicator and sanitized error-stage diagnostics from 0.2.6.

This release has passed local and CI tests, but the fix has not yet been verified in Production. The latest controlled run added 8 `tx_map` rows and 7 open Production reviews before failing in reconciliation; the post-run Actual ledger has not been re-compared. Create and verify a fresh backup, then obtain separate Portainer Stack update confirmation before deploying. Do not resolve/archive the existing Production reviews automatically.
