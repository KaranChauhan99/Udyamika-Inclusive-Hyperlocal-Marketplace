import React, {useState} from 'react';
import {
  AlertTriangle,
  Database,
  MicOff,
  RefreshCw,
  RotateCcw,
  ServerCrash,
  Wifi,
  WifiOff,
  Wrench,
  X,
} from 'lucide-react';
import {useFailureRecovery} from '../context/FailureRecoveryContext';

/**
 * Developer-only failure-path testing panel.
 * Only rendered in development mode or when explicitly unlocked via ?dev=1 / Ctrl+Shift+D.
 * Never exposed to ordinary users in normal production builds.
 */
export const DevFailurePanel: React.FC = () => {
  const {
    isDevToolsAvailable,
    isOnline,
    devFlags,
    setSimulateOffline,
    setSimulateBackendFailure,
    setSimulateAiFailure,
    resetDevSimulations,
    syncAllPending,
    retryTransaction,
    transactions,
    backendLedgerCount,
    pendingCount,
    failedCount,
    syncedCount,
  } = useFailureRecovery();

  const [isOpen, setIsOpen] = useState(false);

  if (!isDevToolsAvailable) {
    return null;
  }

  return (
    <aside
      aria-label="Developer Failure Simulator"
      className="fixed bottom-4 right-4 z-50 max-w-[360px] w-auto"
    >
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-subtle)] text-xs font-bold cursor-pointer"
        >
          <Wrench className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
          <span>Dev Failure Sim</span>
          {(!isOnline || devFlags.simulateBackendFailure || devFlags.simulateAiFailure) && (
            <span className="px-1.5 py-0.5 rounded bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] font-mono-tabular">
              ACTIVE
            </span>
          )}
        </button>
      ) : (
        <div className="w-[340px] sm:w-[360px] rounded-2xl border-2 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xl overflow-hidden">
          <div className="px-4 py-3 bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Wrench className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>Developer Failure Simulator</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close developer simulator"
              className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs">
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setSimulateOffline(!devFlags.simulateOffline)}
                aria-pressed={devFlags.simulateOffline}
                className={`flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-xl border font-bold cursor-pointer ${
                  devFlags.simulateOffline
                    ? 'border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {devFlags.simulateOffline ? (
                    <Wifi className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {devFlags.simulateOffline
                      ? 'Restore Internet Connection'
                      : 'Simulate Internet Disconnection'}
                  </span>
                </span>
                <span className="font-mono-tabular">
                  {devFlags.simulateOffline ? 'OFFLINE' : 'ON'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSimulateAiFailure(!devFlags.simulateAiFailure)}
                aria-pressed={devFlags.simulateAiFailure}
                className={`flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-xl border font-bold cursor-pointer ${
                  devFlags.simulateAiFailure
                    ? 'border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <MicOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Simulate AI Extraction Failure</span>
                </span>
                <span className="font-mono-tabular">
                  {devFlags.simulateAiFailure ? 'FAILING' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSimulateBackendFailure(!devFlags.simulateBackendFailure)}
                aria-pressed={devFlags.simulateBackendFailure}
                className={`flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-xl border font-bold cursor-pointer ${
                  devFlags.simulateBackendFailure
                    ? 'border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <ServerCrash className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Simulate Backend Sync Failure</span>
                </span>
                <span className="font-mono-tabular">
                  {devFlags.simulateBackendFailure ? '503 ERR' : 'OFF'}
                </span>
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void syncAllPending()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Manual Retry Sync</span>
              </button>

              <button
                type="button"
                onClick={resetDevSimulations}
                className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-bold cursor-pointer"
                title="Reset all simulation flags"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2">
              <div className="flex items-center justify-between font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>IndexedDB Queue</span>
                </span>
                <span className="font-mono-tabular">
                  P:{pendingCount} · F:{failedCount} · S:{syncedCount} · Ledger:{backendLedgerCount}
                </span>
              </div>

              {transactions.length === 0 ? (
                <p className="text-[var(--text-muted)]">
                  No queued transactions yet. Place an order to test offline/backend/sync states.
                </p>
              ) : (
                <ul className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                  {transactions.slice(0, 6).map((tx) => (
                    <li
                      key={tx.idempotencyKey}
                      className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-mono-tabular font-bold truncate">
                          {tx.order.id} · ₹{tx.order.totalInr}
                        </div>
                        <div className="font-mono-tabular text-[10px] text-[var(--text-muted)] truncate">
                          {tx.idempotencyKey} (retries: {tx.retryCount})
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="font-mono-tabular font-bold">
                          {tx.syncStatus === 'sync_failed' && (
                            <AlertTriangle
                              className="w-3.5 h-3.5 inline mr-1 text-[var(--accent-warm)]"
                              aria-hidden="true"
                            />
                          )}
                          {tx.syncStatus}
                        </span>
                        {tx.syncStatus !== 'synced' && isOnline && (
                          <button
                            type="button"
                            onClick={() => void retryTransaction(tx.idempotencyKey)}
                            className="px-1.5 py-0.5 rounded border border-[var(--accent-primary)] text-[var(--accent-primary)] font-bold cursor-pointer"
                          >
                            Retry
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
