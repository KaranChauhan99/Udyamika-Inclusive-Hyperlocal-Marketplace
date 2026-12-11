import React, {useMemo, useState} from 'react';
import {
  Accessibility,
  Bike,
  CheckCircle2,
  Footprints,
  MapPin,
  PackageCheck,
  Truck,
  UserCheck,
} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {TransportMode} from '../types';
import {
  CorbelBarDatum,
  CorbelKpiConfig,
  CorbelStatsBoard,
} from './ui/corbel-sales-dashboard';

export const DeliveryPortalPage: React.FC = () => {
  const {
    language,
    t,
    highContrast,
    darkMode,
    deliveryTasks,
    acceptDeliveryTask,
    advanceDeliveryTask,
    partnerProfile,
    savePartnerProfile,
    togglePartnerAvailability,
  } = useApp();

  const [isEditingProfile, setIsEditingProfile] = useState(!partnerProfile.registered);
  const [name, setName] = useState(partnerProfile.name || 'Ravi Kumar');
  const [phone, setPhone] = useState(partnerProfile.phone || '9849077661');
  const [village, setVillage] = useState(partnerProfile.village || 'Rampur Ward 4');
  const [role, setRole] = useState<TransportMode>(partnerProfile.role);
  const [specialNeeds, setSpecialNeeds] = useState(partnerProfile.specialNeedsSupport);
  const [prefs, setPrefs] = useState<string[]>(partnerProfile.accessibilityPrefs);
  const [taskTab, setTaskTab] = useState<'available' | 'mine' | 'completed'>('available');
  const [taskFilter, setTaskFilter] = useState<'all' | 'matched' | 'light'>('all');
  const [deliveryScope, setDeliveryScope] = useState<'all' | 'active' | 'history'>('all');

  const availableTasks = useMemo(() => {
    const base = deliveryTasks.filter((task) => task.status === 'available');
    if (taskFilter === 'matched') {
      return base.filter((task) => task.recommendedMode === partnerProfile.role);
    }
    if (taskFilter === 'light') {
      return base.filter((task) => task.weightKg <= 2);
    }
    return base;
  }, [deliveryTasks, taskFilter, partnerProfile.role]);

  const myActiveTasks = useMemo(
    () =>
      deliveryTasks.filter(
        (task) => task.status === 'accepted' || task.status === 'picked_up',
      ),
    [deliveryTasks],
  );

  const completedTasks = useMemo(
    () => deliveryTasks.filter((task) => task.status === 'delivered'),
    [deliveryTasks],
  );

  const sessionDeliveries = completedTasks.length;
  const sessionEarnings = useMemo(
    () => completedTasks.reduce((sum, task) => sum + task.payoutInr, 0),
    [completedTasks],
  );
  const sessionDistance = useMemo(
    () => completedTasks.reduce((sum, task) => sum + task.distanceKm, 0),
    [completedTasks],
  );

  // Overall cumulative partner stats (historical baseline + live completed jobs)
  const overallDeliveries = 28 + sessionDeliveries;
  const overallEarnings = 2140 + sessionEarnings;
  const overallDistanceNum = Number((41.5 + sessionDistance).toFixed(1));
  const isAvailable = partnerProfile.availableForWork ?? true;

  const deliveryCorbelData = useMemo(() => {
    const activeEarnings = myActiveTasks.reduce((s, x) => s + x.payoutInr, 0);
    const activeDistance = myActiveTasks.reduce((s, x) => s + x.distanceKm, 0);

    const kpiTrips =
      deliveryScope === 'active'
        ? myActiveTasks.length
        : deliveryScope === 'history'
          ? sessionDeliveries
          : overallDeliveries;

    const kpiEarnings =
      deliveryScope === 'active'
        ? activeEarnings
        : deliveryScope === 'history'
          ? sessionEarnings
          : overallEarnings;

    const kpiDistance =
      deliveryScope === 'active'
        ? Number(activeDistance.toFixed(1))
        : deliveryScope === 'history'
          ? Number(sessionDistance.toFixed(1))
          : overallDistanceNum;

    const seriesCur: CorbelBarDatum[] = [
      { label: 'Mon', value: 260, prevValue: 210, countLabel: t.delivHeatmapUnit, countValue: 4 },
      { label: 'Tue', value: 310, prevValue: 255, countLabel: t.delivHeatmapUnit, countValue: 5 },
      { label: 'Wed', value: 280, prevValue: 235, countLabel: t.delivHeatmapUnit, countValue: 4 },
      { label: 'Thu', value: 390, prevValue: 320, countLabel: t.delivHeatmapUnit, countValue: 6 },
      { label: 'Fri', value: 440, prevValue: 355, countLabel: t.delivHeatmapUnit, countValue: 7 },
      {
        label: 'Sat',
        value: 460 + sessionEarnings,
        prevValue: Math.round((460 + sessionEarnings) * 0.82),
        countLabel: t.delivHeatmapUnit,
        countValue: 6 + sessionDeliveries,
      },
      {
        label: 'Sun',
        value: 320 + activeEarnings,
        prevValue: Math.round((320 + activeEarnings) * 0.8),
        countLabel: t.delivHeatmapUnit,
        countValue: 4 + myActiveTasks.length,
      },
      {
        label: 'Next',
        value: 490 + Math.round(sessionEarnings * 0.5),
        prevValue: Math.round((490 + sessionEarnings * 0.5) * 0.84),
        countLabel: t.delivHeatmapUnit,
        countValue: 7,
        forecast: true,
      },
    ];

    const seriesPrev: CorbelBarDatum[] = seriesCur.map((d) => ({
      ...d,
      value: d.prevValue,
      countValue: Math.max(2, Math.round(d.countValue * 0.85)),
    }));

    const heatmapMatrix: number[][] = [
      [2, 3, 2, 4, 3, 5, 3],
      [3, 4, 3, 4, 5, 6, 4],
      [1, 2, 2, 3, 3, 4 + sessionDeliveries, 3],
      [1, 1, 2, 2, 2, 3, 2],
    ];

    const modeCount = (m: TransportMode) =>
      deliveryTasks.filter((task) => task.recommendedMode === m).length;

    const donutParts = [
      { label: t.modeWalking, value: Math.max(1, modeCount('walking') + 8) },
      { label: t.modeBicycle, value: Math.max(1, modeCount('bicycle') + 11) },
      { label: t.modeERickshaw, value: Math.max(1, modeCount('e_rickshaw') + 5) },
      { label: t.modePackaging, value: Math.max(1, modeCount('packaging') + 4) },
    ];
    const donutTotal = donutParts.reduce((s, p) => s + p.value, 0);

    const kpis: [CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig, CorbelKpiConfig] = [
      {
        tone: 'sky',
        label: t.statTotalDeliveries,
        tip: t.taskBoardSubtitle,
        value: kpiTrips,
        format: (n) => `${Math.round(n)}`,
        delta: 0.142,
        moreLabel: t.tabCompletedHistory,
        onMore: () => setTaskTab('completed'),
        visual: {
          kind: 'bars',
          values: [14, 18, 16, 22, 26, Math.max(18, 20 + sessionDeliveries * 4)],
        },
      },
      {
        tone: 'mint',
        label: t.statLifetimeEarnings,
        tip: t.payoutSettledUpi,
        value: kpiEarnings,
        format: (n) => `₹${Math.round(n).toLocaleString('en-IN')}`,
        delta: 0.168,
        moreLabel: t.tabAvailableTasks,
        onMore: () => setTaskTab('available'),
        visual: {
          kind: 'spark',
          pts: [240, 290, 275, 360, 410, 460 + sessionEarnings],
        },
      },
      {
        tone: 'lemon',
        label: t.statDistanceCovered,
        tip: t.distanceLabel,
        value: kpiDistance,
        format: (n) => `${n.toFixed(1)} km`,
        delta: 0.094,
        moreLabel: t.tabMyTasks,
        onMore: () => setTaskTab('mine'),
        visual: {
          kind: 'eq',
          values: [30, 44, 38, 56, 48, Math.max(36, 42 + sessionDeliveries * 10)],
        },
      },
      {
        tone: 'coral',
        label: t.statPartnerRating,
        tip: t.delivScoreSummary,
        value: 4.9,
        format: (n) => `${n.toFixed(1)} / 5`,
        delta: 0.02,
        points: true,
        moreLabel: t.availabilityLabel,
        onMore: () => togglePartnerAvailability(),
        visual: {
          kind: 'ring',
          share: 0.96,
        },
      },
    ];

    return {
      kpis,
      score: Math.min(99, 95 + Math.min(4, sessionDeliveries)),
      seriesCur,
      seriesPrev,
      heatmapMatrix,
      donutParts,
      donutTotal,
    };
  }, [
    deliveryScope,
    myActiveTasks,
    sessionDeliveries,
    sessionEarnings,
    sessionDistance,
    overallDeliveries,
    overallEarnings,
    overallDistanceNum,
    deliveryTasks,
    t,
    togglePartnerAvailability,
  ]);

  const roles: {id: TransportMode; label: string; icon: React.ReactNode}[] = [
    {id: 'walking', label: t.modeWalking, icon: <Footprints className="w-5 h-5 shrink-0" aria-hidden="true" />},
    {id: 'bicycle', label: t.modeBicycle, icon: <Bike className="w-5 h-5 shrink-0" aria-hidden="true" />},
    {id: 'e_rickshaw', label: t.modeERickshaw, icon: <Truck className="w-5 h-5 shrink-0" aria-hidden="true" />},
    {id: 'packaging', label: t.modePackaging, icon: <PackageCheck className="w-5 h-5 shrink-0" aria-hidden="true" />},
  ];

  const accommodationOptions = [
    {id: 'audio', label: t.prefAudioGuidance},
    {id: 'light', label: t.prefNoHeavyLift},
    {id: 'morning', label: t.prefMorningHours},
    {id: 'ground', label: t.prefGroundPickup},
  ];

  const togglePref = (prefId: string) => {
    setPrefs((prev) =>
      prev.includes(prefId) ? prev.filter((p) => p !== prefId) : [...prev, prefId],
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !village.trim()) return;
    savePartnerProfile({
      name: name.trim(),
      phone: phone.trim(),
      village: village.trim(),
      role,
      specialNeedsSupport: specialNeeds,
      accessibilityPrefs: specialNeeds ? prefs : [],
      registered: true,
      availableForWork: isAvailable,
    });
    setIsEditingProfile(false);
  };

  const getRoleLabel = (mode: TransportMode) =>
    roles.find((r) => r.id === mode)?.label || mode;

  const getRoleIcon = (mode: TransportMode) =>
    roles.find((r) => r.id === mode)?.icon || null;

  const displayedTasks =
    taskTab === 'available'
      ? availableTasks
      : taskTab === 'mine'
        ? myActiveTasks
        : completedTasks;

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-hairline)] pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--text-primary)]">
            {t.deliveryPortalTitle}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl">
            {t.deliveryPortalSubtitle}
          </p>
        </div>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl px-5 py-3 shrink-0">
          <div className="text-xs font-bold text-[var(--text-muted)]">{t.totalEarnedToday}</div>
          <div className="text-2xl font-mono-tabular font-bold text-[var(--accent-primary)]">
            ₹{sessionEarnings}
          </div>
        </div>
      </section>

      {/* Overall Delivery Partner Corbel Statistics Dashboard */}
      <section aria-label="Overall delivery partner stats">
        <CorbelStatsBoard
          periodLabel={t.delivPeriodLabel}
          exportFilename="udyamika-delivery-partner-stats.csv"
          scopes={[
            {id: 'all', label: t.delivScopeAll},
            {id: 'active', label: t.delivScopeActive},
            {id: 'history', label: t.delivScopeHistory},
          ]}
          activeScope={deliveryScope}
          onScopeChange={(s) => setDeliveryScope(s as 'all' | 'active' | 'history')}
          kpis={deliveryCorbelData.kpis}
          scoreTitle={t.delivScoreTitle}
          scoreInfo={t.delivScoreSummary}
          score={deliveryCorbelData.score}
          scoreDelta={3.8}
          scoreHeadline={t.delivScoreHeadline}
          scoreSummary={t.delivScoreSummary}
          scoreActionLabel={t.tabAvailableTasks}
          onScoreAction={() => setTaskTab('available')}
          chartTitle={t.delivChartTitle}
          chartInfo={t.payoutSettledUpi}
          seriesCur={deliveryCorbelData.seriesCur}
          seriesPrev={deliveryCorbelData.seriesPrev}
          formatChartVal={(n) => `₹${Math.round(n).toLocaleString('en-IN')}`}
          formatChartAxis={(n) => `₹${Math.round(n)}`}
          yearLabels={['Last week', 'This week']}
          heatmapTitle={t.delivHeatmapTitle}
          heatmapInfo={t.taskBoardSubtitle}
          heatmapMatrix={deliveryCorbelData.heatmapMatrix}
          heatmapUnitLabel={t.delivHeatmapUnit}
          donutTitle={t.delivDonutTitle}
          donutInfo={t.workModeLabel}
          donutTotal={deliveryCorbelData.donutTotal}
          donutDelta={0.112}
          donutParts={deliveryCorbelData.donutParts}
          formatDonutTotal={(n) => `${Math.round(n)} ${t.delivHeatmapUnit}`}
          defaultPalette="sage"
          highContrast={highContrast}
          darkMode={darkMode}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Partner Profile, Duty Status & Inclusive Preferences */}
        <section className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="text-xl font-display font-bold text-[var(--text-primary)]">
              {partnerProfile.registered && !isEditingProfile
                ? t.partnerActiveTitle
                : t.onboardingTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{t.onboardingSubtitle}</p>
          </div>

          {partnerProfile.registered && !isEditingProfile ? (
            <div className="space-y-4 pt-2">
              <div className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-3">
                <div className="flex items-center gap-3">
                  <UserCheck className="w-6 h-6 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {partnerProfile.name}
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                      {partnerProfile.village} · {partnerProfile.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-primary)] pt-2 border-t border-[var(--border-hairline)]">
                  {getRoleIcon(partnerProfile.role)}
                  <span>{getRoleLabel(partnerProfile.role)}</span>
                </div>

                {partnerProfile.specialNeedsSupport && (
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                      <Accessibility className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                      <span>{t.specialNeedsPrefsLabel}</span>
                    </div>
                    <ul className="text-sm text-[var(--text-secondary)] space-y-1 pl-6 list-disc">
                      {partnerProfile.accessibilityPrefs.map((prefId) => {
                        const opt = accommodationOptions.find((a) => a.id === prefId);
                        return opt ? <li key={prefId}>{opt.label}</li> : null;
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {/* Duty Availability Toggle */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {t.availabilityLabel}
                </span>
                <button
                  type="button"
                  onClick={togglePartnerAvailability}
                  aria-pressed={isAvailable}
                  className={`min-h-[42px] px-4 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    isAvailable
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
                  }`}
                >
                  {isAvailable ? t.statusAvailableWork : t.statusOnBreak}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsEditingProfile(true)}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border-2 border-[var(--border-hairline)] font-bold text-sm hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                {t.editProfileBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label htmlFor="partner-name" className="block text-sm font-bold mb-1">
                  {t.partnerNameLabel}
                </label>
                <input
                  id="partner-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="partner-phone" className="block text-sm font-bold mb-1">
                    {t.partnerPhoneLabel}
                  </label>
                  <input
                    id="partner-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base font-mono-tabular"
                  />
                </div>
                <div>
                  <label htmlFor="partner-village" className="block text-sm font-bold mb-1">
                    {t.partnerVillageLabel}
                  </label>
                  <input
                    id="partner-village"
                    required
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-base"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-bold">{t.workModeLabel}</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {roles.map((r) => {
                    const active = role === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        aria-pressed={active}
                        className={`flex items-center gap-2.5 min-h-[48px] px-3.5 py-2 rounded-xl border-2 text-left text-sm font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                            : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        {r.icon}
                        <span>{r.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--border-hairline)] space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={specialNeeds}
                    onChange={(e) => setSpecialNeeds(e.target.checked)}
                    className="mt-0.5 w-5 h-5 accent-[var(--accent-primary)] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {t.specialNeedsToggle}
                  </span>
                </label>

                {specialNeeds && (
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] space-y-2.5">
                    <span className="block text-xs font-bold text-[var(--text-muted)]">
                      {t.specialNeedsPrefsLabel}
                    </span>
                    {accommodationOptions.map((opt) => (
                      <label key={opt.id} className="flex items-start gap-3 cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          checked={prefs.includes(opt.id)}
                          onChange={() => togglePref(opt.id)}
                          className="mt-0.5 w-5 h-5 accent-[var(--accent-primary)] shrink-0 cursor-pointer"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-base cursor-pointer"
              >
                {t.registerPartnerBtn}
              </button>
            </form>
          )}
        </section>

        {/* Right Column: Porter-Style Hyperlocal Task Board + Filters + Completed History */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                {t.taskBoardTitle}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{t.taskBoardSubtitle}</p>
            </div>
          </div>

          {/* 3-Tab Task Switcher: Available | My Active | Completed */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-xl">
              <button
                type="button"
                onClick={() => setTaskTab('available')}
                aria-pressed={taskTab === 'available'}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  taskTab === 'available'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {t.tabAvailableTasks} ({availableTasks.length})
              </button>
              <button
                type="button"
                onClick={() => setTaskTab('mine')}
                aria-pressed={taskTab === 'mine'}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  taskTab === 'mine'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {t.tabMyTasks} ({myActiveTasks.length})
              </button>
              <button
                type="button"
                onClick={() => setTaskTab('completed')}
                aria-pressed={taskTab === 'completed'}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  taskTab === 'completed'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {t.tabCompletedHistory} ({completedTasks.length})
              </button>
            </div>

            {taskTab === 'available' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTaskFilter('all')}
                  aria-pressed={taskFilter === 'all'}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer ${
                    taskFilter === 'all'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {t.filterAllTasks}
                </button>
                <button
                  type="button"
                  onClick={() => setTaskFilter('matched')}
                  aria-pressed={taskFilter === 'matched'}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer ${
                    taskFilter === 'matched'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {t.filterMyRole}
                </button>
                <button
                  type="button"
                  onClick={() => setTaskFilter('light')}
                  aria-pressed={taskFilter === 'light'}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer ${
                    taskFilter === 'light'
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {t.filterLightOnly}
                </button>
              </div>
            )}
          </div>

          {displayedTasks.length === 0 ? (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-medium text-[var(--text-secondary)]">
                {taskTab === 'available'
                  ? t.noTasksAvailable
                  : taskTab === 'mine'
                    ? t.noActiveTasks
                    : t.completedTasksEmpty}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {displayedTasks.map((task) => (
                <article
                  key={task.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                        <span className="font-mono-tabular">{task.id}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{task.orderId}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[var(--accent-primary)]">
                          {getRoleIcon(task.recommendedMode)}
                          <span>{getRoleLabel(task.recommendedMode)}</span>
                        </span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
                        {task.itemSummary[language]}
                      </h3>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold text-[var(--text-muted)]">
                        {t.payoutLabel}
                      </div>
                      <div className="text-2xl font-mono-tabular font-bold text-[var(--accent-primary)]">
                        ₹{task.payoutInr}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[var(--bg-subtle)] text-sm">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                        <MapPin
                          className="w-4 h-4 text-[var(--accent-primary)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t.pickupFrom}</span>
                      </div>
                      <div className="font-bold text-[var(--text-primary)]">
                        {task.pickupLocation[language]}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                        <MapPin
                          className="w-4 h-4 text-[var(--accent-warm)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t.dropoffTo}</span>
                      </div>
                      <div className="font-bold text-[var(--text-primary)]">
                        {task.dropoffLocation[language]}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex items-center gap-5 text-sm font-semibold text-[var(--text-secondary)]">
                      <span>
                        {t.distanceLabel}:{' '}
                        <strong className="font-mono-tabular text-[var(--text-primary)]">
                          {task.distanceKm} km
                        </strong>
                      </span>
                      <span>
                        {t.weightLabel}:{' '}
                        <strong className="font-mono-tabular text-[var(--text-primary)]">
                          {task.weightKg} kg
                        </strong>
                      </span>
                    </div>

                    {task.status === 'available' && (
                      <button
                        type="button"
                        onClick={() => {
                          acceptDeliveryTask(task.id);
                          setTaskTab('mine');
                        }}
                        className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:bg-[var(--accent-primary-hover)] font-bold text-sm whitespace-nowrap cursor-pointer"
                      >
                        {t.acceptJobBtn} · ₹{task.payoutInr}
                      </button>
                    )}

                    {task.status === 'accepted' && (
                      <button
                        type="button"
                        onClick={() => advanceDeliveryTask(task.id, 'picked_up')}
                        className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--accent-warm)] text-white font-bold text-sm whitespace-nowrap cursor-pointer"
                      >
                        {t.markPickedUpBtn}
                      </button>
                    )}

                    {task.status === 'picked_up' && (
                      <button
                        type="button"
                        onClick={() => {
                          advanceDeliveryTask(task.id, 'delivered');
                          setTaskTab('completed');
                        }}
                        className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] font-bold text-sm whitespace-nowrap cursor-pointer"
                      >
                        {t.markDeliveredBtn}
                      </button>
                    )}

                    {task.status === 'delivered' && (
                      <span className="inline-flex items-center gap-2 font-bold text-sm text-[var(--accent-primary)]">
                        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>
                          {t.deliveredComplete} · {t.payoutSettledUpi}
                          {task.completedAt ? ` (${task.completedAt})` : ''}
                        </span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
