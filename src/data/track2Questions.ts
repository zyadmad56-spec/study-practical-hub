import { PracticeQuestion } from '../types';

export const TRACK2_QUESTIONS: PracticeQuestion[] = [
  {
    id: 't2-q1',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In Lotus Egypt’s `Fact_Orders`, Column Quality shows `employee_id` is **5.3% Empty (632 rows)**. A junior analyst clicks *Remove Empty* on `employee_id`. What is the business impact?',
      ar: 'في جدول `Fact_Orders` بمشروع لوتس، فحص الجودة أظهر إن `employee_id` فاضي بنسبة **5.3% (632 صف)**. محلل مبتدئ ضغط *Remove Empty*. إيه الأثر الكارثي للقرار ده؟',
    },
    options: [
      {
        id: 'a',
        label: 'Silently deletes 632 real orders worth **EGP 2.42M**, corrupting Total Revenue and Orders',
      },
      {
        id: 'b',
        label: 'Improves Star Schema integrity with zero impact on revenue',
        whyWrong: {
          en: 'Power BI handles null Foreign Keys cleanly by grouping them under `(Blank)` — deleting fact rows permanently destroys real sales!',
          ar: 'Power BI بيتعامل مع الـ Foreign Key الفاضي عادي تحت `(Blank)` — لكن مسح الصفوف بيدمّر مبيعات حقيقية!',
        },
      },
      {
        id: 'c',
        label: 'Fixes the 315 `birth_date` locale errors automatically',
        whyWrong: {
          en: '`birth_date` is in `dim_customers`, completely unrelated to `Fact_Orders[employee_id]`.',
          ar: 'عمود `birth_date` في جدول العملاء `dim_customers` ومالهوش علاقة بـ `employee_id`.',
        },
      },
      {
        id: 'd',
        label: 'Replaces nulls with `"Online"` automatically',
        whyWrong: {
          en: '*Remove Empty* deletes entire rows; it does not replace values.',
          ar: 'أمر *Remove Empty* بيمسح الصفوف بالكامل مش بيستبدل القيم.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Remember the golden rule for Fact tables: null Foreign Keys (like online/unassigned orders) still carry real revenue!',
      ar: 'افتكر القاعدة الذهبية لجداول الحقائق: المفتاح الأجنبي الفاضي لسه مرتبط بطلبات وإيرادات حقيقية!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Never blindly delete null Foreign Key rows in a Fact table — verify what business event they represent first.',
        ar: 'إوعى تمسح صفوف فيها Null في جدول حقائق من غير ما تعرف معناها التجاري الأول.',
      },
      walkthrough: [
        {
          en: 'In Lotus Egypt, those 632 empty `employee_id` rows represent legitimate orders totaling **EGP 2.42M**.',
          ar: 'في لوتس مصر، الـ 632 صف دول طلبات حقيقية بقيمة **2.42 مليون جنيه**.',
        },
        {
          en: 'Keeping the rows preserves the exact **EGP 45,350,979** total revenue and **12,000** order count.',
          ar: 'الإبقاء عليها بيحافظ على إجمالي الإيرادات الصحيح **45,350,979 جنيه** وعدد الطلبات **12,000**.',
        },
      ],
      takeaway: {
        en: 'Keep null FKs in Fact tables (or map them to an `"Unassigned"` dimension key); never drop revenue rows.',
        ar: 'حافظ على صفوف المبيعات دايماً؛ لا تحذف صفوف Fact بسبب Null في مفتاح أجنبي.',
      },
    },
  },
  {
    id: 't2-q2',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'Following Section 2 Guide, you run *Capitalize Each Word* on `dim_customers[gender]`, then add a Conditional Column: `if [gender] = "male" then 1 else 2`. Why does EVERY single row return `2`?',
      ar: 'في تدريب Section 2، عملت *Capitalize Each Word* على `gender` وبعدها عملت عمود شرطي `if [gender] = "male" then 1 else 2`. ليه كل الصفوف رجعت `2`؟',
    },
    options: [
      {
        id: 'a',
        label: 'Power Query M is **case-sensitive**, so `"Male"` does not match `"male"`',
      },
      {
        id: 'b',
        label: 'Conditional Columns only scan the first 1,000 rows',
        whyWrong: {
          en: 'Only the UI *preview/profiling* scans 1,000 rows; transformations run on the entire table.',
          ar: 'معاينة الجودة فقط اللي بتفحص 1,000 صف؛ لكن التحويلات بتتنفذ على الجدول كله.',
        },
      },
      {
        id: 'c',
        label: 'Because `gender` was converted to Whole Number',
        whyWrong: {
          en: '`Text.Proper` keeps the column as `type text`.',
          ar: 'دالة `Text.Proper` بتحافظ على العمود كنص (`type text`).',
        },
      },
      {
        id: 'd',
        label: 'You must use DAX `IF()` instead of Power Query for text comparisons',
        whyWrong: {
          en: 'Power Query handles text comparisons natively as long as casing matches.',
          ar: 'Power Query بيدعم مقارنة النصوص عادي طالما حالة الحروف متطابقة.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Compare the exact spelling/casing produced by `Text.Proper` (`"Male"`) with what you typed (`"male"`).',
      ar: 'قارن شكل الكلمة بعد `Text.Proper` (`"Male"`) بالكلمة اللي كتبتها في الشرط (`"male"`).',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Power Query M is strictly case-sensitive (`"Male" <> "male"`), unlike DAX which is case-insensitive.',
        ar: 'لغة Power Query M حساسة لحالة الحروف (`"Male"` لا تساوي `"male"`)، على عكس DAX.',
      },
      walkthrough: [
        {
          en: '`Text.Proper` standardized all values to `"Male"` and `"Female"` (capital first letter).',
          ar: 'دالة `Text.Proper` وحّدت القيم إلى `"Male"` و `"Female"` بحرف أول كبير.',
        },
        {
          en: 'Checking `[gender] = "male"` evaluates to `false` for every row, sending all 3,000 rows into the `else 2` branch.',
          ar: 'فحص `[gender] = "male"` بيدي `false` في كل الصفوف فكلهم بيروحوا لـ `else 2`.',
        },
      ],
      takeaway: {
        en: 'Always match exact letter casing in Power Query M conditions.',
        ar: 'طابق حالة الحروف (Capital/Small) بدقة في شروط Power Query.',
      },
    },
  },
  {
    id: 't2-q3',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'After appending `fact_orders_2022_2023` (7,942 rows) and `fact_orders_2024` (4,058 rows) via **Append Queries as New** into `Fact_Orders`, what is the mandatory next step before clicking *Close & Apply*?',
      ar: 'بعد دمج `fact_orders_2022_2023` و `fact_orders_2024` باستخدام **Append Queries as New** في `Fact_Orders`، إيه الخطوة الإجبارية قبل *Close & Apply*؟',
    },
    options: [
      {
        id: 'a',
        label: 'Right-click both staging queries and **uncheck Enable load** so data is not loaded twice',
      },
      {
        id: 'b',
        label: 'Delete both staging queries immediately',
        whyWrong: {
          en: 'Deleting the source queries breaks `Fact_Orders` because `Table.Combine` depends on them!',
          ar: 'مسح الجداول المصدرية هيكسر `Fact_Orders` لأنه معتمد عليهم!',
        },
      },
      {
        id: 'c',
        label: 'Run *Remove Duplicates* on `total_revenue`',
        whyWrong: {
          en: 'Different orders can legitimately share the exact same revenue amount — never deduplicate on a numeric measure!',
          ar: 'طلبات مختلفة ممكن يكون لها نفس السعر — ممنوع إزالة التكرار على عمود المبيعات!',
        },
      },
      {
        id: 'd',
        label: 'Switch storage mode to DirectQuery',
        whyWrong: {
          en: 'CSV files use Import mode; DirectQuery is not supported for local CSVs.',
          ar: 'ملفات CSV بتشتغل بوضع Import مش DirectQuery.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'You still need the staging queries to refresh `Fact_Orders`, but you do NOT want them loaded into the Power BI model.',
      ar: 'أنت لسه محتاج الجداول دي عشان التحديث، بس مش عايزها تتحمل جوه الموديل.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Unchecking **Enable load** turns staging queries into italicized transformation-only queries that feed `Fact_Orders` without duplicating RAM or risking double-counted revenue.',
        ar: 'إزالة علامة **Enable load** بتخلي الجداول المرحلية شغالة في الخلفية بس من غير ما تتحمل مرتين في الموديل.',
      },
      walkthrough: [
        {
          en: 'Right-click `fact_orders_2022_2023` and `fact_orders_2024` → uncheck **Enable load**.',
          ar: 'اضغط كليك يمين على الجدولين المرحليين وشيل علامة **Enable load**.',
        },
        {
          en: 'Confirm the *Possible Data Loss Warning* (safe because no visuals depend on raw staging tables).',
          ar: 'وافق على تحذير *Possible Data Loss* لأن تقاريرك معتمدة على `Fact_Orders` الموحد.',
        },
      ],
      takeaway: {
        en: 'Staging queries stay in Power Query with `Enable load = OFF`; only the final star-schema tables load.',
        ar: 'الجداول المرحلية دايماً بتكون `Enable load = OFF`.',
      },
    },
  },
  {
    id: 't2-q4',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'You place `Dim_Products[category]` on rows and `SUM(Fact_Orders[total_revenue])` as values in a Table visual. Both Clothing and Electronics display **EGP 45,350,979**. Why?',
      ar: 'حطيت `Dim_Products[category]` في صفوف جدول و `SUM(Fact_Orders[total_revenue])` في القيم، لقيت الملابس والإلكترونيات الاتنين طالعين **45,350,979**. ليه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Filters cannot travel **upstream** from `Fact_Order_Details` (`*`) to `Fact_Orders` (`1`); use `Fact_Order_Details[line_total_revenue]` instead',
      },
      {
        id: 'b',
        label: 'Because `Dim_Products` has duplicate `product_id` keys',
        whyWrong: {
          en: '`Dim_Products` has 345 unique `product_id`s with a valid `1:*` link to `Fact_Order_Details`.',
          ar: 'جدول `Dim_Products` سليم ومفتاحه فريد (`345` منتج).',
        },
      },
      {
        id: 'c',
        label: 'You should turn on Bi-Directional filtering between `Fact_Orders` and `Fact_Order_Details`',
        whyWrong: {
          en: 'Bi-directional filtering causes **double counting** (37.2M + 36.3M = 73.5M!) because 1,888 orders contain BOTH categories!',
          ar: 'تفعيل الاتجاهين بيعمل **احتساب مزدوج** (73.5M بدل 45.35M) بسبب الـ 1,888 طلب اللي فيهم الصنفين معاً!',
        },
      },
      {
        id: 'd',
        label: 'Because `SUM` ignores all filter context in DAX',
        whyWrong: {
          en: '`SUM` always respects incoming filter context — the problem is that no filter reaches `Fact_Orders`.',
          ar: 'دالة `SUM` بتحترم الفلاتر عادي، لكن الفلتر موصلش أصلاً لـ `Fact_Orders`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Trace the arrow direction: `Dim_Products (1) → Fact_Order_Details (*) ← Fact_Orders (1)`. Can a filter go against the arrow?',
      ar: 'تتبع اتجاه الأسهم: `Dim_Products (1) → Fact_Order_Details (*) ← Fact_Orders (1)`. هل الفلتر بيمشي عكس السهم؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Filter context only flows **downstream** (`1 → *`) along single-direction relationships, and slicing by product belongs at the line-item grain (`Fact_Order_Details`).',
        ar: 'الفلاتر بتتحرك **لأسفل فقط** (`1 → *`)، وتقسيم الإيرادات حسب المنتج لازم يتاخد من جدول تفاصيل الطلب `Fact_Order_Details`.',
      },
      walkthrough: [
        {
          en: '`Dim_Products` filters `Fact_Order_Details` cleanly (`1 → *`), but stops there because `Fact_Orders` is on the `1` side.',
          ar: '`Dim_Products` بيفلتر `Fact_Order_Details` بس بيقف عنده لأن `Fact_Orders` على جهة الـ `1`.',
        },
        {
          en: 'Switch the measure to `SUM(Fact_Order_Details[line_total_revenue])` → Clothing = `10.96M`, Electronics = `34.39M`, Total = `45.35M` exact!',
          ar: 'استخدم `SUM(Fact_Order_Details[line_total_revenue])` وهتطلع الملابس `10.96M` والإلكترونيات `34.39M` بإجمالي `45.35M` مظبوط!',
        },
      ],
      takeaway: {
        en: 'Repeated identical totals across categories = classic blocked filter flow! Fix the measure grain, NOT with reckless bi-directional filters.',
        ar: 'تكرار نفس الإجمالي في كل الصفوف = الفلتر موصلش! صلّح جدول القياس ومتفعّلش `Both` بعشوائية.',
      },
    },
  },
  {
    id: 't2-q5',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'scenario',
    difficulty: 'Applied',
    prompt: {
      en: 'In Lotus, `Dim_Date[full_date] → Fact_Returns[return_date]` is an **Inactive (dashed)** relationship. How do you count returns by Return Date without breaking Order Date visuals?',
      ar: 'في لوتس، العلاقة `Dim_Date[full_date] → Fact_Returns[return_date]` **غير نشطة (متقطعة)**. إزاي تحسب المرتجعات حسب تاريخ الإرجاع بدون ما تبوظ تقارير تاريخ الطلب؟',
    },
    codeSnippet: `Returns by Return Date =
CALCULATE(
    COUNTROWS(Fact_Returns),
    USERELATIONSHIP(Dim_Date[full_date], Fact_Returns[return_date])
)`,
    codeLanguage: 'dax',
    options: [
      {
        id: 'a',
        label: 'Use `CALCULATE(..., USERELATIONSHIP(Dim_Date[full_date], Fact_Returns[return_date]))` inside the measure',
      },
      {
        id: 'b',
        label: 'Make both `Dim_Date → Fact_Orders` and `Dim_Date → Fact_Returns` Active simultaneously',
        whyWrong: {
          en: 'Because `Fact_Orders ↔ Fact_Returns` is already active, activating both date paths creates an **ambiguous model path** — Power BI rejects it!',
          ar: 'بسبب وجود علاقة نشطة بين `Fact_Orders` و `Fact_Returns`، تفعيل المسارين معاً بيعمل **غموض (Ambiguity)** وPower BI بيرفضه!',
        },
      },
      {
        id: 'c',
        label: 'Use `ALL(Dim_Date)` inside `CALCULATE`',
        whyWrong: {
          en: '`ALL(Dim_Date)` removes date filters instead of activating the return date relationship.',
          ar: 'دالة `ALL(Dim_Date)` بتشيل فلاتر التاريخ مش بتفعل العلاقة المتقطعة.',
        },
      },
      {
        id: 'd',
        label: 'Create a Calculated Column using `SUMX`',
        whyWrong: {
          en: 'Calculated columns cannot dynamically activate an inactive relationship for report slicers.',
          ar: 'الأعمدة المحسوبة مش بتفعل العلاقات غير النشطة ديناميكياً.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Which DAX modifier temporarily activates a dashed relationship for a single measure?',
      ar: 'إيه الدالة في DAX اللي بتفعل علاقة غير نشطة مؤقتاً جوه Measure واحد؟',
    },
    modelAnswer: {
      coreConcept: {
        en: '`USERELATIONSHIP` inside `CALCULATE` temporarily activates an inactive (dashed) relationship for that measure only.',
        ar: 'دالة `USERELATIONSHIP` جوه `CALCULATE` بتفعل العلاقة المتقطعة للمقياس ده بس من غير ما تأثر على باقي الموديل.',
      },
      walkthrough: [
        {
          en: 'Keep `Dim_Date → Fact_Orders` as the primary active relationship.',
          ar: 'خلي علاقة تاريخ الطلب هي النشطة الأساسية.',
        },
        {
          en: 'Wrap `COUNTROWS(Fact_Returns)` in `CALCULATE(..., USERELATIONSHIP(...))` whenever analyzing by `return_date`.',
          ar: 'استخدم `USERELATIONSHIP` جوه `CALCULATE` لما تحب تحلل حسب `return_date`.',
        },
      ],
      takeaway: {
        en: 'One active date path + `USERELATIONSHIP` for secondary dates = clean, ambiguity-free Star Schema.',
        ar: 'مسار تاريخ نشط واحد + `USERELATIONSHIP` للتواريخ التانية = موديل نظيف بدون غموض.',
      },
    },
  },
  {
    id: 't2-q6',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'Your Lotus Executive Dashboard shows **Electronics = 75.8% of Revenue (13.1% Margin)** and **Clothing = 24.2% of Revenue (47.4% Margin)**, plus 15 stores. Which visual & story framing is best for the CEO?',
      ar: 'لوحة لوتس بتوضح إن **الإلكترونيات = 75.8% إيرادات (هامش 13.1%)** و**الملابس = 24.2% إيرادات (هامش 47.4%)**، وعندك 15 فرع. إيه أفضل عرض وقصة للـ CEO؟',
    },
    options: [
      {
        id: 'a',
        label: 'Descending Bar Chart starting at 0 for Top Stores + Executive headline highlighting that growing Clothing disproportionately boosts net profit',
      },
      {
        id: 'b',
        label: 'A 15-slice Donut Chart for all stores + raw 25,099-row order table',
        whyWrong: {
          en: 'Donut charts break down past 3–5 slices, and executives need KPIs + story, not raw 25k-row tables!',
          ar: 'الرسم الدائري أقصى حد له 3–5 شرائح، والمدير التنفيذي محتاج قصة وKPIs مش جدول فيه 25 ألف صف!',
        },
      },
      {
        id: 'c',
        label: 'A Bar Chart with Y-axis starting at EGP 3M to make store gaps look dramatic',
        whyWrong: {
          en: 'Truncating a Bar Chart axis away from zero visually distorts proportions and misleads stakeholders.',
          ar: 'عدم بدء محور الرسم الشريطي من الصفر بيخدع العين ويشوه المقارنة.',
        },
      },
      {
        id: 'd',
        label: 'Focus only on Electronics revenue and hide profit margin',
        whyWrong: {
          en: 'Hiding the 47.4% vs 13.1% margin gap misses the core strategic insight of Lotus Egypt!',
          ar: 'إخفاء هامش الربح بيضيع أهم استنتاج استراتيجي في بيانات لوتس!',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Apply the 6 Steps to a Good Dashboard: Bar charts start at 0, Donuts max at 3–5 slices, and always lead with the actionable story.',
      ar: 'طبق قواعد اللوحة الناجحة: الـ Bar يبدأ من الصفر، الـ Donut أقصاه 5 شرائح، وابرز القصة الاستراتيجية.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Data Storytelling turns metrics into decisions: pair honest visuals (0-baseline sorted bars) with a clear strategic narrative.',
        ar: 'سرد القصة بالبيانات بيحول الأرقام لقرارات: رسوم أمينة تبدأ من الصفر + عنوان يوضح الرؤية الاستراتيجية.',
      },
      walkthrough: [
        {
          en: 'Use a descending Bar Chart (0 baseline) for Top Stores (Cairo Festival City 6.07M → Mansoura Mega Mall 3.48M).',
          ar: 'استخدم رسم شريطي مرتب تنازلياً يبدأ من الصفر لأعلى الفروع.',
        },
        {
          en: 'Highlight the **Revenue vs. Margin Paradox**: Clothing delivers 3.6× higher profit margin (`47.4%` vs `13.1%`), making it the #1 profit growth lever.',
          ar: 'ابرز مفارقة الإيرادات والربح: الملابس هامش ربحها أعلى بـ 3.6 مرة (`47.4%` مقابل `13.1%`) فهي مفتاح مضاعفة الأرباح.',
        },
      ],
      takeaway: {
        en: 'Executives don’t want a wall of charts — they want KPIs, honest comparisons, and the "So What?" action.',
        ar: 'المدير التنفيذي عايز KPIs واضحة ومقارنات أمينة وإجابة سؤال "نعمل إيه دلوقتي؟".',
      },
    },
  },
];
