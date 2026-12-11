import React, {useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mic,
  MicOff,
  Minus,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {useFailureRecovery} from '../context/FailureRecoveryContext';
import {useVoiceInput} from '../hooks/useVoiceInput';
import {Order} from '../types';
import {extractCheckoutDetailsFromSpeech} from '../utils/voiceExtraction';
import {SyncStatusBadge} from './SyncStatusBadge';

export const CartDrawer: React.FC = () => {
  const {
    language,
    t,
    session,
    products,
    sellers,
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    placeOrder,
  } = useApp();

  const [customerName, setCustomerName] = useState(session?.name || 'Asha Kumari');
  const [customerPhone, setCustomerPhone] = useState(session?.phone || '9848055123');
  const [villageAddress, setVillageAddress] = useState('12 Temple Street, Rampur');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceWarning, setVoiceWarning] = useState<string | null>(null);

  const {transactions, retryTransaction} = useFailureRecovery();

  const {
    isListening: isVoiceListening,
    isTranscribing: isVoiceTranscribing,
    aiError: voiceAiError,
    errorReason: voiceErrorReason,
    liveTranscript: voiceLiveTranscript,
    lastPartialTranscript,
    clearError: clearVoiceError,
    toggleListening: toggleVoiceDetails,
  } = useVoiceInput(language, (transcript, meta) => {
    const draft = extractCheckoutDetailsFromSpeech(transcript, meta?.confidence);
    // Never auto-submit; populate recognized fields for user review and manual correction
    if (draft.customerName) setCustomerName(draft.customerName);
    if (draft.customerPhone) setCustomerPhone(draft.customerPhone);
    if (draft.villageAddress) setVillageAddress(draft.villageAddress);
    if (draft.paymentMethod && draft.confident) {
      setPaymentMethod(draft.paymentMethod);
    }
    setVoiceWarning(
      draft.confident ? t.aiManualFallbackHint : t.aiVoiceUncertainWarning,
    );
  });

  const voiceErrorMessage =
    voiceErrorReason === 'permission_denied'
      ? t.voiceErrPermission
      : voiceErrorReason === 'no_mic'
        ? t.voiceErrNoMic
        : voiceErrorReason === 'no_speech'
          ? t.voiceErrNoSpeech
          : voiceErrorReason === 'missing_api_key'
            ? t.voiceErrMissingKey
            : t.aiVoiceErrorDesc;

  if (!isCartOpen) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      isSubmitting ||
      cart.length === 0 ||
      !customerName.trim() ||
      !customerPhone.trim() ||
      !villageAddress.trim()
    ) {
      return;
    }
    setIsSubmitting(true);
    try {
      const order = await placeOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        villageAddress: villageAddress.trim(),
        paymentMethod,
      });
      setConfirmedOrder(order);
    } finally {
      setIsSubmitting(false);
    }
  };

  const liveConfirmedRecord = confirmedOrder?.idempotencyKey
    ? transactions.find((tx) => tx.idempotencyKey === confirmedOrder.idempotencyKey)
    : undefined;
  const activeConfirmStatus =
    liveConfirmedRecord?.syncStatus || confirmedOrder?.syncStatus || 'synced';
  const activeConfirmError =
    liveConfirmedRecord?.lastError || confirmedOrder?.syncError;

  const closeDrawer = () => {
    setConfirmedOrder(null);
    setVoiceWarning(null);
    clearVoiceError();
    setIsCartOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label={t.cartTitle}
    >
      <div className="w-full max-w-lg bg-[var(--bg-surface)] text-[var(--text-primary)] h-full flex flex-col border-l border-[var(--border-hairline)] overflow-hidden">
        <div className="p-5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4">
          <h2 className="text-xl font-display font-bold">{t.cartTitle}</h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label={t.closeModalBtn}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {confirmedOrder ? (
            <div className="bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-2xl p-6 space-y-4">
              {activeConfirmStatus === 'synced' ? (
                <>
                  <div className="flex items-center gap-3 text-[var(--accent-primary)]">
                    <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-display font-bold">
                      {t.orderSuccessTitle} ({confirmedOrder.id})
                    </h3>
                  </div>
                  <p className="text-base text-[var(--text-secondary)]">
                    {t.orderSuccessDesc}
                  </p>
                </>
              ) : activeConfirmStatus === 'sync_failed' ? (
                <>
                  <div className="flex items-center gap-3 text-[var(--accent-warm)]">
                    <AlertTriangle className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-display font-bold">
                      {t.orderSyncFailedTitle} ({confirmedOrder.id})
                    </h3>
                  </div>
                  <p className="text-base text-[var(--text-secondary)]">
                    {t.orderSyncFailedDesc}
                  </p>
                  {activeConfirmError && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[var(--accent-warm)] bg-[var(--accent-warm-soft)] border border-[var(--accent-warm)] rounded-lg px-3 py-2"
                    >
                      {activeConfirmError}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 text-[var(--accent-warm)]">
                    {activeConfirmStatus === 'syncing' ? (
                      <RefreshCw className="w-7 h-7 shrink-0 animate-spin" aria-hidden="true" />
                    ) : (
                      <Clock className="w-7 h-7 shrink-0" aria-hidden="true" />
                    )}
                    <h3 className="text-lg font-display font-bold">
                      {t.orderSavedOfflineTitle} ({confirmedOrder.id})
                    </h3>
                  </div>
                  <p className="text-base text-[var(--text-secondary)]">
                    {t.orderSavedOfflineDesc}
                  </p>
                </>
              )}

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-2 text-sm">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[var(--text-muted)]">{t.colStatus}</span>
                  <SyncStatusBadge
                    status={activeConfirmStatus}
                    idempotencyKey={confirmedOrder.idempotencyKey}
                    onRetry={
                      confirmedOrder.idempotencyKey
                        ? () => void retryTransaction(confirmedOrder.idempotencyKey!)
                        : undefined
                    }
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">{t.checkoutName}</span>
                  <span className="font-bold">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">{t.totalAmount}</span>
                  <span className="font-mono-tabular font-bold">₹{confirmedOrder.totalInr}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-sm cursor-pointer"
                >
                  {t.continueShopping}
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-base text-[var(--text-secondary)]">{t.cartEmpty}</p>
            </div>
          ) : (
            <>
              <ul className="space-y-4">
                {cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  const seller = sellers.find((s) => s.id === item.sellerId);
                  if (!product || !seller) return null;
                  const option = product.options.find((o) => o.weight === item.weight);

                  return (
                    <li
                      key={`${item.productId}-${item.weight}`}
                      className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-bold text-base text-[var(--text-primary)]">
                            {product.name[language]}
                          </div>
                          <div className="text-sm text-[var(--text-muted)]">
                            {seller.name[language]} · {option?.label[language] || item.weight}
                          </div>
                        </div>
                        <div className="font-mono-tabular font-bold text-base">
                          ₹{item.priceInr * item.quantity}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.weight, -1)}
                            aria-label="Decrease quantity"
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-mono-tabular font-bold w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.productId, item.weight, 1)}
                            aria-label="Increase quantity"
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.weight)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>{t.removeItem}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[var(--border-hairline)]">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">{t.subtotal}</span>
                    <span className="font-mono-tabular font-bold">₹{cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">{t.deliveryFee}</span>
                    <span className="font-bold text-[var(--accent-primary)]">{t.freeDelivery}</span>
                  </div>
                  <div className="flex justify-between text-lg pt-2 border-t border-[var(--border-hairline)]">
                    <span className="font-display font-bold">{t.totalAmount}</span>
                    <span className="font-mono-tabular font-bold">₹{cartSubtotal}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-muted)]">
                      {t.aiManualFallbackHint}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setVoiceWarning(null);
                        toggleVoiceDetails();
                      }}
                      aria-pressed={isVoiceListening}
                      className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer ${
                        isVoiceListening
                          ? 'bg-[var(--accent-warm)] text-white border-[var(--accent-warm)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      {isVoiceListening ? (
                        <MicOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Mic className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {isVoiceTranscribing
                          ? t.voiceTranscribing
                          : isVoiceListening
                            ? t.voiceListening
                            : t.aiVoiceCheckoutBtn}
                      </span>
                    </button>
                  </div>

                  {isVoiceListening && voiceLiveTranscript && (
                    <p role="status" className="text-xs font-semibold text-[var(--accent-primary)]">
                      “{voiceLiveTranscript}”
                    </p>
                  )}

                  {(voiceAiError || voiceWarning) && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-[var(--accent-warm-soft)] border border-[var(--accent-warm)] text-xs font-semibold text-[var(--accent-warm)] space-y-1"
                    >
                      <p>{voiceAiError ? voiceErrorMessage : voiceWarning}</p>
                      {lastPartialTranscript && (
                        <p className="font-mono-tabular text-[var(--text-primary)]">
                          “{lastPartialTranscript}”
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <label htmlFor="checkout-name" className="block text-sm font-bold mb-1">
                      {t.checkoutName}
                    </label>
                    <input
                      id="checkout-name"
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-sm font-bold mb-1">
                      {t.checkoutPhone}
                    </label>
                    <input
                      id="checkout-phone"
                      required
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-address" className="block text-sm font-bold mb-1">
                      {t.checkoutAddress}
                    </label>
                    <input
                      id="checkout-address"
                      required
                      type="text"
                      value={villageAddress}
                      onChange={(e) => setVillageAddress(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-bold mb-1.5">{t.paymentMethodLabel}</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        aria-pressed={paymentMethod === 'upi'}
                        className={`min-h-[46px] px-3 py-2 rounded-xl border-2 text-sm font-bold text-left cursor-pointer ${
                          paymentMethod === 'upi'
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {t.paymentUpi}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cod')}
                        aria-pressed={paymentMethod === 'cod'}
                        className={`min-h-[46px] px-3 py-2 rounded-xl border-2 text-sm font-bold text-left cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {t.paymentCod}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 font-bold text-base cursor-pointer"
                >
                  {t.placeOrderBtn} · ₹{cartSubtotal}
                </button>
              </form>
            </>
          )}

          {transactions.length > 0 && (
            <section
              aria-label={t.recentSyncActivityTitle}
              className="pt-5 border-t border-[var(--border-hairline)] space-y-3"
            >
              <h3 className="text-sm font-display font-bold text-[var(--text-primary)]">
                {t.recentSyncActivityTitle} ({transactions.length})
              </h3>
              <ul className="space-y-2">
                {transactions.slice(0, 5).map((tx) => (
                  <li
                    key={tx.idempotencyKey}
                    className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--text-primary)]">
                        {tx.order.id} · <span className="font-mono-tabular">₹{tx.order.totalInr}</span>
                      </div>
                      <div className="text-[var(--text-muted)] truncate">
                        {tx.order.customerName} · {tx.order.createdAt}
                      </div>
                    </div>
                    <SyncStatusBadge
                      status={tx.syncStatus}
                      idempotencyKey={tx.idempotencyKey}
                      onRetry={() => void retryTransaction(tx.idempotencyKey)}
                      compact
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
