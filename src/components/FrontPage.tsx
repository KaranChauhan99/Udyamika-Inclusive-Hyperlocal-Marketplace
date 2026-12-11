import React, {useMemo, useRef} from 'react';
import {
  Accessibility,
  ArrowRight,
  BadgeIndianRupee,
  Contrast,
  Globe,
  Mic,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {SUPPORTED_LANGUAGES} from '../i18n/translations';
import {AuthRole} from '../types';
import {ColdEmailCrowdHero, Reach} from './ui/cold-email-crowd-hero';

interface FrontPageProps {
  onOpenAuth: (role?: AuthRole, mode?: 'signin' | 'create') => void;
}

export const FrontPage: React.FC<FrontPageProps> = ({onOpenAuth}) => {
  const {language, setLanguage, t, highContrast, toggleHighContrast, darkMode, toggleDarkMode} =
    useApp();
  const gistRef = useRef<HTMLElement>(null);

  const reachSignals: Reach[] = useMemo(() => {
    if (language === 'hi') {
      return [
        {
          tag: 'विक्रेता',
          tc: 'route',
          signal: 'उषा आंटी ने ताज़ा आम का अचार जोड़ा',
          lab: 'बाज़ार · लाइव',
          line: '500 ग्राम ₹500 · रामपुर महिला उद्यम',
          rtag: 'ऑर्डर मिला',
          rc: 'route',
          reply: 'भीम UPI द्वारा 2× 500 ग्राम ऑर्डर!',
        },
        {
          tag: 'तुलना',
          tc: 'caution',
          signal: 'खरीदार ने 500 ग्राम और 2 किग्रा दाम देखे',
          lab: 'सही दाम · तुलना',
          line: 'उषा आंटी बनाम मीना दीदी · स्पष्ट कीमतें',
          rtag: 'बचत',
          rc: 'plain',
          reply: 'मीना दीदी का 2 किग्रा नींबू अचार चुना',
        },
        {
          tag: 'डिलीवरी',
          tc: 'route',
          signal: 'रवि ने 1.2 किमी साइकिल पिकअप लिया',
          lab: 'साथी नेटवर्क · UPI',
          line: 'हल्का पैकेट · ₹65 तुरंत भुगतान',
          rtag: 'डिलीवर',
          rc: 'route',
          reply: 'सुरक्षित डिलीवरी — ₹65 खाते में जमा!',
        },
        {
          tag: 'योजना',
          tc: 'caution',
          signal: 'महिला उद्यम निधि जांच सूची तैयार',
          lab: 'विक्रेता केंद्र · अनुदान',
          line: 'बिना गारंटी ऋण सहायता अनुरोध',
          rtag: 'सत्यापित',
          rc: 'caution',
          reply: 'ग्राम समन्वयक 24 घंटे में कॉल करेंगे',
        },
      ];
    }
    if (language === 'te') {
      return [
        {
          tag: 'విక్రేత',
          tc: 'route',
          signal: 'ఉషా ఆంటీ తాజా మామిడి పచ్చడి చేర్చారు',
          lab: 'మార్కెట్ · లైవ్',
          line: '500 గ్రా ₹500 · రాంపూర్ మహిళా సంస్థ',
          rtag: 'ఆర్డర్',
          rc: 'route',
          reply: 'BHIM UPI ద్వారా 2× 500 గ్రా ఆర్డర్!',
        },
        {
          tag: 'పోలిక',
          tc: 'caution',
          signal: '500 గ్రా & 2 కిలోల ధరల పోలిక',
          lab: 'సరైన ధర · పోలిక',
          line: 'ఉషా ఆంటీ vs మీనా దీదీ · స్పష్టమైన ధరలు',
          rtag: 'ఎంపిక',
          rc: 'plain',
          reply: 'మీనా దీదీ 2 కిలోల నిమ్మ పచ్చడి జోడించారు',
        },
        {
          tag: 'డెలివరీ',
          tc: 'route',
          signal: 'రవి 1.2 కి.మీ సైకిల్ పికప్ తీసుకున్నారు',
          lab: 'గిగ్ నెట్‌వర్క్ · UPI',
          line: 'తేలికపాటి ప్యాక్ · ₹65 తక్షణ చెల్లింపు',
          rtag: 'పూర్తయింది',
          rc: 'route',
          reply: 'సురక్షితంగా చేర్చారు — ₹65 జమ!',
        },
        {
          tag: 'పథకం',
          tc: 'caution',
          signal: 'మహిళా ఉద్యమ్ నిధి జాబితా సిద్ధం',
          lab: 'విక్రేత కేంద్రం · గ్రాంట్',
          line: 'కొలేటరల్ లేని రుణ సహాయ అభ్యర్థన',
          rtag: 'నిర్ధారణ',
          rc: 'caution',
          reply: '24 గంటల్లో గ్రామ సమన్వయకర్త కాల్ చేస్తారు',
        },
      ];
    }
    return [
      {
        tag: 'Seller',
        tc: 'route',
        signal: 'Usha Aunty listed fresh Mango Pickle',
        lab: 'Marketplace · Live',
        line: '500g ₹500 · Women-owned kitchen in Rampur',
        rtag: 'Ordered',
        rc: 'route',
        reply: '2× 500g jars ordered via BHIM UPI!',
      },
      {
        tag: 'Compare',
        tc: 'caution',
        signal: 'Buyer compared 500g & 2kg pickle packs',
        lab: 'Fair Price · Match',
        line: 'Usha Aunty vs Meena Didi · Transparent rates',
        rtag: 'Saved',
        rc: 'plain',
        reply: 'Added 2kg Lemon Pickle from Meena Didi',
      },
      {
        tag: 'Delivery',
        tc: 'route',
        signal: 'Ravi accepted 1.2 km bicycle pickup',
        lab: 'Gig Network · UPI',
        line: 'Light package · ₹65 instant UPI payout',
        rtag: 'Delivered',
        rc: 'route',
        reply: 'Dropped off safely — ₹65 credited!',
      },
      {
        tag: 'Scheme',
        tc: 'caution',
        signal: 'Mahila Udyam Nidhi checklist ready',
        lab: 'Seller Hub · Grant',
        line: 'Collateral-free loan assistance requested',
        rtag: 'Verified',
        rc: 'caution',
        reply: 'Village coordinator call booked in 24h',
      },
    ];
  }, [language]);

  const scrollToGist = () => {
    gistRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  const roleCards: {
    role: AuthRole;
    badge: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      role: 'buyer',
      badge: t.buyerRoleBadge,
      title: t.frontPillar1Title,
      desc: t.frontPillar1Desc,
      icon: <Mic className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />,
    },
    {
      role: 'seller',
      badge: t.sellerRoleBadge,
      title: t.frontPillar2Title,
      desc: t.frontPillar2Desc,
      icon: <BadgeIndianRupee className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />,
    },
    {
      role: 'delivery',
      badge: t.deliveryRoleBadge,
      title: t.frontPillar3Title,
      desc: t.frontPillar3Desc,
      icon: <RefreshCw className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />,
    },
  ];

  const headerControls = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleDarkMode}
        aria-pressed={darkMode}
        aria-label={darkMode ? t.lightModeToggle : t.darkModeToggle}
        title={darkMode ? t.lightModeToggle : t.darkModeToggle}
        className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
          darkMode
            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
            : 'bg-[var(--bg-surface)]/85 text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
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
        title={t.highContrastToggle}
        className={`inline-flex items-center justify-center min-h-[38px] min-w-[38px] px-2.5 rounded-lg border text-xs font-bold cursor-pointer ${
          highContrast
            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
            : 'bg-[var(--bg-surface)]/85 text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
        }`}
      >
        <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>

      <div
        role="group"
        aria-label="Language switcher"
        className="flex items-center p-0.5 rounded-lg bg-[var(--bg-surface)]/85 border border-[var(--border-hairline)]"
      >
        {SUPPORTED_LANGUAGES.map((lang) => {
          const active = language === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              aria-pressed={active}
              className={`min-h-[32px] px-2 py-1 text-xs font-bold rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {lang.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Signal-led Crowd Hero */}
      <ColdEmailCrowdHero
        brand={t.brandName}
        kicker={t.frontHeroKicker}
        headlinePart1={t.frontHeadlinePart1}
        headlineJoin={t.frontHeadlineJoin}
        headlinePart2={t.frontHeadlinePart2}
        lead={t.frontHeroLead}
        primaryCtaLabel={t.frontPrimaryCta}
        secondaryCtaLabel={t.frontSecondaryCta}
        signInLabel={t.signInLink}
        startLabel={t.createAccountBtn.split(' ')[0]}
        data={reachSignals}
        navLinks={[
          {label: t.frontNavHowItWorks, onClick: scrollToGist},
          {label: t.frontNavBuyers, onClick: () => onOpenAuth('buyer', 'signin')},
          {label: t.frontNavSellers, onClick: () => onOpenAuth('seller', 'signin')},
          {label: t.frontNavDelivery, onClick: () => onOpenAuth('delivery', 'signin')},
        ]}
        headerExtras={headerControls}
        onBrandClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        onSignIn={() => onOpenAuth('buyer', 'signin')}
        onPrimaryCta={() => onOpenAuth('buyer', 'create')}
        onSecondaryCta={scrollToGist}
      />

      {/* Platform Gist & Direct Portal Entry */}
      <section
        ref={gistRef}
        id="how-it-works"
        className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12"
      >
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-bold text-[var(--accent-primary)]">{t.heroKicker}</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--text-primary)] [text-wrap:balance]">
            {t.frontGistHeading}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {t.frontGistSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roleCards.map((card) => (
            <article
              key={card.role}
              className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <span className="text-xs font-bold text-[var(--accent-primary)] bg-[var(--bg-subtle)] px-3 py-1 rounded-lg border border-[var(--border-hairline)]">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                  {card.title}
                </h3>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenAuth(card.role, 'signin')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] text-sm font-bold cursor-pointer transition-colors"
              >
                <span>{t.frontOpenRoleBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Accessibility & Trust Strip */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1">
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-bold text-sm text-[var(--text-primary)]">English · हिन्दी · తెలుగు</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{t.voiceSearchBtn}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-bold text-sm text-[var(--text-primary)]">{t.badgeWomenOwned}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{t.directBankVerified}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Accessibility className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="font-bold text-sm text-[var(--text-primary)]">{t.badgeDifferentlyAbled}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{t.highContrastToggle}</div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenAuth('buyer', 'signin')}
            className="min-h-[48px] px-6 py-3 rounded-xl border-2 border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)] font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.amazonSignInTitle}
          </button>
        </div>
      </section>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <div className="font-semibold text-[var(--text-primary)]">
            {t.brandName} · {t.heroKicker}
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenAuth('buyer', 'signin')}
              className="hover:text-[var(--text-primary)] font-medium cursor-pointer"
            >
              {t.buyerRoleBadge}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('seller', 'signin')}
              className="hover:text-[var(--text-primary)] font-medium cursor-pointer"
            >
              {t.sellerRoleBadge}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('delivery', 'signin')}
              className="hover:text-[var(--text-primary)] font-medium cursor-pointer"
            >
              {t.deliveryRoleBadge}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
