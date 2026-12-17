import React, { useState } from 'react';
import {
  ArrowDown,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { Lang } from '../../types';
import { RichText } from '../RichText';

interface Props {
  lang: Lang;
}

/* ==================== 1. LOTUS STAR SCHEMA & FILTER FLOW SIMULATOR ==================== */
export const LotusStarSchemaVisualizer: React.FC<Props> = ({ lang }) => {
  const [mode, setMode] = useState<'downstream' | 'blocked' | 'bidirectional'>('downstream');

  const scenarios = {
    downstream: {
      badge: { en: 'Valid Downstream Filter (1 → *)', ar: 'فلتر سليم لأسفل (1 → *)' },
      status: 'ok' as const,
      clothing: 'EGP 10,959,159',
      electronics: 'EGP 34,391,820',
      total: 'EGP 45,350,979',
      measure: 'SUM(Fact_Order_Details[line_total_revenue])',
      explanation: {
        en: '`Dim_Products[category]` filters `Fact_Order_Details` **downstream** along the `1:*` single-direction relationship. Clothing (10.96M) + Electronics (34.39M) = **EGP 45.35M** exact!',
        ar: 'جدول `Dim_Products[category]` بيفلتر `Fact_Order_Details` في الاتجاه الطبيعي **لأسفل** (`1:*`). الملابس (10.96M) + الإلكترونيات (34.39M) = **45.35M جنيه** بالظبط!',
      },
    },
    blocked: {
      badge: { en: 'Upstream Blocked Trap (Repeats Total!)', ar: 'فخ الفلتر الممنوع لأعلى (تكرار الإجمالي!)' },
      status: 'warn' as const,
      clothing: 'EGP 45,350,979 ❌',
      electronics: 'EGP 45,350,979 ❌',
      total: 'EGP 45,350,979',
      measure: 'SUM(Fact_Orders[total_revenue])',
      explanation: {
        en: 'Filters CANNOT travel **upstream** from `Fact_Order_Details` (`*`) back to `Fact_Orders` (`1`). So slicing `Fact_Orders[total_revenue]` by Category repeats the unfiltered grand total **45,350,979** on every row!',
        ar: 'الفلاتر لا يمكنها الصعود **لأعلى** من `Fact_Order_Details` (`*`) إلى `Fact_Orders` (`1`). النتيجة إن كل صف بيكرر الإجمالي الكلي **45,350,979** بدون أي تصفية!',
      },
    },
    bidirectional: {
      badge: { en: 'Bi-Directional Trap (Double Counting!)', ar: 'فخ الفلتر ثنائي الاتجاه (احتساب مزدوج!)' },
      status: 'danger' as const,
      clothing: 'EGP 37,210,000 ⚠️',
      electronics: 'EGP 36,340,000 ⚠️',
      total: 'EGP 45,350,979 (Sum = 73.55M!)',
      measure: 'SUM(Fact_Orders[total_revenue]) with Both-way filter',
      explanation: {
        en: 'Enabling **Both** directions lets Category filter `Fact_Orders`, BUT **1,888 orders contain BOTH Clothing and Electronics**! Each mixed order gets counted in full under BOTH categories, inflating the parts far above the real 45.35M total!',
        ar: 'تفعيل الاتجاهين (`Both`) بيخلي الكاتيجوري يفلتر `Fact_Orders`، لكن فيه **1,888 طلب فيهم ملابس وإلكترونيات معاً**! فكل طلب مشترك بيتحسب بالكامل مرتين وتلاقي مجموع الصفوف 73.55M أكبر بكتير من الإجمالي الحقيقي 45.35M!',
      },
    },
  };

  const cur = scenarios[mode];

  return (
    <div className="my-5 rounded-2xl border border-indigo-500/30 bg-slate-950 p-5 text-slate-100">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">
          <Database className="h-4 w-4" />
          {lang === 'ar' ? 'محاكي تدفق الفلاتر — نموذج لوتس مصر' : 'Lotus Egypt Star Schema & Filter Flow Simulator'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['downstream', 'blocked', 'bidirectional'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                mode === m ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {scenarios[m].badge[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Schema Flow Diagram */}
      <div className="mb-4 grid gap-3 md:grid-cols-3" dir="ltr">
        <div className="rounded-xl border border-cyan-500/40 bg-cyan-950/30 p-3 text-center">
          <div className="font-mono text-xs font-bold text-cyan-300">Dim_Products (1)</div>
          <div className="mt-1 text-[11px] text-slate-400">Slicer: category</div>
          <div className="mt-2 flex justify-center">
            <ArrowDown className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="text-[10px] font-mono text-emerald-400">1:* Single Active</div>
        </div>

        <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/30 p-3 text-center">
          <div className="font-mono text-xs font-bold text-indigo-300">Fact_Order_Details (*)</div>
          <div className="mt-1 text-[11px] text-slate-400">25,099 rows · line_total_revenue</div>
          <div className="mt-2 font-mono text-[10px]">
            {mode === 'downstream' && <span className="text-emerald-400">✅ Filtered cleanly here</span>}
            {mode === 'blocked' && <span className="text-amber-400">⛔ Blocked going UP to Fact_Orders</span>}
            {mode === 'bidirectional' && <span className="text-rose-400">⚠️ Both-way pushes 1,888 mixed orders!</span>}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 text-center ${
            mode === 'downstream'
              ? 'border-slate-700 bg-slate-900/60'
              : mode === 'blocked'
              ? 'border-amber-500/50 bg-amber-950/25'
              : 'border-rose-500/50 bg-rose-950/25'
          }`}
        >
          <div className="font-mono text-xs font-bold text-slate-200">Fact_Orders (1)</div>
          <div className="mt-1 text-[11px] text-slate-400">12,000 rows · total_revenue</div>
          <div className="mt-2 font-mono text-[10px] text-slate-400">
            {mode === 'downstream' ? 'Not needed for category split' : 'Target of buggy measure'}
          </div>
        </div>
      </div>

      {/* Live Output Matrix */}
      <div className="mb-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/80" dir="ltr">
        <div className="border-b border-slate-800 bg-slate-900 px-3.5 py-2 font-mono text-[11px] text-cyan-300">
          Measure: {cur.measure}
        </div>
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Result in Power BI Visual</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-800/60">
              <td className="px-4 py-2 text-slate-200">Clothing</td>
              <td className="px-4 py-2 font-bold text-white">{cur.clothing}</td>
            </tr>
            <tr className="border-b border-slate-800/60">
              <td className="px-4 py-2 text-slate-200">Electronics</td>
              <td className="px-4 py-2 font-bold text-white">{cur.electronics}</td>
            </tr>
            <tr className="bg-slate-800/40">
              <td className="px-4 py-2 font-bold text-cyan-300">Total</td>
              <td className="px-4 py-2 font-bold text-cyan-300">{cur.total}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
          cur.status === 'ok'
            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
            : cur.status === 'warn'
            ? 'border-amber-500/30 bg-amber-500/10 text-amber-100'
            : 'border-rose-500/30 bg-rose-500/10 text-rose-100'
        } ${lang === 'ar' ? 'font-arabic text-right' : 'text-left'}`}
      >
        {cur.status === 'ok' ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        ) : (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        )}
        <RichText text={cur.explanation[lang]} lang={lang} />
      </div>
    </div>
  );
};

/* ==================== 2. POWER QUERY APPLIED STEPS INSPECTOR ==================== */
const PQ_STEPS = [
  {
    name: '1. Raw Import (dim_customers.csv)',
    rows: '3,050 rows',
    issues: '50 duplicate IDs · 6 gender variants · 315 mixed birth_date · 12.5% empty email',
    mCode: 'Source = Csv.Document(File.Contents(FolderPath & "dim_customers.csv"))',
    note: {
      en: 'Column Quality & Profile only scan the **first 1,000 rows** by default! Switch the status bar to *Column profiling based on entire data set* before trusting row-level quality metrics.',
      ar: 'ميزة Column Quality بتفحص **أول 1,000 صف فقط** افتراضياً! لازم تغيّرها لـ *entire data set* من الشريط السفلي عشان الأرقام تكون دقيقة.',
    },
  },
  {
    name: '2. Remove Duplicates on customer_id',
    rows: '3,000 rows',
    issues: 'PK check passed: Distinct (3,000) == Unique (3,000)',
    mCode: 'Table.Distinct(Source, {"customer_id"})',
    note: {
      en: 'Removing the 50 duplicate `customer_id` rows turns `dim_customers` into a valid Dimension table with a clean Primary Key (`Distinct == Unique`).',
      ar: 'حذف الـ 50 صف المكرر بيخلي `dim_customers` جدول أبعاد سليم ومفتاحه الأساسي (`customer_id`) فريد 100% (`Distinct == Unique`).',
    },
  },
  {
    name: '3. Capitalize Each Word (gender)',
    rows: '3,000 rows',
    issues: '6 messy values ("male", "MALE", "Male", "female"...) → 2 clean values',
    mCode: 'Table.TransformColumns(Prev, {{"gender", Text.Proper, type text}})',
    note: {
      en: 'Power Query M is **case-sensitive**! Fixing `gender` BEFORE adding a Conditional Column prevents the classic Section 2 bug where `[gender] = "male"` misses `"Male"` and sends every row to Else!',
      ar: 'لغة M حساسة لحالة الحروف (**case-sensitive**)! تنظيف `gender` الأول بيمنع غلطة Section 2 المشهورة لما الشرط `"male"` مبيطابقش `"Male"`!',
    },
  },
  {
    name: '4. Change Type Using Locale (birth_date)',
    rows: '3,000 rows (0 errors!)',
    issues: 'Fixes 315 errors from mixed 1981-05-01 and 28/12/1995 (dd/mm/yyyy)',
    mCode: 'Table.TransformColumnTypes(Prev, {{"birth_date", type date}}, "en-GB")',
    note: {
      en: 'A plain Change Type to Date assumes US `mm/dd/yyyy` and throws **315 errors** on `28/12/1995`. Using **Locale (English - UK)** parses both formats cleanly!',
      ar: 'التحويل العادي لـ Date بيفترض الصيغة الأمريكية `mm/dd/yyyy` فبيطلع **315 خطأ** عند `28/12/1995`. استخدام **Using Locale (en-GB)** بيحلها بدون أخطاء!',
    },
  },
  {
    name: '5. Keep Nulls in Fact_Orders[employee_id] & Uncheck Enable Load',
    rows: '12,000 Fact_Orders (Staging hidden)',
    issues: 'Preserves 632 online/null-employee orders (EGP 2.42M) · Keeps staging queries out of the model',
    mCode: 'Fact_Orders = Table.Combine({fact_orders_2022_2023, fact_orders_2024})',
    note: {
      en: 'NEVER delete the 5.3% null `employee_id` rows — they represent **632 real orders worth EGP 2.42M**! And ALWAYS untick **Enable load** on staging queries after Append to avoid loading unnecessary copies.',
      ar: 'إوعى تمسح صفوف `employee_id` الفاضية (5.3%) لأنها **632 طلب حقيقي بقيمة 2.42 مليون جنيه**! ولازم تشيل علامة **Enable load** من الجداول المرحلية بعد الـ Append عشان متحمّلش نسخ زيادة من البيانات.',
    },
  },
];

export const LotusPqPipelineVisualizer: React.FC<Props> = ({ lang }) => {
  const [idx, setIdx] = useState(0);
  const step = PQ_STEPS[idx];

  return (
    <div className="my-5 rounded-2xl border border-cyan-500/30 bg-slate-950 p-5 text-slate-100">
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
          <Layers className="h-4 w-4" />
          {lang === 'ar' ? 'مختبر خطوات Power Query المطبّقة (Lotus ETL)' : 'Lotus Power Query Applied Steps Lab'}
        </span>
        <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
          Step {idx + 1} / {PQ_STEPS.length}
        </span>
      </div>

      {/* Step Pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {PQ_STEPS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              i === idx
                ? 'bg-cyan-500 text-slate-950'
                : i < idx
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            #{i + 1}
          </button>
        ))}
      </div>

      <div className="mb-3 grid gap-3 sm:grid-cols-2" dir="ltr">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="text-[11px] uppercase text-slate-400">Applied Step</div>
          <div className="mt-0.5 font-mono text-sm font-bold text-white">{step.name}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="text-[11px] uppercase text-slate-400">Table State & Profiling</div>
          <div className="mt-0.5 font-mono text-xs font-semibold text-emerald-300">{step.rows}</div>
          <div className="mt-0.5 text-[11px] text-slate-400">{step.issues}</div>
        </div>
      </div>

      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-cyan-300" dir="ltr">
        {step.mCode}
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm text-slate-200 ${
          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <RichText text={step.note[lang]} lang={lang} />
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          {lang === 'ar' ? 'السابق' : 'Prev'}
        </button>
        <button
          type="button"
          disabled={idx === PQ_STEPS.length - 1}
          onClick={() => setIdx((i) => Math.min(PQ_STEPS.length - 1, i + 1))}
          className="inline-flex items-center gap-1 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 disabled:opacity-40"
        >
          {lang === 'ar' ? 'التالي' : 'Next'}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

/* ==================== 3. KPI & DATA STORYTELLING LAB ==================== */
export const LotusKpiStoryVisualizer: React.FC<Props> = ({ lang }) => {
  const [view, setView] = useState<'story' | 'cluttered'>('story');

  return (
    <div className="my-5 rounded-2xl border border-emerald-500/30 bg-slate-950 p-5 text-slate-100">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
          <BarChart3 className="h-4 w-4" />
          {lang === 'ar' ? 'مختبر مؤشرات الأداء وسرد القصة — لوتس مصر' : 'Lotus KPI & Data Storytelling Lab'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView('story')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              view === 'story' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {lang === 'ar' ? 'لوحة سرد قصة تنفيذية (صح)' : 'Executive Story View (Good)'}
          </button>
          <button
            type="button"
            onClick={() => setView('cluttered')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              view === 'cluttered' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {lang === 'ar' ? 'عرض مزدحم ومضلّل (غلط)' : 'Cluttered / Misleading View (Bad)'}
          </button>
        </div>
      </div>

      {view === 'story' ? (
        <div className="space-y-4">
          {/* Executive KPI Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" dir="ltr">
            {[
              { label: 'Total Revenue', val: 'EGP 45.35M', sub: '2024 YoY: +7.3%', color: 'text-cyan-400' },
              { label: 'Total Profit', val: 'EGP 9.70M', sub: '21.4% Margin', color: 'text-emerald-400' },
              { label: 'Total Orders', val: '12,000', sub: 'AOV: EGP 3,779', color: 'text-indigo-400' },
              { label: 'Return Rate', val: '8.8%', sub: 'Avg 7.2 days', color: 'text-amber-400' },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
                <div className="text-[11px] text-slate-400">{k.label}</div>
                <div className={`mt-1 font-mono text-base font-extrabold ${k.color}`}>{k.val}</div>
                <div className="text-[10px] text-slate-400">{k.sub}</div>
              </div>
            ))}
          </div>

          {/* The Category Paradox Bar Comparison */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4" dir="ltr">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-white">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>Headline Story: Electronics Drives 75.8% of Revenue, but Clothing Drives the Margin (47.4%)!</span>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span>Electronics — Revenue Share (75.8%) · Profit Margin (13.1%)</span>
                  <span className="font-mono text-cyan-300">EGP 34.39M</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[75.8%] rounded-full bg-cyan-500" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between">
                  <span>Clothing — Revenue Share (24.2%) · Profit Margin (47.4%)</span>
                  <span className="font-mono text-emerald-300">EGP 10.96M</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[24.2%] rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-100"
          >
            <RichText
              text={
                lang === 'ar'
                  ? 'قصة واضحة لمتخذ القرار: بعد انخفاض **4.8%- في 2023**، حققت لوتس تعافياً **+7.3% في 2024**. ورغم أن الإلكترونيات تجلب 75.8% من الإيرادات، إلا أن هامش ربحها 13.1% فقط مقارنة بـ **47.4% للملابس** — يعني التوسع في الملابس يضاعف الربحية!'
                  : 'Clear Executive Story: After a **-4.8% dip in 2023**, Lotus recovered **+7.3% in 2024**. While Electronics drives 75.8% of top-line revenue, Clothing delivers **47.4% profit margin** vs 13.1% — expanding Clothing disproportionately lifts net profit!'
              }
              lang={lang}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-rose-500/40 bg-rose-950/20 p-4 text-xs text-rose-200">
            <div className="mb-2 font-bold text-rose-400">
              {lang === 'ar' ? 'أخطاء التصميم التي تقتل القصة:' : 'Anti-Patterns That Break Data Storytelling:'}
            </div>
            <ul className="list-disc space-y-1.5 pl-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <li>
                {lang === 'ar'
                  ? 'وضع 15 فرعاً في رسم دائري (Pie/Donut) بدلاً من شرائط مرتبة تنازلياً — الحد الأقصى للدائري 3–5 فئات فقط!'
                  : 'Putting all 15 stores in a Donut Chart instead of a descending Bar Chart (Donuts max out at 3–5 slices!).'}
              </li>
              <li>
                {lang === 'ar'
                  ? 'بدء محور الرسم الشريطي من 3 مليون بدلاً من الصفر — يبالغ بصرياً في الفرق بين الفروع.'
                  : 'Truncating the Bar Chart Y-axis at 3M instead of 0 — visually exaggerates differences between stores.'}
              </li>
              <li>
                {lang === 'ar'
                  ? 'ترتيب شهور السنة أبجدياً (April, August, December...) بسبب نسيان Sort by Column على month_name.'
                  : 'Sorting months alphabetically (April, August, December...) by forgetting Sort by Column (`month_name` by `month`).'}
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
