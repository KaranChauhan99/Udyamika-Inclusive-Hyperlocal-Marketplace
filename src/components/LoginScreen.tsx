import React, {useState} from 'react';
import {
  Accessibility,
  ArrowLeft,
  Bike,
  Contrast,
  Footprints,
  Moon,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Store,
  Sun,
  Truck,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SUPPORTED_LANGUAGES} from '../i18n/translations';
import {AuthRole, TransportMode, TrustBadgeType} from '../types';

interface LoginScreenProps {
  initialRole?: AuthRole;
  initialMode?: 'signin' | 'create';
  onBackToHome?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  initialRole = 'buyer',
  initialMode = 'signin',
  onBackToHome,
}) => {
  const {
    language,
    setLanguage,
    t,
    highContrast,
    toggleHighContrast,
    darkMode,
    toggleDarkMode,
    sellers,
    partnerProfile,
    loginAsBuyer,
    loginAsExistingSeller,
    registerAndLoginSeller,
    loginAsDeliveryPartner,
  } = useApp();

  // Amazon-style single focused auth card state
  const [role, setRole] = useState<AuthRole>(initialRole);
  const [authMode, setAuthMode] = useState<'signin' | 'create'>(initialMode);

  // Shared credentials fields for Sign-In feel
  const [buyerName, setBuyerName] = useState('Asha Kumari');
  const [buyerPhone, setBuyerPhone] = useState('9848055123');
  const [pinCode, setPinCode] = useState('1234');

  // Seller Sign-In & Create Account fields
  const [selectedSellerId, setSelectedSellerId] = useState(sellers[0]?.id || 'usha');
  const [newSellerName, setNewSellerName] = useState('');
  const [newSellerPhone, setNewSellerPhone] = useState('');
  const [newSellerVillage, setNewSellerVillage] = useState('');
  const [newSellerBadge, setNewSellerBadge] = useState<TrustBadgeType>('women_owned');
  const [newSellerStory, setNewSellerStory] = useState('');
  const [newSellerUpi, setNewSellerUpi] = useState('');

  // Delivery Partner Sign-In & Create Account fields
  const [partnerName, setPartnerName] = useState(partnerProfile.name || 'Ravi Kumar');
  const [partnerPhone, setPartnerPhone] = useState(partnerProfile.phone || '9849077661');
  const [partnerVillage, setPartnerVillage] = useState(
    partnerProfile.village || 'Rampur Ward 4',
  );
  const [partnerRole, setPartnerRole] = useState<TransportMode>(partnerProfile.role || 'bicycle');
  const [partnerSpecialNeeds, setPartnerSpecialNeeds] = useState(
    partnerProfile.specialNeedsSupport,
  );
  const [partnerPrefs, setPartnerPrefs] = useState<string[]>(
    partnerProfile.accessibilityPrefs,
  );

  const deliveryRoles: {id: TransportMode; label: string; icon: React.ReactNode}[] = [
    {id: 'walking', label: t.modeWalking, icon: <Footprints className="w-4 h-4 shrink-0" aria-hidden="true" />},
    {id: 'bicycle', label: t.modeBicycle, icon: <Bike className="w-4 h-4 shrink-0" aria-hidden="true" />},
    {id: 'e_rickshaw', label: t.modeERickshaw, icon: <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />},
    {id: 'packaging', label: t.modePackaging, icon: <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />},
  ];

  const accommodationOptions = [
    {id: 'audio', label: t.prefAudioGuidance},
    {id: 'light', label: t.prefNoHeavyLift},
    {id: 'morning', label: t.prefMorningHours},
    {id: 'ground', label: t.prefGroundPickup},
  ];

  const togglePartnerPref = (prefId: string) => {
    setPartnerPrefs((prev) =>
      prev.includes(prefId) ? prev.filter((p) => p !== prefId) : [...prev, prefId],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (role === 'buyer') {
      if (!buyerName.trim() || !buyerPhone.trim()) return;
      loginAsBuyer(buyerName.trim(), buyerPhone.trim());
      return;
    }

    if (role === 'seller') {
      if (authMode === 'signin') {
        loginAsExistingSeller(selectedSellerId);
      } else {
        if (!newSellerName.trim() || !newSellerPhone.trim() || !newSellerVillage.trim()) return;
        registerAndLoginSeller({
          name: newSellerName,
          phone: newSellerPhone,
          village: newSellerVillage,
          badge: newSellerBadge,
          story: newSellerStory,
          upiId: newSellerUpi,
        });
      }
      return;
    }

    if (role === 'delivery') {
      if (!partnerName.trim() || !partnerPhone.trim() || !partnerVillage.trim()) return;
      loginAsDeliveryPartner({
        name: partnerName.trim(),
        phone: partnerPhone.trim(),
        village: partnerVillage.trim(),
        role: partnerRole,
        specialNeedsSupport: partnerSpecialNeeds,
        accessibilityPrefs: partnerSpecialNeeds ? partnerPrefs : [],
      });
    }
  };

  const roleTabs: {id: AuthRole; label: string; icon: React.ReactNode}[] = [
    {id: 'buyer', label: t.buyerRoleBadge, icon: <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />},
    {id: 'seller', label: t.sellerRoleBadge, icon: <Store className="w-4 h-4 shrink-0" aria-hidden="true" />},
    {id: 'delivery', label: t.deliveryRoleBadge, icon: <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />},
  ];

  const pickedSeller = sellers.find((s) => s.id === selectedSellerId);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Accessibility & Language Bar */}
      <header className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBackToHome && (
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.backToHomeBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2.5 text-xl font-display font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <img
                src="/udyamika-logo.png"
                alt=""
                aria-hidden="true"
                className="w-9 h-9 rounded-xl object-cover border border-[var(--border-hairline)] shrink-0"
              />
              <span>{t.brandName}</span>
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-pressed={darkMode}
              aria-label={darkMode ? t.lightModeToggle : t.darkModeToggle}
              className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                darkMode
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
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
              className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
              }`}
            >
              <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {highContrast ? t.highContrastOn : t.highContrastToggle}
              </span>
            </button>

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
                    className={`min-h-[34px] px-2.5 py-1 text-xs sm:text-sm font-bold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
          </div>
        </div>
      </header>

      {/* Amazon-style Centered Single-Column Sign-In / Create Account Flow */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[480px] space-y-6">
          {/* Brand Logo Lockup */}
          <div className="text-center space-y-1.5">
            <div className="text-3xl font-display font-extrabold tracking-tight text-[var(--text-primary)]">
              {t.brandName}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
              {t.heroKicker}
            </p>
          </div>

          {/* Primary Amazon-style Auth Card */}
          <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h1 className="text-2xl font-display font-extrabold text-[var(--text-primary)]">
                {authMode === 'signin' ? t.amazonSignInTitle : t.amazonCreateTitle}
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">{t.loginSubheading}</p>
            </div>

            {/* Account Role Switcher: Buyer | Seller | Delivery Partner */}
            <div
              role="group"
              aria-label="Account role"
              className="grid grid-cols-3 gap-1.5 p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-xl"
            >
              {roleTabs.map((tab) => {
                const active = role === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRole(tab.id)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 min-h-[44px] px-2 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.icon}
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* BUYER ACCOUNT */}
              {role === 'buyer' && (
                <>
                  <p className="text-xs text-[var(--text-secondary)]">{t.roleBuyerDesc}</p>
                  {authMode === 'create' && (
                    <div>
                      <label htmlFor="buyer-name" className="block text-sm font-bold mb-1">
                        {t.checkoutName}
                      </label>
                      <input
                        id="buyer-name"
                        required
                        type="text"
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                      />
                    </div>
                  )}

                  {authMode === 'signin' && (
                    <div>
                      <label htmlFor="buyer-signin-name" className="block text-sm font-bold mb-1">
                        {t.checkoutName}
                      </label>
                      <input
                        id="buyer-signin-name"
                        required
                        type="text"
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="buyer-phone" className="block text-sm font-bold mb-1">
                      {t.checkoutPhone}
                    </label>
                    <input
                      id="buyer-phone"
                      required
                      type="tel"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label htmlFor="buyer-pin" className="block text-sm font-bold mb-1">
                      {t.passwordPinLabel}
                    </label>
                    <input
                      id="buyer-pin"
                      required
                      type="password"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-base cursor-pointer"
                  >
                    {t.signInAsBuyerBtn}
                  </button>
                </>
              )}

              {/* SELLER ACCOUNT */}
              {role === 'seller' && (
                <>
                  <p className="text-xs text-[var(--text-secondary)]">{t.roleSellerDesc}</p>
                  {authMode === 'signin' ? (
                    <>
                      <div>
                        <label
                          htmlFor="existing-seller-select"
                          className="block text-sm font-bold mb-1.5"
                        >
                          {t.selectSellerAccount}
                        </label>
                        <select
                          id="existing-seller-select"
                          value={selectedSellerId}
                          onChange={(e) => setSelectedSellerId(e.target.value)}
                          className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold cursor-pointer"
                        >
                          {sellers.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name[language]} — {s.village[language]}
                            </option>
                          ))}
                        </select>
                      </div>

                      {pickedSeller && (
                        <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-1.5 text-xs sm:text-sm">
                          <div className="flex items-center gap-2 font-bold text-[var(--accent-primary)]">
                            {pickedSeller.badge === 'women_owned' ? (
                              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <Accessibility className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                            <span>
                              {pickedSeller.badge === 'women_owned'
                                ? t.badgeWomenOwned
                                : t.badgeDifferentlyAbled}
                            </span>
                          </div>
                          <p className="text-[var(--text-secondary)] leading-relaxed">
                            {pickedSeller.story[language]}
                          </p>
                        </div>
                      )}

                      <div>
                        <label htmlFor="seller-pin" className="block text-sm font-bold mb-1">
                          {t.passwordPinLabel}
                        </label>
                        <input
                          id="seller-pin"
                          required
                          type="password"
                          value={pinCode}
                          onChange={(e) => setPinCode(e.target.value)}
                          className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--accent-warm)] text-white hover:opacity-95 font-bold text-base cursor-pointer"
                      >
                        {t.signInAsSellerBtn}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="new-seller-name" className="block text-xs font-bold mb-1">
                            {t.enterpriseNameLabel}
                          </label>
                          <input
                            id="new-seller-name"
                            required
                            type="text"
                            value={newSellerName}
                            onChange={(e) => setNewSellerName(e.target.value)}
                            placeholder="Radha Devi Kitchen"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="new-seller-phone" className="block text-xs font-bold mb-1">
                            {t.checkoutPhone}
                          </label>
                          <input
                            id="new-seller-phone"
                            required
                            type="tel"
                            value={newSellerPhone}
                            onChange={(e) => setNewSellerPhone(e.target.value)}
                            placeholder="9848012345"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-mono-tabular"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="new-seller-village"
                            className="block text-xs font-bold mb-1"
                          >
                            {t.villageLabel}
                          </label>
                          <input
                            id="new-seller-village"
                            required
                            type="text"
                            value={newSellerVillage}
                            onChange={(e) => setNewSellerVillage(e.target.value)}
                            placeholder="Rampur, Telangana"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="new-seller-upi" className="block text-xs font-bold mb-1">
                            {t.upiLabel}
                          </label>
                          <input
                            id="new-seller-upi"
                            type="text"
                            value={newSellerUpi}
                            onChange={(e) => setNewSellerUpi(e.target.value)}
                            placeholder="radha@sbi"
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-mono-tabular"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-bold mb-1">{t.trustBadgeLabel}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setNewSellerBadge('women_owned')}
                            aria-pressed={newSellerBadge === 'women_owned'}
                            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold text-left cursor-pointer ${
                              newSellerBadge === 'women_owned'
                                ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--accent-primary)]'
                                : 'border-[var(--border-hairline)]'
                            }`}
                          >
                            {t.badgeWomenOwned}
                          </button>
                          <button
                            type="button"
                            onClick={() => setNewSellerBadge('differently_abled')}
                            aria-pressed={newSellerBadge === 'differently_abled'}
                            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold text-left cursor-pointer ${
                              newSellerBadge === 'differently_abled'
                                ? 'border-[var(--accent-primary)] bg-[var(--bg-subtle)] text-[var(--accent-primary)]'
                                : 'border-[var(--border-hairline)]'
                            }`}
                          >
                            {t.badgeDifferentlyAbled}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="new-seller-story" className="block text-xs font-bold mb-1">
                          {t.storyLabel}
                        </label>
                        <input
                          id="new-seller-story"
                          type="text"
                          value={newSellerStory}
                          onChange={(e) => setNewSellerStory(e.target.value)}
                          placeholder="Homemade pickles & crafts..."
                          className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--accent-warm)] text-white hover:opacity-95 font-bold text-base cursor-pointer"
                      >
                        {t.createSellerBtn}
                      </button>
                    </>
                  )}
                </>
              )}

              {/* DELIVERY PARTNER ACCOUNT */}
              {role === 'delivery' && (
                <>
                  <p className="text-xs text-[var(--text-secondary)]">{t.roleDeliveryDesc}</p>
                  <div>
                    <label htmlFor="dlv-name" className="block text-sm font-bold mb-1">
                      {t.partnerNameLabel}
                    </label>
                    <input
                      id="dlv-name"
                      required
                      type="text"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="dlv-phone" className="block text-xs font-bold mb-1">
                        {t.partnerPhoneLabel}
                      </label>
                      <input
                        id="dlv-phone"
                        required
                        type="tel"
                        value={partnerPhone}
                        onChange={(e) => setPartnerPhone(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-mono-tabular"
                      />
                    </div>
                    <div>
                      <label htmlFor="dlv-village" className="block text-xs font-bold mb-1">
                        {t.partnerVillageLabel}
                      </label>
                      <input
                        id="dlv-village"
                        required
                        type="text"
                        value={partnerVillage}
                        onChange={(e) => setPartnerVillage(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                      />
                    </div>
                  </div>

                  {authMode === 'signin' ? (
                    <div>
                      <label htmlFor="dlv-pin" className="block text-sm font-bold mb-1">
                        {t.passwordPinLabel}
                      </label>
                      <input
                        id="dlv-pin"
                        required
                        type="password"
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="space-y-1.5">
                        <span className="block text-xs font-bold">{t.workModeLabel}</span>
                        <div className="grid grid-cols-2 gap-2">
                          {deliveryRoles.map((r) => {
                            const active = partnerRole === r.id;
                            return (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => setPartnerRole(r.id)}
                                aria-pressed={active}
                                className={`flex items-center gap-2 min-h-[42px] px-2.5 py-1.5 rounded-xl border-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                                    : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                                }`}
                              >
                                {r.icon}
                                <span className="leading-tight">{r.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={partnerSpecialNeeds}
                          onChange={(e) => setPartnerSpecialNeeds(e.target.checked)}
                          className="mt-0.5 w-4 h-4 accent-[var(--accent-primary)] shrink-0 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-[var(--text-primary)]">
                          {t.specialNeedsToggle}
                        </span>
                      </label>

                      {partnerSpecialNeeds && (
                        <div className="p-3 rounded-xl bg-[var(--bg-subtle)] space-y-1.5">
                          <span className="block text-xs font-bold text-[var(--text-muted)]">
                            {t.specialNeedsPrefsLabel}
                          </span>
                          {accommodationOptions.map((opt) => (
                            <label
                              key={opt.id}
                              className="flex items-start gap-2 cursor-pointer text-xs"
                            >
                              <input
                                type="checkbox"
                                checked={partnerPrefs.includes(opt.id)}
                                onChange={() => togglePartnerPref(opt.id)}
                                className="mt-0.5 w-4 h-4 accent-[var(--accent-primary)] shrink-0 cursor-pointer"
                              />
                              <span>{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-base cursor-pointer"
                  >
                    {authMode === 'signin' ? t.signInAsDeliveryBtn : t.registerPartnerBtn}
                  </button>
                </>
              )}
            </form>
          </section>

          {/* Amazon-style New / Existing Account Toggle Divider */}
          {authMode === 'signin' ? (
            <div className="space-y-3">
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-[var(--border-hairline)]" />
                <span className="px-3 bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-muted)] whitespace-nowrap">
                  {t.newToPlatformDivider}
                </span>
                <div className="w-full border-t border-[var(--border-hairline)]" />
              </div>

              <button
                type="button"
                onClick={() => setAuthMode('create')}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-sm font-bold text-[var(--text-primary)] cursor-pointer"
              >
                {t.createAccountBtn}
              </button>
            </div>
          ) : (
            <div className="text-center text-sm text-[var(--text-secondary)]">
              <span>{t.alreadyHaveAccount} </span>
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className="font-bold text-[var(--accent-primary)] underline underline-offset-4 cursor-pointer"
              >
                {t.signInLink}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
