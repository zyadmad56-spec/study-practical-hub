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
            ar: 'تشريح مبيعات التجزئة (Retail KPIs): إجمالي المبيعات (GSR) بنطرح منه المرتجعات والخصومات والمسموحات (Allowances) يدينا صافي المبيعات (NSR). والقاعدة الذهبية: NSR = ATV × Tx، وكمان ATV = UPT × AP (متوسط القطع في الفاتورة × متوسط سعر القطعة).',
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

  
  /* ===================== GROUP 2: POWER BI (NILE RETAIL GROUP) ===================== */

  /* ---------- MODULE 3: POWER BI SEC 1 - POWER QUERY & 70 DQ ISSUES ---------- */
  {
    id: 'da-power-query',
    track: 'data-analysis',
    group: 'power-bi',
    order: 3,
    badge: 'Nile · Sec. 01',
    title: {
      en: 'Power Query & Nile 70-DQ-Issue ETL Cleaning',
      ar: 'تنظيف البيانات في Power Query ومعالجة الـ 70 مشكلة جودة (Nile Retail Group)',
    },
    subtitle: {
      en: 'Ingestion, 1,000-row profiling caveat, Raw_Sales dedup (14,034 → 13,854), FX USD parameter (DQ-S11), Web Traffic bots (DQ-W01) & mixed booleans (DQ-W05)',
      ar: 'استيراد المصادر، فخ الـ 1,000 صف، إزالة التكرارات (14,034 → 13,854)، تحويل العملة لـ USD، وتنظيف ترافيك الويب (Bots & Booleans)',
    },
    deckSource: 'Nile Retail Group · Power_Query_Exercises.docx & Data_Quality_Issues.xlsx',
    sections: [
      {
        id: 'pq-modes-ribbon-profiling',
        deckRef: 'Nile · Ingestion & DQ Profiling',
        title: {
          en: 'Back-End ETL, Relative Paths, Column Profiling (Entire Dataset) & 70 DQ Issues',
          ar: 'استيراد المصادر بدون مسارات ثابتة، فحص جودة كامل البيانات، وسجل الـ 70 مشكلة',
        },
        summary: {
          en: 'Keep `01_Raw_Data` untouched, parameterize folder paths, switch Column Profiling to "Entire data set", and document all 70 registered `IssueID`s (`Data_Quality_Issues.xlsx`).',
          ar: 'اترك `01_Raw_Data` كما هو، استخدم Parameters بدل المسارات الثابتة، غيّر Column Profiling لـ "Entire data set"، ووثّق معالجة الـ 70 `IssueID` بالدليل.',
        },
        deepWalkthrough: [
          {
            en: 'Nile Retail Group ships 11 deliberately dirty raw files in `01_Raw_Data/` plus clean `DimDate.csv` (4,383 days, 2015–2026) and `UserAccess.csv`. Never edit raw CSV/XLSX files directly—apply repeatable, documented Applied Steps in Power Query using a folder-path Parameter so refresh works on any machine (Rubric Row 2: 10 pts).',
            ar: 'مشروع Nile Retail Group فيه 11 ملف خام متعمّد فيهم 70 مشكلة جودة في `01_Raw_Data/` مع `DimDate.csv` (4,383 يوم، 2015–2026) و `UserAccess.csv`. ممنوع تعديل الملفات الخام يدوياً — كل التنظيف يتم بخطوات Applied Steps موثقة مع Parameter لمسار الفولدر عشان الـ Refresh يشتغل على أي جهاز (بند 2 في التقييم: 10 نقاط).',
          },
          {
            en: 'Power Query’s Column Profile defaults to the top 1,000 rows only. In Nile’s `Raw_Sales.csv` (14,034 rows) and `Raw_WebsiteTraffic.csv` (14,000 rows), critical anomalies like the 3 bot-spike rows (`DQ-W01`: +700,502 fake sessions) or late invalid foreign keys (`ProductID = 999`, `DQ-S15`) sit beyond row 1,000—always switch profiling to "Column profiling based on entire data set".',
            ar: 'فحص الأعمدة الافتراضي في Power Query يقرأ أول 1,000 صف فقط! في ملفات Nile زي `Raw_Sales.csv` (14,034 صف) و `Raw_WebsiteTraffic.csv` (14,000 صف)، مشاكل ضخمة زي 3 صفوف الـ Bot Spikes (`DQ-W01`: +700,502 جلسة وهمية) أو مفاتيح خاطئة (`ProductID = 999`) ممكن تكون بعد الصف 1,000 — لازم تحوّل الفحص لـ Entire data set.',
          },
          {
            en: 'Follow Dr. Shady’s 4-step Missing Data protocol before dropping or imputing: (1) Detection (columns, counts, patterns), (2) Mechanism (MCAR vs. MAR vs. MNAR assumptions), (3) Approach (flag, impute from master like `DQ-S19` StandardCost × Qty, or quarantine like `DQ-S18` missing OrderID), and (4) Validation of before/after impact.',
            ar: 'طبّق خطوات د. شادي الأربع قبل أي Delete أو Impute: (1) Detection (نسب وأعمدة ونمط الغياب)، (2) Mechanism (افتراض MCAR/MAR/MNAR)، (3) Approach (تعلّمهم أو تعوّض من جدول مرجعي زي `DQ-S19` أو تعزلهم زي `DQ-S18`)، و (4) Validation لأثر المعالجة.',
          },
        ],
        keyTable: {
          headers: ['IssueID', 'Raw File', 'Dirty Pattern', 'Correct Power Query Fix'],
          rows: [
            ['DQ-S01', 'Raw_Sales.csv', '180 exact duplicate rows (14,034 → 13,854)', 'Remove Duplicates across all columns / SalesID (NOT OrderID!)'],
            ['DQ-S11', 'Raw_Sales.csv', '207 prices recorded in EGP (~49.5× USD)', 'Convert using an FX Rate Parameter to USD'],
            ['DQ-S05', 'Raw_Sales.csv', '150 blank CampaignID on campaign orders', 'Check linkage or label "Unattributed" — do not blindly call all Organic'],
            ['DQ-W01', 'Raw_WebsiteTraffic.csv', '3 bot spike rows (+700,502 fake sessions)', 'Detect via IQR per day; filter out bots (1,083,421 → 383,496 sessions)'],
            ['DQ-W05', 'Raw_WebsiteTraffic.csv', '4,200 mixed BounceFlag (Y/N/TRUE/1/0)', 'Standardize all truthy/falsy variants to clean 1 / 0 (41.0% bounce)'],
            ['DQ-C02', 'Raw_Customers.csv', '150 duplicate CustomerIDs (segment history)', 'Keep latest by LastUpdated (SCD Type 1) or model SCD Type 2'],
          ],
        },
      },
      {
        id: 'pq-cleaning-transforms-m',
        deckRef: 'Nile · PQ Exercises 1–30',
        title: {
          en: 'Locale Dates, Mixed Booleans, Currency FX & Strict M Case Sensitivity',
          ar: 'تواريخ الـ Locale، توحيد الـ Booleans، تحويل الـ FX لـ USD، وحساسية الحروف في M',
        },
        summary: {
          en: 'Fix mixed date strings (`DQ-S03`, `DQ-W07`) with `Using Locale`, strip currency symbols (`DQ-S10`), convert EGP lines to USD via Parameter (`DQ-S11`), and standardize `ReturnFlag`/`BounceFlag` (`DQ-S14`, `DQ-W05`).',
          ar: 'عالج التواريخ المختلطة (`DQ-S03` و `DQ-W07`) بـ `Using Locale`، نظّف علامات العملة (`DQ-S10`)، حوّل أسعار الـ EGP لـ USD ببارامتر (`DQ-S11`)، ووحّد أعمدة الـ Boolean (`DQ-S14` و `DQ-W05`).',
        },
        deepWalkthrough: [
          {
            en: 'Dates fail silently if you change type directly on mixed ISO (`2024-03-15`) and `dd/mm/yyyy` (`28/12/2023`) strings (`DQ-S03`: 251 rows; `DQ-W07`: 566 rows). Always use **Change Type → Using Locale** and quarantine impossible calendar dates like `Feb 31` or `Month 13` (`DQ-S04`: 25 rows).',
            ar: 'تغيير نوع التاريخ مباشرة على صيغ مختلطة (`DQ-S03` و `DQ-W07`) بيعكس اليوم والشهر أو يطلع Errors! استخدم دايماً **Using Locale**، واعزل التواريخ المستحيلة زي `Feb 31` (`DQ-S04`).',
          },
          {
            en: 'In `Raw_WebsiteTraffic.csv`, `DQ-W05` mixes `1`, `0`, `Y`, `N`, `TRUE`, `FALSE` across 4,200 rows. If you filter `BounceFlag = "1"` without normalizing first, raw Bounce Rate collapses from **41.0%** to **35.0%**! Likewise standardize `DeviceType` (`DQ-W04`: 2,001 casing/space variants → Mobile/Desktop/Tablet; `DQ-W03`: 280 nulls → `"Unknown"`) and flag `PageViews < Sessions` (`DQ-W02`).',
            ar: 'في `Raw_WebsiteTraffic.csv`، مشكلة `DQ-W05` بتخلط بين `1/0/Y/N/TRUE` في 4,200 صف؛ لو عدّيت `"1"` بس، معدل الارتداد بينزل غلط من **41.0%** لـ **35.0%**! ونفس الكلام لـ `DeviceType` (`DQ-W04`: 2,001 اختلاف حروف ومسافات و `DQ-W03`: 280 قيمة فاضية نسميها `"Unknown"`).',
          },
          {
            en: 'Power Query **M** is strictly case-sensitive (`Table.TransformColumns` ≠ `table.transformcolumns`). Trim headers (`"Total_Sales "` has a trailing space in `DQ-S21`) and flag extreme quantities (`DQ-S07`: > 99.9th percentile) without silently deleting flagged rows before verification (PQ Exercise 15).',
            ar: 'لغة **M** حساسة جداً لحالة الحروف. نظّف أسماء الأعمدة من المسافات المخفية زي `"Total_Sales "` (`DQ-S21`)، وفي تمرين 15 علّم الكميات فوق المئين 99.9 (`DQ-S07`) من غير حذف صامت قبل المراجعة.',
          },
        ],
        codeLanguage: 'm',
        annotatedCode: [
          {
            code: 'CleanBounce = Table.TransformColumns(Prev, {{"BounceFlag", each if List.Contains({"1","Y","YES","TRUE"}, Text.Upper(Text.Trim(Text.From(_)))) then 1 else 0, Int64.Type}})',
            note: {
              en: 'Fixes DQ-W05 across all 4,200 mixed rows so M42 Bounce Rate is accurate (41.0%).',
              ar: 'يحل مشكلة DQ-W05 في الـ 4,200 صف المختلطين عشان M42 Bounce Rate يطلع دقيق (41.0%).',
            },
            highlight: 'emerald',
          },
          {
            code: 'DedupSales = Table.Distinct(TrimmedHeaders)',
            note: {
              en: 'Fixes DQ-S01 (14,034 → 13,854): removes 180 exact dupes WITHOUT deleting legitimate multi-line orders sharing an OrderID!',
              ar: 'يحل DQ-S01 (14,034 → 13,854): يحذف 180 تكرار كامل بدون حذف سطور الأوردر متعدد المنتجات!',
            },
            highlight: 'cyan',
          },
        ],
      },
      {
        id: 'pq-reshape-combine-staging',
        deckRef: 'Nile · Staging, Anti-Join & Validation',
        title: {
          en: 'Anti-Join Orphan Audits, Deduplication & Disabling Enable Load on Staging',
          ar: 'فحص الأيتام بـ Left Anti Merge، إزالة التكرارات، وتعطيل Enable Load للاستعلامات المساعدة',
        },
        summary: {
          en: 'Use **Left Anti Merge** to catch orphan foreign keys (`DQ-S15` ProductID 999, `DQ-S16` CustomerID C9999, `DQ-R03` orphan returns), deduplicate `DimProduct`/`DimCustomer` (`DQ-P05`, `DQ-C01`), and uncheck `Enable Load` on staging queries.',
          ar: 'استخدم **Left Anti Merge** لاكتشاف المفاتيح اليتيمة (`ProductID 999` و `C9999` ومرتجعات بدون فاتورة `DQ-R03`)، وأزل التكرارات في جداول الأبعاد، وعطّل `Enable Load` للاستعلامات الوسيطة.',
        },
        visualizerId: 'nile-pq-pipeline',
        deepWalkthrough: [
          {
            en: 'Never deduplicate `FactSales` on `OrderID` alone! Nile has **2,729 multi-line orders** (13,291 valid lines across 10,001 distinct orders). Deduplicating on `OrderID` silently deletes legitimate product lines and destroys Net Revenue.',
            ar: 'إوعى تعمل Remove Duplicates على `OrderID` في `FactSales`! في Nile عندنا **2,729 أوردر متعدد السطور** (13,291 سطر سليم في 10,001 أوردر فريد). إزالة التكرار على `OrderID` بتطير منتجات حقيقية وتضرب الإيراد!',
          },
          {
            en: 'Use **Left Anti** merge between Fact and Dimension tables to audit referential integrity before loading: catch `DQ-S15` (20 rows with `ProductID = 999`), `DQ-S16` (40 rows with invalid `CustomerID`), and `DQ-R03` (6 orphan returns in `Raw_Returns.csv`).',
            ar: 'استخدم **Left Anti Merge** بين جداول Fact و Dimension لكشف الأيتام قبل التحميل: زي `DQ-S15` (20 سطر بـ `ProductID = 999`) و `DQ-S16` (40 سطر بـ `CustomerID` غير موجود) و `DQ-R03` (6 مرتجعات يتيمة).',
          },
          {
            en: 'Disable **Enable Load** on intermediate staging/lookup queries so they refresh cleanly without bloating VertiPaq RAM or cluttering Report View.',
            ar: 'عطّل **Enable Load** على الاستعلامات الوسيطة (Staging) عشان الـ Refresh يشتغل طبيعي من غير ما تزحم الذاكرة أو Report View.',
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 4: POWER BI SEC 2 - NILE STAR SCHEMA ---------- */
  {
    id: 'da-data-model',
    track: 'data-analysis',
    group: 'power-bi',
    order: 4,
    badge: 'Nile · Sec. 02',
    title: {
      en: 'Nile Retail Group Star Schema & Relationships',
      ar: 'معمارية Star Schema والعلاقات في مشروع Nile Retail Group',
    },
    subtitle: {
      en: '4 Fact tables + 7 Dimensions, Order-Line grain vs. Order grain, Active vs. Inactive Role-Playing Dates, and Region Allocation limits',
      ar: '4 جداول Fact و 7 Dimensions، مستوى السطر مقابل الأوردر، التواريخ النشطة والمتقطعة، وحدود ربط Region بالحملات',
    },
    deckSource: 'Nile Retail Group · Data_Model_Documentation.pdf (pp. 2–4)',
    sections: [
      {
        id: 'dm-star-schema-nile',
        deckRef: 'Nile · Data Model Doc pp. 2–3',
        title: {
          en: 'Nile Star Schema Grain: 4 Fact Tables & 7 Unique Dimensions',
          ar: 'هيكل Star Schema في Nile: 4 جداول Fact و 7 جداول Dimensions فريدة',
        },
        summary: {
          en: 'Separate events (`FactSales`, `FactReturns`, `FactWebsiteTraffic`, `FactMarketingCampaigns`, `FactCustomerInteractions`) from unique lookup dimensions (`DimDate`, `DimCustomer`, `DimProduct`, `DimStore`, `DimMarketingChannel`, `DimPayment`, `DimPromotion`).',
          ar: 'افصل جداول الأحداث (`FactSales` و `FactReturns` و `FactWebsiteTraffic` و `FactMarketingCampaigns`) عن جداول الأبعاد ذات المفاتيح الفريدة لتحقيق سرعة VertiPaq ودقة DAX.',
        },
        visualizerId: 'nile-star-schema',
        deepWalkthrough: [
          {
            en: 'Every Fact table has a strict row **grain**: `FactSales` = one **order line** (`SalesID` unique, `OrderID` repeats across 2,729 multi-line orders); `FactWebsiteTraffic` = one **session group row** (`Sessions` summed, not counted as 1 per row!); `FactMarketingCampaigns` = one **campaign** (60 unique `CampaignID`s after fixing `DQ-M02`).',
            ar: 'كل جدول Fact له **Grain** محدد: في `FactSales` الصف = **سطر منتج في أوردر** (`SalesID` فريد لكن `OrderID` بيتكرر في 2,729 أوردر)؛ في `FactWebsiteTraffic` الصف = **مجموعة جلسات** (لازم `SUM(Sessions)` مش `COUNTROWS`)؛ وفي `FactMarketingCampaigns` الصف = **حملة واحدة** (60 حملة بعد تنظيف `DQ-M02`).',
          },
          {
            en: 'Because `OrderID` repeats in `FactSales`, you CANNOT create a clean `1:*` relationship from `FactSales[OrderID]` to `FactReturns[OrderID]`! Connect both Fact tables to shared Dimensions (`DimDate`, `DimProduct`, `DimCustomer`) instead.',
            ar: 'لأن `OrderID` متكرر في `FactSales`، ممنوع تربط `FactSales` بـ `FactReturns` مباشرة بـ `OrderID` كطرف فريد! اربط الاثنين بجداول الأبعاد المشتركة (`DimDate` و `DimProduct` و `DimCustomer`).',
          },
        ],
      },
      {
        id: 'dm-cardinality-filter-ambiguity',
        deckRef: 'Nile · Data Model Doc p. 3',
        title: {
          en: 'Single-Direction 1:* Filtering & Why FactMarketingCampaigns Has No Region',
          ar: 'الفلترة أحادية الاتجاه 1:* ولماذا جدول الحملات بدون عمود Region',
        },
        summary: {
          en: 'Enforce single-direction `1:*` filters from Dimensions downstream to Facts. Never enable Bi-Directional filtering blindly, and recognize that `FactMarketingCampaigns` has NO `Region` key.',
          ar: 'التزم بالفلترة أحادية الاتجاه `1:*` من الـ Dimension للـ Fact، وتجنّب Bi-Directional العشوائي، وتذكر دائماً إن جدول `FactMarketingCampaigns` مفيهوش عمود `Region`.',
        },
        deepWalkthrough: [
          {
            en: 'Filters flow strictly downstream from the `1`-side (Dimension) to the `*`-side (Fact). Turning on Bi-Directional filtering across multi-fact models creates ambiguous paths and double-counting traps.',
            ar: 'الفلاتر بتمشي في اتجاه واحد من طرف `1` (Dimension) لطرف `*` (Fact). تشغيل Bi-Directional بين جداول Fact متعددة بيخلق مسارات غامضة (Ambiguous Paths) وتضخيم للأرقام.',
          },
          {
            en: 'In Nile’s schema, `Region` lives in `DimCustomer` and `DimStore`, NOT in `FactMarketingCampaigns`. Filtering Page 6 by `Region = MENA` filters `Campaign Revenue` (via `FactSales → DimCustomer`), while `ActualSpend` stays unfiltered unless you document an explicit allocation rule!',
            ar: 'في موديل Nile، الـ `Region` موجود في `DimCustomer` و `DimStore` بس مش موجود في `FactMarketingCampaigns`! يعني فلترة صفحة 6 بـ `MENA` بتفلتر الإيراد لكن ما بتفلترش `ActualSpend` مباشرة — لازم توضّح قاعدة التوزيع وحدود المقارنة للمدير.',
          },
        ],
      },
      {
        id: 'dm-inactive-dates-hygiene',
        deckRef: 'Nile · Role-Playing Dates & Date Table',
        title: {
          en: 'Mark as Date Table (2015–2026), Fiscal Year Jul–Jun & Inactive Role-Playing Dates',
          ar: 'تعريف DimDate (2015–2026)، السنة المالية يوليو–يونيو، والعلاقات المتقطعة',
        },
        summary: {
          en: 'Mark `DimDate[FullDate]` as the official Date Table, keep `OrderDate` active and `ReturnDate`/`CampaignStartDate`/`InteractionDate` inactive (dashed), and activate them on demand with `USERELATIONSHIP`.',
          ar: 'عرّف `DimDate[FullDate]` كجدول التاريخ الرسمي، خلي `OrderDate` نشط و `ReturnDate` متقطع (Inactive)، ونشّطه وقت الحاجة بـ `USERELATIONSHIP`.',
        },
        deepWalkthrough: [
          {
            en: 'Only ONE active relationship can exist along a path between `DimDate` and each Fact table. In Nile’s reference model, `FactSales[OrderDate] → DimDate[FullDate]` is active (solid), while `FactReturns[ReturnDate]`, `FactMarketingCampaigns[CampaignStartDate]`, and `FactCustomerInteractions[InteractionDate]` are inactive (dashed).',
            ar: 'في تصميم Nile المرجعي: علاقة `FactSales[OrderDate]` بـ `DimDate` نشطة (خط متصل)، بينما `ReturnDate` و `CampaignStartDate` و `InteractionDate` غير نشطة (خط متقطع) وتُفعّل بـ `USERELATIONSHIP`.',
          },
          {
            en: 'Mark `DimDate` as the Date Table (2015–2026, 4,383 days) so Time Intelligence functions work reliably, hide Foreign Keys in Report View, and remember Nile’s Fiscal Year runs **July 1 – June 30** (`"30/6"`).',
            ar: 'فعّل Mark as Date Table على `DimDate` (2015–2026) عشان دوال الوقت تشتغل صح، أخفِ الـ Foreign Keys في Report View، وتذكر إن السنة المالية في Nile من **1 يوليو لـ 30 يونيو** (`"30/6"`).',
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 5: POWER BI SEC 3 - NILE 44 DAX MEASURES & WEB KPIS ---------- */
  {
    id: 'da-dax-kpis',
    track: 'data-analysis',
    group: 'power-bi',
    order: 5,
    badge: 'Nile · Sec. 03',
    title: {
      en: 'Nile DAX Library (M01–M44), Attribution & Web Analytics KPIs',
      ar: 'مكتبة DAX لمشروع Nile (M01–M44)، قواعد الإسناد، ومؤشرات Web Analytics',
    },
    subtitle: {
      en: 'Net vs. Total Revenue, Cancelled exclusion, AOV vs. Line Avg, ROAS (2.14x) vs. ROI (-35.3%), Weighted Bounce Rate (M42), RANKX & Fiscal YTD',
      ar: 'صافي مقابل إجمالي الإيراد، استبعاد الملغي، AOV، فخ ROAS مقابل ROI، معدل الارتداد الموزون بالجلسات (M42)، RANKX، و Fiscal YTD',
    },
    deckSource: 'Nile Retail Group · DAX_Measures_Library.md (44 Measures) & Marketing_KPI_Catalog.xlsx',
    sections: [
      {
        id: 'dax-context-measures-tree',
        deckRef: 'Nile · DAX M01–M16 & M41–M44',
        title: {
          en: 'Core Sales, Cancelled Filter, AOV Grain & Session-Weighted Web KPIs (M41–M43)',
          ar: 'المعادلات الأساسية، استبعاد Cancelled، دقة الـ AOV، ومؤشرات الويب الموزونة (M41–M43)',
        },
        summary: {
          en: 'Exclude `OrderStatus <> "Cancelled"` consistently across M01–M06, divide sums for AOV (`$1,135.39`) and Margin (`30.2%`), and always weight Bounce Rate (`41.0%`) and Web Conversion (`1.86%`) by `Total Sessions`.',
          ar: 'استبعد `OrderStatus <> "Cancelled"` في كل معادلات المبيعات، اقسم المجاميع لحساب AOV (`$1,135.39`) والـ Margin (`30.2%`)، ودايماً احسب Bounce Rate (`41.0%`) و Web Conversion (`1.86%`) موزونة بـ `Total Sessions`.',
        },
        deepWalkthrough: [
          {
            en: 'Calculated Columns (`NetRevenue = Qty × UnitPrice × (1 - Discount)`) evaluate at refresh and consume RAM; Measures (`[Net Revenue]`, `[ROAS]`, `[Bounce Rate]`) evaluate dynamically under the active Filter Context. Store all measures in a dedicated `_Measures` table (Rubric Row 6 requires ≥30 verified measures).',
            ar: 'الـ Calculated Column يتحسب وقت الـ Refresh ويستهلك RAM (زي عمود `NetRevenue`)؛ أما الـ Measure فيتحسب لحظياً حسب الفلاتر النشطة (زي `[Net Revenue]` و `[ROAS]` و `[Bounce Rate]`). نظّمهم في جدول `_Measures` منفصل (التقييم يطلب 30+ Measure سليم).',
          },
          {
            en: 'Never confuse **Total Revenue** (`M02`: `$12.82M`, sums `TotalSales` incl. tax & shipping) with **Net Revenue** (`M01`: `$11.36M`, sums `NetRevenue` excl. tax, shipping & 519 cancelled lines worth `$408k`). And never compute AOV via `AVERAGE(FactSales[NetRevenue])` (`$854.34` line average!)—always use `DIVIDE([Net Revenue], [Total Orders])` = **`$1,135.39`**.',
            ar: 'إوعى تخلط بين **Total Revenue** (`M02`: `$12.82M` شامل الضريبة والشحن) و **Net Revenue** (`M01`: `$11.36M` صافي بدون ضريبة وشحن وبدون 519 سطر ملغي بقيمة `$408k`). وإوعى تحسب AOV بـ `AVERAGE(NetRevenue)` (يطلع `$854.34` متوسط سطر غلط!) — الصح `DIVIDE([Net Revenue], [Total Orders])` = **`$1,135.39`**.',
          },
          {
            en: 'For **Group 5 Web Analytics KPIs**: each row in `FactWebsiteTraffic` holds a *count* of sessions (`Sessions`), not a single visit! Therefore `M42 Bounce Rate = DIVIDE(CALCULATE(SUM(Sessions), BounceFlag = 1), [Total Sessions])` = **41.0%** (session-weighted), NOT `AVERAGE(BounceFlag)` (40.5% unweighted). Similarly `M43 Website Conversion Rate` = **1.86%** (`7,130 / 383,496`).',
            ar: 'لمؤشرات **Web Analytics KPI (جروب 5)**: كل صف في `FactWebsiteTraffic` بيمثل مجموعة جلسات (`Sessions`) مش جلسة واحدة! عشان كده `M42 Bounce Rate` لازم يكون موزون بالجلسات (`41.0%`) مش متوسط الصفوف `AVERAGE(BounceFlag)` (`40.5%`)، ونفس القاعدة لـ `M43 Website Conversion Rate` (`1.86%`).',
          },
        ],
        codeLanguage: 'dax',
        annotatedCode: [
          {
            code: 'Net Revenue = CALCULATE( SUM(FactSales[NetRevenue]), FactSales[OrderStatus] <> "Cancelled" )',
            note: {
              en: 'M01: Excludes 519 cancelled lines ($408k) → $11.36M clean seed-42 Net Revenue.',
              ar: 'M01: يستبعد 519 سطر ملغي ($408k) ليخرج صافي إيراد $11.36M.',
            },
            highlight: 'emerald',
          },
          {
            code: 'Bounce Rate = DIVIDE( CALCULATE(SUM(FactWebsiteTraffic[Sessions]), FactWebsiteTraffic[BounceFlag] = 1), [Total Sessions] )',
            note: {
              en: 'M42: Session-weighted Bounce Rate (41.0% overall; Mobile 45.5%, Desktop 35.0%, Tablet 34.3%).',
              ar: 'M42: معدل الارتداد الموزون بالجلسات (41.0% كلي؛ Mobile 45.5%، Desktop 35.0%، Tablet 34.3%).',
            },
            highlight: 'cyan',
          },
        ],
      },
      {
        id: 'dax-calculate-all-iterators-time',
        deckRef: 'Nile · DAX M12–M40 (Filter, Time & Attribution)',
        title: {
          en: 'Filter Modifiers (REMOVEFILTERS vs. ALLSELECTED), ROAS vs. ROI, RANKX & Fiscal YTD',
          ar: 'تعديل السياق (REMOVEFILTERS vs ALLSELECTED)، فخ ROAS مقابل ROI، الترتيب بـ RANKX، و Fiscal YTD',
        },
        summary: {
          en: 'Use `REMOVEFILTERS(DimProduct)` instead of `ALL(FactSales)` so Date slicers stay active; keep Sales ROAS (`2.14x`) separate from Platform `AttributedRevenue` (`DQ-M01`); prove why `ROAS > 1` still yields `-35.3%` Marketing ROI; and pass `"30/6"` for Nile Fiscal YTD.',
          ar: 'استخدم `REMOVEFILTERS(DimProduct)` بدل `ALL(FactSales)` للحفاظ على فلتر السنة؛ افصل ROAS (`2.14x`) عن `AttributedRevenue`؛ وأثبت ليه Marketing ROI سالب (`-35.3%`) رغم إن ROAS فوق 2!',
        },
        visualizerId: 'nile-dax-context',
        deepWalkthrough: [
          {
            en: 'Using `ALL(FactSales)` inside a share denominator wipes filters from EVERY connected dimension—including `DimDate[Year]`! Use `REMOVEFILTERS(DimProduct)` for company product share (M12), or `ALLSELECTED(DimProduct)` for share of visible slicer selection (M13). Inside `RANKX`, always wrap the ranked column in `ALL(DimProduct[ProductName])` (M27) so every row doesn’t tie at Rank 1.',
            ar: 'استخدام `ALL(FactSales)` في المقام بيمسح فلاتر كل الجداول المرتبطة ومنها فلتر السنة! الصح `REMOVEFILTERS(DimProduct)` لنسبة المنتج من الشركة (M12) أو `ALLSELECTED(DimProduct)` لنسبة المختار في السلايسر (M13). وفي `RANKX` لازم `ALL(DimProduct[ProductName])` وإلا كل منتج هياخد ترتيب 1.',
          },
          {
            en: 'Marketing Attribution (Rubric Row 7: 10 pts): `M36 ROAS = DIVIDE([Campaign Revenue], [Marketing Spend])` = `$2.05M / $957k` = **2.14x**. Using total company `[Net Revenue]` inflates ROAS to **11.86x**! Even more critical for Dr. Shady’s defense: `M37 Marketing ROI = DIVIDE([Campaign Profit] - [Spend], [Spend])` = `($619.6k - $957.5k) / $957.5k` = **-35.3%** — proving a campaign with ROAS > 2 can STILL lose money on first-order gross margin!',
            ar: 'قواعد الإسناد (بند 7 في التقييم: 10 نقاط): `M36 ROAS = $2.05M / $957k = 2.14x` (لو قسمت إجمالي إيراد الشركة هيطلع 11.86x غلط!). والأهم في مناقشة د. شادي: `M37 Marketing ROI = ($619.6k - $957.5k) / $957.5k = -35.3%` — يعني حملة بـ ROAS أعلى من 2 ممكن تخسر على مستوى هامش الربح الأولي!',
          },
          {
            en: 'Time Intelligence & Seasonality: Nile’s first sale is **June 2015** (partial ramp-up year—never compare 2016 vs. 2015 without flagging incomplete coverage!), November revenue averages **~1.9×** a normal month (so MoM is distorted by seasonality—read alongside YoY `M20`), and Fiscal YTD uses `TOTALYTD([Net Revenue], DimDate[FullDate], "30/6")` (`M18`).',
            ar: 'الذكاء الزمني والموسمية: أول مبيعات في Nile كانت في **يونيو 2015** (سنة غير مكتملة، فحذار تقارن نمو 2016 بيها بدون تنويه!)، وشهر نوفمبر بيوصل **1.9×** الشهر العادي (فالـ MoM بيتأثر بالموسمية، اقرأه مع YoY)، والسنة المالية بتنتهي **30/6** (`TOTALYTD(..., "30/6")`).',
          },
        ],
      },
    ],
  },

  /* ---------- MODULE 6: POWER BI SEC 4 - 6-PAGE REPORT, WEB KPIS & DYNAMIC RLS ---------- */
  {
    id: 'da-storytelling',
    track: 'data-analysis',
    group: 'power-bi',
    order: 6,
    badge: 'Nile · Sec. 04',
    title: {
      en: 'Nile 6-Page Report Spec, Web Analytics Dashboard & Dynamic RLS',
      ar: 'مواصفات تقرير Nile ذو الـ 6 صفحات، لوحة Web Analytics، والأمان الديناميكي RLS',
    },
    subtitle: {
      en: 'All 6 required pages, Group 5 Web Analytics KPI deep-dive, conditional formatting thresholds, PII hygiene & UserAccess.csv View As testing',
      ar: 'تفاصيل الـ 6 صفحات المطلوبة، لوحة Web Analytics KPI لجروب 5، قواعد التنسيق الشرطي، حماية الـ PII، واختبار RLS بـ View As',
    },
    deckSource: 'Nile Retail Group · Business_Requirements.docx (Sec. 6–8) & UserAccess.csv',
    sections: [
      {
        id: 'pbi-design-visual-matrix',
        deckRef: 'Nile · Business Req. Sec. 7 (Pages 1–6)',
        title: {
          en: 'The 6 Required Nile Report Pages & Conditional Formatting Rules',
          ar: 'خريطة الصفحات الـ 6 المطلوبة وقواعد التنسيق الشرطي والتفاعل',
        },
        summary: {
          en: 'Rubric Row 8 (10 pts) requires all 6 focused pages with slicers, drill-through, custom tooltips, and exact conditional formatting thresholds (ROAS <1/1–2/>2, Return Rate >10%, Spend > Budget).',
          ar: 'بند 8 في التقييم (10 نقاط) يطلب الـ 6 صفحات كاملة مع Slicers و Drill-through و Tooltips وتنسيق شرطي دقيق (ROAS و Return Rate > 10% وتجاوز الميزانية).',
        },
        keyTable: {
          headers: ['Page', 'Core Visuals & Measures', 'Required Formatting / Defense Check'],
          rows: [
            ['1. Executive Overview', '5 KPI cards (Total Rev, Spend, ROAS, ROI, Customers), Monthly Line, Channel Bar & Matrix', 'ROAS <1 Red, 1–2 Amber, >2 Green; Spend slicer MUST NOT filter KPI cards; drill-through to P2'],
            ['2. Campaign Performance', 'Campaign Table (Spend, Rev, ROAS, CPA, CTR, Conv), Spend vs ROAS Scatter, Ranked Bar', 'RANKX profitability; highlight Spend > Budget (26/60 campaigns); separate Platform AttributedRevenue'],
            ['3. Customer Analytics', 'Segment Donut, New vs Returning Column, Retention/Churn Line, Cohort Matrix, CLV Bar', 'Drill-through uses CustomerID ONLY — exclude Names & Emails (PII rule!)'],
            ['4. Sales & Products', 'Top 10 Products Bar, Category Profit, Best-Sellers Matrix, Return Rate KPI, Seasonality Line', 'Return Rate RED where >10% (Fashion = 13.8%!); Nov ≈ 1.9× seasonality peak'],
            ['5. Digital Marketing (Web KPI)', 'Sessions Area, PageViews & Bounce KPIs, Conversion Funnel, Channel Bar, Device Donut', 'Session-weighted Bounce (41.0%); Mobile Paradox (57.4% traffic, 45.5% bounce, 1.16% conv)'],
            ['6. Regional Performance', 'Geo Map, Regional Ranking, Revenue/Spend/ROAS comparison, Region → Country → City drill', 'Test Dynamic RLS via View As; reconcile MENA+NA+Europe = CEO ($11.36M); explain spend allocation'],
          ],
        },
        deepWalkthrough: [
          {
            en: 'Open the dedicated **Project Dashboards** tab in this hub to interactively explore both the **Group 5 Web Analytics KPI Dashboard** and all **6 Nile Report Pages** with live slicers and real seed-42 figures.',
            ar: 'افتح تبويب **لوحات المشروع (Project Dashboards)** هنا في المنصة عشان تستكشف تفاعلياً **لوحة Web Analytics KPI (جروب 5)** وكل الـ **6 صفحات لتقرير Nile** بالأرقام الحقيقية من seed 42.',
          },
        ],
      },
      {
        id: 'pbi-interactivity-bookmarks-rls',
        deckRef: 'Nile · Business Req. Sec. 6 & UserAccess.csv',
        title: {
          en: 'PII Protection, Static + Dynamic RLS (UserAccess.csv) & View As Proof',
          ar: 'حماية بيانات العملاء (PII)، الأمان الثابت والديناميكي RLS، وإثبات الاختبار بـ View As',
        },
        summary: {
          en: 'Exclude customer names and emails from viewer reports, implement both Static and Dynamic RLS (`USERPRINCIPALNAME()` mapped to `03_Security/UserAccess.csv`), and prove every role via **View As** (Rubric Row 9: 5 pts).',
          ar: 'استبعد أسماء وإيميلات العملاء من تقرير المشاهدين، طبّق Static و Dynamic RLS باستخدام `USERPRINCIPALNAME()` وجدول `UserAccess.csv`، وأثبت كل دور بـ **View As** (بند 9: 5 نقاط).',
        },
        deepWalkthrough: [
          {
            en: 'Hiding a filter in the Filters Pane (eye icon) or hiding a column is UI-only—NOT data security! Rubric Row 9 awards full 5/5 points only when BOTH Static and Dynamic RLS are configured AND verified via **Modeling → View As**.',
            ar: 'إخفاء فلتر بعلامة العين في Filters Pane أو إخفاء عمود ده مجرد واجهة مش أمان! بند 9 يعطي الدرجة الكاملة (5/5) فقط عند تطبيق Static + Dynamic RLS واختبارهم فعلياً بـ **View As**.',
          },
          {
            en: '`03_Security/UserAccess.csv` defines 10 unique users across 5 roles: CEO (`adel.fahmy@nileretail.com` → `$11.36M`, 100%), Marketing Director (`All`), 3 Regional Managers (MENA `58.4%`, North America `22.4%`, Europe `19.3%`), 3 Country Managers (Egypt `33.3%`, UAE `11.7%`, Germany `10.1%`), and 2 Channel-Scoped Marketing Analysts (Paid Channels 2,3,4 → `31.1%`; Organic Channels 5,6 → `15.5%`).',
            ar: 'جدول `03_Security/UserAccess.csv` فيه 10 مستخدمين عبر 5 أدوار: CEO (يشوف 100% = `$11.36M`)، Marketing Director، 3 مدراء مناطق (MENA `58.4%` و NA `22.4%` و Europe `19.3%`)، 3 مدراء دول (مصر `33.3%` والإمارات `11.7%` وألمانيا `10.1%`)، و2 محللين مقيّدين بالقنوات (Paid 2,3,4 و Organic 5,6).',
          },
        ],
      },
      {
        id: 'pbi-nile-defense-rubric',
        deckRef: 'Nile · Assessment Rubric (100 pts / 10% Course)',
        title: {
          en: 'Nile 9-Row Grading Rubric & 22 Business Challenges Defense Strategy',
          ar: 'جدول تقييم مشروع Nile (100 نقطة) واستراتيجية الدفاع عن الـ 22 سؤال بزنس',
        },
        summary: {
          en: 'Target ≥90% of the 70 DQ issues (≥63 IDs), ≥30 clean DAX measures, all 6 report pages, verified Static+Dynamic RLS, and ≥15 defended business questions with a 2-page Executive Memo.',
          ar: 'استهدف ≥90% من الـ 70 مشكلة جودة (≥63 ID)، و ≥30 معادلة DAX سليمة، والـ 6 صفحات كاملة، و RLS مختبر، والإجابة المدعومة بالدليل على ≥15 سؤال بزنس مع مذكرة تنفيذية من صفحتين.',
        },
        deepWalkthrough: [
          {
            en: 'In Dr. Shady’s defense, never just read a chart number ("Mobile bounce is 45.5%"). Always structure every defense answer across 4 pillars: **(1) Conceptual/Statistical Intuition (35%)**, **(2) Business Impact & Concrete Action (30%)**, **(3) Exact Nile Data/DAX Precision (20%)**, and **(4) Edge-Case & Trap Resistance (15%)**.',
            ar: 'في مناقشة د. شادي، إوعى تقرأ الرقم وتسكت! دايماً ابني ردك على الـ 4 محاور: **(1) الفهم الإحصائي والمفاهيمي (35%)**، **(2) أثر القرار على البزنس والتوصية العملية (30%)**، **(3) دقة أرقام ومعادلات Nile في الـ DAX (20%)**، و **(4) تجنب الأفخاخ والحالات الطرفية (15%)**.',
          },
          {
            en: 'Remember the 2-page Executive Memo deliverable: state the recommended marketing budget decision (e.g., fix the `-35.3%` profit ROI and `45.5%` Mobile bounce before scaling paid spend), state your confidence level, and flag which DQ issues (like `DQ-S05` unattributed campaign orders or `DQ-M01` platform revenue discrepancy) could shift the decision.',
            ar: 'تذكر المذكرة التنفيذية (صفحتين): اكتب قرار الميزانية المقترح بوضوح (عالج الـ ROI السالب `-35.3%` وارتداد الموبايل `45.5%` قبل زيادة الصرف)، وحدد مستوى الثقة، واذكر مشاكل الجودة اللي ممكن تغيّر القرار زي `DQ-S05` و `DQ-M01`.',
          },
        ],
      },
    ],
  },
];
