import React from 'react';
import {AlertTriangle, CheckCircle2, Clock, RefreshCw} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {useFailureRecovery} from '../context/FailureRecoveryContext';
import type {SyncStatus} from '../types/failureRecovery';

interface SyncStatusBadgeProps {
  status?: SyncStatus;
  idempotencyKey?: string;
  onRetry?: () => void;
  showRetry?: boolean;
  compact?: boolean;
}

export const SyncStatusBadge: React.FC<SyncStatusBadgeProps> = ({
  status = 'synced',
  idempotencyKey,
  onRetry,
  showRetry = true,
  compact = false,
}) => {
  const {t} = useApp();
  const {isOnline} = useFailureRecovery();

  const meta =
    status === 'pending_sync'
      ? {
          label: t.syncStatusPending,
          icon: <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
          cls: 'border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]',
        }
      : status === 'syncing'
        ? {
            label: t.syncStatusSyncing,
            icon: <RefreshCw className="w-3.5 h-3.5 shrink-0 animate-spin" aria-hidden="true" />,
            cls: 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]',
          }
        : status === 'sync_failed'
          ? {
              label: t.syncStatusFailed,
              icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
              cls: 'border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]',
            }
          : {
              label: t.syncStatusSynced,
              icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
              cls: 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--accent-primary)]',
            };

  const canRetry =
    showRetry && onRetry && isOnline && (status === 'sync_failed' || status === 'pending_sync');

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span
        title={idempotencyKey ? `${t.idempotencyKeyLabel}: ${idempotencyKey}` : undefined}
        className={`inline-flex items-center gap-1.5 rounded-lg border font-bold whitespace-nowrap ${
          compact ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs sm:text-sm'
        } ${meta.cls}`}
      >
        {meta.icon}
        <span>{meta.label}</span>
      </span>

      {canRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)] text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.retrySyncBtn}</span>
        </button>
      )}
    </span>
  );
};
