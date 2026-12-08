import { StudyModule } from '../types';

export const TRACK2_MODULES: StudyModule[] = [
  /* ===================== MODULE 1: POWER QUERY & ETL ===================== */
  {
    id: 'da-power-query',
    track: 'data-analysis',
    order: 1,
    badge: 'Section 01',
    title: {
      en: 'Power Query & ETL Data Cleaning (Lotus Egypt)',
      ar: 'تنظيف وتجهيز البيانات في Power Query (مشروع لوتس مصر)',
    },
    subtitle: {
      en: 'Storage Modes, Profiling (1,000-row caveat), Locale Dates, Case Sensitivity, Group By, Merge vs. Append & Staging Enable Load',
      ar: 'أوضاع التخزين، فحص جودة البيانات، التواريخ حسب اللغة، حساسية الحروف في M، التجميع، الدمج والإلحاق، وإعداد Enable Load',
    },
    deckSource: 'Power BI PDF (Slides 6–61) + Section 2 & 3 Guides',
    sections: [
      {
        id: 'pq-profiling-cleaning',
        deckRef: 'PDF Slides 6–38 · Section 2 Guide',
        title: {
          en: 'Profiling, Data Types, Locale Dates & Cleaning Traps',
          ar: 'فحص الجودة، أنواع البيانات، التواريخ المختلطة، وأفخاخ التنظيف',
        },
        summary: {
          en: 'How Power Query cleans the 9 raw Lotus Egypt CSV files without silently losing EGP 2.42M in revenue or breaking phone numbers and birth dates.',
          ar: 'إزاي Power Query بينضف ملفات لوتس مصر الـ 9 من غير ما يضيع 2.42 مليون جنيه أو يبوظ أرقام التليفونات وتواريخ الميلاد.',
        },
        deepWalkthrough: [
          {
            en: '**Transform Data vs. Load**: Always choose **Transform Data** first so Power Query (the back-end ETL engine) cleans messy CSVs before loading into the Power BI model. Remember the Ribbon rule: **Transform** overwrites the selected column in place, while **Add Column** creates a brand-new column.',
            ar: '**Transform Data مقابل Load**: دايماً اختار **Transform Data** الأول عشان تنضف البيانات في Power Query قبل التحميل. وافتكر القاعدة الذهبية: تبويب **Transform** بيعدّل على نفس العمود، بينما **Add Column** بيعمل عمود جديد.',
          },
          {
            en: '**Column Profiling 1,000-Row Caveat** (Section 2 & 3 Guides): By default, Column Quality, Distribution, and Profile only scan the **first 1,000 rows**. Always click the bottom status bar and switch to *"Column profiling based on entire data set"* before deciding if a column is a Primary Key (`Distinct == Unique`).',
            ar: '**تنبيه أول 1,000 صف**: افتراضياً، فحص الجودة والتوزيع بيبص على **أول 1,000 صف فقط**. لازم تغيّره من الشريط السفلي لـ *entire data set* قبل ما تحكم إن العمود مفتاح أساسي (`Distinct == Unique`).',
          },
          {
            en: '**Real Lotus Cleaning Decisions**: (1) `dim_customers` has 3,050 rows with 50 duplicate `customer_id`s → **Remove Duplicates** → 3,000 clean rows. (2) `phone` has leading zeros (`010...`) → MUST stay **Text** (converting to Whole Number strips the leading `0`!). (3) `birth_date` mixes `1981-05-01` and `28/12/1995` → plain Change Type throws **315 errors**; use **Change Type Using Locale (English - UK)**. (4) `Fact_Orders[employee_id]` is **5.3% empty (632 orders = EGP 2.42M)** → NEVER delete these rows!',
            ar: '**قرارات التنظيف الحقيقية في لوتس**: (1) حذف 50 عميل مكرر من `dim_customers` (3,050 ← 3,000). (2) عمود `phone` لازم يفضل **Text** عشان الصفر اللي على الشمال (`010...`) ميتمسحش. (3) `birth_date` فيه صيغتين مختلطتين؛ التحويل العادي بيطلع **315 خطأ** والحل هو **Using Locale (en-GB)**. (4) `employee_id` الفاضي في 632 طلب (قيمتهم **2.42 مليون جنيه**) إوعى تحذفهم!',
          },
        ],
        visualizerId: 'lotus-pq-pipeline',
        codeLanguage: 'm',
        annotatedCode: [
          {
            code: '// Section 2 Guide: Capitalize gender BEFORE Conditional Column',
            note: {
              en: 'Power Query M is strictly case-sensitive (`"male"` != `"Male"`).',
              ar: 'لغة M حساسة لحالة الحروف (`"male"` لا تساوي `"Male"`).',
            },
          },
          {
            code: 'CleanGender = Table.TransformColumns(Source, {{"gender", Text.Proper, type text}}),',
            highlight: 'cyan',
          },
          {
            code: '// Fix 315 mixed dd/mm/yyyy birth_date errors using Locale',
          },
          {
            code: 'FixDates = Table.TransformColumnTypes(CleanGender, {{"birth_date", type date}}, "en-GB"),',
            highlight: 'emerald',
          },
          {
            code: '// Section 3 Guide: 20% discount amount vs 80% remaining price',
          },
          {
            code: 'DiscountAmt = Table.AddColumn(FixDates, "Discount20", each [selling_price] * 0.2, type number)',
            highlight: 'amber',
            note: {
              en: 'Multiplying by `0.2` gives the 20% discount amount; multiply by `0.8` for the price after 20% off.',
              ar: 'الضرب في `0.2` بيجيب قيمة الخصم (20%)؛ أما السعر بعد الخصم فبتضرب في `0.8`.',
            },
          },
        ],
        traps: [
          {
            title: {
              en: 'Section 2 Trap: Conditional Column Case-Sensitivity Bug',
              ar: 'فخ Section 2: حساسية الحروف في العمود الشرطي (Conditional Column)',
            },
            wrongCode: 'if [gender] = "male" then 1 else 2   // After Text.Proper, values are "Male" -> ALL rows return 2!',
            rightCode: 'if [gender] = "Male" then 1 else 2   // Matches capitalized "Male" cleanly',
            explanation: {
              en: 'After running Capitalize Each Word (`Text.Proper`), `gender` contains `"Male"` and `"Female"`. Writing lowercase `"male"` in Conditional Column evaluates to False on every row!',
              ar: 'بعد ما تعمل `Capitalize Each Word`، القيم بتبقى `"Male"` و `"Female"`. لو كتبت `"male"` بحروف صغيرة في الشرط هيرجع False في كل الصفوف!',
            },
          },
        ],
      },
      {
        id: 'pq-merge-append-load',
        deckRef: 'PDF Slides 45–61 · Section 3 Guide',
        title: {
          en: 'Merge vs. Append, Group By Grain & Staging Enable Load',
          ar: 'الفرق بين Merge و Append، تغيير الحبيبية في Group By، وإغلاق Enable Load',
        },
        summary: {
          en: 'Combining `fact_orders_2022_2023` (7,942) + `fact_orders_2024` (4,058) into 12,000 `Fact_Orders` without doubling revenue.',
          ar: 'دمج جداول المبيعات `2022_2023` و `2024` في جدول واحد `Fact_Orders` (12,000 صف) بدون مضاعفة الإيرادات.',
        },
        deepWalkthrough: [
          {
            en: '**Append Queries** stacks tables **vertically** (more rows, same columns) — used to unite `fact_orders_2022_2023` (7,942 rows) + `fact_orders_2024` (4,058 rows) = **12,000 rows** in `Fact_Orders`. Note: Append does **NOT** remove duplicates automatically.',
            ar: '**Append Queries** بيدمج الجداول **رأسياً** (صفوف فوق صفوف بنفس الأعمدة) — زي دمج مبيعات 2022–2023 مع 2024 عشان يطلع 12,000 طلب. لاحظ إن Append مش بتمسح المكرر تلقائياً.',
          },
          {
            en: '**Merge Queries** joins tables **horizontally** (more columns via matching key) using 6 Join Kinds (Left/Right/Full Outer, Inner, Left/Right Anti). **Best practice**: Avoid unnecessary merges in Power Query when a clean Star Schema relationship in Model View can do the job without bloating RAM.',
            ar: '**Merge Queries** بيدمج الجداول **أفقياً** (أعمدة جنب أعمدة بمفتاح مشترك) وفيه 6 أنواع Join. **نصيحة مهمة**: متعملش Merge غير ضروري لو تقدر تعمل Relationship نظيفة في الـ Star Schema.',
          },
          {
            en: '**Enable Load Staging Trap**: After creating `Fact_Orders` via **Append Queries as New**, you MUST right-click the raw staging queries (`fact_orders_2022_2023`, `fact_orders_2024`) and **uncheck Enable load** (ignoring the *Possible Data Loss Warning* for staging-only tables). Leaving them loaded doubles your model size and risks doubling revenue!',
            ar: '**فخ Enable Load**: بعد ما تعمل `Append as New`، لازم تشيل علامة **Enable load** من الجداول المرحلية الخام (`2022_2023` و `2024`) عشان البيانات متتحملش مرتين وتضاعف حجم الموديل والإيرادات!',
          },
        ],
        keyTable: {
          headers: ['Operation', 'Direction', 'Lotus Egypt Example', 'Key Caveat'],
          rows: [
            ['Append Queries', 'Vertical (adds rows)', '`orders_2022_2023` + `orders_2024` → `12,000` rows', 'Uncheck `Enable load` on staging queries'],
            ['Merge Queries', 'Horizontal (adds cols)', '`products` (345) + `order_details` → `25,099` rows', 'Row grain multiplies on 1:* expand'],
            ['Group By', 'Aggregates rows', '`dim_products` (345) → `27` category-brand groups', 'Changes table grain irreversibly'],
            ['Duplicate vs Reference', 'Query copy', 'Duplicate = independent steps; Reference = depends on source', 'Use Reference for staging pipelines'],
          ],
        },
      },
    ],
  },

  /* ===================== MODULE 2: DATA MODELING ===================== */
  {
    id: 'da-data-model',
    track: 'data-analysis',
    order: 2,
    badge: 'Section 02',
    title: {
      en: 'Star Schema, Relationships & Filter Flow',
      ar: 'نموذج النجمة (Star Schema)، العلاقات، وتدفق الفلاتر',
    },
    subtitle: {
      en: 'Fact vs. Dimension, Lotus 8-table schema, Cardinality, Active vs. Inactive (`USERELATIONSHIP`), and Bi-Directional Traps',
      ar: 'جداول الحقائق والأبعاد، علاقات لوتس الـ 8، التعددية، العلاقات النشطة وغير النشطة، وفخ الفلتر ثنائي الاتجاه',
    },
    deckSource: 'Power BI PDF (Slides 62–97)',
    sections: [
      {
        id: 'dm-star-filter-flow',
        deckRef: 'PDF Slides 62–97',
        title: {
          en: 'Lotus 8-Table Star Schema & Filter Propagation Rules',
          ar: 'مخطط لوتس مصر (8 جداول) وقواعد انتشار الفلاتر',
        },
        summary: {
          en: 'Why filters only flow downhill (`1 → *`), why `Fact_Orders[total_revenue]` repeats 45.35M by Category, and why turning on Both-way filtering creates a 73.55M illusion!',
          ar: 'ليه الفلاتر بتتحرك لأسفل فقط (`1 → *`)، وليه تفعيل الاتجاهين (`Both`) بيعمل احتساب مزدوج بسبب 1,888 طلب مشترك!',
        },
        deepWalkthrough: [
          {
            en: '**Star Schema** places **Fact tables** (events/transactions with numeric measures & Foreign Keys: `Fact_Orders` 12k, `Fact_Order_Details` 25k, `Fact_Returns` 1,056) in the center, surrounded by **Dimension tables** (who/what/where/when with unique Primary Keys: `Dim_Date`, `Dim_Customers`, `Dim_Products`, `Dim_Stores`, `Dim_Employees`).',
            ar: '**مخطط النجمة (Star Schema)** بيحط **جداول الحقائق (Fact)** في النص (زي المبيعات والتفاصيل والمرتجعات) وحواليها **جداول الأبعاد (Dimension)** اللي بتوصف مين وفين وإمتى وإيه (العملاء، المنتجات، الفروع، الموظفين، التاريخ).',
          },
          {
            en: '**Active (Solid) vs. Inactive (Dashed) Relationships**: Only ONE active path can exist between two tables at a time. In Lotus, `Dim_Date[date_id] → Fact_Orders[date_id]` is **Active (solid)**, while `Dim_Date[full_date] → Fact_Returns[return_date]` is **Inactive (dashed)** and activated on demand in DAX via `USERELATIONSHIP(...)`.',
            ar: '**العلاقات النشطة (خط متصل) وغير النشطة (خط متقطع)**: مينفعش يكون فيه أكتر من مسار نشط واحد بين نفس الجدولين. في لوتس، علاقة التاريخ بالطلبات **نشطة**، بينما علاقة التاريخ بتاريخ المرتجعات **غير نشطة** وبنفعلها في DAX بـ `USERELATIONSHIP`.',
          },
          {
            en: '**Sort by Column & Hierarchies**: Always hide Foreign Keys from Report View, set `Data Category = City / State or Province` for maps, build hierarchies (`region → city`), and configure **Sort by Column** (`month_name` sorted by `month` number) so months never appear alphabetically (`April, August, December...`).',
            ar: '**الترتيب والتسلسل الهرمي**: اخفِ المفاتيح الأجنبية (`FK`) من واجهة التقارير، واضبط `Sort by Column` لعمود `month_name` بعمود `month` الرقمي عشان الشهور متترتبش أبجدياً!',
          },
        ],
        visualizerId: 'lotus-star-schema',
        keyTable: {
          headers: ['Relationship in Lotus Model', 'Cardinality', 'Direction', 'Status'],
          rows: [
            ['`Dim_Date[date_id]` → `Fact_Orders[date_id]`', '1 : *', 'Single', 'Active (Solid)'],
            ['`Dim_Date[full_date]` → `Fact_Returns[return_date]`', '1 : *', 'Single', 'Inactive (Dashed — `USERELATIONSHIP`)'],
            ['`Dim_Customers / Stores / Employees` → `Fact_Orders`', '1 : *', 'Single', 'Active (Solid)'],
            ['`Fact_Orders` → `Fact_Order_Details`', '1 : *', 'Single', 'Active (Solid)'],
            ['`Dim_Products` → `Fact_Order_Details`', '1 : *', 'Single', 'Active (Solid)'],
            ['`Fact_Orders` ↔ `Fact_Returns`', '1 : 1', 'Both', 'Active (Solid)'],
          ],
        },
      },
    ],
  },

  /* ===================== MODULE 3: DAX & KPIs ===================== */
  {
    id: 'da-dax-kpis',
    track: 'data-analysis',
    order: 3,
    badge: 'Section 03',
    title: {
      en: 'DAX Engine & Lotus Core KPI Library',
      ar: 'معادلات DAX ومكتبة مؤشرات الأداء (KPIs) لمشروع لوتس',
    },
    subtitle: {
      en: 'Calculated Columns vs. Measures, Row vs. Filter Context, `CALCULATE`, `ALL`, `RELATED`, `SWITCH(TRUE())` & Time Intelligence',
      ar: 'الأعمدة المحسوبة مقابل المقاييس، سياق الصف وسياق الفلتر، ودوال `CALCULATE` و `ALL` و `SAMEPERIODLASTYEAR`',
    },
    deckSource: 'Power BI PDF (Slides 98–135)',
    sections: [
      {
        id: 'dax-context-kpis',
        deckRef: 'PDF Slides 98–135',
        title: {
          en: 'Measures vs. Calculated Columns & Verified Lotus KPIs',
          ar: 'المقاييس مقابل الأعمدة المحسوبة ومؤشرات أداء لوتس المحققة',
        },
        summary: {
          en: 'When to use a Calculated Column (Row Context, stored in RAM, used for slicing) vs. a Measure (Filter Context, calculated on demand, used for KPIs).',
          ar: 'إمتى تستخدم عمود محسوب (للتصنيف والفلاتر) وإمتى تستخدم Measure (لحساب المؤشرات الديناميكية).',
        },
        deepWalkthrough: [
          {
            en: '**Calculated Column** evaluates **row-by-row (Row Context)** during data refresh, takes up RAM, and is ideal for slicing/grouping (e.g., `VIP Customer` → 574 VIP / 2,426 Regular; `Discount Band` via `SWITCH(TRUE(), ...)`). **Measure** evaluates **on demand (Filter Context)** inside visuals, takes zero RAM, and lives in a dedicated Measure Table (`_Measures = { 1 }`).',
            ar: '**العمود المحسوب (Calculated Column)** بيتحسب صف بصف وقت التحديث وبياخد مساحة في الرام، وممتاز للتصنيف والفلاتر (زي `VIP Customer`). أما **المقياس (Measure)** فبيتحسب لحظياً حسب الفلاتر (Filter Context) ومش بياخد رام وبنجمعه في جدول `_Measures = { 1 }`.',
          },
          {
            en: '**Why Visual Totals Don’t Always Sum the Rows**: In Lotus, `DISTINCTCOUNT(Fact_Order_Details[order_id])` shows `11,411` for Electronics + `2,477` for Clothing (`13,888`), while the Grand Total is **`12,000`**! That is NOT a bug — DAX evaluates the Total row independently under the unfiltered context, and **1,888 orders contain both categories**.',
            ar: '**ليه الإجمالي ساعات مبيساويش مجموع الصفوف؟** دالة `DISTINCTCOUNT` بتطلع 11,411 للإلكترونيات و 2,477 للملابس (مجموعهم 13,888) لكن الإجمالي **12,000**! ده مش خطأ — لأن DAX بيحسب صف الإجمالي بشكل مستقل، وفيه **1,888 طلب فيهم الصنفين معاً**.',
          },
        ],
        codeLanguage: 'dax',
        annotatedCode: [
          {
            code: '// Core Profit Margin (DIVIDE protects against division by zero)',
            note: {
              en: 'Lotus verified result: `21.4%` (`9,702,829 / 45,350,979`).',
              ar: 'النتيجة المحققة في لوتس: `21.4%`.',
            },
          },
          {
            code: 'Profit Margin = DIVIDE([Total Profit], [Total Revenue], 0)',
            highlight: 'cyan',
          },
          {
            code: '// Regional Share using CALCULATE + ALL to remove Region filter',
            note: {
              en: 'Greater Cairo = `36.8%`, Alexandria = `18.4%`, Nile Delta = `16.3%`.',
              ar: 'القاهرة الكبرى `36.8%`، الإسكندرية `18.4%`، الدلتا `16.3%`.',
            },
          },
          {
            code: '% of Total Revenue = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Dim_Stores[region])))',
            highlight: 'emerald',
          },
          {
            code: '// Time Intelligence: YoY Growth using VAR + SAMEPERIODLASTYEAR',
            note: {
              en: '2023 dipped `-4.8%`; 2024 recovered `+7.3%`.',
              ar: 'سنة 2023 انخفضت `-4.8%`، وسنة 2024 تعافت `+7.3%`.',
            },
          },
          {
            code: 'Revenue YoY % =',
            highlight: 'amber',
          },
          {
            code: '    VAR CurrentRev = [Total Revenue]',
          },
          {
            code: '    VAR PrevRev = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[full_date]))',
          },
          {
            code: '    RETURN DIVIDE(CurrentRev - PrevRev, PrevRev)',
          },
        ],
        keyTable: {
          headers: ['Lotus KPI', 'DAX Pattern', 'Verified Value'],
          rows: [
            ['Total Revenue', '`SUM(Fact_Order_Details[line_total_revenue])`', 'EGP 45,350,979'],
            ['Total Profit & Margin', '`[Total Revenue] - [Total Cost]` / `DIVIDE`', 'EGP 9,702,829 (`21.4%`)'],
            ['Total Orders & AOV', '`DISTINCTCOUNT` / `DIVIDE([Rev], [Orders])`', '12,000 orders · EGP 3,779'],
            ['Return Rate & Days', '`DIVIDE([Returns], [Orders])` / `RELATED`', '`8.8%` · Avg `7.2` days'],
            ['Electronics Revenue', '`CALCULATE([Rev], Dim_Products[category]="Electronics")`', 'EGP 34,391,820 (`75.8%`)'],
          ],
        },
      },
    ],
  },

  /* ===================== MODULE 4: VISUALIZATION & STORYTELLING ===================== */
  {
    id: 'da-storytelling',
    track: 'data-analysis',
    order: 4,
    badge: 'Section 04',
    title: {
      en: 'Visualization, Dashboard Design & Data Storytelling',
      ar: 'التصوير البصري، تصميم لوحات المعلومات، وسرد القصة بالبيانات',
    },
    subtitle: {
      en: '3 Key Questions, 6-Step Dashboard Framework, Visual Selection Matrix, Interactivity, RLS & Lotus 4-Page Executive Story',
      ar: 'الأسئلة الثلاثة، خطوات التصميم الـ 6، اختيار الرسم المناسب، التفاعل والأمان (RLS)، وقصة لوتس التنفيذية',
    },
    deckSource: 'Power BI PDF (Slides 136–170)',
    sections: [
      {
        id: 'vis-story-blueprint',
        deckRef: 'PDF Slides 136–170',
        title: {
          en: 'From Raw Charts to Executive Storytelling (Lotus 4-Page Blueprint)',
          ar: 'من رسوم مبعثرة إلى قصة تنفيذية واضحة (مخطط لوتس ذو الـ 4 صفحات)',
        },
        summary: {
          en: 'How to match visuals to audience needs (Analyst vs. Manager vs. Executive) and communicate the Lotus revenue-vs-margin paradox clearly.',
          ar: 'إزاي تختار الرسم المناسب لكل جمهور وتوصل قصة الإيرادات مقابل هامش الربح بوضوح.',
        },
        deepWalkthrough: [
          {
            en: '**3 Key Questions Before Building Any Visual**: (1) *What type of data?* (Categorical, Numerical, Time-series, Geospatial), (2) *What do you want to communicate?* (**Comparison** → Bar/Column, **Trend over time** → Line, **Composition** → Donut 3–5 slices max, **Relationship** → Scatter), and (3) *Who is the end user?* (**Executive** = high-level KPIs & story; **Manager** = store/region drilldowns; **Analyst** = granular tables & diagnostics).',
            ar: '**3 أسئلة قبل رسم أي Chart**: (1) نوع البيانات؟ (2) عايز توصل إيه؟ (**مقارنة** ← Bar، **اتجاه زمني** ← Line، **نسب** ← Donut بحد أقصى 3–5 شرائح، **علاقة** ← Scatter)، و (3) مين الجمهور؟ (**تنفيذي** = KPIs وقصة، **مدير** = فروع وأقاليم، **محلل** = جداول تفصيلية).',
          },
          {
            en: '**Interactivity & Governance**: Combine **Slicers** (with Apply/Clear All), **Drillthrough** (`Store Detail` page), **Edit Interactions** (Filter vs. Highlight vs. None), **Bookmarks** (Reset / Insight / Story views), and **Row-Level Security (RLS)** so each regional manager only sees their own region’s rows.',
            ar: '**التفاعلية والأمان**: ادمج **Slicers** و **Drillthrough** (صفحة تفاصيل الفرع) و **Edit Interactions** و **Bookmarks** و **Row-Level Security (RLS)** عشان كل مدير إقليم يشوف بيانات إقليمه فقط.',
          },
        ],
        visualizerId: 'lotus-kpi-story',
        keyTable: {
          headers: ['Lotus Dashboard Page', 'Primary Audience', 'Key Visuals & Insights'],
          rows: [
            ['1. Executive Overview', 'C-Suite / Executives', 'KPI Cards (45.35M Rev, 21.4% Margin, +7.3% YoY), Monthly Line Trend, Category Split'],
            ['2. Stores & Regions', 'Regional Managers', 'Top 6 Stores Bar (Cairo Festival City 6.07M), Egypt Map, Drillthrough to Store Detail'],
            ['3. Products & Categories', 'Merchandising', 'Electronics (75.8% rev / 13.1% margin) vs Clothing (24.2% rev / 47.4% margin)'],
            ['4. Customers & Returns', 'CRM & Operations', 'Loyalty Donut (Bronze 49.8%..Platinum 4.3%), Top Customers (Hazem Amin 123,695), 8.8% Return Rate'],
          ],
        },
      },
    ],
  },
];
