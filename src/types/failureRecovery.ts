import type {Order, PaymentTransaction} from './index';

export type SyncStatus = 'pending_sync' | 'syncing' | 'synced' | 'sync_failed';

export type SyncErrorKind = 'offline' | 'backend' | null;

export interface OfflineTransactionRecord {
  idempotencyKey: string;
  order: Order;
  payment: PaymentTransaction;
  syncStatus: SyncStatus;
  retryCount: number;
  errorKind: SyncErrorKind;
  lastError?: string;
  createdAtIso: string;
  updatedAtIso: string;
  syncedAtIso?: string;
}

export interface BackendLedgerEntry {
  idempotencyKey: string;
  orderId: string;
  paymentId: string;
  amountInr: number;
  syncedAtIso: string;
}

export interface SyncAttemptResult {
  ok: boolean;
  deduplicated?: boolean;
  errorKind: SyncErrorKind;
  errorMessage?: string;
  syncedAtIso?: string;
}

export interface DevFailureFlags {
  simulateOffline: boolean;
  simulateBackendFailure: boolean;
  simulateAiFailure: boolean;
}

export interface VoiceExtractionDraft {
  rawTranscript: string;
  customerName?: string;
  customerPhone?: string;
  villageAddress?: string;
  paymentMethod?: 'upi' | 'cod';
  confident: boolean;
}
