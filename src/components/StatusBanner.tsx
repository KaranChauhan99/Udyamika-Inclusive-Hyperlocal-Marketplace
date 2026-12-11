import React from 'react';
import {AlertTriangle, CheckCircle2, Clock, RefreshCw, WifiOff, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {useFailureRecovery} from '../context/FailureRecoveryContext';

export const StatusBanner: React.FC = () => {
  const {t} = useApp();
  const {
    isOnline,
    pendingCount,
    syncingCount,
    failedCount,
    notification,
    dismissNotification,
    syncAllPending,
  } = useFailureRecovery();

  const hasUnsynced = pendingCount > 0 || syncingCount > 0 || failedCount > 0;

  if (isOnline && !hasUnsynced && !notification) {
    return null;
  }

  const isAlert = !isOnline || failedCount > 0 || notification?.kind === 'sync_failed';

  return (
    <div
      role={isAlert ? 'alert' : 'status'}
      aria-live={isAlert ? 'assertive' : 'polite'}
      className={`border-b border-[var(--border-hairline)] ${
        !isOnline || failedCount > 0
          ? 'bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]'
          : 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          {!isOnline ? (
            <WifiOff className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          ) : syncingCount > 0 ? (
            <RefreshCw className="w-4 h-4 shrink-0 animate-spin mt-0.5 sm:mt-0" aria-hidden="true" />
          ) : failedCount > 0 ? (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          ) : pendingCount > 0 ? (
            <Clock className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className="w-4 h-4 shrink-0 text-[var(--accent-primary)] mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
          )}

          <div className="space-y-0.5">
            {!isOnline ? (
              <>
                <span className="font-bold">{t.offlineNoticeTitle}</span>
                <span className="hidden sm:inline"> — {t.offlineNoticeDesc}</span>
              </>
            ) : notification?.kind === 'sync_failed' || failedCount > 0 ? (
              <>
                <span className="font-bold">{t.syncFailedNoticeTitle}</span>
                {notification?.detail && (
                  <span className="hidden md:inline"> · {notification.detail}</span>
                )}
              </>
            ) : notification?.kind === 'restored' ? (
              <span className="font-bold">
                {t.restoredNoticeTitle} — {t.restoredNoticeDesc}
              </span>
            ) : notification?.kind === 'sync_success' ? (
              <span className="font-bold text-[var(--accent-primary)]">{t.syncSuccessNotice}</span>
            ) : (
              <span className="font-bold">{t.pendingQueueLabel}</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {hasUnsynced && (
            <span className="px-2.5 py-1 rounded-lg border border-current/25 bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs font-bold font-mono-tabular">
              {pendingCount > 0 && `${t.syncStatusPending}: ${pendingCount}`}
              {syncingCount > 0 &&
                `${pendingCount > 0 ? ' · ' : ''}${t.syncStatusSyncing}: ${syncingCount}`}
              {failedCount > 0 &&
                `${pendingCount > 0 || syncingCount > 0 ? ' · ' : ''}${t.syncStatusFailed}: ${failedCount}`}
            </span>
          )}

          {isOnline && (pendingCount > 0 || failedCount > 0) && syncingCount === 0 && (
            <button
              type="button"
              onClick={() => void syncAllPending()}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{failedCount > 0 ? t.retrySyncBtn : t.syncAllBtn}</span>
            </button>
          )}

          {notification && isOnline && !hasUnsynced && (
            <button
              type="button"
              onClick={dismissNotification}
              aria-label={t.closeModalBtn}
              className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
