import type {BackendLedgerEntry, OfflineTransactionRecord} from '../types/failureRecovery';

const DB_NAME = 'udyamika_failure_recovery_db';
const DB_VERSION = 1;
const STORE_TX = 'pending_transactions';
const STORE_LEDGER = 'backend_ledger';
const FALLBACK_TX_KEY = 'udyamika_idb_fallback_tx';
const FALLBACK_LEDGER_KEY = 'udyamika_idb_fallback_ledger';

function hasIndexedDb(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!hasIndexedDb()) {
      reject(new Error('IndexedDB is not available'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_TX)) {
        const txStore = db.createObjectStore(STORE_TX, {keyPath: 'idempotencyKey'});
        txStore.createIndex('syncStatus', 'syncStatus', {unique: false});
        txStore.createIndex('createdAtIso', 'createdAtIso', {unique: false});
      }
      if (!db.objectStoreNames.contains(STORE_LEDGER)) {
        db.createObjectStore(STORE_LEDGER, {keyPath: 'idempotencyKey'});
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });
}

function readFallbackMap<T>(storageKey: string): Record<string, T> {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function writeFallbackMap<T>(storageKey: string, data: Record<string, T>): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in fallback mode
  }
}

/**
 * Persists or updates a confirmed transaction record in IndexedDB keyed by idempotencyKey.
 */
export async function saveTransactionRecord(record: OfflineTransactionRecord): Promise<void> {
  if (!hasIndexedDb()) {
    const map = readFallbackMap<OfflineTransactionRecord>(FALLBACK_TX_KEY);
    map[record.idempotencyKey] = record;
    writeFallbackMap(FALLBACK_TX_KEY, map);
    return;
  }

  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_TX, 'readwrite');
    tx.objectStore(STORE_TX).put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Failed to write transaction to IndexedDB'));
    };
  });
}

/**
 * Loads all locally preserved transaction records sorted newest first.
 */
export async function getAllTransactionRecords(): Promise<OfflineTransactionRecord[]> {
  if (!hasIndexedDb()) {
    const map = readFallbackMap<OfflineTransactionRecord>(FALLBACK_TX_KEY);
    return Object.values(map).sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
  }

  const db = await openDatabase();
  return new Promise<OfflineTransactionRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_TX, 'readonly');
    const req = tx.objectStore(STORE_TX).getAll();
    req.onsuccess = () => {
      db.close();
      const rows = (req.result as OfflineTransactionRecord[]) || [];
      rows.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
      resolve(rows);
    };
    req.onerror = () => {
      db.close();
      reject(req.error || new Error('Failed to read transactions from IndexedDB'));
    };
  });
}

/**
 * Reads a single transaction record by its idempotencyKey.
 */
export async function getTransactionRecord(
  idempotencyKey: string,
): Promise<OfflineTransactionRecord | null> {
  if (!hasIndexedDb()) {
    const map = readFallbackMap<OfflineTransactionRecord>(FALLBACK_TX_KEY);
    return map[idempotencyKey] || null;
  }

  const db = await openDatabase();
  return new Promise<OfflineTransactionRecord | null>((resolve, reject) => {
    const tx = db.transaction(STORE_TX, 'readonly');
    const req = tx.objectStore(STORE_TX).get(idempotencyKey);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as OfflineTransactionRecord) || null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error || new Error('Failed to fetch transaction record'));
    };
  });
}

/**
 * Idempotent backend ledger write: returns deduplicated=true if the key already exists.
 */
export async function putBackendLedgerIdempotent(
  entry: BackendLedgerEntry,
): Promise<{entry: BackendLedgerEntry; deduplicated: boolean}> {
  if (!hasIndexedDb()) {
    const map = readFallbackMap<BackendLedgerEntry>(FALLBACK_LEDGER_KEY);
    if (map[entry.idempotencyKey]) {
      return {entry: map[entry.idempotencyKey], deduplicated: true};
    }
    map[entry.idempotencyKey] = entry;
    writeFallbackMap(FALLBACK_LEDGER_KEY, map);
    return {entry, deduplicated: false};
  }

  const db = await openDatabase();
  return new Promise<{entry: BackendLedgerEntry; deduplicated: boolean}>((resolve, reject) => {
    const tx = db.transaction(STORE_LEDGER, 'readwrite');
    const store = tx.objectStore(STORE_LEDGER);
    const getReq = store.get(entry.idempotencyKey);

    let resultEntry = entry;
    let deduplicated = false;

    getReq.onsuccess = () => {
      const existing = getReq.result as BackendLedgerEntry | undefined;
      if (existing) {
        resultEntry = existing;
        deduplicated = true;
      } else {
        store.put(entry);
      }
    };

    tx.oncomplete = () => {
      db.close();
      resolve({entry: resultEntry, deduplicated});
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error('Failed to write backend ledger'));
    };
  });
}

/**
 * Lists all backend ledger entries (used to verify zero duplicate financial records).
 */
export async function getAllBackendLedgerEntries(): Promise<BackendLedgerEntry[]> {
  if (!hasIndexedDb()) {
    const map = readFallbackMap<BackendLedgerEntry>(FALLBACK_LEDGER_KEY);
    return Object.values(map);
  }

  const db = await openDatabase();
  return new Promise<BackendLedgerEntry[]>((resolve, reject) => {
    const tx = db.transaction(STORE_LEDGER, 'readonly');
    const req = tx.objectStore(STORE_LEDGER).getAll();
    req.onsuccess = () => {
      db.close();
      resolve((req.result as BackendLedgerEntry[]) || []);
    };
    req.onerror = () => {
      db.close();
      reject(req.error || new Error('Failed to read backend ledger'));
    };
  });
}
