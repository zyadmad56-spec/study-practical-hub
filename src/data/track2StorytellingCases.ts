import { StorytellingCase } from '../types';

export const TRACK2_STORYTELLING_CASES: StorytellingCase[] = [
  /* ===================== 1. WEB ANALYTICS KPI — MOBILE PARADOX (GROUP 5 CORE) ===================== */
  {
    id: 't2-story-1',
    moduleId: 'da-storytelling',
    sourceDeck: 'Nile Page 5 · Web Analytics KPI (Group 5)',
    audience: 'executive',
    title: {
      en: 'The Mobile Paradox: 57.4% of Traffic, 1.16% Conversion',
      ar: 'مفارقة الموبايل (جروب 5): 57.4% من الترافيك وتحويل 1.16% فقط!',
    },
    rawSituation: {
      en: 'In Nile Retail Group’s cleaned `FactWebsiteTraffic` (383,496 sessions across 2015–2026), Mobile generates **220,064 sessions** (`57.4%`), Desktop generates **135,670 sessions** (`35.4%`), and Tablet generates **27,762 sessions** (`7.2%`). Mobile Bounce Rate is **45.5%** with **1.16%** conversion, while Desktop converts at **2.72%** (`35.0%` bounce) and Tablet at **3.20%**. The VP of Marketing wants to double Mobile ad spend next month to grow sales.',
      ar: 'في بيانات `FactWebsiteTraffic` النظيفة لمشروع Nile (`383,496` جلسة)، الموبايل يجلب **220,064 جلسة** (`57.4%`) بـ Bounce Rate **45.5%** وتحويل **1.16%**، بينما Desktop (`135,670` جلسة) بيحوّل **2.72%** و Tablet **3.20%**. نائب رئيس التسويق عايز يضاعف ميزانية إعلانات الموبايل الشهر الجاي!',
    },
    rawKpiSnapshot: [
      { label: 'Mobile Sessions', value: '220,064 (57.4%)', note: { en: '2,552 conversions', ar: '2,552 عملية تحويل' } },
      { label: 'Desktop Sessions', value: '135,670 (35.4%)', note: { en: '3,689 conversions', ar: '3,689 عملية تحويل' } },
      { label: 'Mobile Bounce / Conv', value: '45.5% / 1.16%', note: { en: 'vs. Desktop 35.0% / 2.72%', ar: 'مقابل Desktop 35.0% / 2.72%' } },
    ],
    kpiSnapshot: [
      { label: 'Mobile Gap', value: '-1.56 pp Conv', note: { en: 'Less than half Desktop conversion!', ar: 'أقل من نصف تحويل Desktop!' } },
      { label: '+0.5% Mobile Lift', value: '~1,100 Orders', note: { en: 'At ZERO extra ad spend', ar: 'بدون دولار إعلانات إضافي' } },
      { label: 'Clean Overall Conv', value: '1.86% (M43)', note: { en: '7,130 / 383,496 sessions', ar: '7,130 من 383,496 جلسة' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Mobile brings almost 60% of our traffic—why shouldn’t we double Mobile ad spend tomorrow, or just stop targeting Mobile altogether?"',
      ar: 'د. شادي بيسألك: "الموبايل جايب تقريباً 60% من الزيارات — ليه ما نضاعفش إعلانات الموبايل بكرة، أو نوقفه خالص عشان نرفع التحويل لـ 2.72%؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Show me on Page 5 how you’d find WHICH mobile pages are leaking first—and confirm your Bounce Rate isn’t distorted by bots!"',
      ar: 'سؤال متابعة من د. شادي: "وريني على صفحة 5 إزاي هتحدد أنهي صفحات موبايل بالظبط اللي فيها التسريب — وأثبتلي إن الـ Bounce Rate مش مضروب بسبب الـ Bots!"',
    },
    followUpModelAnswer:
      'I would cross-filter Page 5 to Device = Mobile, sort the Landing Page table by Bounce Rate and Conversion Rate to isolate the worst mobile entry pages, and verify that DQ-W01 (3 bot rows totaling 700,502 fake sessions) and DQ-W05 (4,200 mixed BounceFlag booleans) were cleaned in Power Query so our 45.5% figure reflects real human sessions.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Rejected BOTH extremes (blind spend increase AND cutting Mobile) using funnel intuition.', ar: 'رفضت الطرفين (لا نضاعف الصرف ولا نقطع الموبايل) بفهم واضح للـ Funnel.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Recommended fixing Mobile landing speed/UX/checkout BEFORE scaling ad budget.', ar: 'قدمت قرار عملي: إصلاح سرعة وتجربة صفحات الموبايل والـ Checkout قبل زيادة الصرف.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited real Nile seed-42 numbers (57.4% share, 45.5% bounce, 1.16% vs 2.72% conv).', ar: 'استشهدت بأرقام Nile الحقيقية (57.4% حصة، 45.5% ارتداد، 1.16% مقابل 2.72%).' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Confirmed DQ-W01 bot exclusion and session-weighted M42/M43 formulas.', ar: 'أكدت استبعاد Bots (`DQ-W01`) واستخدام معادلات `M42`/`M43` الموزونة بالجلسات.' } },
    ],
    checklistPrompts: [
      { en: 'Pause the Mobile ad-spend hike without cutting Mobile traffic.', ar: 'أوقف زيادة إعلانات الموبايل بدون إلغاء قناة الموبايل.' },
      { en: 'Contrast Mobile (45.5% bounce, 1.16% conv) vs. Desktop (35.0% bounce, 2.72% conv).', ar: 'قارن الموبايل (45.5% ارتداد، 1.16% تحويل) مع Desktop (35.0% و 2.72%).' },
      { en: 'Pinpoint top leaking Mobile Landing Pages before approving more spend.', ar: 'حدد أسوأ Landing Pages على الموبايل الأول قبل أي صرف إضافي.' },
    ],
    recommendedVisuals: {
      en: 'Page 5 Device Donut + Conversion Funnel + Landing Page matrix cross-filtered by `Device = Mobile`.',
      ar: 'صفحة 5: Device Donut مع Conversion Funnel وجدول Landing Pages مفلتر على `Mobile`.',
    },
    recommendedAction: {
      en: 'Hold the Mobile budget increase; prioritize mobile landing-page speed and checkout UX fixes on the highest-bounce landing pages to lift conversion toward Desktop’s 2.72%.',
      ar: 'أوقف زيادة ميزانية الموبايل مؤقتاً، واصلح سرعة صفحات الهبوط وتجربة الدفع على الموبايل لرفع التحويل ناحية 2.72%.',
    },
    modelExecutiveScript:
      'I recommend holding the Mobile ad-spend increase until we fix mobile conversion friction. Mobile already brings 57.4% of our clean traffic (220,064 sessions), yet suffers a 45.5% bounce rate and 1.16% conversion—less than half Desktop’s 2.72%. Pouring more budget into a leaky mobile funnel burns cash, while cutting Mobile would throw away 2,552 real conversions. Our first step is auditing the highest-bounce Mobile landing pages on Page 5 and fixing checkout UX; lifting Mobile conversion by just half a point unlocks ~1,100 extra conversions at zero added ad spend.',
    shadyDefenseFeedback: [
      { en: 'Notice the direct decision in sentence 1: "Hold the Mobile ad-spend increase"—executives hear the verdict before any technical jargon.', ar: 'لاحظ إن القرار واضح من أول جملة: أوقف زيادة الصرف الأول — المدير يسمع القرار قبل التفاصيل الفنية.' },
      { en: 'Connecting UX optimization back to zero-extra-CAC conversions ties Group 5’s Web KPIs straight to Nile’s negative Marketing ROI (-35.3%).', ar: 'ربط تحسين تجربة الموبايل بزيادة التحويل بدون إعلانات إضافية يربط لوحة جروب 5 مباشرة بحل مشكلة Marketing ROI السالب.' },
    ],
  },

  /* ===================== 2. WEB ANALYTICS KPI — BOT SPIKES & MIXED BOOLEANS ===================== */
  {
    id: 't2-story-2',
    moduleId: 'da-power-query',
    sourceDeck: 'Nile Page 5 · DQ-W01 & DQ-W05 (Group 5)',
    audience: 'analyst',
    title: {
      en: 'Phantom Traffic Surge: 1.08M Raw Sessions vs. 383k Clean',
      ar: 'قفزة الترافيك الوهمية: 1.08 مليون جلسة خام مقابل 383 ألف نظيفة',
    },
    rawSituation: {
      en: 'A junior analyst loads `Raw_WebsiteTraffic.csv` directly into Power BI without cleaning and announces: "Website traffic hit **1,083,421 sessions** and Bounce Rate fell to **35.0%**!" Your Power Query audit flags `DQ-W01` (3 rows with >5,000 sessions each, summing to **700,502**), `DQ-W05` (**4,200** rows mixing `Y/N/TRUE/1/0`), and `DQ-W02` (**13** rows where `PageViews < Sessions`).',
      ar: 'محلل مبتدئ حمّل `Raw_WebsiteTraffic.csv` مباشرة بدون تنظيف وقال: "الجلسات وصلت **1,083,421** ومعدل الارتداد نزل لـ **35.0%**!" فحصك في Power Query كشف `DQ-W01` (3 صفوف بـ 700,502 جلسة)، و `DQ-W05` (4,200 صف Boolean مختلط)، و `DQ-W02` (13 صف `PageViews < Sessions`).',
    },
    rawKpiSnapshot: [
      { label: 'Raw Sessions Sum', value: '1,083,421', note: { en: '3 rows alone = 700,502!', ar: '3 صفوف لوحدهم = 700,502!' } },
      { label: 'Raw Bounce ("1" only)', value: '35.0%', note: { en: '4,200 rows use Y/TRUE/N', ar: '4,200 صف فيهم Y/TRUE/N' } },
      { label: 'PV < Sessions Rows', value: '13 rows', note: { en: 'DQ-W02 tracking errors', ar: 'أخطاء تتبع DQ-W02' } },
    ],
    kpiSnapshot: [
      { label: 'Clean Sessions (M41)', value: '383,496', note: { en: 'After excluding 3 bot rows', ar: 'بعد استبعاد 3 صفوف Bots' } },
      { label: 'Clean Bounce (M42)', value: '41.0%', note: { en: 'All Y/TRUE/1 normalized', ar: 'بعد توحيد كل الـ Booleans' } },
      { label: 'Clean Pages/Session', value: '3.62', note: { en: '1,386,572 / 383,496', ar: '1,386,572 / 383,496' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "How do you prove those 3 huge traffic days aren’t just Black Friday sales spikes that you blindly deleted?"',
      ar: 'د. شادي بيسألك: "إيه دليلك إن الـ 3 أيام الضخمين دول Bots فعلاً مش مجرد مبيعات Black Friday وإنت مسحتهم عمياني؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "And why did your teammate’s Bounce Rate look 6 points BETTER on the raw data?"',
      ar: 'سؤال متابعة: "وليه معدل الارتداد عند زميلك على الداتا الخام كان باين أحسن بـ 6 نقاط؟"',
    },
    followUpModelAnswer:
      'Because DQ-W05 stores bounces across 4,200 rows as text variants ("Y", "TRUE") alongside "1". Filtering only BounceFlag = "1" missed every "Y" and "TRUE" bounce, artificially dropping Bounce Rate from 41.0% to 35.0%.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Distinguished real seasonal peaks (confirmed by matching Orders/Conversions) from bot spikes (zero matching sales lift).', ar: 'فرّقت بين موسمية حقيقية (معاها زيادة أوردرات) وبين Bot Spike (جلسات ضخمة بدون تحويل مطابق).' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Explained how 2.8× phantom traffic corrupts Conversion Rate and misleads marketing spend.', ar: 'وضحت إزاي الترافيك الوهمي بيبوظ Conversion Rate ويضلل قرارات التسويق.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Named `DQ-W01` (daily IQR, 700,502 sessions), `DQ-W05` (4,200 mixed booleans), and `DQ-W02` (13 rows).', ar: 'ذكرت `DQ-W01` و `DQ-W05` و `DQ-W02` بالأرقام الدقيقة.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Verified with before/after validation and noted Column Profiling must use "Entire data set".', ar: 'أثبتت بـ Validation قبل وبعد وذكرت تحويل Column Profiling لـ Entire data set.' } },
    ],
    checklistPrompts: [
      { en: 'Cross-check spike dates against `FactSales` orders & `ConversionFlag` to prove bot origin.', ar: 'طابق تواريخ القفزة مع أوردرات `FactSales` لإثبات إنها Bots مش Black Friday.' },
      { en: 'Explain `DQ-W05` mixed Boolean normalization (`35.0%` raw → `41.0%` clean).', ar: 'اشرح توحيد `DQ-W05` اللي صحح الارتداد من `35.0%` لـ `41.0%`.' },
      { en: 'Cite clean Page 5 numbers (`383,496` sessions, `3.62` pages/session).', ar: 'اذكر أرقام صفحة 5 النظيفة (`383,496` جلسة و `3.62` صفحة/جلسة).' },
    ],
    recommendedVisuals: {
      en: 'Before/After DQ Validation card + Page 5 Sessions Area Chart showing smooth seasonal trend without the 3 bot spikes.',
      ar: 'جدول Validation قبل/بعد مع Area Chart للجلسات في صفحة 5 بدون الـ 3 قفزات الشاذة.',
    },
    recommendedAction: {
      en: 'Quarantine the 3 bot-spike rows (`DQ-W01`), standardize `BounceFlag` (`DQ-W05`) and `DeviceType` (`DQ-W03`/`W04`) in Power Query, and validate clean totals (`383,496` sessions, `41.0%` bounce).',
      ar: 'اعزل الـ 3 صفوف الشاذة (`DQ-W01`)، وحّد `BounceFlag` (`DQ-W05`) و `DeviceType` في Power Query، وتحقق من الأرقام النظيفة.',
    },
    modelExecutiveScript:
      'We did not delete those 3 rows blindly—we cross-checked their dates against FactSales orders and daily IQR fences. A real November peak raises both sessions and completed orders together, whereas those 3 rows injected 700,502 sessions (~2.8x our entire 12-year clean traffic) with no matching order surge, confirming bot traffic (DQ-W01). Meanwhile, the raw 35.0% bounce rate was a formatting bug (DQ-W05): 4,200 rows used "Y" or "TRUE" instead of "1". After normalizing booleans and isolating bots in Power Query, clean traffic is 383,496 sessions with a true 41.0% bounce rate.',
    shadyDefenseFeedback: [
      { en: 'Dr. Shady loves when you prove an outlier is a bot by cross-checking another Fact table (`FactSales`) rather than saying "IQR said delete it."', ar: 'د. شادي بيحترم جداً إثباتك إن القيمة الشاذة Bot عن طريق مطابقتها مع جدول تاني (`FactSales`) مش حذف أعمى بالـ IQR.' },
    ],
  },

  /* ===================== 3. WEB ANALYTICS KPI — WEIGHTED VS UNWEIGHTED BOUNCE ===================== */
  {
    id: 't2-story-3',
    moduleId: 'da-dax-kpis',
    sourceDeck: 'Nile Page 5 · M42 Weighted Bounce (Group 5)',
    audience: 'analyst',
    title: {
      en: 'Weighted vs. Unweighted Bounce Rate Across Devices',
      ar: 'فخ معدل الارتداد الموزون بالجلسات (M42) مقابل المتوسط البسيط',
    },
    rawSituation: {
      en: 'During a dry run, a teammate builds Page 5’s Bounce Rate card using `AVERAGE(FactWebsiteTraffic[BounceFlag])`. Dr. Shady tests the formula with two devices: **Device A has 10 sessions (80% bounce)** and **Device B has 10,000 sessions (20% bounce)**.',
      ar: 'أثناء البروفة، زميلك حسب كارت Bounce Rate بـ `AVERAGE(FactWebsiteTraffic[BounceFlag])`. د. شادي اختبره بجهازين: **جهاز A عليه 10 جلسات (80% ارتداد)** و **جهاز B عليه 10,000 جلسة (20% ارتداد)**.',
    },
    rawKpiSnapshot: [
      { label: 'Device A', value: '10 sessions', note: { en: '80% bounced (8 sessions)', ar: '80% ارتداد (8 جلسات)' } },
      { label: 'Device B', value: '10,000 sessions', note: { en: '20% bounced (2,000 sessions)', ar: '20% ارتداد (2,000 جلسة)' } },
      { label: 'Fact Grain', value: '14,000 rows', note: { en: 'Each row = batch of sessions', ar: 'كل صف = مجموعة جلسات' } },
    ],
    kpiSnapshot: [
      { label: 'Naive AVERAGE (Wrong)', value: '50.00%', note: { en: '(80% + 20%) / 2 ignores volume!', ar: 'يتجاهل حجم الجلسات!' } },
      { label: 'Weighted M42 (Right)', value: '20.06%', note: { en: '(8 + 2,000) / 10,010', ar: '2,008 / 10,010' } },
      { label: 'Nile Seed-42 M42', value: '41.0%', note: { en: 'vs. unweighted 40.5%', ar: 'مقابل غير الموزون 40.5%' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "One device has 10 sessions and another has 10,000. How do you compute the overall Bounce Rate in DAX, and what happens when I click Mobile on your Device slicer?"',
      ar: 'د. شادي بيسألك: "جهاز عليه 10 جلسات وتاني عليه 10,000 — تحسب إزاي الـ Bounce Rate الكلي في DAX، وإيه اللي يحصل لما أضغط Mobile في السلايسر؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Why did you use `SUM(Sessions)` inside `M42` instead of `COUNTROWS`?"',
      ar: 'سؤال متابعة: "وليه استخدمت `SUM(Sessions)` جوه `M42` بدل `COUNTROWS`؟"',
    },
    followUpModelAnswer:
      'Because FactWebsiteTraffic is stored at aggregated session-batch grain (14,000 rows representing 383,496 sessions). Using COUNTROWS counts rows (14,000) instead of sessions (383,496) and gives every row equal weight even if one row represents 50 sessions and another represents 2.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Explained why averaging pre-computed percentages ignores volume weights (50% vs. 20.06%).', ar: 'شرحت ليه متوسط النسب بيتجاهل الوزن الحجمي (50% مقابل 20.06%).' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Explained the manager error: false 50% panic vs. true 20.06% performance.', ar: 'بيّنت خطأ القرار الإداري لو عرضنا 50% بدل 20.06%.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Stated exact M42 DAX: `DIVIDE(CALCULATE(SUM(Sessions), BounceFlag = 1), [Total Sessions])`.', ar: 'كتبت/ذكرت معادلة M42 بدقة واستخدام `DIVIDE` و `SUM(Sessions)`.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Verified dynamic filter context: clicking Mobile recalculates `M42` dynamically to 45.5%.', ar: 'أكدت إن Measure بيتحدث ديناميكياً لما نضغط Mobile ويطلع 45.5%.' } },
    ],
    checklistPrompts: [
      { en: 'Compute `(8 + 2,000) / 10,010 = 20.06%` vs. wrong `50%`.', ar: 'احسب `20.06%` مقابل المتوسط الغلط `50%`.' },
      { en: 'Cite `FactWebsiteTraffic` grain (`SUM(Sessions)` = 383,496, not `COUNTROWS`).', ar: 'وضّح إن كل صف في `FactWebsiteTraffic` مجموعة جلسات (`SUM` مش `COUNTROWS`).' },
      { en: 'Confirm clicking Mobile dynamically updates M42 to `45.5%`.', ar: 'أكد إن اختيار Mobile بيحدث M42 تلقائياً لـ `45.5%`.' },
    ],
    recommendedVisuals: {
      en: 'Page 5 KPI Card (`M42`) + Device Donut with custom Tooltip displaying session-weighted Bounce Rate and Conversion Rate.',
      ar: 'كارت `M42` مع Device Donut و Tooltip يعرض Bounce Rate الموزون و Conversion Rate.',
    },
    recommendedAction: {
      en: 'Replace any `AVERAGE(BounceFlag)` with session-weighted `M42` and apply the same ratio-of-sums rule to `M43 Website Conversion Rate` and `M04 Profit Margin %`.',
      ar: 'استبدل أي `AVERAGE` بمعادلة `M42` الموزونة بالجلسات وطبّق نفس القاعدة على `M43` و `M04`.',
    },
    modelExecutiveScript:
      'You must never average bounce rates across devices—that gives a tiny 10-session slice the same vote as 10,000 sessions, falsely reporting 50%. Instead, our M42 measure divides total bounced sessions by total sessions: (8 + 2,000) / 10,010 = 20.06%. Because each row in FactWebsiteTraffic holds a count of sessions, M42 uses SUM(Sessions) inside DIVIDE, giving Nile’s true 41.0% overall bounce rate. When you click Mobile on Page 5, filter context automatically restricts both numerator and denominator to Mobile and updates the card to 45.5%.',
    shadyDefenseFeedback: [
      { en: 'This exact 10 vs. 10,000 sessions question appears in `DR_SHADY_DNA.md` Page 5—nailing `20.06%` and `M42` locks in full technical precision.', ar: 'السؤال ده بالظبط موجود في `DR_SHADY_DNA.md` لصفحة 5 — إتقان `20.06%` ومعادلة `M42` بيضمن الدرجة الكاملة.' },
    ],
  },

  /* ===================== 4. ROAS 2.14x VS MARKETING ROI -35.3% ===================== */
  {
    id: 't2-story-4',
    moduleId: 'da-dax-kpis',
    sourceDeck: 'Nile Page 1 & 2 · M36 ROAS vs. M37 ROI',
    audience: 'executive',
    title: {
      en: 'Green ROAS (2.14x), Red Profit (Marketing ROI = -35.3%)',
      ar: 'فخ الربحية: ROAS أخضر (2.14x) لكن Marketing ROI خسران (-35.3%)!',
    },
    rawSituation: {
      en: 'On Page 1, the ROAS card lights up **Green (`2.14x`)** because Campaign Revenue is **$2,045,194** on **$957,467** of Actual Spend (`> 2.0x` threshold). However, Campaign Gross Profit is only **$619,638** (~30.3% gross margin), and **26 of 60 campaigns** spent over budget. The Marketing Director asks the CEO to triple next quarter’s ad budget.',
      ar: 'في صفحة 1، كارت ROAS منوّر **أخضر (`2.14x`)** لأن إيراد الحملات **$2,045,194** على إنفاق **$957,467**. لكن الربح الإجمالي للحملات هو **$619,638** بس (هامش ~30.3%)، وفي **26 حملة من 60** تجاوزت الميزانية. مدير التسويق بيطلب من الـ CEO يضاعف الميزانية 3 مرات!',
    },
    rawKpiSnapshot: [
      { label: 'Campaign Revenue (M35)', value: '$2,045,194', note: { en: 'NOT ISBLANK(CampaignID)', ar: 'أوردرات الحملات فقط' } },
      { label: 'Marketing Spend (M34)', value: '$957,467', note: { en: '26/60 over budget', ar: '26 حملة فوق الميزانية' } },
      { label: 'Campaign Profit', value: '$619,638', note: { en: '~30.3% gross margin', ar: 'هامش ربح ~30.3%' } },
    ],
    kpiSnapshot: [
      { label: 'Sales ROAS (M36)', value: '2.14x', note: { en: 'Green (>2x) on revenue!', ar: 'أخضر على مستوى الإيراد' } },
      { label: 'Marketing ROI (M37)', value: '-35.3%', note: { en: '($619.6k − $957.5k) / $957.5k', ar: 'خسارة على أول طلب!' } },
      { label: 'Break-Even ROAS', value: '~3.30x', note: { en: '1 / 0.303 gross margin', ar: 'عند هامش 30.3%' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Your Page 1 ROAS card is GREEN at 2.14x! Why are you telling the CEO NOT to scale the ad budget?"',
      ar: 'د. شادي بيسألك: "كارت الـ ROAS عندك في صفحة 1 منوّر أخضر `2.14x`! ليه بتقول للـ CEO ما يزودش ميزانية الإعلانات؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Could a campaign with negative first-order ROI (-35.3%) EVER still be worth keeping?"',
      ar: 'سؤال متابعة: "هل ممكن حملة بـ ROI سالب على أول طلب (-35.3%) تفضل مستاهلة نكمل فيها؟ وإمتى؟"',
    },
    followUpModelAnswer:
      'Only if repeat-purchase lifetime profit (CLV) recovers the acquisition deficit within our acceptable payback window—Nile’s repeat purchase rate is 51.8%. We must verify cohort repeat margin by channel on Page 3 before scaling any negative-ROI campaign.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Explained revenue vs. gross margin: at 30% margin, break-even ROAS is ~3.3x, not 1.0x.', ar: 'فرّقت بين الإيراد وهامش الربح: عند هامش 30% نقطة التعادل هي `ROAS ≈ 3.3x` مش `1.0x`.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Recommended halting blanket scaling, cutting the worst over-budget campaigns, and verifying repeat CLV.', ar: 'قدمت توصية واضحة: وقف التوسع العشوائي، مراجعة الـ 26 حملة المتجاوزة للميزانية، وفحص الـ CLV.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited exact M36 (`2.14x`), M37 (`-35.3%`), Campaign Profit (`$619.6k`), and Spend (`$957.5k`).', ar: 'ذكرت أرقام M36 و M37 والربح والصرف بدقة.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Flagged `DQ-S05` (150 blank CampaignIDs) and kept `M38` Platform AttributedRevenue separate.', ar: 'نبهت لـ `DQ-S05` وفصلت `M38` عن إيراد المبيعات.' } },
    ],
    checklistPrompts: [
      { en: 'Explain why ROAS 2.14x yields -35.3% ROI at 30.3% gross margin.', ar: 'اشرح ليه ROAS 2.14x بيعمل ROI -35.3% عند هامش ربح 30.3%.' },
      { en: 'Flag the 26/60 over-budget campaigns on Page 2.', ar: 'اذكر الـ 26 حملة المتجاوزة للميزانية في صفحة 2.' },
      { en: 'Require repeat-purchase CLV payback proof before scaling spend.', ar: 'اشترط فحص استرداد التكلفة عبر الـ CLV قبل زيادة الصرف.' },
    ],
    recommendedVisuals: {
      en: 'Page 1 KPI Cards (ROAS alongside ROI) + Page 2 Spend vs. ROAS Scatter & Over-Budget Table.',
      ar: 'كروت صفحة 1 (ROAS جنب ROI) مع Scatter Plot وجدول Over-Budget في صفحة 2.',
    },
    recommendedAction: {
      en: 'Reject a blanket 3× budget increase; reallocate spend away from the 26 over-budget negative-ROI campaigns toward higher-margin/higher-ROAS channels and verify CLV payback.',
      ar: 'ارفض مضاعفة الميزانية عمياني؛ أعد توجيه الصرف بعيداً عن الحملات الخاسرة والمتجاوزة للميزانية وتأكد من فترة استرداد الـ CLV.',
    },
    modelExecutiveScript:
      'I recommend pausing any blanket budget increase despite our 2.14x ROAS. ROAS measures top-line revenue, not profit: after ~70% product and shipping costs, those $2.05M in campaign sales left only $620k in gross profit against $957k in ad spend—a negative 35.3% first-order Marketing ROI. At a 30% margin, break-even ROAS is roughly 3.3x. Before approving more spend, we should cap the 26 over-budget campaigns on Page 2, check whether repeat purchases (51.8% overall) recover the gap on Page 3, and confirm whether DQ-S05’s 150 unattributed orders shift channel profitability.',
    shadyDefenseFeedback: [
      { en: 'This is the centerpiece Executive Memo insight for Nile Retail Group—connecting Page 1 (ROAS/ROI), Page 2 (26 over-budget), Page 3 (51.8% repeat), and DQ-S05.', ar: 'ده أهم استنتاج للمذكرة التنفيذية في مشروع Nile — بيربط صفحة 1 و 2 و 3 و `DQ-S05` في قرار واحد.' },
    ],
  },

  /* ===================== 5. MULTI-LINE ORDER GRAIN & AOV TRAP ===================== */
  {
    id: 't2-story-5',
    moduleId: 'da-data-model',
    sourceDeck: 'Nile Page 4 · FactSales Grain & M07 AOV',
    audience: 'analyst',
    title: {
      en: 'Order Lines vs. Distinct Orders: The $281 AOV Error',
      ar: 'سطور الأوردر مقابل الأوردرات الفريدة: خطأ الـ $281 في الـ AOV',
    },
    rawSituation: {
      en: 'Nile’s cleaned `FactSales` has **13,291** non-cancelled order lines across **10,001** unique `OrderID`s (**2,729** multi-line orders) generating **$11,355,054** in Net Revenue. A teammate uses `COUNTROWS(FactSales)` for Total Orders and `AVERAGE(FactSales[NetRevenue])` for AOV (`$854.34`).',
      ar: 'جدول `FactSales` النظيف فيه **13,291** سطر غير ملغي في **10,001** `OrderID` فريد (**2,729** أوردر متعدد السطور) بإيراد **$11,355,054**. زميلك حسب عدد الأوردرات بـ `COUNTROWS` والـ AOV بـ `AVERAGE(NetRevenue)` فطلع `$854.34`.',
    },
    rawKpiSnapshot: [
      { label: 'Valid Lines', value: '13,291 rows', note: { en: '2,729 multi-line orders', ar: '2,729 أوردر متعدد السطور' } },
      { label: 'Unique OrderIDs', value: '10,001', note: { en: 'OrderStatus <> "Cancelled"', ar: 'بعد استبعاد Cancelled' } },
      { label: 'Net Revenue (M01)', value: '$11,355,054', note: { en: 'Excl. tax, ship & cancelled', ar: 'بدون ضريبة وشحن وملغي' } },
    ],
    kpiSnapshot: [
      { label: 'Wrong Line Avg', value: '$854.34', note: { en: 'AVERAGE(NetRevenue) — line value!', ar: 'متوسط السطر مش الأوردر!' } },
      { label: 'True AOV (M07)', value: '$1,135.39', note: { en: 'DIVIDE([Net Rev], [Total Orders])', ar: '$11.36M / 10,001' } },
      { label: 'Understatement', value: '-$281 / order', note: { en: '-24.8% AOV error!', ar: 'خطأ -24.8%!' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "How does a single order containing 3 products enter your AOV measure, and why did your teammate’s number come out $281 lower?"',
      ar: 'د. شادي بيسألك: "أوردر فيه 3 منتجات بيدخل إزاي في معادلة الـ AOV بتاعتك، وليه رقم زميلك طلع أقل بـ $281؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Wait—if `OrderID` repeats in `FactSales`, can you connect `FactSales` directly to `FactReturns` on `OrderID`?"',
      ar: 'سؤال متابعة: "طيب طالما `OrderID` بيتكرر في `FactSales`، ينفع تربطه مباشرة بـ `FactReturns` على `OrderID`؟"',
    },
    followUpModelAnswer:
      'No! Because OrderID is not unique in FactSales (2,729 multi-line orders), a direct link to FactReturns forces a many-to-many join and risks double-counting refunds. Both Fact tables must connect through shared Dimensions (DimDate, DimProduct, DimCustomer).',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Explained order-line grain vs. order grain clearly using a 3-product order example.', ar: 'فرّقت بوضوح بين مستوى سطر المنتج ومستوى الأوردر بمثال أوردر الـ 3 منتجات.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Showed how understating AOV by $281 distorts shipping thresholds and CAC payback.', ar: 'وضحت إن خطأ $281 بيبوظ قرارات الشحن المجاني واسترداد الـ CAC.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Stated `M05 DISTINCTCOUNT(OrderID) = 10,001` and `M07 = $1,135.39` vs. `$854.34`.', ar: 'ذكرت `M05` بـ `DISTINCTCOUNT` و `M07 = $1,135.39` مقابل `$854.34`.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Rejected direct Fact-to-Fact `OrderID` joins and excluded `OrderStatus = "Cancelled"`.', ar: 'رفضت ربط Fact بـ Fact مباشرة على `OrderID` وأكدت استبعاد Cancelled.' } },
    ],
    checklistPrompts: [
      { en: 'Explain how a 3-line order adds 1 to `DISTINCTCOUNT(OrderID)` vs. 3 to `COUNTROWS`.', ar: 'وضّح إن أوردر بـ 3 سطور يزيد 1 في `DISTINCTCOUNT` و 3 في `COUNTROWS`.' },
      { en: 'Cite `$1,135.39` true AOV vs. `$854.34` line average.', ar: 'اذكر `$1,135.39` مقابل `$854.34`.' },
      { en: 'Explain why `FactSales` and `FactReturns` join via shared Dimensions, not `OrderID`.', ar: 'وضّح ليه الجدولين يرتبطوا بـ Dimensions مشتركة مش بـ `OrderID`.' },
    ],
    recommendedVisuals: {
      en: 'Page 1 & Page 4 Tooltip showing Total Orders (`M05`), AOV (`M07`), and Units/Order alongside Net Revenue.',
      ar: 'Tooltip في صفحة 1 و 4 يعرض Total Orders و AOV جنب Net Revenue.',
    },
    recommendedAction: {
      en: 'Standardize all order-count measures on `DISTINCTCOUNT(FactSales[OrderID])` (`OrderStatus <> "Cancelled"`) and compute AOV exclusively as `DIVIDE([Net Revenue], [Total Orders])`.',
      ar: 'وحّد عدّ الأوردرات على `DISTINCTCOUNT(OrderID)` واحسب AOV فقط بـ `DIVIDE([Net Revenue], [Total Orders])`.',
    },
    modelExecutiveScript:
      'In a 3-product order, FactSales stores 3 rows sharing one OrderID. My teammate’s AVERAGE(NetRevenue) divides $11.36M by 13,291 lines and reports average line value ($854.34). Our M07 measure divides Net Revenue by DISTINCTCOUNT(OrderID) (10,001 non-cancelled orders), so all 3 lines sum into one order and yield the true AOV of $1,135.39. That $281 gap matters directly when setting free-shipping thresholds and evaluating CAC payback.',
    shadyDefenseFeedback: [
      { en: 'Crisp, concrete, and directly answers Dr. Shady’s Page 4 defense prompt ("How does an order with three products enter AOV?").', ar: 'إجابة مباشرة ومحددة لسؤال د. شادي في صفحة 4 عن أوردر الـ 3 منتجات.' },
    ],
  },

  /* ===================== 6. ATTRIBUTION SCOPE — TOTAL REV ROAS & PLATFORM REVENUE ===================== */
  {
    id: 't2-story-6',
    moduleId: 'da-dax-kpis',
    sourceDeck: 'Nile Page 2 · M35/M36/M38 Attribution Rules',
    audience: 'manager',
    title: {
      en: 'The 11.86x ROAS Illusion & Platform AttributedRevenue Trap',
      ar: 'وهم الـ 11.86x ROAS وفخ Platform AttributedRevenue (DQ-M01)',
    },
    rawSituation: {
      en: 'Two mistakes appear in a draft deck: (1) someone divided total company Net Revenue (`$11.36M`) by Marketing Spend (`$957k`) to claim **ROAS = 11.86x**, and (2) someone added ad-platform `AttributedRevenue` (`$2.01M` deduped in `Raw_MarketingCampaigns.csv`) on top of `Net Revenue` to report "$13.36M total sales."',
      ar: 'في غلطتين في مسودة العرض: (1) زميل قسم إيراد الشركة كله (`$11.36M`) على صرف الإعلانات (`$957k`) وكتب **ROAS = 11.86x**، و (2) زميل تاني جمع عمود `AttributedRevenue` بتاع منصات الإعلان (`$2.01M`) على `Net Revenue` فطلع الإيراد "$13.36M"!',
    },
    rawKpiSnapshot: [
      { label: 'Total Net Revenue', value: '$11,355,054', note: { en: 'Includes $9.31M non-campaign!', ar: 'شامل $9.31M بدون حملة!' } },
      { label: 'Sales Campaign Rev', value: '$2,045,194', note: { en: 'FactSales NOT ISBLANK(CampaignID)', ar: 'مبيعات الحملات الفعلية' } },
      { label: 'Platform Attrib Rev', value: '$2,008,397', note: { en: 'DQ-M01 (differs up to 30%/camp)', ar: 'تقرير منصات الإعلان منفصل' } },
    ],
    kpiSnapshot: [
      { label: 'Wrong Total ROAS', value: '11.86x', note: { en: '5.5× overstated!', ar: 'متضخم 5.5 مرة!' } },
      { label: 'True Sales ROAS', value: '2.14x', note: { en: '$2.05M / $957.5k', ar: 'معادلة M36' } },
      { label: 'Rule (DQ-M01)', value: 'NEVER ADD', note: { en: 'Keep M38 diagnostic only', ar: 'افصل M38 تماماً' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Which revenue figure belongs in ROAS, why don’t platform AttributedRevenue and FactSales match, and what happens when I filter to a single channel?"',
      ar: 'د. شادي بيسألك: "أنهي إيراد يدخل في ROAS، وليه AttributedRevenue بتاع المنصة مختلف عن FactSales، وإيه اللي بيحصل لما أفلتر على قناة واحدة؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Wait—if I filter to `Paid Search`, how do you verify both the numerator and denominator cover the exact same campaigns?"',
      ar: 'سؤال متابعة: "لو فلترت على قناة `Paid Search`، إزاي تتأكد إن البسط والمقام مغطيين نفس الحملات بالظبط؟"',
    },
    followUpModelAnswer:
      'Because DimMarketingChannel connects via single-direction 1:* relationships to BOTH FactSales and FactMarketingCampaigns (using Campaign Channel), selecting Paid Search filters Campaign Revenue and ActualSpend to that exact channel’s campaigns—and we still audit DQ-S05 (150 blank CampaignIDs) so tracking gaps are disclosed.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Rejected mixing organic sales into paid ROAS (11.86x vs. 2.14x) and rejected adding platform revenue.', ar: 'رفضت خلط الأورجانيك بالمدفوع (11.86x مقابل 2.14x) ورفضت جمع إيراد المنصة.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Explained the $2M double-counting and budget misallocation risk.', ar: 'وضحت خطر التضخيم بـ 2 مليون دولار وقرارات الميزانية الخاطئة.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited M35 (`NOT ISBLANK(CampaignID)`), M36 (`2.14x`), M38 (`AttributedRevenue`), and `DQ-M01`/`DQ-M02`.', ar: 'ذكرت M35 و M36 و M38 و `DQ-M01`/`DQ-M02` بدقة.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Checked channel-scope alignment between numerator and denominator plus `DQ-S05` caveat.', ar: 'أكدت تطابق نطاق القناة في البسط والمقام وذكرت تحفظ `DQ-S05`.' } },
    ],
    checklistPrompts: [
      { en: 'Use sales-based `[Campaign Revenue]` (`$2.05M`) for ROAS = `2.14x`, never total `$11.36M`.', ar: 'استخدم إيراد الحملات (`$2.05M`) لحساب ROAS = `2.14x` مش إجمالي الشركة.' },
      { en: 'Never sum `M38` Platform `AttributedRevenue` onto `Net Revenue`.', ar: 'ممنوع جمع `M38` على `Net Revenue`.' },
      { en: 'Explain why platform windows differ by up to 30% per campaign (`DQ-M01`).', ar: 'اشرح ليه نوافذ إسناد المنصات تختلف لحد 30% (`DQ-M01`).' },
    ],
    recommendedVisuals: {
      en: 'Page 2 Campaign Table displaying Sales-Based `[Campaign Revenue]` and `[ROAS]` with `[Platform Attributed Revenue]` strictly in a separate diagnostic column.',
      ar: 'جدول صفحة 2 يعرض `[Campaign Revenue]` و `[ROAS]` مع عمود تشخيصي منفصل لـ `M38`.',
    },
    recommendedAction: {
      en: 'Lock all official ROAS/ROI cards to sales-based attribution (`M35`–`M37`), isolate `M38` for platform discrepancy audits only, and remove the 5 duplicate campaign rows (`DQ-M02`).',
      ar: 'اربط كل كروت ROAS/ROI بإسناد المبيعات (`M35`–`M37`)، اعزل `M38` للتدقيق فقط، وأزل الـ 5 تكرارات (`DQ-M02`).',
    },
    modelExecutiveScript:
      'Both numbers in that draft double-count revenue. First, official ROAS must divide only campaign-attributed sales ($2.05M) by spend ($957k), giving 2.14x—dividing total company revenue ($11.36M) takes credit for $9.31M of non-campaign orders and inflates ROAS to 11.86x. Second, platform AttributedRevenue ($2.01M) uses ad-platform click/view windows that overlap across channels (DQ-M01); adding it to Net Revenue double-counts the same orders. We keep M38 strictly separate for reconciliation and verify that channel slicers filter both sales and spend consistently.',
    shadyDefenseFeedback: [
      { en: 'Directly protects Rubric Row 7 (10 pts: Attribution Scope)—mixing scopes drops Row 7 from 10 pts down to 5 pts!', ar: 'ده بيحمي درجات بند 7 بالكامل (10 نقاط) — خلط النطاقات بينزّلك للنص!' },
    ],
  },

  /* ===================== 7. FASHION 13.8% RETURNS & INACTIVE RETURN DATE ===================== */
  {
    id: 't2-story-7',
    moduleId: 'da-data-model',
    sourceDeck: 'Nile Page 4 · M44 Return Rate & M29 USERELATIONSHIP',
    audience: 'manager',
    title: {
      en: 'Fashion’s 13.8% Return Alert & Which Date Governs Returns',
      ar: 'إنذار مرتجعات Fashion (13.8%) وأي تاريخ يحكم شهر المرتجعات',
    },
    rawSituation: {
      en: 'Overall Nile Return Rate (`M44`) is **7.3%** (`1,535` returned / `20,983` units sold), yet **Fashion** hits **13.8%** (`856 / 6,198` units), breaching Page 4’s 10% red alert. Meanwhile, an order placed in **December 2024** is returned in **January 2025**, and Finance asks which month’s dashboard should show the refund.',
      ar: 'معدل المرتجعات الكلي في Nile (`M44`) هو **7.3%**، لكن فئة **Fashion** وصلت **13.8%** (أحمر فوق 10%!). وفي نفس الوقت، أوردر اتباع في **ديسمبر 2024** ورجع في **يناير 2025**، والمالية بتسأل: المبلغ يظهر في أنهي شهر؟',
    },
    rawKpiSnapshot: [
      { label: 'Overall Return Rate', value: '7.3%', note: { en: '1,535 / 20,983 units', ar: '1,535 من 20,983 قطعة' } },
      { label: 'Fashion Return Rate', value: '13.8% (RED)', note: { en: '856 / 6,198 units (>10%)', ar: 'عدّى حد الـ 10%!' } },
      { label: 'ReturnDate Link', value: 'Dashed (Inactive)', note: { en: 'OrderDate is Active', ar: 'OrderDate هو النشط' } },
    ],
    kpiSnapshot: [
      { label: 'M29 Refunds by ReturnDate', value: 'USERELATIONSHIP', note: { en: 'Shows Jan refund in Jan!', ar: 'يظهر مرتجع يناير في يناير!' } },
      { label: 'Fashion Profit', value: '$496k (49.1%)', note: { en: 'High margin eroded by returns', ar: 'هامش عالي بيتآكل بالمرتجعات' } },
      { label: 'DQ-R01..R03 Checks', value: 'Cleaned', note: { en: '10 pre-order dates, 6 orphans', ar: '10 تواريخ مستحيلة و 6 أيتام' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "An item sold in December is returned in January. Which date should govern that return on Page 4, how do you write it in DAX, and what should operations do about Fashion?"',
      ar: 'د. شادي بيسألك: "منتج اتباع في ديسمبر ورجع في يناير — أنهي تاريخ يحكم المرتجع في صفحة 4، إزاي تكتبه في DAX، وإيه قرارك بخصوص Fashion؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Wait—what data quality issues did you catch in `Raw_Returns.csv` before trusting that 13.8% number?"',
      ar: 'سؤال متابعة: "استنى — إيه مشاكل الجودة اللي مسكتها في `Raw_Returns.csv` قبل ما تثق في رقم 13.8% ده؟"',
    },
    followUpModelAnswer:
      'We cleaned DQ-R01 (10 rows where ReturnDate was earlier than OrderDate), DQ-R02 (8 rows where ReturnQuantity exceeded sold quantity), DQ-R03 (6 orphan returns with OrderID ORD9999999 via Left Anti merge), DQ-R04 (31 currency-prefixed RefundAmounts), and DQ-R05 (147 mixed ReturnStatus labels).',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Distinguished ReturnDate (cash/operations timing in Jan) vs. OrderDate (cohort quality of Dec sales).', ar: 'فرّقت بين `ReturnDate` (توقيت الكاش والعمليات في يناير) و `OrderDate` (جودة مبيعات ديسمبر).' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Recommended auditing Fashion `ReturnReason` (sizing, photos, defects) to bring returns below 10%.', ar: 'أوصيت بفحص أسباب إرجاع Fashion (المقاسات/الجودة) لخفضه تحت 10%.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited `M29` (`USERELATIONSHIP(FactReturns[ReturnDate], DimDate[FullDate])`) and Fashion `13.8%` vs. `7.3%`.', ar: 'ذكرت `M29` مع `USERELATIONSHIP` و 13.8% مقابل 7.3%.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Cited `DQ-R01` (impossible return dates), `DQ-R02` (qty > sold), and `DQ-R03` (orphan returns).', ar: 'ذكرت تنظيف `DQ-R01` و `DQ-R02` و `DQ-R03`.' } },
    ],
    checklistPrompts: [
      { en: 'Use `ReturnDate` via `USERELATIONSHIP` (`M29`) for monthly cash refunds in January.', ar: 'استخدم `ReturnDate` عبر `USERELATIONSHIP` (`M29`) لمرتجعات شهر يناير.' },
      { en: 'Highlight Fashion (`13.8%`, red >10%) vs. overall `7.3%`.', ar: 'أبرز Fashion (`13.8%` أحمر) مقابل الكلي `7.3%`.' },
      { en: 'Audit `DQ-R01..R05` and Fashion `ReturnReason` to lower returns.', ar: 'اذكر تنظيف `DQ-R01..R05` وفحص أسباب إرجاع Fashion.' },
    ],
    recommendedVisuals: {
      en: 'Page 4 Category Matrix with conditional Red formatting (`[Return Rate] > 0.10`) + Return Reason breakdown.',
      ar: 'جدول الفئات في صفحة 4 مع تنسيق أحمر (`> 10%`) وتفصيل أسباب الإرجاع.',
    },
    recommendedAction: {
      en: 'Use `M29` (`USERELATIONSHIP`) for monthly refund cashflow reporting and launch a Fashion sizing/quality audit targeting <10% returns.',
      ar: 'استخدم `M29` لتقارير الاسترداد الشهرية وابدأ مراجعة مقاسات وجودة فئة Fashion لخفض المرتجعات تحت 10%.',
    },
    modelExecutiveScript:
      'For monthly cash and operations tracking, January should reflect the refund using ReturnDate—we activate the dashed relationship in DAX via M29: CALCULATE(SUM(FactReturns[RefundAmount]), USERELATIONSHIP(FactReturns[ReturnDate], DimDate[FullDate])). On product quality, Fashion is the only category breaching Page 4’s 10% red alert at 13.8% (nearly double Nile’s 7.3% average). After cleaning impossible return dates (DQ-R01), over-returned quantities (DQ-R02), and 6 orphan returns (DQ-R03), I recommend auditing Fashion’s top ReturnReasons—starting with sizing guidance and supplier defects.',
    shadyDefenseFeedback: [
      { en: 'Answers Dr. Shady’s exact Page 4 question ("Which date should govern a return in the following month, and why?") while connecting directly to Fashion’s 13.8% alert.', ar: 'يجيب مباشرة على سؤال د. شادي لصفحة 4 ويربطه بتنبيه Fashion الفعلي.' },
    ],
  },

  /* ===================== 8. DYNAMIC RLS VIEW AS & REGIONAL SPEND ALLOCATION ===================== */
  {
    id: 't2-story-8',
    moduleId: 'da-storytelling',
    sourceDeck: 'Nile Page 6 · Dynamic RLS (UserAccess.csv)',
    audience: 'executive',
    title: {
      en: 'Page 6 Dynamic RLS Proof & The Regional Spend Allocation Gap',
      ar: 'إثبات الأمان الديناميكي RLS في صفحة 6 وفجوة توزيع إنفاق الحملات إقليمياً',
    },
    rawSituation: {
      en: 'Nile’s `03_Security/UserAccess.csv` defines 10 users across CEO, Marketing Director, 3 Regional Managers (MENA `$6.63M`, NA `$2.54M`, Europe `$2.19M`), 3 Country Managers (Egypt, UAE, Germany), and 2 Channel Analysts (Paid 2–4, Organic 5–6). On Page 6, the Regional Manager for MENA asks why Marketing Spend isn’t filtered to MENA natively.',
      ar: 'ملف `UserAccess.csv` يحدد 10 مستخدمين (CEO، مدير تسويق، 3 مدراء مناطق، 3 مدراء دول، و2 محللي قنوات). في صفحة 6، مدير منطقة MENA بيسأل: ليه `Marketing Spend` ما بيتفلترش تلقائياً على MENA، وإزاي أثق إن أوروبا وأمريكا محجوبين عني؟',
    },
    rawKpiSnapshot: [
      { label: 'CEO (Global)', value: '$11,355,054', note: { en: 'adel.fahmy@nileretail.com', ar: 'يرى 100% من الشركة' } },
      { label: 'MENA / NA / EU', value: '58.4 / 22.4 / 19.3%', note: { en: '$6.63M + $2.54M + $2.19M', ar: 'مجموعهم = CEO بالظبط' } },
      { label: 'Campaigns Table', value: 'No Region Col', note: { en: 'Campaign/Channel grain only', ar: 'بدون عمود Region' } },
    ],
    kpiSnapshot: [
      { label: 'Reconciliation', value: '100.0% Exact', note: { en: 'MENA + NA + EU = $11.36M', ar: 'تطابق كامل بدون تسريب' } },
      { label: 'RLS Mechanism', value: 'USERPRINCIPALNAME()', note: { en: 'Static + Dynamic tested View As', ar: 'اختبار عملي بـ View As' } },
      { label: 'Spend Rule', value: 'Explicit Allocation', note: { en: 'Documented caveat in Memo', ar: 'توثيق قاعدة التوزيع' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Prove to me your RLS works for MENA vs. Germany vs. Paid Analyst, AND explain how you handled Regional ROAS when `FactMarketingCampaigns` has no Region column!"',
      ar: 'د. شادي بيسألك: "أثبتلي إن الـ RLS شغال صح لـ MENA وألمانيا ومحلل الـ Paid، واشرحلي حسبت إزاي ROAS إقليمي مع إن جدول الحملات مفيهوش عمود Region!"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Why isn’t hiding `Region` in the Filters Pane enough for this project?"',
      ar: 'سؤال متابعة: "وليه إخفاء فلتر `Region` في Filters Pane مش كفاية؟"',
    },
    followUpModelAnswer:
      'Hidden report filters are strictly UI cosmetics—they do not protect the underlying semantic model, exports, or Analyze in Excel, and they cannot dynamically adapt to 10 distinct users. Rubric Row 9 requires both Static and Dynamic RLS via UserAccess.csv verified with View As.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Distinguished model-level RLS security from UI hiding, and recognized grain mismatch on regional spend.', ar: 'فرّقت بين أمان الموديل (RLS) وإخفاء الواجهة، ولاحظت غياب `Region` في جدول الحملات.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Protected regional confidentiality and prevented misleading regional ROAS budgets.', ar: 'حميت سرية بيانات المناطق ومنعت قرارات ROAS إقليمية مضللة.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited `USERPRINCIPALNAME()`, `UserAccess.csv`, CEO reconciliation (`$6.63M + $2.54M + $2.19M = $11.36M`), and Paid Analyst Channels 2–4.', ar: 'ذكرت `USERPRINCIPALNAME()` وتطابق مجموع المناطق مع CEO وأدوار المحللين.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Disclosed explicit spend-allocation basis (or separated unallocated global spend) on Page 6.', ar: 'وثّقت قاعدة توزيع الإنفاق الإقليمي (أو فصلته صراحة) في صفحة 6 والمذكرة.' } },
    ],
    checklistPrompts: [
      { en: 'Demonstrate `View As` for CEO, MENA (`$6.63M`), Germany (`$1.14M`), and Paid Analyst (Channels 2,3,4).', ar: 'جرّب `View As` للـ CEO و MENA وألمانيا ومحلل القنوات المدفوعة.' },
      { en: 'Reconcile MENA + NA + Europe = CEO (`$11.36M`).', ar: 'طابق مجموع الـ 3 مناطق مع إجمالي CEO.' },
      { en: 'State explicitly that `FactMarketingCampaigns` lacks a `Region` column and explain allocation limits.', ar: 'وضّح صراحة إن `FactMarketingCampaigns` بدون عمود `Region` واشرح حدود المقارنة.' },
    ],
    recommendedVisuals: {
      en: 'Page 6 Regional Map + Region → Country → City drill-down tested live under `View As`.',
      ar: 'خريطة صفحة 6 مع Drill-down من Region لـ Country لـ City مختبرة بـ `View As`.',
    },
    recommendedAction: {
      en: 'Enforce Static + Dynamic RLS via `UserAccess.csv`, verify every role in `View As`, and footnote regional spend allocation limits on Page 6.',
      ar: 'طبّق Static و Dynamic RLS عبر `UserAccess.csv`، اختبر كل دور بـ `View As`، ووثّق قيود توزيع الإنفاق الإقليمي.',
    },
    modelExecutiveScript:
      'We enforced both Static and Dynamic RLS driven by UserAccess.csv and USERPRINCIPALNAME(), never UI filter hiding. Under View As, Karim (MENA) sees exactly $6.63M (58.4%) with Europe and North America blocked, Sophie (Germany) sees $1.14M (10.1%), Youssef (Paid Analyst) sees only Channels 2, 3, and 4 ($3.53M), and the three regional totals reconcile exactly to the CEO’s $11.36M. Because FactMarketingCampaigns has no Region column, we never divide regional revenue by global spend—we explicitly disclose our proportional spend allocation rule and keep official ROAS at the campaign/channel level.',
    shadyDefenseFeedback: [
      { en: 'Directly answers Dr. Shady’s Page 6 defense question ("The campaign source has no Region column. How did you allocate spend? Test View As and reconcile totals.").', ar: 'يجيب بالظبط على سؤال د. شادي لصفحة 6 عن توزيع الإنفاق ومطابقة الـ RLS.' },
    ],
  },

  /* ===================== 9. CUSTOMER COHORTS, SEGMENT SCD & PII PROTECTION ===================== */
  {
    id: 't2-story-9',
    moduleId: 'da-storytelling',
    sourceDeck: 'Nile Page 3 · DQ-C01/C02, M30–M33 & PII',
    audience: 'manager',
    title: {
      en: 'Customer Segment History, PII Hygiene & Repeat Purchase Reality',
      ar: 'تاريخ شرائح العملاء (SCD)، حماية الخصوصية (PII)، وحقيقة الاحتفاظ بالعملاء',
    },
    rawSituation: {
      en: 'In `Raw_Customers.csv`, **300 duplicate customers** share emails under different IDs (`DQ-C01`), and **150 customers** have two rows with the same `CustomerID` after changing segments (`DQ-C02`). Meanwhile, Page 3 shows **9,000 total customers**, **4,738 active buyers**, and **51.8% Repeat Purchase Rate**, and a manager asks for a downloadable email list of churned VIPs.',
      ar: 'في `Raw_Customers.csv`، في 300 عميل مكرر بإيميلات متطابقة (`DQ-C01`) و 150 عميل مكرر بنفس `CustomerID` لتغير الـ Segment (`DQ-C02`). صفحة 3 تعرض 9,000 عميل و 4,738 مشتري نشط و 51.8% تكرار شراء — ومدير بيطلب جدول فيه أسماء وإيميلات العملاء اللي مشيوا!',
    },
    rawKpiSnapshot: [
      { label: 'Clean Customers', value: '9,000 total', note: { en: '4,738 active buyers', ar: '4,738 مشتري فعلي' } },
      { label: 'DQ-C02 Segment Rows', value: '150 dup IDs', note: { en: 'Changed segment over time', ar: 'غيّروا الـ Segment' } },
      { label: 'Repeat Rate (M32)', value: '51.8%', note: { en: '2+ distinct orders', ar: 'أوردرين أو أكتر' } },
    ],
    kpiSnapshot: [
      { label: 'PII Policy', value: 'CustomerID Only', note: { en: 'NO Names/Emails in viewer!', ar: 'ممنوع الأسماء والإيميلات!' } },
      { label: 'Cohort Rule', value: 'FirstOrderDate', note: { en: 'MINX(RELATEDTABLE, OrderDate)', ar: 'أول طلب غير ملغي' } },
      { label: 'DQ-C01 Impact', value: '~3% Inflation', note: { en: 'Split CLV across 2 IDs', ar: 'يقسم CLV على رقمين' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "If a customer changes segment from Regular to VIP, how does that affect cohort membership and retention—and why can’t you put their email on Page 3?"',
      ar: 'د. شادي بيسألك: "لو عميل اتغير من Regular لـ VIP، ده يأثر إزاي على الـ Cohort والـ Retention — وليه ممنوع تحط إيميله في صفحة 3؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "How did you verify your `FirstOrderDate` ignores Cancelled orders?"',
      ar: 'سؤال متابعة: "إزاي اتأكدت إن `FirstOrderDate` بتاع الـ Cohort ما حسبش أوردر Cancelled كأول عملية شراء؟"',
    },
    followUpModelAnswer:
      'In M33 / FirstOrderDate, we filter FactSales to OrderStatus <> "Cancelled" before taking MIN(OrderDate) so a cancelled attempt never falsely assigns a customer to an earlier acquisition cohort.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Separated acquisition cohort (anchored to FirstOrderDate) from mutable segment attribute (SCD Type 1 vs. Type 2).', ar: 'فرّقت بين الـ Cohort (تاريخ أول شراء ثابت) وبين الـ Segment (متغير: SCD Type 1 أو Type 2).' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Enforced PII privacy (`CustomerID` only in BI viewer; CRM export handled separately with authorization).', ar: 'التزمت بحماية الـ PII (`CustomerID` فقط في التقرير).' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited `DQ-C01`/`DQ-C02`, `M30`/`M31`/`M32` (`51.8%` repeat), and `FirstOrderDate` excluding Cancelled.', ar: 'ذكرت `DQ-C01`/`DQ-C02` و `M30–M33` واستبعاد Cancelled.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Warned that keeping both `DQ-C02` rows breaks `1:*` and double-counts segment revenue.', ar: 'حذرت إن إبقاء الصفين بيكسر علاقة `1:*` ويضاعف الإيرادات.' } },
    ],
    checklistPrompts: [
      { en: 'Resolve `DQ-C02` (latest row SCD Type 1 or SCD Type 2) so `CustomerID` is unique.', ar: 'عالج `DQ-C02` ليكون `CustomerID` فريد في `DimCustomer`.' },
      { en: 'Keep cohort anchored to first non-cancelled order date (`FirstOrderDate`).', ar: 'اربط الـ Cohort بتاريخ أول أوردر غير ملغي.' },
      { en: 'Keep Page 3 Drill-Through strictly `CustomerID`-only (no Names/Emails).', ar: 'التزم بـ `CustomerID` فقط في Page 3 Drill-Through.' },
    ],
    recommendedVisuals: {
      en: 'Page 3 Cohort Heat Matrix + Retention/Churn Line (`M30`/`M31`) + ID-only Customer Drill-Through.',
      ar: 'مصفوفة الـ Cohort في صفحة 3 مع خط Retention/Churn و Drill-Through بالـ ID فقط.',
    },
    recommendedAction: {
      en: 'Exclude PII columns from viewer reports, pass `CustomerID` lists securely to CRM ops for win-back campaigns, and deduplicate `DQ-C01`/`DQ-C02` before computing CLV.',
      ar: 'استبعد بيانات الـ PII من تقرير المشاهدين، سلّم قوائم `CustomerID` بأمان للـ CRM، وعالج `DQ-C01`/`DQ-C02` قبل حساب CLV.',
    },
    modelExecutiveScript:
      'A customer’s acquisition cohort stays anchored to their first non-cancelled order date, whereas segment changes (DQ-C02, 150 duplicate IDs) must be resolved as SCD Type 1 (latest segment) or SCD Type 2 (dated history) so DimCustomer stays unique and never double-counts sales. We also merged 300 duplicate profiles (DQ-C01) so repeat purchase rate (51.8%) and CLV aren’t split across two IDs. Finally, per Nile’s privacy requirements, we exclude customer names and emails from all viewer visuals—Page 3 drill-through exposes CustomerID only, which CRM can match securely outside the dashboard.',
    shadyDefenseFeedback: [
      { en: 'Directly answers Dr. Shady’s Page 3 defense prompt ("If a customer changes segment, how does that affect cohort membership and retention? Check how the team protects customer identities.").', ar: 'يجيب حرفياً على سؤال د. شادي لصفحة 3 حول تغير الشريحة وحماية هوية العملاء.' },
    ],
  },

  /* ===================== 10. PARTIAL 2015 RAMP-UP & NOVEMBER 1.9x SEASONALITY ===================== */
  {
    id: 't2-story-10',
    moduleId: 'da-dax-kpis',
    sourceDeck: 'Nile Page 4 · M18 Fiscal YTD, M20 YoY & M21 MoM',
    audience: 'executive',
    title: {
      en: 'The December Drop Panic & Partial-Year 2015 Growth Trap',
      ar: 'ذعر انخفاض ديسمبر وفخ مقارنة نمو 2016 بسنة 2015 الناقصة',
    },
    rawSituation: {
      en: 'In Nile’s 2015–2026 history, the first sale occurs in **June 2015** (`M10`), making 2015 a 7-month ramp-up year. Across full years (2016–2025), **November averages ~1.9× a normal month**, so **December always drops ~45% MoM**. An analyst also presents calendar YTD instead of Nile’s **July–June Fiscal Year** (`"30/6"`).',
      ar: 'في بيانات Nile (2015–2026)، أول عملية بيع كانت في **يونيو 2015** (سنة 7 شهور بس)، وفي السنوات الكاملة (2016–2025) شهر **نوفمبر بيعمل ~1.9× الشهر العادي** فديسمبر دايماً بينزل MoM! وكمان محلل عرض YTD ميلادي بدل السنة المالية يوليو–يونيو (`"30/6"`).',
    },
    rawKpiSnapshot: [
      { label: 'First Sale Date (M10)', value: 'June 2015', note: { en: '2015 = 7 months only', ar: '2015 غير مكتملة (7 شهور)' } },
      { label: 'Nov Seasonality Index', value: '~1.9× Avg', note: { en: '2016–2025 full-year mean', ar: 'متوسط 2016–2025' } },
      { label: 'Fiscal Year End', value: 'June 30 ("30/6")', note: { en: 'FY runs Jul → Jun', ar: 'السنة المالية يوليو–يونيو' } },
    ],
    kpiSnapshot: [
      { label: 'M18 Fiscal YTD', value: 'TOTALYTD(...,"30/6")', note: { en: 'Resets July 1, not Jan 1', ar: 'يبدأ 1 يوليو' } },
      { label: 'Dec Reading Rule', value: 'Pair MoM + YoY', note: { en: 'M20 YoY controls seasonality', ar: 'M20 يعزل الموسمية' } },
      { label: '2016 YoY Caveat', value: 'Flag Partial 2015', note: { en: '12 months vs. 7 months!', ar: '12 شهر مقابل 7 شهور!' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "December revenue fell sharply vs. November—is Nile in crisis? And when do your Calendar YTD (`M17`) and Fiscal YTD (`M18`) diverge?"',
      ar: 'د. شادي بيسألك: "إيراد ديسمبر نزل جامد عن نوفمبر — هل الشركة في أزمة؟ وإمتى بالظبط بيختلف Calendar YTD (`M17`) عن Fiscal YTD (`M18`)؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Why did you exclude 2015 when computing your monthly seasonality chart?"',
      ar: 'سؤال متابعة: "ليه استبعدت 2015 وإنت بتحسب مؤشر الموسمية الشهري؟"',
    },
    followUpModelAnswer:
      'Because 2015 has zero sales in Jan–May (first sale is June 2015). Including 2015 would artificially depress Jan–May averages and exaggerate H2 seasonality.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Recognized November’s ~1.9× seasonality peak makes MoM misleading in Dec; paired with YoY.', ar: 'فهمت إن قمة نوفمبر (1.9×) بتبوظ MoM في ديسمبر ولازم تقارن بـ YoY.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Prevented knee-jerk December panic discounting and misaligned fiscal budget reporting.', ar: 'منعت ذعر وهمي وتخفيضات غير مبررة في ديسمبر وحميت تقارير السنة المالية.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Cited `M18 TOTALYTD([Net Revenue], DimDate[FullDate], "30/6")`, `M20` YoY, and `M10` June 2015 start.', ar: 'ذكرت معادلة `M18` (`"30/6"`) و `M20` و `M10` (يونيو 2015).' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Explained exact Calendar vs. Fiscal divergence (Jan–Jun vs. Jul–Dec resets) and flagged partial 2015.', ar: 'وضحت إمتى يختلف الـ YTD الميلادي عن المالي ونوّهت عن نقص 2015.' } },
    ],
    checklistPrompts: [
      { en: 'Explain Dec MoM drop as normal post-November (~1.9×) seasonality; check YoY (`M20`).', ar: 'فسّر نزول ديسمبر كموسمية طبيعية بعد نوفمبر (1.9×) وراجع YoY.' },
      { en: 'Show Calendar YTD resets Jan 1 while Fiscal YTD (`"30/6"`) resets Jul 1.', ar: 'بيّن إن YTD الميلادي يصفّر في يناير بينما المالي يصفّر في يوليو.' },
      { en: 'Flag partial 2015 (starts June) so 2016 YoY is never misrepresented.', ar: 'نوّه عن إن 2015 ناقصة (تبدأ يونيو).' },
    ],
    recommendedVisuals: {
      en: 'Page 4 Monthly Sales Line with Seasonality Band + side-by-side YoY (`M20`) and Fiscal YTD (`M18`) cards.',
      ar: 'خط المبيعات الشهرية مع شريط الموسمية وكروت YoY و Fiscal YTD في صفحة 4.',
    },
    recommendedAction: {
      en: 'Report December performance via YoY (`M20`), standardize executive finance cards on Fiscal YTD (`M18`, `"30/6"`), and annotate 2015 as a partial ramp-up year.',
      ar: 'قيّم ديسمبر عبر YoY (`M20`)، اعتمد Fiscal YTD (`"30/6"`) لتقارير المالية، وعلّم 2015 كسنة غير مكتملة.',
    },
    modelExecutiveScript:
      'Nile is not in crisis—a sharp December MoM drop is expected because November averages 1.9x a normal month. To judge true December momentum, we always read MoM alongside YoY (M20). On fiscal reporting, Calendar YTD (M17) accumulates from January 1 whereas Nile’s Fiscal YTD (M18, using year-end "30/6") resets on July 1—so in July, M18 shows 1 month of FY sales while M17 accumulates 7 months. Finally, we exclude partial 2015 (which began in June) from seasonality averages and flag it on any YoY chart.',
    shadyDefenseFeedback: [
      { en: 'Covers Dr. Shady Trap #16 ("Fiscal periods and seasonality: ask when calendar YTD and July–June FYTD differ; check June 2015 start").', ar: 'يغطي فخ د. شادي #16 بالكامل (السنة المالية يوليو–يونيو وبداية يونيو 2015).' },
    ],
  },

  /* ===================== 11. MISSING DATA 4-STEP PROTOCOL & BLIND IMPUTATION ===================== */
  {
    id: 't2-story-11',
    moduleId: 'da-power-query',
    sourceDeck: 'Nile DQ Audit · Ch. 2–3 Missing Data & Outliers',
    audience: 'analyst',
    title: {
      en: 'Missing Costs, Missing Emails & Extreme Orders: Dr. Shady’s 4-Step Protocol',
      ar: 'القيم الناقصة والشاذة في Nile: بروتوكول د. شادي ذو الـ 4 خطوات',
    },
    rawSituation: {
      en: 'Your DQ scan flags: **69 missing `Cost` cells** (`DQ-S19`), **567 missing customer emails** (`DQ-C03`), **15 missing `OrderID`s** (`DQ-S18`), **15 extreme quantities** (`DQ-S07`), and **10 decimal-shift `UnitPrice × 100` rows** (`DQ-S12`). A teammate proposes: "Fill all missing numbers with column Mean and delete every row with `|Z| > 3`!"',
      ar: 'فحص الجودة كشف: 69 قيمة `Cost` ناقصة (`DQ-S19`)، 567 إيميل ناقص (`DQ-C03`)، 15 `OrderID` ناقص (`DQ-S18`)، 15 كمية ضخمة (`DQ-S07`)، و 10 أسعار مضروبة في 100 (`DQ-S12`). زميلك اقترح: "املأ كل الناقص بالـ Mean وامسح أي صف `|Z| > 3`!"',
    },
    rawKpiSnapshot: [
      { label: 'DQ-S19 Missing Cost', value: '69 rows', note: { en: 'DimProduct has StandardCost', ar: 'موجود StandardCost في DimProduct' } },
      { label: 'DQ-C03 Missing Email', value: '567 rows', note: { en: 'Contact attribute', ar: 'بيان تواصل' } },
      { label: 'DQ-S07 & DQ-S12', value: '15 + 10 rows', note: { en: 'Qty & Price×100 outliers', ar: 'كميات وأسعار شاذة' } },
    ],
    kpiSnapshot: [
      { label: 'DQ-S19 Fix', value: 'StandardCost × Qty', note: { en: 'Master lookup, NOT global Mean!', ar: 'من جدول المنتجات مش متوسط عام!' } },
      { label: 'DQ-C03 / S18 Fix', value: 'Flag / Quarantine', note: { en: 'Never fabricate fake emails/IDs', ar: 'ممنوع اختراع إيميلات أو IDs' } },
      { label: 'DQ-S07 Fix (Ex. 15)', value: 'Flag >99.9th pct', note: { en: 'Keep flagged rows for audit', ar: 'علّمهم من غير حذف صامت' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Before you say Delete or Impute—walk me through the 4 steps, and tell me why different missing columns in Nile need DIFFERENT treatments!"',
      ar: 'د. شادي بيسألك: "قبل ما تقولي Delete أو Impute — امشي معايا في الـ 4 خطوات، وقولي ليه كل عمود ناقص في Nile محتاج علاج مختلف!"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "What happens to Nile’s Profit Margin % (`M04`) if you leave those 69 missing `Cost` cells as zero/blank?"',
      ar: 'سؤال متابعة: "إيه اللي هيحصل لهامش الربح (`M04`) لو سبت الـ 69 صف بتوع `Cost` فاضيين أو بصفر؟"',
    },
    followUpModelAnswer:
      'Power BI treats blank Cost as zero in sums, which overstates Gross Profit and inflates Profit Margin % above the true 30.2%. Imputing Cost from DimProduct[StandardCost] × Quantity preserves exact product economics without distorting variance like global Mean imputation.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Applied all 4 steps: Detection → Mechanism (MCAR/MAR/MNAR) → Tailored Approach → Validation.', ar: 'طبّقت الـ 4 خطوات: Detection → Mechanism → Approach → Validation.' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Explained business distortion of blind Mean imputation and blind deletion (erasing VIPs/fraud).', ar: 'وضحت أثر الحذف والتعويض العشوائي على القرار والربحية.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Matched exact Nile fixes: `DQ-S19` lookup (`StandardCost × Qty`), `DQ-C03` flag, `DQ-S18` quarantine, `DQ-S07` flag >99.9th pct.', ar: 'طابقت كل IssueID بعلاجه الدقيق في Nile.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Refused to claim MCAR/MAR/MNAR certainty from pattern alone without investigating source context.', ar: 'امتنعت عن الجزم بنوع الـ Missingness من النمط لوحده بدون فحص المصدر.' } },
    ],
    checklistPrompts: [
      { en: 'Recite the 4 steps: Detection, Mechanism, Approach, Validation.', ar: 'اذكر الـ 4 خطوات: Detection و Mechanism و Approach و Validation.' },
      { en: 'Show why `DQ-S19` uses `StandardCost × Qty`, `DQ-C03` flags, `DQ-S18` quarantines, `DQ-S07` flags without blind deletion.', ar: 'بيّن اختلاف علاج `DQ-S19` و `DQ-C03` و `DQ-S18` و `DQ-S07`.' },
      { en: 'Validate before/after profit margin (30.2%) and row counts.', ar: 'اثبت أثر المعالجة بالـ Validation قبل وبعد.' },
    ],
    recommendedVisuals: {
      en: 'DQ Issue Evidence Log (`IssueID`, Count, Mechanism Assumption, Treatment, Before/After Validation).',
      ar: 'جدول توثيق معالجة مشاكل الجودة (`IssueID`، العدد، نوع الفقد، العلاج، والتحقق قبل وبعد).',
    },
    recommendedAction: {
      en: 'Reject blanket Mean imputation and blind deletion; apply column-specific, validated Power Query rules across all 70 DQ IDs.',
      ar: 'ارفض التعويض والحذف العشوائي وطبّق قواعد مخصصة وموثقة لكل `IssueID` من الـ 70.',
    },
    modelExecutiveScript:
      'Blind Mean imputation and blind outlier deletion are the worst things we could do. We follow four steps: Detection, Mechanism check (MCAR/MAR/MNAR), column-specific Approach, and Validation. In Nile, 69 missing Cost rows (DQ-S19) are imputed accurately from DimProduct[StandardCost] times Quantity—not a global Mean that would mix laptops with socks. Missing emails (DQ-C03) are flagged rather than fabricated, 15 missing OrderIDs (DQ-S18) are quarantined since orders cannot be reconstructed, and extreme quantities (DQ-S07) are flagged above the 99.9th percentile for verification rather than silently deleted.',
    shadyDefenseFeedback: [
      { en: 'Hits Dr. Shady Traps #1, #2, and #3 in one cohesive defense—and aligns with Power Query Exercise 15 (flag >99.9th percentile without deleting).', ar: 'يغطي أفخاخ د. شادي #1 و #2 و #3 مع تمرين 15 في Power Query.' },
    ],
  },

  /* ===================== 12. CHANNEL PERFORMANCE & DISPERSION STABILITY ===================== */
  {
    id: 't2-story-12',
    moduleId: 'da-ch3-descriptive',
    sourceDeck: 'Nile Page 1 & Ch. 3 · Mean vs. Stability & Channel Risk',
    audience: 'executive',
    title: {
      en: 'Equal-Mean Channels & Positive vs. Negative Stability in Defense',
      ar: 'قناتان بنفس المتوسط: التشتت والاستقرار الإيجابي والسلبي في المناقشة',
    },
    rawSituation: {
      en: 'Two paid marketing channels show the **exact same average weekly ROAS (`2.0x`)**. Channel A stays tightly between **`1.9x–2.1x`** (`SD = 0.08`), while Channel B swings wildly from **`0.4x` to `3.6x`** (`SD = 1.15`). Meanwhile, a third channel stays rock-solid between **`0.55x–0.65x`** every week (`SD = 0.04`).',
      ar: 'قناتين تسويق ليهم **نفس متوسط الـ ROAS الأسبوعي (`2.0x`)**. قناة A مستقرة بين **`1.9x–2.1x`** (`SD = 0.08`)، وقناة B بتتذبذب بين **`0.4x` و `3.6x`** (`SD = 1.15`). بينما قناة C مستقرة جداً بين **`0.55x–0.65x`** كل أسبوع (`SD = 0.04`)!',
    },
    rawKpiSnapshot: [
      { label: 'Channel A', value: 'Mean 2.0x', note: { en: 'Range 1.9–2.1x (SD 0.08)', ar: 'تشتت قليل جداً' } },
      { label: 'Channel B', value: 'Mean 2.0x', note: { en: 'Range 0.4–3.6x (SD 1.15)', ar: 'تذبذب عالي (ذيل 0.4x)' } },
      { label: 'Channel C', value: 'Mean 0.6x', note: { en: 'Range 0.55–0.65x (SD 0.04)', ar: 'استقرار حول خسارة!' } },
    ],
    kpiSnapshot: [
      { label: 'Channel A Verdict', value: 'Predictable Core', note: { en: 'Tight SD around target', ar: 'استقرار إيجابي' } },
      { label: 'Channel B Verdict', value: 'High Upside & Risk', note: { en: 'Investigate 3.6x vs 0.4x drivers!', ar: 'افحص سبب الصعود والهبوط!' } },
      { label: 'Channel C Verdict', value: 'Negative Stability', note: { en: 'Consistently losing money!', ar: 'استقرار سلبي (فشل مستمر)!' } },
    ],
    shadyTrapPrompt: {
      en: 'Dr. Shady asks: "Channels A and B have the exact same Mean (2.0x), and Channel C has the LOWEST standard deviation of all (0.04). Should we fund Channel C for maximum stability?"',
      ar: 'د. شادي بيسألك: "قناة A و B ليهم نفس الـ Mean (`2.0x`)، وقناة C ليها أقل Standard Deviation على الإطلاق (`0.04`)! نموّل قناة C عشان هي الأكثر استقراراً؟"',
    },
    followUpPrompt: {
      en: 'Follow-Up Objection: "Would you kill Channel B completely because of its high SD, or investigate it first?"',
      ar: 'سؤال متابعة: "طيب تلغي قناة B خالص عشان الـ SD بتاعها عالي، ولا تعمل إيه الأول؟"',
    },
    followUpModelAnswer:
      'Never kill Channel B blindly—just like University B’s 120 ceiling, Channel B’s 3.6x weeks prove high upside potential! Segment Channel B by campaign, landing page, and season (e.g. November peak vs. off-peak) to replicate the 3.6x winners and pause the 0.4x losers.',
    rubricChecks: [
      { pillar: 'intuition', weight: 35, criterion: { en: 'Rejected funding Channel C by identifying Negative Stability (low SD around a losing Mean < 1.0x).', ar: 'رفضت تمويل قناة C وحددت إنها Negative Stability (تشتت قليل حول متوسط خاسر).' } },
      { pillar: 'impact', weight: 30, criterion: { en: 'Allocated predictable core budget to Channel A, paused/rebuilt Channel C, and segmented Channel B’s winners vs. losers.', ar: 'خصصت الميزانية الأساسية لـ A، أوقفت/عدّلت C، وحلّلت أسباب قمم وهبوط B.' } },
      { pillar: 'technical', weight: 20, criterion: { en: 'Contrasted Mean + SD together (A `SD 0.08` vs. B `SD 1.15` vs. C `SD 0.04` below 1.0x red threshold).', ar: 'جمعت بين قراءة Mean و SD معاً وربطتها بحدود ROAS.' } },
      { pillar: 'traps', weight: 15, criterion: { en: 'Avoided calling high SD "always bad" (recognized upside ceiling in B) and avoided confusing low SD with high quality.', ar: 'تجنبت فخ "التشتت العالي دايماً وحش" وفخ "الاستقرار لوحده يعني نجاح".' } },
    ],
    checklistPrompts: [
      { en: 'Classify Channel C as **Negative Stability** (predictably losing money below 1.0x).', ar: 'صنّف قناة C كـ **Negative Stability** (خسارة مستقرة).' },
      { en: 'Use Channel A for predictable core budget planning (tight SD).', ar: 'اعتمد قناة A للميزانية الأساسية المستقرة.' },
      { en: 'Diagnose Channel B’s 3.6x highs vs. 0.4x lows instead of deleting it blindly.', ar: 'حلّل أسباب صعود 3.6x وهبوط 0.4x في قناة B قبل أي قرار إلغاء.' },
    ],
    recommendedVisuals: {
      en: 'Page 2 Spend vs. ROAS Scatter Plot + weekly ROAS trend / Box Plot showing dispersion by channel.',
      ar: 'Scatter Plot في صفحة 2 مع خط أسبوعي أو Box Plot يوضح التشتت لكل قناة.',
    },
    recommendedAction: {
      en: 'Keep Channel A as the predictable core, pause Channel C (Negative Stability), and segment Channel B by campaign/season to isolate what drives its 3.6x ceiling vs. 0.4x floor.',
      ar: 'اعتمد قناة A للأساس المستقر، أوقف قناة C (Negative Stability)، وافحص حملات قناة B لتكرار الـ 3.6x وإيقاف الـ 0.4x.',
    },
    modelExecutiveScript:
      'Definitely not—Channel C is a textbook case of Negative Stability: its tiny 0.04 standard deviation only proves it loses money predictably every week at 0.6x ROAS (Red zone). Between the two 2.0x channels, Channel A is our predictable core for steady budget planning, while Channel B’s wide 1.15 SD carries both downside risk (0.4x) and elite upside (3.6x). I recommend pausing Channel C, anchoring base spend on Channel A, and segmenting Channel B by campaign and seasonality so we scale its 3.6x winners and cut its 0.4x drags.',
    shadyDefenseFeedback: [
      { en: 'Directly reflects Dr. Shady’s Week 6 lecture core ("Stability alone is NOT proof of good performance—always read Mean and Dispersion together!").', ar: 'يعكس جوهر محاضرة الأسبوع السادس لد. شادي: الاستقرار لوحده مش دليل كفاءة — اقرأ المتوسط والتشتت معاً!' },
    ],
  },
];
