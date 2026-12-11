import React, {useMemo, useRef, useState} from 'react';
import {
  Accessibility,
  AlertCircle,
  Check,
  LayoutGrid,
  ListFilter,
  Mic,
  MicOff,
  Package,
  Search,
  ShieldCheck,
  ShoppingBasket,
  X,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {HERO_IMAGE} from '../data/mockData';
import {useVoiceInput} from '../hooks/useVoiceInput';
import {Product, ProductCategory, WeightKey} from '../types';

export const MarketplacePage: React.FC = () => {
  const {language, t, products, sellers, addToCart} = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSellerId, setSelectedSellerId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [viewMode, setViewMode] = useState<'compare' | 'grid'>('compare');
  const [selectedWeights, setSelectedWeights] = useState<Record<string, WeightKey>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const catalogRef = useRef<HTMLElement>(null);

  const {
    isListening,
    isTranscribing,
    unsupported,
    aiError,
    errorReason,
    liveTranscript,
    clearError,
    toggleListening,
  } = useVoiceInput(
    language,
    (transcript) => {
      setSearchQuery(transcript);
      setViewMode('compare');
    },
  );

  const voiceErrorMessage =
    errorReason === 'permission_denied'
      ? t.voiceErrPermission
      : errorReason === 'no_mic'
        ? t.voiceErrNoMic
        : errorReason === 'no_speech'
          ? t.voiceErrNoSpeech
          : errorReason === 'missing_api_key'
            ? t.voiceErrMissingKey
            : t.aiVoiceErrorDesc;

  const quickWords = useMemo(() => {
    if (language === 'hi') return ['अचार', 'आम', 'नींबू', 'बांस', 'पापड़'];
    if (language === 'te') return ['పచ్చడి', 'మామిడి', 'నిమ్మ', 'వెదురు', 'అప్పడాలు'];
    return ['Pickle', 'Mango', 'Lemon', 'Bamboo', 'Papad'];
  }, [language]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (product.isUnlisted) {
        return false;
      }
      if (selectedSellerId !== 'all' && product.sellerId !== selectedSellerId) {
        return false;
      }
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      const seller = sellers.find((s) => s.id === product.sellerId);
      const haystack = [
        product.name.en,
        product.name.hi,
        product.name.te,
        product.shortDesc.en,
        product.shortDesc.hi,
        product.shortDesc.te,
        product.category,
        product.searchGroup,
        seller?.name.en || '',
        seller?.name.hi || '',
        seller?.name.te || '',
        seller?.village.en || '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [products, sellers, searchQuery, selectedSellerId, selectedCategory]);

  const handleWeightChange = (productId: string, weight: WeightKey) => {
    setSelectedWeights((prev) => ({...prev, [productId]: weight}));
  };

  const handleAdd = (product: Product) => {
    const weight = selectedWeights[product.id] || product.defaultWeight;
    addToCart(product.id, weight);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const categories: {id: ProductCategory; label: string}[] = [
    {id: 'all', label: t.catAll},
    {id: 'pickles', label: t.catPickles},
    {id: 'handicrafts', label: t.catHandicrafts},
    {id: 'spices', label: t.catSpices},
  ];

  const getProductOption = (product: Product) => {
    const weight = selectedWeights[product.id] || product.defaultWeight;
    return product.options.find((o) => o.weight === weight) || product.options[0];
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Section 1: Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm font-bold text-[var(--accent-primary)]">
              {t.heroKicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-extrabold leading-[1.15] text-[var(--text-primary)] [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                setSearchQuery(language === 'hi' ? 'अचार' : language === 'te' ? 'పచ్చడి' : 'Pickle');
                setViewMode('compare');
                catalogRef.current?.scrollIntoView({behavior: 'smooth'});
              }}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-base whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {t.heroPrimaryCta}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          {!brokenImages['hero'] ? (
            <img
              src={HERO_IMAGE}
              alt={t.heroTitle}
              referrerPolicy="no-referrer"
              onError={() => setBrokenImages((prev) => ({...prev, hero: true}))}
              className="w-full h-64 sm:h-80 lg:h-full object-cover rounded-xl border border-[var(--border-hairline)]"
            />
          ) : (
            <div className="w-full h-64 sm:h-80 lg:h-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex flex-col items-center justify-center p-6 text-center gap-3">
              <Package className="w-10 h-10 text-[var(--accent-primary)]" aria-hidden="true" />
              <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                {t.brandName}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Section 2: Discovery, Voice Search & Seller Comparison Controls */}
      <section ref={catalogRef} aria-label={t.compareBannerTitle} className="space-y-6">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 space-y-5">
          {/* Search + Voice + Seller Filter */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-7 space-y-2">
              <label
                htmlFor="marketplace-search"
                className="block text-sm font-bold text-[var(--text-primary)]"
              >
                {t.compareBannerTitle}
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-5 h-5 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="marketplace-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (aiError || unsupported) clearError();
                    }}
                    placeholder={t.searchPlaceholder}
                    className="w-full min-h-[48px] pl-11 pr-10 py-2.5 rounded-xl bg-[var(--bg-canvas)] border-2 border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base font-medium focus:border-[var(--accent-primary)]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={toggleListening}
                  aria-pressed={isListening}
                  className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border-2 font-bold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isListening
                      ? 'bg-[var(--accent-warm)] text-white border-[var(--accent-warm)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-5 h-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {isTranscribing
                      ? t.voiceTranscribing
                      : isListening
                        ? t.voiceListening
                        : t.voiceSearchBtn}
                  </span>
                </button>
              </div>

              {(isListening || isTranscribing) && liveTranscript && (
                <p role="status" className="text-sm font-semibold text-[var(--accent-primary)]">
                  “{liveTranscript}”
                </p>
              )}

              {(unsupported || aiError) && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-[var(--accent-warm)] bg-[var(--accent-warm-soft)] border border-[var(--accent-warm)] rounded-xl px-3 py-2"
                >
                  {voiceErrorMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  {t.voiceQuickTry}
                </span>
                {quickWords.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      setSearchQuery(word);
                      setViewMode('compare');
                    }}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="seller-filter"
                  className="block text-sm font-bold text-[var(--text-primary)] mb-1.5"
                >
                  {t.filterSellerLabel}
                </label>
                <select
                  id="seller-filter"
                  value={selectedSellerId}
                  onChange={(e) => setSelectedSellerId(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border-2 border-[var(--border-hairline)] text-[var(--text-primary)] text-sm font-semibold cursor-pointer"
                >
                  <option value="all">{t.allSellers}</option>
                  {sellers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-bold text-[var(--text-primary)] mb-1.5">
                  {t.viewCompareBtn} / {t.viewGridBtn}
                </span>
                <div className="flex items-center p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-xl min-h-[48px]">
                  <button
                    type="button"
                    onClick={() => setViewMode('compare')}
                    aria-pressed={viewMode === 'compare'}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      viewMode === 'compare'
                        ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <ListFilter className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.viewCompareBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.viewGridBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Category Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-canvas)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-10 text-center space-y-4">
            <h2 className="text-xl font-display font-bold text-[var(--text-primary)]">
              {t.noResultsTitle}
            </h2>
            <p className="text-base text-[var(--text-secondary)] max-w-md mx-auto">
              {t.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSellerId('all');
                setSelectedCategory('all');
              }}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-sm cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : viewMode === 'compare' ? (
          /* Seller-Centric Product Comparison List */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {t.compareBannerSubtitle}
              </p>
            </div>

            <div className="space-y-4">
              {filteredProducts.map((product) => {
                const seller = sellers.find((s) => s.id === product.sellerId);
                if (!seller) return null;
                const activeOption = getProductOption(product);
                const isAdded = justAddedId === product.id;
                const isOutOfStock = product.stockStatus === 'out_of_stock';

                return (
                  <article
                    key={product.id}
                    className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    {/* Thumbnail + Product Title */}
                    <div className="lg:col-span-3 flex items-start gap-4">
                      {!brokenImages[product.id] ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name[language]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({...prev, [product.id]: true}))
                          }
                          className="w-24 h-20 sm:w-28 sm:h-24 object-cover rounded-xl border border-[var(--border-hairline)] shrink-0"
                        />
                      ) : (
                        <div className="w-24 h-20 sm:w-28 sm:h-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex items-center justify-center shrink-0">
                          <Package className="w-7 h-7 text-[var(--accent-primary)]" aria-hidden="true" />
                        </div>
                      )}

                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-lg font-display font-bold text-[var(--text-primary)] leading-snug">
                          {product.name[language]}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] leading-snug">
                          {product.shortDesc[language]}
                        </p>
                        {isOutOfStock && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-xs font-bold text-[var(--accent-warm)]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusOutOfStock}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Seller Identity, Verified Badge & Story */}
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center font-display font-bold text-sm text-[var(--text-primary)] shrink-0"
                        >
                          {seller.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-base text-[var(--text-primary)]">
                            {seller.name[language]}
                          </div>
                          <div className="text-xs font-medium text-[var(--text-muted)]">
                            {seller.village[language]}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-primary)]">
                        {seller.badge === 'women_owned' ? (
                          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <Accessibility className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {seller.badge === 'women_owned'
                            ? t.badgeWomenOwned
                            : t.badgeDifferentlyAbled}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {seller.story[language]}
                      </p>
                    </div>

                    {/* Weight Selector */}
                    <div className="lg:col-span-3 space-y-2">
                      <span className="block text-xs font-bold text-[var(--text-muted)]">
                        {t.selectQuantity}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {product.options.map((opt) => {
                          const active = activeOption.weight === opt.weight;
                          return (
                            <button
                              key={opt.weight}
                              type="button"
                              onClick={() => handleWeightChange(product.id, opt.weight)}
                              aria-pressed={active}
                              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                                  : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                              }`}
                            >
                              {opt.label[language]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Price, Voice Listen, and Add to Cart */}
                    <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-[var(--border-hairline)]">
                      <div className="text-left lg:text-right">
                        <div className="text-2xl font-mono-tabular font-bold text-[var(--text-primary)]">
                          ₹{activeOption.priceInr}
                        </div>
                        <div className="text-xs font-semibold text-[var(--text-muted)]">
                          {activeOption.label[language]}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-auto lg:w-full lg:justify-end">
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                            isOutOfStock
                              ? 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-hairline)] cursor-not-allowed'
                              : 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] cursor-pointer'
                          }`}
                        >
                          {isOutOfStock ? (
                            <>
                              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.statusOutOfStock}</span>
                            </>
                          ) : isAdded ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.addedFeedback}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.addToCart}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          /* Clean 3-Column Storefront Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const seller = sellers.find((s) => s.id === product.sellerId);
              if (!seller) return null;
              const activeOption = getProductOption(product);
              const isAdded = justAddedId === product.id;
              const isOutOfStock = product.stockStatus === 'out_of_stock';

              return (
                <article
                  key={product.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]">
                      {!brokenImages[product.id] ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name[language]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({...prev, [product.id]: true}))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-10 h-10 text-[var(--accent-primary)]" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-muted)]">
                        <span>{seller.name[language]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{seller.village[language]}</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
                          {product.name[language]}
                        </h3>
                        {isOutOfStock && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-xs font-bold text-[var(--accent-warm)]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.statusOutOfStock}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-primary)]">
                        {seller.badge === 'women_owned' ? (
                          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <Accessibility className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>
                          {seller.badge === 'women_owned'
                            ? t.badgeWomenOwned
                            : t.badgeDifferentlyAbled}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {product.shortDesc[language]}
                      </p>

                      <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border-hairline)]">
                        <strong className="text-[var(--text-primary)]">{t.makerStoryHeading}: </strong>
                        {seller.story[language]}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      {product.options.map((opt) => {
                        const active = activeOption.weight === opt.weight;
                        return (
                          <button
                            key={opt.weight}
                            type="button"
                            onClick={() => handleWeightChange(product.id, opt.weight)}
                            aria-pressed={active}
                            className={`min-h-[42px] px-2.5 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                                : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            {opt.label[language]}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
                      <div>
                        <div className="text-2xl font-mono-tabular font-bold text-[var(--text-primary)]">
                          ₹{activeOption.priceInr}
                        </div>
                        <div className="text-xs font-medium text-[var(--text-muted)]">
                          {activeOption.label[language]}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isOutOfStock}
                          onClick={() => handleAdd(product)}
                          className={`inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                            isOutOfStock
                              ? 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-hairline)] cursor-not-allowed'
                              : 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] cursor-pointer'
                          }`}
                        >
                          {isOutOfStock ? (
                            <>
                              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.statusOutOfStock}</span>
                            </>
                          ) : isAdded ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.addedFeedback}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.addToCart}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
