import React, { useMemo, useState } from 'react';
import { Scale, Activity, TrendingUp, GitBranch, AlertTriangle } from 'lucide-react';
import { Lang } from '../../types';

/* ============================================================================
   1. MEAN VS MEDIAN BALANCE POINT VISUALIZER (Ch. 3 Part 1)
   ============================================================================ */
export const DaMeanMedianBalanceVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [execSalaryK, setExecSalaryK] = useState<number>(100); // in $k (base 9 staff = $10k)
  const values = useMemo(() => [10, 10, 10, 10, 10, 10, 10, 10, 10, execSalaryK], [execSalaryK]);
  const mean = useMemo(() => values.reduce((a, b) => a + b, 0) / values.length, [values]);
  const median = 10; // 5th & 6th sorted values are always 10
  const maxVal = Math.max(100, execSalaryK);

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar' ? 'محاكاة: المتوسط (Balance Point) مقابل الوسيط (Median)' : 'Interactive: Mean (Balance Point) vs. Median'}
          </span>
        </div>
        <span className="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-amber-300">
          Σ(x − x̄) = 0
        </span>
      </div>

      {/* Slider */}
      <div className="mb-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-300">
            {lang === 'ar'
              ? '9 موظفين راتبهم $10k — حرّك راتب المدير التنفيذي (#10):'
              : '9 employees earn $10k — drag Executive (#10) salary:'}
          </span>
          <span className="font-mono text-sm font-extrabold text-amber-400">
            ${execSalaryK.toLocaleString()}k
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={1000}
          step={10}
          value={execSalaryK}
          onChange={(e) => setExecSalaryK(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
          <span>$10k (Symmetric)</span>
          <span>$100k</span>
          <span>$500k</span>
          <span>$1,000k (Extreme Outlier)</span>
        </div>
      </div>

      {/* Sorted Observations */}
      <div className="mb-4 grid grid-cols-5 gap-1.5 sm:grid-cols-10" dir="ltr">
        {values.map((v, idx) => {
          const isMedianPair = idx === 4 || idx === 5;
          const isOutlier = idx === 9 && execSalaryK > 20;
          const barPct = Math.max(8, Math.round((v / maxVal) * 100));
          return (
            <div
              key={idx}
              className={`flex flex-col items-center rounded-lg border p-2 text-center ${
                isOutlier
                  ? 'border-amber-500/60 bg-amber-500/15'
                  : isMedianPair
                  ? 'border-emerald-500/60 bg-emerald-500/15'
                  : 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="flex h-12 w-full items-end justify-center">
                <div
                  style={{ height: `${barPct}%` }}
                  className={`w-4 rounded-t transition-all ${
                    isOutlier ? 'bg-amber-400' : isMedianPair ? 'bg-emerald-400' : 'bg-cyan-500/70'
                  }`}
                />
              </div>
              <div className="mt-1 font-mono text-[11px] font-bold">${v}k</div>
              <div className="text-[9px] text-slate-400">#{idx + 1}</div>
            </div>
          );
        })}
      </div>

      {/* Live Comparison Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3">
          <div className="text-[11px] font-bold uppercase text-amber-300">
            Mean (Average) — Pulled by Outlier
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-amber-400">
            ${mean.toFixed(1)}k
          </div>
          <p className="mt-1 text-xs text-slate-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {lang === 'ar'
              ? `كل زيادة في المدير سحبت الـ Mean فوق 90% من الفريق! (${execSalaryK > 20 ? 'غير ممثّل للموظف العادي' : 'متوازن'})`
              : `Executive pull lifts Mean above 9 of 10 staff (${execSalaryK > 20 ? 'misleading typical salary' : 'symmetric'}).`}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3">
          <div className="text-[11px] font-bold uppercase text-emerald-300">
            Median (50/50 Middle: #5 & #6)
          </div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-400">
            ${median.toFixed(1)}k
          </div>
          <p className="mt-1 text-xs text-slate-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {lang === 'ar'
              ? 'الـ Median ثابت عند $10k مهما زاد راتب المدير لأنه يعتمد على الترتيب فقط.'
              : 'Median stays locked at $10k because it depends only on rank order, not extreme magnitudes.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. DISPERSION & STABILITY VISUALIZER (Ch. 3 Part 2 & 3)
   ============================================================================ */
export const DaDispersionStabilityVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [slaLimit, setSlaLimit] = useState<number>(12);
  const [stabilityDemo, setStabilityDemo] = useState<'suppliers' | 'stability'>('suppliers');

  const dawson = [9, 10, 10, 10, 10, 10, 11]; // Mean=10, SD=0.58
  const clarkDays = [7, 7, 8, 10, 10, 12, 13, 15, 8]; // sum=90, n=9, Mean=10.0, Range=7-15!

  const stats = (arr: number[]) => {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const variance = arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (arr.length - 1);
    const sd = Math.sqrt(variance);
    const lateCount = arr.filter((d) => d > slaLimit).length;
    return {
      mean: mean.toFixed(1),
      sd: sd.toFixed(2),
      min: Math.min(...arr),
      max: Math.max(...arr),
      latePct: Math.round((lateCount / arr.length) * 100),
      lateCount,
    };
  };

  const sDawson = stats(dawson);
  const sClark = stats(clarkDays);

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar' ? 'محاكاة: التشتت (Dispersion) والاستقرار الإيجابي والسلبي' : 'Interactive: Dispersion Risk & Positive vs. Negative Stability'}
          </span>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setStabilityDemo('suppliers')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              stabilityDemo === 'suppliers' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {lang === 'ar' ? 'مقارنة الموردين (Mean=10)' : 'Equal-Mean Suppliers'}
          </button>
          <button
            type="button"
            onClick={() => setStabilityDemo('stability')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              stabilityDemo === 'stability' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {lang === 'ar' ? 'الاستقرار الإيجابي vs السلبي' : 'Positive vs. Negative Stability'}
          </button>
        </div>
      </div>

      {stabilityDemo === 'suppliers' ? (
        <>
          <div className="mb-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                {lang === 'ar' ? 'حد التأخير المقبول في العقد (SLA Deadline):' : 'Factory SLA Stockout Deadline:'}
              </span>
              <span className="font-mono font-bold text-rose-400">&gt; {slaLimit} days = Late!</span>
            </div>
            <input
              type="range"
              min={10}
              max={15}
              step={1}
              value={slaLimit}
              onChange={(e) => setSlaLimit(Number(e.target.value))}
              className="w-full accent-rose-400"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-2" dir="ltr">
            {[
              { name: 'Supplier Dawson (Tight SD)', data: dawson, st: sDawson, accent: 'emerald' },
              { name: 'Supplier J.C. Clark (Wide SD)', data: clarkDays, st: sClark, accent: 'rose' },
            ].map((sup) => (
              <div
                key={sup.name}
                className={`rounded-xl border p-3.5 ${
                  sup.accent === 'emerald'
                    ? 'border-emerald-500/35 bg-emerald-500/5'
                    : 'border-rose-500/35 bg-rose-500/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{sup.name}</span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Mean = {sup.st.mean}d · SD = {sup.st.sd}d
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {sup.data.map((d, i) => (
                    <span
                      key={i}
                      className={`rounded px-2 py-1 font-mono text-xs font-bold ${
                        d > slaLimit
                          ? 'bg-rose-500/30 text-rose-200 ring-1 ring-rose-500'
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {d}d
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-xs">
                  <span className="text-slate-400">Range: {sup.st.min}–{sup.st.max} days</span>
                  <span
                    className={`font-mono font-bold ${
                      sup.st.lateCount > 0 ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    Late Deliveries: {sup.st.lateCount}/{sup.data.length} ({sup.st.latePct}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="grid gap-3 md:grid-cols-2" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
            <div className="font-mono text-xs font-bold text-emerald-400">Positive Stability</div>
            <div className="mt-1 font-mono text-lg font-extrabold text-white">Mean = 92% · SD = 1.2%</div>
            <p className="mt-1.5 text-xs text-slate-300">
              {lang === 'ar'
                ? 'تشتت قليل (Low SD) + متوسط عالي فوق الهدف (Target 85%) = أداء ممتاز ومتوقع كل أسبوع.'
                : 'Low SD + High Mean above target (85%) = consistently strong, reliable performance.'}
            </p>
          </div>
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4">
            <div className="font-mono text-xs font-bold text-rose-400">Negative Stability</div>
            <div className="mt-1 font-mono text-lg font-extrabold text-white">Mean = 53% · SD = 1.1%</div>
            <p className="mt-1.5 text-xs text-slate-300">
              {lang === 'ar'
                ? 'تشتت قليل (Low SD) لكن متوسط ضعيف تحت الهدف = فشل منتظم ومستقر! الاستقرار لوحده مش دليل كفاءة.'
                : 'Low SD around a poor Mean (below 80% target) = predictably weak performance. Stability alone is NOT quality!'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. SKEWNESS, Z-SCORE & CORRELATION CONFOUNDER VISUALIZER (Ch. 3 Part 4)
   ============================================================================ */
export const DaSkewZscoreCorrVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [includeOutlier, setIncludeOutlier] = useState<boolean>(true);
  const [seasonalSplit, setSeasonalSplit] = useState<boolean>(false);

  const baseOrders = [80, 95, 100, 105, 110, 115, 120];
  const dataset = includeOutlier ? [...baseOrders, 950] : baseOrders;
  const mean = dataset.reduce((a, b) => a + b, 0) / dataset.length;
  const sorted = [...dataset].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  const sd = Math.sqrt(dataset.reduce((a, b) => a + (b - mean) ** 2, 0) / (dataset.length - 1));
  const topZ = (sorted[sorted.length - 1] - mean) / sd;

  return (
    <div className="my-5 rounded-xl border border-indigo-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {lang === 'ar' ? 'محاكاة: الالتواء (Skewness) و Z-Score وفخ الارتباط (Confounder)' : 'Interactive: Skewness, Z-Score & Correlation Confounder Trap'}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Left: Skew & Z-score */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-white">1. Outlier Pull & Z-Score</span>
            <button
              type="button"
              onClick={() => setIncludeOutlier((v) => !v)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                includeOutlier ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {includeOutlier ? 'Outlier ($950) ON' : 'Outlier OFF'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs" dir="ltr">
            <div className="rounded-lg bg-slate-950 p-2">
              <div className="text-[10px] text-slate-400">Mean</div>
              <div className="font-bold text-amber-400">${mean.toFixed(1)}</div>
            </div>
            <div className="rounded-lg bg-slate-950 p-2">
              <div className="text-[10px] text-slate-400">Median</div>
              <div className="font-bold text-emerald-400">${median.toFixed(1)}</div>
            </div>
            <div className="rounded-lg bg-slate-950 p-2">
              <div className="text-[10px] text-slate-400">Max Z-Score</div>
              <div className={`font-bold ${topZ > 2 ? 'text-rose-400' : 'text-cyan-400'}`}>
                +{topZ.toFixed(2)}
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-slate-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {includeOutlier
              ? lang === 'ar'
                ? 'Right-Skewed: القيمة الشاذة ($950) سحبت الـ Mean فوق الـ Median وأعطت Z-Score عالي — افحص السبب (VIP ولا خطأ إدخال) قبل الحذف!'
                : 'Right-Skewed: Mean > Median and high Z-score flags the $950 order for audit (VIP vs. keying error — never delete blindly!).'
              : lang === 'ar'
              ? 'بدون القيمة الشاذة: التوزيع متماثل تقريباً (Mean ≈ Median ≈ $103.6).'
              : 'Without outlier: distribution is nearly symmetric (Mean ≈ Median ≈ $103.6).'}
          </p>
        </div>

        {/* Right: Confounder */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-white">2. Pooled vs. Seasonal r</span>
            <button
              type="button"
              onClick={() => setSeasonalSplit((v) => !v)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                seasonalSplit ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
              }`}
            >
              {seasonalSplit ? 'Split by Season' : 'Pooled (All Months)'}
            </button>
          </div>
          {!seasonalSplit ? (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs">
              <div className="font-mono text-sm font-extrabold text-rose-300">
                Pooled Pearson r = +0.91
              </div>
              <p className="mt-1 text-slate-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {lang === 'ar'
                  ? 'مبيعات الآيس كريم وأعطال التكييف بيزيدوا مع بعض طول السنة — هل الآيس كريم بيبوظ التكييف؟ اضغط Split by Season!'
                  : 'Ice cream sales and AC repairs rise together all year. Does ice cream break ACs? Click Split by Season!'}
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
              <div className="font-mono text-sm font-extrabold text-emerald-300">
                Within Summer r = +0.08 · Within Winter r = +0.04
              </div>
              <p className="mt-1 text-slate-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {lang === 'ar'
                  ? 'لما ثبّتنا الموسم (الحرارة)، الارتباط اختفى تماماً! الحرارة كانت Confounding Variable.'
                  : 'Once you control for season (temperature), the correlation disappears — proving temperature was the Confounding Variable.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. RETAIL KPI DECOMPOSITION TREE VISUALIZER (Ch. 4)
   ============================================================================ */
export const DaKpiTreeVisualizer: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [tx, setTx] = useState<number>(1000);
  const [upt, setUpt] = useState<number>(2.5);
  const [ap, setAp] = useState<number>(120);

  const atv = upt * ap;
  const nsr = atv * tx;
  const baselineNsr = 1000 * 2.5 * 120; // $300,000
  const deltaPct = ((nsr - baselineNsr) / baselineNsr) * 100;
  const inflationTrap = atv > 300 && upt < 2.5;

  return (
    <div className="my-5 rounded-xl border border-emerald-500/30 bg-slate-950/90 p-5 text-slate-100">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
            {lang === 'ar' ? 'شجرة تفكيك المبيعات: NSR = Tx × (UPT × AP)' : 'Interactive KPI Tree: NSR = Tx × ATV (UPT × AP)'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setTx(1000);
            setUpt(1.9);
            setAp(185);
          }}
          className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-300 hover:bg-amber-500/25"
        >
          {lang === 'ar' ? 'جرّب فخ زيادة السعر (UPT نزل!)' : 'Load Price-Inflation Trap'}
        </button>
      </div>

      {/* Output Tree Cards */}
      <div className="mb-4 grid gap-2.5 sm:grid-cols-3" dir="ltr">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-emerald-300">Net Sales Revenue (NSR)</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">
            ${Math.round(nsr).toLocaleString()}
          </div>
          <div className={`font-mono text-[11px] font-bold ${deltaPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {deltaPct >= 0 ? '+' : ''}{deltaPct.toFixed(1)}% vs base
          </div>
        </div>
        <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-cyan-300">Avg Transaction Value (ATV)</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">${atv.toFixed(0)}</div>
          <div className="font-mono text-[11px] text-slate-400">= {upt.toFixed(1)} UPT × ${ap} AP</div>
        </div>
        <div className="rounded-xl border border-indigo-500/35 bg-indigo-500/10 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-indigo-300">Total Units Sold</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">
            {Math.round(tx * upt).toLocaleString()}
          </div>
          <div className="font-mono text-[11px] text-slate-400">{tx.toLocaleString()} Tx × {upt.toFixed(1)}</div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <label className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="mb-1 flex justify-between">
            <span>Transactions (Tx)</span>
            <span className="font-mono font-bold text-cyan-400">{tx}</span>
          </div>
          <input type="range" min={500} max={2000} step={50} value={tx} onChange={(e) => setTx(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="mb-1 flex justify-between">
            <span>Units / Tx (UPT)</span>
            <span className="font-mono font-bold text-emerald-400">{upt.toFixed(1)}</span>
          </div>
          <input type="range" min={1.0} max={5.0} step={0.1} value={upt} onChange={(e) => setUpt(Number(e.target.value))} className="w-full accent-emerald-400" />
        </label>
        <label className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
          <div className="mb-1 flex justify-between">
            <span>Avg Unit Price (AP)</span>
            <span className="font-mono font-bold text-amber-400">${ap}</span>
          </div>
          <input type="range" min={60} max={250} step={5} value={ap} onChange={(e) => setAp(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      {inflationTrap && (
        <div
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>
            {lang === 'ar'
              ? 'فخ تحليل: الـ ATV زاد لكن الـ UPT قل! العملاء بيشتروا قطع أقل بأسعار أعلى (Price Inflation)، مش سلة أكبر.'
              : 'Diagnostic trap: ATV rose while UPT dropped! Customers are buying fewer items at higher prices (price inflation), not larger baskets.'}
          </span>
        </div>
      )}
    </div>
  );
};
