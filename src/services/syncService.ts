import type {
  DevFailureFlags,
  OfflineTransactionRecord,
  SyncAttemptResult,
} from '../types/failureRecovery';
import {putBackendLedgerIdempotent} from './offlineDb';

/**
 * Generates a unique idempotency key for each confirmed transaction.
 */
export function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `idem-${crypto.randomUUID()}`;
  }
  const rand = Math.random().toString(36).slice(2, 10);
  return `idem-${Date.now()}-${rand}`;
}

export interface SyncOptions {
  isOnline: boolean;
  devFlags: DevFailureFlags;
}

/**
 * Attempts to synchronize a single confirmed transaction with the backend.
 * Separates internet disconnection from backend server failures and enforces
 * idempotent deduplication via the transaction's idempotencyKey.
 */
export async function syncTransactionToBackend(
  record: OfflineTransactionRecord,
  options: SyncOptions,
): Promise<SyncAttemptResult> {
  // 1. Check internet connectivity first (offline is distinct from backend server errors)
  if (!options.isOnline || options.devFlags.simulateOffline) {
    return {
      ok: false,
      errorKind: 'offline',
      errorMessage: 'No internet connection. Saved locally and queued for automatic sync.',
    };
  }

  // Short realistic async round-trip so "Syncing" state is observable and race-free
  await new Promise((resolve) => setTimeout(resolve, 260));

  // Re-check connectivity after async delay
  if (
    (typeof navigator !== 'undefined' && !navigator.onLine) ||
    options.devFlags.simulateOffline
  ) {
    return {
      ok: false,
      errorKind: 'offline',
      errorMessage: 'Connection dropped before backend confirmation. Retained locally.',
    };
  }

  // 2. Check simulated backend failure (HTTP 503 / server unavailable)
  if (options.devFlags.simulateBackendFailure) {
    return {
      ok: false,
      errorKind: 'backend',
      errorMessage: 'Server error (503 Service Unavailable). Transaction safely preserved locally.',
    };
  }

  // 3. Optional external API endpoint if configured via environment variable
  const apiUrl = import.meta.env.VITE_SYNC_API_URL as string | undefined;
  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': record.idempotencyKey,
        },
        body: JSON.stringify({
          idempotencyKey: record.idempotencyKey,
          order: record.order,
          payment: record.payment,
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          errorKind: 'backend',
          errorMessage: `Backend rejected sync (HTTP ${response.status}). Data preserved locally.`,
        };
      }
    } catch (err) {
      const stillOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
      return {
        ok: false,
        errorKind: stillOnline ? 'backend' : 'offline',
        errorMessage:
          err instanceof Error
            ? `Backend unreachable: ${err.message}`
            : 'Backend unreachable. Data preserved locally.',
      };
    }
  }

  // 4. Commit to idempotent backend ledger (prevents duplicate financial records on retry)
  const syncedAtIso = new Date().toISOString();
  const {entry, deduplicated} = await putBackendLedgerIdempotent({
    idempotencyKey: record.idempotencyKey,
    orderId: record.order.id,
    paymentId: record.payment.id,
    amountInr: record.order.totalInr,
    syncedAtIso,
  });

  return {
    ok: true,
    deduplicated,
    errorKind: null,
    syncedAtIso: entry.syncedAtIso,
  };
}
