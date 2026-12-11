import React from 'react';
import {Contrast, LogOut, Moon, ShoppingBasket, Sun, User, Wifi, WifiOff} from 'lucide-react';
import {useApp, TextScale} from '../context/AppContext';
import {useFailureRecovery} from '../context/FailureRecoveryContext';
import {SUPPORTED_LANGUAGES} from '../i18n/translations';
import {PortalView} from '../types';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    session,
    signOut,
    portal,
    setPortal,
    highContrast,
    toggleHighContrast,
    darkMode,
    toggleDarkMode,
    textScale,
    setTextScale,
    cartCount,
    setIsCartOpen,
  } = useApp();
  const {isOnline} = useFailureRecovery();

  const navItems: {id: PortalView; label: string}[] =
    session?.role === 'seller'
      ? [
          {id: 'seller-stats', label: t.navSellerStats},
          {id: 'seller-orders', label: t.navSellerOrders},
          {id: 'seller-products', label: t.navSellerProducts},
          {id: 'seller-schemes', label: t.navSellerSchemes},
        ]
      : session?.role === 'delivery'
        ? [{id: 'delivery', label: t.navDelivery}]
        : [{id: 'marketplace', label: t.navMarketplace}];

  const defaultPortal: PortalView =
    session?.role === 'seller'
      ? 'seller-stats'
      : session?.role === 'delivery'
        ? 'delivery'
        : 'marketplace';

  const roleBadgeLabel =
    session?.role === 'seller'
      ? t.sellerRoleBadge
      : session?.role === 'delivery'
        ? t.deliveryRoleBadge
        : t.buyerRoleBadge;

  const textScales: {id: TextScale; label: string}[] = [
    {id: 'normal', label: t.textNormal},
    {id: 'large', label: t.textLarge},
    {id: 'xlarge', label: t.textXLarge},
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setPortal(defaultPortal)}
            className="inline-flex items-center gap-2.5 text-xl font-display font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            <img
              src="/udyamika-logo.png"
              alt=""
              aria-hidden="true"
              className="w-9 h-9 rounded-xl object-cover border border-[var(--border-hairline)] shrink-0"
            />
            <span>{t.brandName}</span>
          </button>

          {/* Zone 2: Strict Role-Isolated Single-line Navigation */}
          <nav aria-label="Primary portals" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const active = portal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPortal(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-2 py-2 text-base font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hairline)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-lg"
            >
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    aria-pressed={active}
                    title={lang.nativeLabel}
                    className={`min-h-[36px] min-w-[36px] px-2.5 py-1 text-sm font-bold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                );
              })}
            </div>

            {session?.role === 'buyer' ? (
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`${t.cartButton} (${cartCount})`}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t.cartButton}</span>
                <span className="font-mono-tabular">({cartCount})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t.signOutBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Portal Navigation Row */}
        {navItems.length > 1 && (
          <nav
            aria-label="Mobile portals"
            className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 flex items-center justify-around overflow-x-auto"
          >
            {navItems.map((item) => {
              const active = portal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPortal(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-2.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                      : 'border-transparent text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Non-sticky Session & Accessibility Bar */}
      <div
        role="region"
        aria-label={t.a11yBarLabel}
        className="bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
              <User className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>{t.signedInAs}</span>
              <span>{session?.name}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent-primary)]">{roleBadgeLabel}</span>
            </span>

            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.signOutBtn}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-bold whitespace-nowrap shrink-0 ${
                isOnline
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] border-[var(--border-hairline)]'
                  : 'bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] border-[var(--accent-warm)]'
              }`}
            >
              {isOnline ? (
                <Wifi className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isOnline ? t.onlineBadge : t.offlineBadge}</span>
            </span>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-pressed={darkMode}
              className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                darkMode
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {darkMode ? t.lightModeToggle : t.darkModeToggle}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                highContrast
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{highContrast ? t.highContrastOn : t.highContrastToggle}</span>
            </button>

            <div
              role="group"
              aria-label={t.textSizeLabel}
              className="flex items-center gap-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-1"
            >
              <span className="px-2 text-xs font-semibold text-[var(--text-secondary)] hidden sm:inline">
                {t.textSizeLabel}:
              </span>
              {textScales.map((s) => {
                const active = textScale === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTextScale(s.id)}
                    aria-pressed={active}
                    className={`min-h-[34px] min-w-[36px] px-2.5 py-1 rounded text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
