import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  getAllBackendLedgerEntries,
  getAllTransactionRecords,
  saveTransactionRecord,
} from '../services/offlineDb';
import {generateIdempotencyKey, syncTransactionToBackend} from '../services/syncService';
import type {Order, PaymentTransaction} from '../types';
import type {
  DevFailureFlags,
  OfflineTransactionRecord,
  SyncStatus,
} from '../types/failureRecovery';

const DEV_FLAGS_STORAGE_KEY = 'udyamika_dev_sim_flags';
const DEV_UNLOCK_STORAGE_KEY = 'udyamika_dev_tools';

const DEFAULT_DEV_FLAGS: DevFailureFlags = {
  simulateOffline: false,
  simulateBackendFailure: false,
  simulateAiFailure: false,
};

export interface ConnectionNotification {
  id: number;
  kind: 'offline' | 'restored' | 'sync_success' | 'sync_failed';
  detail?: string;
}

interface FailureRecoveryContextValue {
  isOnline: boolean;
  navigatorOnline: boolean;
  isHydrated: boolean;
  transactions: OfflineTransactionRecord[];
  pendingCount: number;
  syncingCount: number;
  failedCount: number;
  syncedCount: number;
  backendLedgerCount: number;
  notification: ConnectionNotification | null;
  dismissNotification: () => void;

  // Transaction queue & sync operations
  enqueueAndSyncTransaction: (input: {
    order: Order;
    payment: PaymentTransaction;
  }) => Promise<OfflineTransactionRecord>;
  retryTransaction: (idempotencyKey: string) => Promise<void>;
  syncAllPending: () => Promise<void>;

  // Developer-only simulation controls (never exposed to ordinary users)
  isDevToolsAvailable: boolean;
  devFlags: DevFailureFlags;
  setSimulateOffline: (value: boolean) => void;
  setSimulateBackendFailure: (value: boolean) => void;
  setSimulateAiFailure: (value: boolean) => void;
  resetDevSimulations: () => void;
}

const FailureRecoveryContext = createContext<FailureRecoveryContextValue | null>(null);

function checkDevToolsAvailability(): boolean {
  if (import.meta.env.DEV) return true;
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('dev') === '1') return true;
    return localStorage.getItem(DEV_UNLOCK_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export const FailureRecoveryProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [isDevToolsAvailable, setIsDevToolsAvailable] = useState<boolean>(checkDevToolsAvailability);
  const [navigatorOnline, setNavigatorOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine,
  );

  const [devFlags, setDevFlags] = useState<DevFailureFlags>(() => {
    if (!checkDevToolsAvailability()) return DEFAULT_DEV_FLAGS;
    try {
      const raw = sessionStorage.getItem(DEV_FLAGS_STORAGE_KEY);
      if (!raw) return DEFAULT_DEV_FLAGS;
      const parsed = JSON.parse(raw) as Partial<DevFailureFlags>;
      return {
        simulateOffline: Boolean(parsed.simulateOffline),
        simulateBackendFailure: Boolean(parsed.simulateBackendFailure),
        simulateAiFailure: Boolean(parsed.simulateAiFailure),
      };
    } catch {
      return DEFAULT_DEV_FLAGS;
    }
  });

  const [transactions, setTransactions] = useState<OfflineTransactionRecord[]>([]);
  const [backendLedgerCount, setBackendLedgerCount] = useState<number>(0);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const [notification, setNotification] = useState<ConnectionNotification | null>(null);

  const syncingKeysRef = useRef<Set<string>>(new Set());
  const transactionsRef = useRef<OfflineTransactionRecord[]>([]);
  transactionsRef.current = transactions;

  const isOnline = navigatorOnline && !devFlags.simulateOffline;
  const isOnlineRef = useRef<boolean>(isOnline);
  isOnlineRef.current = isOnline;

  const devFlagsRef = useRef<DevFailureFlags>(devFlags);
  devFlagsRef.current = devFlags;

  const prevOnlineRef = useRef<boolean>(isOnline);

  const pushNotification = useCallback(
    (kind: ConnectionNotification['kind'], detail?: string) => {
      setNotification({id: Date.now(), kind, detail});
    },
    [],
  );

  const dismissNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // Persist developer flags only across page refreshes in dev/unlocked sessions
  useEffect(() => {
    if (!isDevToolsAvailable) return;
    try {
      sessionStorage.setItem(DEV_FLAGS_STORAGE_KEY, JSON.stringify(devFlags));
    } catch {
      // Ignore storage errors
    }
  }, [devFlags, isDevToolsAvailable]);

  // Allow keyboard toggle (Ctrl+Shift+D) in non-dev environments for QA evaluators
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setIsDevToolsAvailable((prev) => {
          const next = !prev;
          try {
            if (next) localStorage.setItem(DEV_UNLOCK_STORAGE_KEY, 'true');
            else localStorage.removeItem(DEV_UNLOCK_STORAGE_KEY);
          } catch {
            // Ignore
          }
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Real browser online/offline listeners
  useEffect(() => {
    const handleOnline = () => setNavigatorOnline(true);
    const handleOffline = () => setNavigatorOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const refreshLedgerCount = useCallback(async () => {
    try {
      const entries = await getAllBackendLedgerEntries();
      setBackendLedgerCount(entries.length);
    } catch {
      // Ignore read errors
    }
  }, []);

  // Hydrate preserved offline & failed transactions from IndexedDB on load/reopen
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const stored = await getAllTransactionRecords();
        // Reset any interrupted "syncing" state from an abrupt tab close back to pending_sync
        const normalized: OfflineTransactionRecord[] = [];
        for (const rec of stored) {
          if (rec.syncStatus === 'syncing') {
            const fixed: OfflineTransactionRecord = {
              ...rec,
              syncStatus: 'pending_sync',
              updatedAtIso: new Date().toISOString(),
              order: {...rec.order, syncStatus: 'pending_sync'},
              payment: {...rec.payment, syncStatus: 'pending_sync'},
            };
            await saveTransactionRecord(fixed);
            normalized.push(fixed);
          } else {
            normalized.push(rec);
          }
        }
        if (active) {
          setTransactions(normalized);
          await refreshLedgerCount();
        }
      } finally {
        if (active) setIsHydrated(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [refreshLedgerCount]);

  const upsertLocalRecord = useCallback(async (record: OfflineTransactionRecord) => {
    await saveTransactionRecord(record);
    setTransactions((prev) => {
      const idx = prev.findIndex((r) => r.idempotencyKey === record.idempotencyKey);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = record;
        return next;
      }
      return [record, ...prev];
    });
  }, []);

  const syncSingleRecord = useCallback(
    async (record: OfflineTransactionRecord): Promise<OfflineTransactionRecord> => {
      const key = record.idempotencyKey;
      if (syncingKeysRef.current.has(key)) {
        return record;
      }
      if (record.syncStatus === 'synced') {
        return record;
      }

      syncingKeysRef.current.add(key);
      const nowIso = new Date().toISOString();

      const syncingRecord: OfflineTransactionRecord = {
        ...record,
        syncStatus: 'syncing',
        updatedAtIso: nowIso,
        order: {...record.order, syncStatus: 'syncing', syncError: undefined},
        payment: {...record.payment, syncStatus: 'syncing'},
      };
      await upsertLocalRecord(syncingRecord);

      try {
        const result = await syncTransactionToBackend(syncingRecord, {
          isOnline: isOnlineRef.current,
          devFlags: devFlagsRef.current,
        });

        const doneIso = new Date().toISOString();
        if (result.ok) {
          const syncedRecord: OfflineTransactionRecord = {
            ...syncingRecord,
            syncStatus: 'synced',
            errorKind: null,
            lastError: undefined,
            updatedAtIso: doneIso,
            syncedAtIso: result.syncedAtIso || doneIso,
            order: {...syncingRecord.order, syncStatus: 'synced', syncError: undefined},
            payment: {...syncingRecord.payment, syncStatus: 'synced'},
          };
          await upsertLocalRecord(syncedRecord);
          await refreshLedgerCount();
          return syncedRecord;
        }

        const nextStatus: SyncStatus =
          result.errorKind === 'offline' ? 'pending_sync' : 'sync_failed';
        const failedRecord: OfflineTransactionRecord = {
          ...syncingRecord,
          syncStatus: nextStatus,
          retryCount: syncingRecord.retryCount + (result.errorKind === 'backend' ? 1 : 0),
          errorKind: result.errorKind,
          lastError: result.errorMessage,
          updatedAtIso: doneIso,
          order: {
            ...syncingRecord.order,
            syncStatus: nextStatus,
            syncError: result.errorMessage,
          },
          payment: {...syncingRecord.payment, syncStatus: nextStatus},
        };
        await upsertLocalRecord(failedRecord);
        return failedRecord;
      } finally {
        syncingKeysRef.current.delete(key);
      }
    },
    [refreshLedgerCount, upsertLocalRecord],
  );

  const syncAllPending = useCallback(async () => {
    if (!isOnlineRef.current) {
      pushNotification('offline');
      return;
    }

    const candidates = transactionsRef.current.filter(
      (r) => r.syncStatus === 'pending_sync' || r.syncStatus === 'sync_failed',
    );
    if (candidates.length === 0) return;

    let syncedAny = 0;
    let failedAny = 0;
    let lastFailMessage: string | undefined;

    for (const candidate of candidates) {
      const updated = await syncSingleRecord(candidate);
      if (updated.syncStatus === 'synced') syncedAny += 1;
      else if (updated.syncStatus === 'sync_failed') {
        failedAny += 1;
        lastFailMessage = updated.lastError;
      }
    }

    if (failedAny > 0) {
      pushNotification('sync_failed', lastFailMessage);
    } else if (syncedAny > 0) {
      pushNotification('sync_success');
    }
  }, [pushNotification, syncSingleRecord]);

  const retryTransaction = useCallback(
    async (idempotencyKey: string) => {
      const target = transactionsRef.current.find((r) => r.idempotencyKey === idempotencyKey);
      if (!target) return;
      if (!isOnlineRef.current) {
        pushNotification('offline');
        return;
      }
      const updated = await syncSingleRecord(target);
      if (updated.syncStatus === 'synced') {
        pushNotification('sync_success');
      } else if (updated.syncStatus === 'sync_failed') {
        pushNotification('sync_failed', updated.lastError);
      }
    },
    [pushNotification, syncSingleRecord],
  );

  const enqueueAndSyncTransaction = useCallback(
    async ({order, payment}: {order: Order; payment: PaymentTransaction}) => {
      const idempotencyKey = order.idempotencyKey || generateIdempotencyKey();
      const nowIso = new Date().toISOString();
      const initialStatus: SyncStatus = isOnlineRef.current ? 'pending_sync' : 'pending_sync';

      const baseRecord: OfflineTransactionRecord = {
        idempotencyKey,
        order: {
          ...order,
          idempotencyKey,
          syncStatus: initialStatus,
        },
        payment: {
          ...payment,
          idempotencyKey,
          syncStatus: initialStatus,
        },
        syncStatus: initialStatus,
        retryCount: 0,
        errorKind: isOnlineRef.current ? null : 'offline',
        lastError: isOnlineRef.current
          ? undefined
          : 'Saved offline. Will synchronize automatically when internet returns.',
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      };

      // Step 1: Always persist to IndexedDB first before attempting network sync
      await upsertLocalRecord(baseRecord);

      if (!isOnlineRef.current) {
        pushNotification('offline');
        return baseRecord;
      }

      // Step 2: Attempt immediate backend synchronization
      const resultRecord = await syncSingleRecord(baseRecord);
      if (resultRecord.syncStatus === 'sync_failed') {
        pushNotification('sync_failed', resultRecord.lastError);
      }
      return resultRecord;
    },
    [pushNotification, syncSingleRecord, upsertLocalRecord],
  );

  // Detect connectivity transitions and trigger automatic synchronization on restoration
  useEffect(() => {
    const wasOnline = prevOnlineRef.current;
    prevOnlineRef.current = isOnline;

    if (wasOnline && !isOnline) {
      pushNotification('offline');
    } else if (!wasOnline && isOnline) {
      pushNotification('restored');
      void syncAllPending();
    }
  }, [isOnline, pushNotification, syncAllPending]);

  // Also auto-sync pending records on initial load/reopen if currently online
  useEffect(() => {
    if (!isHydrated || !isOnline) return;
    const hasPending = transactionsRef.current.some(
      (r) => r.syncStatus === 'pending_sync' || r.syncStatus === 'sync_failed',
    );
    if (hasPending) {
      void syncAllPending();
    }
  }, [isHydrated, isOnline, syncAllPending]);

  const setSimulateOffline = useCallback((value: boolean) => {
    setDevFlags((prev) => ({...prev, simulateOffline: value}));
  }, []);

  const setSimulateBackendFailure = useCallback((value: boolean) => {
    setDevFlags((prev) => ({...prev, simulateBackendFailure: value}));
  }, []);

  const setSimulateAiFailure = useCallback((value: boolean) => {
    setDevFlags((prev) => ({...prev, simulateAiFailure: value}));
  }, []);

  const resetDevSimulations = useCallback(() => {
    setDevFlags(DEFAULT_DEV_FLAGS);
  }, []);

  const counts = useMemo(() => {
    let pendingCount = 0;
    let syncingCount = 0;
    let failedCount = 0;
    let syncedCount = 0;
    for (const r of transactions) {
      if (r.syncStatus === 'pending_sync') pendingCount += 1;
      else if (r.syncStatus === 'syncing') syncingCount += 1;
      else if (r.syncStatus === 'sync_failed') failedCount += 1;
      else if (r.syncStatus === 'synced') syncedCount += 1;
    }
    return {pendingCount, syncingCount, failedCount, syncedCount};
  }, [transactions]);

  const value: FailureRecoveryContextValue = {
    isOnline,
    navigatorOnline,
    isHydrated,
    transactions,
    ...counts,
    backendLedgerCount,
    notification,
    dismissNotification,
    enqueueAndSyncTransaction,
    retryTransaction,
    syncAllPending,
    isDevToolsAvailable,
    devFlags,
    setSimulateOffline,
    setSimulateBackendFailure,
    setSimulateAiFailure,
    resetDevSimulations,
  };

  return (
    <FailureRecoveryContext.Provider value={value}>
      {children}
    </FailureRecoveryContext.Provider>
  );
};

export function useFailureRecovery() {
  const ctx = useContext(FailureRecoveryContext);
  if (!ctx) {
    throw new Error('useFailureRecovery must be used inside FailureRecoveryProvider');
  }
  return ctx;
}
