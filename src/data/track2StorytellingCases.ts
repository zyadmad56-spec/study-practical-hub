import { StorytellingCase } from '../types';

export const TRACK2_STORYTELLING_CASES: StorytellingCase[] = [
  {
    id: 't2-story-1',
    moduleId: 'da-ch3-descriptive',
    sourceDeck: 'Ch. 03 · Two Suppliers Case',
    audience: 'manager',
    title: {
      en: 'Two Suppliers with Identical 10-Day Lead Time',
      ar: 'اختيار المورد: الاتنين متوسطهم 10 أيام، نختار مين؟',
    },
    rawSituation: {
      en: 'Procurement wants to sign an annual contract. Both Supplier A (Dawson) and Supplier B (J.C. Clark) deliver in an average of **10.0 days**. A junior analyst recommends splitting orders 50/50 because "their performance is identical."',
      ar: 'قسم المشتريات عايز يمضي عقد سنوي. المورد A (Dawson) والمورد B (J.C. Clark) الاتنين متوسط التوصيل عندهم **10 أيام**. محلل قال نقسم الأوردرات بالنص لأن الاتنين زي بعض!',
    },
    kpiSnapshot: [
      { label: 'Supplier A Mean', value: '10.0 days', note: { en: 'Range: 9–11 days', ar: 'المدى: 9 إلى 11 يوم' } },
      { label: 'Supplier B Mean', value: '10.0 days', note: { en: 'Range: 7–15 days', ar: 'المدى: 7 إلى 15 يوم' } },
      { label: 'Safety Buffer Risk', value: 'High on B', note: { en: '5-day late tail', ar: 'ديل تأخير يوصل لـ 15 يوم' } },
    ],
    shadyTrapPrompt: {
      en: '"The `Mean` is 10 days for both suppliers, so they are equally reliable—right?" Wait for Dr. Shady: **"هو الـ `Mean` لوحده يكفي؟ فكر في مثال الموردين!"**',
      ar: 'سؤال الفخ من د. شادي: "الـ `Mean` هنا 10 وهنا 10، يبقى الموردين زي بعض بالظبط صح؟ هو الـ `Mean` لوحده يكفي؟"',
    },
    checklistPrompts: [
      { en: 'Reject Mean-only evaluation immediately and cite Range / Standard Deviation.', ar: 'ارفض التقييم بالـ Mean لوحده واذكر الـ Range والـ Standard Deviation.' },
      { en: 'Quantify the operational consequence (15-day tail causes factory stockouts or excess safety stock).', ar: 'اربط التشتت بأثره على الشغل (التأخير لـ 15 يوم يوقف خط الإنتاج أو يجبرنا نخزن زيادة).' },
      { en: 'Give a clear recommendation (Primary contract to Dawson; use Clark only with SLA penalties or non-critical items).', ar: 'اقترح قرار واضح: العقد الأساسي لـ Dawson، و Clark للطوارئ بشرط جزائي.' },
    ],
    recommendedVisuals: {
      en: 'Side-by-side **Box Plot** or **Error Bar / Range Strip Chart** comparing lead-time spread (9–11 vs. 7–15 days) against the SLA deadline.',
      ar: 'استخدم **Box Plot** أو رسم **Range** جنب بعض عشان المدير يشوف بعينه فرق التشتت بين 9–11 و 7–15 يوم.',
    },
    recommendedAction: {
      en: 'Award primary volume to Supplier A (Dawson) for predictable Just-in-Time scheduling and avoid costly safety-stock buffers.',
      ar: 'ادي الحصة الأساسية للمورد A (Dawson) عشان ثبات مواعيده ووفر تكلفة المخزون الاحتياطي.',
    },
    modelExecutiveScript:
      'Although both suppliers average 10 days, averages hide operational risk. Supplier A delivers consistently between 9 and 11 days, whereas Supplier B swings from 7 to 15 days. That 5-day late tail forces us to hold expensive safety stock or risk production stoppages. I recommend awarding our primary SLA contract to Supplier A for core inventory and keeping Supplier B strictly as a secondary backup with late-delivery penalties.',
    shadyDefenseFeedback: [
      {
        en: 'Dr. Shady checks whether you translated `Variance / SD` into **business cost** (stockouts & safety stock) rather than reciting textbook formulas.',
        ar: 'د. شادي هيركز إنك ترجمت التشتت لفلوس وتكلفة مخزون وتوقف مصنع، مش مجرد تعريف نظري للـ `Standard Deviation`.',
      },
    ],
  },
  {
    id: 't2-story-2',
    moduleId: 'da-ch3-descriptive',
    sourceDeck: 'Ch. 03 · Mean vs. Median Balance',
    audience: 'executive',
    title: {
      en: 'Right-Skewed Customer Spend: Mean vs. Median Distortion',
      ar: 'مبيعات العملاء الـ Skewed: لما الـ Mean يضحك على الإدارة',
    },
    rawSituation: {
      en: 'Lotus Egypt leadership wants to launch a loyalty tier threshold. 95% of shoppers spend 400–900 EGP per order, while 20 wholesale B2B buyers spend 45,000 EGP. The dashboard card shows **Mean Order = 2,150 EGP**, and executives plan a "Spend 2,000 EGP for Free Shipping" promo.',
      ar: 'الإدارة عايزة تحدد حد أدنى للشحن المجاني. 95% من العملاء فاتورتهم 400–900 جنيه، لكن في 20 عميل B2B فاتورتهم 45,000 جنيه. الكارت بيقول `Mean` = 2,150 جنيه، والمدير قرر يطلب 2,000 جنيه للشحن المجاني!',
    },
    kpiSnapshot: [
      { label: 'Mean Order Value', value: '2,150 EGP', note: { en: 'Pulled by 20 B2B whales', ar: 'مسحوب لفوق بـ 20 فاتورة B2B' } },
      { label: 'Median (Q2)', value: '620 EGP', note: { en: 'True 50/50 middle', ar: 'العميل الحقيقي في النص' } },
      { label: 'IQR (Q1–Q3)', value: '450–810 EGP', note: { en: 'Core retail band', ar: 'نطاق الـ 50% الأساسيين' } },
    ],
    shadyTrapPrompt: {
      en: '"The `Mean` is 2,150 EGP, so setting free shipping at 2,000 EGP is slightly below average—easy for customers to reach, right?"',
      ar: 'الفخ: "الـ `Mean` 2,150 جنيه، يبقى لو عملنا الشحن المجاني عند 2,000 جنيه كده سهل على أغلب العملاء، صح؟"',
    },
    checklistPrompts: [
      { en: 'Explain Mean as a Balance Point pulled right by the 20 B2B outliers vs. Median as the 50/50 middle.', ar: 'اشرح إن الـ `Mean` نقطة توازن مسحوبة بالـ 20 فاتورة الكبيرة، بينما الـ `Median` هو الـ 50% الحقيقية.' },
      { en: 'State why a 2,000 EGP promo will alienate >90% of retail shoppers.', ar: 'وضح إن حد الـ 2,000 جنيه بعيد جداً عن الـ `Median` (620 جنيه) وهيفشل مع أغلب العملاء.' },
      { en: 'Propose segmenting Retail vs. B2B and anchoring the promo near Q3 (~850–900 EGP).', ar: 'اقترح فصل الـ B2B عن الأفراد، وتحديد الحد قرب الـ Q3 (حوالي 850–900 جنيه).' },
    ],
    recommendedVisuals: {
      en: 'A **Histogram with Mean vs. Median vertical reference lines**, paired with two KPI Cards (Retail Median vs. B2B Segment).',
      ar: 'رسمة **Histogram** عليها خطين رأسيين (خط للـ `Mean` وخط للـ `Median`) عشان الديل اليمين يبان فوراً.',
    },
    recommendedAction: {
      en: 'Separate B2B wholesale from B2C retail reporting and set the B2C free-shipping threshold at 850 EGP (just above Q3) to lift basket size realistically.',
      ar: 'افصل تقارير الـ B2B عن الأفراد، وحط حد الشحن المجاني عند 850 جنيه (فوق الـ Q3 بشوية) عشان تزود السلة فعلاً.',
    },
    modelExecutiveScript:
      'Our 2,150 EGP mean order value is distorted by 20 high-value B2B orders and does not represent our typical retail shopper, whose median order is 620 EGP with an interquartile range of 450 to 810 EGP. Setting free shipping at 2,000 EGP puts the threshold out of reach for over 90 percent of customers and will fail to lift conversion. I recommend separating B2B wholesale from retail analytics and setting the retail free-shipping threshold at 850 EGP—just above our third quartile—to motivate realistic upsells.',
    shadyDefenseFeedback: [
      {
        en: 'Never propose deleting the 20 B2B orders! Segmenting them preserves real revenue while fixing retail pricing decisions.',
        ar: 'إياك تقول نمسح أوردرات الـ B2B! احنا بنفصلهم كـ Segment مش بنمسح فلوس الشركة.',
      },
    ],
  },
  {
    id: 't2-story-3',
    moduleId: 'da-ch3-descriptive',
    sourceDeck: 'Ch. 03 · Two Universities & Stability',
    audience: 'manager',
    title: {
      en: 'Two Branches / Universities: Positive vs. Negative Stability',
      ar: 'تقييم فرعين أو جامعتين: فرق Positive vs Negative Stability',
    },
    rawSituation: {
      en: 'Two retail branches (Alexandria & Giza) both achieved a **75% Customer Satisfaction Score**. Alexandria scores range 60–100 (SD 10.8), while Giza scores range 40–120 (SD 23.7). Meanwhile, a third branch (Tanta) scores 52–56 consistently (Mean 54%, SD 1.5).',
      ar: 'فرعين (إسكندرية والجيزة) الاتنين متوسط تقييمهم **75%**. إسكندرية من 60 لـ 100 (`SD = 10.8`)، والجيزة من 40 لـ 120 (`SD = 23.7`). وفرع تالت (طنطا) ثابت عند 52–56% (`SD = 1.5`).',
    },
    kpiSnapshot: [
      { label: 'Branch A (Alex)', value: 'Mean 75 · SD 10.8', note: { en: 'Positive stability', ar: 'ثبات إيجابي مضمون' } },
      { label: 'Branch B (Giza)', value: 'Mean 75 · SD 23.7', note: { en: 'High risk + elite stars', ar: 'تباين حاد: كوارث + نجوم' } },
      { label: 'Branch C (Tanta)', value: 'Mean 54 · SD 1.5', note: { en: 'Negative stability!', ar: 'ثبات سلبي (فشل مستمر)!' } },
    ],
    shadyTrapPrompt: {
      en: '"Tanta has the lowest `SD` (1.5), so Tanta is our most stable and best-managed branch—right?"',
      ar: 'الفخ: "طنطا عندها أقل `SD` (1.5)، يعني دي أكتر فرع مستقر ومضمون عندكم صح؟"',
    },
    checklistPrompts: [
      { en: 'Distinguish Positive Stability (Alex: low SD around strong 75) from Negative Stability (Tanta: low SD trapped at 54%).', ar: 'فرق بين `Positive Stability` (إسكندرية) و `Negative Stability` (طنطا ثابتة على الفشل).' },
      { en: 'Explain Giza high SD as needing targeted coaching on the bottom tail while scaling its top performers.', ar: 'فسر إن الجيزة محتاجة تدخل عاجل في القاع (40) وتكريم/نقل خبرة القمة (120).' },
      { en: 'Mention potential confounding factors (e.g., store footfall difficulty or regional expectations).', ar: 'اذكر احتمال وجود `Confounding Factor` زي اختلاف طبيعة العملاء أو صعوبة السوق.' },
    ],
    recommendedVisuals: {
      en: 'A **Mean vs. Standard Deviation Scatter Plot (4-Quadrant Matrix)** showing Good-Stable, Good-Volatile, Poor-Stable, Poor-Volatile.',
      ar: 'رسمة **Scatter Plot** (المحور الأفقي Mean والرأسي SD) متقسمة 4 أرباع عشان تبان طنطا في ربع الـ Negative Stability فوراً.',
    },
    recommendedAction: {
      en: 'Intervene immediately at Tanta (systemic process failure), coach underperforming shifts in Giza, and standardize Alexandria best practices.',
      ar: 'تدخل إداري شامل في طنطا (مشكلة نظام)، تدريب الورديات الضعيفة في الجيزة، وتعميم أسلوب إسكندرية.',
    },
    modelExecutiveScript:
      'Low variance is only desirable when paired with strong performance. Tanta has our lowest standard deviation at 1.5, but it is locked in negative stability around 54 percent—indicating a systemic operational bottleneck that requires immediate process intervention. Meanwhile, Alexandria and Giza both average 75 percent, yet Alexandria offers consistent quality assurance while Giza combines elite top performers with failing shifts. We should replicate Alexandria standards nationwide, coach Giza bottom-quartile shifts, and audit Tanta management urgently.',
    shadyDefenseFeedback: [
      {
        en: 'Calling out **Negative Stability** directly shows Dr. Shady you understand both location and spread together.',
        ar: 'مجرد ما تذكر مصطلح `Negative Stability` هتثبت إنك فاهم إن الثبات لوحده مش ميزة.',
      },
    ],
  },
  {
    id: 't2-story-4',
    moduleId: 'da-ch3-descriptive',
    sourceDeck: 'DR_SHADY_DNA · Red Flag #1–3',
    audience: 'analyst',
    title: {
      en: 'Missing Emails & $40,000 Outlier: Never Clean Blindly',
      ar: 'الإيميلات الناقصة وفاتورة الـ 40,000: إياك تمسح أو تعوض عمياني',
    },
    rawSituation: {
      en: 'In `dim_customers`, 374 emails are `null`. Meanwhile, `Fact_Orders` has an order of `40,000 EGP` (Z-score = +4.8). A teammate suggests: "Fill missing emails with `unknown@lotus.eg` and delete every order where `|Z| > 3`."',
      ar: 'في جدول العملاء في 374 إيميل فاضي، وفي المبيعات في أوردر بـ 40,000 جنيه (`Z-score = +4.8`). زميلك بيقترح نمسح أي أوردر `|Z| > 3` ونملا الفراغات أوتوماتيك!',
    },
    kpiSnapshot: [
      { label: 'Missing Emails', value: '374 rows (~12%)', note: { en: 'Check MCAR/MAR/MNAR', ar: 'افحص سبب الغياب الأول' } },
      { label: 'Extreme Order', value: '40,000 EGP', note: { en: 'Z = +4.8 (Fraud vs. B2B?)', ar: 'احتيال ولا عميل B2B؟' } },
    ],
    shadyTrapPrompt: {
      en: '"Why waste time investigating? Delete `|Z| > 3` outliers so the histogram looks clean!" — Dr. Shady: **"دي أسوأ حاجة ممكن نعملها!"**',
      ar: 'الفخ: "ما تمسح أي `Outlier` فوق 3 عشان الرسمة تطلع نضيفة!" — د. شادي: **"دي أسوأ حاجة ممكن نعملها!"**',
    },
    checklistPrompts: [
      { en: 'Diagnose missingness mechanism (MCAR / MAR / MNAR) before choosing deletion, flagging, or imputation.', ar: 'شخص سبب غياب الداتا الأول (MCAR / MAR / MNAR) — مثلاً هل عملاء الـ Cash في الفروع مبيسيبوش إيميل؟' },
      { en: 'Never delete a statistical outlier without root-cause verification (Genuine B2B/VIP vs. Fraud vs. Data Entry typo).', ar: 'ممنوع مسح أي Outlier قبل ما نتأكد: هل هو غلطة إدخال، ولا Fraud، ولا عميل VIP/B2B حقيقي؟' },
      { en: 'Show how to handle it cleanly (flag/segment B2B or report Median + IQR alongside Mean).', ar: 'اقترح الحل العملي: نعمل Flag للـ B2B أو نعرض Median + IQR جنب الـ Mean.' },
    ],
    recommendedVisuals: {
      en: 'Use a **Missingness Breakdown Bar Chart by Channel (In-Store vs. Online)** and an **Outlier Inspection Table** sorted by Z-score.',
      ar: 'اعمل Bar Chart لنسبة الإيميلات الناقصة حسب القناة (أونلاين vs فرع)، وجدول مراجعة لأعلى قيم Z-score.',
    },
    recommendedAction: {
      en: 'Audit the 40,000 EGP order against payment/invoice logs before modeling, and label blank in-store emails as "Not Collected (In-Store)" rather than fabricating fake addresses.',
      ar: 'راجع فاتورة الـ 40,000 في السجلات الأول، وصنف الإيميلات الناقصة كـ "Not Collected" بدل اختراع إيميلات وهمية.',
    },
    modelExecutiveScript:
      'Deleting statistical outliers blindly can erase genuine VIP or B2B revenue—or hide real fraud. Before removing any transaction with Z-score above 3, we must verify whether the 40,000 EGP order is a data-entry typo, fraudulent charge, or valid corporate purchase. If valid, we keep it in financial totals and create a dedicated B2B segment flag while using Median and IQR for retail benchmarks. Similarly, for the 374 missing emails, we first check if missingness is systematic—such as cash walk-in buyers skipping email capture—rather than blindly imputing synthetic placeholders.',
    shadyDefenseFeedback: [
      {
        en: 'Remember the golden rule: **Distinguish true error from rare business value** before touching a single row.',
        ar: 'افتكر دايماً: فرق بين غلطة إدخال (Data Error) وقيمة حقيقية نادرة (High-Value Event) قبل ما تمسح صف.',
      },
    ],
  },
  {
    id: 't2-story-5',
    moduleId: 'da-ch4-kpis-storytelling',
    sourceDeck: 'Ch. 04 · Slides 6–14',
    audience: 'executive',
    title: {
      en: 'Transforming Raw Counts ("10,000 Orders" / "5,000L Fuel") into Real KPIs',
      ar: 'تحويل الرقم الخام ("10,000 أوردر") لـ KPI حقيقي قابل للقرار',
    },
    rawSituation: {
      en: 'A fleet & operations analyst reports to the CEO: "Good news! On Monday we processed **10,000 orders**, and our delivery vans used **5,000 liters of fuel**." The CEO stares back and asks: "So... is that good or terrible?"',
      ar: 'محلل قال للـ CEO: "خبر حلو! يوم الاتنين عملنا **10,000 أوردر**، وعربيات التوصيل استهلكت **5,000 لتر بنزين**." الـ CEO بصله وقاله: "طب ده حلو ولا كارثة؟"',
    },
    kpiSnapshot: [
      { label: 'Raw Orders', value: '10,000', note: { en: 'No denominator or target!', ar: 'مفيش مقارنة ولا Target!' } },
      { label: 'Raw Fuel', value: '5,000 Liters', note: { en: 'Missing km & baseline', ar: 'ناقص المسافة والشهر اللي فات' } },
      { label: 'True KPI Example', value: '+15% L/km MoM', note: { en: 'Actionable efficiency alert', ar: 'مؤشر حقيقي لصيانة العربيات' } },
    ],
    shadyTrapPrompt: {
      en: '"10,000 orders is a huge number—why isn\'t that a strong KPI?" — Dr. Shady: **"إنت كده جايبلي Data خام... فين الـ Ratio؟ فين الـ Target؟"**',
      ar: 'الفخ: "10,000 أوردر ده رقم ضخم، ليه مينفعش نسميه KPI؟" — د. شادي: **"ده رقم أعمى... قولي الرقم ده معناه إيه للـ Manager؟"**',
    },
    checklistPrompts: [
      { en: 'Explain why raw numbers lack denominator, time baseline, or strategic target.', ar: 'اشرح إن الرقم الخام مفيهوش مقام (Denominator) ولا مقارنة زمنية ولا Target.' },
      { en: 'Convert raw counts into normalized Rate / Percentage / Ratio KPIs.', ar: 'حول الأرقام الخام لـ Rate أو Percentage أو Ratio.' },
      { en: 'Tie the normalized KPI directly to a concrete operational action.', ar: 'اربط الـ KPI الجديد بقرار عملي فوري (زي صيانة العربيات أو تعديل المسارات).' },
    ],
    recommendedVisuals: {
      en: 'A **KPI Card with Callout + Reference Label (% vs. Last Month & Target)** plus a trend sparkline.',
      ar: 'كارت **KPI Card** حديث فيه الرقم النسبي وتحته نسبة التغير مقارنة بالشهر اللي فات والـ Target.',
    },
    recommendedAction: {
      en: 'Replace raw counts on executive slides with `Fuel Consumption per km (+15% MoM)` and `Order Fulfillment Rate (94% vs. 98% Target)`.',
      ar: 'امسح الأرقام المطلقة من شاشة الـ CEO وحط مكانها استهلاك اللتر لكل كم مقارنة بالشهر الماضي ونسبة تحقق الـ Target.',
    },
    modelExecutiveScript:
      'Raw totals like 10,000 orders or 5,000 liters of fuel are raw data, not KPIs—without a denominator or baseline, executives cannot tell whether performance improved or deteriorated. When we normalize fuel against distance traveled and compare it to last month, we uncover a 15 percent increase in fuel consumption per kilometer. That normalized rate immediately triggers a concrete operational action: auditing van maintenance schedules and optimizing delivery routes.',
    shadyDefenseFeedback: [
      {
        en: 'Always remember Chapter 4: a KPI is a **rate, ratio, average, or percentage** tied to a goal—never an isolated raw count.',
        ar: 'قاعدة شابتر 4 الأساسية: الـ KPI لازم يكون `Rate` أو `Ratio` أو `Average` أو `Percentage` مربوط بهدف!',
      },
    ],
  },
  {
    id: 't2-story-6',
    moduleId: 'da-ch4-kpis-storytelling',
    sourceDeck: 'Ch. 04 · Web Search & Funnel KPIs',
    audience: 'manager',
    title: {
      en: 'E-Commerce Funnel Leak: Zero-Result vs. Zero-Yield Searches',
      ar: 'تشخيص تسرب المتجر: فرق Zero-Result vs Zero-Yield Searches',
    },
    rawSituation: {
      en: 'Website traffic rose 25%, yet Order Conversion Rate dropped. Web analytics shows: `% Visitors Using Search = 38%`, `% Zero Result Searches = 4%`, and `% Zero Yield Searches = 41%`. The merchandising team proposes buying 500 new SKUs immediately.',
      ar: 'زيارات الموقع زادت 25% بس الـ Conversion Rate وقع! الداتا بتقول: 38% بيستخدموا البحث، `Zero Result = 4%`، لكن `Zero Yield = 41%`! فريق البضاعة عايز يشتري 500 منتج جديد فوراً.',
    },
    kpiSnapshot: [
      { label: 'Search Usage', value: '38%', note: { en: 'High-intent shoppers', ar: 'عملاء جاهزين للشراء' } },
      { label: 'Zero Result %', value: '4%', note: { en: 'Small catalog/synonym gap', ar: 'نقص بسيط جداً' } },
      { label: 'Zero Yield %', value: '41%', note: { en: 'Shown results, ZERO clicks!', ar: 'نتايج بتظهر ومحدش بيضغط!' } },
    ],
    shadyTrapPrompt: {
      en: '"Searchers are leaving without buying, so we obviously lack inventory—let\'s buy 500 new products!" Wait: **check Zero-Result vs. Zero-Yield!**',
      ar: 'الفخ: "العملاء بيبحثوا ومبيشتروش، يبقى البضاعة ناقصة ولازم نشتري 500 منتج!" — هل ده التشخيص الصح؟',
    },
    checklistPrompts: [
      { en: 'Contrast Zero-Result (no products found = inventory/synonym gap) vs. Zero-Yield (products shown, 0 clicks = ranking/relevance/price problem).', ar: 'فرق بين Zero-Result (مفيش نتايج) و Zero-Yield (في نتايج بس محدش بيفتحها).' },
      { en: 'Prove why buying 500 new SKUs wastes capital when Zero-Result is only 4%.', ar: 'اشرح ليه شراء 500 منتج جديد تضييع فلوس لأن Zero-Result 4% بس!' },
      { en: 'Recommend fixing search relevance ranking, thumbnails, and pricing visibility on top Zero-Yield queries.', ar: 'اقترح إصلاح ترتيب نتائج البحث (Search Ranking) والصور والأسعار لأكتر كلمات فيها Zero-Yield.' },
    ],
    recommendedVisuals: {
      en: 'A **Funnel Chart** (Visits -> Search -> Result Click -> Cart Start -> Order Complete) + **Top 10 Zero-Yield Keywords Table**.',
      ar: 'رسمة **Funnel Chart** للرحلة كلها + جدول بأكتر 10 كلمات بحث فيها `Zero Yield`.',
    },
    recommendedAction: {
      en: 'Halt the emergency inventory purchase; prioritize search-ranking tuning and competitive pricing checks on the top 20 Zero-Yield search terms.',
      ar: 'وقف شراء البضاعة الجديدة دلوقتي، وركز على تعديل خوارزمية ترتيب البحث ومراجعة الأسعار.',
    },
    modelExecutiveScript:
      'Buying 500 new SKUs will not solve this conversion drop because only 4 percent of searches return zero results. The real leak is our 41 percent zero-yield search rate: high-intent shoppers are seeing search results, yet refusing to click a single product. That points to poor search relevance ranking, unattractive product cards, or uncompetitive pricing rather than missing stock. Before spending capital on new inventory, we should audit the top 20 zero-yield queries and fix our search ranking logic.',
    shadyDefenseFeedback: [
      {
        en: 'Pinpointing **Zero-Yield (41%) vs. Zero-Result (4%)** turns a generic traffic complaint into a surgical UX & pricing fix.',
        ar: 'تحديد الفرق بين `Zero-Yield` و `Zero-Result` هو اللي بيفرق المحلل الفاهم عن اللي بيردد أرقام وخلاص.',
      },
    ],
  },
  {
    id: 't2-story-7',
    moduleId: 'da-ch4-kpis-storytelling',
    sourceDeck: 'Ch. 04 · Retail & Retention Formulas',
    audience: 'executive',
    title: {
      en: 'Leaking Bucket Retention (CRR) & Basket Decomposition (ATV = UPT * AP)',
      ar: 'خدعة العملاء الجدد في CRR وتشريح الفاتورة (ATV = UPT * AP)',
    },
    rawSituation: {
      en: 'Marketing celebrates: "We started Q1 with 1,000 customers, acquired 400 new ones, and ended with 1,050—so retention is 105%!" Meanwhile, Retail ATV jumped 18% while Units Per Transaction (UPT) fell.',
      ar: 'التسويق بيحتفل: "بدأنا الربع بـ 1,000 عميل، جبنا 400 عميل جديد، وقفلنا بـ 1,050 عميل — يعني احتفظنا بـ 105%!" وفي نفس الوقت متوسط الفاتورة `ATV` زاد 18% بس عدد القطع `UPT` قل!',
    },
    kpiSnapshot: [
      { label: 'True CRR', value: '65%', note: { en: '((1050 - 400) / 1000) * 100', ar: 'لازم تطرح الـ 400 الجدد!' } },
      { label: 'Churn Rate (CCR)', value: '35%', note: { en: '350 existing customers lost!', ar: 'خسرنا 350 عميل قديم!' } },
      { label: 'ATV Driver', value: 'AP up, UPT down', note: { en: 'Price inflation, smaller baskets', ar: 'زيادة أسعار مش زيادة قطع' } },
    ],
    shadyTrapPrompt: {
      en: '"Ending customers (1,050) > Starting customers (1,000), so nobody is churning! Why worry?"',
      ar: 'الفخ: "عدد العملاء زاد من 1,000 لـ 1,050، يعني محدش بيمشي! قلقان ليه؟"',
    },
    checklistPrompts: [
      { en: 'Compute true `CRR = ((End - New) / Start) * 100 = 65%`, exposing a 35% Churn Rate (`CCR`).', ar: 'احسب `CRR = ((1050 - 400) / 1000) * 100 = 65%` واكشف إننا خسرنا 35% من عملاءنا القدام!' },
      { en: 'Decompose `ATV = UPT * AP` to explain that higher prices (AP), not cross-selling (UPT), drove ATV up.', ar: 'فكك `ATV = UPT * AP` ووضح إن الزيادة من رفع الأسعار (`AP`) مش من بيع قطع أكتر (`UPT`).' },
      { en: 'Warn about long-term LTV erosion if 35% churn continues while acquisition hides the leak.', ar: 'حذر الإدارة إن الإعلانات بتغطي على تسرب خطير في ولاء العملاء.' },
    ],
    recommendedVisuals: {
      en: 'A **Customer Bridge / Waterfall Chart** (Start 1,000 - Churned 350 + New 400 = 1,050) plus an **ATV Driver Decomposition Bar (UPT vs. AP)**.',
      ar: 'رسمة **Waterfall Chart** للعملاء (بداية 1000 - مفقود 350 + جدد 400 = 1050) وكمان مقارنة `UPT` مع `AP`.',
    },
    recommendedAction: {
      en: 'Shift part of the acquisition budget into win-back loyalty campaigns and bundle offers to lift UPT.',
      ar: 'وجه جزء من ميزانية الإعلانات لبرامج استرجاع العملاء القدام وعروض الـ Bundles عشان ترفع الـ UPT.',
    },
    modelExecutiveScript:
      'Total customer count grew only because 400 newly acquired buyers masked the loss of 350 existing customers. Using the true Customer Retention formula—subtracting new acquisitions from ending customers—our retention rate is 65 percent and churn is 35 percent, creating a leaking-bucket problem. At the same time, decomposing Average Transaction Value into Units Per Transaction times Average Price shows that ATV rose purely from higher unit prices while basket size shrank. We must rebalance spend toward retention and bundling before rising churn erodes our customer lifetime value.',
    shadyDefenseFeedback: [
      {
        en: 'Remember the identity `CRR + CCR = 100%`. Retention can NEVER exceed 100%!',
        ar: 'افتكر المعادلة: `CRR + CCR = 100%` — مستحيل نسبة الاحتفاظ تبقى فوق 100%!',
      },
    ],
  },
  {
    id: 't2-story-8',
    moduleId: 'da-ch4-kpis-storytelling',
    sourceDeck: 'DR_SHADY_DNA · Red Flag #12 & Ch. 04 MROI',
    audience: 'executive',
    title: {
      en: 'Inflated Campaign ROAS / MROI (Mixing Organic Traffic into Paid Return)',
      ar: 'نفخ عائد الإعلانات (ROAS / MROI): خلط الأورجانيك مع الحملة',
    },
    rawSituation: {
      en: 'The Performance Marketing lead presents a slide claiming **ROAS = 12x** on a 100,000 EGP ad campaign because total company revenue that week was 1,200,000 EGP. Yet your Power BI model shows 850,000 EGP came from orders where `campaign_id` is `BLANK`.',
      ar: 'مدير التسويق فرحان وبيقول حققنا **ROAS = 12x** على حملة بـ 100 ألف جنيه لأن مبيعات الشركة في الأسبوع ده كانت 1.2 مليون! بس موديل Power BI بيقول إن 850 ألف منهم `campaign_id` فاضي (Organic).',
    },
    kpiSnapshot: [
      { label: 'Claimed ROAS', value: '12.0x', note: { en: 'Includes 850k organic!', ar: 'شامل 850 ألف أورجانيك!' } },
      { label: 'True Campaign ROAS', value: '3.5x', note: { en: '350k / 100k spend', ar: '350 ألف / 100 ألف صرف' } },
      { label: 'Net MROI Check', value: 'Evaluate Margin', note: { en: 'Use Gross Margin - Spend', ar: 'احسب على هامش الربح مش الإيراد' } },
    ],
    shadyTrapPrompt: {
      en: '"Total revenue was 1.2M on 100k spend—that is 12x ROAS, let\'s triple the ad budget!" — Dr. Shady: **"إنت كده خالط الأورجانيك على الـ Paid!"**',
      ar: 'الفخ: "بعنا بـ 1.2 مليون وصرفنا 100 ألف، يبقى نضاعف الميزانية 3 مرات!" — هل الرقم ده سليم؟',
    },
    checklistPrompts: [
      { en: 'Filter explicitly with `NOT ISBLANK(Fact_Orders[campaign_id])` so organic orders never inflate paid attribution.', ar: 'لازم تفلتر بـ `NOT ISBLANK(campaign_id)` عشان الأورجانيك ميدخلش في حساب الحملة.' },
      { en: 'Show true Campaign ROAS is 3.5x (350k / 100k), not 12x.', ar: 'وضح إن الـ ROAS الحقيقي 3.5x مش 12x.' },
      { en: 'Check MROI using Gross Margin (after COGS) and compare CLV vs. CAC before tripling spend.', ar: 'راجع الـ `MROI` بعد خصم تكلفة البضاعة وقارن `CLV` مع `CAC` قبل ما تزود الصرف.' },
    ],
    recommendedVisuals: {
      en: 'A **100% Stacked Bar Chart** splitting Weekly Revenue into Paid Campaign (`campaign_id` present) vs. Organic/Direct (`BLANK`), paired with a CAC vs. CLV card.',
      ar: 'رسمة **Stacked Bar** تفصل إيرادات الحملة المدفوعة عن الأورجانيك، وجنبها مقارنة `CLV : CAC`.',
    },
    recommendedAction: {
      en: 'Recalculate ROAS and MROI strictly on campaign-attributed margin before approving any budget scale-up.',
      ar: 'عيد حساب الـ ROAS والـ MROI على مبيعات وهامش ربح الحملة فقط قبل الموافقة على زيادة الميزانية.',
    },
    modelExecutiveScript:
      'The 12x ROAS figure is overstated because it divides total company revenue—including 850,000 EGP of organic orders with blank campaign IDs—by our 100,000 EGP ad spend. When we isolate campaign-attributed orders using NOT ISBLANK on campaign_id, true attributed revenue is 350,000 EGP, yielding a 3.5x ROAS. Before scaling the budget, we should evaluate Marketing ROI on gross margin rather than top-line revenue and verify that Customer Lifetime Value stays at least 3x our Customer Acquisition Cost.',
    shadyDefenseFeedback: [
      {
        en: 'Calling out both `NOT ISBLANK(campaign_id)` and **margin-based MROI** protects the company from burning cash on misattributed ads.',
        ar: 'ذكرك لـ `NOT ISBLANK(campaign_id)` وربط الـ `MROI` بهامش الربح بيحمي ميزانية الشركة من الحرق.',
      },
    ],
  },
  {
    id: 't2-story-9',
    moduleId: 'da-power-query',
    sourceDeck: 'PBI Sec. 01 · Lotus Egypt ETL Defense',
    audience: 'analyst',
    title: {
      en: 'Defending Lotus ETL: 632 Null Employee IDs & Mixed Birth Dates',
      ar: 'الدفاع عن تنظيف لوتس مصر: سر الـ 632 صف Null والتواريخ المختلطة',
    },
    rawSituation: {
      en: 'During project defense, a reviewer flags two things in your Lotus Power Query: (1) `Fact_Orders` has **632 rows with `employee_id = null`**, and (2) `dim_customers[birth_date]` mixes `1981-05-01` and `28/12/1995`. They ask why you kept the 632 nulls.',
      ar: 'في مناقشة المشروع، الممتحن سألك: "ليه سيبت 632 صف في `Fact_Orders` فيهم `employee_id = null`؟ وليه `birth_date` كان بيضرب Error على بعض الأجهزة؟"',
    },
    kpiSnapshot: [
      { label: 'Null employee_id', value: '632 orders', note: { en: 'Worth EGP 2.42M revenue!', ar: 'قيمتهم 2.42 مليون جنيه!' } },
      { label: 'Mixed Dates', value: 'ISO + DD/MM/YYYY', note: { en: 'Use Locale en-GB', ar: 'الحل Using Locale en-GB' } },
      { label: 'Dim_Customers', value: '3,050 -> 3,000', note: { en: '50 dupes removed cleanly', ar: 'شيلنا 50 تكرار بذكاء' } },
    ],
    shadyTrapPrompt: {
      en: '"Why didn\'t you just click `Remove Empty` on `employee_id` so the table has zero nulls?" — Dr. Shady: **"طب متأكد من الكلام ده؟ دول بكام مليون جنيه؟"**',
      ar: 'سؤال د. شادي: "طب ما تعمل Remove Empty على `employee_id` وتريح دماغك من الـ Nulls؟" — إجابتك إيه؟',
    },
    checklistPrompts: [
      { en: 'Explain that the 632 null `employee_id` rows represent legitimate **Online Orders** with no store cashier, worth EGP 2.42M.', ar: 'اشرح إن الـ 632 صف دول أوردرات أونلاين ملهاش موظف مبيعات، وحذفهم يضيع 2.42 مليون جنيه!' },
      { en: 'Explain fixing `1981-05-01` + `28/12/1995` via `Using Locale -> Date (English United Kingdom)` instead of US default.', ar: 'اشرح إصلاح التواريخ المختلطة بـ `Using Locale -> en-GB` بدل تحويل التاريخ العادي.' },
      { en: 'Mention disabling `Enable load` (while keeping `Include in report refresh` ON) for staging append queries.', ar: 'اذكر قفل `Enable load` للجداول الوسيطة مع إبقاء `Include in report refresh` شغال.' },
    ],
    recommendedVisuals: {
      en: 'An **Executive Channel Split Card / Donut** showing In-Store vs. Online (confirming the 632 online orders are tracked cleanly).',
      ar: 'رسمة مقارنة القنوات (Online vs In-Store) بتوضح إن الـ 632 أوردر متشافين كأونلاين من غير ما يضيعوا.',
    },
    recommendedAction: {
      en: 'Keep all 12,000 `Fact_Orders` rows, parse `birth_date` with `en-GB` Locale, and Trim/Proper-case `payment_method` before grouping.',
      ar: 'حافظ على الـ 12,000 أوردر كاملين، ونضف التواريخ بـ `en-GB` ووحد حروف الدفع قبل الـ Grouping.',
    },
    modelExecutiveScript:
      'Filtering out the 632 rows with null employee_id would be a critical data integrity mistake—those rows represent valid e-commerce orders placed online without an in-store sales rep, accounting for 2.42 million EGP in real company revenue. Instead, we preserve all 12,000 orders and handle blank reps gracefully in store-vs-online reporting. For mixed birth_date formats like 1981-05-01 and 28/12/1995, we used Change Type Using Locale with English United Kingdom so day-first strings parse without errors on US-locale machines.',
    shadyDefenseFeedback: [
      {
        en: 'Defending the **632 online orders (EGP 2.42M)** is the #1 Power Query litmus test in the Lotus Egypt defense.',
        ar: 'الدفاع عن الـ 632 أوردر أونلاين (2.42 مليون جنيه) هو أهم اختبار في مناقشة مشروع لوتس مصر!',
      },
    ],
  },
  {
    id: 't2-story-10',
    moduleId: 'da-data-model',
    sourceDeck: 'PBI Sec. 02 · Star Schema & Dates',
    audience: 'analyst',
    title: {
      en: 'Star Schema Defense: Bi-Directional Trap & ReturnDate USERELATIONSHIP',
      ar: 'الدفاع عن الموديل: ليه رفضنا Bi-Directional واستخدمنا USERELATIONSHIP؟',
    },
    rawSituation: {
      en: 'A teammate set `Dim_Products <-> Fact_Order_Details` to **Bi-Directional (`Both`)** so a product slicer filters customer counts, and also linked `Dim_Date` to `Fact_Returns[return_date]` as a second active line—breaking the model.',
      ar: 'زميلك شغل علاقة `Both` (Bi-Directional) بين المنتجات وتفاصيل الأوردر عشان يفلتر العملاء، وحاول يربط جدول التاريخ بـ `return_date` كعلاقة Active تانية فالموديل ضرب Error!',
    },
    kpiSnapshot: [
      { label: 'Model Shape', value: '8-Table Star', note: { en: '5 Dims + 3 Facts', ar: '5 Dims + 3 Facts' } },
      { label: 'Return Lag', value: 'Avg 7.2 days', note: { en: 'Min 1d, Max 14d', ar: 'أقل 1 يوم، أقصى 14 يوم' } },
      { label: 'Active Paths', value: '1 per table pair', note: { en: 'Dashed + USERELATIONSHIP', ar: 'متقطعة + USERELATIONSHIP' } },
    ],
    shadyTrapPrompt: {
      en: '"Setting relationships to `Both` makes everything filter everything—isn\'t that easier than writing DAX?"',
      ar: 'الفخ: "طب ما تخلي كل العلاقات `Both` عشان كله يفلتر كله ونخلص بدل وجع دماغ الـ DAX؟"',
    },
    checklistPrompts: [
      { en: 'Explain how `Both` causes double-counting when one order contains multiple product categories (e.g., Clothing + Electronics) and introduces ambiguity.', ar: 'اشرح إن `Both` بيعمل `Double Counting` لما الأوردر يكون فيه هدوم وإلكترونيات مع بعض، وبيعمل تعارض مسارات.' },
      { en: 'Show the clean fix: keep Star Schema single-direction (`1:*`) and use `CROSSFILTER(..., Both)` inside `CALCULATE` only if a single KPI needs it.', ar: 'وضح الحل النظيف: العلاقات تفضل `1:*` اتجاه واحد، ولو احتجنا عكس الفلتر في مقياس واحد نستخدم `CROSSFILTER` جوه `CALCULATE`.' },
      { en: 'Explain Active (`order_date`) vs. Inactive dashed (`return_date`) activated by `USERELATIONSHIP`.', ar: 'اشرح العلاقة النشطة لـ `order_date` والخاملة (المتقطعة) لـ `return_date` وتفعيلها بـ `USERELATIONSHIP`.' },
    ],
    recommendedVisuals: {
      en: 'A **Model View Diagram** highlighting solid active lines (`order_date`) vs. dashed inactive lines (`return_date`) and hidden Fact FKs.',
      ar: 'صورة الـ **Model View** بتوضح الخطوط المتصلة مقابل المتقطعة وإخفاء الـ Foreign Keys.',
    },
    recommendedAction: {
      en: 'Enforce single-direction `1:*` relationships across all 5 Dimensions and 3 Facts, and wrap return-date KPIs in `USERELATIONSHIP`.',
      ar: 'ثبت كل العلاقات اتجاه واحد `1:*` واستخدم `USERELATIONSHIP` في معادلات تاريخ المرتجعات.',
    },
    modelExecutiveScript:
      'Turning on permanent bi-directional filtering breaks Star Schema integrity: in Lotus Egypt, any basket containing both Clothing and Electronics would propagate filters back and double-count order totals, while creating ambiguous paths through Stores and Employees. We keep every relationship strictly single-direction one-to-many, and use CROSSFILTER inside CALCULATE only for isolated measures that need it. For returns—which average 7.2 days after purchase—we keep order_date as the single active relationship from Dim_Date and activate the dashed return_date line dynamically with USERELATIONSHIP.',
    shadyDefenseFeedback: [
      {
        en: 'Connecting **multi-category baskets** to **bi-directional double-counting** proves deep mastery of VertiPaq filter propagation.',
        ar: 'شرحك لإن الأوردر المشترك بين فئتين بيعمل Double Counting مع `Both` بيثبت فهم عميق للـ Filter Propagation.',
      },
    ],
  },
  {
    id: 't2-story-11',
    moduleId: 'da-dax-kpis',
    sourceDeck: 'PBI Sec. 03 · DAX Context & Totals',
    audience: 'manager',
    title: {
      en: 'Why Matrix Totals Don\'t Sum & Why ALL(Fact) Breaks Date Slicers',
      ar: 'لغز إجمالي DISTINCTCOUNT وفخ ALL(Fact) اللي بيمسح فلتر السنة',
    },
    rawSituation: {
      en: 'A Regional Manager opens the Matrix: Q1 Unique Buyers = 1,200, Q2 = 1,400, yet the Grand Total reads **2,050** (not 2,600!). Meanwhile, the `Store Share %` measure uses `ALL(Fact_Orders)` and suddenly ignores the Year = 2024 slicer.',
      ar: 'المدير فتح الـ Matrix لقى عملاء Q1 = 1,200 و Q2 = 1,400 بس الإجمالي مكتوب **2,050** مش 2,600! وكمان نسبة حصة الفرع `Store Share %` مبقتش تتأثر بفلتر سنة 2024!',
    },
    kpiSnapshot: [
      { label: 'Q1 + Q2 Sum', value: '2,600 (Wrong)', note: { en: 'Counts repeat buyers twice', ar: 'بيعد العميل المتكرر مرتين' } },
      { label: 'True Total', value: '2,050', note: { en: '550 bought in both Q1 & Q2', ar: '550 اشتروا في الربعين' } },
      { label: 'Share % Bug', value: 'ALL(Fact_Orders)', note: { en: 'Wiped Year = 2024!', ar: 'مسح فلتر السنة!' } },
    ],
    shadyTrapPrompt: {
      en: '"Power BI has a bug—it cannot even add 1,200 + 1,400! And why did my Year slicer stop working?"',
      ar: 'الفخ: "Power BI ده بايظ مش عارف يجمع 1200 + 1400! وليه فلتر السنة بطل يشتغل في النسبة؟"',
    },
    checklistPrompts: [
      { en: 'Explain "Every value is an island": Totals re-evaluate `DISTINCTCOUNT` over the whole year rather than adding rows above.', ar: 'اشرح قاعدة "كل خلية جزيرة مستقلة": الإجمالي بيحسب `DISTINCTCOUNT` على الفترة كلها عشان ميعدش العميل مرتين.' },
      { en: 'Identify why `ALL(Fact_Orders)` cleared the Date/Region filters from the denominator.', ar: 'حدد إن `ALL(Fact_Orders)` مسحت فلتر التاريخ والمنطقة مع فلتر الفرع.' },
      { en: 'Replace it with `REMOVEFILTERS(Dim_Stores)` (or `ALLSELECTED`) and mention `SUMX` if additive totals are ever needed.', ar: 'بدلها بـ `REMOVEFILTERS(Dim_Stores)` عشان يفضل فلتر السنة شغال طبيعي.' },
    ],
    recommendedVisuals: {
      en: 'A **Matrix Visual** showing Q1, Q2, and Unique Total side-by-side with a short callout note explaining repeat-buyer overlap (550 customers).',
      ar: 'جدول **Matrix** يوضح Q1 و Q2 والإجمالي الفريد مع ملاحظة توضح تداخل العملاء المتكررين.',
    },
    recommendedAction: {
      en: 'Update `Store Share %` to `DIVIDE([Net Revenue], CALCULATE([Net Revenue], REMOVEFILTERS(Dim_Stores)), 0)` and brief managers on non-additive KPI totals.',
      ar: 'عدل معادلة النسبة لـ `REMOVEFILTERS(Dim_Stores)` واشرح للمديرين إن الإجمالي بيخصم التكرار أوتوماتيك.',
    },
    modelExecutiveScript:
      'Power BI is not failing to add—every cell in a matrix evaluates independently under its own filter context. Because 550 loyal customers purchased in both Q1 and Q2, DISTINCTCOUNT correctly evaluates to 2,050 unique buyers across the combined half-year rather than double-counting repeat shoppers at 2,600. On the Store Share percentage bug, passing ALL(Fact_Orders) wiped out every slicer on the page, including the 2024 Year filter. Switching the denominator to REMOVEFILTERS(Dim_Stores) clears only the store context so Year and Region slicers continue working accurately.',
    shadyDefenseFeedback: [
      {
        en: 'Explaining **550 repeat customers** instead of just saying "because DAX" turns a confusing bug into a loyalty insight!',
        ar: 'لما تفسر إن الـ 550 فرق دول عملاء متكررين (Repeat Buyers)، بتحول السؤال الصعب لميزة تسويقية للمدير!',
      },
    ],
  },
  {
    id: 't2-story-12',
    moduleId: 'da-storytelling',
    sourceDeck: 'PBI Sec. 04 · Visuals & Dynamic RLS',
    audience: 'executive',
    title: {
      en: 'Fixing a Cluttered 15-Slice Pie Report & Securing Regions with Dynamic RLS',
      ar: 'إنقاذ داشبورد مزدحم بـ Pie 15 شريحة وتأمين المناطق بـ Dynamic RLS',
    },
    rawSituation: {
      en: 'A draft report puts 18 visuals on 1 page, uses a **15-slice Donut chart** for monthly trends, and tries to hide Cairo data from Alex managers by hiding a Page Filter in the Filters Pane.',
      ar: 'تقرير مبدئي حاطط 18 رسمة في صفحة واحدة، ومستخدم **Donut Chart بـ 15 شريحة** لعرض الشهور، ومخبي بيانات القاهرة عن مدير إسكندرية بإنه عمل Hide لفلتر الصفحة!',
    },
    kpiSnapshot: [
      { label: 'Visuals / Page', value: '18 -> 4 Pages', note: { en: 'Lotus 4-Page Narrative', ar: 'تقسيم لوتس الـ 4 صفحات' } },
      { label: 'Donut Limit', value: '3–5 slices max', note: { en: 'Use Line for time, Bar for rank', ar: 'Line للزمن و Bar للترتيب' } },
      { label: 'Data Security', value: 'Dynamic RLS', note: { en: 'USERPRINCIPALNAME() + View As', ar: 'USERPRINCIPALNAME() واختبار View As' } },
    ],
    shadyTrapPrompt: {
      en: '"I hid the Filters Pane so branch managers cannot change the region—isn\'t our data secure?"',
      ar: 'الفخ: "ما أنا خفيت الـ Filters Pane عشان مدير الفرع ميغيرش منطقته، مش كده أمان خلاص؟"',
    },
    checklistPrompts: [
      { en: 'Explain why a 15-slice Donut chart for time fails visual perception; switch to Line (time) and Horizontal Bar (ranking).', ar: 'اشرح ليه Donut بـ 15 شريحة للوقت غلط، واستبدله بـ Line للزمن و Bar للمقارنة.' },
      { en: 'Reorganize 18 visuals into the 4 Lotus narrative pages + Drillthrough + Reset Filters Bookmark.', ar: 'وزع الرسومات على صفحات لوتس الـ 4 مع Drillthrough وزرار Reset Bookmark.' },
      { en: 'Expose why hidden filters are NOT security; implement RLS (`USERPRINCIPALNAME()`) and verify via `View As`.', ar: 'وضح إن إخفاء الفلتر مش أمان، ولازم نطبق RLS بـ `USERPRINCIPALNAME()` ونختبره بـ `View As`.' },
    ],
    recommendedVisuals: {
      en: '4 focused pages (**Executive Overview, Stores & Regions, Products & Categories, Customers & Returns**) + **Mobile Layout**.',
      ar: '4 صفحات مترابطة + **Mobile Layout** مخصص للمديرين.',
    },
    recommendedAction: {
      en: 'Split the report into 4 clean pages, enforce 3–5 slices max on Donuts, and deploy Dynamic RLS verified with `View As`.',
      ar: 'اقسم التقرير 4 صفحات، التزم بحد 3–5 شرائح للـ Donut، وفعل Dynamic RLS واختبره بـ `View As`.',
    },
    modelExecutiveScript:
      'Hiding a page filter is not data security—anyone exporting data or querying the semantic model can still read restricted regional numbers. We must enforce Row-Level Security in the data model using a dynamic USERPRINCIPALNAME role and validate every region locally with View As before publishing. For visual clarity, a 15-slice donut chart overloads perception and hides chronological trends; we should replace it with a Line chart for time series and sorted Horizontal Bars for product ranking, organized across our four focused Lotus Egypt report pages.',
    shadyDefenseFeedback: [
      {
        en: 'Always mention **`View As` testing** alongside `USERPRINCIPALNAME()`—Dr. Shady loves seeing verification discipline.',
        ar: 'دايماً اذكر اختبار **`View As`** مع `USERPRINCIPALNAME()` عشان تثبت إنك اختبرت الأمان قبل النشر.',
      },
    ],
  },
];
