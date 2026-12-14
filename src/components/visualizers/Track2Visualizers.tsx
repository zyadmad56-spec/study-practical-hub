import React, { useState } from 'react';
import { Database, Filter, AlertTriangle, CheckCircle2, ArrowRight, Layers, ShieldAlert } from 'lucide-react';
import { Lang } from '../../types';
import { NILE_METRICS } from '../../data/nileMetrics';

/* ============================================================================
   1. NILE POWER QUERY & 70-DQ-ISSUES PIPELINE VISUALIZER
   ============================================================================ */
export const NilePqPipelineVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [fixDupes, setFixDupes] = useState(true);
  const [fixBots, setFixBots] = useState(true);
  const [fixBooleans, setFixBooleans] = useState(true);
  const [fixCurrency, setFixCurrency] = useState(true);

  const salesRows = fixDupes
    ? NILE_METRICS.rawVsClean.afterDedupSalesRows
    : NILE_METRICS.rawVsClean.rawSalesRows;
  const sessions = fixBots
    ? NILE_METRICS.webAnalytics.totalSessions
    : NILE_METRICS.rawVsClean.rawTrafficTotalSessions;
  const bouncePct = fixBooleans
    ? NILE_METRICS.webAnalytics.weightedBounceRatePct
    : NILE_METRICS.rawVsClean.rawBounceOnly1Pct;
  const displayedNetRev = fixCurrency ? NILE_METRICS.headline.netRevenue : 18650000;

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar'
              ? 'محاكاة Power Query لمشروع Nile Retail Group (70 مشكلة جودة)'
              : 'Nile Retail Group Power Query & DQ Impact Lab (Seed 42)'}
          </span>
        </div>
        <span className="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
          01_Raw_Data → Cleaned Model
        </span>
      </div>

      {/* Toggle Buttons */}
      <div className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            id: 'DQ-S01',
            active: fixDupes,
            toggle: () => setFixDupes((v) => !v),
            label: 'DQ-S01: Remove 180 Dupes',
            sub: 'Raw_Sales.csv',
          },
          {
            id: 'DQ-S11',
            active: fixCurrency,
            toggle: () => setFixCurrency((v) => !v),
            label: 'DQ-S11: EGP → USD FX',
            sub: '207 rows (~49.5×)',
          },
          {
            id: 'DQ-W01',
            active: fixBots,
            toggle: () => setFixBots((v) => !v),
            label: 'DQ-W01: Exclude 3 Bot Spikes',
            sub: '+700,502 fake sessions',
          },
          {
            id: 'DQ-W05',
            active: fixBooleans,
            toggle: () => setFixBooleans((v) => !v),
            label: 'DQ-W05: Normalize Booleans',
            sub: '4,200 Y/TRUE/1 variants',
          },
        ].map((step) => (
          <button
            key={step.id}
            type="button"
            onClick={step.toggle}
            className={`rounded-xl border p-3 text-left transition ${
              step.active
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                : 'border-rose-500/50 bg-rose-500/15 text-rose-200'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="font-mono">{step.id}</span>
              <span>{step.active ? 'CLEANED ✓' : 'DIRTY ✗'}</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-white">{step.label}</div>
            <div className="text-[10px] opacity-80">{step.sub}</div>
          </button>
        ))}
      </div>

      {/* Live Output Metrics */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" dir="ltr">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-400">Raw_Sales Rows (Ex. 6)</div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${fixDupes ? 'text-emerald-400' : 'text-rose-400'}`}>
            {salesRows.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400">
            {fixDupes ? '14,034 − 180 exact dupes' : 'Includes 180 dupes (+1.3%)'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-400">Net Revenue (USD)</div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${fixCurrency ? 'text-emerald-400' : 'text-rose-400'}`}>
            ${(displayedNetRev / 1_000_000).toFixed(2)}M
          </div>
          <div className="text-[10px] text-slate-400">
            {fixCurrency ? 'FX-standardized to USD' : 'Unconverted EGP lines inflate!'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-400">Website Sessions</div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${fixBots ? 'text-emerald-400' : 'text-rose-400'}`}>
            {sessions.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400">
            {fixBots ? 'Clean traffic (IQR filtered)' : 'Inflated ~2.8× by 3 bot rows!'}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-400">Bounce Rate</div>
          <div className={`mt-1 font-mono text-lg font-extrabold ${fixBooleans ? 'text-emerald-400' : 'text-amber-400'}`}>
            {bouncePct.toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-400">
            {fixBooleans ? 'All Y/TRUE/1 standardized' : 'Counting only "1" understates!'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. NILE STAR SCHEMA, MULTI-LINE GRAIN & INACTIVE DATES VISUALIZER
   ============================================================================ */
export const NileStarSchemaVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [scenario, setScenario] = useState<'grain' | 'dates' | 'region'>('grain');

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar'
              ? 'مختبر Star Schema لمشروع Nile: مستوى السطر، التواريخ غير النشطة، وفخ المنطقة'
              : 'Nile Star Schema Explorer: Row Grain, Inactive Dates & Region Scope'}
          </span>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {[
          { id: 'grain' as const, en: '1. Multi-Line Order Grain (AOV Trap)', ar: '1. تكرار OrderID وفخ الـ AOV' },
          { id: 'dates' as const, en: '2. Role-Playing Dates (USERELATIONSHIP)', ar: '2. العلاقة المتقطعة (ReturnDate)' },
          { id: 'region' as const, en: '3. Campaign Has No Region!', ar: '3. فخ Campaign بدون Region' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setScenario(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              scenario === tab.id ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {tab[lang]}
          </button>
        ))}
      </div>

      {scenario === 'grain' && (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2" dir="ltr">
            <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3.5">
              <div className="text-[11px] font-bold text-rose-300">WRONG (Line-Level Grain)</div>
              <div className="mt-1 font-mono text-xs text-rose-200">COUNTROWS(FactSales) → 13,291 lines</div>
              <div className="mt-1 font-mono text-sm font-extrabold text-white">
                AVERAGE(NetRevenue) = ${NILE_METRICS.headline.wrongLineAvg.toFixed(2)}
              </div>
              <div className="mt-1 text-[11px] text-slate-300">
                Counts 2,729 multi-line orders multiple times & breaks 1:* joins to FactReturns!
              </div>
            </div>
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3.5">
              <div className="text-[11px] font-bold text-emerald-300">RIGHT (Distinct Order Grain)</div>
              <div className="mt-1 font-mono text-xs text-emerald-200">DISTINCTCOUNT(FactSales[OrderID]) → 10,001 orders</div>
              <div className="mt-1 font-mono text-sm font-extrabold text-white">
                DIVIDE([Net Revenue], [Total Orders]) = ${NILE_METRICS.headline.aov.toFixed(2)}
              </div>
              <div className="mt-1 text-[11px] text-slate-300">
                True AOV is +33% higher than line average because one order can contain multiple SKUs.
              </div>
            </div>
          </div>
        </div>
      )}

      {scenario === 'dates' && (
        <div className="space-y-3" dir="ltr">
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-4 font-mono text-xs">
            <span className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 font-bold text-cyan-300">
              DimDate[FullDate] (1)
            </span>
            <ArrowRight className="h-4 w-4 text-emerald-400" />
            <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-emerald-300">
              SOLID Active: FactSales[OrderDate] (*)
            </span>
            <span className="rounded-lg border border-dashed border-amber-500/60 bg-amber-500/10 px-3 py-1.5 text-amber-300">
              DASHED Inactive: FactReturns[ReturnDate] (*)
            </span>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 text-xs text-slate-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {lang === 'ar'
              ? 'أوردر اتباع في ديسمبر ورجع في يناير: لحساب المرتجعات حسب شهر الإرجاع (يناير) لازم تنشّط العلاقة المتقطعة بـ USERELATIONSHIP(FactReturns[ReturnDate], DimDate[FullDate]) جوه CALCULATE.'
              : 'Dec sale returned in Jan: to slice refunds by Return Month (Jan), activate the dashed link inside CALCULATE using USERELATIONSHIP(FactReturns[ReturnDate], DimDate[FullDate]).'}
          </div>
        </div>
      )}

      {scenario === 'region' && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-100" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="mb-1.5 flex items-center gap-1.5 font-bold text-amber-300">
            <ShieldAlert className="h-4 w-4" />
            {lang === 'ar' ? 'فخ صفحة 6 (Regional Performance): جدول الحملات مفيهوش عمود Region!' : 'Page 6 Trap: FactMarketingCampaigns has NO Region column!'}
          </div>
          <p className="leading-relaxed">
            {lang === 'ar'
              ? 'في موديل Nile، الـ Region موجود في DimCustomer و DimStore، لكن FactMarketingCampaigns بيتسجل على مستوى الحملة والقناة فقط بدون Region. يعني لما تعمل فلتر على MENA، الإيراد بيتفلتر حسب عملاء MENA لكن Marketing Spend مبيتفلترش مباشرة — لازم توضّح قاعدة التوزيع (Allocation Rule) وحدود المقارنة قدام د. شادي!'
              : 'In Nile’s Star Schema, Region lives in DimCustomer/DimStore, NOT in FactMarketingCampaigns. Slicing by MENA filters Campaign Revenue via customers, while ActualSpend has no direct Region key — you must explicitly document your spend allocation rule (or avoid unallocated regional ROAS).'}
          </p>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. NILE DAX FILTER CONTEXT & ATTRIBUTION LAB
   ============================================================================ */
export const NileDaxContextVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [excludeCancelled, setExcludeCancelled] = useState(true);
  const [roasScope, setRoasScope] = useState<'campaign' | 'total-bug' | 'roi'>('campaign');

  const rev = excludeCancelled
    ? NILE_METRICS.headline.netRevenue
    : NILE_METRICS.headline.netRevenue + NILE_METRICS.headline.cancelledRevenueExcluded;

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar'
              ? 'مختبر DAX و Attribution لمشروع Nile: الإلغاء، ROAS، و Marketing ROI'
              : 'Nile DAX Context & Attribution Lab (Seed 42)'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setExcludeCancelled((v) => !v)}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
            excludeCancelled ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
          }`}
        >
          {excludeCancelled ? 'OrderStatus <> "Cancelled" ON ✓' : 'Cancelled Filter OFF (+519 lines!)'}
        </button>

        {(['campaign', 'total-bug', 'roi'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setRoasScope(mode)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              roasScope === mode ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {mode === 'campaign'
              ? 'True Sales ROAS (M36)'
              : mode === 'total-bug'
              ? 'Wrong Total-Rev ROAS'
              : 'Profit Marketing ROI (M37)'}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2" dir="ltr">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="text-[11px] font-bold uppercase text-slate-400">Headline Net Revenue (M01)</div>
          <div className={`mt-1 font-mono text-2xl font-extrabold ${excludeCancelled ? 'text-emerald-400' : 'text-rose-400'}`}>
            ${rev.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {excludeCancelled
              ? `Excluded 519 cancelled lines ($${NILE_METRICS.headline.cancelledRevenueExcluded.toLocaleString()}) · Gross TotalSales = $${NILE_METRICS.headline.totalRevenue.toLocaleString()}`
              : `WARNING: Inflated by $${NILE_METRICS.headline.cancelledRevenueExcluded.toLocaleString()} of Cancelled orders!`}
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 ${
            roasScope === 'campaign'
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : roasScope === 'total-bug'
              ? 'border-rose-500/40 bg-rose-500/10'
              : 'border-amber-500/40 bg-amber-500/10'
          }`}
        >
          {roasScope === 'campaign' && (
            <>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> True Campaign ROAS = {NILE_METRICS.headline.roas}x
              </div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                DIVIDE($2,045,194 Campaign Rev, $957,467 Spend)
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Uses sales-based attribution (`NOT ISBLANK(CampaignID)`). Platform `AttributedRevenue` ($2,008,397) is kept separate (`DQ-M01`) and NEVER added.
              </p>
            </>
          )}
          {roasScope === 'total-bug' && (
            <>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-rose-300">
                <AlertTriangle className="h-3.5 w-3.5" /> Inflated ROAS Bug = {NILE_METRICS.headline.wrongTotalRevRoas}x!
              </div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                DIVIDE($11,355,054 Total Net Rev, $957,467 Spend)
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Mixes $9.31M of organic/unattributed sales into paid return — inflating ROAS 5.5× and tricking the CFO into overspending!
              </p>
            </>
          )}
          {roasScope === 'roi' && (
            <>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" /> Profit-Based Marketing ROI = {NILE_METRICS.headline.marketingRoiPct}%!
              </div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                DIVIDE($619,638 Campaign Profit − $957,467 Spend, $957,467)
              </div>
              <p className="mt-1.5 text-xs text-slate-300">
                Dr. Shady’s killer proof: ROAS is 2.14x (&gt; 1), yet at ~30% gross margin, first-order profit ($619.6k) does NOT cover $957.5k spend!
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
