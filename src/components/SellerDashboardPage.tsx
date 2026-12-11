import React, {useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
  BadgeIndianRupee,
  Camera,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  Package,
  PackageCheck,
  PackageX,
  PlusCircle,
  Sparkles,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {useFailureRecovery} from '../context/FailureRecoveryContext';
import {GOVERNMENT_SCHEMES} from '../data/mockData';
import {GovernmentScheme, OrderStatus, ProductCategory} from '../types';
import {SyncStatusBadge} from './SyncStatusBadge';
import {
  CorbelBarDatum,
  CorbelKpiConfig,
  CorbelStatsBoard,
} from './ui/corbel-sales-dashboard';

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 800;
        let {width, height} = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(reader.result as string);
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export const SellerDashboardPage: React.FC = () => {
  const {
    language,
    t,
    portal,
    setPortal,
    highContrast,
    darkMode,
    session,
    sellers,
    products,
    addSellerProduct,
    toggleProductStock,
    toggleProductListed,
    orders,
    updateOrderStatus,
    insights,
    toggleInsightPlanned,
    payments,
  } = useApp();
  const {retryTransaction} = useFailureRecovery();

  const [statsScope, setStatsScope] = useState<'all' | 'upi' | 'cod'>('all');

  // Strictly scoped to the logged-in seller account only
  const activeSellerId = session?.sellerId || '';
  const activeSeller = sellers.find((s) => s.id === activeSellerId);

  // List New Product Form State
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodCategory, setProdCategory] = useState<Exclude<ProductCategory, 'all'>>('pickles');
  const [prodPhoto, setProdPhoto] = useState<string>('');
  const [price250g, setPrice250g] = useState('150');
  const [price500g, setPrice500g] = useState('280');
  const [price1kg, setPrice1kg] = useState('520');
  const [price2kg, setPrice2kg] = useState('980');
  const [productPublishedNotice, setProductPublishedNotice] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Schemes state
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({});
  const [assistanceScheme, setAssistanceScheme] = useState<GovernmentScheme | null>(null);
  const [assistanceNotes, setAssistanceNotes] = useState('');
  const [submittedSchemes, setSubmittedSchemes] = useState<Record<string, boolean>>({});
  const [assistanceSuccess, setAssistanceSuccess] = useState(false);

  // Individual Seller-Only Scoped Data (one seller cannot see other sellers' stats/orders/payments)
  const myProducts = useMemo(
    () => products.filter((p) => p.sellerId === activeSellerId),
    [products, activeSellerId],
  );

  const myOrders = useMemo(
    () =>
      orders
        .map((ord) => {
          const matchingItems = ord.items.filter((i) => i.sellerId === activeSellerId);
          if (matchingItems.length === 0) return null;
          const sellerOrderTotal = matchingItems.reduce((sum, i) => sum + i.subtotalInr, 0);
          return {
            ...ord,
            items: matchingItems,
            totalInr: sellerOrderTotal,
          };
        })
        .filter((o): o is NonNullable<typeof o> => o !== null),
    [orders, activeSellerId],
  );

  const myPayments = useMemo(
    () => payments.filter((p) => p.sellerId === activeSellerId),
    [payments, activeSellerId],
  );

  const settledTotal = useMemo(
    () =>
      myPayments
        .filter((p) => p.status === 'settled')
        .reduce((sum, p) => sum + p.amountInr, 0),
    [myPayments],
  );

  const pendingTotal = useMemo(
    () =>
      myPayments
        .filter((p) => p.status === 'pending')
        .reduce((sum, p) => sum + p.amountInr, 0),
    [myPayments],
  );

  const totalSalesInr = useMemo(
    () => settledTotal + myOrders.reduce((sum, o) => sum + o.totalInr, 0),
    [settledTotal, myOrders],
  );

  const activeOrdersCount = useMemo(
    () => myOrders.filter((o) => o.status !== 'ready').length,
    [myOrders],
  );

  const monthlyEarningsInr = Math.round(totalSalesInr * 0.92);

  const sellerCorbelData = useMemo(() => {
    const scopedOrders =
      statsScope === 'all'
        ? myOrders
        : myOrders.filter((o) => o.paymentMethod === statsScope);

    const scopedOrderSum = scopedOrders.reduce((sum, o) => sum + o.totalInr, 0);
    const scopedSettled = myPayments
      .filter((p) => {
        if (p.status !== 'settled') return false;
        if (statsScope === 'all') return true;
        const isUpi = p.channel.en.toLowerCase().includes('upi');
        return statsScope === 'upi' ? isUpi : !isUpi;
      })
      .reduce((sum, p) => sum + p.amountInr, 0);

    const scopedSales = scopedSettled + scopedOrderSum;
    const scopedEarnings = Math.round(scopedSales * 0.92);
    const scopedActive = scopedOrders.filter((o) => o.status !== 'ready').length;
    const listedProducts = myProducts.filter((p) => !p.isUnlisted).length;
    const inStockProducts = myProducts.filter(
      (p) => !p.isUnlisted && p.stockStatus !== 'out_of_stock',
    ).length;
    const stockShare =
      myProducts.length > 0 ? Math.max(0.08, inStockProducts / myProducts.length) : 0.85;

    // Deterministic per-seller seed so historical trends remain isolated per store
    let seed = 0;
    for (let i = 0; i < activeSellerId.length; i++) {
      seed = (seed * 31 + activeSellerId.charCodeAt(i)) % 97;
    }
    const baseUnit = Math.max(450, Math.round((scopedSales || 1200) / 5.2));
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const seasonal = [0.68, 0.74, 0.82, 0.79, 0.88, 0.96, 0.91, 1.04, 1.12, 1.24, 1.18, 1.32];

    const seriesCur: CorbelBarDatum[] = [
      ...months.map((label, idx) => {
        const wobble = 1 + (((seed + idx * 7) % 11) - 5) * 0.025;
        const val =
          idx === 11
            ? Math.max(baseUnit, Math.round(scopedSales * 0.42 + baseUnit * 0.65))
            : Math.round(baseUnit * seasonal[idx]! * wobble);
        const prevVal = Math.round(val * (0.76 + ((idx + seed) % 4) * 0.04));
        const ordCount = Math.max(1, Math.round(val / 340));
        return {
          label,
          value: val,
          prevValue: prevVal,
          countLabel: t.navSellerOrders,
          countValue: idx === 11 ? Math.max(ordCount, scopedOrders.length || 1) : ordCount,
        };
      }),
      {
        label: 'Next',
        value: Math.round(baseUnit * 1.38 + scopedOrders.length * 140),
        prevValue: Math.round((baseUnit * 1.38 + scopedOrders.length * 140) * 0.82),
        countLabel: t.navSellerOrders,
        countValue: Math.max(3, Math.round((baseUnit * 1.38) / 340)),
        forecast: true,
      },
    ];

    const seriesPrev: CorbelBarDatum[] = seriesCur.map((d) => ({
      ...d,
      value: d.prevValue,
      countValue: Math.max(1, Math.round(d.countValue * 0.82)),
    }));

    const heatmapMatrix: number[][] = [
      [1, 2, 1, 3, 2, 4, 3],
      [2, 3, 3, 4, 3, 5, 4],
      [1, 2, 2, 2, 3, 4, 3],
      [0, 1, 2, 1, 2, 3, 2],
    ].map((row, r) =>
      row.map((cell, c) =>
        Math.max(0, cell + ((seed + r + c) % 2) + (r === 1 && c >= 4 ? scopedOrders.length : 0)),
      ),
    );

    const pendingInScope = myPayments
      .filter((p) => p.status === 'pending')
      .reduce((s, p) => s + p.amountInr, 0);

    const donutParts = [
      { label: t.settledPayouts, value: Math.max(0, scopedSettled) },
      { label: t.pendingBalance, value: Math.max(0, pendingInScope) },
      { label: t.navSellerOrders, value: Math.max(0, scopedOrderSum) },
    ];
    const donutTotal = donutParts.reduce((s, p) => s + p.value, 0);

    const ratingVal = activeSeller?.rating ?? 4.8;
    const score = Math.min(98, Math.max(76, Math.round(ratingVal * 18.5 + (inStockProducts > 0 ? 4 : 0))));

    const formatInr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

    const kpis: [CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig] = [
      {
        tone: 'sky',
        label: t.statTotalSales,
        tip: t.privateStatsNotice,
        value: scopedSales,
        format: formatInr,
        delta: 0.148,
        moreLabel: t.statsViewPayments,
        onMore: () => setPortal('seller-orders'),
        visual: {
          kind: 'bars',
          values: seriesCur.slice(6, 12).map((d) => Math.max(12, Math.round(d.value / 100))),
        },
      },
      {
        tone: 'mint',
        label: t.statMonthlyEarnings,
        tip: t.settledPayouts,
        value: scopedEarnings,
        format: formatInr,
        delta: 0.114,
        moreLabel: t.statsViewOrders,
        onMore: () => setPortal('seller-orders'),
        visual: {
          kind: 'spark',
          pts: seriesCur.slice(5, 12).map((d) => Math.max(20, Math.round(d.value / 50))),
        },
      },
      {
        tone: 'lemon',
        label: t.statActiveOrders,
        tip: t.ordersSectionSubtitle,
        value: scopedActive,
        format: (n) => `${Math.round(n)}`,
        delta: scopedActive > 0 ? 0.082 : -0.02,
        moreLabel: t.statsViewOrders,
        onMore: () => setPortal('seller-orders'),
        visual: {
          kind: 'eq',
          values: [32, 48, 40, 62, 54, Math.max(28, scopedActive * 18 + 30)],
        },
      },
      {
        tone: 'coral',
        label: t.statsListedProducts,
        tip: t.myListedProductsTitle,
        value: listedProducts,
        format: (n) => `${Math.round(n)}`,
        delta: Math.round(stockShare * 100) / 1000,
        points: true,
        moreLabel: t.statsManageProducts,
        onMore: () => setPortal('seller-products'),
        visual: {
          kind: 'ring',
          share: stockShare,
        },
      },
    ];

    return {
      kpis,
      score,
      seriesCur,
      seriesPrev,
      heatmapMatrix,
      donutParts,
      donutTotal,
      formatInr,
    };
  }, [
    statsScope,
    myOrders,
    myPayments,
    myProducts,
    activeSellerId,
    activeSeller,
    t,
    setPortal,
  ]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setProdPhoto(dataUrl);
    } catch {
      // Fallback ignored
    }
  };

  const handlePublishProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodDesc.trim()) return;
    const fallbackImg =
      prodCategory === 'pickles'
        ? '/src/assets/images/product_mango_pickle_1797001625188.jpg'
        : prodCategory === 'handicrafts'
          ? '/src/assets/images/product_bamboo_basket_1797001626660.jpg'
          : '/src/assets/images/product_millet_papad_1797001628093.jpg';

    addSellerProduct({
      name: prodName,
      description: prodDesc,
      category: prodCategory,
      imageUrl: prodPhoto || fallbackImg,
      price250g: Math.max(10, Number(price250g) || 150),
      price500g: Math.max(10, Number(price500g) || 280),
      price1kg: Math.max(10, Number(price1kg) || 520),
      price2kg: Math.max(10, Number(price2kg) || 980),
    });

    setProdName('');
    setProdDesc('');
    setProdPhoto('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setProductPublishedNotice(true);
    setTimeout(() => setProductPublishedNotice(false), 4500);
  };

  const toggleCriterion = (schemeId: string, index: number) => {
    const key = `${schemeId}-${index}`;
    setCheckedCriteria((prev) => ({...prev, [key]: !prev[key]}));
  };

  const getStatusMeta = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return {
          label: t.statusPending,
          cls: 'text-[var(--accent-warm)] border-[var(--accent-warm)] bg-[var(--accent-warm-soft)]',
        };
      case 'accepted':
        return {
          label: t.statusAccepted,
          cls: 'text-[var(--accent-primary)] border-[var(--accent-primary)] bg-[var(--bg-subtle)]',
        };
      case 'packing':
        return {
          label: t.statusPacking,
          cls: 'text-[var(--text-primary)] border-[var(--border-hairline)] bg-[var(--bg-subtle)]',
        };
      case 'ready':
        return {
          label: t.statusReady,
          cls: 'text-white border-[var(--accent-primary)] bg-[var(--accent-primary)]',
        };
    }
  };

  const handleOpenAssistance = (scheme: GovernmentScheme) => {
    setAssistanceScheme(scheme);
    setAssistanceNotes('');
    setAssistanceSuccess(false);
  };

  const handleSubmitAssistance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistanceScheme) return;
    setSubmittedSchemes((prev) => ({...prev, [assistanceScheme.id]: true}));
    setAssistanceSuccess(true);
  };

  const activePageTitle =
    portal === 'seller-orders'
      ? t.navSellerOrders
      : portal === 'seller-products'
        ? t.navSellerProducts
        : portal === 'seller-schemes'
          ? t.navSellerSchemes
          : t.navSellerStats;

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header strictly scoped to logged-in Seller */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div className="space-y-2">
          <p className="text-sm font-bold text-[var(--accent-primary)]">{activePageTitle}</p>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--text-primary)]">
            {activeSeller ? activeSeller.name[language] : t.sellerPortalTitle}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl">
            {activeSeller ? activeSeller.village[language] : t.sellerPortalSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-sm font-bold text-[var(--text-primary)] shrink-0">
          <Lock className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
          <span>{t.privateStatsNotice}</span>
        </div>
      </section>

      {/* PAGE 1: STATS ONLY (Individual Seller Corbel Analytics + AI Predictions) */}
      {portal === 'seller-stats' && (
        <>
          <section aria-label="Private seller metrics">
            <CorbelStatsBoard
              periodLabel={t.statsPeriodLabel}
              exportFilename={`${activeSellerId || 'seller'}-udyamika-stats.csv`}
              scopes={[
                {id: 'all', label: t.statsScopeAll},
                {id: 'upi', label: t.statsScopeUpi},
                {id: 'cod', label: t.statsScopeCod},
              ]}
              activeScope={statsScope}
              onScopeChange={(s) => setStatsScope(s as 'all' | 'upi' | 'cod')}
              kpis={sellerCorbelData.kpis}
              scoreTitle={t.statsScoreTitle}
              scoreInfo={t.privateStatsNotice}
              score={sellerCorbelData.score}
              scoreDelta={4.2}
              scoreHeadline={t.statsScoreHeadline}
              scoreSummary={t.statsScoreSummary}
              scoreActionLabel={t.statsViewOrders}
              onScoreAction={() => setPortal('seller-orders')}
              chartTitle={t.statsMonthlySalesChart}
              chartInfo={t.privateStatsNotice}
              seriesCur={sellerCorbelData.seriesCur}
              seriesPrev={sellerCorbelData.seriesPrev}
              formatChartVal={sellerCorbelData.formatInr}
              formatChartAxis={(n) =>
                n >= 1000 ? `₹${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : `₹${Math.round(n)}`
              }
              yearLabels={['Prev cycle', 'This cycle']}
              heatmapTitle={t.statsWeeklyHeatmap}
              heatmapInfo={t.ordersSectionSubtitle}
              heatmapMatrix={sellerCorbelData.heatmapMatrix}
              heatmapUnitLabel={t.statsHeatmapOrdersUnit}
              donutTitle={t.statsDonutPayoutTitle}
              donutInfo={t.paymentsSubtitle}
              donutTotal={sellerCorbelData.donutTotal}
              donutDelta={0.126}
              donutParts={sellerCorbelData.donutParts}
              formatDonutTotal={sellerCorbelData.formatInr}
              defaultPalette="sage"
              highContrast={highContrast}
              darkMode={darkMode}
            />
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                {t.aiInsightsTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{t.aiInsightsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {insights.map((ins) => (
                <article
                  key={ins.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-primary)]">
                      <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{ins.impactTag[language]}</span>
                    </span>

                    <h3 className="text-lg font-display font-bold text-[var(--text-primary)] leading-snug">
                      {ins.title[language]}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {ins.recommendation[language]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleInsightPlanned(ins.id)}
                    aria-pressed={ins.planned}
                    className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 rounded-xl border-2 text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      ins.planned
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {ins.planned && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    <span>{ins.planned ? t.plannedBadge : ins.actionLabel[language]}</span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* PAGE 2: NEW ORDERS & PAYMENTS */}
      {portal === 'seller-orders' && (
        <>
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                {t.ordersSectionTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{t.ordersSectionSubtitle}</p>
            </div>

            {myOrders.length === 0 ? (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-8 text-center text-base text-[var(--text-secondary)]">
                {t.noSellerOrders}
              </div>
            ) : (
              <div className="space-y-4">
                {myOrders.map((order) => {
                  const statusMeta = getStatusMeta(order.status);
                  const itemsSummary = order.items
                    .map((i) => `${i.quantity}× ${i.weight} ${i.productName[language]}`)
                    .join(', ');

                  return (
                    <div
                      key={order.id}
                      className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono-tabular font-bold text-base text-[var(--text-primary)]">
                              {order.id}
                            </span>
                            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                            <span className="font-bold text-base text-[var(--text-primary)]">
                              {order.customerName}
                            </span>
                            <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                            <span className="text-sm text-[var(--text-muted)]">
                              {order.createdAt}
                            </span>
                          </div>
                          <div className="text-base font-medium text-[var(--text-secondary)]">
                            {itemsSummary}
                          </div>
                          <div className="text-sm text-[var(--text-muted)]">
                            {order.villageAddress} · {order.paymentMethod.toUpperCase()}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <div className="text-2xl font-mono-tabular font-bold text-[var(--text-primary)] mr-2">
                            ₹{order.totalInr}
                          </div>
                          {order.idempotencyKey && (
                            <SyncStatusBadge
                              status={order.syncStatus}
                              idempotencyKey={order.idempotencyKey}
                              onRetry={() => void retryTransaction(order.idempotencyKey!)}
                              compact
                            />
                          )}
                          <span
                            className={`px-3 py-1.5 rounded-lg border text-sm font-bold whitespace-nowrap ${statusMeta.cls}`}
                          >
                            {statusMeta.label}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, 'accepted')}
                          aria-pressed={order.status === 'accepted'}
                          className={`inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border-2 text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            order.status === 'accepted'
                              ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                              : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{t.btnAccept}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, 'packing')}
                          aria-pressed={order.status === 'packing'}
                          className={`inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border-2 text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            order.status === 'packing'
                              ? 'bg-[var(--accent-warm)] text-white border-[var(--accent-warm)]'
                              : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-warm)]'
                          }`}
                        >
                          <Package className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{t.btnPacking}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, 'ready')}
                          aria-pressed={order.status === 'ready'}
                          className={`inline-flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border-2 text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                            order.status === 'ready'
                              ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                              : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-primary)]'
                          }`}
                        >
                          <Truck className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{t.btnReadyPickup}</span>
                        </button>

                        {order.dispatchedToDelivery && (
                          <span className="ml-auto text-sm font-bold text-[var(--accent-primary)]">
                            {t.dispatchedToDeliveryNote}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                {t.paymentsTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{t.paymentsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-[var(--border-hairline)]">
              <div className="p-4 rounded-xl bg-[var(--bg-subtle)]">
                <div className="text-xs font-bold text-[var(--text-muted)]">{t.settledPayouts}</div>
                <div className="text-2xl font-mono-tabular font-bold text-[var(--text-primary)] mt-1">
                  ₹{settledTotal.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg-subtle)]">
                <div className="text-xs font-bold text-[var(--text-muted)]">{t.pendingBalance}</div>
                <div className="text-2xl font-mono-tabular font-bold text-[var(--accent-warm)] mt-1">
                  ₹{pendingTotal.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg-subtle)]">
                <div className="text-xs font-bold text-[var(--text-muted)]">
                  {t.bankTransferStatus}
                </div>
                <div className="flex items-center gap-2 text-base font-bold text-[var(--accent-primary)] mt-1">
                  <BadgeIndianRupee className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    {activeSeller
                      ? `${activeSeller.bankAccount} (${activeSeller.upiId})`
                      : t.directBankVerified}
                  </span>
                </div>
              </div>
            </div>

            {myPayments.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">{t.noSellerPayments}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] text-xs font-bold text-[var(--text-muted)]">
                      <th className="py-3 pr-4">{t.colDate}</th>
                      <th className="py-3 pr-4">{t.colOrderRef}</th>
                      <th className="py-3 pr-4">{t.colChannel}</th>
                      <th className="py-3 pr-4 text-right">{t.colAmount}</th>
                      <th className="py-3 pl-4 text-right">{t.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {myPayments.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">
                          {p.date}
                        </td>
                        <td className="py-3 pr-4 font-mono-tabular font-bold">{p.orderRef}</td>
                        <td className="py-3 pr-4 text-[var(--text-primary)]">
                          {p.channel[language]}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono-tabular font-bold">
                          ₹{p.amountInr}
                        </td>
                        <td className="py-3 pl-4 text-right font-bold">
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            {p.idempotencyKey && (
                              <SyncStatusBadge
                                status={p.syncStatus}
                                idempotencyKey={p.idempotencyKey}
                                showRetry={false}
                                compact
                              />
                            )}
                            <span
                              className={
                                p.status === 'settled'
                                  ? 'text-[var(--accent-primary)]'
                                  : 'text-[var(--accent-warm)]'
                              }
                            >
                              {p.status === 'settled' ? t.statusSettled : t.statusPendingPay}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {/* PAGE 3: LIST PRODUCTS WITH PHOTO UPLOAD & MY PRODUCTS */}
      {portal === 'seller-products' && (
        <section className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] flex items-center gap-2.5">
              <PlusCircle className="w-6 h-6 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>{t.listProductTitle}</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{t.listProductSubtitle}</p>
          </div>

          {productPublishedNotice && (
            <div
              role="status"
              className="p-4 rounded-xl bg-[var(--bg-subtle)] border-2 border-[var(--accent-primary)] flex items-center gap-2 font-bold text-[var(--accent-primary)]"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.productListedToast}</span>
            </div>
          )}

          <form
            onSubmit={handlePublishProduct}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left: Photo Upload Box */}
            <div className="lg:col-span-4 space-y-3">
              <span className="block text-sm font-bold text-[var(--text-primary)]">
                {t.productPhotoLabel}
              </span>

              <input
                ref={fileInputRef}
                id="product-photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />

              {prodPhoto ? (
                <div className="space-y-3">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-[var(--accent-primary)] bg-[var(--bg-subtle)]">
                    <img
                      src={prodPhoto}
                      alt={prodName || t.productPhotoLabel}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] text-sm font-bold hover:bg-[var(--bg-subtle)] cursor-pointer"
                    >
                      {t.changePhotoBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProdPhoto('');
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      aria-label="Remove photo"
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border-2 border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="product-photo-upload"
                  className="aspect-[4/3] rounded-xl border-2 border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-primary)] flex flex-col items-center justify-center p-6 text-center gap-3 cursor-pointer transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--accent-primary)]">
                    <Camera className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] text-sm font-bold">
                    <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.uploadPhotoBtn}</span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">{t.photoHint}</span>
                </label>
              )}
            </div>

            {/* Right: Product Details & Weight Prices */}
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prod-name" className="block text-sm font-bold mb-1">
                    {t.productNameLabel}
                  </label>
                  <input
                    id="prod-name"
                    required
                    type="text"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder={t.productNamePlaceholder}
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                  />
                </div>

                <div>
                  <label htmlFor="prod-category" className="block text-sm font-bold mb-1">
                    {t.productCategoryLabel}
                  </label>
                  <select
                    id="prod-category"
                    value={prodCategory}
                    onChange={(e) =>
                      setProdCategory(e.target.value as Exclude<ProductCategory, 'all'>)
                    }
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-semibold cursor-pointer"
                  >
                    <option value="pickles">{t.catPickles}</option>
                    <option value="handicrafts">{t.catHandicrafts}</option>
                    <option value="spices">{t.catSpices}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="prod-desc" className="block text-sm font-bold mb-1">
                  {t.productDescLabel}
                </label>
                <textarea
                  id="prod-desc"
                  required
                  rows={2}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder={t.productDescPlaceholder}
                  className="w-full p-3.5 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="price-250g" className="block text-xs font-bold mb-1">
                    {t.price250gLabel}
                  </label>
                  <input
                    id="price-250g"
                    required
                    min={10}
                    type="number"
                    value={price250g}
                    onChange={(e) => setPrice250g(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono-tabular font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="price-500g" className="block text-xs font-bold mb-1">
                    {t.price500gLabel}
                  </label>
                  <input
                    id="price-500g"
                    required
                    min={10}
                    type="number"
                    value={price500g}
                    onChange={(e) => setPrice500g(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono-tabular font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="price-1kg" className="block text-xs font-bold mb-1">
                    {t.price1kgLabel}
                  </label>
                  <input
                    id="price-1kg"
                    required
                    min={10}
                    type="number"
                    value={price1kg}
                    onChange={(e) => setPrice1kg(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono-tabular font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="price-2kg" className="block text-xs font-bold mb-1">
                    {t.price2kgLabel}
                  </label>
                  <input
                    id="price-2kg"
                    required
                    min={10}
                    type="number"
                    value={price2kg}
                    onChange={(e) => setPrice2kg(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono-tabular font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-base cursor-pointer"
              >
                {t.publishProductBtn}
              </button>
            </div>
          </form>

          {/* Seller's Own Listed Products */}
          <div className="pt-6 border-t border-[var(--border-hairline)] space-y-4">
            <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
              {t.myListedProductsTitle} ({myProducts.length})
            </h3>
            {myProducts.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">{t.noListedProducts}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myProducts.map((item) => {
                  const defaultOpt =
                    item.options.find((o) => o.weight === item.defaultWeight) || item.options[0];
                  const isOutOfStock = item.stockStatus === 'out_of_stock';
                  const isUnlisted = !!item.isUnlisted;

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col justify-between gap-4 p-4 rounded-xl border bg-[var(--bg-canvas)] ${
                        isUnlisted
                          ? 'border-dashed border-[var(--text-muted)] opacity-85'
                          : 'border-[var(--border-hairline)]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <img
                          src={item.imageUrl}
                          alt={item.name[language]}
                          referrerPolicy="no-referrer"
                          className="w-20 h-16 object-cover rounded-lg border border-[var(--border-hairline)] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="font-bold text-sm text-[var(--text-primary)] truncate">
                            {item.name[language]}
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {defaultOpt.label[language]} ·{' '}
                            <span className="font-mono-tabular font-bold text-[var(--text-primary)]">
                              ₹{defaultOpt.priceInr}
                            </span>
                          </div>

                          {/* Status Indicators (Icon + Text) */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {isUnlisted && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-bold text-[var(--text-secondary)]">
                                <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{t.statusUnlisted}</span>
                              </span>
                            )}
                            {isOutOfStock ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] text-xs font-bold text-[var(--accent-warm)]">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{t.statusOutOfStock}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--accent-primary)]">
                                <PackageCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{t.statusInStock}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Seller Controls: Out of Stock / In Stock & Unlist / Re-list */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => toggleProductStock(item.id)}
                          aria-pressed={isOutOfStock}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                            isOutOfStock
                              ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                              : 'bg-[var(--bg-surface)] text-[var(--accent-warm)] border-[var(--accent-warm)] hover:bg-[var(--accent-warm-soft)]'
                          }`}
                        >
                          {isOutOfStock ? (
                            <>
                              <PackageCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.markInStockBtn}</span>
                            </>
                          ) : (
                            <>
                              <PackageX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.markOutOfStockBtn}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleProductListed(item.id)}
                          aria-pressed={isUnlisted}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                            isUnlisted
                              ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                              : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {isUnlisted ? (
                            <>
                              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.relistProductBtn}</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.unlistProductBtn}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PAGE 4: GOVERNMENT SCHEMES & GRANTS HUB */}
      {portal === 'seller-schemes' && (
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
              {t.schemesTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">{t.schemesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOVERNMENT_SCHEMES.map((scheme) => {
              const isRequested = !!submittedSchemes[scheme.id];

              return (
                <article
                  key={scheme.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                        <Landmark
                          className="w-4 h-4 text-[var(--accent-primary)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{scheme.ministry[language]}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
                        {scheme.title[language]}
                      </h3>
                    </div>

                    <div className="text-base font-bold text-[var(--accent-primary)]">
                      {scheme.benefitAmount[language]}
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {scheme.summary[language]}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                      <span className="block text-xs font-bold text-[var(--text-muted)]">
                        {t.eligibilityChecklist}
                      </span>
                      <ul className="space-y-2">
                        {scheme.eligibility.map((item, idx) => {
                          const checked = !!checkedCriteria[`${scheme.id}-${idx}`];
                          return (
                            <li key={idx}>
                              <label className="flex items-start gap-3 cursor-pointer text-sm text-[var(--text-primary)]">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleCriterion(scheme.id, idx)}
                                  className="mt-0.5 w-5 h-5 accent-[var(--accent-primary)] shrink-0 cursor-pointer"
                                />
                                <span>{item[language]}</span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenAssistance(scheme)}
                    className={`min-h-[48px] px-5 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer ${
                      isRequested
                        ? 'bg-[var(--bg-subtle)] text-[var(--accent-primary)] border-2 border-[var(--accent-primary)]'
                        : 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)]'
                    }`}
                  >
                    {isRequested ? `✓ ${t.assistanceSubmittedTitle}` : t.applyAssistanceBtn}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Scheme Assistance Modal */}
      {assistanceScheme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-label={t.assistanceModalTitle}
        >
          <div className="w-full max-w-lg bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[var(--accent-primary)]">
                  {t.assistanceModalTitle}
                </p>
                <h3 className="text-xl font-display font-bold mt-1">
                  {assistanceScheme.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAssistanceScheme(null)}
                aria-label={t.closeModalBtn}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-[var(--border-hairline)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {assistanceSuccess ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[var(--accent-primary)]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t.assistanceSubmittedTitle}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {t.assistanceSubmittedDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistanceScheme(null)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-sm cursor-pointer"
                >
                  {t.closeModalBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitAssistance} className="space-y-4">
                <p className="text-sm text-[var(--text-secondary)]">
                  {assistanceScheme.benefitAmount[language]}
                </p>

                <div>
                  <label htmlFor="scheme-notes" className="block text-sm font-bold mb-1.5">
                    {t.assistanceNotesLabel}
                  </label>
                  <textarea
                    id="scheme-notes"
                    rows={3}
                    value={assistanceNotes}
                    onChange={(e) => setAssistanceNotes(e.target.value)}
                    placeholder={t.assistanceNotesPlaceholder}
                    className="w-full p-3 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-sm cursor-pointer"
                  >
                    {t.submitAssistanceBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAssistanceScheme(null)}
                    className="min-h-[48px] px-5 py-3 rounded-xl border border-[var(--border-hairline)] font-bold text-sm cursor-pointer"
                  >
                    {t.closeModalBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
