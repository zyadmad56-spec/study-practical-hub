import React, { useMemo, useState } from 'react';
import {
  Globe,
  LayoutDashboard,
  AlertTriangle,
  ShieldCheck,
  Smartphone,
  Monitor,
  Tablet,
  TrendingUp,
  Users,
  ShoppingBag,
  Megaphone,
  MapPin,
  Eye,
  Filter,
  Sparkles,
} from 'lucide-react';
import { Lang } from '../types';
import { NILE_METRICS } from '../data/nileMetrics';

interface ProjectDashboardsLabProps {
  lang: Lang;
}

type DashboardMode = 'web-kpi' | 'six-page';
type ReportPage = 1 | 2 | 3 | 4 | 5 | 6;

const fmtUsd = (n: number) =>
  n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(2)}M`
    : n >= 1_000
    ? `$${Math.round(n / 1_000).toLocaleString()}k`
    : `$${n.toLocaleString()}`;

const roasBadgeClass = (r: number | null) => {
  if (r === null) return 'bg-slate-700/60 text-slate-300 border-slate-600/40';
  if (r < 1) return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
  if (r <= 2) return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
};

export const ProjectDashboardsLab: React.FC<ProjectDashboardsLabProps> = ({ lang }) => {
  const [mode, setMode] = useState<DashboardMode>('web-kpi');

  // Web Analytics KPI state
  const [showRawTraffic, setShowRawTraffic] = useState(false);
  const [showUnweightedTrap, setShowUnweightedTrap] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<'All' | 'Mobile' | 'Desktop' | 'Tablet'>('All');
  const [selectedWebYear, setSelectedWebYear] = useState<'All' | number>('All');

  // 6-Page Report state
  const [reportPage, setReportPage] = useState<ReportPage>(1);
  const [selectedRlsEmail, setSelectedRlsEmail] = useState<string>(NILE_METRICS.rlsRoles[0].email);
  const [page1ChannelFilter, setPage1ChannelFilter] = useState<'All' | 'Paid' | 'Organic'>('All');
  const [campaignOnlyOverBudget, setCampaignOnlyOverBudget] = useState<boolean>(false);

  const unweightedApplicable = !showRawTraffic && selectedWebYear === 'All';
  const effectiveUnweighted = unweightedApplicable && showUnweightedTrap;
  const webSummary = useMemo(() => {
    if (showRawTraffic) {
      return {
        sessions: NILE_METRICS.rawVsClean.rawTrafficTotalSessions,
        pageViews: NILE_METRICS.webAnalytics.totalPageViews,
        pagesPerSession: Number(
          (NILE_METRICS.webAnalytics.totalPageViews / NILE_METRICS.rawVsClean.rawTrafficTotalSessions).toFixed(2)
        ),
        bounceRate: NILE_METRICS.rawVsClean.rawBounceOnly1Pct,
        conversionRate: Number(
          ((NILE_METRICS.webAnalytics.convertedSessions / NILE_METRICS.rawVsClean.rawTrafficTotalSessions) * 100).toFixed(2)
        ),
        convertedSessions: NILE_METRICS.webAnalytics.convertedSessions,
        label: 'RAW DIRTY (DQ-W01 Bot Spikes + DQ-W05 Mixed Booleans)',
      };
    }

    if (selectedDevice !== 'All') {
      const dev = NILE_METRICS.webAnalytics.devices.find((d) => d.device === selectedDevice)!;
      return {
        sessions: dev.sessions,
        pageViews: dev.pageViews,
        pagesPerSession: dev.pagesPerSession,
        bounceRate: showUnweightedTrap ? dev.unweightedBounceRate : dev.weightedBounceRate,
        conversionRate: dev.conversionRate,
        convertedSessions: dev.convertedSessions,
        label: `Clean · Device = ${dev.device}`,
      };
    }

    if (selectedWebYear !== 'All') {
      const yr = NILE_METRICS.yearly.find((y) => y.year === selectedWebYear)!;
      return {
        sessions: yr.sessions,
        pageViews: yr.pageViews,
        pagesPerSession: Number((yr.pageViews / yr.sessions).toFixed(2)),
        bounceRate: yr.bounceRate,
        conversionRate: yr.conversionRate,
        convertedSessions: Math.round((yr.sessions * yr.conversionRate) / 100),
        label: `Clean · Year = ${yr.year}`,
      };
    }

    return {
      sessions: NILE_METRICS.webAnalytics.totalSessions,
      pageViews: NILE_METRICS.webAnalytics.totalPageViews,
      pagesPerSession: NILE_METRICS.webAnalytics.pagesPerSession,
      bounceRate: showUnweightedTrap
        ? NILE_METRICS.webAnalytics.unweightedBounceRatePct
        : NILE_METRICS.webAnalytics.weightedBounceRatePct,
      conversionRate: NILE_METRICS.webAnalytics.conversionRatePct,
      convertedSessions: NILE_METRICS.webAnalytics.convertedSessions,
      label: 'Clean Seed-42 (2015–2026)',
    };
  }, [showRawTraffic, showUnweightedTrap, selectedDevice, selectedWebYear]);

  const activeRls = useMemo(
    () => NILE_METRICS.rlsRoles.find((r) => r.email === selectedRlsEmail) || NILE_METRICS.rlsRoles[0],
    [selectedRlsEmail]
  );

  const filteredChannelsP1 = useMemo(() => {
    if (page1ChannelFilter === 'All') return NILE_METRICS.channels;
    return NILE_METRICS.channels.filter((c) => c.type === page1ChannelFilter);
  }, [page1ChannelFilter]);

  const filteredCampaignsP2 = useMemo(() => {
    if (!campaignOnlyOverBudget) return NILE_METRICS.topCampaigns;
    return NILE_METRICS.topCampaigns.filter((c) => c.overBudget);
  }, [campaignOnlyOverBudget]);

  const engagedSessions = Math.round(webSummary.sessions * (1 - webSummary.bounceRate / 100));

  return (
    <div className="space-y-6">
      {/* Top Mode Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-600 dark:text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Nile Retail Group · Seed 42 Verified Data (2015–2026)
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {lang === 'ar'
                ? 'لوحات مشروع Power BI التفاعلية: Web Analytics KPI والتقرير ذو الـ 6 صفحات'
                : 'Nile Project Interactive Dashboards: Web Analytics KPI & 6-Page Report'}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              {lang === 'ar'
                ? 'كل الأرقام محسوبة مباشرة من ملفات BI_Marketing_Analytics_Project الفعلية (Clean vs. Raw) لتجهيز مناقشة جروب 5 والـ 6 صفحات.'
                : 'Every figure is extracted directly from BI_Marketing_Analytics_Project (seed 42 Clean vs. Raw) so what you rehearse matches your actual PBIX.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMode('web-kpi')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                mode === 'web-kpi'
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Globe className="h-4 w-4" />
              {lang === 'ar' ? 'لوحة Web Analytics KPI (جروب 5)' : 'Web Analytics KPI (Group 5)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('six-page')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                mode === 'six-page'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              {lang === 'ar' ? 'تقرير Nile ذو الـ 6 صفحات + RLS' : '6-Page Nile Report + RLS'}
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODE A: WEB ANALYTICS KPI DEEP-DIVE (GROUP 5 ASSIGNMENT)
          ===================================================================== */}
      {mode === 'web-kpi' && (
        <div className="space-y-5">
          {/* Interactive Slicers & Dr. Shady Trap Toggles */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Filter className="h-4 w-4 text-cyan-500" />
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Device:</span>
                {(['All', 'Mobile', 'Desktop', 'Tablet'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setShowRawTraffic(false);
                      setSelectedWebYear('All');
                      setSelectedDevice(d);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      !showRawTraffic && selectedDevice === d && selectedWebYear === 'All'
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {d}
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-slate-500 dark:text-slate-400">Year:</span>
                <select
                  value={selectedWebYear}
                  onChange={(e) => {
                    setShowRawTraffic(false);
                    setSelectedDevice('All');
                    setSelectedWebYear(e.target.value === 'All' ? 'All' : Number(e.target.value));
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value="All">All (2015–2026)</option>
                  {NILE_METRICS.yearly.map((y) => (
                    <option key={y.year} value={y.year}>
                      {y.year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowRawTraffic((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    showRawTraffic
                      ? 'border-rose-500 bg-rose-500/20 text-rose-600 dark:text-rose-300'
                      : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {showRawTraffic ? 'Showing RAW Dirty (DQ-W01/W05) ⚠' : 'Simulate Raw Dirty Traffic'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowUnweightedTrap((v) => !v)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    showUnweightedTrap
                      ? 'border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {showUnweightedTrap ? 'Unweighted Row Avg ON ⚠' : 'Toggle Unweighted Bounce Trap'}
                </button>
              </div>
            </div>
            <div className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Active Scope: <span className="font-bold text-cyan-600 dark:text-cyan-400">{webSummary.label}</span>
            </div>
          </div>

          {/* 5 Web Analytics KPI Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" dir="ltr">
            <div className={`rounded-2xl border p-4 ${showRawTraffic ? 'border-rose-500/50 bg-rose-500/10' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'}`}>
              <div className="text-[11px] font-bold uppercase text-slate-500">Total Sessions (M41)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {webSummary.sessions.toLocaleString()}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {showRawTraffic ? '+700,502 bot sessions (3 rows!)' : 'SUM(FactWebsiteTraffic[Sessions])'}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="text-[11px] font-bold uppercase text-slate-500">Total Page Views</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-cyan-600 dark:text-cyan-400">
                {webSummary.pageViews.toLocaleString()}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {webSummary.pagesPerSession} pages / session
              </div>
            </div>
            <div className={`rounded-2xl border p-4 ${effectiveUnweighted || showRawTraffic ? 'border-amber-500/50 bg-amber-500/10' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'}`}>
              <div className="text-[11px] font-bold uppercase text-slate-500">
                {effectiveUnweighted ? 'Unweighted Bounce (WRONG)' : 'Bounce Rate (M42 Weighted)'}
              </div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                {webSummary.bounceRate.toFixed(1)}%
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {showRawTraffic
                  ? 'Raw BounceFlag="1" misses Y/TRUE'
                  : effectiveUnweighted
                  ? 'AVERAGE(BounceFlag) ignores session volume!'
                  : 'DIVIDE(Bounced Sessions, Total Sessions)'}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="text-[11px] font-bold uppercase text-slate-500">Web Conversion (M43)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {webSummary.conversionRate.toFixed(2)}%
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {webSummary.convertedSessions.toLocaleString()} converted sessions
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="text-[11px] font-bold uppercase text-slate-500">DQ-W Audit Score</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-indigo-500">7 Issues</div>
              <div className="mt-1 text-[11px] text-slate-500">
                DQ-W01..W07 (Bots, PV&lt;Sess, Nulls, Booleans)
              </div>
            </div>
          </div>

          {/* Device Paradox + Conversion Funnel */}
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Device Breakdown */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-7">
              <h3 className="mb-1 text-sm font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'تحليل الأجهزة (Mobile Paradox): 57.4% ترافيك وأقل تحويل!'
                  : 'Device Analysis (The Mobile Paradox: 57.4% Traffic, Lowest Conversion)'}
              </h3>
              <p className="mb-4 text-xs text-slate-500 dark:text-slate-400" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {lang === 'ar'
                  ? 'الموبايل يجلب أكثر من نصف الزيارات (220,064) لكن معدل الارتداد 45.5% والتحويل 1.16% فقط — أقل من نصف Desktop (2.72%)!'
                  : 'Mobile drives 57.4% of sessions (220,064) yet suffers a 45.5% Bounce Rate and 1.16% Conversion Rate — less than half Desktop (2.72%) and Tablet (3.20%).'}
              </p>

              <div className="space-y-3" dir="ltr">
                {NILE_METRICS.webAnalytics.devices.map((dev) => {
                  const Icon = dev.device === 'Mobile' ? Smartphone : dev.device === 'Desktop' ? Monitor : Tablet;
                  return (
                    <div
                      key={dev.device}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                          <Icon className="h-4 w-4 text-cyan-500" />
                          <span>{dev.device}</span>
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                            {dev.sharePct}% share
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 font-mono text-xs">
                          <span>{dev.sessions.toLocaleString()} sess</span>
                          <span className={dev.weightedBounceRate > 40 ? 'font-bold text-rose-500' : 'text-emerald-500'}>
                            Bounce: {dev.weightedBounceRate}%
                          </span>
                          <span className={dev.conversionRate < 1.5 ? 'font-bold text-amber-500' : 'font-bold text-emerald-500'}>
                            Conv: {dev.conversionRate}%
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                        <div
                          style={{ width: `${dev.sharePct}%` }}
                          className={`h-full rounded-full ${
                            dev.device === 'Mobile' ? 'bg-amber-500' : dev.device === 'Desktop' ? 'bg-cyan-500' : 'bg-indigo-500'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dr. Shady's 10 vs 10,000 Weighted Bounce Proof */}
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200"
              >
                <div className="font-bold">
                  {lang === 'ar'
                    ? 'سؤال د. شادي المفضل في صفحة 5 (Weighted vs. Unweighted Bounce Rate):'
                    : 'Dr. Shady’s Page 5 Trap (10 Sessions vs. 10,000 Sessions):'}
                </div>
                <p className="mt-1">
                  {lang === 'ar'
                    ? 'لو جهاز عليه 10 جلسات بـ Bounce 80% وجهاز عليه 10,000 جلسة بـ Bounce 20%: المتوسط البسيط (AVERAGE) هيطلع 50% (غلط!)، لكن الـ Session-Weighted Bounce = (8 + 2,000) / 10,010 = 20.06%.'
                    : 'If Device A has 10 sessions (80% bounce) and Device B has 10,000 sessions (20% bounce), naive AVERAGE gives 50% (WRONG!). Session-weighted M42 gives (8 + 2,000) / 10,010 = 20.06%.'}
                </p>
              </div>
            </div>

            {/* Conversion Funnel */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-5">
              <h3 className="mb-3 text-sm font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'قمع التحويل الرقمي (Sessions → Engaged → Converted)' : 'Digital Conversion Funnel'}
              </h3>
              <div className="space-y-3" dir="ltr">
                {[
                  {
                    label: '1. Total Sessions',
                    val: webSummary.sessions,
                    pct: 100,
                    color: 'bg-cyan-500',
                  },
                  {
                    label: '2. Engaged (Non-Bounced)',
                    val: engagedSessions,
                    pct: Number((100 - webSummary.bounceRate).toFixed(1)),
                    color: 'bg-indigo-500',
                  },
                  {
                    label: '3. Converted Sessions',
                    val: webSummary.convertedSessions,
                    pct: webSummary.conversionRate,
                    color: 'bg-emerald-500',
                  },
                ].map((stage) => (
                  <div key={stage.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700 dark:text-slate-300">{stage.label}</span>
                      <span className="font-mono text-slate-900 dark:text-white">
                        {stage.val.toLocaleString()} ({stage.pct}%)
                      </span>
                    </div>
                    <div className="h-6 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                      <div
                        style={{ width: `${Math.max(4, stage.pct)}%` }}
                        className={`h-full rounded-lg ${stage.color} transition-all`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Landing Pages Table */}
              <h4 className="mb-2 mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Landing Page Performance (Clean Seed 42)
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800" dir="ltr">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                      <th className="px-3 py-2">Landing Page</th>
                      <th className="px-3 py-2 text-right">Sessions</th>
                      <th className="px-3 py-2 text-right">Bounce</th>
                      <th className="px-3 py-2 text-right">Conv</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NILE_METRICS.webAnalytics.landingPages.map((lp) => (
                      <tr key={lp.landingPage} className="border-b border-slate-200/60 last:border-0 dark:border-slate-800/60">
                        <td className="px-3 py-1.5 font-mono text-cyan-600 dark:text-cyan-400">{lp.landingPage}</td>
                        <td className="px-3 py-1.5 text-right font-mono">{lp.sessions.toLocaleString()}</td>
                        <td className="px-3 py-1.5 text-right font-mono">{lp.bounceRate}%</td>
                        <td className="px-3 py-1.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {lp.conversionRate}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Channel Web Performance Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <h3 className="mb-3 text-sm font-extrabold text-slate-900 dark:text-white">
              {lang === 'ar'
                ? 'أداء القنوات الرقمية (Sessions, PageViews, Bounce Rate, Conversion, ROAS)'
                : 'Channel Traffic & Conversion Breakdown (All 9 Nile Channels)'}
            </h3>
            <div className="overflow-x-auto" dir="ltr">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                    <th className="px-3 py-2">Channel</th>
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2 text-right">Sessions</th>
                    <th className="px-3 py-2 text-right">PageViews</th>
                    <th className="px-3 py-2 text-right">Bounce %</th>
                    <th className="px-3 py-2 text-right">Web Conv %</th>
                    <th className="px-3 py-2 text-right">ROAS</th>
                  </tr>
                </thead>
                <tbody>
                  {NILE_METRICS.channels.map((ch) => (
                    <tr key={ch.id} className="border-b border-slate-200/60 last:border-0 dark:border-slate-800/60">
                      <td className="px-3 py-2 font-bold text-slate-900 dark:text-white">{ch.name}</td>
                      <td className="px-3 py-2 text-slate-500">{ch.type}</td>
                      <td className="px-3 py-2 text-right font-mono">{ch.sessions.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right font-mono">{ch.pageViews.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right font-mono">
                        {ch.sessions > 0 ? `${ch.bounceRate}%` : 'N/A'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {ch.sessions > 0 ? `${ch.conversionRate}%` : 'N/A'}
                      </td>
                      <td className="px-3 py-2 text-right font-mono">
                        <span className={`rounded border px-2 py-0.5 text-[11px] font-bold ${roasBadgeClass(ch.roas)}`}>
                          {ch.roas !== null ? `${ch.roas.toFixed(2)}x` : 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODE B: 6-PAGE NILE RETAIL GROUP INTERACTIVE REPORT SIMULATOR
          ===================================================================== */}
      {mode === 'six-page' && (
        <div className="space-y-5">
          {/* 6-Page Navigation Strip */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { p: 1 as ReportPage, icon: TrendingUp, title: 'P1 · Executive' },
              { p: 2 as ReportPage, icon: Megaphone, title: 'P2 · Campaigns' },
              { p: 3 as ReportPage, icon: Users, title: 'P3 · Customers' },
              { p: 4 as ReportPage, icon: ShoppingBag, title: 'P4 · Products' },
              { p: 5 as ReportPage, icon: Globe, title: 'P5 · Digital Web' },
              { p: 6 as ReportPage, icon: MapPin, title: 'P6 · Regional & RLS' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.p}
                  type="button"
                  onClick={() => setReportPage(item.p)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    reportPage === item.p
                      ? 'border-indigo-500 bg-indigo-500 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>

          {/* PAGE 1: EXECUTIVE MARKETING OVERVIEW */}
          {reportPage === 1 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Page 1: Executive Marketing Overview
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Spec: 5 KPI Cards (ROAS &lt;1 Red · 1–2 Amber · &gt;2 Green), Monthly Trend, Channel Bar & Matrix, Drill-through to P2. Spend slicer MUST NOT filter KPI cards!
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {(['All', 'Paid', 'Organic'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPage1ChannelFilter(t)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                        page1ChannelFilter === t
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" dir="ltr">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Total Revenue (Gross M02)</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
                    {fmtUsd(NILE_METRICS.headline.totalRevenue)}
                  </div>
                  <div className="text-[10px] text-slate-500">Net Rev (M01): {fmtUsd(NILE_METRICS.headline.netRevenue)}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Marketing Spend (M34)</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-cyan-600 dark:text-cyan-400">
                    {fmtUsd(NILE_METRICS.headline.marketingSpend)}
                  </div>
                  <div className="text-[10px] text-slate-500">60 campaigns ({NILE_METRICS.headline.overBudgetCampaigns} over budget)</div>
                </div>
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5">
                  <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">ROAS (M36 · &gt;2 Green)</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {NILE_METRICS.headline.roas}x
                  </div>
                  <div className="text-[10px] text-slate-500">Campaign Rev {fmtUsd(NILE_METRICS.headline.campaignRevenue)} / Spend</div>
                </div>
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5">
                  <div className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">Marketing ROI (M37)</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-rose-600 dark:text-rose-400">
                    {NILE_METRICS.headline.marketingRoiPct}%
                  </div>
                  <div className="text-[10px] text-slate-500">Campaign Profit {fmtUsd(NILE_METRICS.headline.campaignProfit)} &lt; Spend!</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Total Customers</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-indigo-500">
                    {NILE_METRICS.headline.totalCustomers.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">{NILE_METRICS.headline.activeBuyers.toLocaleString()} active buyers</div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800" dir="ltr">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                      <th className="px-3 py-2">Channel</th>
                      <th className="px-3 py-2 text-right">Net Revenue</th>
                      <th className="px-3 py-2 text-right">Orders</th>
                      <th className="px-3 py-2 text-right">AOV</th>
                      <th className="px-3 py-2 text-right">Spend</th>
                      <th className="px-3 py-2 text-right">ROAS</th>
                      <th className="px-3 py-2 text-right">ROI %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredChannelsP1.map((ch) => (
                      <tr key={ch.id} className="border-b border-slate-200/60 last:border-0 dark:border-slate-800/60">
                        <td className="px-3 py-2 font-bold text-slate-900 dark:text-white">{ch.name}</td>
                        <td className="px-3 py-2 text-right font-mono">{fmtUsd(ch.netRevenue)}</td>
                        <td className="px-3 py-2 text-right font-mono">{ch.orders.toLocaleString()}</td>
                        <td className="px-3 py-2 text-right font-mono">${ch.aov.toLocaleString()}</td>
                        <td className="px-3 py-2 text-right font-mono">{ch.spend > 0 ? fmtUsd(ch.spend) : '—'}</td>
                        <td className="px-3 py-2 text-right font-mono">
                          <span className={`rounded border px-1.5 py-0.5 text-[11px] font-bold ${roasBadgeClass(ch.roas)}`}>
                            {ch.roas !== null ? `${ch.roas.toFixed(2)}x` : 'N/A'}
                          </span>
                        </td>
                        <td
                          className={`px-3 py-2 text-right font-mono font-bold ${
                            ch.roi === null
                              ? 'text-slate-400'
                              : ch.roi < 0
                              ? 'text-rose-500'
                              : 'text-emerald-500'
                          }`}
                        >
                          {ch.roi !== null ? `${ch.roi}%` : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAGE 2: CAMPAIGN PERFORMANCE */}
          {reportPage === 2 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Page 2: Campaign Performance ({NILE_METRICS.headline.overBudgetCampaigns}/{NILE_METRICS.headline.totalCampaigns} Over Budget)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Spec: Table with RANKX, Spend vs. ROAS scatter, highlight Spend &gt; Budget. Keep Platform AttributedRevenue ($2.01M) separate from Sales Campaign Revenue ($2.05M)!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCampaignOnlyOverBudget((v) => !v)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    campaignOnlyOverBudget ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {campaignOnlyOverBudget ? 'Over-Budget Only ON' : 'Filter Over-Budget Campaigns'}
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800" dir="ltr">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                      <th className="px-3 py-2">Campaign</th>
                      <th className="px-3 py-2">Channel</th>
                      <th className="px-3 py-2 text-right">Budget</th>
                      <th className="px-3 py-2 text-right">Actual Spend</th>
                      <th className="px-3 py-2 text-right">Sales Rev</th>
                      <th className="px-3 py-2 text-right">ROAS</th>
                      <th className="px-3 py-2 text-right">ROI %</th>
                      <th className="px-3 py-2 text-right">CTR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCampaignsP2.map((c) => (
                      <tr
                        key={c.id}
                        className={`border-b border-slate-200/60 last:border-0 dark:border-slate-800/60 ${
                          c.overBudget ? 'bg-rose-500/5' : ''
                        }`}
                      >
                        <td className="px-3 py-2 font-bold text-slate-900 dark:text-white">
                          {c.name}
                          {c.overBudget && (
                            <span className="ml-1.5 rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-500">
                              OVER BUDGET
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2 text-slate-500">{c.channel}</td>
                        <td className="px-3 py-2 text-right font-mono">${c.budget.toLocaleString()}</td>
                        <td className={`px-3 py-2 text-right font-mono font-bold ${c.overBudget ? 'text-rose-500' : ''}`}>
                          ${c.spend.toLocaleString()}
                        </td>
                        <td className="px-3 py-2 text-right font-mono">${c.campaignRevenue.toLocaleString()}</td>
                        <td className="px-3 py-2 text-right font-mono">
                          <span className={`rounded border px-1.5 py-0.5 text-[11px] font-bold ${roasBadgeClass(c.roas)}`}>
                            {c.roas.toFixed(2)}x
                          </span>
                        </td>
                        <td className={`px-3 py-2 text-right font-mono font-bold ${c.roi < 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                          {c.roi}%
                        </td>
                        <td className="px-3 py-2 text-right font-mono">{c.ctr}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAGE 3: CUSTOMER ANALYTICS */}
          {reportPage === 3 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Page 3: Customer Analytics (PII-Safe: IDs Only!)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Spec: Segment Mix, New vs. Returning by Year, Retention/Churn, Cohort Matrix, CLV by Segment. Customer Names & Emails MUST be excluded from viewer model!
                  </p>
                </div>
                <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Repeat Purchase Rate: {NILE_METRICS.headline.repeatPurchaseRatePct}%
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" dir="ltr">
                {NILE_METRICS.segments.map((seg) => (
                  <div key={seg.segment} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="text-xs font-bold text-indigo-500">{seg.segment}</div>
                    <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
                      {fmtUsd(seg.netRevenue)}
                    </div>
                    <div className="mt-1 space-y-0.5 font-mono text-[11px] text-slate-500">
                      <div>Customers: {seg.customers.toLocaleString()} ({seg.activeBuyers.toLocaleString()} buyers)</div>
                      <div>CLV: ${seg.clv.toLocaleString()} · Margin: {seg.marginPct}%</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800" dir="ltr">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                      <th className="px-3 py-2">Year</th>
                      <th className="px-3 py-2 text-right">New Buyers</th>
                      <th className="px-3 py-2 text-right">Returning Buyers</th>
                      <th className="px-3 py-2 text-right">Retention (M30)</th>
                      <th className="px-3 py-2 text-right">Churn (M31)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NILE_METRICS.yearly.slice(-6).map((y) => (
                      <tr key={y.year} className="border-b border-slate-200/60 last:border-0 dark:border-slate-800/60">
                        <td className="px-3 py-2 font-mono font-bold">{y.year}</td>
                        <td className="px-3 py-2 text-right font-mono text-cyan-600 dark:text-cyan-400">{y.newCustomers}</td>
                        <td className="px-3 py-2 text-right font-mono text-emerald-600 dark:text-emerald-400">{y.returningCustomers}</td>
                        <td className="px-3 py-2 text-right font-mono">{y.retentionRate}%</td>
                        <td className="px-3 py-2 text-right font-mono text-rose-500">{y.churnRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAGE 4: SALES & PRODUCT PERFORMANCE */}
          {reportPage === 4 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Page 4: Sales & Product Performance (Return Rate &gt; 10% Red Alert!)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Overall Return Rate (M44) = {NILE_METRICS.headline.returnRatePct}% ({NILE_METRICS.headline.totalReturnsQty} / {NILE_METRICS.headline.unitsSold} units). Fashion breaches the 10% red threshold at 13.8%!
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" dir="ltr">
                {NILE_METRICS.categories.map((cat) => {
                  const redAlert = cat.returnRate > 10;
                  return (
                    <div
                      key={cat.category}
                      className={`rounded-xl border p-4 ${
                        redAlert
                          ? 'border-rose-500/50 bg-rose-500/10'
                          : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-900 dark:text-white">{cat.category}</span>
                        <span className={`font-mono ${redAlert ? 'text-rose-500' : 'text-emerald-500'}`}>
                          Ret: {cat.returnRate}% {redAlert ? '⚠' : ''}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                        {fmtUsd(cat.netRevenue)}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">
                        Profit: {fmtUsd(cat.grossProfit)} ({cat.marginPct}%)
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Seasonality Strip (Full Years 2016-2025) */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60" dir="ltr">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Monthly Seasonality Index (Full Years 2016–2025 avg — excludes partial ramp-up 2015)
                  </span>
                  <span className="font-mono text-amber-500 font-bold">Nov Peak ≈ 1.9× normal month</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
                  {NILE_METRICS.monthlySeasonality.map((m) => (
                    <div key={m.month} className="flex flex-col items-center">
                      <div className="flex h-16 w-full items-end justify-center">
                        <div
                          style={{ height: `${Math.min(100, Math.round(m.indexVsAvg * 48))}%` }}
                          className={`w-4 rounded-t ${m.indexVsAvg >= 1.3 ? 'bg-amber-500' : 'bg-cyan-500/80'}`}
                        />
                      </div>
                      <span className="mt-1 font-mono text-[10px] font-bold">{m.month}</span>
                      <span className="font-mono text-[9px] text-slate-500">{m.indexVsAvg}x</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PAGE 5: DIGITAL MARKETING ANALYTICS */}
          {reportPage === 5 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Page 5: Digital Marketing Analytics (Web Analytics KPI Core)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sessions over time, Page Views, Session-Weighted Bounce Rate (41.0%), Conversion Funnel (1.86%), Channel & Device analysis.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMode('web-kpi')}
                  className="rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
                >
                  Open Full Group 5 Web KPI Simulator →
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3" dir="ltr">
                {NILE_METRICS.webAnalytics.devices.map((d) => (
                  <div key={d.device} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="font-bold text-slate-900 dark:text-white">{d.device} ({d.sharePct}%)</div>
                    <div className="mt-1 font-mono text-sm text-cyan-600 dark:text-cyan-400">{d.sessions.toLocaleString()} sessions</div>
                    <div className="mt-1 font-mono text-xs text-slate-500">
                      Bounce: <b>{d.weightedBounceRate}%</b> · Conv: <b>{d.conversionRate}%</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PAGE 6: REGIONAL PERFORMANCE & LIVE RLS VIEW AS SIMULATOR */}
          {reportPage === 6 && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Page 6: Regional Performance & Dynamic RLS (`View As`) Simulator
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Powered by exact `03_Security/UserAccess.csv` roles (`USERPRINCIPALNAME()`). Regional totals reconcile 100% with CEO ($11.36M).
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-emerald-500" />
                  <select
                    value={selectedRlsEmail}
                    onChange={(e) => setSelectedRlsEmail(e.target.value)}
                    className="rounded-lg border border-emerald-500/40 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-900 dark:bg-slate-950 dark:text-white"
                  >
                    {NILE_METRICS.rlsRoles.map((r) => (
                      <option key={r.email} value={r.email}>
                        View As: {r.userName} — {r.scopeLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Active RLS Identity Card */}
              <div className="grid gap-3 sm:grid-cols-4" dir="ltr">
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" /> Active RLS Role
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">{activeRls.userName}</div>
                  <div className="font-mono text-[10px] text-slate-500">{activeRls.email}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Visible Net Revenue</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
                    {fmtUsd(activeRls.visibleNetRevenue)}
                  </div>
                  <div className="font-mono text-[11px] text-cyan-500">{activeRls.shareOfCompanyPct}% of CEO total</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Visible Orders</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-slate-900 dark:text-white">
                    {activeRls.visibleOrders.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">Region: {activeRls.region} · Country: {activeRls.country}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Visible Customers</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-indigo-500">
                    {activeRls.visibleCustomers.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {activeRls.channelIds.length > 0 ? `Channels: ${activeRls.channelIds.join(', ')}` : 'All Channels'}
                  </div>
                </div>
              </div>

              {/* Region Breakdown */}
              {activeRls.channelIds.length > 0 && (
                <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-800 dark:text-cyan-200">
                  {lang === 'ar'
                    ? `ملاحظة: دور ${activeRls.userName} مقيّد بالقنوات (${activeRls.channelIds.join(', ')}) في كل المناطق — إجمالي الإيراد المرئي أعلاه ($${activeRls.visibleNetRevenue.toLocaleString()}) مفلتر بالقناة، بينما بطاقات المناطق بالأسفل تعرض توزيع المناطق الجغرافي الكامل.`
                    : `Note: ${activeRls.userName} is channel-scoped (Channels ${activeRls.channelIds.join(', ')}) across all regions — headline KPIs above ($${activeRls.visibleNetRevenue.toLocaleString()}) reflect the channel filter, while regional cards below show geographic scope access.`}
                </div>
              )}
              <div className="grid gap-3 md:grid-cols-3" dir="ltr">
                {NILE_METRICS.regions.map((reg) => {
                  const visible =
                    activeRls.region === 'All' || activeRls.region === reg.region;
                  return (
                    <div
                      key={reg.region}
                      className={`rounded-xl border p-4 transition ${
                        visible
                          ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
                          : 'border-rose-500/30 bg-rose-500/5 opacity-45'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{reg.region}</span>
                        <span className="font-mono text-cyan-500">{visible ? `${reg.revSharePct}%` : 'BLOCKED BY RLS'}</span>
                      </div>
                      <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                        {visible ? fmtUsd(reg.netRevenue) : '—'}
                      </div>
                      {visible && (
                        <div className="mt-2 space-y-1 border-t border-slate-200 pt-2 text-[11px] dark:border-slate-800">
                          {reg.countries.map((c) => {
                            const cVis = activeRls.country === 'All' || activeRls.country === c.country;
                            return (
                              <div key={c.country} className="flex justify-between font-mono">
                                <span className={cVis ? '' : 'line-through opacity-50'}>{c.country}</span>
                                <span>{cVis ? fmtUsd(c.netRevenue) : 'Hidden'}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  {lang === 'ar'
                    ? 'تنبيه مناقشة صفحة 6: إخفاء الفلتر بعلامة العين في Filters Pane ليس أماناً! لازم Dynamic RLS مع UserAccess.csv واختبار View As، وتوضيح إن FactMarketingCampaigns مفيهوش عمود Region عند توزيع الإنفاق الإقليمي.'
                    : 'Page 6 Defense Note: Hiding a filter in the Filters Pane is UI-only, NOT security. Prove Dynamic RLS via View As, reconcile MENA + NA + Europe = CEO ($11.36M), and state how you allocate Marketing Spend since campaigns have no Region column.'}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
