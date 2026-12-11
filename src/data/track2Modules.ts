import { StudyModule } from '../types';

export const TRACK2_MODULES: StudyModule[] = [
  /* ===================== GROUP 1: DATA ANALYSIS THEORY ===================== */

  /* ---------- MODULE 1: CHAPTER 3 - DESCRIPTIVE ANALYTICS ---------- */
  {
    id: 'da-ch3-descriptive',
    track: 'data-analysis',
    group: 'da-theory',
    order: 1,
    badge: 'Ch. 03',
    title: {
      en: 'Descriptive Analytics, Central Tendency, Dispersion & Correlation',
      ar: 'التحليل الوصفي، النزعة المركزية، التشتت، والارتباط (Descriptive Analytics)',
    },
    subtitle: {
      en: 'Mean vs. Median Balance, Two Suppliers & Two Universities, Positive/Negative Stability, Variance, IQR, Skewness, Z-Score & Pearson r',
      ar: 'الفرق بين Mean و Median، مثال الموردين والجامعتين، الثبات الإيجابي والسلبي، التشتت (Variance & IQR)، الالتواء، Z-Score، ومعامل الارتباط r',
    },
    deckSource: 'Chapter 03 PDF (64 Slides) + Dr. Shady Ch. 3 Lectures',
    sections: [
      {
        id: 'ch3-analytics-spectrum-central-tendency',
        deckRef: 'Ch. 3 Slides 1–18 · Dr. Shady Part 1',
        title: {
          en: '4 Analytics Types & Central Tendency (Balance Point vs. Middle Location)',
          ar: 'أنواع التحليل الـ 4 ومقاييس النزعة المركزية (نقطة التوازن vs الموقع الوسط)',
        },
        summary: {
          en: 'Descriptive Analytics answers "What happened / is happening?". Mean is the mathematical balance point where deviations sum to zero, while Median is the 50/50 physical middle.',
          ar: 'الـ Descriptive Analytics بيجاوب على "إيه اللي حصل أو بيحصل دلوقتي؟". الـ Mean هو نقطة التوازن الحسابية (Balance Point)، أما الـ Median فهو الموقع الوسط بالظبط (50% قبله و50% بعده).',
        },
        deepWalkthrough: [
          {
            en: 'Data science moves across four stages: Descriptive ("What happened?"), Diagnostic ("Why did it happen?"), Predictive ("What will happen?"), and Prescriptive ("What action should we take?"). Before modeling, you must run EDA, Data Preprocessing, and Descriptive Analysis.',
            ar: 'علم البيانات بيمشي في 4 مراحل: Descriptive (إيه اللي حصل؟)، Diagnostic (ليه حصل؟)، Predictive (إيه اللي هيحصل؟)، و Prescriptive (ناخد أنهي قرار؟). وقبل أي موديل لازم نعمل EDA و Data Preprocessing ثم Descriptive Analysis.',
          },
          {
            en: 'The Arithmetic Mean is the Balance Point (Center of Gravity): the sum of positive deviations above the Mean exactly equals the sum of negative deviations below it, so Sum(x - x_bar) = 0. Because extreme values carry heavy mathematical weight, a single outlier drags the Mean toward itself.',
            ar: 'الـ Mean عبارة عن Balance Point (مركز ثقل الداتا): مجموع الانحرافات الموجبة فوقه بيساوي بالظبط مجموع الانحرافات السالبة تحته، يعني Sum(x - x_bar) = 0. وعشان كده أي Outlier واحد تقيل بيشد الـ Mean ناحيته فوراً!',
          },
          {
            en: 'The Median is strictly a Middle Location (50% below, 50% above by count). It ignores the magnitude of extreme tails—changing the richest person from $1M to $100B leaves the Median untouched. Use Mean for symmetric data without outliers, Median for skewed data (like salaries or prices), and Mode for categorical/nominal data.',
            ar: 'أما الـ Median فهو مجرد Middle Location (نص الداتا بالعدد قبله ونصها بعده). مالهوش دعوة بحجم الأرقام المتطرفة — لو أغنى واحد بقى معاه 100 مليار بدل مليون، الـ Median مش هيتحرك! بنستخدم Mean لو الداتا Symmetric من غير Outliers، و Median لو الداتا Skewed زي المرتبات، و Mode للبيانات الـ Categorical.',
          },
        ],
        analogy: {
          en: 'Imagine 9 people earning 10k EGP and 1 billionaire in a room. The Mean jumps above 100M EGP ("everyone is a millionaire!"), which is a lie for the 9 workers. The Median stays 10k EGP and tells the truth.',
          ar: 'تخيل أوضة فيها 9 موظفين مرتبهم 10 آلاف جنيه ودخل عليهم ملياردير! الـ Mean هينط فوق 100 مليون جنيه كأن كلهم أغنياء وده كدب، بينما الـ Median هيفضل 10 آلاف جنيه ويقول الحقيقة للـ Manager.',
        },
        visualizerId: 'da-mean-median-balance',
        keyTable: {
          headers: ['Measure', 'Core Concept', 'Outlier Sensitivity', 'Best Data Type'],
          rows: [
            ['Mean (x_bar)', 'Balance point; Sum(x - x_bar) = 0', 'High — pulled by extreme tails', 'Symmetric numerical'],
            ['Median (Q2)', 'Middle position (50% / 50% count)', 'Robust — ignores tail magnitude', 'Skewed numerical / Ordinal'],
            ['Mode', 'Most frequent value(s)', 'Robust; can be unimodal or multimodal', 'Categorical / Nominal'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Reporting Mean Alone on Skewed Data or Blindly Imputing Missing Values with Mean',
              ar: 'فخ د. شادي: الاعتماد على Mean لوحده في داتا Skewed أو تعويض الـ Missing بالـ Mean عمياني',
            },
            explanation: {
              en: 'If income or order value is heavily right-skewed, Mean overstates the typical customer. And if you blindly fill Missing Values with Mean before checking MCAR/MAR/MNAR, you distort Variance and hide real operational gaps.',
              ar: 'لو المبيعات أو المرتبات Right-Skewed، الـ Mean هيدي صورة مضللة للـ Manager. ولو عوضت الـ Missing Values بالـ Mean من غير ما تشخص سبب الغياب الأول، يبقى إنت كده حافظ مش فاهم وبتبوظ الـ Variance!',
            },
          },
        ],
      },
      {
        id: 'ch3-dispersion-stability',
        deckRef: 'Ch. 3 Slides 19–36 · Dr. Shady Part 2 & 3',
        title: {
          en: 'Dispersion & Stability: Two Suppliers, Two Universities, Variance & IQR',
          ar: 'مقاييس التشتت والثبات: مثال الموردين والجامعتين، Variance، SD، و IQR',
        },
        summary: {
          en: 'Equal Means can hide totally different risks. Range, Variance (s^2), Standard Deviation (s), and IQR reveal consistency, elite tails, and Positive vs. Negative Stability.',
          ar: 'تساوي الـ Mean ممكن يخبي وراه كوارث! مقاييس التشتت زي Range و Variance و SD و IQR هي اللي بتكشف الاستقرار، المخاطر، والفرق بين Positive و Negative Stability.',
        },
        deepWalkthrough: [
          {
            en: 'Two Suppliers Trap (Both Mean = 10 days): Supplier 1 (Dawson) delivers in 9–11 days (predictable, narrow spread); Supplier 2 (J.C. Clark) delivers in 7–15 days (unpredictable, risk of stockouts). Never evaluate a vendor or KPI using Mean alone!',
            ar: 'مثال الموردين الاتنين (الـ Mean بتاعهم 10 أيام): المورد الأول (Dawson) بيسلم من 9 لـ 11 يوم (ثبات عالي)، أما المورد التاني (J.C. Clark) من 7 لـ 15 يوم (ممكن يعطلك المصنع!). عشان كده هو الـ Mean لوحده يكفي؟ لأ غلط!',
          },
          {
            en: 'Two Universities Trap (Both Mean = 75): University A has Range = 40 (60–100, SD = 10.8) -> high quality assurance, nobody fails, but ceiling is 100. University B has Range = 80 (40–120, SD = 23.7) -> high variance: both failing students (40) AND rare elite performers (120). Also beware confounding factors like exam difficulty!',
            ar: 'مثال الجامعتين (الاتنين Mean = 75): جامعة A الـ Range بتاعها 40 (من 60 لـ 100، SD = 10.8) يعني ضمان جودة ومحدش بيسقط بس أقصاهم 100. جامعة B الـ Range بتاعها 80 (من 40 لـ 120، SD = 23.7) يعني فيها طلبة بتسقط (40) وفيها عباقرة (120)! وخلي بالك من عامل تالت (Confounding Factor) زي صعوبة الامتحان.',
          },
          {
            en: 'Stability is NOT always good! Positive Stability means consistently high performance (low SD around A/A+). Negative Stability means consistently poor performance (low SD around C/C-). Compare the Ideal Number of Children case: Men [0,0,0,2,4,4,4] (Mean=2, Range=4, SD=2.0) vs. Women [0,2,2,2,2,2,4] (Mean=2, Range=4, SD=1.2) — same Mean AND same Range, yet SD proves Women are far more clustered around 2!',
            ar: 'الثبات مش دايماً ميزة! في Positive Stability (ثبات على التفوق) وفي Negative Stability (ثبات على الفشل زي C و C-). وشوف مثال عدد الأطفال المثالي: الرجالة [0,0,0,2,4,4,4] والستات [0,2,2,2,2,2,4] — الاتنين نفس الـ Mean (2) ونفس الـ Range (4)، بس الـ SD عند الستات 1.2 وعند الرجالة 2.0، وده يثبت إن الـ Range لوحده أعمى عن التوزيع الداخلي!',
          },
        ],
        visualizerId: 'da-dispersion-stability',
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'range_val = max(x) - min(x)  # Weakest: uses only 2 extreme points',
            note: {
              en: 'Range ignores internal clustering and explodes if one outlier enters.',
              ar: 'الـ Range بيبص على أكبر وأصغر قيمة بس، وبيبوظ فوراً مع أي Outlier.',
            },
            highlight: 'amber',
          },
          {
            code: 'iqr = q3 - q1  # Middle 50% spread; robust to top 25% & bottom 25% outliers',
            note: {
              en: 'IQR pairs naturally with Median for skewed distributions.',
              ar: 'الـ IQR بيقيس تشتت الـ 50% اللي في النص، وممتاز مع الداتا الـ Skewed.',
            },
            highlight: 'emerald',
          },
          {
            code: 'sample_var = sum((xi - mean) ** 2 for xi in x) / (n - 1)  # Degrees of freedom',
            note: {
              en: 'Sample variance divides by n - 1 (Bessel correction) so sample spread is unbiased.',
              ar: 'في العينة (Sample) بنقسم على n - 1 عشان نعوض درجات الحرية (Degrees of Freedom).',
            },
            highlight: 'cyan',
          },
          {
            code: 'sample_sd = sample_var ** 0.5  # Same unit as original data (days, EGP, marks)',
            note: {
              en: 'SD brings Variance back from squared units (days^2) to interpretable units (days).',
              ar: 'الـ SD بيرجع الوحدة لأصلها بدل ما تبقى مربعة (زي جنيه^2) عشان نعرف نفسرها.',
            },
            highlight: 'cyan',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Confusing High Variation with Outliers',
              ar: 'فخ: الخلط بين التشتت العالي (Variation) والقيم الشاذة (Outliers)',
            },
            explanation: {
              en: 'High SD in a bimodal or wide population (like University B) can be genuine spread across valid segments, whereas an outlier is an isolated extreme point far outside normal bounds (1.5 * IQR or |Z| > 3). Never delete valid high-variance segments blindly.',
              ar: 'مش كل SD كبير معناه Outliers! ممكن يكون طبيعة السوق متقسمة شرائح واسعة. الـ Outlier نقطة معزولة بره النطاق، أما الـ Variation فده طبيعة الانتشار، ولو مسحته تبقى بتزور الداتا!',
            },
          },
        ],
      },
      {
        id: 'ch3-skewness-empirical-zscore-corr',
        deckRef: 'Ch. 3 Slides 37–64',
        title: {
          en: 'Skewness, Empirical Rule, Z-Score, Covariance & Pearson Correlation',
          ar: 'الالتواء (Skewness)، القاعدة التجريبية، Z-Score، Covariance، والارتباط (Correlation)',
        },
        summary: {
          en: 'How distribution shape links Mean vs. Median, how Z-Scores standardize apples-to-oranges scales, and why Pearson r solves Covariance unit dependency.',
          ar: 'إزاي شكل التوزيع يحدد العلاقة بين Mean و Median، وإزاي Z-Score بيوحد المقاييس، وليه Pearson r حل مشكلة اعتماد Covariance على الوحدات.',
        },
        deepWalkthrough: [
          {
            en: 'Skewness direction follows the tail, not the hump! Right-Skewed (Positive): long right tail pulls Mean > Median > Mode. Left-Skewed (Negative): long left tail pulls Mean < Median < Mode. Symmetric (Normal): Mean = Median = Mode.',
            ar: 'اتجاه الـ Skewness بيتبع الديل (Tail) مش القمة! في Right-Skewed الديل رايح يمين فبيشد الـ Mean يبقى أكبر من الـ Median. في Left-Skewed الديل رايح شمال فالـ Mean أقل من الـ Median. لو متماثل يبقوا قد بعض.',
          },
          {
            en: 'For roughly bell-shaped (Normal) data, the Empirical Rule states: ~68% of observations fall within Mean +/- 1s, ~95% within +/- 2s, and ~99.7% (nearly 100%) within +/- 3s. Points outside |Z| > 3 are strong outlier candidates.',
            ar: 'في التوزيع الطبيعي (Normal Distribution)، القاعدة التجريبية بتقول: 68% من الداتا جوه +/- 1s، و 95% جوه +/- 2s، وحوالي 99.7% جوه +/- 3s. وأي نقطة |Z| > 3 غالباً Outlier.',
          },
          {
            en: 'Z-Score z = (x - x_bar) / s converts any metric into standard deviations from the mean, letting you compare scores across different scales (e.g., Math test out of 100 vs. SAT out of 1600).',
            ar: 'الـ Z-Score بيحسب إنت بعيد كام Standard Deviation عن المتوسط: z = (x - mean) / s. وده بيخليك تقارن حاجات بمقاييس مختلفة تماماً مقارنة عادلة.',
          },
          {
            en: 'Covariance measures joint direction of two variables, but its magnitude changes if you switch meters to centimeters or EGP to USD! Pearson Correlation r = Cov(X, Y) / (s_X * s_Y) divides out the scales, producing a pure dimensionless score in [-1, +1].',
            ar: 'الـ Covariance بيوضح اتجاه العلاقة بين متغيرين بس قيمته بتتغير لو غيرت الوحدة من جنيه لدولار! عشان كده Pearson Correlation r بيقسم على (s_X * s_Y) فبيديك رقم صافي من -1 لـ +1 من غير وحدات.',
          },
        ],
        visualizerId: 'da-skew-zscore-corr',
        keyTable: {
          headers: ['Metric', 'Formula / Rule', 'Scale / Range', 'Key Insight'],
          rows: [
            ['Right Skew', 'Tail stretches right', 'Skewness > 0', 'Mean > Median > Mode'],
            ['Left Skew', 'Tail stretches left', 'Skewness < 0', 'Mean < Median < Mode'],
            ['Z-Score', '(x - mean) / s', 'Unitless (SDs)', 'Compare across different scales; |z| > 3 extreme'],
            ['Covariance', 'Sum((xi-x_bar)(yi-y_bar)) / (n-1)', 'Unbounded, unit-dependent', 'Shows direction (+ / -), NOT strength'],
            ['Pearson r', 'Cov(X, Y) / (s_X * s_Y)', '[-1, +1] dimensionless', 'Strength + direction; r != causation'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Correlation Implies Causation & Non-Linear Blindness',
              ar: 'فخ: افتراض إن الـ Correlation معناه سببية (Causation)',
            },
            explanation: {
              en: 'High r between ice cream sales and drowning does not mean ice cream causes drowning—both are driven by summer heat (confounding variable). Also, Pearson r only detects linear relationships; a strong U-shaped curve can still have r ~ 0.',
              ar: 'لو لقيت Correlation عالي بين مبيعات الآيس كريم وحالات الغرق، مش معناه إن الآيس كريم بيغرق الناس! العامل المشترك هو الحر (Confounding Variable). وكمان Pearson r بيقيس العلاقة الخطية بس.',
            },
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 2: CHAPTER 4 - KPIS & STORYTELLING ---------- */
  {
    id: 'da-ch4-kpis-storytelling',
    track: 'data-analysis',
    group: 'da-theory',
    order: 2,
    badge: 'Ch. 04',
    title: {
      en: 'KPIs, Performance Ratios & Executive Storytelling',
      ar: 'مؤشرات الأداء (KPIs)، النسب، وسرد القصة التنفيذية (Executive Storytelling)',
    },
    subtitle: {
      en: 'BPM/CPM/EPM/SEM, KPI vs. Raw Number, Percentage vs. Rate vs. Ratio, Web Search Gaps, Retail ATV/UPT, Customer CLV/CRR & Marketing MROI',
      ar: 'إدارة الأداء، الفرق بين KPI والرقم الخام، النسبة والمعدل، مؤشرات البحث والويب، التجزئة ATV/UPT، احتفاظ العملاء CLV/CRR، و Inventory/Marketing KPIs',
    },
    deckSource: 'Chapter 04 - KPIs PDF (55 Slides)',
    sections: [
      {
        id: 'ch4-bpm-kpi-foundations',
        deckRef: 'Ch. 4 Slides 1–16',
        title: {
          en: 'BPM Frameworks, Raw Numbers vs. KPIs & Percentage vs. Rate vs. Ratio',
          ar: 'منظومة BPM، الفرق بين الرقم الخام والـ KPI، والفرق بين Percentage و Rate و Ratio',
        },
        summary: {
          en: 'A raw number like "10,000 orders" is useless without a denominator, baseline, or target. KPIs live inside Business Performance Management (BPM) as rates, ratios, averages, or percentages.',
          ar: 'أي رقم خام لوحده زي "10,000 أوردر" مش KPI أصلاً! الـ KPI الحقيقي لازم يكون Rate أو Ratio أو Average أو Percentage مربوط بهدف ومقارنة، جوه منظومة BPM.',
        },
        deepWalkthrough: [
          {
            en: 'Industry names for performance management include BPM (Business), CPM (Corporate — Gartner), EPM (Enterprise — Oracle), and SEM (Strategic Enterprise Management — SAP). All align strategic goals with operational execution through KPIs.',
            ar: 'إدارة الأداء ليها كذا مسمى في الشركات: BPM، أو CPM (Gartner)، أو EPM (Oracle)، أو SEM (SAP). كلها بتترجم أهداف الشركة لمؤشرات قياس قابلة للتنفيذ.',
          },
          {
            en: 'Why "5,000 liters of fuel consumed" is NOT a KPI: it is raw data without context. Turning it into a KPI requires normalization and comparison: "15% increase in fuel consumption per km compared to last month" -> now management can investigate vehicle maintenance or routing.',
            ar: 'ليه جملة "استهلكنا 5,000 لتر بنزين" مش KPI؟ لأنها رقم أعمى من غير سياق! عشان تبقى KPI لازم تنسبها لوحدة وتقارنها: "زيادة 15% في استهلاك البنزين لكل كيلومتر مقارنة بالشهر اللي فات" — ساعتها الـ Manager يعرف ياخد قرار.',
          },
          {
            en: 'Know the 3 mathematical forms: Percentage = (Part / Whole) * 100 (proportion of a whole, e.g. 20% conversion rate); Rate = Events / Time or Reference Unit (speed/intensity, e.g. 50 orders/hour or defect rate per 1,000 units); Ratio = Value A / Value B (structural balance, e.g. LTV:CAC = 3:1).',
            ar: 'فرق بين الـ 3 صيغ دول كويس: الـ Percentage هي جزء من كل مضروب في 100 (زي Conversion Rate 20%). الـ Rate بيقيس سرعة أو تكرار بالنسبة لوحدة أو وقت (زي 50 أوردر في الساعة). الـ Ratio مقارنة بين كميتين (زي LTV:CAC = 3:1).',
          },
        ],
        visualizerId: 'da-kpi-tree',
        keyTable: {
          headers: ['Form', 'Formula', 'Measures', 'Example'],
          rows: [
            ['Percentage (%)', '(Part / Whole) * 100', 'Proportion / share', 'Cart Completion Rate = 62%'],
            ['Rate', 'Events / Reference Unit or Time', 'Speed / intensity', '15 orders per hour; 12% increase/month'],
            ['Ratio', 'Value A : Value B', 'Structural balance', 'LTV : CAC = 3 : 1'],
            ['Raw Number (NOT KPI)', 'Absolute count / sum', 'Unnormalized volume', '"10,000 orders on Monday" (no context!)'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Presenting Vanity Raw Counts to Executives Without a Denominator or Target',
              ar: 'فخ: عرض أرقام خام (Vanity Metrics) للمدير من غير نسبة أو Target',
            },
            explanation: {
              en: 'Saying "Revenue reached 10M EGP" or "We had 10,000 orders" hides whether margin collapsed, traffic tripled while conversion dropped, or target was 15M EGP. Always pair volume with a ratio/rate and benchmark (YoY, MoM, or Target).',
              ar: 'لما تقول للمدير "حققنا 10,000 أوردر" ويسألك "طب ده حلو ولا وحش؟" يبقى إنت معملتش KPI! لازم تقول مقارنة بالـ Target أو بالزيارات (Conversion Rate).',
            },
          },
        ],
      },
      {
        id: 'ch4-web-retail-kpis',
        deckRef: 'Ch. 4 Slides 17–34',
        title: {
          en: 'Web Analytics & Retail KPIs (Zero-Result vs. Zero-Yield, NSR, ATV, UPT, AP)',
          ar: 'مؤشرات الويب والتجزئة: البحث الفاشل (Zero-Result vs Zero-Yield) ومعادلات NSR و ATV و UPT',
        },
        summary: {
          en: 'Diagnose e-commerce leaks from internal search UX to checkout, and decompose Net Sales Revenue into Transaction Volume, Basket Size (UPT), and Average Price (AP).',
          ar: 'إزاي تشخص مشاكل المتاجر الإلكترونية من أول محرك البحث لحد الدفع، وتفكك صافي المبيعات لـ ATV و UPT و AP عشان تعرف الخلل فين بالظبط.',
        },
        deepWalkthrough: [
          {
            en: 'Web Search Diagnostics distinguish two very different UX bugs: % Zero Result Searches = searches returning 0 items (catalog gaps, missing synonyms, or typo handling). % Zero Yield Searches = searches that DO show results, yet get 0 clicks (bad ranking, irrelevant results, or uncompetitive pricing).',
            ar: 'في تحليل بحث الموقع، في فرق جوهري بين مؤشرين: Zero Result Searches يعني العميل بحث وملقاش ولا منتج (نقص مخزون أو مرادفات كلمات). أما Zero Yield Searches فظهرتله نتايج بس مضغطش على ولا واحدة — وده معناه ترتيب النتايج (Relevance) أو السعر وحش!',
          },
          {
            en: 'Distinguish Order Conversion Rate (Orders / Visitors, or Orders / Visits) from Buyer Conversion Rate (Unique Buyers / Unique Visitors) — one repeat buyer placing 5 orders inflates Order CR without growing the buyer base. Also track Cart Start Rate vs. Cart Completion Rate.',
            ar: 'فرق بين Order Conversion Rate (عدد الأوردرات / الزوار) و Buyer Conversion Rate (عدد المشترين الفريدين / الزوار الفريدين) — لو عميل واحد اشترى 5 مرات هيرفع الأولاني ومش هيزود قاعدة العملاء. وتابع Cart Start Rate مقابل Cart Completion Rate.',
          },
          {
            en: 'Retail Revenue Decomposition: Gross Sales Revenue (GSR) = Sum(Units * Selling Price). Net Sales Revenue (NSR) = GSR - Returns - Discounts - Allowances. Critically, NSR = ATV * Transactions, and ATV = UPT * AP, where UPT = Units / Transactions and AP = NSR / Units.',
            ar: 'تشريح مبيعات التجزئة (Retail KPIs): إجمالي المبيعات (GSR) بنطرح منه المرتجعات والخصومات يدينا صافي المبيعات (NSR). والقاعدة الذهبية: NSR = ATV * Tx، وكمان ATV = UPT * AP (متوسط القطع في الفاتورة × متوسط سعر القطعة).',
          },
        ],
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'nsr = gsr - returns - discounts - allowances',
            note: {
              en: 'Never celebrate Gross Sales if Returns or Discounts spiked silently.',
              ar: 'أوعى تفرح بالـ GSR لو المرتجعات والخصومات واكلة صافي المبيعات (NSR).',
            },
            highlight: 'rose',
          },
          {
            code: 'atv = nsr / transactions  # Equals upt * ap',
            note: {
              en: 'Average Transaction Value rises if customers buy more items (UPT) OR pricier items (AP).',
              ar: 'متوسط الفاتورة (ATV) بيزيد بحاجتين: يا العميل يزود عدد القطع (UPT) يا يشتري قطع أغلى (AP).',
            },
            highlight: 'cyan',
          },
          {
            code: 'upt = units_sold / transactions; ap = nsr / units_sold',
            note: {
              en: 'Decomposing ATV into UPT * AP pinpoints whether cross-selling or pricing drove the shift.',
              ar: 'التفكيك ده هو اللي بيقول للـ Manager هل الزيادة من الـ Cross-selling ولا من رفع الأسعار.',
            },
            highlight: 'emerald',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Mixing Zero-Result and Zero-Yield Searches in Root Cause Diagnosis',
              ar: 'فخ: الخلط بين Zero-Result و Zero-Yield في تشخيص سبب خسارة المبيعات',
            },
            explanation: {
              en: 'If Zero-Yield is high, buying more inventory will NOT fix it—your search ranking algorithm or product thumbnails/prices are failing to earn clicks.',
              ar: 'لو الـ Zero-Yield هو اللي عالي، شراء بضاعة جديدة مش هيحل المشكلة! المشكلة في خوارزمية ترتيب البحث أو في جاذبية السعر والمنتج.',
            },
          },
        ],
      },
      {
        id: 'ch4-customer-inventory-marketing',
        deckRef: 'Ch. 4 Slides 35–55',
        title: {
          en: 'Customer (CLV, CRR, CCR), Inventory (ST, STR, OSR) & Marketing (CAC, MROI, CAR)',
          ar: 'مؤشرات العملاء (CLV, CRR, CCR)، المخزون (ST, STR, OSR)، والتسويق (CAC, MROI, CAR)',
        },
        summary: {
          en: 'Master retention identity (CRR + CCR = 100%), inventory turnover vs. sell-through vs. stockouts, and marketing profitability (CAC & MROI).',
          ar: 'إزاي تحسب احتفاظ العملاء من غير ما تقع في فخ العملاء الجدد، وتوازن بين دوران المخزون ونفاذه، وتقيس عائد التسويق الحقيقي (MROI & CAC).',
        },
        deepWalkthrough: [
          {
            en: 'Customer Retention Rate: CRR = ((End Customers - New Customers) / Start Customers) * 100. You MUST subtract New Customers so newly acquired buyers do not hide churning existing customers! Customer Churn Rate CCR = (Lost / Start) * 100, and CRR + CCR = 100%.',
            ar: 'معدل الاحتفاظ بالعملاء: CRR = ((عدد نهاية الفترة - العملاء الجدد) / عدد بداية الفترة) * 100. لازم نطرح الـ New Customers عشان ميتداريش بيهم هروب العملاء القدام! ودايماً CRR + CCR = 100%.',
          },
          {
            en: 'Customer Lifetime Value: CLV = Average Purchase Value * Purchase Frequency * Customer Lifespan. Healthy SaaS/e-commerce benchmarks look for CLV : CAC >= 3:1, where CAC = (Marketing + Sales Costs) / New Customers Acquired.',
            ar: 'قيمة العميل مدى الحياة: CLV = متوسط الفاتورة × تكرار الشراء × عمر العميل معانا. ولازم دايماً نقارنها بتكلفة الاستحواذ CAC = (تكاليف التسويق والمبيعات) / العملاء الجدد.',
          },
          {
            en: 'Inventory KPIs: COGS = Beginning Inv + Purchases - Ending Inv. Stock Turnover (ST) = COGS / Average Inventory (how many times inventory cycles per year). Sell-Through Rate (STR) = (Units Sold / Units Received) * 100. Out-of-Stock Rate (OSR) = (Out-of-Stock Events / Total Demand Checks) * 100.',
            ar: 'مؤشرات المخزون: تكلفة البضاعة المباعة COGS = أول المدة + المشتريات - آخر المدة. معدل دوران المخزون ST = COGS / متوسط المخزون. نسبة التصريف STR = (المباع / المستلم) * 100. ومعدل العجز OSR = حالات نفاذ المخزون / إجمالي الطلب.',
          },
          {
            en: 'Online & Marketing KPIs: Cart Abandonment Rate (CAR) = ((Carts Created - Carts Completed) / Carts Created) * 100 (checkout friction signal). MROI = ((Marketing-Attributed Gross Margin or Revenue - Marketing Cost) / Marketing Cost) * 100.',
            ar: 'مؤشرات التسويق والأونلاين: هجر السلة CAR = ((السلات المفتوحة - المكتملة) / المفتوحة) * 100 (لو عالي راجع تكلفة الشحن أو الدفع). والعائد على التسويق MROI بيقيس صافي الربح أو العائد بعد خصم تكلفة الحملة مقسوماً على تكلفتها.',
          },
        ],
        keyTable: {
          headers: ['Domain', 'KPI', 'Formula', 'Decision Trigger'],
          rows: [
            ['Customer', 'CRR', '((End - New) / Start) * 100', 'Subtract New! CRR + CCR = 100%'],
            ['Customer', 'CLV', 'APV * Freq * Lifespan', 'Compare vs. CAC (target >= 3:1)'],
            ['Inventory', 'Stock Turnover (ST)', 'COGS / Avg Inventory', 'Low ST = dead stock; high ST = watch OSR'],
            ['Inventory', 'Sell-Through (STR)', '(Units Sold / Units Received) * 100', 'Seasonal stock clearance pacing'],
            ['Marketing', 'Cart Abandon (CAR)', '((Created - Completed) / Created) * 100', 'High CAR -> checkout/shipping friction'],
            ['Marketing', 'CAC', '(Mktg + Sales Cost) / New Customers', 'Rising CAC squeezes unit economics'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Forgetting to Subtract New Customers in CRR & Comparing Gross Revenue Directly to Ad Spend',
              ar: 'فخ: نسيان طرح العملاء الجدد في CRR، أو حساب MROI بإيرادات الشركة كلها',
            },
            explanation: {
              en: 'Using End/Start for CRR lets aggressive paid ads mask a leaking bucket of churned loyalists. Likewise, MROI must use Marketing-Attributed Revenue/Margin—never lump organic store traffic into campaign MROI!',
              ar: 'لو قسمت End/Start على طول من غير ما تطرح الجدد، الإعلانات هتداري إن عملاءك القدام بيهربوا! ونفس الشيء في الـ MROI أو ROAS: أوعى تدخل مبيعات الأورجانيك جوه عائد الحملة!',
            },
          },
        ],
      },
    ],
  },

  /* ===================== GROUP 2: POWER BI (LOTUS EGYPT) ===================== */

  /* ---------- MODULE 3: POWER BI SEC 1 - POWER QUERY ---------- */
  {
    id: 'da-power-query',
    track: 'data-analysis',
    group: 'power-bi',
    order: 3,
    badge: 'PBI Sec. 01',
    title: {
      en: 'Power Query & ETL Data Cleaning (Lotus Egypt)',
      ar: 'تنظيف وتجهيز البيانات في Power Query (مشروع لوتس مصر)',
    },
    subtitle: {
      en: 'Storage Modes, Profiling (1,000-row caveat), Locale Dates, Case Sensitivity, Group By, Pivot/Unpivot, Merge vs. Append & Staging Enable Load',
      ar: 'أوضاع التخزين، فحص الجودة (1,000 صف)، التواريخ بـ Locale، حساسية الحروف في M، التجميع، Pivot/Unpivot، Merge vs Append، وإعداد Enable Load',
    },
    deckSource: 'Data Analysis (Power BI).pdf (Slides 6–62)',
    sections: [
      {
        id: 'pq-modes-ribbon-profiling',
        deckRef: 'PBI PDF Slides 6–28',
        title: {
          en: 'Back-End vs. Front-End, Storage Modes & Profiling (1,000-Row Caveat)',
          ar: 'معمارية Power BI، أوضاع التخزين، وفحص الجودة (حكاية الـ 1,000 صف)',
        },
        summary: {
          en: 'Power BI splits into Back-End (Power Query/M, Data Model) and Front-End (DAX, Visuals). Choose Import for Lotus Egypt speed, and never trust Column Profiling without switching to "Entire data set".',
          ar: 'الـ Power BI متقسم Back-End (تنظيف Power Query وموديل) و Front-End (DAX وتصميم). وفي فحص الداتا، إوعى تثق في الـ Profile الافتراضي اللي بيفحص أول 1,000 صف بس!',
        },
        deepWalkthrough: [
          {
            en: 'Storage Modes: Import Mode compresses data into RAM (VertiPaq) with full DAX & Power Query support—best for Lotus Egypt (~12k orders). DirectQuery keeps data in the source DB for huge/live data (slower, limited M/DAX). Composite mixes both; Live Connection connects to an external SSAS/Semantic Model (no Power Query, no modeling).',
            ar: 'أوضاع التخزين الـ 4: الـ Import بيضغط الداتا في الرامات وبيشتغل بأسرع أداء وبيدعم كل M و DAX (وده الأنسب لمشروع لوتس مصر). الـ DirectQuery بيسيب الداتا في السيرفر للداتا الضخمة أو Live. الـ Composite خليط، والـ Live Connection بيتصل بموديل جاهز مقفول.',
          },
          {
            en: 'Power Query Ribbon Law: Transform tab overwrites the existing column in place; Add Column tab creates a brand-new column. Every click generates an immutable M step in Applied Steps (watch out for automatic "Changed Type" steps breaking later transforms!).',
            ar: 'قانون الـ Ribbon: تاب Transform بيعدل على العمود نفسه في مكانه، أما Add Column بيعمل عمود جديد. وكل خطوة بتتكتب بلغة M في Applied Steps — خد بالك من خطوة Changed Type الأوتوماتيك اللي ممكن تبوظ أصفار التليفونات!',
          },
          {
            en: 'By default, Column Quality, Column Distribution, and Column Profile inspect ONLY the Top 1,000 rows! In Lotus Egypt, missing emails in dim_customers (374–382 nulls) or pipe-delimiter nulls in dim_products (37 electronics rows) can hide beyond row 1,000 unless you click "Column profiling based on entire data set" in the bottom-left status bar.',
            ar: 'افتراضياً، Power Query بيفحص أول 1,000 صف بس! في جدول العملاء (3,050 صف) أو المنتجات، أخطاء زي الـ 374 إيميل فاضي ممكن متظهرش في أول 1,000 صف. لازم تغير الإعداد من تحت على الشمال لـ "Column profiling based on entire data set".',
          },
        ],
        keyTable: {
          headers: ['Lotus Raw File', 'Raw Count / Issue', 'Root Cleaning Action'],
          rows: [
            ['dim_customers.csv', '3,050 rows (50 dupes); mixed birth_date; 6 genders; phone spaces; ~374-382 null emails', 'Remove duplicates on customer_id -> 3,000; Locale en-GB date; standardize gender; Trim/Clean phone'],
            ['dim_products.csv', '345 rows; "EGP 90" text price; pipe `|` name with 37 null electronics', 'Extract/Replace "EGP " -> Currency; Split by `|` and preserve/handle 37 electronics rows'],
            ['fact_orders_2022_2023 + 2024', '7,942 + 4,058 -> 12,000 orders; 632 null employee_id; 12 payment_method spellings', 'Append 2022_2023 + 2024; KEEP 632 null employee_ids (online orders!); Trim/Clean payment -> 6'],
            ['fact_order_details & fact_returns', '25,099 order lines; 1,056 returns (avg 7.2d, min 1d, max 14d)', 'Inspect grain & link cleanly via OrderID / ProductID'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Filtering Out the 632 Null employee_id Rows in Fact_Orders',
              ar: 'فخ د. شادي: مسح الـ 632 صف اللي فيهم employee_id بـ Null',
            },
            explanation: {
              en: 'Those 632 rows are genuine online orders placed with no in-store sales rep! Dropping them erases EGP 2.42M in revenue. Keep them in Fact_Orders (optionally map/label Online in reports via Dim_Stores or handle blank rep gracefully).',
              ar: 'دي أسوأ حاجة ممكن نعملها! الـ 632 صف دول أوردرات أونلاين ملهاش موظف مبيعات (Cashier/Rep). لو مسحتهم هتمسح 2.42 مليون جنيه مبيعات حقيقية من الشركة!',
            },
          },
        ],
      },
      {
        id: 'pq-cleaning-transforms-m',
        deckRef: 'PBI PDF Slides 29–46',
        title: {
          en: 'Locale Dates, M Case Sensitivity, Text/Numeric Tools & Upstream Order',
          ar: 'التواريخ المختلطة (Locale)، حساسية الحروف في M، وأولوية التنظيف (Upstream First)',
        },
        summary: {
          en: 'Fix mixed date formats (1981-05-01 and 28/12/1995) with Using Locale, protect leading zeros on Egyptian phones, and respect Power Query M strict case sensitivity.',
          ar: 'حل لغز التواريخ المختلطة بـ Using Locale (en-GB)، حافظ على صفر التليفون المصري كـ Text، وخد بالك إن لغة M بتفرق بين الحرف الكابيتال والسمول.',
        },
        deepWalkthrough: [
          {
            en: 'Lotus dim_customers mixes ISO (`1981-05-01`) and DD/MM/YYYY (`28/12/1995`). On a US-locale Windows machine, standard Date conversion throws `Error` on `28/12/1995` because there is no 28th month! Fix: Right-click -> Change Type -> Using Locale -> Date + English (United Kingdom) (`en-GB`).',
            ar: 'عمود birth_date فيه تواريخ زي 1981-05-01 و 28/12/1995. لو الجهاز أمريكي (MM/DD) هيضرب Error في 28/12 لأن مفيش شهر 28! الحل: Change Type -> Using Locale -> Date + English (United Kingdom).',
          },
          {
            en: 'Power Query M is strictly CASE-SENSITIVE (`"cairo"` != `"Cairo"`, `"Male"` != `"male"`), whereas DAX/VertiPaq ignores case! Always Trim -> Clean -> Capitalize Each Word / Lowercase BEFORE running Remove Duplicates or Group By—otherwise `"Cash "` and `"Cash"` stay separate groups.',
            ar: 'لغة M في Power Query حساسة لحالة الحروف (Case-Sensitive) على عكس DAX! يعني "Cash" غير "cash"، و "Cash " غير "Cash". فلازم تعمل Trim و Clean وتوحد الحالة (Capitalize Each Word) قبل Remove Duplicates أو Group By.',
          },
          {
            en: 'Upstream-to-Downstream Rule: Fix data quality upstream in Power Query (not with bloated DAX workarounds downstream), and NEVER cast phone numbers (`010...`) as Whole Number—keep them Text so the leading `0` survives.',
            ar: 'قاعدة ذهبية: نضف الداتا بدري في المنبع (Upstream في Power Query) قبل ما توصل للموديل والـ DAX. وأوعى تحول رقم التليفون أو الـ ID لـ Number عشان الصفر اللي على الشمال هيطير!',
          },
        ],
        codeLanguage: 'm',
        annotatedCode: [
          {
            code: 'Table.TransformColumnTypes(Source, {{"birth_date", type date}}, "en-GB")',
            note: {
              en: 'Parses both ISO and DD/MM/YYYY strings without US MM/DD errors.',
              ar: 'بيفهم التواريخ البريطانية (يوم/شهر/سنة) و ISO من غير أخطاء.',
            },
            highlight: 'emerald',
          },
          {
            code: 'Table.TransformColumns(PrevStep, {{"payment_method", each Text.Proper(Text.Trim(_)), type text}})',
            note: {
              en: 'Trim whitespace + normalize case BEFORE distinct grouping (collapses 12 -> 6 values).',
              ar: 'شيل المسافات ووحد الحروف عشان 12 شكل للـ payment_method يرجعوا 6 بالظبط.',
            },
            highlight: 'cyan',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Running Remove Duplicates Before Trimming & Case Normalizing',
              ar: 'فخ: عمل Remove Duplicates أو Group By قبل Trim وتوحيد الحروف',
            },
            explanation: {
              en: 'Because M is case- and whitespace-sensitive, `"Cairo "` and `"cairo"` are treated as distinct keys and survive deduplication.',
              ar: 'بسبب حساسية M للحروف والمسافات، "Cairo " و "cairo" هيتشافوا قيمتين مختلفتين وهيعملوا تكرار في جدول الـ Dimension يكسر العلاقة!',
            },
          },
        ],
      },
      {
        id: 'pq-reshape-combine-staging',
        deckRef: 'PBI PDF Slides 47–62',
        title: {
          en: 'Group By, Pivot/Unpivot, Merge (6 Joins) vs. Append, Duplicate/Reference & Staging',
          ar: 'Group By و Unpivot، الدمج والإلحاق (Merge 6 Joins vs Append)، Duplicate vs Reference، وإعداد Enable Load',
        },
        summary: {
          en: 'Reshape wide spreadsheets with Unpivot Other Columns, combine years with Append, enrich horizontally with Merge (especially Left Anti for orphan checks), and disable Enable Load on staging queries.',
          ar: 'فك الجداول العريضة بـ Unpivot Other Columns، اجمع السنين تحت بعض بـ Append، اربط الجداول بالعرض بـ Merge، واقفل Enable Load للجداول الوسيطة.',
        },
        deepWalkthrough: [
          {
            en: 'Reshaping: Group By aggregates rows into summary tables. Transpose flips rows<->columns (needs Promote Headers after). Pivot turns row categories into columns. Unpivot Other Columns (select `Product`, right-click -> Unpivot Other Columns) turns `Jan..Dec` wide columns into clean `Attribute` + `Value` rows—and automatically handles new months like `Jan_2025`!',
            ar: 'إعادة التشكيل: Group By للتجميع، Transpose بيقلب الصفوف أعمدة. والأهم: لما يكون عندك أعمدة شهور (Jan, Feb, Mar...)، اختار عمود الاسم واعمل Unpivot Other Columns عشان أي شهر جديد ينضاف مستقبلاً يتفك أوتوماتيك!',
          },
          {
            en: 'Combine Vertically vs. Horizontally: Append stacks identical-schema tables vertically (Lotus `fact_orders_2022_2023` 7,942 + `fact_orders_2024` 4,058 -> 12,000 rows; or Combine Files from Folder). Merge joins tables horizontally with 6 Join Kinds: Left Outer (keep all left), Right Outer, Full Outer, Inner (matches only), Left Anti (left rows with NO match — goldmine for finding orphan keys!), Right Anti.',
            ar: 'الجمع الرأسي والأفقي: Append بيحط الجداول فوق بعض (زي 2022_2023 فوق 2024 يدونا 12,000 أوردر). أما Merge فبيربط جدولين بالعرض بـ 6 أنواع Join — وأخطرهم Left Anti Join اللي بيكشف الصفوف اليتيمة (Orphan Keys) اللي ملهاش مقابل في جدول تاني!',
          },
          {
            en: 'Duplicate vs. Reference & Staging: Duplicate copies M code independently; Reference points to the parent query output (downstream lineage). For staging queries only used inside an Append/Merge, uncheck `Enable load` (saves RAM & keeps Data Model clean) while keeping `Include in report refresh` ON (unless static archive). Also parameterize `FolderPath` so moving files does not break queries.',
            ar: 'فرق مهم: Duplicate بينسخ الكود مستقل، أما Reference بياخد من مخرجات الجدول الأول. والجداول الوسيطة (Staging) اللي اتعملت عشان ندمجها بس لازم نقفل فيها Enable Load عشان متستهلكش رامات، بس نسيب Include in report refresh شغالة!',
          },
        ],
        visualizerId: 'lotus-pq-pipeline',
        keyTable: {
          headers: ['Operation', 'Direction / Purpose', 'Key Detail'],
          rows: [
            ['Append / Folder Combine', 'Vertical (stack rows)', 'Matches column names; case-sensitive!'],
            ['Merge (6 Joins)', 'Horizontal (enrich/audit)', 'Left Anti finds orphan FKs with zero match'],
            ['Unpivot Other Columns', 'Wide -> Long (Tall)', 'Select ID cols, unpivot the rest -> future-proof'],
            ['Duplicate vs. Reference', 'Query reuse', 'Duplicate = independent copy; Reference = linked output'],
            ['Enable Load = OFF', 'Staging optimization', 'Hides intermediate table from RAM & Model'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Turning Off "Include in Report Refresh" Instead of "Enable Load"',
              ar: 'فخ: قفل Include in report refresh بدل Enable Load على جدول Staging',
            },
            explanation: {
              en: 'If you disable `Include in report refresh` on a staging query referenced by `Fact_Orders`, clicking Refresh will serve stale cached rows! Keep Refresh ON, and uncheck `Enable load`.',
              ar: 'لو قفلت Include in report refresh على جدول Staging مرتبط بـ Fact_Orders، الداتا مش هتتحدث لما تدوس Refresh! الصح تقفل Enable Load وتسيب Refresh شغالة.',
            },
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 4: POWER BI SEC 2 - DATA MODELING ---------- */
  {
    id: 'da-data-model',
    track: 'data-analysis',
    group: 'power-bi',
    order: 4,
    badge: 'PBI Sec. 02',
    title: {
      en: 'Data Modeling & Star Schema Relationships',
      ar: 'نمذجة البيانات والـ Star Schema (معمار البيانات في Power BI)',
    },
    subtitle: {
      en: 'Normalization, Fact vs. Dim, Star vs. Snowflake, Cardinality, Filter Propagation, Bi-Directional Trap, Ambiguity, Active/Inactive & Sort by Column',
      ar: 'الفرق بين Fact و Dimension، الـ Star Schema، الـ Cardinality، اتجاه الفلتر، فخ Bi-Directional، العلاقات النشطة والخاملة (USERELATIONSHIP)، والترتيب بـ Sort by Column',
    },
    deckSource: 'Data Analysis (Power BI).pdf (Slides 63–98)',
    sections: [
      {
        id: 'dm-star-schema-lotus',
        deckRef: 'PBI PDF Slides 63–76',
        title: {
          en: 'Fact vs. Dimension Tables, Normalization & Lotus 8-Table Star Schema',
          ar: 'جداول Fact vs Dimension، التطبيع (Normalization)، وموديل لوتس الـ 8 جداول',
        },
        summary: {
          en: 'Star Schema separates numeric events (Fact tables with Foreign Keys) from descriptive attributes (Dimension tables with unique Primary Keys) for VertiPaq speed and clean DAX.',
          ar: 'الـ Star Schema بيفصل الأرقام والأحداث (Fact Tables) عن الوصف والتصنيفات (Dimension Tables) — وده قلب الـ Performance والـ DAX الصح في Power BI.',
        },
        deepWalkthrough: [
          {
            en: 'Normalization eliminates redundant text in OLTP databases, while BI/OLAP prefers denormalized Star Schema: Dimension tables hold "Who/What/Where/When" with a unique Primary Key (PK, no nulls, no dupes), and Fact tables hold "How much / How many" transactions with repeating Foreign Keys (FK).',
            ar: 'في قواعد البيانات (OLTP) بنفك الجداول (Normalization) عشان نقلل التكرار، لكن في التحليل (BI) بنفضل Star Schema: جداول Dimension فيها الوصف بـ Primary Key فريد، وجداول Fact فيها الأحداث والأرقام بـ Foreign Keys متكررة.',
          },
          {
            en: 'Star vs. Snowflake: A pure Star Schema links Dimensions directly to Fact tables (fast joins, simpler filter paths). A Snowflake chains Dimension -> Sub-dimension (e.g. Product -> Subcategory -> Category), adding extra join hops and slower visuals.',
            ar: 'الفرق بين Star و Snowflake: في الـ Star كل الـ Dimensions بتوصل بالـ Fact مباشرة (أسرع بكتير). في الـ Snowflake الـ Dimension بيتقسم لجداول أصغر ورا بعض، وده بيبطأ الاستعلامات.',
          },
          {
            en: 'Lotus Egypt 8-Table Model: 5 Dimensions (`Dim_Customers`, `Dim_Products`, `Dim_Stores`, `Dim_Employees`, `Dim_Date` 1,096 days 2022–2024) + 3 Fact tables (`Fact_Orders`, `Fact_Order_Details`, `Fact_Returns`), plus a dedicated `_Measures` table.',
            ar: 'موديل لوتس مصر فيه 8 جداول: 5 Dimensions (العملاء، المنتجات، الفروع، الموظفين، التاريخ 1,096 يوم) + 3 Fact Tables (الأوردرات، تفاصيل الأوردر، المرتجعات) + جدول _Measures.',
          },
        ],
        visualizerId: 'lotus-star-schema',
        keyTable: {
          headers: ['Concept', 'Dimension Table', 'Fact Table'],
          rows: [
            ['Role', 'Descriptive context (Who, What, Where, When)', 'Measurable events / transactions (Sales, Qty, Returns)'],
            ['Key Type', 'Primary Key (PK) — 100% unique, non-null', 'Foreign Keys (FK) — repeating across rows'],
            ['Shape', 'Wide (many attributes), fewer rows', 'Narrow (keys + numbers), millions of rows'],
            ['Filter Flow', 'Sends filters downstream (1 side)', 'Receives filters (* side)'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: One Flat Giant Table Instead of Star Schema',
              ar: 'فخ: دمج كل الملفات في جدول واحد كبير (Flat Table) بدل Star Schema',
            },
            explanation: {
              en: 'A single giant table bloats memory with repeated customer/product text, breaks multi-fact modeling (Orders vs. Returns), and causes incorrect totals when order-level shipping mixes with line-item details.',
              ar: 'الجدول الواحد الكبير بيكرر أسماء العملاء والمنتجات ملايين المرات ويدمر الرامات، وميقدرش يفصل بين Grain الأوردر و Grain تفاصيل المنتج أو المرتجعات!',
            },
          },
        ],
      },
      {
        id: 'dm-cardinality-filter-ambiguity',
        deckRef: 'PBI PDF Slides 77–90',
        title: {
          en: 'Cardinality, Filter Propagation, Bi-Directional Trap & Ambiguity',
          ar: 'العلاقات (Cardinality)، اتجاه الفلتر، فخ Bi-Directional، وتعارض المسارات (Ambiguity)',
        },
        summary: {
          en: 'Filters flow strictly downstream from the 1-side (Dimension) to the *-side (Fact). Turning on Bi-Directional filtering solves nothing cleanly—it introduces double-counting and circular ambiguity.',
          ar: 'الفلتر بيمشي في اتجاه واحد من الـ 1 (Dimension) للـ * (Fact). تشغيل Both / Bi-Directional فخ كبير بيعمل Double Counting وغموض في المسارات!',
        },
        deepWalkthrough: [
          {
            en: 'Cardinality types: One-to-Many (`1:*`, standard Dim -> Fact), One-to-One (`1:1`, rare, usually merge), Many-to-Many (`*:*`, avoid unless bridge table/intentional), Many-to-One (`*:1`, reverse perspective of `1:*`).',
            ar: 'أنواع الـ Cardinality: الأفضل والأساسي هو 1:* (من Dimension لـ Fact). تجنب *:* إلا بجدول وسيط (Bridge Table)، ولو لقيت 1:1 غالباً ادمجهم في Power Query.',
          },
          {
            en: 'Single-Direction Propagation: Selecting `Region = "Cairo"` in `Dim_Stores` filters `Fact_Orders` downstream, but filtering `Fact_Orders` does NOT filter `Dim_Customers` upstream! Never turn on `Both` (Bi-Directional) casually: in Lotus, if an order contains both Clothing and Electronics, `Both` propagates filters back across `Dim_Products` and double-counts order totals!',
            ar: 'اتجاه الفلتر بيمشي لتحت (Downstream) من الـ 1 للـ * بس! إوعى تفتح Cross Filter Direction = Both عشان تخلي Fact تفلتر Dimension: لو أوردر واحد فيه هدوم وإلكترونيات، الـ Both هيرجع الفلتر ويعد الفاتورة مرتين (Double Counting)!',
          },
          {
            en: 'Model Ambiguity: In Lotus, `Dim_Stores` connects directly to `Fact_Orders` AND indirectly via `Dim_Stores -> Dim_Employees -> Fact_Orders` (a diamond/triangle path). Power BI blocks two active paths to avoid ambiguity—keep `Dim_Stores -> Dim_Employees` inactive or remove it so Store always filters Orders cleanly.',
            ar: 'تعارض المسارات (Ambiguity): في لوتس لو Dim_Stores موصل مباشرة بـ Fact_Orders وكمان موصل عبر Dim_Employees -> Fact_Orders، بيعمل مسارين (Triangle)! Power BI بيمنع مسارين نشطين عشان الداتا متتضربش، فبنخلي المسار غير المباشر Inactive.',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Using Bi-Directional Relationships Instead of CROSSFILTER() or Measure Logic',
              ar: 'فخ: فتح Bi-Directional دائم في الموديل بدل استخدام CROSSFILTER في DAX',
            },
            explanation: {
              en: 'Permanent `Both` relationships corrupt unrelated visuals and risk circular dependency errors. If you truly need Dim-to-Dim filtering for one KPI (e.g., distinct products sold per store), keep the relationship Single and wrap that single measure in `CALCULATE(..., CROSSFILTER(..., Both))`.',
              ar: 'لو محتاج فلتر عكسي في KPI واحد بس، سيب العلاقة Single في الموديل واستخدم CROSSFILTER جوه CALCULATE في الـ Measure ده لوحده!',
            },
          },
        ],
      },
      {
        id: 'dm-inactive-dates-hygiene',
        deckRef: 'PBI PDF Slides 91–98',
        title: {
          en: 'Active vs. Inactive Dates (USERELATIONSHIP), Hiding FKs, Data Categories & Sort by Column',
          ar: 'التواريخ الخاملة (USERELATIONSHIP)، إخفاء الـ FKs، تصنيف الخرائط، والترتيب بـ Sort by Column',
        },
        summary: {
          en: 'Between any two tables, only ONE active relationship can exist. Use dashed inactive relationships + USERELATIONSHIP for ReturnDate, hide FKs in Report View, and sort month names numerically.',
          ar: 'بين أي جدولين مسموح بعلاقة واحدة نشطة (Active) بس! التواريخ التانية زي ReturnDate تبقى Inactive (خط متقطع) ونشغلها بـ USERELATIONSHIP، ونخفي الـ Foreign Keys.',
        },
        deepWalkthrough: [
          {
            en: 'Role-Playing Dates: `Dim_Date` links to `Fact_Orders[order_date]` (Active, solid line) and also to `Fact_Returns[return_date]` or `ship_date` (Inactive, dashed line). To calculate returns by Return Date instead of Order Date, activate the dashed line inside `CALCULATE(..., USERELATIONSHIP(Fact_Returns[return_date], Dim_Date[date]))`.',
            ar: 'جدول التاريخ بيتربط بـ order_date بخط متصل (Active)، ولو ارتبط بـ return_date بيبقى خط متقطع (Inactive). عشان تحسب المرتجعات بتاريخ الإرجاع مش تاريخ الأوردر، استخدم USERELATIONSHIP جوه CALCULATE!',
          },
          {
            en: 'Model Hygiene & Usability: 1) Hide all Foreign Keys (`customer_id`, `product_id`, `store_id` in Fact tables) so report builders cannot drag wrong ID columns into visuals. 2) Use Model Layouts to organize Fact/Dim diagrams cleanly. 3) Set Data Category (`City`, `Country`, `Latitude/Longitude`) for Maps.',
            ar: 'نضافة الموديل: 1) اخفي كل الـ Foreign Keys في جداول الـ Fact عشان محدش يسحبهم بالغلط في الرسومات. 2) نظم الجداول في Model Layouts. 3) حدد Data Category للمدن والمحافظات عشان الخرايط تشتغل صح.',
          },
          {
            en: 'Sort by Column Trap: By default, `month_name` sorts alphabetically (`April, August, December...`). Fix: select `month_name` in Data/Model view -> Sort by Column -> pick `month_number` (1–12). Also build Hierarchies (`Year -> Quarter -> Month -> Date` or `Category -> Subcategory -> Product`) for Drill Down!',
            ar: 'فخ ترتيب الشهور: لو حطيت month_name في رسم بياني هيرتبهم أبجدياً (April, August, December)! لازم تقف على month_name وتختار Sort by Column -> month_number. وكمان اعمل Hierarchies للـ Drill Down.',
          },
        ],
        codeLanguage: 'dax',
        annotatedCode: [
          {
            code: 'Returns by Return Date = CALCULATE(COUNTROWS(Fact_Returns), USERELATIONSHIP(Fact_Returns[return_date], Dim_Date[date]))',
            note: {
              en: 'Temporarily switches the active date path from order_date to return_date.',
              ar: 'بيفعل العلاقة المتقطعة بتاعة return_date لحظياً جوه المعادلة دي بس.',
            },
            highlight: 'cyan',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Aggregating Hidden/Unhidden Foreign Keys by Mistake',
              ar: 'فخ: سحب Foreign Key من جدول Fact فيسمع كـ Sum أو Count غلط',
            },
            explanation: {
              en: 'Numeric IDs like `store_id` auto-summarize as `Sum of store_id` if left visible! Hide all Fact FKs and set `Summarize By -> Don\'t summarize` on remaining IDs.',
              ar: 'لو سيبت store_id ظاهر في الـ Fact، Power BI هيعمله Sum أوتوماتيك! اخفي الـ FKs واقفل الـ Summarization لأي ID.',
            },
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 5: POWER BI SEC 3 - DAX & LOTUS KPIS ---------- */
  {
    id: 'da-dax-kpis',
    track: 'data-analysis',
    group: 'power-bi',
    order: 5,
    badge: 'PBI Sec. 03',
    title: {
      en: 'DAX Measures, Filter Context & Lotus Egypt KPIs',
      ar: 'معادلات DAX، سياق الفلتر (Filter Context)، ومؤشرات لوتس مصر',
    },
    subtitle: {
      en: 'M vs. DAX, Calc Column vs. Measure, Measure Table, Filter Context, Core Measure Tree, CALCULATE, Non-Additive Totals, ALL/REMOVEFILTERS, Iterators & Time Intelligence',
      ar: 'الفرق بين M و DAX، الـ Calc Column vs Measure، جدول _Measures، سياق الفلتر، CALCULATE، لغز الإجمالي في DISTINCTCOUNT، دوال التكرار SUMX/RANKX، و SAMEPERIODLASTYEAR',
    },
    deckSource: 'Data Analysis (Power BI).pdf (Slides 99–144)',
    sections: [
      {
        id: 'dax-context-measures-tree',
        deckRef: 'PBI PDF Slides 99–122',
        title: {
          en: 'M vs. DAX, Calc Column vs. Measure, Filter Context & Lotus Measure Tree',
          ar: 'M vs DAX، العمود المحسوب vs المقياس (Measure)، سياق الفلتر، وشجرة مقاييس لوتس',
        },
        summary: {
          en: 'Calculated Columns evaluate row-by-row at refresh (consuming RAM), whereas Measures evaluate dynamically at query time under the active Filter Context ("every value is an island").',
          ar: 'الـ Calculated Column بيتحسب صف بصف وقت الـ Refresh وياكل رامات، أما الـ Measure بيتحسب لحظياً على قد الفلتر المعروض قدامك (Filter Context — كل رقم جزيرة مستقلة).',
        },
        deepWalkthrough: [
          {
            en: 'M vs. DAX: M (Power Query) shapes/cleans tables BEFORE loading into the model. DAX analyzes/aggregates data ALREADY loaded into the model. Put Calculated Columns in M when possible; keep dynamic aggregations in DAX Explicit Measures inside a dedicated `_Measures = { 1 }` table (hide Column1!).',
            ar: 'الفرق بين M و DAX: لغة M بتجهز وتنضف الجداول قبل التحميل، أما DAX بيحلل الداتا اللي جوه الموديل. وأوعى تعتمد على Implicit Measures (السحب المباشر) — اعمل Explicit Measures جوه جدول _Measures.',
          },
          {
            en: 'Calc Column vs. Measure: Calculated Columns have Row Context, are stored in RAM, and should ONLY be used for slicer/axis categorization (e.g., `Price Tier`). Measures have Filter Context, use zero extra RAM, and respond dynamically to every slicer, row, and column ("every cell in a matrix is an independent island of filters").',
            ar: 'الـ Calc Column ليه Row Context وبيتحفظ في الرامات (نستخدمه بس لو هنفلتر بيه في Slicer أو محور). الـ Measure ليه Filter Context ومبياخدش رامات، وكل خلية في الجدول بتتحسب لوحدها كجزيرة مستقلة حسب الفلاتر المطبقة عليها!',
          },
          {
            en: 'Core Lotus DAX Rules: Always filter out cancelled orders (`Fact_Orders[order_status] <> "Cancelled"`) for Net Revenue! Use `DIVIDE(num, den, 0)` instead of `/` to prevent Divide-by-Zero errors. Compute `AOV = DIVIDE([Net Revenue], [Total Orders])` — NEVER `AVERAGE(Fact_Orders[total_amount])` if order grain/lines differ or ratios are involved.',
            ar: 'قوانين لوتس في الـ DAX: إوعى تنسى استبعاد الأوردرات الملغية (`<> "Cancelled"`) في الـ Net Revenue! واستخدم `DIVIDE(a, b, 0)` بدل `/` عشان القسمة على صفر. والـ AOV بيتحسب بـ `DIVIDE([Net Revenue], [Total Orders])`!',
          },
        ],
        codeLanguage: 'dax',
        annotatedCode: [
          {
            code: 'Total Orders = CALCULATE(DISTINCTCOUNT(Fact_Orders[order_id]), Fact_Orders[order_status] <> "Cancelled")',
            note: {
              en: 'DISTINCTCOUNT on OrderID (not COUNTROWS on Order_Details) prevents multi-item orders from counting twice.',
              ar: 'استخدام DISTINCTCOUNT على order_id بدل عد سطور التفاصيل عشان الأوردر اللي فيه 5 منتجات يتعد أوردر واحد!',
            },
            highlight: 'cyan',
          },
          {
            code: 'Net Revenue = CALCULATE(SUMX(Fact_Order_Details, Fact_Order_Details[qty] * Fact_Order_Details[net_unit_price]), Fact_Orders[order_status] <> "Cancelled")',
            note: {
              en: 'Excludes cancelled orders and computes true net revenue after discounts.',
              ar: 'بيستبعد الملغي ويحسب صافي الإيراد بعد الخصم بالمللي.',
            },
            highlight: 'emerald',
          },
          {
            code: 'AOV = DIVIDE([Net Revenue], [Total Orders], 0)',
            note: {
              en: 'Safe ratio via DIVIDE; never average pre-aggregated ratios across groups.',
              ar: 'نسبة آمنة بـ DIVIDE، وعمرنا ما ناخد AVERAGE لنسب محسوبة قبل كده.',
            },
            highlight: 'emerald',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Forgetting Order Status Filter or Averaging Percentages',
              ar: 'فخ: نسيان استبعاد Cancelled أو حساب Average of Averages',
            },
            explanation: {
              en: 'Summing `Cancelled` orders inflates Lotus revenue artificially. Similarly, averaging store profit margins directly (`AVERAGE`) ignores store volume—always recompute `DIVIDE(SUM(Profit), SUM(Revenue))`.',
              ar: 'حساب المبيعات من غير استبعاد Cancelled بيدي أرقام وهمية! ونفس الكلام لو حسبت متوسط نسب الربح بالـ AVERAGE — لازم تقسم إجمالي الربح على إجمالي المبيعات.',
            },
          },
        ],
      },
      {
        id: 'dax-calculate-all-iterators-time',
        deckRef: 'PBI PDF Slides 123–144',
        title: {
          en: 'CALCULATE, Non-Additive Totals, ALL/REMOVEFILTERS, Iterators (SUMX/RANKX) & Time Intelligence',
          ar: 'دالة CALCULATE، لغز الـ Totals في DISTINCTCOUNT، ALL/REMOVEFILTERS، SUMX/RANKX، و Time Intelligence',
        },
        summary: {
          en: 'CALCULATE modifies Filter Context; ALL/REMOVEFILTERS clear scoped filters for % of Total and RANKX; Iterators evaluate row-by-row without storing RAM columns; Time Intelligence uses VAR + SAMEPERIODLASTYEAR.',
          ar: 'الـ CALCULATE هي ملكة تغيير سياق الفلتر. دالة ALL بتشيل الفلتر عشان تحسب % من الإجمالي أو RANKX، ودوال الـ X بتلف صف بصف من غير رامات، والـ Time Intelligence لازم بـ VAR و SAMEPERIODLASTYEAR.',
        },
        deepWalkthrough: [
          {
            en: 'CALCULATE & Filter Overwrite: `CALCULATE(<expr>, <filter1>, ...)` evaluates filter arguments and overwrites matching column filters in the current context. It is also the ONLY function that triggers Context Transition (turning Row Context inside an iterator into Filter Context).',
            ar: 'دالة CALCULATE بتغير الـ Filter Context قبل ما تحسب المعادلة. وكمان هي الدالة الوحيدة اللي بتعمل Context Transition (بتحول سياق الصف جوه الـ X-functions لسياق فلتر).',
          },
          {
            en: 'Why Matrix Totals Look "Wrong" (Non-Additive Measures): If Customer A bought in Jan AND Feb, `DISTINCTCOUNT(customer_id)` shows 1 in Jan, 1 in Feb, and **1** (NOT 2!) in the Grand Total! Power BI does NOT sum the rows above—it re-evaluates the measure at the Total island with no Month filter.',
            ar: 'لغز الإجمالي الغلط (Non-Additive Measures): لو عميل اشترى في يناير وفبراير، DISTINCTCOUNT هيطلع 1 في يناير و 1 في فبراير و **1** في الـ Grand Total (مش 2)! لأن الـ Total جزيرة لوحدها بتحسب المعادلة على السنة كلها مش بتجمع الصفوف!',
          },
          {
            en: 'ALL vs. REMOVEFILTERS vs. ALLSELECTED: Never write `ALL(Fact_Orders)` when computing Store `% of Total`—that wipes Date slicers too! Use `REMOVEFILTERS(Dim_Stores)` (or `ALL(Dim_Stores[store_name])`) to remove only the store filter while keeping Date/Region slicers active, or `ALLSELECTED` to respect visual-level selections.',
            ar: 'فخ د. شادي في ALL: لو كتبت `ALL(Model)` أو `ALL(Fact_Orders)` عشان تحسب نسبة كل فرع، هتمسح فلتر السنة والمنطقة كمان! الصح تكتب `REMOVEFILTERS(Dim_Stores)` أو `ALLSELECTED`. ونفس الشيء في `RANKX(ALL(Dim_Products[product_name]), [Net Revenue])` — من غير ALL كل صف هياخد Rank 1!',
          },
          {
            en: 'Iterators (`SUMX`, `AVERAGEX`, `RANKX`) loop row-by-row over a table, compute an expression, and aggregate in memory without storing a Calc Column. For Time Intelligence (`YoY Growth %`), ALWAYS store `[Net Revenue]` and `CALCULATE([Net Revenue], SAMEPERIODLASTYEAR(Dim_Date[date]))` in `VAR`s first, and beware Calendar Year vs. Fiscal Year (e.g., ending `"30/6"`).',
            ar: 'دوال التكرار (`SUMX`, `AVERAGEX`, `RANKX`) بتلف صف بصف في الذاكرة وقت الحساب من غير ما تاكل رامات زي الـ Calc Column. وفي المقارنة السنوية (YoY)، خزن قيمة السنة الحالية والماضية في `VAR` مع `SAMEPERIODLASTYEAR`، وانتبه لو السنة المالية للشركة بتخلص في 30/6 مش 31/12!',
          },
        ],
        visualizerId: 'lotus-kpi-story',
        codeLanguage: 'dax',
        annotatedCode: [
          {
            code: 'Store Share % = DIVIDE([Net Revenue], CALCULATE([Net Revenue], REMOVEFILTERS(Dim_Stores)), 0)',
            note: {
              en: 'Clears ONLY Dim_Stores so Date & Category slicers still filter the denominator.',
              ar: 'بيمسح فلتر الفروع بس، فبيسيب فلتر التاريخ والتصنيف شغال طبيعي.',
            },
            highlight: 'emerald',
          },
          {
            code: 'Product Rank = RANKX(ALL(Dim_Products[product_name]), [Net Revenue], , DESC, Dense)',
            note: {
              en: 'Without ALL(...), every single product row ranks #1 against itself!',
              ar: 'لو نسيت ALL جوه RANKX، كل منتج هيقارن نفسه بنفسه ويطلع الأول (Rank = 1)!',
            },
            highlight: 'amber',
          },
          {
            code: 'YoY Revenue % = VAR Curr = [Net Revenue] VAR Prev = CALCULATE([Net Revenue], SAMEPERIODLASTYEAR(Dim_Date[date])) RETURN DIVIDE(Curr - Prev, Prev)',
            note: {
              en: 'VAR caches both periods cleanly and avoids evaluating [Net Revenue] twice.',
              ar: 'الـ VAR بيخزن القيمتين بنظافة ويمنع تكرار حساب الـ Measure مرتين.',
            },
            highlight: 'cyan',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Using FILTER(LargeFactTable, ...) Instead of Column Predicate & Mixing Organic Revenue in ROAS',
              ar: 'فخ: استخدام FILTER(Fact_Orders, ...) البطيئة، أو خلط الأورجانيك جوه ROAS',
            },
            explanation: {
              en: 'Passing `FILTER(Fact_Orders, ...)` forces a full row-by-row scan; use simple column predicates (`Fact_Orders[channel] = "Online"`) inside `CALCULATE`. Also, for Campaign ROAS, filter `NOT ISBLANK(Fact_Orders[campaign_id])` so organic revenue never inflates ad ROI!',
              ar: 'بلاش `FILTER(Fact_Orders, ...)` على الجدول كله عشان بطيئة — اكتب الشرط على العمود مباشرة جوه CALCULATE. وفي حساب ROAS الحملات لازم تفلتر `NOT ISBLANK(campaign_id)` عشان مبيعات الأورجانيك متنفخش عائد الإعلان!',
            },
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 6: POWER BI SEC 4 - STORYTELLING & DASHBOARDING ---------- */
  {
    id: 'da-storytelling',
    track: 'data-analysis',
    group: 'power-bi',
    order: 6,
    badge: 'PBI Sec. 04',
    title: {
      en: 'Dashboard Design, Interactions & Executive Storytelling',
      ar: 'تصميم الداشبورد، التفاعلات، وسرد القصة التنفيذية (PBI Sec. 04)',
    },
    subtitle: {
      en: '3 Key Questions, 6-Step Framework, Visual Selection, Filters vs. Slicers, Drill Down/Through, Interactions, Bookmarks, RLS (Static vs. Dynamic) & Lotus 4 Pages',
      ar: 'الأسئلة الـ 3 قبل التصميم، إطار الـ 6 خطوات، اختيار الرسم الصح، الفلاتر vs السلايسر، Drill Down/Through، Edit Interactions، الـ Bookmarks، أمان RLS، وصفحات لوتس الـ 4',
    },
    deckSource: 'Data Analysis (Power BI).pdf (Slides 145–187)',
    sections: [
      {
        id: 'pbi-design-visual-matrix',
        deckRef: 'PBI PDF Slides 145–160',
        title: {
          en: '3 Key Questions, 6-Step Dashboard Framework & Visual Selection Matrix',
          ar: 'الأسئلة الـ 3، خطوات بناء الداشبورد الـ 6، واختيار الرسم البياني الصح',
        },
        summary: {
          en: 'Great dashboards start BEFORE opening Report View: define Data Type, Communication Goal, and End User (Executive vs. Manager vs. Analyst), then pick the exact visual that reduces cognitive load.',
          ar: 'الداشبورد الناجح بيبدأ قبل ما تفتح Power BI: حدد نوع الداتا، هدف القصة، ومين الـ End User (تنفيذي ولا مدير ولا محلل)، وبعدها اختار الرسمة اللي توصل المعنى في 3 ثواني.',
        },
        deepWalkthrough: [
          {
            en: 'Answer 3 Key Questions first: (1) Data Type (categorical, time series, geospatial, numeric), (2) Communication Goal (inform, compare, show trend/change, reveal relationships), (3) End User: Executives want high-level KPIs & exceptions (1-page view); Managers want department comparisons & drilldowns; Analysts want granular tables & ad-hoc slicing.',
            ar: 'لازم تجاوب 3 أسئلة قبل أي رسمة: 1) نوع الداتا، 2) هدف الرسالة (مقارنة ولا ترند ولا علاقة)، 3) مين المستخدم: الـ Executive عايز KPIs سريعة، الـ Manager عايز مقارنات فروع وسبب المشكلة، والـ Analyst عايز جداول وتفاصيل.',
          },
          {
            en: '6-Step Framework: (1) Understand Audience & Problem, (2) Define Core KPIs, (3) Sketch Wireframe (top-left = hero KPIs, middle = trends/drivers, bottom = detail), (4) Choose Right Visuals, (5) Apply Consistent Design & Color Hierarchy, (6) Add Interactivity & Test.',
            ar: 'خطوات البناء الـ 6: افهم الجمهور والمشكلة -> حدد الـ KPIs -> ارسم Wireframe (أهم KPIs فوق شمال) -> اختار الرسم الصح -> وحد الألوان والخطوط -> ضيف التفاعل واختبره.',
          },
          {
            en: 'Visual Selection Matrix: KPI Cards = single hero metric + MoM/YoY status; Line/Area = continuous time trends; Clustered/Stacked Bar = categorical comparison (horizontal bars for long labels!); Donut/Pie = strictly 3–5 slices max (never 15 categories!); Table/Matrix + Conditional Formatting = multi-metric comparisons & Top N; Filled/Bubble Map = geospatial regions.',
            ar: 'خريطة اختيار الرسومات: KPI Card للرقم الرئيسي؛ Line Chart للـ Time Trends؛ Bar Chart لمقارنة الفئات (أفقي لو الأسماء طويلة)؛ Donut/Pie أقصى حاجة 3 لـ 5 شرائح بس مش 15 فئة! Matrix + Conditional Formatting للأرقام الكتيرة؛ Map للخرايط.',
          },
        ],
        keyTable: {
          headers: ['Goal / Need', 'Best Visual', 'Anti-Pattern to Avoid'],
          rows: [
            ['Time Trend (MoM / YoY)', 'Line or Area Chart', 'Pie Chart or unsorted Bar Chart'],
            ['Compare 8+ Categories', 'Horizontal Bar Chart (sorted)', '12-slice Pie/Donut Chart'],
            ['Part-of-Whole (3–5 items)', 'Donut Chart or 100% Stacked Bar', '3D Pie or too many tiny slices'],
            ['Headline KPI + Variance', 'New KPI Card + Callout + Reference Label', 'Raw table cell buried at bottom'],
            ['Multi-KPI Branch Audit', 'Matrix + Conditional Formatting', '5 separate unaligned tables'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Trap: Using a Pie/Donut Chart for 10+ Products or Time Series',
              ar: 'فخ: استخدام Pie Chart لـ 10 منتجات أو لشهور السنة',
            },
            explanation: {
              en: 'Human eyes cannot judge slight angle differences across 10+ slices or track chronological motion around a circle. Cap Donut charts at 3–5 categories; use Bar for ranking and Line for time.',
              ar: 'العين البشرية مبتعرفش تقارن زوايا كتيرة في الـ Pie Chart ولا تقرأ الزمن في دايرة! أقصى عدد شرائح 3–5، وأي مقارنة فئات تروح Bar، وأي زمن يروح Line.',
            },
          },
        ],
      },
      {
        id: 'pbi-interactivity-bookmarks-rls',
        deckRef: 'PBI PDF Slides 161–174',
        title: {
          en: 'Filters vs. Slicers, Drill Down/Through, Edit Interactions, Bookmarks & RLS',
          ar: 'الفلاتر vs السلايسر، Drill Down/Through، Edit Interactions، Bookmarks، وأمان RLS',
        },
        summary: {
          en: 'Master all 3 Filter scopes, the 4 Drill arrows, Cross-Highlight vs. Filter interactions, Reset/Insight Bookmarks, and Row-Level Security (Static vs. Dynamic USERPRINCIPALNAME).',
          ar: 'اتحكم في نطاقات الفلتر الـ 3، أسهم الـ Drill الـ 4، تفاعل الرسومات مع بعض (Edit Interactions)، أزرار الـ Bookmarks، وتأمين الداتا بـ RLS (Static vs Dynamic).',
        },
        deepWalkthrough: [
          {
            en: 'Filters Pane has 3 scopes (Visual-level, Page-level, Report-level) and 3 types (Basic, Advanced, Top N). Slicers sit on the canvas (List, Dropdown, Tile, Between) — use `Apply all slicers` + `Clear all slicers` buttons on heavy models so users set 4 slicers before triggering queries!',
            ar: 'الـ Filters Pane ليها 3 مستويات (Visual, Page, Report) و 3 أنواع (Basic, Advanced, Top N). أما الـ Slicers فبتظهر على الصفحة للمستخدم (Dropdown, Tile, Between)، ولو الموديل تقيل حط زرار Apply All Slicers عشان ميحملش مع كل كليك.',
          },
          {
            en: 'Drill Down vs. Drillthrough: On a Hierarchy (`Year -> Quarter -> Month`), the 4 Drill arrows let you go to the next level, expand all down one level (`2023 Q1..`), or drill a single bar. Drillthrough creates a dedicated detail page (e.g., Store Detail) where right-clicking any store jumps straight to its filtered deep-dive.',
            ar: 'الـ Drill Down بينزلك جوه نفس الرسمة (سنة -> ربع سنة -> شهر)، أما الـ Drillthrough فبينقلك لصفحة تفاصيل تانية بالكامل مفلترة على الفرع أو العميل اللي عملت عليه كليك يمين!',
          },
          {
            en: 'Edit Interactions: By default, clicking a Bar chart *cross-highlights* other visuals instead of *cross-filtering* them (which leaves confusing faded bars). Switch key interactions to `Filter`—and set `None` on Headline KPI Cards that must stay fixed as benchmarks! Pair Bookmarks with Selection Pane to build a 1-click "Reset Filters" button and an "Executive Insight" toggle, plus Page Navigator for multi-page navigation.',
            ar: 'في Edit Interactions: الافتراضي إن الضغط على رسمة بيعمل Highlight باهت لباقي الرسومات. حوله لـ Filter عشان الرسم يترتب بنظافة، واعمله None على الـ KPI Cards الثابتة لو مش عايزها تتغير! واستخدم Bookmarks لزرار Reset Filters، و Page Navigator للتنقل.',
          },
          {
            en: 'Row-Level Security (RLS): Restricts which rows a user sees via `Modeling -> Manage Roles`. Static RLS hardcodes `[region] = "Cairo"` per role; Dynamic RLS uses `[email] = USERPRINCIPALNAME()` against a permissions table so 1 role serves hundreds of reps. ALWAYS verify roles locally with `View As` before publishing to Power BI Service!',
            ar: 'أمان البيانات RLS: بتعمل Roles من Manage Roles. الـ Static RLS بيكتب شرط ثابت زي `[region] = "Cairo"`، أما الـ Dynamic RLS فبيستخدم `[email] = USERPRINCIPALNAME()` عشان موظف المبيعات يشوف منطقته بس. وإوعى تنسى تختبرها بـ View As!',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Publishing RLS Without Testing "View As" or Relying on Hidden Filters as Security',
              ar: 'فخ: الاعتماد على إخفاء الفلاتر في الـ Filters Pane كأنه أمان (Security)',
            },
            explanation: {
              en: 'Hiding a page filter or slicer is NOT security—users who export data or use Q&A/Analyze in Excel can still read restricted rows. Only Row-Level Security (RLS) enforced in the model protects sensitive regional/employee data.',
              ar: 'إخفاء فلتر من الـ Filters Pane مش أمان خالص! أي حد يقدر يشوف الداتا في الـ Export. الحماية الحقيقية بتيجي من RLS في الموديل واختبارها بـ View As.',
            },
          },
        ],
      },
      {
        id: 'pbi-lotus-4pages-mobile',
        deckRef: 'PBI PDF Slides 175–187',
        title: {
          en: 'Lotus Egypt 4-Page Architecture, Storytelling Narrative & Mobile Layout',
          ar: 'معمارية صفحات لوتس مصر الـ 4، السرد القصصي، ونسخة الموبايل (Mobile Layout)',
        },
        summary: {
          en: 'Structure the Lotus Egypt report across 4 focused pages—Executive Overview, Stores & Regions, Products & Categories, Customers & Returns—plus an interactive Mobile Layout.',
          ar: 'تقسيم تقرير لوتس مصر لـ 4 صفحات منظمة كل صفحة ليها قصة وسؤال بتجاوب عليه، ومعاها Mobile Layout مخصص للمديرين على الموبايل.',
        },
        deepWalkthrough: [
          {
            en: 'Page 1 — Executive Overview: Headline KPI Cards (Net Revenue, Total Orders, AOV, Return Rate %), Revenue & Orders trend over 2022–2024, Channel split (In-Store vs. Online), and concise Executive Takeaways.',
            ar: 'صفحة 1 (Executive Overview): أهم 4 KPI Cards فوق، الترند الزمني 2022–2024، مقارنة القنوات (Online vs In-Store)، وملخص تنفيذي سريع.',
          },
          {
            en: 'Page 2 — Stores & Regions: Geospatial Map + Store Ranking (`RANKX`), regional performance comparison, and Drillthrough target for store-level coaching.',
            ar: 'صفحة 2 (Stores & Regions): خريطة المحافظات والفروع، ترتيب الفروع بـ RANKX، وتحديد الفروع المتأخرة عشان المدير ياخد قرار.',
          },
          {
            en: 'Page 3 — Products & Categories: Category -> Subcategory -> Product hierarchy matrix, Top/Bottom N products, discount impact on margin, and Return Rate by category.',
            ar: 'صفحة 3 (Products & Categories): شجرة التصنيفات مع Drill Down، أعلى وأقل المنتجات، وتأثير الخصومات والمرتجعات على كل فئة.',
          },
          {
            en: 'Page 4 — Customers & Returns: Cohort/Demographics breakdown, Return lag insight (Lotus returns average 7.2 days, min 1d, max 14d), and Mobile Layout (`View -> Mobile layout`) for single-column scrolling on executive phones.',
            ar: 'صفحة 4 (Customers & Returns): تحليل العملاء والمرتجعات (اللي متوسط وقتها 7.2 يوم بحد أقصى 14 يوم)، وتجهيز نسخة Mobile Layout عمودية للمديرين.',
          },
        ],
        traps: [
          {
            title: {
              en: 'Trap: Cramming 18 Visuals onto 1 Page Instead of 4 Narrative Pages',
              ar: 'فخ: حشر 18 رسمة في صفحة واحدة بحجة "كله قدام المدير"',
            },
            explanation: {
              en: 'Overcrowded pages overload cognitive memory AND fire 18 simultaneous DAX queries, making the report sluggish. Split by analytical question into 4 clean pages + Drillthrough.',
              ar: 'الصفحة المزحومة بتشتت المدير وبتبعت 18 استعلام DAX في نفس اللحظة فالتقرير يهنّج! اقسم التقرير لصفحات مركزة كل صفحة بتجاوب على سؤال قرار واحد.',
            },
          },
        ],
      },
    ],
  },
];
