import { PracticeQuestion } from '../types';

export const TRACK2_QUESTIONS: PracticeQuestion[] = [
  /* ============================================================================
     MODULE 1: CHAPTER 3 - DESCRIPTIVE ANALYTICS (16 QUESTIONS: t2-q1 .. t2-q16)
     ============================================================================ */
  {
    id: 't2-q1',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'A logistics manager asks: *"Our delivery delays jumped last quarter—why did that happen?"* Which stage of the 4-type Analytics Spectrum answers **"Why did it happen?"**',
      ar: 'مدير اللوجستيات بيسأل: *"تأخيرات التوصيل زادت الربع اللي فات — ليه ده حصل؟"* أنهي مرحلة من مراحل التحليل الـ 4 بتجاوب على سؤال **"ليه حصل؟"**',
    },
    options: [
      {
        id: 'a',
        label: 'Descriptive Analytics',
        whyWrong: {
          en: 'Descriptive Analytics summarizes *what happened or is happening*, not the underlying root cause.',
          ar: 'الـ Descriptive بيقولك *إيه اللي حصل*، مش *ليه* حصل.',
        },
      },
      { id: 'b', label: 'Diagnostic Analytics' },
      {
        id: 'c',
        label: 'Predictive Analytics',
        whyWrong: {
          en: 'Predictive Analytics forecasts *what will happen* next, rather than diagnosing past causes.',
          ar: 'الـ Predictive بيتنبأ بـ *إيه اللي هيحصل مستقبلاً*، مش بيشخص سبب الماضي.',
        },
      },
      {
        id: 'd',
        label: 'Prescriptive Analytics',
        whyWrong: {
          en: 'Prescriptive Analytics recommends *what action we should take* to optimize outcomes.',
          ar: 'الـ Prescriptive بيقترح *إيه القرار اللي ناخده*، بعد التشخيص والتنبؤ.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Think of a doctor diagnosing *why* a patient has a fever.',
      ar: 'افتكر الدكتور اللي بيعمل Diagnosis عشان يعرف *سبب* السخونية.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Descriptive = What happened; Diagnostic = Why it happened; Predictive = What will happen; Prescriptive = What should we do.',
        ar: 'التشخيصي (Diagnostic) هو المرحلة التانية اللي بتدور على الـ Root Cause ورا الأرقام.',
      },
      walkthrough: [
        {
          en: 'You first run Descriptive Analytics (e.g., delay rate rose from 4% to 11%), then Diagnostic Analytics drills into drivers (e.g., one warehouse or carrier).',
          ar: 'الأول الـ Descriptive يقولك التأخير زاد من 4% لـ 11%، وبعدين الـ Diagnostic يكشفلك السبب (مخزن معين أو شركة شحن).',
        },
      ],
      takeaway: {
        en: 'Always match the executive question ("What / Why / Will / Should") to the exact analytics stage.',
        ar: 'اربط سؤال المدير دايماً بنوع التحليل الصح قبل ما تبني الموديل.',
      },
    },
  },
  {
    id: 't2-q2',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Nine employees in a branch earn **10,000 EGP/month**, and one executive earns **1,000,000 EGP/month**. If the executive gets a raise to **10,000,000 EGP/month**, what happens to the **Mean** and **Median**?',
      ar: 'في فرع فيه 9 موظفين مرتبهم **10,000 جنيه** ومدير مرتبه **1,000,000 جنيه**. لو المدير مرتبه زاد لـ **10,000,000 جنيه**، إيه اللي هيحصل للـ **Mean** والـ **Median**؟',
    },
    options: [
      {
        id: 'a',
        label: 'Both Mean and Median jump sharply upward',
        whyWrong: {
          en: 'Median depends only on middle rank position (50/50 count), so changing the top value does not move it.',
          ar: 'الـ Median بيبص على الترتيب اللي في النص بس، فزيادة أكبر رقم مش هتحركه!',
        },
      },
      { id: 'b', label: 'Mean jumps dramatically as the Balance Point, while Median stays at 10,000 EGP' },
      {
        id: 'c',
        label: 'Median jumps while Mean stays unchanged',
        whyWrong: {
          en: 'Exact opposite: Mean is the Balance Point pulled by extreme weights; Median is robust.',
          ar: 'العكس تماماً! الـ Mean هو اللي بيتشد بالوزن المتطرف.',
        },
      },
      {
        id: 'd',
        label: 'Neither changes because 9 out of 10 values stayed at 10,000 EGP',
        whyWrong: {
          en: 'Mean sums all values (`Sum(x - x_bar) = 0`), so any increase in one observation increases the Mean.',
          ar: 'الـ Mean بيجمع كل القيم، فأي زيادة في عنصر واحد بتزود المتوسط فوراً.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Mean is a seesaw **Balance Point**; Median is strictly the **Middle Location**.',
      ar: 'الـ Mean نقطة توازن زي الميزان، أما الـ Median فمكانه في النص بالعدد.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Mean = Balance Point (`Sum(x - x_bar) = 0`); Median = 50/50 Middle Location.',
        ar: 'الـ Mean بيتأثر بقيمة كل رقم (Balance Point)، أما الـ Median فبيحكم بالترتيب فقط.',
      },
      walkthrough: [
        {
          en: 'When sorted `[10k, 10k, 10k, 10k, 10k, 10k, 10k, 10k, 10k, 10M]`, the 5th and 6th values are still `10,000`, so `Median = 10,000`.',
          ar: 'لما نرتبهم، القيمة الخامسة والسادسة لسه 10,000 جنيه، فالـ Median هيفضل 10,000 بينما الـ Mean هينط فوق المليون!',
        },
      ],
      takeaway: {
        en: 'For skewed salaries or order values, report Median alongside (or instead of) Mean.',
        ar: 'في الداتا الـ Skewed زي المرتبات، الـ Median هو اللي بيقول الحقيقة.',
      },
    },
  },
  {
    id: 't2-q3',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'storytelling',
    difficulty: 'Applied',
    prompt: {
      en: 'Supplier Dawson delivers in **9–11 days** (`Mean = 10`). Supplier J.C. Clark delivers in **7–15 days** (`Mean = 10`). A junior says *"They are equally reliable."* How should you respond?',
      ar: 'المورد Dawson بيسلم في **9–11 يوم** (`Mean = 10`)، والمورد J.C. Clark بيسلم في **7–15 يوم** (`Mean = 10`). محلل قال الاتنين نفس الكفاءة. ترد عليه بإيه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Agree, because identical Means guarantee identical factory lead times',
        whyWrong: {
          en: 'Dr. Shady trap: *"هو الـ Mean لوحده يكفي؟"* Identical Means can hide huge operational variance.',
          ar: 'فخ د. شادي الشهير: تساوي الـ Mean ممكن يخبي وراه تشتت يوقف المصنع!',
        },
      },
      {
        id: 'b',
        label: 'Pick Clark strictly because its minimum (7 days) is faster than Dawson (9 days)',
        whyWrong: {
          en: 'Chasing a 7-day best case ignores the 15-day worst-case tail that causes stockouts.',
          ar: 'الـ 7 أيام مش هتفيدك لما يتأخر عليك لـ 15 يوم ويعطل خط الإنتاج!',
        },
      },
      { id: 'c', label: 'Reject Mean-only evaluation: Dawson has tight dispersion (predictable SLA), while Clark 15-day tail risks stockouts' },
      {
        id: 'd',
        label: 'Delete the 15-day deliveries from Clark data as outliers before comparing',
        whyWrong: {
          en: 'Deleting genuine supplier delays falsifies reliability metrics and causes real-world stockouts.',
          ar: 'مسح أيام التأخير الحقيقية تزوير للداتا وهيخليك تاخد قرار غلط.',
        },
      },
    ],
    correctOptionId: 'c',
    hint: {
      en: 'Remember Dr. Shady Two Suppliers example from Chapter 3!',
      ar: 'افتكر مثال الموردين في محاضرة شابتر 3!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Central tendency without dispersion hides supply-chain risk.',
        ar: 'لازم نقيم أي مورد بالـ Mean مع مقاييس التشتت (Range / Variance / SD).',
      },
      walkthrough: [
        {
          en: 'Dawson Range is 2 days (9–11), supporting lean Just-in-Time inventory. Clark Range is 8 days (7–15), forcing costly safety stock.',
          ar: 'Dawson متوقع جداً (مدى يومين)، أما Clark مداه 8 أيام وده خطر على المخزون.',
        },
      ],
      takeaway: {
        en: 'Never compare vendors or teams using Mean alone—always pair Location with Spread.',
        ar: 'دايماً اعرض الـ SD أو الـ Range جنب الـ Mean قدام الـ Manager.',
      },
    },
  },
  {
    id: 't2-q4',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'scenario',
    difficulty: 'Tricky',
    prompt: {
      en: 'University A scores range **60–100** (`Mean = 75, SD = 10.8`). University B scores range **40–120** (`Mean = 75, SD = 23.7`). Which interpretation is **most accurate**?',
      ar: 'درجات جامعة A من **60 لـ 100** (`Mean = 75, SD = 10.8`)، وجامعة B من **40 لـ 120** (`Mean = 75, SD = 23.7`). أنهي تفسير أدق للإدارة؟',
    },
    options: [
      {
        id: 'a',
        label: 'University A is strictly better in every scenario because its SD is smaller',
        whyWrong: {
          en: 'Depends on your goal: if hiring top 1% R&D talent (>105), University B actually produces elite outliers up to 120!',
          ar: 'حسب هدفك: لو بتدور على عباقرة فوق 105، جامعة B فيها لحد 120 بينما جامعة A سقفها 100!',
        },
      },
      { id: 'b', label: 'Univ A guarantees baseline quality (no fails), Univ B mixes failing tails (40) with elite ceiling (120)—and check exam difficulty!' },
      {
        id: 'c',
        label: 'University B students cheated because scores reached 120',
        whyWrong: {
          en: '120 is a bonus-inclusive scale ceiling in the example, not automatic fraud.',
          ar: 'الـ 120 في المثال بتمثل شريحة التفوق الأقصى، مش دليل غش.',
        },
      },
      {
        id: 'd',
        label: 'Both universities have identical talent distributions because Mean = 75',
        whyWrong: {
          en: 'SD of 23.7 vs 10.8 shows radically different spread.',
          ar: 'فرق الـ SD (23.7 مقابل 10.8) يثبت إن التوزيع مختلف تماماً.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Think about hiring for reliability vs. hiring rare elite talent—and remember confounding factors.',
      ar: 'فكر: عايز ضمان جودة ولا عباقرة؟ وخد بالك من صعوبة الامتحان كـ Confounding Factor.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'High SD = both higher downside risk and higher upside ceiling; also control for confounding variables.',
        ar: 'الـ SD العالي معناه خطر سقوط وفي نفس الوقت فرصة وجود عباقرة، ولازم نراجع العوامل التانية زي صعوبة الامتحان.',
      },
      walkthrough: [
        {
          en: 'Dr. Shady stresses that raw score spread cannot be judged in a vacuum without knowing the hiring goal and exam difficulty.',
          ar: 'د. شادي بيأكد إن التفسير بيعتمد على قرارك وكمان على عامل تالت زي صعوبة الامتحان.',
        },
      ],
      takeaway: {
        en: 'Pair statistical spread with decision context and check confounding factors.',
        ar: 'فسر الـ SD حسب هدف البيزنس وتحقق من العوامل المؤثرة.',
      },
    },
  },
  {
    id: 't2-q5',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'edge-case',
    difficulty: 'Core',
    prompt: {
      en: 'A call center team has resolution scores clustered tightly between **52% and 55%** every single week (`SD = 1.1%`). How does Dr. Shady classify this?',
      ar: 'فريق خدمة عملاء درجاته ثابتة جداً كل أسبوع ما بين **52% و 55%** (`SD = 1.1%`). د. شادي بيصنف الحالة دي إيه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Positive Stability, because low SD always means high quality',
        whyWrong: {
          en: 'Low SD around poor grades (C/C- or 52–55%) is consistent underperformance, not success.',
          ar: 'الثبات على درجة وحشة مش نجاح!',
        },
      },
      { id: 'b', label: 'Negative Stability — consistently poor performance around a low Mean' },
      {
        id: 'c',
        label: 'High Variance Outlier Cluster',
        whyWrong: {
          en: 'SD = 1.1% is very low variance, not high variance.',
          ar: 'SD = 1.1% ده تشتت قليل جداً مش عالي.',
        },
      },
      {
        id: 'd',
        label: 'Right-Skewed Dispersion',
        whyWrong: {
          en: '52–55% tight clustering indicates low spread, not right skewness.',
          ar: 'ده تقارب شديد حول المتوسط، ملوش علاقة بـ Right Skew.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Stability can be **Positive** (consistent A+) or **Negative** (consistent C-/fail).',
      ar: 'الثبات نوعين: إيجابي (ثابت على الامتياز) أو سلبي (ثابت على الفشل).',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Low dispersion is only good when the Mean is at a desirable target (**Positive Stability**).',
        ar: 'الـ Negative Stability معناه إن الفريق ثابت على أداء ضعيف وبيحتاج تدخل جذري في النظام.',
      },
      walkthrough: [
        {
          en: 'If a student gets C- every semester, SD is ~0, which proves systemic stagnation (**Negative Stability**).',
          ar: 'زي الطالب اللي بيجيب مقبول كل ترم بالمللي — الـ SD عنده قليل بس ده ثبات سلبي!',
        },
      ],
      takeaway: {
        en: 'Always inspect Mean (level) BEFORE celebrating low SD (stability).',
        ar: 'بص على الـ Mean الأول قبل ما تفرح إن الـ SD قليل.',
      },
    },
  },
  {
    id: 't2-q6',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Tricky',
    prompt: {
      en: 'In the Ideal Children survey: Men = `[0, 0, 0, 2, 4, 4, 4]` (`Mean=2, Range=4, SD=2.0`) vs. Women = `[0, 2, 2, 2, 2, 2, 4]` (`Mean=2, Range=4, SD=1.2`). What does this prove?',
      ar: 'في استبيان عدد الأطفال: الرجالة `[0,0,0,2,4,4,4]` (`Mean=2, Range=4, SD=2.0`) والستات `[0,2,2,2,2,2,4]` (`Mean=2, Range=4, SD=1.2`). ده بيثبت إيه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Range is completely sufficient whenever Mean is equal',
        whyWrong: {
          en: 'Both have `Mean = 2` AND `Range = 4`, yet their internal distributions are opposite!',
          ar: 'الاتنين نفس الـ Mean ونفس الـ Range (4)، ومع ذلك التوزيع الداخلي مختلف تماماً!',
        },
      },
      { id: 'b', label: 'Range only sees the 2 extremes and misses internal clustering; SD captures that Women cluster tightly at 2' },
      {
        id: 'c',
        label: 'Men have more outliers than Women',
        whyWrong: {
          en: 'Min=0 and Max=4 are identical in both groups; Men are polarized at 0 and 4, not outliers.',
          ar: 'أكبر وأصغر رقم هما 0 و 4 في الاتنين؛ الرجالة متقسمين طرفين (Polarized) مش Outliers.',
        },
      },
      {
        id: 'd',
        label: 'Variance must have been computed with n instead of n - 1',
        whyWrong: {
          en: 'Both groups have `n = 7`; the SD difference (2.0 vs 1.2) comes purely from internal clustering around 2.',
          ar: 'الفرق (2.0 مقابل 1.2) سببه تجمع القيم حوالين 2 عند الستات، مش خطأ في المقام.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: '`Range = Max - Min` ignores the middle 5 observations!',
      ar: 'الـ Range بيبص على الأول والأخير وينسى كل اللي في النص!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Range uses only 2 points; Standard Deviation uses every point distance from the Mean.',
        ar: 'الـ Range أعمى عن التوزيع الداخلي، أما الـ SD بيقيس بُعد كل نقطة عن الـ Mean.',
      },
      walkthrough: [
        {
          en: 'Women have five `2`s right on the Mean (zero deviation), shrinking SD to 1.2. Men sit mostly at `0` and `4` (deviation +/-2), pushing SD to 2.0.',
          ar: 'الستات عندهم خمس قيم بـ 2 (انحراف صفر عن المتوسط)، أما الرجالة فمعظمهم عند 0 و 4 فالتشتت أعلى.',
        },
      ],
      takeaway: {
        en: 'Never rely on Range alone—pair it with SD or IQR.',
        ar: 'الـ Range أضعف مقياس تشتت؛ اعتمد على الـ SD أو الـ IQR.',
      },
    },
  },
  {
    id: 't2-q7',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'An analyst finds 400 missing `customer_income` cells and an extreme `$40,000` order. They immediately fill all nulls with `Mean` and delete the `$40,000` row. Why does Dr. Shady say **"دي أسوأ حاجة ممكن نعملها"**?',
      ar: 'محلل لقى 400 خانة دخل فاضية وأوردر بـ `$40,000`. قام معوّض الفراغات بالـ `Mean` ومسح أوردر الـ 40,000 فوراً! ليه د. شادي بيقول **"دي أسوأ حاجة ممكن نعملها"**؟',
    },
    options: [
      {
        id: 'a',
        label: 'Because Median should be used blindly instead of Mean without any investigation',
        whyWrong: {
          en: 'Even Median imputation without diagnosing MCAR/MAR/MNAR can distort relationships.',
          ar: 'التعويض العمياني بأي مقياس من غير تشخيص سبب الغياب غلط.',
        },
      },
      { id: 'b', label: 'Blind Mean imputation distorts variance & hides MCAR/MAR/MNAR causes; blind deletion may erase real B2B/VIP revenue or fraud signals' },
      {
        id: 'c',
        label: 'Because `$40,000` is always a currency conversion bug in Power Query',
        whyWrong: {
          en: 'It could be genuine B2B wholesale or fraud—you must investigate before assuming it is a bug.',
          ar: 'ممكن يكون عميل B2B حقيقي أو عملية احتيال — لازم تحقق الأول!',
        },
      },
      {
        id: 'd',
        label: 'Because Power BI cannot plot charts when nulls exist',
        whyWrong: {
          en: 'Power BI handles nulls natively; the issue is analytical bias and lost business value.',
          ar: 'Power BI بيتعامل مع الـ Null عادي، المشكلة في تشويه التحليل وضياع الداتا.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Think about the 4-step missingness check and Outlier Root Cause verification.',
      ar: 'افتكر خطوات تشخيص الـ Missingness وفحص سبب الـ Outlier قبل الحذف.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Diagnose missingness (MCAR/MAR/MNAR) and verify outlier root causes (Error vs. Fraud vs. VIP/B2B) before modifying data.',
        ar: 'قبل ما تمسح أو تعوض، افهم سبب غياب الداتا وحقق في الأرقام الشاذة هل هي غلطة ولا عميل كبير ولا Fraud.',
      },
      walkthrough: [
        {
          en: 'Artificial Mean spikes collapse true variance and mask systematic non-response (MNAR). Deleting `$40k` blindly erases high-value B2B orders or hides fraud.',
          ar: 'التعويض بالـ Mean بيكدس الداتا في النص ويبوظ الـ Variance، ومسح الـ 40 ألف ممكن يمسح أهم عملاء الشركة!',
        },
      ],
      takeaway: {
        en: 'Investigate first, segment or flag second, delete ONLY confirmed data-entry errors.',
        ar: 'شخّص الأول، صنّف تاني، ومتحذفش غير الخطأ المؤكد.',
      },
    },
  },
  {
    id: 't2-q8',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'A manager sees `SD = 450 EGP` on electronics prices (ranging from 300 EGP cables to 2,500 EGP headphones) and shouts: *"Our dataset is full of outliers—delete everything far from the Mean!"* What is the flaw?',
      ar: 'مدير شاف `SD = 450` في أسعار الإلكترونيات (من كابلات بـ 300 لسماعات بـ 2,500) وقالك: *"الداتا مليانة Outliers — امسح كل البعيد عن المتوسط!"* إيه الغلط هنا؟',
    },
    options: [
      { id: 'a', label: 'Confusing natural Variation across diverse product tiers with statistical Outliers' },
      {
        id: 'b',
        label: 'Standard Deviation cannot be computed on prices in EGP',
        whyWrong: {
          en: 'SD is specifically designed to share the original unit (EGP).',
          ar: 'بالعكس، الـ SD وحدته هي نفس وحدة الداتا (جنيه).',
        },
      },
      {
        id: 'c',
        label: 'Prices must always follow a Uniform distribution',
        whyWrong: {
          en: 'Product prices naturally vary across categories and tiers.',
          ar: 'تنوع أسعار المنتجات طبيعي ومش لازم يكون Uniform.',
        },
      },
      {
        id: 'd',
        label: 'Only Z-scores below 0 can be outliers',
        whyWrong: {
          en: 'Outliers can appear in either tail (`|Z| > 3` or beyond `1.5 * IQR` fences).',
          ar: 'الـ Outliers ممكن تكون فوق أو تحت (`|Z| > 3`).',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Natural spread across product tiers != isolated data errors.',
      ar: 'تنوع الفئات الطبيعية (Variation) مش معناه قيم شاذة (Outliers)!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Never confuse **High Variation** (legitimate spread across segments) with **Outliers** (isolated extreme anomalies).',
        ar: 'التشتت الطبيعي بين منتجات رخيصة وغالية ده Variation سليم، مش Outliers.',
      },
      walkthrough: [
        {
          en: 'Grouping cables and headphones together widens SD naturally; segmenting by subcategory reveals tight, normal pricing within each tier.',
          ar: 'لو قسمتهم حسب Subcategory هتلاقي كل فئة أسعارها منطقية ومتقاربة.',
        },
      ],
      takeaway: {
        en: 'Segment mixed populations before testing for outliers.',
        ar: 'افصل الفئات المختلفة قبل ما تدور على Outliers.',
      },
    },
  },
  {
    id: 't2-q9',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'When computing **Sample Variance** ($s^2$) from a sample of size $n$, why do we divide the sum of squared deviations by `n - 1` instead of `n`?',
      ar: 'لما بنحسب **Sample Variance** لعينة حجمها `n`، ليه بنقسم على `n - 1` بدل `n`؟',
    },
    options: [
      {
        id: 'a',
        label: 'To convert squared units back into original units',
        whyWrong: {
          en: 'Taking the square root (`sqrt(s^2)`) restores original units—that is Standard Deviation, not `n - 1`.',
          ar: 'إرجاع الوحدة لأصلها بيحصل بالجذر التربيعي (SD)، مش بالقسمة على n - 1.',
        },
      },
      { id: 'b', label: 'Bessel correction (n - 1 degrees of freedom) avoids underestimating true population variance from a sample' },
      {
        id: 'c',
        label: 'Because one row in every sample is assumed to be an outlier',
        whyWrong: {
          en: '`n - 1` reflects degrees of freedom lost by estimating `x_bar` from the sample, not outlier removal.',
          ar: 'الـ `n - 1` سببه درجات الحرية (Degrees of Freedom) مش حذف Outlier.',
        },
      },
      {
        id: 'd',
        label: 'To force Variance to always stay between -1 and +1',
        whyWrong: {
          en: 'Pearson Correlation `r` is bounded in `[-1, +1]`; Variance is unbounded and `>= 0`.',
          ar: 'اللي محصور بين -1 و +1 هو معامل الارتباط `r`، أما الـ Variance فأكبر من أو يساوي صفر.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Estimating the sample mean `x_bar` uses up 1 degree of freedom.',
      ar: 'استخدام متوسط العينة `x_bar` بيستهلك درجة حرية واحدة.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Dividing by `n - 1` gives an unbiased estimate of population variance.',
        ar: 'القسمة على `n - 1` (Bessel correction) بتمنع تقييم التشتت بأقل من حقيقته في العينة.',
      },
      walkthrough: [
        {
          en: 'Because deviations from the sample mean always sum to zero, knowing `n - 1` deviations automatically fixes the last one.',
          ar: 'لأن مجموع الانحرافات دايماً صفر، فلو عرفت `n - 1` قيمة الأخيرة بتتحدد لوحدها.',
        },
      ],
      takeaway: {
        en: 'Use `n - 1` for sample variance/SD and `sqrt` to return from squared units to business units.',
        ar: 'اقسم على `n - 1` للعينة، وخد الجذر عشان ترجع للوحدة الأصلية.',
      },
    },
  },
  {
    id: 't2-q10',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Order delivery times have `Q1 = 2 days`, `Median (Q2) = 4 days`, `Q3 = 5 days`, and `Max = 19 days`. What is the **IQR**, and what percentage of deliveries fall inside `[Q1, Q3]`?',
      ar: 'أوقات التوصيل فيها `Q1 = 2`، `Median = 4`، `Q3 = 5`، `Max = 19`. قيمة **IQR** كام، وبتمثل كام في المية من الداتا؟',
    },
    options: [
      { id: 'a', label: 'IQR = 3 days, covering the middle 50% of deliveries (ignoring the 19-day tail)' },
      {
        id: 'b',
        label: 'IQR = 17 days, covering 95% of deliveries',
        whyWrong: {
          en: '17 is closer to Range (`Max - Min`), not `Q3 - Q1`.',
          ar: 'ده قريب من الـ Range، الـ IQR هو `Q3 - Q1`.',
        },
      },
      {
        id: 'c',
        label: 'IQR = 4 days, covering 68% of deliveries',
        whyWrong: {
          en: '68% is the Empirical Rule for `Mean +/- 1 SD` on Normal data, not IQR.',
          ar: 'الـ 68% بتاعة القاعدة التجريبية للـ `SD`، والـ IQR دايماً `5 - 2 = 3`.',
        },
      },
      {
        id: 'd',
        label: 'IQR = 2 days, covering the bottom 25% of deliveries',
        whyWrong: {
          en: '`Q3 - Q1 = 5 - 2 = 3`, spanning from the 25th to 75th percentile (middle 50%).',
          ar: 'الـ IQR بين الـ 25% والـ 75% يعني الـ 50% اللي في النص.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`IQR = Q3 - Q1`.',
      ar: 'احسب `Q3 - Q1` وافتكر إن بين الربع الأول والتالت نص الداتا.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`IQR = Q3 - Q1` measures the middle 50% spread and resists extreme tails.',
        ar: 'الـ IQR = `5 - 2 = 3` أيام، وبيقيس تشتت الـ 50% الوسطى بعيداً عن الـ Outliers.',
      },
      walkthrough: [
        {
          en: 'Upper Tukey fence = `Q3 + 1.5 * IQR = 5 + 4.5 = 9.5 days`, so `19 days` is flagged as an extreme delay outlier without corrupting IQR.',
          ar: 'الحد الأعلى للـ Tukey Fence = `5 + 1.5*3 = 9.5` يوم، يعني الـ 19 يوم Outlier ومأثرش على الـ IQR!',
        },
      ],
      takeaway: {
        en: 'Pair Median with IQR whenever extreme tails exist.',
        ar: 'استخدم Median + IQR مع أي داتا فيها ذيول متطرفة.',
      },
    },
  },
  {
    id: 't2-q11',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'An analyst checks a regional sales histogram and sees **Mean = 820 EGP**, **Median = 610 EGP**, and **Mode = 500 EGP**. Which skewness shape describes this distribution?',
      ar: 'محلل بص على أرقام المبيعات لقى: **Mean = 820**، **Median = 610**، و **Mode = 500**. شكل التوزيع ده إيه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Left-Skewed (Negative Skew), because the tail pulls downward',
        whyWrong: {
          en: 'In Left-Skewed data, the left tail pulls `Mean < Median < Mode`. Here `Mean > Median > Mode`.',
          ar: 'في الـ Left-Skewed الديل الشمال بيشد الـ Mean يبقى *أقل* من الـ Median، هنا العكس!',
        },
      },
      { id: 'b', label: 'Right-Skewed (Positive Skew), because extreme high values pull Mean > Median > Mode' },
      {
        id: 'c',
        label: 'Perfectly Symmetric Normal Distribution',
        whyWrong: {
          en: 'Symmetric Normal distributions have `Mean = Median = Mode`.',
          ar: 'في التوزيع المتماثل التلاتة بيساووا بعض.',
        },
      },
      {
        id: 'd',
        label: 'Zero Variance Distribution',
        whyWrong: {
          en: 'Zero variance means every single observation is identical.',
          ar: 'التشتت الصفري معناه كل الأرقام زي بعض بالظبط.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Skewness direction always points toward the **long tail** (and the Mean follows the tail).',
      ar: 'اتجاه الالتواء دايماً ناحية الديل الطويل، والـ Mean بيجري ورا الديل.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Right-Skewed -> long right tail -> `Mean > Median > Mode`.',
        ar: 'لما تلاقي `Mean > Median > Mode` يبقى في ديل طويل ناحية اليمين (Right-Skewed).',
      },
      walkthrough: [
        {
          en: 'High-ticket orders pull the Mean (820) well above the typical shopper Median (610).',
          ar: 'الفواتير الكبيرة سحبت الـ Mean لـ 820 بعيد عن الـ Median (610).',
        },
      ],
      takeaway: {
        en: 'Compare Mean vs. Median instantly to diagnose skew direction.',
        ar: 'مقارنة سريعة بين Mean و Median بتكشف اتجاه الـ Skew فوراً.',
      },
    },
  },
  {
    id: 't2-q12',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'Exam scores are roughly bell-shaped with **Mean = 70** and **SD = 8**. Using the **Empirical Rule**, approximately what % of students scored between **54 and 86**?',
      ar: 'درجات امتحان توزيعها طبيعي (Bell-shaped) بـ **Mean = 70** و **SD = 8**. حسب **Empirical Rule**، تقريباً كام % من الطلبة جابوا بين **54 و 86**؟',
    },
    options: [
      {
        id: 'a',
        label: '68%',
        whyWrong: {
          en: '68% covers `Mean +/- 1 SD` (`62` to `78`), not `54` to `86`.',
          ar: '68% ده نطاق `+/- 1 SD` يعني من 62 لـ 78 بس.',
        },
      },
      { id: 'b', label: '95% (since 54 and 86 are Mean +/- 2 SD)' },
      {
        id: 'c',
        label: '99.7%',
        whyWrong: {
          en: '99.7% covers `Mean +/- 3 SD` (`46` to `94`).',
          ar: '99.7% ده نطاق `+/- 3 SD` يعني من 46 لـ 94.',
        },
      },
      {
        id: 'd',
        label: '50%',
        whyWrong: {
          en: '50% is the IQR (`Q1` to `Q3`), whereas `70 +/- 16` is 2 standard deviations.',
          ar: '50% ده الـ IQR، لكن `70 +/- 16` ده 2 SD.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: '`70 - 2*(8) = 54` and `70 + 2*(8) = 86`.',
      ar: 'احسب `70 +/- (2 * 8)` وشوف نسبة القاعدة التجريبية لـ 2 SD.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Empirical Rule: 68% within `+/- 1s`, **95% within `+/- 2s`**, ~99.7% within `+/- 3s`.',
        ar: 'القاعدة التجريبية: 68% جوه 1 SD، و **95% جوه 2 SD**، و 99.7% جوه 3 SD.',
      },
      walkthrough: [
        {
          en: 'Distance = `86 - 70 = 16`, and `16 / 8 = 2` standard deviations on both sides -> ~95%.',
          ar: 'المسافة 16 درجة على الناحيتين، يعني `16 / 8 = 2 SD` -> النسبة 95%.',
        },
      ],
      takeaway: {
        en: 'Knowing 68 / 95 / 99.7 lets you flag `|Z| > 2` (unusual) and `|Z| > 3` (extreme) instantly.',
        ar: 'احفظ 68 / 95 / 99.7 عشان تميز القيم النادرة والشاذة بسرعة.',
      },
    },
  },
  {
    id: 't2-q13',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'Candidate A scored **85** in Statistics (`Mean = 75, SD = 5`). Candidate B scored **1320** on an aptitude test (`Mean = 1100, SD = 110`). Using **Z-Score**, who performed relatively better?',
      ar: 'مرشح A جاب **85** في الإحصاء (`Mean = 75, SD = 5`)، ومرشح B جاب **1320** في اختبار قدرات (`Mean = 1100, SD = 110`). باستخدام **Z-Score**، مين تفوّق نسبياً؟',
    },
    options: [
      { id: 'a', label: 'Both performed identically: both have Z = +2.00 standard deviations above their mean' },
      {
        id: 'b',
        label: 'Candidate B performed better because 1320 > 85',
        whyWrong: {
          en: 'Comparing raw numbers across different scales (100 vs 1600) is an apples-to-oranges mistake.',
          ar: 'مقارنة 1320 بـ 85 مقارنة غلط لأن المقياسين مختلفين تماماً!',
        },
      },
      {
        id: 'c',
        label: 'Candidate A performed better (`Z = +2.5` vs `Z = +1.5`)',
        whyWrong: {
          en: 'Check math: `(85 - 75)/5 = 2.0` and `(1320 - 1100)/110 = 220/110 = 2.0`.',
          ar: 'احسبها تاني: `(85-75)/5 = 2` و `(1320-1100)/110 = 2`.',
        },
      },
      {
        id: 'd',
        label: 'Z-Score cannot compare exams with different maximum scores',
        whyWrong: {
          en: 'Standardizing across different scales is the exact purpose of Z-Scores!',
          ar: 'بالعكس، توحيد المقاييس المختلفة هو السبب الرئيسي لوجود Z-Score.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Compute `z = (x - mean) / s` for each candidate.',
      ar: 'احسب `z = (x - mean) / s` لكل واحد.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Z-score puts completely different scales onto a common unitless SD scale.',
        ar: 'الـ Z-Score بيخليك تقارن درجات من مقاييس مختلفة بعدالة.',
      },
      walkthrough: [
        {
          en: '`z_A = (85 - 75) / 5 = +2.0`; `z_B = (1320 - 1100) / 110 = +2.0`. Both sit at the exact same relative standing (+2 SD).',
          ar: 'الاتنين طلعوا `+2.0 SD` فوق المتوسط بتاعهم — يعني مستواهم النسبي متساوي بالظبط!',
        },
      ],
      takeaway: {
        en: 'Never compare raw metrics across different scales without standardizing via Z-score.',
        ar: 'متقارنش أرقام من مقاييس مختلفة من غير Z-Score.',
      },
    },
  },
  {
    id: 't2-q14',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'An analyst computes `Cov(AdSpend_EGP, Sales_EGP) = 450,000` and claims: *"450,000 proves an ultra-strong relationship!"* When converted to USD, Covariance drops to `180`. What went wrong?',
      ar: 'محلل حسب `Cov(AdSpend_EGP, Sales_EGP) = 450,000` وقالك الرقم الضخم ده يثبت علاقة قوية جداً! ولما حول الفلوس لدولار الرقم بقى `180`! إيه المشكلة؟',
    },
    options: [
      { id: 'a', label: 'Covariance is unit-dependent (not normalized); you must use Pearson Correlation r in [-1, +1] to measure strength' },
      {
        id: 'b',
        label: 'Covariance can only be negative when currencies change',
        whyWrong: {
          en: 'Positive currency scaling keeps the sign positive; only the magnitude explodes or shrinks with unit size.',
          ar: 'تغيير العملة مبيغيرش الإشارة، بس بيغير الحجم لأن الـ Covariance معتمد على الوحدة.',
        },
      },
      {
        id: 'c',
        label: 'Dividing by n - 1 caused the drop from 450,000 to 180',
        whyWrong: {
          en: 'Sample size `n` did not change—the currency unit scale (`EGP` vs `USD`) changed by ~50x squared (`2500x`).',
          ar: 'حجم العينة متغيرش؛ اللي غير الرقم هو مربع فرق العملة!',
        },
      },
      {
        id: 'd',
        label: 'USD values require Spearman rank instead of Covariance',
        whyWrong: {
          en: 'Pearson `r` solves the unit scaling problem directly by dividing by `s_X * s_Y`.',
          ar: 'Pearson `r` بيحل مشكلة الوحدات مباشرة بالقسمة على `s_X * s_Y`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Look at `r = Cov(X, Y) / (s_X * s_Y)`.',
      ar: 'بص على معادلة `Pearson r = Cov(X, Y) / (s_X * s_Y)`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Covariance reveals **direction** (+/-), NOT **strength**. Pearson `r` is dimensionless in `[-1, +1]`.',
        ar: 'الـ Covariance بيوضح الاتجاه بس، أما قوة العلاقة فلازم تقيسها بـ Pearson `r`.',
      },
      walkthrough: [
        {
          en: 'Multiplying both X and Y by 50 (USD -> EGP) multiplies Covariance by `50 * 50 = 2,500`, whereas Pearson `r` cancels units out completely.',
          ar: 'لما بتضرب متغيرين في 50، الـ Covariance بيتضرب في `2500`، لكن `r` بيفضل ثابت في `[-1, +1]`.',
        },
      ],
      takeaway: {
        en: 'Report Pearson `r` (never raw Covariance) to executives when judging relationship strength.',
        ar: 'اعرض Pearson `r` في التقارير مش الـ Covariance الخام.',
      },
    },
  },
  {
    id: 't2-q15',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'edge-case',
    difficulty: 'Tricky',
    prompt: {
      en: 'Two store metrics have **Pearson `r = +0.91`**: monthly ice-cream sales and monthly AC repair tickets. What should an analyst conclude?',
      ar: 'لقينا ارتباط قوي جداً **Pearson `r = +0.91`** بين مبيعات الآيس كريم وأعطال التكييفات الشهرية. المحلل يستنتج إيه؟',
    },
    options: [
      {
        id: 'a',
        label: 'Ice-cream consumption causes air conditioners to break down',
        whyWrong: {
          en: 'Classic correlation != causation fallacy!',
          ar: 'وقعت في فخ Correlation implies Causation!',
        },
      },
      { id: 'b', label: 'Strong positive linear association driven by a Confounding Variable (summer heat), NOT causation' },
      {
        id: 'c',
        label: 'A calculation bug, because unrelated products cannot have r > 0.5',
        whyWrong: {
          en: 'Spurious/confounded correlations frequently exceed 0.90 in time-series data.',
          ar: 'عادي جداً متغيرين غير مرتبطين سببياً يطلع بينهم r > 0.9 بسبب عامل مشترك.',
        },
      },
      {
        id: 'd',
        label: 'Discounting ice cream will reduce AC repair costs',
        whyWrong: {
          en: 'Acting on a non-causal correlation wastes money and fixes nothing.',
          ar: 'أي قرار مبني على سببية وهمية هيضيع فلوس الشركة.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'What third variable rises in July and August alongside both metrics?',
      ar: 'إيه العامل التالت (Confounding Variable) اللي بيزيد في الصيف ويرفع الاتنين؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Correlation measures linear co-movement, never causation; always hunt for confounding variables.',
        ar: 'الارتباط القوي مش معناه سببية؛ دور دايماً على الـ Confounding Variable.',
      },
      walkthrough: [
        {
          en: 'Summer temperature drives both ice-cream demand and AC compressor load simultaneously.',
          ar: 'درجة الحرارة هي السبب الحقيقي ورا الاتنين.',
        },
      ],
      takeaway: {
        en: 'Also remember Pearson `r` only detects linear patterns (`r ~ 0` can still hide a U-shaped curve).',
        ar: 'وافتكر كمان إن Pearson `r` بيقيس الخط المستقيم بس ومبيشوفش العلاقات المنحنية.',
      },
    },
  },
  {
    id: 't2-q16',
    track: 'data-analysis',
    moduleId: 'da-ch3-descriptive',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'Before fitting any predictive ML model or executive KPI dashboard, what is the correct early workflow order in Chapter 3?',
      ar: 'قبل ما تبني أي Predictive Model أو داشبورد في شابتر 3، إيه الترتيب الصح للخطوات الأولية؟',
    },
    options: [
      { id: 'a', label: 'EDA -> Data Preprocessing -> Descriptive Analysis' },
      {
        id: 'b',
        label: 'Predictive Modeling -> Data Preprocessing -> Descriptive Analysis',
        whyWrong: {
          en: 'Training ML on dirty, unexplored data produces garbage-in, garbage-out.',
          ar: 'لو بنيت موديل على داتا مش متفحوصة ولا متنضفة هيطلع نتايج مضللة.',
        },
      },
      {
        id: 'c',
        label: 'Prescriptive Optimization -> EDA -> Descriptive Analysis',
        whyWrong: {
          en: 'Prescriptive is the final stage of analytics, never the first step.',
          ar: 'الـ Prescriptive آخر مرحلة مش الأولى.',
        },
      },
      {
        id: 'd',
        label: 'Skip Descriptive Analysis whenever Power BI visuals look clean',
        whyWrong: {
          en: 'Descriptive stats catch skew, missingness, and scale traps that visuals alone can hide.',
          ar: 'الـ Descriptive يكشف التواء الداتا ومشاكلها قبل العرض.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Explore first, clean second, summarize third.',
      ar: 'استكشف الأول (EDA)، نضف تاني (Preprocessing)، ولخص تالت (Descriptive).',
    },
    modelAnswer: {
      coreConcept: {
        en: 'EDA -> Data Preprocessing -> Descriptive Analysis is the foundation before Modeling/Prescriptive action.',
        ar: 'الاستكشاف ثم التنظيف ثم التحليل الوصفي هو الأساس السليم.',
      },
      walkthrough: [
        {
          en: 'EDA spots nulls/types/outliers, Preprocessing cleans them safely, and Descriptive Analysis summarizes location, spread, and correlation.',
          ar: 'الـ EDA بيكشف العيوب، التنظيف بيعالجها، والـ Descriptive بيلخص الصورة.',
        },
      ],
      takeaway: {
        en: 'Never jump straight to modeling without EDA and Preprocessing.',
        ar: 'أوعى تنط على الموديل قبل EDA والتنظيف.',
      },
    },
  },

  /* ============================================================================
     MODULE 2: CHAPTER 4 - KPIS & STORYTELLING (20 QUESTIONS: t2-q17 .. t2-q36)
     ============================================================================ */
  {
    id: 't2-q17',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'In Chapter 4, Gartner, Oracle, and SAP use different acronyms (`CPM`, `EPM`, `SEM`) for the same discipline that aligns strategy with KPIs. What is the umbrella term?',
      ar: 'في شابتر 4، شركات زي Gartner و Oracle و SAP بتستخدم مسميات مختلفة (`CPM`, `EPM`, `SEM`) لنفس المنظومة اللي بتربط الاستراتيجية بالـ KPIs. إيه الاسم العام؟',
    },
    options: [
      { id: 'a', label: 'BPM (Business Performance Management)' },
      {
        id: 'b',
        label: 'OLTP (Online Transaction Processing)',
        whyWrong: {
          en: 'OLTP is operational transactional databases, not performance management.',
          ar: 'OLTP ده قواعد بيانات العمليات اليومية مش إدارة الأداء.',
        },
      },
      {
        id: 'c',
        label: 'ETL (Extract, Transform, Load)',
        whyWrong: {
          en: 'ETL is data engineering movement/cleaning, not the strategic KPI management discipline.',
          ar: 'ETL ده نقل وتنظيف الداتا مش منظومة إدارة الأداء.',
        },
      },
      {
        id: 'd',
        label: 'RLS (Row-Level Security)',
        whyWrong: {
          en: 'RLS is Power BI access control.',
          ar: 'RLS ده صلاحيات أمان الداتا في Power BI.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Business Performance Management = BPM.',
      ar: 'اختصار Business Performance Management.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'BPM (also called CPM by Gartner, EPM by Oracle, SEM by SAP) turns strategic goals into measurable KPIs.',
        ar: 'BPM هي المظلة اللي بتضم CPM و EPM و SEM لقياس تنفيذ الاستراتيجية.',
      },
      walkthrough: [
        {
          en: 'KPIs sit inside BPM to track whether operations are moving toward strategic targets.',
          ar: 'الـ KPIs هي العدادات اللي جوه منظومة الـ BPM.',
        },
      ],
      takeaway: {
        en: 'Every KPI must link to a BPM strategic objective—not exist just for decoration.',
        ar: 'كل KPI لازم يخدم هدف استراتيجي واضح.',
      },
    },
  },
  {
    id: 't2-q18',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'storytelling',
    difficulty: 'Core',
    prompt: {
      en: 'A fleet supervisor reports: *"Our vans consumed 5,000 liters of fuel this month."* Why does Chapter 4 reject this as a KPI, and what turns it into a real KPI?',
      ar: 'مشرف أسطول قال: *"عربياتنا استهلكت 5,000 لتر بنزين الشهر ده."* ليه شابتر 4 بيرفض الجملة دي كـ KPI، وإزاي نحولها لـ KPI حقيقي؟',
    },
    options: [
      {
        id: 'a',
        label: 'It is already a KPI because 5,000 is an exact integer',
        whyWrong: {
          en: 'Exact raw counts without denominator or baseline tell management nothing about efficiency.',
          ar: 'الرقم الخام الدقيق من غير مقام ومقارنة ملهوش معنى إداري!',
        },
      },
      { id: 'b', label: '5,000L is raw data; normalizing per km and comparing vs. last month ("15% increase in fuel/km MoM") makes it an actionable KPI' },
      {
        id: 'c',
        label: 'Converting 5,000 liters into gallons makes it a KPI',
        whyWrong: {
          en: 'Changing units still leaves an unnormalized raw total.',
          ar: 'تغيير الوحدة لجالون لسه رقم خام أعمى.',
        },
      },
      {
        id: 'd',
        label: 'Multiplying 5,000 liters by 100 makes it a percentage KPI',
        whyWrong: {
          en: 'A percentage requires `(Part / Whole) * 100`.',
          ar: 'النسبة المئوية لازم بسط على مقام!',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Normalize by distance (`per km`) and add a comparison baseline (`vs. last month`).',
      ar: 'اقسم على المسافة (`per km`) وقارن بالشهر اللي فات!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'KPIs are **rates, ratios, averages, or percentages** with context—never isolated raw totals.',
        ar: 'الـ KPI الحقيقي لازم يكون Rate أو Ratio أو Average أو Percentage مربوط بمقارنة وهدف.',
      },
      walkthrough: [
        {
          en: 'If distance doubled, 5,000L might actually be great efficiency; only `liters per km vs. baseline` reveals whether engines or routes are wasting fuel.',
          ar: 'لو المسافة اتضاعفت فالـ 5000 لتر ممتازين؛ لكن `لتر/كم مقارنة بالشهر الماضي (+15%)` هو اللي بيكشف الخلل.',
        },
      ],
      takeaway: {
        en: 'Never put raw unnormalized counts on an executive KPI card without context.',
        ar: 'متعرضش رقم خام لوحده على كارت الـ KPI.',
      },
    },
  },
  {
    id: 't2-q19',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Match the three mathematical KPI forms: (1) `Cart Completion = 62%`, (2) `50 orders processed per hour`, (3) `CLV : CAC = 3 : 1`.',
      ar: 'صنّف الـ 3 مؤشرات دول: (1) `اكتمال السلة = 62%`، (2) `50 أوردر في الساعة`، (3) `CLV : CAC = 3 : 1`.',
    },
    options: [
      { id: 'a', label: '(1) Percentage, (2) Rate, (3) Ratio' },
      {
        id: 'b',
        label: '(1) Rate, (2) Ratio, (3) Percentage',
        whyWrong: {
          en: 'Percentages measure part-of-whole (`* 100`); Rates measure events per unit/time (`orders/hour`); Ratios compare `A : B`.',
          ar: 'الـ Percentage جزء من كل، الـ Rate أحداث بالنسبة لوقت/وحدة، والـ Ratio مقارنة بين كميتين.',
        },
      },
      {
        id: 'c',
        label: '(1) Ratio, (2) Percentage, (3) Rate',
        whyWrong: {
          en: '`orders per hour` is a speed/intensity Rate, not a percentage.',
          ar: 'أوردر في الساعة ده Rate مش Percentage.',
        },
      },
      {
        id: 'd',
        label: 'All three are Raw Counts',
        whyWrong: {
          en: 'All three have denominators—none is a raw count.',
          ar: 'التلاتة فيهم مقام، فالتلاتة KPIs مش أرقام خام.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Percentage = part/whole; Rate = per time/unit; Ratio = `A : B`.',
      ar: 'النسبة المئوية جزء من كل، المعدل بالنسبة للزمن، والـ Ratio `A : B`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Percentage (proportion), Rate (speed/intensity per unit), Ratio (structural balance).',
        ar: 'فهم الفرق بين الـ 3 أشكال بيمنع الخلط في تفسير التقارير.',
      },
      walkthrough: [
        {
          en: '62% is part of initiated carts; 50/hr is throughput speed; 3:1 compares lifetime value against acquisition cost.',
          ar: '62% نسبة من السلات، 50/ساعة سرعة تشغيل، و 3:1 توازن العائد قصاد التكلفة.',
        },
      ],
      takeaway: {
        en: 'Pick the right form for the business question: share (%), speed (rate), or balance (ratio).',
        ar: 'اختار الشكل الرياضي المناسب لسؤال البيزنس.',
      },
    },
  },
  {
    id: 't2-q20',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'On your e-commerce site, **% Zero Result Searches = 2%**, while **% Zero Yield Searches = 44%**. What is the true root cause?',
      ar: 'على متجر إلكتروني، **% Zero Result Searches = 2%** بس، لكن **% Zero Yield Searches = 44%**! إيه السبب الحقيقي للمشكلة؟',
    },
    options: [
      {
        id: 'a',
        label: 'Severe out-of-stock inventory shortages across the warehouse',
        whyWrong: {
          en: 'Inventory shortages cause *Zero Result* searches (only 2% here), not Zero Yield!',
          ar: 'نقص البضاعة يرفع Zero Result، لكن هنا النتايج ظهرت فعلاً (44% Zero Yield)!',
        },
      },
      { id: 'b', label: 'Search results ARE showing up, but poor relevance ranking, unattractive cards, or high prices stop users from clicking (0 clicks)' },
      {
        id: 'c',
        label: 'Customers are misspelling every brand name',
        whyWrong: {
          en: 'Unhandled typos cause Zero Result searches (0 items returned), not Zero Yield.',
          ar: 'الأخطاء الإملائية بترجع صفر نتايج (Zero Result).',
        },
      },
      {
        id: 'd',
        label: 'The checkout payment gateway is down',
        whyWrong: {
          en: 'Zero Yield happens at the search-results page before any product or cart click.',
          ar: 'ده بيحصل في صفحة نتايج البحث قبل ما العميل يفتح منتج أو سلة أصلاً.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Zero Result = 0 products shown. Zero Yield = products shown, **0 clicks**.',
      ar: 'Zero Result = مفيش نتايج. Zero Yield = ظهرت نتايج بس العميل مضغطش على ولا منتج!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Zero Result = catalog/synonym/typo gap; Zero Yield = ranking relevance, pricing, or presentation failure.',
        ar: 'فرق تشخيصي خطير: Zero Yield معناه إن محرك البحث عرض حاجات مش مقنعة أو غالية أو ترتيبها غلط.',
      },
      walkthrough: [
        {
          en: 'Buying more inventory wastes cash when Zero Result is 2%. Fix search ranking and product card relevance on top Zero-Yield terms.',
          ar: 'شراء بضاعة جديدة هنا تضييع فلوس — لازم تصلح ترتيب البحث والأسعار.',
        },
      ],
      takeaway: {
        en: 'Always separate Zero-Result from Zero-Yield before blaming inventory.',
        ar: 'افصل Zero-Result عن Zero-Yield قبل ما تتهم المخزن.',
      },
    },
  },
  {
    id: 't2-q21',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'In Web Analytics, why can **Order Conversion Rate** (`Orders / Visitors`) jump sharply while **Buyer Conversion Rate** (`Unique Buyers / Unique Visitors`) stays flat?',
      ar: 'في مؤشرات الويب، ليه ممكن **Order Conversion Rate** ينط لفوق بينما **Buyer Conversion Rate** يفضل ثابت؟',
    },
    options: [
      { id: 'a', label: 'Existing repeat buyers are placing multiple orders, inflating Orders without growing the unique buyer base' },
      {
        id: 'b',
        label: 'Unique Visitors must be larger than Total Visits',
        whyWrong: {
          en: 'One visitor can make multiple visits, so `Total Visits >= Unique Visitors`.',
          ar: 'عدد الزيارات دايماً أكبر من أو يساوي عدد الزوار الفريدين.',
        },
      },
      {
        id: 'c',
        label: 'Cart Abandonment Rate reached 100%',
        whyWrong: {
          en: '100% cart abandonment means 0 orders, which crashes Order Conversion Rate.',
          ar: '100% هجر سلة معناه صفر أوردرات!',
        },
      },
      {
        id: 'd',
        label: 'Zero-Result searches doubled',
        whyWrong: {
          en: 'More failed searches hurt conversion rather than raising Order CR.',
          ar: 'فشل البحث بيقلل الأوردرات مش بيزودها.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'One loyal customer placing 6 orders counts 6x in Orders, 1x in Unique Buyers.',
      ar: 'عميل واحد اشترى 6 مرات يتعد 6 في الأوردرات، و 1 بس في المشترين الفريدين!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Order CR measures transaction volume per visitor; Buyer CR measures breadth of unique customer penetration.',
        ar: 'لازم تتابع المؤشرين مع بعض عشان تعرف النمو جاي من عملاء جدد ولا تكرار شراء من نفس الناس.',
      },
      walkthrough: [
        {
          en: 'If a few wholesale/repeat buyers place frequent orders, Order CR rises while customer base breadth stagnates.',
          ar: 'تكرار الشراء بيرفع Order CR من غير ما يوسع قاعدة العملاء.',
        },
      ],
      takeaway: {
        en: 'Use both Order CR and Buyer CR to avoid mistaking repeat volume for new buyer reach.',
        ar: 'استخدم المؤشرين سوا عشان متفتكرش تكرار الشراء توسع في العملاء.',
      },
    },
  },
  {
    id: 't2-q22',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'A store records **Gross Sales Revenue (GSR) = 500,000 EGP**, **Returns = 40,000 EGP**, **Discounts = 30,000 EGP**, and **Allowances = 10,000 EGP**. What is **Net Sales Revenue (NSR)**?',
      ar: 'متجر حقق `GSR = 500,000` جنيه، ومرتجعات `40,000`، وخصومات `30,000`، ومسموحات `10,000`. إيه صافي المبيعات **NSR**؟',
    },
    options: [
      { id: 'a', label: '420,000 EGP' },
      {
        id: 'b',
        label: '460,000 EGP',
        whyWrong: {
          en: 'You subtracted Returns only and forgot Discounts (30k) and Allowances (10k).',
          ar: 'طرحت المرتجعات بس ونسيت الخصومات والمسموحات!',
        },
      },
      {
        id: 'c',
        label: '500,000 EGP',
        whyWrong: {
          en: '500,000 is Gross Sales (GSR), not Net Sales (NSR).',
          ar: '500,000 ده الإجمالي (GSR) مش الصافي!',
        },
      },
      {
        id: 'd',
        label: '430,000 EGP',
        whyWrong: {
          en: 'Check math: `500,000 - (40,000 + 30,000 + 10,000) = 420,000`.',
          ar: 'احسب تاني: `500 - 40 - 30 - 10 = 420`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`NSR = GSR - Returns - Discounts - Allowances`.',
      ar: 'اطرح المرتجعات والخصومات والمسموحات من الـ GSR.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`NSR = GSR - Returns - Discounts - Allowances`.',
        ar: 'صافي المبيعات هو اللي بيدخل الشركة فعلاً بعد خصم التلات بنود.',
      },
      walkthrough: [
        {
          en: '`500,000 - 40,000 - 30,000 - 10,000 = 420,000 EGP`.',
          ar: '500 ألف ناقص 80 ألف = 420,000 جنيه.',
        },
      ],
      takeaway: {
        en: 'Never celebrate GSR growth without checking Returns and Discounts.',
        ar: 'أوعى تفرح بالـ GSR قبل ما تشيك على المرتجعات والخصومات.',
      },
    },
  },
  {
    id: 't2-q23',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'Retail `NSR = 120,000 EGP` across `400 Transactions`, with `1,200 Units Sold`. Compute **UPT**, **AP**, and **ATV** (`ATV = UPT * AP`).',
      ar: 'في التجزئة: `NSR = 120,000` جنيه على `400` فاتورة، وإجمالي القطع المباعة `1,200` قطعة. احسب **UPT** و **AP** و **ATV**.',
    },
    options: [
      { id: 'a', label: 'UPT = 3.0 units/tx, AP = 100 EGP/unit, ATV = 300 EGP/tx' },
      {
        id: 'b',
        label: 'UPT = 0.33, AP = 300 EGP, ATV = 100 EGP',
        whyWrong: {
          en: 'You inverted UPT (`Tx/Units` instead of `Units/Tx`) and swapped AP with ATV.',
          ar: 'عكست الـ UPT وبدلت AP مكان ATV.',
        },
      },
      {
        id: 'c',
        label: 'UPT = 3.0, AP = 300 EGP, ATV = 900 EGP',
        whyWrong: {
          en: '`AP = NSR / Units = 120,000 / 1,200 = 100`, not 300.',
          ar: 'متوسط سعر القطعة `120,000 / 1,200 = 100` مش 300.',
        },
      },
      {
        id: 'd',
        label: 'UPT = 4.0, AP = 75 EGP, ATV = 300 EGP',
        whyWrong: {
          en: '`1,200 / 400 = 3.0` units per transaction, not 4.0.',
          ar: '`1200 / 400 = 3` قطع في الفاتورة مش 4.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`UPT = Units/Tx`, `AP = NSR/Units`, `ATV = NSR/Tx = UPT * AP`.',
      ar: '`UPT = القطع/الفواتير`، `AP = الصافي/القطع`، و `ATV = UPT * AP`.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`NSR = ATV * Tx` and `ATV = UPT * AP` form the Retail Revenue Decomposition Tree.',
        ar: 'شجرة تفكيك التجزئة بتقولك الزيادة في الفاتورة جاية من عدد القطع (UPT) ولا سعر القطعة (AP).',
      },
      walkthrough: [
        {
          en: '`UPT = 1200/400 = 3`, `AP = 120,000/1200 = 100`, `ATV = 3 * 100 = 300 EGP`.',
          ar: '`3 * 100 = 300` جنيه لكل فاتورة.',
        },
      ],
      takeaway: {
        en: 'Use `ATV = UPT * AP` to separate cross-selling gains from price inflation.',
        ar: 'فكك الـ ATV عشان تعرف هل البيع زاد بالـ Cross-selling ولا بغلاء الأسعار.',
      },
    },
  },
  {
    id: 't2-q24',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'A company starts Q1 with **500 customers**, acquires **200 new customers**, and ends Q1 with **550 customers**. What is the true **Customer Retention Rate (CRR)** and **Churn Rate (CCR)**?',
      ar: 'شركة بدأت الربع الأول بـ **500 عميل**، وجابت **200 عميل جديد**، وقفلت الربع بـ **550 عميل**. إيه معدل الاحتفاظ الحقيقي **CRR** ومعدل التسرب **CCR**؟',
    },
    options: [
      {
        id: 'a',
        label: 'CRR = 110%, CCR = -10% (net growth)',
        whyWrong: {
          en: 'Retention CANNOT exceed 100%! You forgot to subtract the 200 new acquisitions from ending customers.',
          ar: 'مستحيل نسبة الاحتفاظ تبقى 110%! نسيت تطرح الـ 200 عميل الجديد!',
        },
      },
      { id: 'b', label: 'CRR = 70%, CCR = 30% (150 existing customers churned!)' },
      {
        id: 'c',
        label: 'CRR = 90%, CCR = 10%',
        whyWrong: {
          en: 'Check formula: `((550 - 200) / 500) * 100 = 350 / 500 = 70%`.',
          ar: 'راجع الحساب: `((550 - 200) / 500) * 100 = 70%`.',
        },
      },
      {
        id: 'd',
        label: 'CRR = 40%, CCR = 60%',
        whyWrong: {
          en: '200/500 is new acquisition ratio, not retained existing customers.',
          ar: '200/500 ده نسبة الجدد مش المحتفظ بيهم.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: '`CRR = ((End - New) / Start) * 100`, and `CRR + CCR = 100%`.',
      ar: '`CRR = ((النهاية - الجدد) / البداية) * 100` ودايماً `CRR + CCR = 100%`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Always subtract New Customers before dividing by Start Customers so acquisitions do not hide churn.',
        ar: 'طرح العملاء الجدد بيكشف لو في تسرب خطير في العملاء القدام.',
      },
      walkthrough: [
        {
          en: 'Retained existing = `550 - 200 = 350`. `CRR = 350 / 500 = 70%`. Lost = `500 - 350 = 150` -> `CCR = 30%`.',
          ar: 'اتبقى من القدام 350 من أصل 500 (70%)، وخسرنا 150 عميل (30%).',
        },
      ],
      takeaway: {
        en: 'Never let new-customer acquisition mask a leaking retention bucket.',
        ar: 'متخليش الإعلانات تداري هروب عملائك القدام.',
      },
    },
  },
  {
    id: 't2-q25',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Average Purchase Value = **400 EGP**, Purchase Frequency = **3 times/year**, and Average Customer Lifespan = **4 years**. What is **CLV**?',
      ar: 'متوسط الفاتورة = **400 جنيه**، تكرار الشراء = **3 مرات في السنة**، وعمر العميل = **4 سنين**. قيمة **CLV** كام؟',
    },
    options: [
      { id: 'a', label: '4,800 EGP' },
      {
        id: 'b',
        label: '1,200 EGP',
        whyWrong: {
          en: '1,200 EGP is only 1 year of value (`400 * 3`), missing the 4-year lifespan.',
          ar: '1,200 دي قيمة سنة واحدة بس؛ نسيت تضرب في 4 سنين.',
        },
      },
      {
        id: 'c',
        label: '1,600 EGP',
        whyWrong: {
          en: '`400 * 4` skips purchase frequency (3x/year).',
          ar: 'نسيت تكرار الشراء (3 مرات في السنة).',
        },
      },
      {
        id: 'd',
        label: '300 EGP',
        whyWrong: {
          en: 'CLV multiplies the three components; it does not divide.',
          ar: 'الـ CLV بيضرب التلاتة في بعض مش بيقسم.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`CLV = APV * Frequency * Lifespan`.',
      ar: 'اضرب التلات أرقام في بعض.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`CLV = Average Purchase Value * Purchase Frequency * Customer Lifespan`.',
        ar: 'CLV بيحسب إجمالي القيمة المتوقعة من العميل طول فترة علاقته بالشركة.',
      },
      walkthrough: [
        {
          en: '`400 * 3 * 4 = 4,800 EGP`. Compare this against CAC (aiming for `CLV : CAC >= 3:1`).',
          ar: '`400 * 3 * 4 = 4,800` جنيه، ولازم نقارنها بـ CAC.',
        },
      ],
      takeaway: {
        en: 'Always judge CAC alongside CLV rather than acquisition cost in isolation.',
        ar: 'قيم تكلفة الاستحواذ CAC مقارنة بالـ CLV.',
      },
    },
  },
  {
    id: 't2-q26',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'Beginning Inventory = **100k**, Purchases = **500k**, Ending Inventory = **120k**. What are **COGS** and **Stock Turnover (ST)**?',
      ar: 'مخزون أول المدة = **100 ألف**، المشتريات = **500 ألف**، مخزون آخر المدة = **120 ألف**. احسب **COGS** و **Stock Turnover (ST)**؟',
    },
    options: [
      { id: 'a', label: 'COGS = 480k; Avg Inventory = 110k; Stock Turnover = 4.36x' },
      {
        id: 'b',
        label: 'COGS = 620k; Stock Turnover = 5.64x',
        whyWrong: {
          en: 'Ending Inventory must be *subtracted* (`Beg + Purchases - End`), not added.',
          ar: 'مخزون آخر المدة بيتطرح مش بيتجمع!',
        },
      },
      {
        id: 'c',
        label: 'COGS = 480k; Stock Turnover = 4.0x (dividing by Ending Inventory)',
        whyWrong: {
          en: 'Stock Turnover divides `COGS` by **Average Inventory** (`(100k + 120k)/2 = 110k`), not Ending Inventory alone.',
          ar: 'دوران المخزون بيقسم على متوسط المخزون `(100 + 120)/2 = 110` مش آخر المدة لوحده.',
        },
      },
      {
        id: 'd',
        label: 'COGS = 400k; Stock Turnover = 3.64x',
        whyWrong: {
          en: '`100k + 500k - 120k = 480k`, not 400k.',
          ar: '`100 + 500 - 120 = 480` مش 400.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`COGS = Beg + Purchases - End`; `Avg Inv = (Beg + End) / 2`.',
      ar: '`COGS = أول + مشتريات - آخر`، وقسم على متوسط المخزون.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`ST = COGS / Average Inventory` tracks how many times inventory sells through per period.',
        ar: 'معدل دوران المخزون بيقيس البضاعة بتتلف وتتباع كام مرة في السنة.',
      },
      walkthrough: [
        {
          en: '`COGS = 100 + 500 - 120 = 480k`; `Avg Inv = (100 + 120)/2 = 110k`; `ST = 480 / 110 = 4.36x`.',
          ar: '`480 / 110 = 4.36` مرة.',
        },
      ],
      takeaway: {
        en: 'Low ST flags dead/overstocked cash; excessively high ST means watch Out-of-Stock Rate (OSR).',
        ar: 'انخفاض ST معناه بضاعة راكدة، وارتفاعه أوي معناه راقب نفاذ المخزون (OSR).',
      },
    },
  },
  {
    id: 't2-q27',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'A seasonal fashion line received **1,000 jackets** and sold **850 jackets** in 6 weeks (`85%`), while popular sizes hit **18% Out-of-Stock Rate (OSR)**. Which KPI is the `85%`?',
      ar: 'كولكشن شتوي استلم **1,000 جاكيت** وباع **850 جاكيت** في 6 أسابيع (`85%`)، والمقاسات المطلوبة حصل فيها عجز `OSR = 18%`. النسبة `85%` دي اسمها إيه؟',
    },
    options: [
      { id: 'a', label: 'Sell-Through Rate (STR = Units Sold / Units Received * 100)' },
      {
        id: 'b',
        label: 'Stock Turnover (ST)',
        whyWrong: {
          en: 'Stock Turnover is `COGS / Avg Inventory`, expressed as a multiple (e.g. 4.3x), not Units Sold / Received %.',
          ar: 'الـ ST بيقسم COGS على متوسط المخزون، مش القطع المباعة على المستلمة.',
        },
      },
      {
        id: 'c',
        label: 'Cart Completion Rate',
        whyWrong: {
          en: 'Cart Completion is an online checkout funnel KPI.',
          ar: 'ده مؤشر خاص بسلة الشراء أونلاين.',
        },
      },
      {
        id: 'd',
        label: 'Customer Churn Rate (CCR)',
        whyWrong: {
          en: 'CCR tracks lost customers, not inventory movement.',
          ar: 'CCR خاص بهروب العملاء مش المخزون.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Compare **Units Sold** against **Units Received** from suppliers.',
      ar: 'مقارنة الوحدات المباعة بالوحدات المستلمة من المورد.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`STR = (Units Sold / Units Received) * 100` measures seasonal sell-through speed.',
        ar: 'الـ Sell-Through Rate بيقيس سرعة تصريف البضاعة المستلمة.',
      },
      walkthrough: [
        {
          en: 'Pairing `STR = 85%` with `OSR = 18%` shows strong demand—and signals that popular sizes need faster replenishment next season.',
          ar: 'تصريف 85% مع عجز 18% معناه إن الطلب قوي والمقاسات الأساسية خلصت بدري.',
        },
      ],
      takeaway: {
        en: 'Always monitor STR alongside OSR so fast sell-through does not cause missed sales.',
        ar: 'راقب STR مع OSR عشان متخسرش مبيعات بسبب نفاذ المقاسات.',
      },
    },
  },
  {
    id: 't2-q28',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'Online shoppers add items to **2,000 carts**, yet only **500 orders** complete (`CAR = 75%`). Meanwhile **Bounce Rate** on product pages is low (`22%`). Where is the leak?',
      ar: 'العملاء فتحوا **2,000 سلة شراء**، بس **500 أوردر** بس اكتملوا (`CAR = 75%`)! وفي نفس الوقت الـ **Bounce Rate** قليل (`22%`). التسرب فين؟',
    },
    options: [
      {
        id: 'a',
        label: 'Ads are bringing completely irrelevant traffic to the landing page',
        whyWrong: {
          en: 'Low Bounce Rate (22%) and 2,000 carts prove visitors ARE interested in the products!',
          ar: 'انخفاض Bounce Rate وفتح 2000 سلة يثبت إن الإعلانات والمنتجات عاجبة الناس!',
        },
      },
      { id: 'b', label: 'Checkout friction (surprise shipping fees, forced account signup, or broken payment methods)' },
      {
        id: 'c',
        label: 'Zero-Result searches on the homepage',
        whyWrong: {
          en: 'Shoppers already found items and added them to carts.',
          ar: 'العملاء لقوا المنتجات وحطوها في السلة خلاص!',
        },
      },
      {
        id: 'd',
        label: 'Stock Turnover is too high',
        whyWrong: {
          en: 'Inventory turnover does not explain 75% abandonment inside checkout.',
          ar: 'دوران المخزون مش سبب هروب 75% عند الدفع.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'High `CAR` (`((Created - Completed) / Created) * 100`) points straight to checkout UX/cost.',
      ar: 'ارتفاع Cart Abandonment Rate معناه صدمة أو مشكلة في خطوة الدفع والشحن.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'High Cart Abandonment Rate (`75%`) with healthy engagement flags checkout friction.',
        ar: 'لما العميل يحط المنتج في السلة ويهرب عند الدفع، راجع مصاريف الشحن أو طرق الدفع.',
      },
      walkthrough: [
        {
          en: 'Investigate shipping surprises, OTP/card gateway failures, or mandatory registration walls.',
          ar: 'افحص تكلفة الشحن المفاجئة أو فشل بوابة الدفع أو إجبار العميل يعمل حساب.',
        },
      ],
      takeaway: {
        en: 'Match funnel stage KPIs to exact interventions: Bounce = landing/traffic; CAR = checkout.',
        ar: 'كل مرحلة في الـ Funnel ليها تشخيصها: Bounce للصفحة، و CAR للدفع.',
      },
    },
  },
  {
    id: 't2-q29',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'Marketing spent **80,000 EGP** + Sales team spent **40,000 EGP** in Q2, acquiring **300 new customers** (plus 900 repeat orders from old customers). What is **CAC**?',
      ar: 'التسويق صرف **80,000 جنيه** والمبيعات صرفت **40,000 جنيه**، وجابوا **300 عميل جديد** (بالإضافة لـ 900 أوردر من عملاء قدام). إيه قيمة **CAC**؟',
    },
    options: [
      { id: 'a', label: '400 EGP ((80,000 + 40,000) / 300 new customers)' },
      {
        id: 'b',
        label: '100 EGP (dividing by all 1,200 orders)',
        whyWrong: {
          en: 'Dividing acquisition cost by repeat orders artificially understates CAC!',
          ar: 'قسمة تكلفة الاستحواذ على أوردرات العملاء القدام خطأ كبير بيقلل CAC وهمياً!',
        },
      },
      {
        id: 'c',
        label: '267 EGP (ignoring Sales team cost)',
        whyWrong: {
          en: 'CAC formula includes **Marketing + Sales Costs**.',
          ar: 'معادلة CAC بتجمع تكاليف التسويق والمبيعات سوا.',
        },
      },
      {
        id: 'd',
        label: '133 EGP',
        whyWrong: {
          en: 'Do not divide by the 900 repeat orders.',
          ar: 'بنقسم على العملاء الجدد (300) بس.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`CAC = (Marketing + Sales Costs) / New Customers Acquired`.',
      ar: '`CAC = (تكاليف التسويق + المبيعات) / العملاء الجدد فقط`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Include both Marketing and Sales costs, and divide strictly by **New Customers**.',
        ar: 'اجمع تكلفة التسويق والمبيعات واقسم على العملاء الجدد بس.',
      },
      walkthrough: [
        {
          en: '`(80,000 + 40,000) / 300 = 400 EGP per new customer`. Compare vs. CLV!',
          ar: '`120,000 / 300 = 400` جنيه تكلفة استحواذ العميل الواحد.',
        },
      ],
      takeaway: {
        en: 'Never dilute CAC with repeat buyers.',
        ar: 'أوعى تحط العملاء القدام في مقام الـ CAC.',
      },
    },
  },
  {
    id: 't2-q30',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'A marketing slide reports **MROI = 900%** on a 50k EGP campaign using total company revenue (500k EGP), even though **350k** came from organic orders (`campaign_id = BLANK`). What is wrong?',
      ar: 'تقرير تسويق كاتب `MROI = 900%` على حملة بـ 50 ألف باستخدام إيراد الشركة كله (500 ألف)، رغم إن **350 ألف** كانوا أوردرات أورجانيك (`campaign_id = BLANK`)! إيه الغلط؟',
    },
    options: [
      { id: 'a', label: 'Mixing organic revenue into campaign attribution; you must isolate `NOT ISBLANK(campaign_id)` and net out COGS/margin' },
      {
        id: 'b',
        label: 'MROI should never subtract Marketing Cost in the numerator',
        whyWrong: {
          en: 'MROI subtracts Marketing Cost: `(Attributed Return - Cost) / Cost * 100`.',
          ar: 'معادلة MROI لازم تطرح تكلفة التسويق في البسط.',
        },
      },
      {
        id: 'c',
        label: 'Organic orders always have higher CAC than paid orders',
        whyWrong: {
          en: 'Organic traffic has near-zero paid ad spend, which is why lumping it in inflates paid ROAS/MROI.',
          ar: 'الأورجانيك ملهوش صرف إعلاني مباشر، وعشان كده خلطه بينفخ عائد الحملة.',
        },
      },
      {
        id: 'd',
        label: 'MROI should divide by Units Sold instead of Marketing Cost',
        whyWrong: {
          en: 'Marketing ROI always divides net return by Marketing Cost.',
          ar: 'عائد التسويق بيتقسم دايماً على تكلفة التسويق.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Only `500k - 350k = 150k` revenue came from the campaign—and remember Gross Margin vs. top-line revenue!',
      ar: 'اللي جه من الحملة 150 ألف بس مش 500 ألف — وكمان احسب على هامش الربح!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Filter `NOT ISBLANK(campaign_id)` for attribution and evaluate MROI on Gross Margin minus Marketing Cost.',
        ar: 'افصل مبيعات الحملة بـ `NOT ISBLANK(campaign_id)` واحسب العائد الحقيقي على هامش الربح.',
      },
      walkthrough: [
        {
          en: 'Attributing organic sales to paid ads creates a mirage that makes unprofitable campaigns look like winners.',
          ar: 'خلط الأورجانيك بيخليك تصرف فلوس في حملات خسرانة وإنت فاكرها بتكسب!',
        },
      ],
      takeaway: {
        en: 'Never report campaign ROAS/MROI without verifying `campaign_id` attribution.',
        ar: 'اتأكد من فلتر الحملة دايماً قبل إعلان الـ ROAS أو MROI.',
      },
    },
  },
  {
    id: 't2-q31',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'storytelling',
    difficulty: 'Core',
    prompt: {
      en: 'Which audience in the 3-Key-Questions framework needs a **1-page headline KPI + exception view** rather than granular 20-column audit tables?',
      ar: 'في إطار الأسئلة الـ 3 قبل تصميم الداشبورد، أنهي مستخدم محتاج **صفحة واحدة فيها أهم الـ KPIs والاستثناءات** بدل جداول من 20 عمود؟',
    },
    options: [
      { id: 'a', label: 'Executives (CEO / VP)' },
      {
        id: 'b',
        label: 'Data Analysts',
        whyWrong: {
          en: 'Analysts need granular tables, distributions, and ad-hoc slicing.',
          ar: 'المحللين هما اللي بيحتاجوا الجداول التفصيلية والـ Slicing العميق.',
        },
      },
      {
        id: 'c',
        label: 'Database Administrators (DBAs)',
        whyWrong: {
          en: 'DBAs monitor server/query health, not executive business KPIs.',
          ar: 'الـ DBA بيهتم بأداء السيرفر وقواعد البيانات.',
        },
      },
      {
        id: 'd',
        label: 'Power Query ETL Engineers',
        whyWrong: {
          en: 'ETL engineers inspect row-level schemas and profiling anomalies.',
          ar: 'مهندس الـ ETL بيفحص جودة الأعمدة في Power Query.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Executives have 30 seconds to spot health and exceptions.',
      ar: 'القيادات العليا (Executives) عايزين الخلاصة والقرار في ثواني.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Executives = headline KPIs & exceptions; Managers = department comparisons & drilldowns; Analysts = granular detail.',
        ar: 'كل جمهور ليه مستوى تفاصيل: التنفيذي (ملخص وقرار)، المدير (مقارنات وسبب)، المحلل (تفاصيل).',
      },
      walkthrough: [
        {
          en: 'Putting an analyst matrix in front of a CEO violates visual hierarchy and causes decision fatigue.',
          ar: 'عرض جدول ضخم قدام الـ CEO بيشتته ويضيع القصة.',
        },
      ],
      takeaway: {
        en: 'Design Page 1 for Executives, and push deep tables into Drillthrough or Analyst pages.',
        ar: 'صفحة 1 للتنفيذيين، والتفاصيل تروح Drillthrough.',
      },
    },
  },
  {
    id: 't2-q32',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'An analyst computes `Mean of Store Profit Margins` across 15 Lotus branches using `AVERAGE(Margins)` (`(40% + 10%) / 2 = 25%`), even though Store 1 did `10M EGP` at 10% margin and Store 2 did `100k EGP` at 40% margin. Why is 25% wrong?',
      ar: 'محلل حسب متوسط هامش ربح الفروع بـ `AVERAGE` (`(40% + 10%) / 2 = 25%`) رغم إن فرع 1 باع بـ `10 مليون` بهامش 10% وفرع 2 باع بـ `100 ألف` بهامش 40%! ليه الـ 25% غلط؟',
    },
    options: [
      { id: 'a', label: 'Averaging pre-computed percentages ignores volume weights; true margin is SUM(Profit) / SUM(Revenue) (~10.3%)' },
      {
        id: 'b',
        label: 'Because percentages should be multiplied instead of averaged',
        whyWrong: {
          en: 'Multiplying margins has no financial meaning.',
          ar: 'ضرب النسب في بعض ملهوش معنى مالي.',
        },
      },
      {
        id: 'c',
        label: 'Because `MEDIAN` of two numbers is always different from `AVERAGE`',
        whyWrong: {
          en: 'For 2 numbers, Median equals Mean (both 25%); both fail without revenue weighting!',
          ar: 'لرقمين بس، الـ Median بيساوي الـ Mean (25%) والاتنين غلط لأنهم مهملين حجم المبيعات!',
        },
      },
      {
        id: 'd',
        label: 'Because Store 2 should be deleted as an outlier',
        whyWrong: {
          en: 'Store 2 is a valid boutique branch; it simply needs proper weighted division.',
          ar: 'فرع 2 طبيعي، المشكلة في طريقة حساب النسبة.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Never average percentages/ratios—recompute from the underlying sums!',
      ar: 'قاعدة ذهبية: عمرك ما تاخد `AVERAGE` لنسبة أو Rate — اجمع البسط على المقام!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Ratios are non-additive: always compute `DIVIDE(SUM(Profit), SUM(Revenue))`, never `AVERAGE(Margin%)`.',
        ar: 'متوسط النسب خدعة؛ احسب إجمالي الربح على إجمالي المبيعات.',
      },
      walkthrough: [
        {
          en: 'Total Profit = `1,000k + 40k = 1,040k` on `10,100k` revenue -> `10.3%`, NOT `25%`!',
          ar: 'الربح الفعلي 10.3% مش 25%!',
        },
      ],
      takeaway: {
        en: 'Always sum numerators and denominators separately before dividing.',
        ar: 'اجمع البسط لوحده والمقام لوحده وبعدين اقسم بـ DIVIDE.',
      },
    },
  },
  {
    id: 't2-q33',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'An operations team logs **100,000 total demand checks** in a month, and **7,500** cannot be fulfilled because shelves are empty. Which Inventory KPI equals **7.5%**?',
      ar: 'فريق المبيعات سجل **100,000 طلب فحص مخزون** في الشهر، ومنهم **7,500** متنفذوش لأن الرف فاضي. أنهي مؤشر مخزون بيساوي **7.5%**؟',
    },
    options: [
      { id: 'a', label: 'Out-of-Stock Rate (OSR)' },
      {
        id: 'b',
        label: 'Sell-Through Rate (STR)',
        whyWrong: {
          en: 'STR = `Units Sold / Units Received * 100`.',
          ar: 'STR هو المباع على المستلم.',
        },
      },
      {
        id: 'c',
        label: 'Stock Turnover (ST)',
        whyWrong: {
          en: 'ST = `COGS / Avg Inventory`.',
          ar: 'ST هو COGS على متوسط المخزون.',
        },
      },
      {
        id: 'd',
        label: 'Cart Completion Rate',
        whyWrong: {
          en: 'Cart Completion tracks checkout funnel steps.',
          ar: 'ده مؤشر صفحة الدفع.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`OSR = (Out-of-Stock Events / Total Demand Checks) * 100`.',
      ar: 'حالات نفاذ المخزون مقسومة على إجمالي الطلب.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'OSR quantifies lost demand caused by stockouts.',
        ar: 'OSR بيقيس قد إيه مبيعات بتضيع بسبب نقص البضاعة على الرف.',
      },
      walkthrough: [
        {
          en: '`7,500 / 100,000 * 100 = 7.5% OSR`.',
          ar: '`7,500 / 100,000 = 7.5%`.',
        },
      ],
      takeaway: {
        en: 'Track OSR on top-selling SKUs so high turnover never starves bestsellers.',
        ar: 'راقب OSR للمنتجات الأكثر مبيعاً.',
      },
    },
  },
  {
    id: 't2-q34',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'storytelling',
    difficulty: 'Applied',
    prompt: {
      en: 'You have 45 seconds to brief a busy executive on why Q3 Net Sales fell 8%. Which narrative structure is strongest?',
      ar: 'قدامك 45 ثانية تشرح لمدير مشغول ليه صافي مبيعات Q3 نزل 8%. أنهي أسلوب عرض هو الأقوى؟',
    },
    options: [
      {
        id: 'a',
        label: 'Walk chronologically through all 14 Power Query steps you used to clean CSVs',
        whyWrong: {
          en: 'Executives care about business drivers and decisions, not ETL step names.',
          ar: 'المدير مش عايز يسمع تفاصيل Power Query — عايز المشكلة والقرار!',
        },
      },
      { id: 'b', label: 'Headline KPI (-8% NSR vs Target) -> Root Cause (2x return spike in Electronics) -> Concrete Action (audit supplier batch & tighten QC)' },
      {
        id: 'c',
        label: 'Show a raw 50-row Excel dump and let the executive find the pattern',
        whyWrong: {
          en: 'Your job as analyst is to synthesize the insight, not dump raw tables.',
          ar: 'شغلتك تطلع القصة مش ترمي جدول خام قدامه!',
        },
      },
      {
        id: 'd',
        label: 'Report Gross Sales only so the 8% net drop is hidden',
        whyWrong: {
          en: 'Hiding net erosion destroys analyst credibility.',
          ar: 'تجميل الأرقام وإخفاء المرتجعات بيضيع مصداقيتك.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: '**What changed -> Why it changed -> What action to take**.',
      ar: '**النتيجة -> السبب -> القرار المطلوب**.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Executive Storytelling follows **Headline -> Driver -> Action**.',
        ar: 'السرد التنفيذي القوي بيمشي بالترتيب: النتيجة (KPI)، ثم السبب (Root Cause)، ثم القرار (Action).',
      },
      walkthrough: [
        {
          en: 'Starting with the conclusion respects executive time and drives immediate operational follow-up.',
          ar: 'البدء بالخلاصة بيخلي المدير يفهم في 10 ثواني وياخد قرار.',
        },
      ],
      takeaway: {
        en: 'Never end a presentation without a concrete, data-backed recommendation.',
        ar: 'متقفلش أي عرض من غير توصية عملية واضحة.',
      },
    },
  },
  {
    id: 't2-q35',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'A site had **10,000 Visits**, **4,000 Searches**, **1,000 Carts Started**, and **350 Orders Completed**. What are **% Visitors Using Search** (per visit) and **Cart Completion Rate**?',
      ar: 'موقع جاله **10,000 زيارة**، حصل **4,000 بحث**، اتفتحت **1,000 سلة**، واكتمل **350 أوردر**. احسب **نسبة استخدام البحث** و **معدل إتمام السلة**؟',
    },
    options: [
      { id: 'a', label: 'Search Usage = 40%; Cart Completion Rate = 35%' },
      {
        id: 'b',
        label: 'Search Usage = 40%; Cart Completion Rate = 3.5%',
        whyWrong: {
          en: '3.5% is Order Conversion (`350 / 10,000`), NOT Cart Completion (`350 / 1,000`).',
          ar: '3.5% ده الـ Order Conversion، أما إتمام السلة فـ `350 / 1,000 = 35%`.',
        },
      },
      {
        id: 'c',
        label: 'Search Usage = 25%; Cart Completion Rate = 65%',
        whyWrong: {
          en: '65% is Cart Abandonment Rate (`(1000 - 350)/1000`), not Completion.',
          ar: '65% ده نسبة الهجر (CAR)، مش الإتمام!',
        },
      },
      {
        id: 'd',
        label: 'Search Usage = 10%; Cart Completion Rate = 35%',
        whyWrong: {
          en: '10% is Cart Start Rate (`1000 / 10000`), not Search Usage.',
          ar: '10% ده فتح السلة، مش البحث.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`4,000 / 10,000 = 40%` and `350 / 1,000 = 35%`.',
      ar: '`4,000 / 10,000 = 40%` و `350 / 1,000 = 35%`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Each funnel KPI measures step-to-step conversion (`Orders / Carts Started` for Cart Completion).',
        ar: 'كل مؤشر بيقيس نسبة التحويل في خطوته.',
      },
      walkthrough: [
        {
          en: 'Search Usage = 40%, Cart Start = 10%, Cart Completion = 35%, Cart Abandonment = 65%.',
          ar: 'الفرق بين Completion (35%) و Abandonment (65%) مجموعهم 100%.',
        },
      ],
      takeaway: {
        en: 'Keep funnel denominators exact so UX teams fix the right step.',
        ar: 'اتأكد من مقام كل خطوة في الـ Funnel.',
      },
    },
  },
  {
    id: 't2-q36',
    track: 'data-analysis',
    moduleId: 'da-ch4-kpis-storytelling',
    category: 'scenario',
    difficulty: 'Applied',
    prompt: {
      en: 'Which ratio benchmark helps an e-commerce CFO verify whether paid customer acquisition is financially sustainable over the long run?',
      ar: 'أنهي نسبة مالية بتساعد المدير المالي يتأكد إن تكلفة جلب العملاء الجدد مربحة ومستدامة على المدى الطويل؟',
    },
    options: [
      { id: 'a', label: 'CLV : CAC Ratio (healthy target typically >= 3 : 1)' },
      {
        id: 'b',
        label: 'Zero-Result : Zero-Yield Ratio',
        whyWrong: {
          en: 'Search metrics measure site UX, not unit economics sustainability.',
          ar: 'مؤشرات البحث بتقيس تجربة الموقع مش الجدوى المالية للعميل.',
        },
      },
      {
        id: 'c',
        label: 'Mean : Mode Ratio',
        whyWrong: {
          en: 'Skewness comparison does not measure acquisition payback.',
          ar: 'ده مقياس شكل التوزيع مش ربحية العميل.',
        },
      },
      {
        id: 'd',
        label: 'GSR : Raw Orders',
        whyWrong: {
          en: 'That is simply Gross Average Order Value, ignoring acquisition cost and lifetime margin.',
          ar: 'ده متوسط الفاتورة الإجمالي ومبيبصش على تكلفة الاستحواذ.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Compare Customer Lifetime Value (`CLV`) against Customer Acquisition Cost (`CAC`).',
      ar: 'قارن قيمة العميل مدى الحياة (`CLV`) بتكلفة جلبه (`CAC`).',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Sustainable growth requires `CLV` comfortably exceeding `CAC` (benchmark `>= 3:1`).',
        ar: 'عشان الشركة تكسب، لازم عائد العميل طول عمره (`CLV`) يغطي تكلفة إعلاناته (`CAC`) بـ 3 أضعاف على الأقل.',
      },
      walkthrough: [
        {
          en: 'If `CLV : CAC < 1:1`, scaling ads accelerates cash burn.',
          ar: 'لو النسبة أقل من 1:1 فكل عميل جديد بيخسرك فلوس!',
        },
      ],
      takeaway: {
        en: 'Pair CLV with CAC in every growth/marketing review.',
        ar: 'احط دايماً CLV قصاد CAC في أي اجتماع تسويق.',
      },
    },
  },

  /* ============================================================================
     MODULE 3: POWER BI SEC 1 - POWER QUERY (6 QUESTIONS: t2-q37 .. t2-q42)
     ============================================================================ */
  {
    id: 't2-q37',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'For Lotus Egypt (~12,000 orders, local CSVs, full M & DAX needed with sub-second slicer speed), which Power BI **Storage Mode** is best?',
      ar: 'لمشروع لوتس مصر (~12,000 أوردر من ملفات CSV، ومحتاجين كل M و DAX مع أسرع أداء للـ Slicers)، أنهي **Storage Mode** هو الأنسب؟',
    },
    options: [
      { id: 'a', label: 'Import Mode (compresses data into VertiPaq RAM for fastest DAX & full M)' },
      {
        id: 'b',
        label: 'DirectQuery Mode',
        whyWrong: {
          en: 'DirectQuery is for multi-billion-row or real-time SQL DBs, does not support CSVs, and restricts M/DAX.',
          ar: 'الـ DirectQuery لقواعد البيانات الضخمة والـ Live، ومبيشتغلش مع CSV وبيقيد الـ M و DAX.',
        },
      },
      {
        id: 'c',
        label: 'Live Connection',
        whyWrong: {
          en: 'Live Connection connects to an already-published SSAS/Semantic Model with Power Query disabled.',
          ar: 'الـ Live Connection بيقفل Power Query والموديل أصلاً.',
        },
      },
      {
        id: 'd',
        label: 'Composite Mode',
        whyWrong: {
          en: 'No need for hybrid DirectQuery + Import complexity on a 12k-row CSV project.',
          ar: 'مفيش داعي لتعقيد الـ Composite في داتا حجمها صغير.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'VertiPaq in-memory engine gives fastest speed and full M/DAX.',
      ar: 'الـ Import بيضغط الداتا في الرامات (VertiPaq) وبيديك كامل القوة.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Import Mode is the default and fastest mode for small-to-medium BI models.',
        ar: 'Import Mode هو الاختيار الذهبي للأداء السريع ودعم كل الدوال.',
      },
      walkthrough: [
        {
          en: 'DirectQuery sends SQL back on every click; Import keeps compressed columns in RAM.',
          ar: 'الـ Import بيخلي كل كليك لحظي.',
        },
      ],
      takeaway: {
        en: 'Use Import unless data volume or real-time SLA forces DirectQuery.',
        ar: 'ابدأ دايماً بـ Import إلا لو حجم الداتا أو الـ Real-time أجبرك على غيره.',
      },
    },
  },
  {
    id: 't2-q38',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In `dim_customers`, Column Quality shows **100% Valid, 0% Empty** on `email`. Yet after loading, 374 customers have blank emails! Why did Power Query miss them?',
      ar: 'في جدول العملاء، فحص الجودة ظهرلك **0% Empty** على عمود `email`! بس بعد التحميل لقيت 374 إيميل فاضي! ليه Power Query مخدش باله؟',
    },
    options: [
      { id: 'a', label: 'Column Profiling defaults to the Top 1,000 rows only; you must switch to "Column profiling based on entire data set"' },
      {
        id: 'b',
        label: 'Power Query ignores text columns when profiling',
        whyWrong: {
          en: 'Profiling inspects text columns too—just only the first 1,000 rows by default.',
          ar: 'الفحص بيشوف النصوص عادي بس في أول 1,000 صف فقط.',
        },
      },
      {
        id: 'c',
        label: 'Because `email` must be converted to Whole Number first',
        whyWrong: {
          en: 'Converting emails to numbers causes 100% Errors.',
          ar: 'تحويل الإيميل لرقم هيعمل Errors.',
        },
      },
      {
        id: 'd',
        label: 'Because Transform tab overwrites nulls automatically',
        whyWrong: {
          en: 'Transform tab does not touch nulls unless you explicitly Replace/Remove them.',
          ar: 'التاب مبيمسحش الـ Null لوحده.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Look at the bottom-left status bar in Power Query Editor!',
      ar: 'بص على الشريط اللي تحت خالص على الشمال في Power Query!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Always switch profiling from `Top 1,000 rows` to `Entire data set` when auditing quality.',
        ar: 'لازم تغير الإعداد لـ `Entire data set` عشان تشوف الأخطاء المستخبية بعد الصف 1000.',
      },
      walkthrough: [
        {
          en: 'Missing emails or `dim_products` pipe nulls after row 1,000 stay invisible under default sampling.',
          ar: 'الأخطاء اللي بعد الصف 1000 بتستخبى لو مغيرتش الإعداد.',
        },
      ],
      takeaway: {
        en: 'Never sign off data quality based solely on the 1,000-row preview.',
        ar: 'متثقش في فحص الـ 1000 صف لوحده.',
      },
    },
  },
  {
    id: 't2-q39',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In Lotus `Fact_Orders`, `employee_id` is **null on 632 rows**. What do those rows represent, and what should you do?',
      ar: 'في جدول `Fact_Orders` بمشروع لوتس، عمود `employee_id` فيه **632 صف بـ Null**. الصفوف دي عبارة عن إيه والمفروض تتعامل معاها إزاي؟',
    },
    options: [
      {
        id: 'a',
        label: 'Corrupt duplicates — click Remove Empty immediately',
        whyWrong: {
          en: 'Removing them deletes legitimate e-commerce sales!',
          ar: 'لو مسحتهم هتمسح مبيعات حقيقية بملايين!',
        },
      },
      { id: 'b', label: 'Valid Online orders placed without an in-store sales rep; KEEP all rows so revenue & order totals stay accurate' },
      {
        id: 'c',
        label: 'Cancelled test orders that must be filtered out in Power Query',
        whyWrong: {
          en: 'Cancelled orders are tracked by `order_status`, not by null `employee_id`.',
          ar: 'الملغي بيتعرف من `order_status` مش من غياب الموظف.',
        },
      },
      {
        id: 'd',
        label: 'Assign all 632 rows randomly to Employee #1',
        whyWrong: {
          en: 'Fabricating rep attribution corrupts employee commission & performance metrics!',
          ar: 'توزيعهم على موظف بالكدب هيبوّظ تقييم الموظفين والعمولات.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Think about buying online vs. buying from a cashier in a physical store.',
      ar: 'فكر: لما تشتري أونلاين، مين الكاشير اللي وقف معاك؟ مفيش!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Null `employee_id` in `Fact_Orders` = Online channel orders; Star Schema handles null FKs safely.',
        ar: 'الـ 632 صف دول أوردرات أونلاين حقيقية — نسيبهم زي ما هما في الجدول.',
      },
      walkthrough: [
        {
          en: 'Dropping them erases real company revenue; keeping them preserves financial truth while reporting Online vs. In-Store cleanly.',
          ar: 'بقائهم بيحفظ إيرادات الشركة كاملة.',
        },
      ],
      takeaway: {
        en: 'Diagnose why a Foreign Key is null BEFORE ever clicking Remove Empty.',
        ar: 'اعرف سبب الـ Null الأول قبل ما تفكر تمسح صف.',
      },
    },
  },
  {
    id: 't2-q40',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'Lotus `dim_customers[birth_date]` mixes `1981-05-01` and `28/12/1995`. Converting to `Date` on a US-locale PC throws `Error` on `28/12/1995`. What is the exact fix?',
      ar: 'عمود `birth_date` فيه `1981-05-01` و `28/12/1995`. لما حولته لـ `Date` على جهاز أمريكي ضرب `Error` في `28/12/1995`! إيه الحل الصح؟',
    },
    options: [
      { id: 'a', label: 'Right-click column -> Change Type -> Using Locale -> Date + English (United Kingdom) (`en-GB`)' },
      {
        id: 'b',
        label: 'Use Remove Errors so only ISO rows survive',
        whyWrong: {
          en: 'Deleting valid DD/MM/YYYY birth dates destroys half your customer demographics!',
          ar: 'مسح الأخطاء هيطير نص تواريخ ميلاد العملاء!',
        },
      },
      {
        id: 'c',
        label: 'Keep `birth_date` permanently as Text',
        whyWrong: {
          en: 'As Text you cannot compute customer age or sort chronologically.',
          ar: 'لو فضل Text مش هتعرف تحسب عمر العميل.',
        },
      },
      {
        id: 'd',
        label: 'Change Type -> Using Locale -> English (United States)',
        whyWrong: {
          en: 'US expects MM/DD/YYYY, which fails because there is no 28th month!',
          ar: 'الأمريكي MM/DD وده سبب الـ Error أصلاً!',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'DD/MM/YYYY matches UK (`en-GB`) locale.',
      ar: 'اليوم قبل الشهر (DD/MM) يعني `English (United Kingdom)`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Use `Using Locale -> en-GB` whenever DD/MM/YYYY strings must parse cleanly regardless of OS region.',
        ar: 'الـ `Using Locale -> en-GB` بيحمي التقرير على أي جهاز.',
      },
      walkthrough: [
        {
          en: 'Generates `Table.TransformColumnTypes(..., {{"birth_date", type date}}, "en-GB")`.',
          ar: 'بيفهم التاريخين من غير ولا Error.',
        },
      ],
      takeaway: {
        en: 'Always inspect date ambiguity (`05/01` vs `28/12`) and enforce explicit Locale.',
        ar: 'اتأكد من تنسيق التاريخ واستخدم Locale صريح.',
      },
    },
  },
  {
    id: 't2-q41',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'edge-case',
    difficulty: 'Tricky',
    prompt: {
      en: 'In Power Query, you click `Remove Duplicates` on `payment_method` (`"Cash"`, `"Cash "`, `"cash"`), yet all 3 variants remain! Why?',
      ar: 'في Power Query عملت `Remove Duplicates` على `payment_method` (`"Cash"`, `"Cash "`, `"cash"`)، بس التلاتة فضلوا موجودين! ليه؟',
    },
    options: [
      { id: 'a', label: 'Power Query (M) is case- and whitespace-sensitive; you MUST Trim + Clean + Proper/Lowercase BEFORE Remove Duplicates' },
      {
        id: 'b',
        label: 'Remove Duplicates only removes numeric duplicates',
        whyWrong: {
          en: 'It works on text too, as long as strings match identically in M.',
          ar: 'بتشتغل على النصوص عادي لو متطابقة بالمللي.',
        },
      },
      {
        id: 'c',
        label: 'DAX is case-sensitive while M ignores case',
        whyWrong: {
          en: 'Exact opposite: **M is case-sensitive**; DAX/VertiPaq is case-insensitive!',
          ar: 'العكس تماماً: **M هي اللي حساسة للحروف**، و DAX لأ!',
        },
      },
      {
        id: 'd',
        label: 'You must use Append instead of Remove Duplicates',
        whyWrong: {
          en: 'Append stacks rows; it never deduplicates.',
          ar: 'Append بيدمج الجداول تحت بعض مش بيشيل تكرار.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'M treats `"Cash"`, `"Cash "`, and `"cash"` as 3 completely different strings.',
      ar: 'لغة M بتعتبر المسافة والحرف السمول قيم تانية خالص!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Always `Trim -> Clean -> Normalize Case` upstream BEFORE `Remove Duplicates` or `Group By`.',
        ar: 'التنظيف (Trim + Case) دايماً قبل إزالة التكرار أو التجميع.',
      },
      walkthrough: [
        {
          en: 'In Lotus Egypt, this collapses 12 messy `payment_method` spellings cleanly into 6.',
          ar: 'ده اللي رجّع طرق الدفع في لوتس من 12 شكل لـ 6.',
        },
      ],
      takeaway: {
        en: 'Never deduplicate dirty text in M without trimming and standardizing case first.',
        ar: 'نضف المسافات والحروف الأول في M قبل Remove Duplicates.',
      },
    },
  },
  {
    id: 't2-q42',
    track: 'data-analysis',
    moduleId: 'da-power-query',
    category: 'scenario',
    difficulty: 'Applied',
    prompt: {
      en: 'You stage `fact_orders_2022_2023` and `fact_orders_2024`, then `Append` them into `Fact_Orders`. How should you configure the 2 staging queries?',
      ar: 'عملت جدولين Staging (`2022_2023` و `2024`) ودمجتهم بـ `Append` في `Fact_Orders`. إيه الإعداد الصح للجدولين الوسيطين؟',
    },
    options: [
      { id: 'a', label: 'Uncheck `Enable load` (keep them out of RAM & Model) AND keep `Include in report refresh` ON' },
      {
        id: 'b',
        label: 'Uncheck `Include in report refresh` and leave `Enable load` ON',
        whyWrong: {
          en: 'Backwards! Disabling refresh serves stale rows to `Fact_Orders`, while leaving load ON wastes RAM.',
          ar: 'العكس تماماً! كده الداتا مش هتتحدث والرامات هتتملي على الفاضي.',
        },
      },
      {
        id: 'c',
        label: 'Delete the 2 staging queries after appending',
        whyWrong: {
          en: '`Fact_Orders` depends on those queries—deleting them breaks the Append step!',
          ar: 'لو مسحتهم الـ Append هيبوظ!',
        },
      },
      {
        id: 'd',
        label: 'Use Merge (Left Anti) instead of Append',
        whyWrong: {
          en: 'Merge joins horizontally; stacking years vertically requires **Append**.',
          ar: 'تجميع السنين فوق بعض ده Append مش Merge.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Hide staging from the Model (`Enable load = OFF`), but let it refresh new CSV rows (`Include in report refresh = ON`).',
      ar: 'اقفل `Enable load` بس سيب `Include in report refresh` شغال!',
    },
    modelAnswer: {
      coreConcept: {
        en: '`Enable load = OFF` keeps intermediate tables out of VertiPaq RAM; `Include in report refresh = ON` keeps downstream Append/Merge fresh.',
        ar: 'إعداد `Enable load = OFF` بينضف الموديل ويوفر الرامات.',
      },
      walkthrough: [
        {
          en: 'Also parameterize `FolderPath` so moving the CSV folder does not break refresh.',
          ar: 'وكمان استخدم Parameter للـ `FolderPath` عشان المسار ميبوظش.',
        },
      ],
      takeaway: {
        en: 'Know the difference between `Enable load` (Model/RAM) and `Include in report refresh` (freshness).',
        ar: 'فرق دايماً بين Enable load و Include in report refresh.',
      },
    },
  },

  /* ============================================================================
     MODULE 4: POWER BI SEC 2 - DATA MODELING (6 QUESTIONS: t2-q43 .. t2-q48)
     ============================================================================ */
  {
    id: 't2-q43',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'Why does Power BI prefer a **Star Schema** (`Fact` linked directly to `Dimensions`) over a single flat merged table or deep Snowflake chain?',
      ar: 'ليه Power BI بيفضل **Star Schema** (`Fact` مربوط مباشرة بالـ `Dimensions`) عن جدول واحد مدمج (Flat) أو Snowflake عميق؟',
    },
    options: [
      { id: 'a', label: 'Minimizes duplicate text in RAM (VertiPaq compression), avoids extra join hops, and keeps multi-fact DAX filter flow clean' },
      {
        id: 'b',
        label: 'Because Power Query cannot merge two tables together',
        whyWrong: {
          en: 'Power Query merges easily—we intentionally avoid giant flat tables for RAM and modeling reasons.',
          ar: 'Power Query بيعمل Merge عادي، بس احنا بنفضل Star Schema عشان الأداء ودقة الـ Grain.',
        },
      },
      {
        id: 'c',
        label: 'Because Star Schema requires Many-to-Many (*:*) relationships',
        whyWrong: {
          en: 'Star Schema relies on clean **One-to-Many (`1:*`)** relationships.',
          ar: 'الـ Star Schema بيعتمد على `1:*` مش `*:*`.',
        },
      },
      {
        id: 'd',
        label: 'Because Snowflake schemas cannot load into Report View',
        whyWrong: {
          en: 'Snowflake loads fine, just with slower multi-hop joins and cluttered diagrams.',
          ar: 'الـ Snowflake بيحمل عادي بس أبطأ وأعقد.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Think of VertiPaq compression, join hops, and Fact grain separation (Orders vs. Returns).',
      ar: 'فكر في ضغط الرامات وسرعة الـ Joins وفصل الـ Grain.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Star Schema optimizes VertiPaq storage, query speed, and multi-fact DAX accuracy.',
        ar: 'الـ Star Schema هو الأساس الصح لأي موديل Power BI سريع ودقيق.',
      },
      walkthrough: [
        {
          en: 'Lotus Egypt uses 5 Dimensions (`Customers, Products, Stores, Employees, Date`) + 3 Facts (`Orders, Order_Details, Returns`).',
          ar: 'موديل لوتس متقسم 5 Dimensions و 3 Fact Tables.',
        },
      ],
      takeaway: {
        en: 'Separate Who/What/Where/When (Dim) from Events/Numbers (Fact).',
        ar: 'افصل الوصف في Dim والأحداث والأرقام في Fact.',
      },
    },
  },
  {
    id: 't2-q44',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In Lotus, an analyst switches `Dim_Products <-> Fact_Order_Details` Cross Filter Direction to **Both (Bi-Directional)** so Product slicers filter Customers. An order has both Clothing & Electronics. What happens?',
      ar: 'محلل غيّر العلاقة بين `Dim_Products` و `Fact_Order_Details` لـ **Both (Bi-Directional)**، وفي أوردر فيه هدوم وإلكترونيات مع بعض. إيه الكارثة اللي هتحصل؟',
    },
    options: [
      { id: 'a', label: 'Filters bounce backward across tables, causing double-counting of order totals & risk of ambiguous model paths' },
      {
        id: 'b',
        label: 'Power BI automatically deletes duplicate rows',
        whyWrong: {
          en: 'Relationships never delete rows; `Both` inflates/corrupts filter propagation.',
          ar: 'العلاقات مش بتمسح صفوف؛ الـ `Both` بيبوّظ انتشار الفلتر.',
        },
      },
      {
        id: 'c',
        label: 'All visuals turn into Pie charts',
        whyWrong: {
          en: 'Cross-filter direction affects data model math, not chart types.',
          ar: 'ملوش علاقة بنوع الرسمة، المشكلة في الحسابات.',
        },
      },
      {
        id: 'd',
        label: 'DirectQuery switches to Import Mode automatically',
        whyWrong: {
          en: 'Storage mode is independent of cross-filter direction.',
          ar: 'وضع التخزين مبيتغيرش تلقائياً.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Downstream (`1 -> *`) is safe; upstream (`* -> 1` via `Both`) leaks filters back!',
      ar: 'الفلتر المفروض يمشي لتحت بس (`1 -> *`)؛ فتحه لفوق بيعمل Double Counting!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Keep relationships Single-direction (`1:*`); use `CALCULATE(..., CROSSFILTER(..., Both))` inside a single measure if ever needed.',
        ar: 'سيب العلاقات Single في الموديل، ولو احتجت عكس الفلتر في مقياس واحد استخدم `CROSSFILTER` جوه `CALCULATE`.',
      },
      walkthrough: [
        {
          en: 'Permanent `Both` relationships corrupt multi-category baskets and trigger ambiguity errors.',
          ar: 'الـ `Both` الدائم بيبوّظ الأوردرات متعددة الفئات.',
        },
      ],
      takeaway: {
        en: 'Treat `Both` as a red flag in Star Schema modeling.',
        ar: 'تجنب علاقة `Both` الدائمة تماماً.',
      },
    },
  },
  {
    id: 't2-q45',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'In Model View, `Dim_Stores` links to `Fact_Orders` AND also links to `Dim_Employees -> Fact_Orders`. Why does Power BI make one relationship **dashed (Inactive)**?',
      ar: 'في الموديل، `Dim_Stores` متوصل بـ `Fact_Orders` مباشرة وكمان عبر `Dim_Employees -> Fact_Orders`. ليه Power BI بيعمل خط **متقطع (Inactive)**؟',
    },
    options: [
      { id: 'a', label: 'To prevent Model Ambiguity (two active filter paths between Stores and Orders could conflict)' },
      {
        id: 'b',
        label: 'Because `Dim_Employees` has 216 rows, which exceeds the Active limit',
        whyWrong: {
          en: 'Row count has nothing to do with it—it is strictly path ambiguity.',
          ar: 'عدد الصفوف ملوش علاقة — السبب تعارض المسارات.',
        },
      },
      {
        id: 'c',
        label: 'Because dashed lines run faster in Import Mode',
        whyWrong: {
          en: 'Dashed lines do NOT propagate filters automatically unless activated via `USERELATIONSHIP`.',
          ar: 'الخط المتقطع مش شغال أصلاً غير لو فعلته بـ `USERELATIONSHIP`.',
        },
      },
      {
        id: 'd',
        label: 'Because `Dim_Stores` is a Fact table',
        whyWrong: {
          en: '`Dim_Stores` is a Dimension table.',
          ar: '`Dim_Stores` جدول Dimension.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'What happens if an employee transferred stores? Two active paths would disagree!',
      ar: 'لو موظف اتنقل من فرع لفرع، المسارين هيتعارضوا!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Power BI forbids ambiguous diamond/triangle active paths so filter propagation stays deterministic.',
        ar: 'Power BI بيمنع وجود مسارين نشطين عشان الحسابات تفضل واضحة ومحددة.',
      },
      walkthrough: [
        {
          en: 'Keep `Dim_Stores -> Fact_Orders` active and `Dim_Stores -> Dim_Employees` inactive (or removed).',
          ar: 'بنخلي المسار المباشر هو الـ Active.',
        },
      ],
      takeaway: {
        en: 'Only one active filter path can exist between any two tables.',
        ar: 'مسار واحد نشط بس بين أي جدولين.',
      },
    },
  },
  {
    id: 't2-q46',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: '`Dim_Date[date]` has an **Active** link to `Fact_Orders[order_date]` and an **Inactive (dashed)** link to `Fact_Returns[return_date]`. How do you count returns by **Return Date**?',
      ar: '`Dim_Date` مربوط بعلاقة **Active** بـ `order_date` وبعلاقة **Inactive (متقطعة)** بـ `return_date`. إزاي تحسب عدد المرتجعات حسب **تاريخ الإرجاع**؟',
    },
    options: [
      { id: 'a', label: 'CALCULATE(COUNTROWS(Fact_Returns), USERELATIONSHIP(Fact_Returns[return_date], Dim_Date[date]))' },
      {
        id: 'b',
        label: 'Activate both relationships at the same time in Model View',
        whyWrong: {
          en: 'Power BI does not allow two active paths between `Dim_Date` and a fact chain when ambiguity arises.',
          ar: 'الموديل مش هيسمحلك تفعل علاقتين متعارضتين مع بعض.',
        },
      },
      {
        id: 'c',
        label: 'Use `RELATED(Fact_Returns[return_date])` inside `COUNTROWS`',
        whyWrong: {
          en: '`RELATED` only follows active `*:1` relationships and fails across inactive or `1:*` paths.',
          ar: '`RELATED` بتمشي على العلاقة النشطة بس.',
        },
      },
      {
        id: 'd',
        label: 'Filter `Dim_Date` using `ALL(Fact_Returns)`',
        whyWrong: {
          en: '`ALL` removes filters; it never switches an inactive relationship on.',
          ar: '`ALL` بتلغي الفلتر مش بتفعل علاقة متقطعة.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Wrap the measure in `CALCULATE(..., USERELATIONSHIP(...))`.',
      ar: 'استخدم `USERELATIONSHIP` جوه `CALCULATE`.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`USERELATIONSHIP(col1, col2)` temporarily activates a dashed relationship inside `CALCULATE`.',
        ar: '`USERELATIONSHIP` بتشغل العلاقة الخاملة مؤقتاً جوه المعادلة دي بس.',
      },
      walkthrough: [
        {
          en: 'Lotus returns average 7.2 days after order_date—meaning Return Date vs. Order Date cohort reporting requires `USERELATIONSHIP`.',
          ar: 'المرتجعات في لوتس بتيجي بعد متوسط 7.2 يوم، فمهم نقدر نحللها بتاريخ الإرجاع.',
        },
      ],
      takeaway: {
        en: 'Use Role-Playing inactive date links + `USERELATIONSHIP` instead of duplicating `Dim_Date` unless needed.',
        ar: 'الـ `USERELATIONSHIP` أنظف حل لتواريخ الأحداث المتعددة.',
      },
    },
  },
  {
    id: 't2-q47',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'bug-hunt',
    difficulty: 'Core',
    prompt: {
      en: 'A Line Chart shows months in the order **April, August, December, February, January...** instead of Jan -> Dec! How do you fix this permanently?',
      ar: 'رسمة Line Chart بتعرض الشهور بالترتيب: **April, August, December, February...** بدل يناير لـ ديسمبر! تصلحها إزاي؟',
    },
    options: [
      { id: 'a', label: 'Select `month_name` -> **Sort by Column** -> choose `month_number` (1–12)' },
      {
        id: 'b',
        label: 'Sort the visual axis descending in Report View',
        whyWrong: {
          en: 'Sorting Z->A still sorts alphabetically (`September, October...`), not chronologically!',
          ar: 'الترتيب التنازلي هيفضل أبجدي برضه!',
        },
      },
      {
        id: 'c',
        label: 'Convert `month_name` to Whole Number in Power Query',
        whyWrong: {
          en: 'Converting `"January"` to Whole Number produces 100% Errors.',
          ar: 'تحويل كلمة "January" لرقم هيضرب Error!',
        },
      },
      {
        id: 'd',
        label: 'Turn on Bi-Directional filtering on `Dim_Date`',
        whyWrong: {
          en: 'Relationship direction has zero effect on text sort order.',
          ar: 'العلاقات ملهاش دعوة بترتيب الشهور.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Tie the text column (`month_name`) to a numeric sort column (`month_number`).',
      ar: 'اربط عمود اسم الشهر برقم الشهر عن طريق `Sort by Column`.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`Sort by Column` instructs VertiPaq to sort text labels by a numeric column.',
        ar: '`Sort by Column` بيخلي النص يترتب حسب الرقم المقابل ليه في كل الصفوف.',
      },
      walkthrough: [
        {
          en: 'Requires a strict 1-to-1 mapping between `month_name` and `month_number` in `Dim_Date`.',
          ar: 'بيحتاج كل اسم شهر يقابله رقم شهر واحد ثابت في جدول التاريخ.',
        },
      ],
      takeaway: {
        en: 'Always apply `Sort by Column` on `month_name` and `day_name` before building time visuals.',
        ar: 'اعمل `Sort by Column` للشهور والأيام أول ما تبني `Dim_Date`.',
      },
    },
  },
  {
    id: 't2-q48',
    track: 'data-analysis',
    moduleId: 'da-data-model',
    category: 'edge-case',
    difficulty: 'Core',
    prompt: {
      en: 'Why is it a Star Schema best practice to **Hide all Foreign Keys** (`customer_id`, `store_id`, `product_id`) in Fact tables?',
      ar: 'ليه من أفضل ممارسات الـ Star Schema إننا **نخفي كل الـ Foreign Keys** من جداول الـ Fact؟',
    },
    options: [
      { id: 'a', label: 'Prevents report builders from accidentally dragging numeric FKs (auto-summing `store_id`) and guides them to Dimension fields' },
      {
        id: 'b',
        label: 'Hiding columns deletes them from VertiPaq RAM completely',
        whyWrong: {
          en: 'Hidden columns still stay in RAM to power relationships—hiding only protects Report View usability.',
          ar: 'الإخفاء مبيمسحش العمود من الرامات، ده بس بيمنع استخدامه غلط في الرسومات.',
        },
      },
      {
        id: 'c',
        label: 'Power BI refuses to run DAX measures unless FKs are hidden',
        whyWrong: {
          en: 'DAX measures still work; hiding is a crucial usability & governance safeguard.',
          ar: 'الـ DAX بيشتغل عادي، الإخفاء حماية من الأخطاء البشرية.',
        },
      },
      {
        id: 'd',
        label: 'Hidden FKs automatically enable Row-Level Security',
        whyWrong: {
          en: 'Hiding columns is NOT security (RLS); users/measures can still query hidden fields if needed.',
          ar: 'الإخفاء مش أمان! الـ RLS هو اللي بيحمي الداتا.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'What happens when someone drags `Fact_Orders[store_id]` onto a card? `Sum of store_id`!',
      ar: 'لو حد سحب `store_id` من جدول Fact هيحسب `Sum of store_id` بالغلط!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Hide Fact FKs so users slice strictly from Dimensions (`Dim_Stores`, `Dim_Products`).',
        ar: 'إخفاء الـ FKs بيجبر المستخدم يفلتر من جداول الـ Dimension الصح.',
      },
      walkthrough: [
        {
          en: 'Also set `Summarize by -> Don\'t summarize` on any remaining numeric IDs.',
          ar: 'وكمان اقفل التجميع التلقائي لأي ID ظاهر.',
        },
      ],
      takeaway: {
        en: 'Clean Model Hygiene = Hidden Fact FKs + Dedicated `_Measures` table + Hierarchies.',
        ar: 'نضافة الموديل بتحمي التقرير من أخطاء المستخدمين.',
      },
    },
  },

  /* ============================================================================
     MODULE 5: POWER BI SEC 3 - DAX & LOTUS KPIS (6 QUESTIONS: t2-q49 .. t2-q54)
     ============================================================================ */
  {
    id: 't2-q49',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'When should you create a **DAX Calculated Column** instead of a **Measure**?',
      ar: 'إمتى تستخدم **DAX Calculated Column** بدل **Measure**؟',
    },
    options: [
      { id: 'a', label: 'ONLY when you need a static row-level category on a Slicer, Filter, or Chart Axis (e.g., `Price Tier`)' },
      {
        id: 'b',
        label: 'Whenever calculating `Profit Margin %` or `AOV`',
        whyWrong: {
          en: 'Ratios like Margin % and AOV MUST be **Measures** so they recalculate dynamically under any Filter Context!',
          ar: 'النسب زي الـ Margin % والـ AOV لازم تكون **Measures** عشان تتغير صح مع الفلاتر!',
        },
      },
      {
        id: 'c',
        label: 'Always, because Calculated Columns use zero RAM',
        whyWrong: {
          en: 'Calculated Columns are stored in RAM and increase model size; Measures use zero stored RAM!',
          ar: 'الـ Calc Column هو اللي بياكل رامات؛ الـ Measure مبياخدش مساحة تخزين.',
        },
      },
      {
        id: 'd',
        label: 'When cleaning raw CSV whitespace before loading',
        whyWrong: {
          en: 'Data cleaning belongs upstream in Power Query (M), not DAX.',
          ar: 'تنظيف الداتا مكانه Power Query (لغة M).',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Columns slice/group (Row Context, stored in RAM); Measures aggregate (Filter Context, dynamic).',
      ar: 'العمود للتصنيف في Slicer أو Axis، والـ Measure للحسابات والتجميع الديناميكي.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Calculated Column = static Row Context in RAM; Measure = dynamic Filter Context at query time.',
        ar: 'الـ Measure بيتحسب وقت العرض على قد الفلتر؛ الـ Calc Column ثابت وقت الـ Refresh.',
      },
      walkthrough: [
        {
          en: 'You cannot put a Measure directly into a Slicer; you need a Column for slicing and a Measure for aggregating.',
          ar: 'بنحتاج عمود بس لو هنحطه في Slicer أو محور رسم.',
        },
      ],
      takeaway: {
        en: 'Prefer M for static row transforms and DAX Measures for all KPIs.',
        ar: 'التحويلات الثابتة في M، وكل الـ KPIs في Measures.',
      },
    },
  },
  {
    id: 't2-q50',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'Inspect this Lotus KPI measure: `Total Orders = COUNTROWS(Fact_Order_Details)`. Spot the **two** critical bugs.',
      ar: 'بص على المعادلة دي: `Total Orders = COUNTROWS(Fact_Order_Details)`. إيه **الخطأين** الكارثيين فيها؟',
    },
    codeLanguage: 'dax',
    codeSnippet: 'Total Orders = COUNTROWS(Fact_Order_Details)',
    options: [
      { id: 'a', label: '(1) Counts line-items instead of `DISTINCTCOUNT(Fact_Orders[order_id])`; (2) forgets to exclude `order_status <> "Cancelled"`' },
      {
        id: 'b',
        label: 'COUNTROWS only works on Dimension tables',
        whyWrong: {
          en: 'COUNTROWS works on Fact tables too—the bug is wrong grain (`Order_Details`) and missing `Cancelled` filter.',
          ar: 'COUNTROWS بتشتغل على Fact عادي، بس هنا بتعد سطور المنتجات مش الأوردرات وناسي تستبعد الملغي!',
        },
      },
      {
        id: 'c',
        label: 'Needs `AVERAGE` instead of `COUNTROWS`',
        whyWrong: {
          en: 'Orders are counted via `DISTINCTCOUNT(order_id)`, not averaged.',
          ar: 'عدد الأوردرات بيتعد بـ DISTINCTCOUNT مش AVERAGE.',
        },
      },
      {
        id: 'd',
        label: 'Only bug is forgetting `ALL(Fact_Orders)`',
        whyWrong: {
          en: 'Adding `ALL` would erase slicers; we need `DISTINCTCOUNT(order_id)` + `order_status <> "Cancelled"`.',
          ar: 'إضافة ALL هتبوّظ السلايسرز!',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'An order with 4 items has 4 rows in `Fact_Order_Details`—and some orders in `Fact_Orders` are `"Cancelled"`.',
      ar: 'الأوردر اللي فيه 4 منتجات ليه 4 صفوف في التفاصيل — وكمان في أوردرات ملغية!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Respect table grain (`DISTINCTCOUNT(order_id)`) and business status (`order_status <> "Cancelled"`).',
        ar: 'دايماً عد الأوردرات بـ `DISTINCTCOUNT(order_id)` واستبعد `"Cancelled"`.',
      },
      walkthrough: [
        {
          en: 'Correct DAX: `CALCULATE(DISTINCTCOUNT(Fact_Orders[order_id]), Fact_Orders[order_status] <> "Cancelled")`.',
          ar: 'ده اللي بيطلع عدد الأوردرات الفعلي من غير تكرار أو ملغي.',
        },
      ],
      takeaway: {
        en: 'Always check Fact grain and status flags before writing count/revenue DAX.',
        ar: 'اتأكد من مستوى الجدول (Grain) وحالة الأوردر في كل معادلة.',
      },
    },
  },
  {
    id: 't2-q51',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'tracing',
    difficulty: 'Tricky',
    prompt: {
      en: 'In a Matrix visual, `Unique Customers = DISTINCTCOUNT(Fact_Orders[customer_id])` shows **1** in Jan, **1** in Feb, and **1** in the Grand Total! Why did Power BI NOT show 2?',
      ar: 'في جدول Matrix، مقياس `DISTINCTCOUNT(customer_id)` مطلع **1** في يناير، و **1** في فبراير، و **1** في الـ Grand Total! ليه مطلعش 2؟',
    },
    options: [
      { id: 'a', label: 'Every cell (including Total) is an independent filter-context "island": the same customer bought in Jan & Feb, so across the whole period there is only 1 unique buyer' },
      {
        id: 'b',
        label: 'A Power BI rendering bug on non-numeric IDs',
        whyWrong: {
          en: 'This is intentional, mathematically exact Filter Context behavior.',
          ar: 'ده مش Bug، ده الحساب الصح للـ Filter Context!',
        },
      },
      {
        id: 'c',
        label: 'Because `DISTINCTCOUNT` ignores `Dim_Date` relationships',
        whyWrong: {
          en: '`DISTINCTCOUNT` respects `Dim_Date` inside Jan and Feb; at the Grand Total there is simply no Month filter.',
          ar: 'في الـ Total مفيش فلتر شهر، فبيعد العملاء الفريدين في السنة كلها.',
        },
      },
      {
        id: 'd',
        label: 'Because `customer_id` was hidden in Fact_Orders',
        whyWrong: {
          en: 'DAX measures still evaluate hidden columns normally.',
          ar: 'إخفاء العمود مبيمنعش الـ DAX يقرأه.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Power BI does NOT add the rows above—it re-evaluates the DAX formula at the Total level!',
      ar: 'الـ Total في Power BI مش بيجمع الصفوف اللي فوقه — ده بيحسب المعادلة من أول وجديد!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Non-additive measures (`DISTINCTCOUNT`, ratios, `AOV`) evaluate independently at the Total island.',
        ar: 'كل خلية في الـ Matrix جزيرة مستقلة؛ فالعميل المتكرر ميتعدش مرتين في الإجمالي.',
      },
      walkthrough: [
        {
          en: 'Summing Jan + Feb would double-count repeat customers.',
          ar: 'لو كان جمعهم كان هيعد نفس العميل مرتين.',
        },
      ],
      takeaway: {
        en: 'Explain "Every value is an island" when managers question non-additive totals.',
        ar: 'اشرح للمدير إن الإجمالي بيشيل تكرار العملاء أوتوماتيك.',
      },
    },
  },
  {
    id: 't2-q52',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'A developer writes `Store Share % = DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(Fact_Orders)))`. When the CEO picks **Year = 2024**, the shares no longer sum to 100% and ignore the slicer! Why?',
      ar: 'مبرمج كتب `Store Share % = DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(Fact_Orders)))`. لما الـ CEO اختار **سنة 2024**، النسب مبقتش تجمع 100% وتجاهلت الفلتر! ليه؟',
    },
    codeLanguage: 'dax',
    codeSnippet: 'Store Share % = DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(Fact_Orders)))',
    options: [
      { id: 'a', label: '`ALL(Fact_Orders)` removes filters from ALL connected Dimensions (including `Dim_Date`), wiping out the Year = 2024 slicer; use `REMOVEFILTERS(Dim_Stores)` instead' },
      {
        id: 'b',
        label: '`DIVIDE` cannot accept `CALCULATE` as a denominator',
        whyWrong: {
          en: '`DIVIDE` accepts any scalar DAX expression, including `CALCULATE`.',
          ar: '`DIVIDE` بتقبل أي معادلة رقمية في المقام عادي.',
        },
      },
      {
        id: 'c',
        label: 'You must replace `REMOVEFILTERS` with `USERELATIONSHIP`',
        whyWrong: {
          en: '`USERELATIONSHIP` switches inactive dates; it does not scope `% of Total`.',
          ar: '`USERELATIONSHIP` لتفعيل العلاقات الخاملة مش لحساب النسبة.',
        },
      },
      {
        id: 'd',
        label: 'Slicers only filter Calculated Columns, not Measures',
        whyWrong: {
          en: 'Slicers dynamically filter Measures—unless `ALL(Fact_Orders)` explicitly wipes the slicer context.',
          ar: 'السلايسرز بتفلتر الـ Measures عادي لولا إن `ALL(Fact_Orders)` مسحت الفلتر!',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Expanding `ALL` over a Fact table clears every Dimension table filtering it!',
      ar: '`ALL` على جدول الـ Fact بتمسح فلاتر كل الـ Dimensions اللي فوقه!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Scope `REMOVEFILTERS` / `ALL` strictly to the Dimension column/table being compared (`Dim_Stores`).',
        ar: 'امسح فلتر جدول الفروع بس (`REMOVEFILTERS(Dim_Stores)`) عشان فلتر السنة يفضل شغال.',
      },
      walkthrough: [
        {
          en: 'With `REMOVEFILTERS(Dim_Stores)`, the denominator holds 2024 total revenue across all stores, so 2024 store shares sum cleanly to 100%.',
          ar: 'بكده المقام هيبقى مبيعات 2024 لكل الفروع، والنسب تجمع 100% بالظبط.',
        },
      ],
      takeaway: {
        en: 'Never write `ALL(Fact_Table)` unless you truly want to wipe Date, Category, and Region slicers.',
        ar: 'إياك تكتب `ALL(Fact)` في نسب المقارنة.',
      },
    },
  },
  {
    id: 't2-q53',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'bug-hunt',
    difficulty: 'Applied',
    prompt: {
      en: 'An analyst writes `Product Rank = RANKX(Dim_Products, [Net Revenue])` in a table visual, and **every single product displays Rank = 1**! Why?',
      ar: 'محلل كتب `Product Rank = RANKX(Dim_Products, [Net Revenue])` في جدول المنتجات، ولقى **كل المنتجات طالعة Rank = 1**! إيه السبب؟',
    },
    codeLanguage: 'dax',
    codeSnippet: 'Product Rank = RANKX(Dim_Products, [Net Revenue])',
    options: [
      { id: 'a', label: 'Without `ALL(Dim_Products[product_name])`, `RANKX` evaluates inside each row single-product filter context, so each product competes only against itself!' },
      {
        id: 'b',
        label: '`RANKX` defaults to Ascending order unless `ASC` is passed',
        whyWrong: {
          en: '`RANKX` defaults to DESC, and order never causes every row to tie at 1.',
          ar: 'الترتيب مش هو اللي بيخلي كل الصفوف تطلع 1!',
        },
      },
      {
        id: 'c',
        label: '`RANKX` requires a Calculated Column rather than a Measure',
        whyWrong: {
          en: 'Dynamic ranking in reports MUST be a Measure.',
          ar: 'الترتيب التفاعلي لازم يكون Measure.',
        },
      },
      {
        id: 'd',
        label: '`[Net Revenue]` must be wrapped in `SUM`',
        whyWrong: {
          en: '`[Net Revenue]` is already an aggregated measure.',
          ar: 'المقياس متجمع جاهز.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Give `RANKX` the full un-filtered list of products to compare against!',
      ar: 'لازم تدي لـ `RANKX` الجدول كامل بـ `ALL` عشان كل منتج يتقارن بباقي المنتجات!',
    },
    modelAnswer: {
      coreConcept: {
        en: '`RANKX(ALL(Dim_Products[product_name]), [Net Revenue], , DESC, Dense)` compares each row against all products.',
        ar: 'من غير `ALL`، كل منتج بيتقارن بنفسه فيطلع الأول (1)!',
      },
      walkthrough: [
        {
          en: 'Use `ALLSELECTED` instead of `ALL` if you want ranks to renumber from 1 when a Category slicer filters to 10 items.',
          ar: 'ولو عايز الترتيب يعيد من 1 مع السلايسر، استخدم `ALLSELECTED`.',
        },
      ],
      takeaway: {
        en: 'Always pass `ALL(...)` or `ALLSELECTED(...)` as the first argument to `RANKX`.',
        ar: 'أول مدخل لـ `RANKX` لازم يكون معاه `ALL` أو `ALLSELECTED`.',
      },
    },
  },
  {
    id: 't2-q54',
    track: 'data-analysis',
    moduleId: 'da-dax-kpis',
    category: 'edge-case',
    difficulty: 'Tricky',
    prompt: {
      en: 'Which Time Intelligence pattern is cleanest for `YoY Revenue Growth %`, AND what happens if Lotus Egypt uses a **Fiscal Year ending June 30 ("30/6")**?',
      ar: 'إيه أنضف طريقة لحساب `YoY Revenue Growth %`؟ وإيه اللي لازم تنتبه ليه لو الشركة سنتها المالية بتخلص **30/6**؟',
    },
    options: [
      { id: 'a', label: 'Store Curr & Prev (`SAMEPERIODLASTYEAR`) in `VAR`s + `DIVIDE`; for Fiscal YTD use `TOTALYTD(..., "30/6")` instead of default Dec 31 calendar YTD' },
      {
        id: 'b',
        label: 'Always hardcode `Dim_Date[year] = 2024` inside `CALCULATE`',
        whyWrong: {
          en: 'Hardcoding years breaks dynamic slicers across 2022–2024.',
          ar: 'تثبيت السنة بالكود بيبوّظ المقارنة الديناميكية.',
        },
      },
      {
        id: 'c',
        label: 'Use `FILTER(Fact_Orders, Fact_Orders[order_date] >= ...)` on the entire fact table',
        whyWrong: {
          en: '`FILTER(LargeFactTable, ...)` is slow and unnecessary when `Dim_Date` Time Intelligence functions exist.',
          ar: 'استخدام `FILTER` على جدول الفاكت كله بطيء جداً ومش عملي.',
        },
      },
      {
        id: 'd',
        label: 'Fiscal years are handled automatically without passing any year-end date parameter',
        whyWrong: {
          en: 'DAX `TOTALYTD` / `DATESYTD` default to `"12/31"` unless you explicitly pass `"30/6"`.',
          ar: 'الـ DAX بيفترض 31/12 أوتوماتيك إلا لو كتبت `"30/6"`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Use `VAR` + `SAMEPERIODLASTYEAR` + `DIVIDE`, and pass `"30/6"` to `TOTALYTD`/`DATESYTD` for July–June fiscal years.',
      ar: 'استخدم `VAR` مع `SAMEPERIODLASTYEAR`، وفي السنة المالية مرر `"30/6"` لدوال الـ YTD.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`VAR` avoids double evaluation; `SAMEPERIODLASTYEAR` shifts `Dim_Date`; `"30/6"` aligns Fiscal YTD.',
        ar: 'الـ `VAR` بينظم الكود ويسرّعه، و `"30/6"` بتظبط السنة المالية.',
      },
      walkthrough: [
        {
          en: 'Forgetting `"30/6"` in a July-start fiscal company resets YTD in January instead of July!',
          ar: 'نسيان `"30/6"` هيخلي السنة المالية تصفر في يناير بالغلط!',
        },
      ],
      takeaway: {
        en: 'Always confirm Calendar vs. Fiscal Year-End with Finance before writing YTD measures.',
        ar: 'اسأل الإدارة المالية دايماً عن نهاية السنة المالية قبل كتابة الـ YTD.',
      },
    },
  },

  /* ============================================================================
     MODULE 6: POWER BI SEC 4 - STORYTELLING & DASHBOARDING (6 QUESTIONS: t2-q55 .. t2-q60)
     ============================================================================ */
  {
    id: 't2-q55',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'bug-hunt',
    difficulty: 'Core',
    prompt: {
      en: 'A designer puts **14 product subcategories** into a **Donut Chart** and **12 monthly revenues** into a **Pie Chart**. What does the Power BI Visual Selection Matrix recommend instead?',
      ar: 'مصمم حط **14 فئة منتجات** في **Donut Chart**، و **12 شهر مبيعات** في **Pie Chart**! مصفوفة اختيار الرسومات بتوصي بإيه بدلهم؟',
    },
    options: [
      { id: 'a', label: 'Horizontal Bar Chart (sorted) for 14 categories; Line/Area Chart for 12-month time trend (keep Donut to 3–5 slices max)' },
      {
        id: 'b',
        label: 'Convert both into 3D Pie Charts with data labels turned off',
        whyWrong: {
          en: '3D Pies distort slice angles even worse than 2D Pies.',
          ar: 'الـ 3D Pie أسوأ بكتير في تشويه الزوايا!',
        },
      },
      {
        id: 'c',
        label: 'Use a KPI Card to show all 14 subcategories simultaneously',
        whyWrong: {
          en: 'A KPI Card displays a single hero metric, not 14 subcategories.',
          ar: 'الـ KPI Card لرقم رئيسي واحد.',
        },
      },
      {
        id: 'd',
        label: 'Use a Scatter Plot for monthly revenue totals',
        whyWrong: {
          en: 'Scatter plots compare two numeric variables (`X` vs `Y`); Line charts show chronological trends.',
          ar: 'الـ Scatter لمقارنة متغيرين رقميين، والـ Line للزمن.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Cap Donuts at **3–5 slices**; use **Line** for time and **Bar** for category ranking.',
      ar: 'الـ Donut أقصاها 3–5 شرائح؛ الزمن للـ Line والمقارنة للـ Bar.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Match visual encoding to human perception: length (Bar) for categories, slope (Line) for time, area (Donut <= 5) for simple share.',
        ar: 'العين بتقرأ الأطوال (Bar) والميول (Line) أسرع وأدق بكتير من الزوايا الكتيرة.',
      },
      walkthrough: [
        {
          en: 'Horizontal Bar Charts also give long Arabic/English category labels clean readable space.',
          ar: 'الـ Horizontal Bar بيدي مساحة نضيفة لأسماء المنتجات الطويلة.',
        },
      ],
      takeaway: {
        en: 'Never let a Pie or Donut exceed 5 slices or represent chronological time.',
        ar: 'ممنوع Pie/Donut أكتر من 5 شرائح أو للزمن.',
      },
    },
  },
  {
    id: 't2-q56',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'scenario',
    difficulty: 'Applied',
    prompt: {
      en: 'A heavy dashboard has 5 Slicers. Every time a user clicks one slicer, all 8 visuals lag while re-querying. How do you let users pick all 5 filters **before** running queries?',
      ar: 'داشبورد تقيل فيه 5 Slicers، وكل ما المستخدم يضغط على واحدة التقرير يقف شوية عشان يحمّل! إزاي تخليه يختار الفلاتر كلها الأول وبعدين ينفذ؟',
    },
    options: [
      { id: 'a', label: 'Add the `Apply all slicers` (and `Clear all slicers`) action buttons from Insert -> Buttons' },
      {
        id: 'b',
        label: 'Switch from Import Mode to DirectQuery',
        whyWrong: {
          en: 'DirectQuery makes every click slower by hitting the source server.',
          ar: 'الـ DirectQuery أبطأ بكتير.',
        },
      },
      {
        id: 'c',
        label: 'Disable all Edit Interactions on every visual',
        whyWrong: {
          en: 'Turning off Edit Interactions between visuals does not batch slicer selections.',
          ar: 'ده بيمنع تفاعل الرسومات مع بعض مش بيجمع اختيارات السلايسر.',
        },
      },
      {
        id: 'd',
        label: 'Replace Slicers with Calculated Columns',
        whyWrong: {
          en: 'Calculated Columns are what sit *inside* slicers.',
          ar: 'السلايسر أصلاً بيستخدم أعمدة.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Power BI has built-in `Apply all slicers` and `Clear all slicers` buttons!',
      ar: 'في زرار جاهز اسمه `Apply all slicers` في Power BI!',
    },
    modelAnswer: {
      coreConcept: {
        en: '`Apply all slicers` batches multiple slicer choices into one single query execution.',
        ar: 'زرار `Apply all slicers` بيوفر تحميلات متكررة وبيحسن تجربة المستخدم.',
      },
      walkthrough: [
        {
          en: 'Pair `Apply all slicers` with `Clear all slicers` (or a Reset Bookmark) for instant usability.',
          ar: 'حط جنبه `Clear all slicers` أو زرار Reset Bookmark.',
        },
      ],
      takeaway: {
        en: 'Use `Apply all slicers` whenever a report page has 4+ interactive slicers.',
        ar: 'استخدم `Apply all slicers` لما تزيد السلايسرز في الصفحة.',
      },
    },
  },
  {
    id: 't2-q57',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'When a user clicks `"Cairo"` on a Region Bar Chart, your **Total Company Net Revenue KPI Card** drops to Cairo-only, and other bar charts show faded **cross-highlights**. How do you keep the Company KPI Card fixed while cleanly filtering other charts?',
      ar: 'لما بتضغط على `"Cairo"` في رسمة المناطق، كارت **إجمالي مبيعات الشركة** بيتغير للقاهرة بس، وباقي الرسومات بتعمل Highlight باهت! إزاي تثبّت الكارت وتخلي باقي الرسومات تفلتر بنظافة؟',
    },
    options: [
      { id: 'a', label: 'Use `Format -> Edit Interactions`: set the Region chart interaction to **None** on the Company KPI Card and **Filter** on the other visuals' },
      {
        id: 'b',
        label: 'Enable Bi-Directional filtering in Model View',
        whyWrong: {
          en: 'Model relationships do not control visual-to-visual highlight vs. filter behavior.',
          ar: 'العلاقات مبتتحكمش في تفاعل الرسومات (Highlight vs Filter).',
        },
      },
      {
        id: 'c',
        label: 'Delete the Region Bar Chart from Page 1',
        whyWrong: {
          en: 'You lose interactive regional analysis instead of configuring Edit Interactions.',
          ar: 'مش منطقي تمسح الرسمة والحل في Edit Interactions.',
        },
      },
      {
        id: 'd',
        label: 'Use Drillthrough on the KPI Card',
        whyWrong: {
          en: 'Drillthrough jumps to another page; it does not stop cross-filtering on the current page.',
          ar: 'الـ Drillthrough بينقلك صفحة تانية.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: '`Format -> Edit Interactions` gives 3 icons above target visuals: Filter, Highlight, and None.',
      ar: 'أيقونات `Edit Interactions` التلاتة هما: Filter و Highlight و None.',
    },
    modelAnswer: {
      coreConcept: {
        en: '`Edit Interactions` controls how each visual affects every other visual on the page.',
        ar: '`Edit Interactions` بيخليك تحدد مين يفلتر مين، ومين يفضل ثابت (`None`).',
      },
      walkthrough: [
        {
          en: 'Switching noisy bars from Highlight to `Filter` removes faded ghost bars and keeps charts clean.',
          ar: 'تحويل الـ Highlight لـ Filter بينضف شكل الأعمدة.',
        },
      ],
      takeaway: {
        en: 'Always configure `Edit Interactions` deliberately—never leave default Highlight everywhere blindly.',
        ar: 'ظبط `Edit Interactions` بإيدك على كل صفحة.',
      },
    },
  },
  {
    id: 't2-q58',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'scenario',
    difficulty: 'Core',
    prompt: {
      en: 'What is the key difference between **Drill Down** and **Drillthrough** in Power BI?',
      ar: 'إيه الفرق الجوهري بين **Drill Down** و **Drillthrough** في Power BI؟',
    },
    options: [
      { id: 'a', label: 'Drill Down explores deeper hierarchy levels (`Year -> Quarter -> Month`) inside the SAME visual; Drillthrough right-clicks an item to jump to a dedicated detail PAGE' },
      {
        id: 'b',
        label: 'Drill Down requires RLS; Drillthrough requires Power Query',
        whyWrong: {
          en: 'Neither depends on RLS or Power Query.',
          ar: 'ملهمش علاقة بـ RLS ولا Power Query.',
        },
      },
      {
        id: 'c',
        label: 'Drillthrough works only inside the Filters Pane',
        whyWrong: {
          en: 'Drillthrough is triggered by right-clicking a data point (or Drillthrough button) on a visual.',
          ar: 'الـ Drillthrough بيشتغل بكليك يمين على عنصر في الرسمة.',
        },
      },
      {
        id: 'd',
        label: 'They are identical names for the same 4 hierarchy arrows',
        whyWrong: {
          en: 'The 4 arrows belong to **Drill Down** inside a single visual; **Drillthrough** navigates across pages.',
          ar: 'الأسهم الـ 4 بتاعة الـ Drill Down جوه نفس الرسمة فقط.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Same visual hierarchy = Drill Down; cross-page deep dive = Drillthrough.',
      ar: 'جوه نفس الرسمة = Drill Down؛ الانتقال لصفحة تفاصيل تانية = Drillthrough.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Drill Down zooms deeper within one visual; Drillthrough navigates to a pre-filtered target detail page.',
        ar: 'استخدم Drill Down للتدرج الهرمي، و Drillthrough لصفحة تفاصيل الفرع أو العميل.',
      },
      walkthrough: [
        {
          en: 'In Lotus, right-clicking a Store on Page 2 drills through to a Store Coaching Detail page with automatic Back button.',
          ar: 'في لوتس كليك يمين على فرع يوديك لصفحة تفاصيله بزرار رجوع أوتوماتيك.',
        },
      ],
      takeaway: {
        en: 'Keep Page 1 clean by moving heavy store/product details onto a Drillthrough page.',
        ar: 'انقل التفاصيل التقيلة لصفحة Drillthrough.',
      },
    },
  },
  {
    id: 't2-q59',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'To stop Alexandria managers from seeing Cairo sales, an analyst puts `Region = "Alexandria"` in the Filters Pane and clicks the **eye icon (Hide filter)** before publishing. Is Cairo data secure?',
      ar: 'عشان نمنع مدير إسكندرية يشوف مبيعات القاهرة، محلل حط فلتر `Region = "Alexandria"` في الـ Filters Pane وضغط **علامة العين (Hide)**! هل الداتا كده آمنة؟',
    },
    options: [
      { id: 'a', label: 'NO! Hidden filters are UI-only, not security; you must configure **Dynamic RLS** (`[email] = USERPRINCIPALNAME()`) and test with **View As**' },
      {
        id: 'b',
        label: 'Yes, hiding a Page-level filter blocks all export and Excel access',
        whyWrong: {
          en: 'False! Hidden filters do not enforce row-level permissions in the semantic model.',
          ar: 'غلط! إخفاء الفلتر مبيمنعش الوصول للداتا في الموديل.',
        },
      },
      {
        id: 'c',
        label: 'Yes, as long as `Enable load` is turned off on `Dim_Stores`',
        whyWrong: {
          en: 'Disabling load on `Dim_Stores` removes the entire Stores table from the report!',
          ar: 'قفل Enable load على Dim_Stores هيمسح جدول الفروع كله!',
        },
      },
      {
        id: 'd',
        label: 'Only if you also add a Reset Bookmark',
        whyWrong: {
          en: 'Bookmarks control visual states, not user authorization.',
          ar: 'الـ Bookmarks ملهاش علاقة بأمان البيانات.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Real model security = **RLS** (`Manage Roles` + `View As`).',
      ar: 'الأمان الحقيقي في الموديل هو **Row-Level Security (RLS)** واختباره بـ **View As**.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Never use hidden Filters Pane rules as security; implement Static or Dynamic RLS (`USERPRINCIPALNAME()`) and verify via `View As`.',
        ar: 'إخفاء الفلتر وهم أماني؛ لازم RLS في الموديل واختبار بـ View As.',
      },
      walkthrough: [
        {
          en: 'Dynamic RLS maps each signed-in user email via `USERPRINCIPALNAME()` to their allowed region in a security table.',
          ar: 'الـ Dynamic RLS بيقرأ إيميل الموظف أوتوماتيك بـ `USERPRINCIPALNAME()` ويفتحله منطقته بس.',
        },
      ],
      takeaway: {
        en: 'Always test every RLS role with `View As` before publishing to Power BI Service.',
        ar: 'دايماً اختبر الأدوار بـ `View As` قبل الـ Publish.',
      },
    },
  },
  {
    id: 't2-q60',
    track: 'data-analysis',
    moduleId: 'da-storytelling',
    category: 'storytelling',
    difficulty: 'Core',
    prompt: {
      en: 'How does the final Lotus Egypt report organize its **4 analytical pages** (plus Mobile Layout) for clear storytelling?',
      ar: 'تقرير لوتس مصر النهائي متقسم **4 صفحات أساسية** (مع Mobile Layout) عشان السرد القصصي يطلع منظم. إيه هما الـ 4 صفحات؟',
    },
    options: [
      { id: 'a', label: '1) Executive Overview, 2) Stores & Regions, 3) Products & Categories, 4) Customers & Returns (+ Mobile Layout)' },
      {
        id: 'b',
        label: '1) Raw CSVs, 2) Applied Steps, 3) M Code, 4) Power Query Errors',
        whyWrong: {
          en: 'Those are Power Query backend screens, not business report pages.',
          ar: 'دي شاشات Power Query مش صفحات تقرير للبيزنس!',
        },
      },
      {
        id: 'c',
        label: 'All 18 visuals stacked on Page 1 with 3 empty pages',
        whyWrong: {
          en: 'Cramming 18 visuals onto 1 page causes cognitive overload and slow rendering.',
          ar: 'حشر 18 رسمة في صفحة واحدة بيهنج التقرير ويشتت المدير.',
        },
      },
      {
        id: 'd',
        label: 'Four identical copies of the same table with different colors',
        whyWrong: {
          en: 'Each page answers a distinct business domain question.',
          ar: 'كل صفحة ليها سؤال وقصة مختلفة.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Overview -> Where (Stores) -> What (Products) -> Who & Returns (Customers/Returns).',
      ar: 'ملخص تنفيذي -> الفروع -> المنتجات -> العملاء والمرتجعات.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Structured multi-page storytelling reduces cognitive load and speeds up DAX queries per page.',
        ar: 'تقسيم التقرير لـ 4 صفحات واضحة بيخلي القصة منطقية وسريعة.',
      },
      walkthrough: [
        {
          en: 'Link pages cleanly with a **Page Navigator**, **Reset Bookmark**, and **View -> Mobile Layout** for executive phones.',
          ar: 'اربطهم بـ Page Navigator وزرار Reset وجهز نسخة Mobile Layout.',
        },
      ],
      takeaway: {
        en: 'One analytical focus per page + consistent theme + Mobile Layout = production-ready BI.',
        ar: 'كل صفحة بسؤال واحد + تصميم موحد + نسخة موبايل = داشبورد احترافي.',
      },
    },
  },
];
