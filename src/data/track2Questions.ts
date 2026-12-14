import { PracticeQuestion } from '../types';

export const TRACK2_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "t2-q1",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "A logistics manager asks: *\"Our delivery delays jumped last quarter—why did that happen?\"* Which stage of the 4-type Analytics Spectrum answers **\"Why did it happen?\"**",
      "ar": "مدير اللوجستيات بيسأل: *\"تأخيرات التوصيل زادت الربع اللي فات — ليه ده حصل؟\"* أنهي مرحلة من مراحل التحليل الـ 4 بتجاوب على سؤال **\"ليه حصل؟\"**"
    },
    "options": [
      {
        "id": "a",
        "label": "Diagnostic Analytics"
      },
      {
        "id": "b",
        "label": "Descriptive Analytics",
        "whyWrong": {
          "en": "Descriptive Analytics summarizes *what happened or is happening*, not the underlying root cause.",
          "ar": "الـ Descriptive بيقولك *إيه اللي حصل*، مش *ليه* حصل."
        }
      },
      {
        "id": "c",
        "label": "Predictive Analytics",
        "whyWrong": {
          "en": "Predictive Analytics forecasts *what will happen* next, rather than diagnosing past causes.",
          "ar": "الـ Predictive بيتنبأ بـ *إيه اللي هيحصل مستقبلاً*، مش بيشخص سبب الماضي."
        }
      },
      {
        "id": "d",
        "label": "Prescriptive Analytics",
        "whyWrong": {
          "en": "Prescriptive Analytics recommends *what action we should take* to optimize outcomes.",
          "ar": "الـ Prescriptive بيقترح *إيه القرار اللي ناخده*، بعد التشخيص والتنبؤ."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Think of a doctor diagnosing *why* a patient has a fever.",
      "ar": "افتكر الدكتور اللي بيعمل Diagnosis عشان يعرف *سبب* السخونية."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Descriptive = What happened; Diagnostic = Why it happened; Predictive = What will happen; Prescriptive = What should we do.",
        "ar": "التشخيصي (Diagnostic) هو المرحلة التانية اللي بتدور على الـ Root Cause ورا الأرقام."
      },
      "walkthrough": [
        {
          "en": "You first run Descriptive Analytics (e.g., delay rate rose from 4% to 11%), then Diagnostic Analytics drills into drivers (e.g., one warehouse or carrier).",
          "ar": "الأول الـ Descriptive يقولك التأخير زاد من 4% لـ 11%، وبعدين الـ Diagnostic يكشفلك السبب (مخزن معين أو شركة شحن)."
        }
      ],
      "takeaway": {
        "en": "Always match the executive question (\"What / Why / Will / Should\") to the exact analytics stage.",
        "ar": "اربط سؤال المدير دايماً بنوع التحليل الصح قبل ما تبني الموديل."
      }
    }
  },
  {
    "id": "t2-q2",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "Nine employees in a branch earn **10,000 EGP/month**, and one executive earns **1,000,000 EGP/month**. If the executive gets a raise to **10,000,000 EGP/month**, what happens to the **Mean** and **Median**?",
      "ar": "في فرع فيه 9 موظفين مرتبهم **10,000 جنيه** ومدير مرتبه **1,000,000 جنيه**. لو المدير مرتبه زاد لـ **10,000,000 جنيه**، إيه اللي هيحصل للـ **Mean** والـ **Median**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Both Mean and Median jump sharply upward",
        "whyWrong": {
          "en": "Median depends only on middle rank position (50/50 count), so changing the top value does not move it.",
          "ar": "الـ Median بيبص على الترتيب اللي في النص بس، فزيادة أكبر رقم مش هتحركه!"
        }
      },
      {
        "id": "b",
        "label": "Mean jumps sharply; Median stays at 10,000 EGP"
      },
      {
        "id": "c",
        "label": "Median jumps while Mean stays unchanged",
        "whyWrong": {
          "en": "Exact opposite: Mean is the Balance Point pulled by extreme weights; Median is robust.",
          "ar": "العكس تماماً! الـ Mean هو اللي بيتشد بالوزن المتطرف."
        }
      },
      {
        "id": "d",
        "label": "Neither changes because 9 out of 10 values stayed at 10,000 EGP",
        "whyWrong": {
          "en": "Mean sums all values (`Sum(x - x_bar) = 0`), so any increase in one observation increases the Mean.",
          "ar": "الـ Mean بيجمع كل القيم، فأي زيادة في عنصر واحد بتزود المتوسط فوراً."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Mean is a seesaw **Balance Point**; Median is strictly the **Middle Location**.",
      "ar": "الـ Mean نقطة توازن زي الميزان، أما الـ Median فمكانه في النص بالعدد."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Mean = Balance Point (`Sum(x - x_bar) = 0`); Median = 50/50 Middle Location.",
        "ar": "الـ Mean بيتأثر بقيمة كل رقم (Balance Point)، أما الـ Median فبيحكم بالترتيب فقط."
      },
      "walkthrough": [
        {
          "en": "When sorted `[10k, 10k, 10k, 10k, 10k, 10k, 10k, 10k, 10k, 10M]`, the 5th and 6th values are still `10,000`, so `Median = 10,000`.",
          "ar": "لما نرتبهم، القيمة الخامسة والسادسة لسه 10,000 جنيه، فالـ Median هيفضل 10,000 بينما الـ Mean هينط فوق المليون!"
        }
      ],
      "takeaway": {
        "en": "For skewed salaries or order values, report Median alongside (or instead of) Mean.",
        "ar": "في الداتا الـ Skewed زي المرتبات، الـ Median هو اللي بيقول الحقيقة."
      }
    }
  },
  {
    "id": "t2-q3",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "storytelling",
    "difficulty": "Applied",
    "prompt": {
      "en": "Supplier Dawson delivers in **9–11 days** (`Mean = 10`). Supplier J.C. Clark delivers in **7–15 days** (`Mean = 10`). A junior says *\"They are equally reliable.\"* How should you respond?",
      "ar": "المورد Dawson بيسلم في **9–11 يوم** (`Mean = 10`)، والمورد J.C. Clark بيسلم في **7–15 يوم** (`Mean = 10`). محلل قال الاتنين نفس الكفاءة. ترد عليه بإيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Agree, because identical Means guarantee identical factory lead times",
        "whyWrong": {
          "en": "Dr. Shady trap: *\"هو الـ Mean لوحده يكفي؟\"* Identical Means can hide huge operational variance.",
          "ar": "فخ د. شادي الشهير: تساوي الـ Mean ممكن يخبي وراه تشتت يوقف المصنع!"
        }
      },
      {
        "id": "b",
        "label": "Pick Clark strictly because its minimum (7 days) is faster than Dawson (9 days)",
        "whyWrong": {
          "en": "Chasing a 7-day best case ignores the 15-day worst-case tail that causes stockouts.",
          "ar": "الـ 7 أيام مش هتفيدك لما يتأخر عليك لـ 15 يوم ويعطل خط الإنتاج!"
        }
      },
      {
        "id": "c",
        "label": "Prefer Dawson: tight dispersion avoids 15-day stockouts"
      },
      {
        "id": "d",
        "label": "Delete the 15-day deliveries from Clark data as outliers before comparing",
        "whyWrong": {
          "en": "Deleting genuine supplier delays falsifies reliability metrics and causes real-world stockouts.",
          "ar": "مسح أيام التأخير الحقيقية تزوير للداتا وهيخليك تاخد قرار غلط."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Remember Dr. Shady Two Suppliers example from Chapter 3!",
      "ar": "افتكر مثال الموردين في محاضرة شابتر 3!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Central tendency without dispersion hides supply-chain risk.",
        "ar": "لازم نقيم أي مورد بالـ Mean مع مقاييس التشتت (Range / Variance / SD)."
      },
      "walkthrough": [
        {
          "en": "Dawson Range is 2 days (9–11), supporting lean Just-in-Time inventory. Clark Range is 8 days (7–15), forcing costly safety stock.",
          "ar": "Dawson متوقع جداً (مدى يومين)، أما Clark مداه 8 أيام وده خطر على المخزون."
        }
      ],
      "takeaway": {
        "en": "Never compare vendors or teams using Mean alone—always pair Location with Spread.",
        "ar": "دايماً اعرض الـ SD أو الـ Range جنب الـ Mean قدام الـ Manager."
      }
    }
  },
  {
    "id": "t2-q4",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "scenario",
    "difficulty": "Tricky",
    "prompt": {
      "en": "University A scores range **60–100** (`Mean = 75, SD = 10.8`). University B scores range **40–120** (`Mean = 75, SD = 23.7`). Which interpretation is **most accurate**?",
      "ar": "درجات جامعة A من **60 لـ 100** (`Mean = 75, SD = 10.8`)، وجامعة B من **40 لـ 120** (`Mean = 75, SD = 23.7`). أنهي تفسير أدق للإدارة؟"
    },
    "options": [
      {
        "id": "a",
        "label": "University A is strictly better in every scenario because its SD is smaller",
        "whyWrong": {
          "en": "Depends on your goal: if hiring top 1% R&D talent (>105), University B actually produces elite outliers up to 120!",
          "ar": "حسب هدفك: لو بتدور على عباقرة فوق 105، جامعة B فيها لحد 120 بينما جامعة A سقفها 100!"
        }
      },
      {
        "id": "b",
        "label": "Both universities have identical talent distributions because Mean = 75",
        "whyWrong": {
          "en": "SD of 23.7 vs 10.8 shows radically different spread.",
          "ar": "فرق الـ SD (23.7 مقابل 10.8) يثبت إن التوزيع مختلف تماماً."
        }
      },
      {
        "id": "c",
        "label": "University B students cheated because scores reached 120",
        "whyWrong": {
          "en": "120 is a bonus-inclusive scale ceiling in the example, not automatic fraud.",
          "ar": "الـ 120 في المثال بتمثل شريحة التفوق الأقصى، مش دليل غش."
        }
      },
      {
        "id": "d",
        "label": "Univ A sets a 60 floor; Univ B mixes fails (40) & highs (120)"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Think about hiring for reliability vs. hiring rare elite talent—and remember confounding factors.",
      "ar": "فكر: عايز ضمان جودة ولا عباقرة؟ وخد بالك من صعوبة الامتحان كـ Confounding Factor."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "High SD = both higher downside risk and higher upside ceiling; also control for confounding variables.",
        "ar": "الـ SD العالي معناه خطر سقوط وفي نفس الوقت فرصة وجود عباقرة، ولازم نراجع العوامل التانية زي صعوبة الامتحان."
      },
      "walkthrough": [
        {
          "en": "Dr. Shady stresses that raw score spread cannot be judged in a vacuum without knowing the hiring goal and exam difficulty.",
          "ar": "د. شادي بيأكد إن التفسير بيعتمد على قرارك وكمان على عامل تالت زي صعوبة الامتحان."
        }
      ],
      "takeaway": {
        "en": "Pair statistical spread with decision context and check confounding factors.",
        "ar": "فسر الـ SD حسب هدف البيزنس وتحقق من العوامل المؤثرة."
      }
    }
  },
  {
    "id": "t2-q5",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "edge-case",
    "difficulty": "Core",
    "prompt": {
      "en": "A call center team has resolution scores clustered tightly between **52% and 55%** every single week (`SD = 1.1%`). How does Dr. Shady classify this?",
      "ar": "فريق خدمة عملاء درجاته ثابتة جداً كل أسبوع ما بين **52% و 55%** (`SD = 1.1%`). د. شادي بيصنف الحالة دي إيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Negative Stability (tight spread around a weak Mean)"
      },
      {
        "id": "b",
        "label": "Positive Stability, because low SD always means high quality",
        "whyWrong": {
          "en": "Low SD around poor grades (C/C- or 52–55%) is consistent underperformance, not success.",
          "ar": "الثبات على درجة وحشة مش نجاح!"
        }
      },
      {
        "id": "c",
        "label": "High Variance Outlier Cluster",
        "whyWrong": {
          "en": "SD = 1.1% is very low variance, not high variance.",
          "ar": "SD = 1.1% ده تشتت قليل جداً مش عالي."
        }
      },
      {
        "id": "d",
        "label": "Right-Skewed Dispersion",
        "whyWrong": {
          "en": "52–55% tight clustering indicates low spread, not right skewness.",
          "ar": "ده تقارب شديد حول المتوسط، ملوش علاقة بـ Right Skew."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Stability can be **Positive** (consistent A+) or **Negative** (consistent C-/fail).",
      "ar": "الثبات نوعين: إيجابي (ثابت على الامتياز) أو سلبي (ثابت على الفشل)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Low dispersion is only good when the Mean is at a desirable target (**Positive Stability**).",
        "ar": "الـ Negative Stability معناه إن الفريق ثابت على أداء ضعيف وبيحتاج تدخل جذري في النظام."
      },
      "walkthrough": [
        {
          "en": "If a student gets C- every semester, SD is ~0, which proves systemic stagnation (**Negative Stability**).",
          "ar": "زي الطالب اللي بيجيب مقبول كل ترم بالمللي — الـ SD عنده قليل بس ده ثبات سلبي!"
        }
      ],
      "takeaway": {
        "en": "Always inspect Mean (level) BEFORE celebrating low SD (stability).",
        "ar": "بص على الـ Mean الأول قبل ما تفرح إن الـ SD قليل."
      }
    }
  },
  {
    "id": "t2-q6",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Tricky",
    "prompt": {
      "en": "In the Ideal Children survey: Men = `[0, 0, 0, 2, 4, 4, 4]` (`Mean=2, Range=4, SD=2.0`) vs. Women = `[0, 2, 2, 2, 2, 2, 4]` (`Mean=2, Range=4, SD=1.2`). What does this prove?",
      "ar": "في استبيان عدد الأطفال: الرجالة `[0,0,0,2,4,4,4]` (`Mean=2, Range=4, SD=2.0`) والستات `[0,2,2,2,2,2,4]` (`Mean=2, Range=4, SD=1.2`). ده بيثبت إيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Range is completely sufficient whenever Mean is equal",
        "whyWrong": {
          "en": "Both have `Mean = 2` AND `Range = 4`, yet their internal distributions are opposite!",
          "ar": "الاتنين نفس الـ Mean ونفس الـ Range (4)، ومع ذلك التوزيع الداخلي مختلف تماماً!"
        }
      },
      {
        "id": "b",
        "label": "Range uses 2 extremes; SD captures Women clustering at 2"
      },
      {
        "id": "c",
        "label": "Men have more outliers than Women",
        "whyWrong": {
          "en": "Min=0 and Max=4 are identical in both groups; Men are polarized at 0 and 4, not outliers.",
          "ar": "أكبر وأصغر رقم هما 0 و 4 في الاتنين؛ الرجالة متقسمين طرفين (Polarized) مش Outliers."
        }
      },
      {
        "id": "d",
        "label": "Variance must have been computed with n instead of n - 1",
        "whyWrong": {
          "en": "Both groups have `n = 7`; the SD difference (2.0 vs 1.2) comes purely from internal clustering around 2.",
          "ar": "الفرق (2.0 مقابل 1.2) سببه تجمع القيم حوالين 2 عند الستات، مش خطأ في المقام."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "`Range = Max - Min` ignores the middle 5 observations!",
      "ar": "الـ Range بيبص على الأول والأخير وينسى كل اللي في النص!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Range uses only 2 points; Standard Deviation uses every point distance from the Mean.",
        "ar": "الـ Range أعمى عن التوزيع الداخلي، أما الـ SD بيقيس بُعد كل نقطة عن الـ Mean."
      },
      "walkthrough": [
        {
          "en": "Women have five `2`s right on the Mean (zero deviation), shrinking SD to 1.2. Men sit mostly at `0` and `4` (deviation +/-2), pushing SD to 2.0.",
          "ar": "الستات عندهم خمس قيم بـ 2 (انحراف صفر عن المتوسط)، أما الرجالة فمعظمهم عند 0 و 4 فالتشتت أعلى."
        }
      ],
      "takeaway": {
        "en": "Never rely on Range alone—pair it with SD or IQR.",
        "ar": "الـ Range أضعف مقياس تشتت؛ اعتمد على الـ SD أو الـ IQR."
      }
    }
  },
  {
    "id": "t2-q7",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "bug-hunt",
    "difficulty": "Tricky",
    "prompt": {
      "en": "An analyst finds 400 missing `customer_income` cells and an extreme `$40,000` order. They immediately fill all nulls with `Mean` and delete the `$40,000` row. Why does Dr. Shady say **\"دي أسوأ حاجة ممكن نعملها\"**?",
      "ar": "محلل لقى 400 خانة دخل فاضية وأوردر بـ `$40,000`. قام معوّض الفراغات بالـ `Mean` ومسح أوردر الـ 40,000 فوراً! ليه د. شادي بيقول **\"دي أسوأ حاجة ممكن نعملها\"**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Because Median should be used blindly instead of Mean without any investigation",
        "whyWrong": {
          "en": "Even Median imputation without diagnosing MCAR/MAR/MNAR can distort relationships.",
          "ar": "التعويض العمياني بأي مقياس من غير تشخيص سبب الغياب غلط."
        }
      },
      {
        "id": "b",
        "label": "Because `$40,000` is always a currency conversion bug in Power Query",
        "whyWrong": {
          "en": "It could be genuine B2B wholesale or fraud—you must investigate before assuming it is a bug.",
          "ar": "ممكن يكون عميل B2B حقيقي أو عملية احتيال — لازم تحقق الأول!"
        }
      },
      {
        "id": "c",
        "label": "Mean imputation skews variance; deletion risks VIP/fraud loss"
      },
      {
        "id": "d",
        "label": "Because Power BI cannot plot charts when nulls exist",
        "whyWrong": {
          "en": "Power BI handles nulls natively; the issue is analytical bias and lost business value.",
          "ar": "Power BI بيتعامل مع الـ Null عادي، المشكلة في تشويه التحليل وضياع الداتا."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Think about the 4-step missingness check and Outlier Root Cause verification.",
      "ar": "افتكر خطوات تشخيص الـ Missingness وفحص سبب الـ Outlier قبل الحذف."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Diagnose missingness (MCAR/MAR/MNAR) and verify outlier root causes (Error vs. Fraud vs. VIP/B2B) before modifying data.",
        "ar": "قبل ما تمسح أو تعوض، افهم سبب غياب الداتا وحقق في الأرقام الشاذة هل هي غلطة ولا عميل كبير ولا Fraud."
      },
      "walkthrough": [
        {
          "en": "Artificial Mean spikes collapse true variance and mask systematic non-response (MNAR). Deleting `$40k` blindly erases high-value B2B orders or hides fraud.",
          "ar": "التعويض بالـ Mean بيكدس الداتا في النص ويبوظ الـ Variance، ومسح الـ 40 ألف ممكن يمسح أهم عملاء الشركة!"
        }
      ],
      "takeaway": {
        "en": "Investigate first, segment or flag second, delete ONLY confirmed data-entry errors.",
        "ar": "شخّص الأول، صنّف تاني، ومتحذفش غير الخطأ المؤكد."
      }
    }
  },
  {
    "id": "t2-q8",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "edge-case",
    "difficulty": "Applied",
    "prompt": {
      "en": "A manager sees `SD = 450 EGP` on electronics prices (ranging from 300 EGP cables to 2,500 EGP headphones) and shouts: *\"Our dataset is full of outliers—delete everything far from the Mean!\"* What is the flaw?",
      "ar": "مدير شاف `SD = 450` في أسعار الإلكترونيات (من كابلات بـ 300 لسماعات بـ 2,500) وقالك: *\"الداتا مليانة Outliers — امسح كل البعيد عن المتوسط!\"* إيه الغلط هنا؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Only Z-scores below 0 can be outliers",
        "whyWrong": {
          "en": "Outliers can appear in either tail (`|Z| > 3` or beyond `1.5 * IQR` fences).",
          "ar": "الـ Outliers ممكن تكون فوق أو تحت (`|Z| > 3`)."
        }
      },
      {
        "id": "b",
        "label": "Standard Deviation cannot be computed on prices in EGP",
        "whyWrong": {
          "en": "SD is specifically designed to share the original unit (EGP).",
          "ar": "بالعكس، الـ SD وحدته هي نفس وحدة الداتا (جنيه)."
        }
      },
      {
        "id": "c",
        "label": "Prices must always follow a Uniform distribution",
        "whyWrong": {
          "en": "Product prices naturally vary across categories and tiers.",
          "ar": "تنوع أسعار المنتجات طبيعي ومش لازم يكون Uniform."
        }
      },
      {
        "id": "d",
        "label": "Confusing natural cross-tier Variation with Outliers"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Natural spread across product tiers != isolated data errors.",
      "ar": "تنوع الفئات الطبيعية (Variation) مش معناه قيم شاذة (Outliers)!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Never confuse **High Variation** (legitimate spread across segments) with **Outliers** (isolated extreme anomalies).",
        "ar": "التشتت الطبيعي بين منتجات رخيصة وغالية ده Variation سليم، مش Outliers."
      },
      "walkthrough": [
        {
          "en": "Grouping cables and headphones together widens SD naturally; segmenting by subcategory reveals tight, normal pricing within each tier.",
          "ar": "لو قسمتهم حسب Subcategory هتلاقي كل فئة أسعارها منطقية ومتقاربة."
        }
      ],
      "takeaway": {
        "en": "Segment mixed populations before testing for outliers.",
        "ar": "افصل الفئات المختلفة قبل ما تدور على Outliers."
      }
    }
  },
  {
    "id": "t2-q9",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "When computing **Sample Variance** (s²) from a sample of size n, why do we divide the sum of squared deviations by `n - 1` instead of `n`?",
      "ar": "عند حساب **تباين العينة** (`Sample Variance`, s²) لعينة حجمها n، ليه بنقسم مجموع مربعات الانحرافات على `n - 1` بدل `n`؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Bessel correction (n - 1 df) avoids underestimating variance"
      },
      {
        "id": "b",
        "label": "To convert squared units back into original units",
        "whyWrong": {
          "en": "Taking the square root (`sqrt(s^2)`) restores original units—that is Standard Deviation, not `n - 1`.",
          "ar": "إرجاع الوحدة لأصلها بيحصل بالجذر التربيعي (SD)، مش بالقسمة على n - 1."
        }
      },
      {
        "id": "c",
        "label": "Because one row in every sample is assumed to be an outlier",
        "whyWrong": {
          "en": "`n - 1` reflects degrees of freedom lost by estimating `x_bar` from the sample, not outlier removal.",
          "ar": "الـ `n - 1` سببه درجات الحرية (Degrees of Freedom) مش حذف Outlier."
        }
      },
      {
        "id": "d",
        "label": "To force Variance to always stay between -1 and +1",
        "whyWrong": {
          "en": "Pearson Correlation `r` is bounded in `[-1, +1]`; Variance is unbounded and `>= 0`.",
          "ar": "اللي محصور بين -1 و +1 هو معامل الارتباط `r`، أما الـ Variance فأكبر من أو يساوي صفر."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Estimating the sample mean `x_bar` uses up 1 degree of freedom.",
      "ar": "استخدام متوسط العينة `x_bar` بيستهلك درجة حرية واحدة."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Dividing by `n - 1` gives an unbiased estimate of population variance.",
        "ar": "القسمة على `n - 1` (Bessel correction) بتمنع تقييم التشتت بأقل من حقيقته في العينة."
      },
      "walkthrough": [
        {
          "en": "Because deviations from the sample mean always sum to zero, knowing `n - 1` deviations automatically fixes the last one.",
          "ar": "لأن مجموع الانحرافات دايماً صفر، فلو عرفت `n - 1` قيمة الأخيرة بتتحدد لوحدها."
        }
      ],
      "takeaway": {
        "en": "Use `n - 1` for sample variance/SD and `sqrt` to return from squared units to business units.",
        "ar": "اقسم على `n - 1` للعينة، وخد الجذر عشان ترجع للوحدة الأصلية."
      }
    }
  },
  {
    "id": "t2-q10",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "Order delivery times have `Q1 = 2 days`, `Median (Q2) = 4 days`, `Q3 = 5 days`, and `Max = 19 days`. What is the **IQR**, and what percentage of deliveries fall inside `[Q1, Q3]`?",
      "ar": "أوقات التوصيل فيها `Q1 = 2`، `Median = 4`، `Q3 = 5`، `Max = 19`. قيمة **IQR** كام، وبتمثل كام في المية من الداتا؟"
    },
    "options": [
      {
        "id": "a",
        "label": "IQR = 17 days, covering 95% of deliveries",
        "whyWrong": {
          "en": "17 is closer to Range (`Max - Min`), not `Q3 - Q1`.",
          "ar": "ده قريب من الـ Range، الـ IQR هو `Q3 - Q1`."
        }
      },
      {
        "id": "b",
        "label": "IQR = 3 days, covering the middle 50% of deliveries"
      },
      {
        "id": "c",
        "label": "IQR = 4 days, covering 68% of deliveries",
        "whyWrong": {
          "en": "68% is the Empirical Rule for `Mean +/- 1 SD` on Normal data, not IQR.",
          "ar": "الـ 68% بتاعة القاعدة التجريبية للـ `SD`، والـ IQR دايماً `5 - 2 = 3`."
        }
      },
      {
        "id": "d",
        "label": "IQR = 2 days, covering the bottom 25% of deliveries",
        "whyWrong": {
          "en": "`Q3 - Q1 = 5 - 2 = 3`, spanning from the 25th to 75th percentile (middle 50%).",
          "ar": "الـ IQR بين الـ 25% والـ 75% يعني الـ 50% اللي في النص."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "`IQR = Q3 - Q1`.",
      "ar": "احسب `Q3 - Q1` وافتكر إن بين الربع الأول والتالت نص الداتا."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`IQR = Q3 - Q1` measures the middle 50% spread and resists extreme tails.",
        "ar": "الـ IQR = `5 - 2 = 3` أيام، وبيقيس تشتت الـ 50% الوسطى بعيداً عن الـ Outliers."
      },
      "walkthrough": [
        {
          "en": "Upper Tukey fence = `Q3 + 1.5 * IQR = 5 + 4.5 = 9.5 days`, so `19 days` is flagged as an extreme delay outlier without corrupting IQR.",
          "ar": "الحد الأعلى للـ Tukey Fence = `5 + 1.5*3 = 9.5` يوم، يعني الـ 19 يوم Outlier ومأثرش على الـ IQR!"
        }
      ],
      "takeaway": {
        "en": "Pair Median with IQR whenever extreme tails exist.",
        "ar": "استخدم Median + IQR مع أي داتا فيها ذيول متطرفة."
      }
    }
  },
  {
    "id": "t2-q11",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "An analyst checks a regional sales histogram and sees **Mean = 820 EGP**, **Median = 610 EGP**, and **Mode = 500 EGP**. Which skewness shape describes this distribution?",
      "ar": "محلل بص على أرقام المبيعات لقى: **Mean = 820**، **Median = 610**، و **Mode = 500**. شكل التوزيع ده إيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Left-Skewed (Negative Skew), because the tail pulls downward",
        "whyWrong": {
          "en": "In Left-Skewed data, the left tail pulls `Mean < Median < Mode`. Here `Mean > Median > Mode`.",
          "ar": "في الـ Left-Skewed الديل الشمال بيشد الـ Mean يبقى *أقل* من الـ Median، هنا العكس!"
        }
      },
      {
        "id": "b",
        "label": "Perfectly Symmetric Normal Distribution",
        "whyWrong": {
          "en": "Symmetric Normal distributions have `Mean = Median = Mode`.",
          "ar": "في التوزيع المتماثل التلاتة بيساووا بعض."
        }
      },
      {
        "id": "c",
        "label": "Right-Skewed (Positive): Mean > Median > Mode"
      },
      {
        "id": "d",
        "label": "Zero Variance Distribution",
        "whyWrong": {
          "en": "Zero variance means every single observation is identical.",
          "ar": "التشتت الصفري معناه كل الأرقام زي بعض بالظبط."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Skewness direction always points toward the **long tail** (and the Mean follows the tail).",
      "ar": "اتجاه الالتواء دايماً ناحية الديل الطويل، والـ Mean بيجري ورا الديل."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Right-Skewed -> long right tail -> `Mean > Median > Mode`.",
        "ar": "لما تلاقي `Mean > Median > Mode` يبقى في ديل طويل ناحية اليمين (Right-Skewed)."
      },
      "walkthrough": [
        {
          "en": "High-ticket orders pull the Mean (820) well above the typical shopper Median (610).",
          "ar": "الفواتير الكبيرة سحبت الـ Mean لـ 820 بعيد عن الـ Median (610)."
        }
      ],
      "takeaway": {
        "en": "Compare Mean vs. Median instantly to diagnose skew direction.",
        "ar": "مقارنة سريعة بين Mean و Median بتكشف اتجاه الـ Skew فوراً."
      }
    }
  },
  {
    "id": "t2-q12",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "Exam scores are roughly bell-shaped with **Mean = 70** and **SD = 8**. Using the **Empirical Rule**, approximately what % of students scored between **54 and 86**?",
      "ar": "درجات امتحان توزيعها طبيعي (Bell-shaped) بـ **Mean = 70** و **SD = 8**. حسب **Empirical Rule**، تقريباً كام % من الطلبة جابوا بين **54 و 86**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "68%",
        "whyWrong": {
          "en": "68% covers `Mean +/- 1 SD` (`62` to `78`), not `54` to `86`.",
          "ar": "68% ده نطاق `+/- 1 SD` يعني من 62 لـ 78 بس."
        }
      },
      {
        "id": "b",
        "label": "50%",
        "whyWrong": {
          "en": "50% is the IQR (`Q1` to `Q3`), whereas `70 +/- 16` is 2 standard deviations.",
          "ar": "50% ده الـ IQR، لكن `70 +/- 16` ده 2 SD."
        }
      },
      {
        "id": "c",
        "label": "99.7%",
        "whyWrong": {
          "en": "99.7% covers `Mean +/- 3 SD` (`46` to `94`).",
          "ar": "99.7% ده نطاق `+/- 3 SD` يعني من 46 لـ 94."
        }
      },
      {
        "id": "d",
        "label": "95%"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "`70 - 2*(8) = 54` and `70 + 2*(8) = 86`.",
      "ar": "احسب `70 +/- (2 * 8)` وشوف نسبة القاعدة التجريبية لـ 2 SD."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Empirical Rule: 68% within `+/- 1s`, **95% within `+/- 2s`**, ~99.7% within `+/- 3s`.",
        "ar": "القاعدة التجريبية: 68% جوه 1 SD، و **95% جوه 2 SD**، و 99.7% جوه 3 SD."
      },
      "walkthrough": [
        {
          "en": "Distance = `86 - 70 = 16`, and `16 / 8 = 2` standard deviations on both sides -> ~95%.",
          "ar": "المسافة 16 درجة على الناحيتين، يعني `16 / 8 = 2 SD` -> النسبة 95%."
        }
      ],
      "takeaway": {
        "en": "Knowing 68 / 95 / 99.7 lets you flag `|Z| > 2` (unusual) and `|Z| > 3` (extreme) instantly.",
        "ar": "احفظ 68 / 95 / 99.7 عشان تميز القيم النادرة والشاذة بسرعة."
      }
    }
  },
  {
    "id": "t2-q13",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "Candidate A scored **85** in Statistics (`Mean = 75, SD = 5`). Candidate B scored **1320** on an aptitude test (`Mean = 1100, SD = 110`). Using **Z-Score**, who performed relatively better?",
      "ar": "مرشح A جاب **85** في الإحصاء (`Mean = 75, SD = 5`)، ومرشح B جاب **1320** في اختبار قدرات (`Mean = 1100, SD = 110`). باستخدام **Z-Score**، مين تفوّق نسبياً؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Both performed identically (both Z = +2.00)"
      },
      {
        "id": "b",
        "label": "Candidate B performed better because 1320 > 85",
        "whyWrong": {
          "en": "Comparing raw numbers across different scales (100 vs 1600) is an apples-to-oranges mistake.",
          "ar": "مقارنة 1320 بـ 85 مقارنة غلط لأن المقياسين مختلفين تماماً!"
        }
      },
      {
        "id": "c",
        "label": "Candidate A performed better (`Z = +2.5` vs `Z = +1.5`)",
        "whyWrong": {
          "en": "Check math: `(85 - 75)/5 = 2.0` and `(1320 - 1100)/110 = 220/110 = 2.0`.",
          "ar": "احسبها تاني: `(85-75)/5 = 2` و `(1320-1100)/110 = 2`."
        }
      },
      {
        "id": "d",
        "label": "Z-Score cannot compare exams with different maximum scores",
        "whyWrong": {
          "en": "Standardizing across different scales is the exact purpose of Z-Scores!",
          "ar": "بالعكس، توحيد المقاييس المختلفة هو السبب الرئيسي لوجود Z-Score."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Compute `z = (x - mean) / s` for each candidate.",
      "ar": "احسب `z = (x - mean) / s` لكل واحد."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Z-score puts completely different scales onto a common unitless SD scale.",
        "ar": "الـ Z-Score بيخليك تقارن درجات من مقاييس مختلفة بعدالة."
      },
      "walkthrough": [
        {
          "en": "`z_A = (85 - 75) / 5 = +2.0`; `z_B = (1320 - 1100) / 110 = +2.0`. Both sit at the exact same relative standing (+2 SD).",
          "ar": "الاتنين طلعوا `+2.0 SD` فوق المتوسط بتاعهم — يعني مستواهم النسبي متساوي بالظبط!"
        }
      ],
      "takeaway": {
        "en": "Never compare raw metrics across different scales without standardizing via Z-score.",
        "ar": "متقارنش أرقام من مقاييس مختلفة من غير Z-Score."
      }
    }
  },
  {
    "id": "t2-q14",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "An analyst computes `Cov(AdSpend_EGP, Sales_EGP) = 450,000` and claims: *\"450,000 proves an ultra-strong relationship!\"* When converted to USD, Covariance drops to `180`. What went wrong?",
      "ar": "محلل حسب `Cov(AdSpend_EGP, Sales_EGP) = 450,000` وقالك الرقم الضخم ده يثبت علاقة قوية جداً! ولما حول الفلوس لدولار الرقم بقى `180`! إيه المشكلة؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Covariance can only be negative when currencies change",
        "whyWrong": {
          "en": "Positive currency scaling keeps the sign positive; only the magnitude explodes or shrinks with unit size.",
          "ar": "تغيير العملة مبيغيرش الإشارة، بس بيغير الحجم لأن الـ Covariance معتمد على الوحدة."
        }
      },
      {
        "id": "b",
        "label": "Covariance is unit-dependent; use normalized Pearson r"
      },
      {
        "id": "c",
        "label": "Dividing by n - 1 caused the drop from 450,000 to 180",
        "whyWrong": {
          "en": "Sample size `n` did not change—the currency unit scale (`EGP` vs `USD`) changed by ~50x squared (`2500x`).",
          "ar": "حجم العينة متغيرش؛ اللي غير الرقم هو مربع فرق العملة!"
        }
      },
      {
        "id": "d",
        "label": "USD values require Spearman rank instead of Covariance",
        "whyWrong": {
          "en": "Pearson `r` solves the unit scaling problem directly by dividing by `s_X * s_Y`.",
          "ar": "Pearson `r` بيحل مشكلة الوحدات مباشرة بالقسمة على `s_X * s_Y`."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Look at `r = Cov(X, Y) / (s_X * s_Y)`.",
      "ar": "بص على معادلة `Pearson r = Cov(X, Y) / (s_X * s_Y)`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Covariance reveals **direction** (+/-), NOT **strength**. Pearson `r` is dimensionless in `[-1, +1]`.",
        "ar": "الـ Covariance بيوضح الاتجاه بس، أما قوة العلاقة فلازم تقيسها بـ Pearson `r`."
      },
      "walkthrough": [
        {
          "en": "Multiplying both X and Y by 50 (USD -> EGP) multiplies Covariance by `50 * 50 = 2,500`, whereas Pearson `r` cancels units out completely.",
          "ar": "لما بتضرب متغيرين في 50، الـ Covariance بيتضرب في `2500`، لكن `r` بيفضل ثابت في `[-1, +1]`."
        }
      ],
      "takeaway": {
        "en": "Report Pearson `r` (never raw Covariance) to executives when judging relationship strength.",
        "ar": "اعرض Pearson `r` في التقارير مش الـ Covariance الخام."
      }
    }
  },
  {
    "id": "t2-q15",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "edge-case",
    "difficulty": "Tricky",
    "prompt": {
      "en": "Two store metrics have **Pearson `r = +0.91`**: monthly ice-cream sales and monthly AC repair tickets. What should an analyst conclude?",
      "ar": "لقينا ارتباط قوي جداً **Pearson `r = +0.91`** بين مبيعات الآيس كريم وأعطال التكييفات الشهرية. المحلل يستنتج إيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Ice-cream consumption causes air conditioners to break down",
        "whyWrong": {
          "en": "Classic correlation != causation fallacy!",
          "ar": "وقعت في فخ Correlation implies Causation!"
        }
      },
      {
        "id": "b",
        "label": "A calculation bug, because unrelated products cannot have r > 0.5",
        "whyWrong": {
          "en": "Spurious/confounded correlations frequently exceed 0.90 in time-series data.",
          "ar": "عادي جداً متغيرين غير مرتبطين سببياً يطلع بينهم r > 0.9 بسبب عامل مشترك."
        }
      },
      {
        "id": "c",
        "label": "Strong linear association via a Confounder, NOT causation"
      },
      {
        "id": "d",
        "label": "Discounting ice cream will reduce AC repair costs",
        "whyWrong": {
          "en": "Acting on a non-causal correlation wastes money and fixes nothing.",
          "ar": "أي قرار مبني على سببية وهمية هيضيع فلوس الشركة."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "What third variable rises in July and August alongside both metrics?",
      "ar": "إيه العامل التالت (Confounding Variable) اللي بيزيد في الصيف ويرفع الاتنين؟"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Correlation measures linear co-movement, never causation; always hunt for confounding variables.",
        "ar": "الارتباط القوي مش معناه سببية؛ دور دايماً على الـ Confounding Variable."
      },
      "walkthrough": [
        {
          "en": "Summer temperature drives both ice-cream demand and AC compressor load simultaneously.",
          "ar": "درجة الحرارة هي السبب الحقيقي ورا الاتنين."
        }
      ],
      "takeaway": {
        "en": "Also remember Pearson `r` only detects linear patterns (`r ~ 0` can still hide a U-shaped curve).",
        "ar": "وافتكر كمان إن Pearson `r` بيقيس الخط المستقيم بس ومبيشوفش العلاقات المنحنية."
      }
    }
  },
  {
    "id": "t2-q16",
    "track": "data-analysis",
    "moduleId": "da-ch3-descriptive",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "Before fitting any predictive ML model or executive KPI dashboard, what is the correct early workflow order in Chapter 3?",
      "ar": "قبل ما تبني أي Predictive Model أو داشبورد في شابتر 3، إيه الترتيب الصح للخطوات الأولية؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Skip Descriptive Analysis whenever Power BI visuals look clean",
        "whyWrong": {
          "en": "Descriptive stats catch skew, missingness, and scale traps that visuals alone can hide.",
          "ar": "الـ Descriptive يكشف التواء الداتا ومشاكلها قبل العرض."
        }
      },
      {
        "id": "b",
        "label": "Predictive Modeling -> Data Preprocessing -> Descriptive Analysis",
        "whyWrong": {
          "en": "Training ML on dirty, unexplored data produces garbage-in, garbage-out.",
          "ar": "لو بنيت موديل على داتا مش متفحوصة ولا متنضفة هيطلع نتايج مضللة."
        }
      },
      {
        "id": "c",
        "label": "Prescriptive Optimization -> EDA -> Descriptive Analysis",
        "whyWrong": {
          "en": "Prescriptive is the final stage of analytics, never the first step.",
          "ar": "الـ Prescriptive آخر مرحلة مش الأولى."
        }
      },
      {
        "id": "d",
        "label": "EDA -> Data Preprocessing -> Descriptive Analysis"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Explore first, clean second, summarize third.",
      "ar": "استكشف الأول (EDA)، نضف تاني (Preprocessing)، ولخص تالت (Descriptive)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "EDA -> Data Preprocessing -> Descriptive Analysis is the foundation before Modeling/Prescriptive action.",
        "ar": "الاستكشاف ثم التنظيف ثم التحليل الوصفي هو الأساس السليم."
      },
      "walkthrough": [
        {
          "en": "EDA spots nulls/types/outliers, Preprocessing cleans them safely, and Descriptive Analysis summarizes location, spread, and correlation.",
          "ar": "الـ EDA بيكشف العيوب، التنظيف بيعالجها، والـ Descriptive بيلخص الصورة."
        }
      ],
      "takeaway": {
        "en": "Never jump straight to modeling without EDA and Preprocessing.",
        "ar": "أوعى تنط على الموديل قبل EDA والتنظيف."
      }
    }
  },
  {
    "id": "t2-q17",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "In Chapter 4, Gartner, Oracle, and SAP use different acronyms (`CPM`, `EPM`, `SEM`) for the same discipline that aligns strategy with KPIs. What is the umbrella term?",
      "ar": "في شابتر 4، شركات زي Gartner و Oracle و SAP بتستخدم مسميات مختلفة (`CPM`, `EPM`, `SEM`) لنفس المنظومة اللي بتربط الاستراتيجية بالـ KPIs. إيه الاسم العام؟"
    },
    "options": [
      {
        "id": "a",
        "label": "BPM (Business Performance Management)"
      },
      {
        "id": "b",
        "label": "OLTP (Online Transaction Processing)",
        "whyWrong": {
          "en": "OLTP is operational transactional databases, not performance management.",
          "ar": "OLTP ده قواعد بيانات العمليات اليومية مش إدارة الأداء."
        }
      },
      {
        "id": "c",
        "label": "ETL (Extract, Transform, Load)",
        "whyWrong": {
          "en": "ETL is data engineering movement/cleaning, not the strategic KPI management discipline.",
          "ar": "ETL ده نقل وتنظيف الداتا مش منظومة إدارة الأداء."
        }
      },
      {
        "id": "d",
        "label": "RLS (Row-Level Security)",
        "whyWrong": {
          "en": "RLS is Power BI access control.",
          "ar": "RLS ده صلاحيات أمان الداتا في Power BI."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Business Performance Management = BPM.",
      "ar": "اختصار Business Performance Management."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "BPM (also called CPM by Gartner, EPM by Oracle, SEM by SAP) turns strategic goals into measurable KPIs.",
        "ar": "BPM هي المظلة اللي بتضم CPM و EPM و SEM لقياس تنفيذ الاستراتيجية."
      },
      "walkthrough": [
        {
          "en": "KPIs sit inside BPM to track whether operations are moving toward strategic targets.",
          "ar": "الـ KPIs هي العدادات اللي جوه منظومة الـ BPM."
        }
      ],
      "takeaway": {
        "en": "Every KPI must link to a BPM strategic objective—not exist just for decoration.",
        "ar": "كل KPI لازم يخدم هدف استراتيجي واضح."
      }
    }
  },
  {
    "id": "t2-q18",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "storytelling",
    "difficulty": "Core",
    "prompt": {
      "en": "A fleet supervisor reports: *\"Our vans consumed 5,000 liters of fuel this month.\"* Why does Chapter 4 reject this as a KPI, and what turns it into a real KPI?",
      "ar": "مشرف أسطول قال: *\"عربياتنا استهلكت 5,000 لتر بنزين الشهر ده.\"* ليه شابتر 4 بيرفض الجملة دي كـ KPI، وإزاي نحولها لـ KPI حقيقي؟"
    },
    "options": [
      {
        "id": "a",
        "label": "It is already a KPI because 5,000 is an exact integer",
        "whyWrong": {
          "en": "Exact raw counts without denominator or baseline tell management nothing about efficiency.",
          "ar": "الرقم الخام الدقيق من غير مقام ومقارنة ملهوش معنى إداري!"
        }
      },
      {
        "id": "b",
        "label": "Normalize per km vs. baseline (\"+15% fuel/km MoM\")"
      },
      {
        "id": "c",
        "label": "Converting 5,000 liters into gallons makes it a KPI",
        "whyWrong": {
          "en": "Changing units still leaves an unnormalized raw total.",
          "ar": "تغيير الوحدة لجالون لسه رقم خام أعمى."
        }
      },
      {
        "id": "d",
        "label": "Multiplying 5,000 liters by 100 makes it a percentage KPI",
        "whyWrong": {
          "en": "A percentage requires `(Part / Whole) * 100`.",
          "ar": "النسبة المئوية لازم بسط على مقام!"
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Normalize by distance (`per km`) and add a comparison baseline (`vs. last month`).",
      "ar": "اقسم على المسافة (`per km`) وقارن بالشهر اللي فات!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "KPIs are **rates, ratios, averages, or percentages** with context—never isolated raw totals.",
        "ar": "الـ KPI الحقيقي لازم يكون Rate أو Ratio أو Average أو Percentage مربوط بمقارنة وهدف."
      },
      "walkthrough": [
        {
          "en": "If distance doubled, 5,000L might actually be great efficiency; only `liters per km vs. baseline` reveals whether engines or routes are wasting fuel.",
          "ar": "لو المسافة اتضاعفت فالـ 5000 لتر ممتازين؛ لكن `لتر/كم مقارنة بالشهر الماضي (+15%)` هو اللي بيكشف الخلل."
        }
      ],
      "takeaway": {
        "en": "Never put raw unnormalized counts on an executive KPI card without context.",
        "ar": "متعرضش رقم خام لوحده على كارت الـ KPI."
      }
    }
  },
  {
    "id": "t2-q19",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "Match the three mathematical KPI forms: (1) `Cart Completion = 62%`, (2) `50 orders processed per hour`, (3) `CLV : CAC = 3 : 1`.",
      "ar": "صنّف الـ 3 مؤشرات دول: (1) `اكتمال السلة = 62%`، (2) `50 أوردر في الساعة`، (3) `CLV : CAC = 3 : 1`."
    },
    "options": [
      {
        "id": "a",
        "label": "(1) Ratio, (2) Percentage, (3) Rate",
        "whyWrong": {
          "en": "`orders per hour` is a speed/intensity Rate, not a percentage.",
          "ar": "أوردر في الساعة ده Rate مش Percentage."
        }
      },
      {
        "id": "b",
        "label": "(1) Rate, (2) Ratio, (3) Percentage",
        "whyWrong": {
          "en": "Percentages measure part-of-whole (`* 100`); Rates measure events per unit/time (`orders/hour`); Ratios compare `A : B`.",
          "ar": "الـ Percentage جزء من كل، الـ Rate أحداث بالنسبة لوقت/وحدة، والـ Ratio مقارنة بين كميتين."
        }
      },
      {
        "id": "c",
        "label": "(1) Percentage, (2) Rate, (3) Ratio"
      },
      {
        "id": "d",
        "label": "All three are Raw Counts",
        "whyWrong": {
          "en": "All three have denominators—none is a raw count.",
          "ar": "التلاتة فيهم مقام، فالتلاتة KPIs مش أرقام خام."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Percentage = part/whole; Rate = per time/unit; Ratio = `A : B`.",
      "ar": "النسبة المئوية جزء من كل، المعدل بالنسبة للزمن، والـ Ratio `A : B`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Percentage (proportion), Rate (speed/intensity per unit), Ratio (structural balance).",
        "ar": "فهم الفرق بين الـ 3 أشكال بيمنع الخلط في تفسير التقارير."
      },
      "walkthrough": [
        {
          "en": "62% is part of initiated carts; 50/hr is throughput speed; 3:1 compares lifetime value against acquisition cost.",
          "ar": "62% نسبة من السلات، 50/ساعة سرعة تشغيل، و 3:1 توازن العائد قصاد التكلفة."
        }
      ],
      "takeaway": {
        "en": "Pick the right form for the business question: share (%), speed (rate), or balance (ratio).",
        "ar": "اختار الشكل الرياضي المناسب لسؤال البيزنس."
      }
    }
  },
  {
    "id": "t2-q20",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "On your e-commerce site, **% Zero Result Searches = 2%**, while **% Zero Yield Searches = 44%**. What is the true root cause?",
      "ar": "على متجر إلكتروني، **% Zero Result Searches = 2%** بس، لكن **% Zero Yield Searches = 44%**! إيه السبب الحقيقي للمشكلة؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Severe out-of-stock inventory shortages across the warehouse",
        "whyWrong": {
          "en": "Inventory shortages cause *Zero Result* searches (only 2% here), not Zero Yield!",
          "ar": "نقص البضاعة يرفع Zero Result، لكن هنا النتايج ظهرت فعلاً (44% Zero Yield)!"
        }
      },
      {
        "id": "b",
        "label": "The checkout payment gateway is down",
        "whyWrong": {
          "en": "Zero Yield happens at the search-results page before any product or cart click.",
          "ar": "ده بيحصل في صفحة نتايج البحث قبل ما العميل يفتح منتج أو سلة أصلاً."
        }
      },
      {
        "id": "c",
        "label": "Customers are misspelling every brand name",
        "whyWrong": {
          "en": "Unhandled typos cause Zero Result searches (0 items returned), not Zero Yield.",
          "ar": "الأخطاء الإملائية بترجع صفر نتايج (Zero Result)."
        }
      },
      {
        "id": "d",
        "label": "Results appear, yet bad ranking or pricing stops clicks"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Zero Result = 0 products shown. Zero Yield = products shown, **0 clicks**.",
      "ar": "Zero Result = مفيش نتايج. Zero Yield = ظهرت نتايج بس العميل مضغطش على ولا منتج!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Zero Result = catalog/synonym/typo gap; Zero Yield = ranking relevance, pricing, or presentation failure.",
        "ar": "فرق تشخيصي خطير: Zero Yield معناه إن محرك البحث عرض حاجات مش مقنعة أو غالية أو ترتيبها غلط."
      },
      "walkthrough": [
        {
          "en": "Buying more inventory wastes cash when Zero Result is 2%. Fix search ranking and product card relevance on top Zero-Yield terms.",
          "ar": "شراء بضاعة جديدة هنا تضييع فلوس — لازم تصلح ترتيب البحث والأسعار."
        }
      ],
      "takeaway": {
        "en": "Always separate Zero-Result from Zero-Yield before blaming inventory.",
        "ar": "افصل Zero-Result عن Zero-Yield قبل ما تتهم المخزن."
      }
    }
  },
  {
    "id": "t2-q21",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "edge-case",
    "difficulty": "Applied",
    "prompt": {
      "en": "In Web Analytics, why can **Order Conversion Rate** (`Orders / Visitors`) jump sharply while **Buyer Conversion Rate** (`Unique Buyers / Unique Visitors`) stays flat?",
      "ar": "في مؤشرات الويب، ليه ممكن **Order Conversion Rate** ينط لفوق بينما **Buyer Conversion Rate** يفضل ثابت؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Repeat buyers place multiple orders without new buyers"
      },
      {
        "id": "b",
        "label": "Unique Visitors must be larger than Total Visits",
        "whyWrong": {
          "en": "One visitor can make multiple visits, so `Total Visits >= Unique Visitors`.",
          "ar": "عدد الزيارات دايماً أكبر من أو يساوي عدد الزوار الفريدين."
        }
      },
      {
        "id": "c",
        "label": "Cart Abandonment Rate reached 100%",
        "whyWrong": {
          "en": "100% cart abandonment means 0 orders, which crashes Order Conversion Rate.",
          "ar": "100% هجر سلة معناه صفر أوردرات!"
        }
      },
      {
        "id": "d",
        "label": "Zero-Result searches doubled",
        "whyWrong": {
          "en": "More failed searches hurt conversion rather than raising Order CR.",
          "ar": "فشل البحث بيقلل الأوردرات مش بيزودها."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "One loyal customer placing 6 orders counts 6x in Orders, 1x in Unique Buyers.",
      "ar": "عميل واحد اشترى 6 مرات يتعد 6 في الأوردرات، و 1 بس في المشترين الفريدين!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Order CR measures transaction volume per visitor; Buyer CR measures breadth of unique customer penetration.",
        "ar": "لازم تتابع المؤشرين مع بعض عشان تعرف النمو جاي من عملاء جدد ولا تكرار شراء من نفس الناس."
      },
      "walkthrough": [
        {
          "en": "If a few wholesale/repeat buyers place frequent orders, Order CR rises while customer base breadth stagnates.",
          "ar": "تكرار الشراء بيرفع Order CR من غير ما يوسع قاعدة العملاء."
        }
      ],
      "takeaway": {
        "en": "Use both Order CR and Buyer CR to avoid mistaking repeat volume for new buyer reach.",
        "ar": "استخدم المؤشرين سوا عشان متفتكرش تكرار الشراء توسع في العملاء."
      }
    }
  },
  {
    "id": "t2-q22",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "A store records **Gross Sales Revenue (GSR) = 500,000 EGP**, **Returns = 40,000 EGP**, **Discounts = 30,000 EGP**, and **Allowances = 10,000 EGP**. What is **Net Sales Revenue (NSR)**?",
      "ar": "متجر حقق `GSR = 500,000` جنيه، ومرتجعات `40,000`، وخصومات `30,000`، ومسموحات `10,000`. إيه صافي المبيعات **NSR**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "460,000 EGP",
        "whyWrong": {
          "en": "You subtracted Returns only and forgot Discounts (30k) and Allowances (10k).",
          "ar": "طرحت المرتجعات بس ونسيت الخصومات والمسموحات!"
        }
      },
      {
        "id": "b",
        "label": "420,000 EGP"
      },
      {
        "id": "c",
        "label": "500,000 EGP",
        "whyWrong": {
          "en": "500,000 is Gross Sales (GSR), not Net Sales (NSR).",
          "ar": "500,000 ده الإجمالي (GSR) مش الصافي!"
        }
      },
      {
        "id": "d",
        "label": "430,000 EGP",
        "whyWrong": {
          "en": "Check math: `500,000 - (40,000 + 30,000 + 10,000) = 420,000`.",
          "ar": "احسب تاني: `500 - 40 - 30 - 10 = 420`."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "`NSR = GSR - Returns - Discounts - Allowances`.",
      "ar": "اطرح المرتجعات والخصومات والمسموحات من الـ GSR."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`NSR = GSR - Returns - Discounts - Allowances`.",
        "ar": "صافي المبيعات هو اللي بيدخل الشركة فعلاً بعد خصم التلات بنود."
      },
      "walkthrough": [
        {
          "en": "`500,000 - 40,000 - 30,000 - 10,000 = 420,000 EGP`.",
          "ar": "500 ألف ناقص 80 ألف = 420,000 جنيه."
        }
      ],
      "takeaway": {
        "en": "Never celebrate GSR growth without checking Returns and Discounts.",
        "ar": "أوعى تفرح بالـ GSR قبل ما تشيك على المرتجعات والخصومات."
      }
    }
  },
  {
    "id": "t2-q23",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "Retail `NSR = 120,000 EGP` across `400 Transactions`, with `1,200 Units Sold`. Compute **UPT**, **AP**, and **ATV** (`ATV = UPT * AP`).",
      "ar": "في التجزئة: `NSR = 120,000` جنيه على `400` فاتورة، وإجمالي القطع المباعة `1,200` قطعة. احسب **UPT** و **AP** و **ATV**."
    },
    "options": [
      {
        "id": "a",
        "label": "UPT = 0.33, AP = 100 EGP, ATV = 300 EGP",
        "whyWrong": {
          "en": "You inverted UPT (`400 / 1,200 = 0.33`); `UPT = Units / Tx = 1,200 / 400 = 3.0`.",
          "ar": "عكست معادلة UPT (`400 / 1,200 = 0.33`)؛ الصح `UPT = 1,200 / 400 = 3.0`."
        }
      },
      {
        "id": "b",
        "label": "UPT = 3.0, AP = 300 EGP, ATV = 100 EGP",
        "whyWrong": {
          "en": "You swapped AP and ATV: `AP = 120,000 / 1,200 = 100 EGP` and `ATV = 120,000 / 400 = 300 EGP`.",
          "ar": "بدّلت AP مكان ATV: سعر القطعة `100` جنيه ومتوسط الفاتورة `300` جنيه."
        }
      },
      {
        "id": "c",
        "label": "UPT = 3.0, AP = 100 EGP, ATV = 300 EGP"
      },
      {
        "id": "d",
        "label": "UPT = 1.0, AP = 100 EGP, ATV = 100 EGP",
        "whyWrong": {
          "en": "`UPT = 1,200 / 400 = 3.0` units per transaction (not 1.0), giving `ATV = 300 EGP`.",
          "ar": "`UPT = 1,200 / 400 = 3.0` قطع لكل فاتورة مش 1.0، فـ `ATV = 300` جنيه."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "`UPT = Units/Tx`, `AP = NSR/Units`, `ATV = NSR/Tx = UPT * AP`.",
      "ar": "`UPT = القطع/الفواتير`، `AP = الصافي/القطع`، و `ATV = UPT * AP`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`NSR = ATV * Tx` and `ATV = UPT * AP` form the Retail Revenue Decomposition Tree.",
        "ar": "شجرة تفكيك التجزئة بتقولك الزيادة في الفاتورة جاية من عدد القطع (UPT) ولا سعر القطعة (AP)."
      },
      "walkthrough": [
        {
          "en": "`UPT = 1200/400 = 3`, `AP = 120,000/1200 = 100`, `ATV = 3 * 100 = 300 EGP`.",
          "ar": "`3 * 100 = 300` جنيه لكل فاتورة."
        }
      ],
      "takeaway": {
        "en": "Use `ATV = UPT * AP` to separate cross-selling gains from price inflation.",
        "ar": "فكك الـ ATV عشان تعرف هل البيع زاد بالـ Cross-selling ولا بغلاء الأسعار."
      }
    }
  },
  {
    "id": "t2-q24",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "bug-hunt",
    "difficulty": "Tricky",
    "prompt": {
      "en": "A company starts Q1 with **500 customers**, acquires **200 new customers**, and ends Q1 with **550 customers**. What is the true **Customer Retention Rate (CRR)** and **Churn Rate (CCR)**?",
      "ar": "شركة بدأت الربع الأول بـ **500 عميل**، وجابت **200 عميل جديد**، وقفلت الربع بـ **550 عميل**. إيه معدل الاحتفاظ الحقيقي **CRR** ومعدل التسرب **CCR**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "CRR = 110%, CCR = -10%",
        "whyWrong": {
          "en": "Retention CANNOT exceed 100%! You forgot to subtract the 200 new acquisitions from ending customers.",
          "ar": "مستحيل نسبة الاحتفاظ تبقى 110%! نسيت تطرح الـ 200 عميل الجديد!"
        }
      },
      {
        "id": "b",
        "label": "CRR = 60%, CCR = 40%",
        "whyWrong": {
          "en": "Using `1 - 200/500 = 60%` ignores the ending headcount (`550`); `CRR = (550 - 200) / 500 = 70%`.",
          "ar": "حساب `1 - 200/500 = 60%` يتجاهل عدد العملاء النهائي (`550`)؛ الصح `(550 - 200) / 500 = 70%`."
        }
      },
      {
        "id": "c",
        "label": "CRR = 80%, CCR = 20%",
        "whyWrong": {
          "en": "Check formula: `((550 - 200) / 500) * 100 = 350 / 500 = 70%`.",
          "ar": "راجع الحساب: `((550 - 200) / 500) * 100 = 70%`."
        }
      },
      {
        "id": "d",
        "label": "CRR = 70%, CCR = 30%"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "`CRR = ((End - New) / Start) * 100`, and `CRR + CCR = 100%`.",
      "ar": "`CRR = ((النهاية - الجدد) / البداية) * 100` ودايماً `CRR + CCR = 100%`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Always subtract New Customers before dividing by Start Customers so acquisitions do not hide churn.",
        "ar": "طرح العملاء الجدد بيكشف لو في تسرب خطير في العملاء القدام."
      },
      "walkthrough": [
        {
          "en": "Retained existing = `550 - 200 = 350`. `CRR = 350 / 500 = 70%`. Lost = `500 - 350 = 150` -> `CCR = 30%`.",
          "ar": "اتبقى من القدام 350 من أصل 500 (70%)، وخسرنا 150 عميل (30%)."
        }
      ],
      "takeaway": {
        "en": "Never let new-customer acquisition mask a leaking retention bucket.",
        "ar": "متخليش الإعلانات تداري هروب عملائك القدام."
      }
    }
  },
  {
    "id": "t2-q25",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "Average Purchase Value = **400 EGP**, Purchase Frequency = **3 times/year**, and Average Customer Lifespan = **4 years**. What is **CLV**?",
      "ar": "متوسط الفاتورة = **400 جنيه**، تكرار الشراء = **3 مرات في السنة**، وعمر العميل = **4 سنين**. قيمة **CLV** كام؟"
    },
    "options": [
      {
        "id": "a",
        "label": "4,800 EGP"
      },
      {
        "id": "b",
        "label": "1,200 EGP",
        "whyWrong": {
          "en": "1,200 EGP is only 1 year of value (`400 * 3`), missing the 4-year lifespan.",
          "ar": "1,200 دي قيمة سنة واحدة بس؛ نسيت تضرب في 4 سنين."
        }
      },
      {
        "id": "c",
        "label": "1,600 EGP",
        "whyWrong": {
          "en": "`400 * 4` skips purchase frequency (3x/year).",
          "ar": "نسيت تكرار الشراء (3 مرات في السنة)."
        }
      },
      {
        "id": "d",
        "label": "300 EGP",
        "whyWrong": {
          "en": "CLV multiplies the three components; it does not divide.",
          "ar": "الـ CLV بيضرب التلاتة في بعض مش بيقسم."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "`CLV = APV * Frequency * Lifespan`.",
      "ar": "اضرب التلات أرقام في بعض."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`CLV = Average Purchase Value * Purchase Frequency * Customer Lifespan`.",
        "ar": "CLV بيحسب إجمالي القيمة المتوقعة من العميل طول فترة علاقته بالشركة."
      },
      "walkthrough": [
        {
          "en": "`400 * 3 * 4 = 4,800 EGP`. Compare this against CAC (aiming for `CLV : CAC >= 3:1`).",
          "ar": "`400 * 3 * 4 = 4,800` جنيه، ولازم نقارنها بـ CAC."
        }
      ],
      "takeaway": {
        "en": "Always judge CAC alongside CLV rather than acquisition cost in isolation.",
        "ar": "قيم تكلفة الاستحواذ CAC مقارنة بالـ CLV."
      }
    }
  },
  {
    "id": "t2-q26",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "Beginning Inventory = **100k**, Purchases = **500k**, Ending Inventory = **120k**. What are **COGS** and **Stock Turnover (ST)**?",
      "ar": "مخزون أول المدة = **100 ألف**، المشتريات = **500 ألف**، مخزون آخر المدة = **120 ألف**. احسب **COGS** و **Stock Turnover (ST)**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "COGS = 480k; Avg Inv = 100k; ST = 4.80x",
        "whyWrong": {
          "en": "Stock Turnover divides `COGS` by **Average Inventory** (`(100k + 120k)/2 = 110k`), not Beginning Inventory (`100k`) alone.",
          "ar": "دوران المخزون بيقسم على متوسط المخزون (`110` ألف) مش مخزون أول المدة (`100` ألف) لوحده."
        }
      },
      {
        "id": "b",
        "label": "COGS = 480k; Avg Inv = 110k; ST = 4.36x"
      },
      {
        "id": "c",
        "label": "COGS = 520k; Avg Inv = 110k; ST = 4.73x",
        "whyWrong": {
          "en": "`COGS = Beg + Purchases - End = 100k + 500k - 120k = 480k`, not `520k`.",
          "ar": "تكلفة البضاعة المباعة `100 + 500 - 120 = 480` ألف مش `520` ألف."
        }
      },
      {
        "id": "d",
        "label": "COGS = 480k; Avg Inv = 120k; ST = 4.00x",
        "whyWrong": {
          "en": "Stock Turnover divides `COGS` by **Average Inventory** (`110k`), not Ending Inventory (`120k`) alone.",
          "ar": "دوران المخزون بيقسم على متوسط المخزون (`110` ألف) مش مخزون آخر المدة (`120` ألف) لوحده."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "`COGS = Beg + Purchases - End`; `Avg Inv = (Beg + End) / 2`.",
      "ar": "`COGS = أول + مشتريات - آخر`، وقسم على متوسط المخزون."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`ST = COGS / Average Inventory` tracks how many times inventory sells through per period.",
        "ar": "معدل دوران المخزون بيقيس البضاعة بتتلف وتتباع كام مرة في السنة."
      },
      "walkthrough": [
        {
          "en": "`COGS = 100 + 500 - 120 = 480k`; `Avg Inv = (100 + 120)/2 = 110k`; `ST = 480 / 110 = 4.36x`.",
          "ar": "`480 / 110 = 4.36` مرة."
        }
      ],
      "takeaway": {
        "en": "Low ST flags dead/overstocked cash; excessively high ST means watch Out-of-Stock Rate (OSR).",
        "ar": "انخفاض ST معناه بضاعة راكدة، وارتفاعه أوي معناه راقب نفاذ المخزون (OSR)."
      }
    }
  },
  {
    "id": "t2-q27",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "A seasonal fashion line received **1,000 jackets** and sold **850 jackets** in 6 weeks (`85%`), while popular sizes hit **18% Out-of-Stock Rate (OSR)**. Which KPI is the `85%`?",
      "ar": "كولكشن شتوي استلم **1,000 جاكيت** وباع **850 جاكيت** في 6 أسابيع (`85%`)، والمقاسات المطلوبة حصل فيها عجز `OSR = 18%`. النسبة `85%` دي اسمها إيه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Cart Completion Rate",
        "whyWrong": {
          "en": "Cart Completion is an online checkout funnel KPI.",
          "ar": "ده مؤشر خاص بسلة الشراء أونلاين."
        }
      },
      {
        "id": "b",
        "label": "Stock Turnover (ST)",
        "whyWrong": {
          "en": "Stock Turnover is `COGS / Avg Inventory`, expressed as a multiple (e.g. 4.3x), not Units Sold / Received %.",
          "ar": "الـ ST بيقسم COGS على متوسط المخزون، مش القطع المباعة على المستلمة."
        }
      },
      {
        "id": "c",
        "label": "Sell-Through Rate (STR)"
      },
      {
        "id": "d",
        "label": "Customer Churn Rate (CCR)",
        "whyWrong": {
          "en": "CCR tracks lost customers, not inventory movement.",
          "ar": "CCR خاص بهروب العملاء مش المخزون."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Compare **Units Sold** against **Units Received** from suppliers.",
      "ar": "مقارنة الوحدات المباعة بالوحدات المستلمة من المورد."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`STR = (Units Sold / Units Received) * 100` measures seasonal sell-through speed.",
        "ar": "الـ Sell-Through Rate بيقيس سرعة تصريف البضاعة المستلمة."
      },
      "walkthrough": [
        {
          "en": "Pairing `STR = 85%` with `OSR = 18%` shows strong demand—and signals that popular sizes need faster replenishment next season.",
          "ar": "تصريف 85% مع عجز 18% معناه إن الطلب قوي والمقاسات الأساسية خلصت بدري."
        }
      ],
      "takeaway": {
        "en": "Always monitor STR alongside OSR so fast sell-through does not cause missed sales.",
        "ar": "راقب STR مع OSR عشان متخسرش مبيعات بسبب نفاذ المقاسات."
      }
    }
  },
  {
    "id": "t2-q28",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "Online shoppers add items to **2,000 carts**, yet only **500 orders** complete (`CAR = 75%`). Meanwhile **Bounce Rate** on product pages is low (`22%`). Where is the leak?",
      "ar": "العملاء فتحوا **2,000 سلة شراء**، بس **500 أوردر** بس اكتملوا (`CAR = 75%`)! وفي نفس الوقت الـ **Bounce Rate** قليل (`22%`). التسرب فين؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Ads are bringing completely irrelevant traffic to the landing page",
        "whyWrong": {
          "en": "Low Bounce Rate (22%) and 2,000 carts prove visitors ARE interested in the products!",
          "ar": "انخفاض Bounce Rate وفتح 2000 سلة يثبت إن الإعلانات والمنتجات عاجبة الناس!"
        }
      },
      {
        "id": "b",
        "label": "Stock Turnover is too high",
        "whyWrong": {
          "en": "Inventory turnover does not explain 75% abandonment inside checkout.",
          "ar": "دوران المخزون مش سبب هروب 75% عند الدفع."
        }
      },
      {
        "id": "c",
        "label": "Zero-Result searches on the homepage",
        "whyWrong": {
          "en": "Shoppers already found items and added them to carts.",
          "ar": "العملاء لقوا المنتجات وحطوها في السلة خلاص!"
        }
      },
      {
        "id": "d",
        "label": "Checkout friction (surprise fees, forced signup, payment bugs)"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "High `CAR` (`((Created - Completed) / Created) * 100`) points straight to checkout UX/cost.",
      "ar": "ارتفاع Cart Abandonment Rate معناه صدمة أو مشكلة في خطوة الدفع والشحن."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "High Cart Abandonment Rate (`75%`) with healthy engagement flags checkout friction.",
        "ar": "لما العميل يحط المنتج في السلة ويهرب عند الدفع، راجع مصاريف الشحن أو طرق الدفع."
      },
      "walkthrough": [
        {
          "en": "Investigate shipping surprises, OTP/card gateway failures, or mandatory registration walls.",
          "ar": "افحص تكلفة الشحن المفاجئة أو فشل بوابة الدفع أو إجبار العميل يعمل حساب."
        }
      ],
      "takeaway": {
        "en": "Match funnel stage KPIs to exact interventions: Bounce = landing/traffic; CAR = checkout.",
        "ar": "كل مرحلة في الـ Funnel ليها تشخيصها: Bounce للصفحة، و CAR للدفع."
      }
    }
  },
  {
    "id": "t2-q29",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "Marketing spent **80,000 EGP** + Sales team spent **40,000 EGP** in Q2, acquiring **300 new customers** (plus 900 repeat orders from old customers). What is **CAC**?",
      "ar": "التسويق صرف **80,000 جنيه** والمبيعات صرفت **40,000 جنيه**، وجابوا **300 عميل جديد** (بالإضافة لـ 900 أوردر من عملاء قدام). إيه قيمة **CAC**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "400 EGP"
      },
      {
        "id": "b",
        "label": "100 EGP",
        "whyWrong": {
          "en": "Dividing acquisition cost by repeat orders artificially understates CAC!",
          "ar": "قسمة تكلفة الاستحواذ على أوردرات العملاء القدام خطأ كبير بيقلل CAC وهمياً!"
        }
      },
      {
        "id": "c",
        "label": "267 EGP",
        "whyWrong": {
          "en": "CAC formula includes **Marketing + Sales Costs**.",
          "ar": "معادلة CAC بتجمع تكاليف التسويق والمبيعات سوا."
        }
      },
      {
        "id": "d",
        "label": "133 EGP",
        "whyWrong": {
          "en": "Do not divide by the 900 repeat orders.",
          "ar": "بنقسم على العملاء الجدد (300) بس."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "`CAC = (Marketing + Sales Costs) / New Customers Acquired`.",
      "ar": "`CAC = (تكاليف التسويق + المبيعات) / العملاء الجدد فقط`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Include both Marketing and Sales costs, and divide strictly by **New Customers**.",
        "ar": "اجمع تكلفة التسويق والمبيعات واقسم على العملاء الجدد بس."
      },
      "walkthrough": [
        {
          "en": "`(80,000 + 40,000) / 300 = 400 EGP per new customer`. Compare vs. CLV!",
          "ar": "`120,000 / 300 = 400` جنيه تكلفة استحواذ العميل الواحد."
        }
      ],
      "takeaway": {
        "en": "Never dilute CAC with repeat buyers.",
        "ar": "أوعى تحط العملاء القدام في مقام الـ CAC."
      }
    }
  },
  {
    "id": "t2-q30",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "bug-hunt",
    "difficulty": "Tricky",
    "prompt": {
      "en": "A marketing slide reports **MROI = 900%** on a 50k EGP campaign using total company revenue (500k EGP), even though **350k** came from organic orders (`campaign_id = BLANK`). What is wrong?",
      "ar": "تقرير تسويق كاتب `MROI = 900%` على حملة بـ 50 ألف باستخدام إيراد الشركة كله (500 ألف)، رغم إن **350 ألف** كانوا أوردرات أورجانيك (`campaign_id = BLANK`)! إيه الغلط؟"
    },
    "options": [
      {
        "id": "a",
        "label": "MROI should never subtract Marketing Cost in the numerator",
        "whyWrong": {
          "en": "MROI subtracts Marketing Cost: `(Attributed Return - Cost) / Cost * 100`.",
          "ar": "معادلة MROI لازم تطرح تكلفة التسويق في البسط."
        }
      },
      {
        "id": "b",
        "label": "Isolate campaign-attributed revenue and net out COGS/margin"
      },
      {
        "id": "c",
        "label": "Organic orders always have higher CAC than paid orders",
        "whyWrong": {
          "en": "Organic traffic has near-zero paid ad spend, which is why lumping it in inflates paid ROAS/MROI.",
          "ar": "الأورجانيك ملهوش صرف إعلاني مباشر، وعشان كده خلطه بينفخ عائد الحملة."
        }
      },
      {
        "id": "d",
        "label": "MROI should divide by Units Sold instead of Marketing Cost",
        "whyWrong": {
          "en": "Marketing ROI always divides net return by Marketing Cost.",
          "ar": "عائد التسويق بيتقسم دايماً على تكلفة التسويق."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Only `500k - 350k = 150k` revenue came from the campaign—and remember Gross Margin vs. top-line revenue!",
      "ar": "اللي جه من الحملة 150 ألف بس مش 500 ألف — وكمان احسب على هامش الربح!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Filter `NOT ISBLANK(campaign_id)` for attribution and evaluate MROI on Gross Margin minus Marketing Cost.",
        "ar": "افصل مبيعات الحملة بـ `NOT ISBLANK(campaign_id)` واحسب العائد الحقيقي على هامش الربح."
      },
      "walkthrough": [
        {
          "en": "Attributing organic sales to paid ads creates a mirage that makes unprofitable campaigns look like winners.",
          "ar": "خلط الأورجانيك بيخليك تصرف فلوس في حملات خسرانة وإنت فاكرها بتكسب!"
        }
      ],
      "takeaway": {
        "en": "Never report campaign ROAS/MROI without verifying `campaign_id` attribution.",
        "ar": "اتأكد من فلتر الحملة دايماً قبل إعلان الـ ROAS أو MROI."
      }
    }
  },
  {
    "id": "t2-q31",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "storytelling",
    "difficulty": "Core",
    "prompt": {
      "en": "Which audience in the 3-Key-Questions framework needs a **1-page headline KPI + exception view** rather than granular 20-column audit tables?",
      "ar": "في إطار الأسئلة الـ 3 قبل تصميم الداشبورد، أنهي مستخدم محتاج **صفحة واحدة فيها أهم الـ KPIs والاستثناءات** بدل جداول من 20 عمود؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Database Administrators (DBAs)",
        "whyWrong": {
          "en": "DBAs monitor server/query health, not executive business KPIs.",
          "ar": "الـ DBA بيهتم بأداء السيرفر وقواعد البيانات."
        }
      },
      {
        "id": "b",
        "label": "Data Analysts",
        "whyWrong": {
          "en": "Analysts need granular tables, distributions, and ad-hoc slicing.",
          "ar": "المحللين هما اللي بيحتاجوا الجداول التفصيلية والـ Slicing العميق."
        }
      },
      {
        "id": "c",
        "label": "Executives (CEO / VP)"
      },
      {
        "id": "d",
        "label": "Power Query ETL Engineers",
        "whyWrong": {
          "en": "ETL engineers inspect row-level schemas and profiling anomalies.",
          "ar": "مهندس الـ ETL بيفحص جودة الأعمدة في Power Query."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Executives have 30 seconds to spot health and exceptions.",
      "ar": "القيادات العليا (Executives) عايزين الخلاصة والقرار في ثواني."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Executives = headline KPIs & exceptions; Managers = department comparisons & drilldowns; Analysts = granular detail.",
        "ar": "كل جمهور ليه مستوى تفاصيل: التنفيذي (ملخص وقرار)، المدير (مقارنات وسبب)، المحلل (تفاصيل)."
      },
      "walkthrough": [
        {
          "en": "Putting an analyst matrix in front of a CEO violates visual hierarchy and causes decision fatigue.",
          "ar": "عرض جدول ضخم قدام الـ CEO بيشتته ويضيع القصة."
        }
      ],
      "takeaway": {
        "en": "Design Page 1 for Executives, and push deep tables into Drillthrough or Analyst pages.",
        "ar": "صفحة 1 للتنفيذيين، والتفاصيل تروح Drillthrough."
      }
    }
  },
  {
    "id": "t2-q32",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "edge-case",
    "difficulty": "Applied",
    "prompt": {
      "en": "An analyst averages two branch profit margins using `AVERAGE` (`(40% + 10%) / 2 = 25%`), even though Store 1 did `10M` at 10% margin and Store 2 did `100k` at 40% margin. Why is 25% wrong?",
      "ar": "محلل حسب متوسط هامش ربح فرعين بـ `AVERAGE` (`(40% + 10%) / 2 = 25%`) رغم إن فرع 1 باع بـ `10 مليون` بهامش 10% وفرع 2 باع بـ `100 ألف` بهامش 40%! ليه الـ 25% غلط؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Because Store 2 should be deleted as an outlier",
        "whyWrong": {
          "en": "Store 2 is a valid boutique branch; it simply needs proper weighted division.",
          "ar": "فرع 2 طبيعي، المشكلة في طريقة حساب النسبة."
        }
      },
      {
        "id": "b",
        "label": "Because percentages should be multiplied instead of averaged",
        "whyWrong": {
          "en": "Multiplying margins has no financial meaning.",
          "ar": "ضرب النسب في بعض ملهوش معنى مالي."
        }
      },
      {
        "id": "c",
        "label": "Because `MEDIAN` of two numbers is always different from `AVERAGE`",
        "whyWrong": {
          "en": "For 2 numbers, Median equals Mean (both 25%); both fail without revenue weighting!",
          "ar": "لرقمين بس، الـ Median بيساوي الـ Mean (25%) والاتنين غلط لأنهم مهملين حجم المبيعات!"
        }
      },
      {
        "id": "d",
        "label": "Unweighted averages ignore volume; use SUM(Profit)/SUM(Rev)"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Never average percentages/ratios—recompute from the underlying sums!",
      "ar": "قاعدة ذهبية: عمرك ما تاخد `AVERAGE` لنسبة أو Rate — اجمع البسط على المقام!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Ratios are non-additive: always compute `DIVIDE(SUM(Profit), SUM(Revenue))`, never `AVERAGE(Margin%)`.",
        "ar": "متوسط النسب خدعة؛ احسب إجمالي الربح على إجمالي المبيعات."
      },
      "walkthrough": [
        {
          "en": "Total Profit = `1,000k + 40k = 1,040k` on `10,100k` revenue -> `10.3%`, NOT `25%`!",
          "ar": "الربح الفعلي 10.3% مش 25%!"
        }
      ],
      "takeaway": {
        "en": "Always sum numerators and denominators separately before dividing.",
        "ar": "اجمع البسط لوحده والمقام لوحده وبعدين اقسم بـ DIVIDE."
      }
    }
  },
  {
    "id": "t2-q33",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Core",
    "prompt": {
      "en": "An operations team logs **100,000 total demand checks** in a month, and **7,500** cannot be fulfilled because shelves are empty. Which Inventory KPI equals **7.5%**?",
      "ar": "فريق المبيعات سجل **100,000 طلب فحص مخزون** في الشهر، ومنهم **7,500** متنفذوش لأن الرف فاضي. أنهي مؤشر مخزون بيساوي **7.5%**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Out-of-Stock Rate (OSR)"
      },
      {
        "id": "b",
        "label": "Sell-Through Rate (STR)",
        "whyWrong": {
          "en": "STR = `Units Sold / Units Received * 100`.",
          "ar": "STR هو المباع على المستلم."
        }
      },
      {
        "id": "c",
        "label": "Stock Turnover (ST)",
        "whyWrong": {
          "en": "ST = `COGS / Avg Inventory`.",
          "ar": "ST هو COGS على متوسط المخزون."
        }
      },
      {
        "id": "d",
        "label": "Cart Completion Rate",
        "whyWrong": {
          "en": "Cart Completion tracks checkout funnel steps.",
          "ar": "ده مؤشر صفحة الدفع."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "`OSR = (Out-of-Stock Events / Total Demand Checks) * 100`.",
      "ar": "حالات نفاذ المخزون مقسومة على إجمالي الطلب."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "OSR quantifies lost demand caused by stockouts.",
        "ar": "OSR بيقيس قد إيه مبيعات بتضيع بسبب نقص البضاعة على الرف."
      },
      "walkthrough": [
        {
          "en": "`7,500 / 100,000 * 100 = 7.5% OSR`.",
          "ar": "`7,500 / 100,000 = 7.5%`."
        }
      ],
      "takeaway": {
        "en": "Track OSR on top-selling SKUs so high turnover never starves bestsellers.",
        "ar": "راقب OSR للمنتجات الأكثر مبيعاً."
      }
    }
  },
  {
    "id": "t2-q34",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "storytelling",
    "difficulty": "Applied",
    "prompt": {
      "en": "You have 45 seconds to brief a busy executive on why Q3 Net Sales fell 8%. Which narrative structure is strongest?",
      "ar": "قدامك 45 ثانية تشرح لمدير مشغول ليه صافي مبيعات Q3 نزل 8%. أنهي أسلوب عرض هو الأقوى؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Walk chronologically through all 14 Power Query steps you used to clean CSVs",
        "whyWrong": {
          "en": "Executives care about business drivers and decisions, not ETL step names.",
          "ar": "المدير مش عايز يسمع تفاصيل Power Query — عايز المشكلة والقرار!"
        }
      },
      {
        "id": "b",
        "label": "Headline KPI (-8% NSR) -> Root Cause (returns) -> Action"
      },
      {
        "id": "c",
        "label": "Show a raw 50-row Excel dump and let the executive find the pattern",
        "whyWrong": {
          "en": "Your job as analyst is to synthesize the insight, not dump raw tables.",
          "ar": "شغلتك تطلع القصة مش ترمي جدول خام قدامه!"
        }
      },
      {
        "id": "d",
        "label": "Report Gross Sales only so the 8% net drop is hidden",
        "whyWrong": {
          "en": "Hiding net erosion destroys analyst credibility.",
          "ar": "تجميل الأرقام وإخفاء المرتجعات بيضيع مصداقيتك."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "**What changed -> Why it changed -> What action to take**.",
      "ar": "**النتيجة -> السبب -> القرار المطلوب**."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Executive Storytelling follows **Headline -> Driver -> Action**.",
        "ar": "السرد التنفيذي القوي بيمشي بالترتيب: النتيجة (KPI)، ثم السبب (Root Cause)، ثم القرار (Action)."
      },
      "walkthrough": [
        {
          "en": "Starting with the conclusion respects executive time and drives immediate operational follow-up.",
          "ar": "البدء بالخلاصة بيخلي المدير يفهم في 10 ثواني وياخد قرار."
        }
      ],
      "takeaway": {
        "en": "Never end a presentation without a concrete, data-backed recommendation.",
        "ar": "متقفلش أي عرض من غير توصية عملية واضحة."
      }
    }
  },
  {
    "id": "t2-q35",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "tracing",
    "difficulty": "Applied",
    "prompt": {
      "en": "A site had **10,000 Visits**, of which **4,000 visits included at least one search**, **1,000 Carts Started**, and **350 Orders Completed**. What are **% Visits Using Search** and **Cart Completion Rate**?",
      "ar": "موقع جاله **10,000 زيارة** (منها **4,000 زيارة شملت بحثاً واحداً على الأقل**)، واتفتحت **1,000 سلة**، واكتمل **350 أوردر**. احسب **نسبة الزيارات التي استخدمت البحث** و **معدل إتمام السلة**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Search Usage = 25%; Cart Completion Rate = 65%",
        "whyWrong": {
          "en": "65% is Cart Abandonment Rate (`(1000 - 350)/1000`), not Completion.",
          "ar": "65% ده نسبة الهجر (CAR)، مش الإتمام!"
        }
      },
      {
        "id": "b",
        "label": "Search Usage = 40%; Cart Completion Rate = 3.5%",
        "whyWrong": {
          "en": "3.5% is Order Conversion (`350 / 10,000`), NOT Cart Completion (`350 / 1,000`).",
          "ar": "3.5% ده الـ Order Conversion، أما إتمام السلة فـ `350 / 1,000 = 35%`."
        }
      },
      {
        "id": "c",
        "label": "Search Usage = 40%; Cart Completion Rate = 35%"
      },
      {
        "id": "d",
        "label": "Search Usage = 10%; Cart Completion Rate = 35%",
        "whyWrong": {
          "en": "10% is Cart Start Rate (`1000 / 10000`), not Search Usage.",
          "ar": "10% ده فتح السلة، مش البحث."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "`4,000 / 10,000 = 40%` and `350 / 1,000 = 35%`.",
      "ar": "`4,000 / 10,000 = 40%` و `350 / 1,000 = 35%`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Each funnel KPI measures step-to-step conversion (`Orders / Carts Started` for Cart Completion).",
        "ar": "كل مؤشر بيقيس نسبة التحويل في خطوته."
      },
      "walkthrough": [
        {
          "en": "Search Usage = 40%, Cart Start = 10%, Cart Completion = 35%, Cart Abandonment = 65%.",
          "ar": "الفرق بين Completion (35%) و Abandonment (65%) مجموعهم 100%."
        }
      ],
      "takeaway": {
        "en": "Keep funnel denominators exact so UX teams fix the right step.",
        "ar": "اتأكد من مقام كل خطوة في الـ Funnel."
      }
    }
  },
  {
    "id": "t2-q36",
    "track": "data-analysis",
    "moduleId": "da-ch4-kpis-storytelling",
    "category": "scenario",
    "difficulty": "Applied",
    "prompt": {
      "en": "Which ratio benchmark helps an e-commerce CFO verify whether paid customer acquisition is financially sustainable over the long run?",
      "ar": "أنهي نسبة مالية بتساعد المدير المالي يتأكد إن تكلفة جلب العملاء الجدد مربحة ومستدامة على المدى الطويل؟"
    },
    "options": [
      {
        "id": "a",
        "label": "GSR : Raw Orders",
        "whyWrong": {
          "en": "That is simply Gross Average Order Value, ignoring acquisition cost and lifetime margin.",
          "ar": "ده متوسط الفاتورة الإجمالي ومبيبصش على تكلفة الاستحواذ."
        }
      },
      {
        "id": "b",
        "label": "Zero-Result : Zero-Yield Ratio",
        "whyWrong": {
          "en": "Search metrics measure site UX, not unit economics sustainability.",
          "ar": "مؤشرات البحث بتقيس تجربة الموقع مش الجدوى المالية للعميل."
        }
      },
      {
        "id": "c",
        "label": "Mean : Mode Ratio",
        "whyWrong": {
          "en": "Skewness comparison does not measure acquisition payback.",
          "ar": "ده مقياس شكل التوزيع مش ربحية العميل."
        }
      },
      {
        "id": "d",
        "label": "CLV : CAC Ratio"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Compare Customer Lifetime Value (`CLV`) against Customer Acquisition Cost (`CAC`).",
      "ar": "قارن قيمة العميل مدى الحياة (`CLV`) بتكلفة جلبه (`CAC`)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Sustainable growth requires `CLV` comfortably exceeding `CAC` (benchmark `>= 3:1`).",
        "ar": "عشان الشركة تكسب، لازم عائد العميل طول عمره (`CLV`) يغطي تكلفة إعلاناته (`CAC`) بـ 3 أضعاف على الأقل."
      },
      "walkthrough": [
        {
          "en": "If `CLV : CAC < 1:1`, scaling ads accelerates cash burn.",
          "ar": "لو النسبة أقل من 1:1 فكل عميل جديد بيخسرك فلوس!"
        }
      ],
      "takeaway": {
        "en": "Pair CLV with CAC in every growth/marketing review.",
        "ar": "احط دايماً CLV قصاد CAC في أي اجتماع تسويق."
      }
    }
  },
  {
    "id": "t2-q37",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "In `Raw_Sales.csv` (14,034 rows), a teammate removes duplicates using only the `OrderID` column to fix `DQ-S01`. What goes wrong?",
      "ar": "في ملف `Raw_Sales.csv` (14,034 صف)، زميلك عمل Remove Duplicates على عمود `OrderID` لوحده عشان يحل `DQ-S01`. إيه المشكلة اللي هتحصل؟"
    },
    "options": [
      {
        "id": "a",
        "label": "It keeps all 180 exact duplicate rows untouched",
        "whyWrong": {
          "en": "Exact duplicate rows share the same OrderID, so they get removed—along with valid lines.",
          "ar": "التكرارات الكاملة بتتشال فعلاً، لكن بيتشال معاها سطور منتجات سليمة!"
        }
      },
      {
        "id": "b",
        "label": "It deletes valid lines from 2,729 multi-line orders"
      },
      {
        "id": "c",
        "label": "It converts `OrderID` into a decimal number type",
        "whyWrong": {
          "en": "Removing duplicates does not alter column data types.",
          "ar": "إزالة التكرارات ما بتغيرش نوع العمود."
        }
      },
      {
        "id": "d",
        "label": "It only removes duplicates inside the first 1,000 rows",
        "whyWrong": {
          "en": "Only Column Profiling defaults to 1,000 rows; Remove Duplicates runs on the full table.",
          "ar": "الـ 1,000 صف ده للـ Profiling بس، أما Remove Duplicates بيطبق على الجدول كله."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Remember the grain of `FactSales`: one order can contain several different products sharing the same `OrderID`.",
      "ar": "افتكر الـ Grain بتاع `FactSales`: الأوردر الواحد ممكن يكون فيه أكتر من منتج بنفس الـ `OrderID`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Deduplicate `Raw_Sales.csv` on all columns (or `SalesID`), reducing 14,034 rows by 180 exact duplicates to 13,854—never deduplicate on `OrderID`.",
        "ar": "اعمل إزالة التكرار على كل الأعمدة (أو `SalesID`) عشان تشيل الـ 180 تكرار كامل بس (14,034 → 13,854)، مش على `OrderID`."
      },
      "walkthrough": [
        {
          "en": "Why it fails: `FactSales` is at the order-line grain, and Nile has 2,729 multi-line orders where distinct SKUs share one `OrderID`.",
          "ar": "السبب الفني: `FactSales` على مستوى سطر المنتج، وفي Nile عندنا 2,729 أوردر متعدد السطور بنفس الـ `OrderID`."
        },
        {
          "en": "Business impact: Deduplicating on `OrderID` silently wipes out multi-item basket revenue and understates Net Revenue and Units Sold.",
          "ar": "أثر القرار: مسح سطور الأوردر بيقلل Net Revenue و Units Sold بشكل وهمي ويضلل قرارات المخزون."
        },
        {
          "en": "Live verification: Compare row count before/after (`14,034 → 13,854` after Ex. 6) and confirm `SalesID` is unique while `DISTINCTCOUNT(OrderID)` < `COUNTROWS(FactSales)`.",
          "ar": "التحقق في Power BI: راجع عدد الصفوف (14,034 → 13,854) وتأكد إن `SalesID` فريد بينما `OrderID` متكرر في الأوردرات متعددة المنتجات."
        }
      ],
      "takeaway": {
        "en": "Always match deduplication keys to the table grain (`SalesID` / all columns, never `OrderID`).",
        "ar": "دايماً طابق مفتاح إزالة التكرار مع الـ Grain بتاع الجدول (`SalesID` أو كل الأعمدة، مش `OrderID`)."
      }
    }
  },
  {
    "id": "t2-q38",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "scenario",
    "difficulty": "Tricky",
    "prompt": {
      "en": "In `Raw_WebsiteTraffic.csv`, total raw sessions read `1,083,421`, yet clean sessions drop to `383,496`. Which DQ issue drives this ~2.8× inflation?",
      "ar": "في `Raw_WebsiteTraffic.csv`، إجمالي الجلسات الخام `1,083,421` لكن بعد التنظيف بتنزل لـ `383,496`. أنهي مشكلة جودة سبّبت التضخم ده (~2.8×)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`DQ-W03`: 280 rows missing `DeviceType` labels",
        "whyWrong": {
          "en": "Missing device labels fragment breakdowns but do not inflate total sessions by 700k.",
          "ar": "غياب DeviceType بيفكك التقسيم بس مش بيزود 700 ألف جلسة."
        }
      },
      {
        "id": "b",
        "label": "`DQ-W07`: 566 non-ISO `dd/mm/yyyy` date strings",
        "whyWrong": {
          "en": "Date format errors shift rows across months rather than creating 700k extra sessions.",
          "ar": "أخطاء التاريخ بتنقل الجلسات لشهور غلط بس مش بتخلق 700 ألف جلسة زيادة."
        }
      },
      {
        "id": "c",
        "label": "`DQ-W01`: 3 bot-spike rows (+700,502 sessions)"
      },
      {
        "id": "d",
        "label": "`DQ-W04`: 2,001 `DeviceType` casing/space variants",
        "whyWrong": {
          "en": "Casing variants split groups (e.g. mobile vs Mobile) without changing the total sum.",
          "ar": "اختلاف الحروف بيقسم المجموعات بس مش بيغير المجموع الكلي."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Only 3 outlier rows in `Raw_WebsiteTraffic.csv` carry over 700,000 sessions combined.",
      "ar": "في 3 صفوف شاذة فقط في ملف ترافيك الويب شايلين أكتر من 700 ألف جلسة لوحدهم!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`DQ-W01` injects 3 bot/tracking spike rows totaling 700,502 fake sessions—detect via daily IQR and exclude before computing web KPIs.",
        "ar": "مشكلة `DQ-W01` فيها 3 صفوف Bot Spikes بـ 700,502 جلسة وهمية — اكتشفهم بـ IQR يومي واستبعدهم قبل حساب مؤشرات الويب."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Those 3 rows alone inflate Total Sessions from 383,496 to 1,083,421 and crush Website Conversion Rate artificially.",
          "ar": "السبب الفني: 3 صفوف فقط ضاعفوا الجلسات 2.8 مرة ونزّلوا معدل التحويل بشكل وهمي."
        },
        {
          "en": "Business impact: Marketing thinks web traffic exploded while conversion collapsed, risking wasted UX/ad spend on phantom bot traffic.",
          "ar": "أثر القرار: فريق التسويق هيفتكر الترافيك تضاعف والتحويل انهار وياخد قرارات غلط بسبب Bots."
        },
        {
          "en": "Live verification: Profile `Sessions` across the entire dataset (not top 1,000 rows), flag daily IQR outliers, and reconcile clean sessions = 383,496.",
          "ar": "التحقق في Power BI: افحص عمود `Sessions` على Entire data set، استبعد الـ 3 صفوف الشاذة، وتأكد إن الناتج 383,496 جلسة."
        }
      ],
      "takeaway": {
        "en": "Always inspect extreme traffic spikes with IQR before reporting Sessions, Bounce Rate, or Conversion Rate.",
        "ar": "دايماً افحص قفزات الترافيك الشاذة بـ IQR قبل ما تعرض Sessions أو Conversion Rate."
      }
    }
  },
  {
    "id": "t2-q39",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "An analyst computes Nile’s Website Bounce Rate on raw data by counting rows where `BounceFlag = \"1\"` and gets `35.0%` instead of `41.0%`. Why?",
      "ar": "محلل حسب معدل الارتداد (Bounce Rate) على الداتا الخام بعدّ الصفوف اللي فيها `BounceFlag = \"1\"` فطلع معاه `35.0%` بدل `41.0%`. ليه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Power BI automatically divides `BounceFlag` by `PageViews`",
        "whyWrong": {
          "en": "Power BI never silently changes denominators; the problem is dirty text values in `BounceFlag`.",
          "ar": "Power BI ما بيغيرش المقام من نفسه؛ المشكلة في تنوع قيم `BounceFlag`."
        }
      },
      {
        "id": "b",
        "label": "`DQ-W06` malformed customer IDs dropped 6% of bounced rows",
        "whyWrong": {
          "en": "Only 5 rows have malformed CustomerIDs in `Raw_WebsiteTraffic.csv`, not enough to shift bounce by 6 points.",
          "ar": "`DQ-W06` عبارة عن 5 صفوف بس، مستحيل تنزل معدل الارتداد 6%."
        }
      },
      {
        "id": "c",
        "label": "Session weighting always adds exactly 6% to raw bounce rate",
        "whyWrong": {
          "en": "Weighting shifts clean bounce from 40.5% to 41.0% (+0.5%), not +6%.",
          "ar": "الوزن بالجلسات بيغيّر النسبة من 40.5% لـ 41.0% بس (+0.5%) مش 6%."
        }
      },
      {
        "id": "d",
        "label": "`DQ-W05` stores bounces as `Y`, `TRUE`, and `1` across 4,200 rows"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Inspect the distinct values inside `Raw_WebsiteTraffic[BounceFlag]` (`DQ-W05`).",
      "ar": "بص على القيم المختلفة جوه عمود `BounceFlag` في ملف الترافيك الخام (`DQ-W05`)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`DQ-W05` mixes Boolean representations (`1/0`, `Y/N`, `TRUE/FALSE`) across 4,200 rows; standardize to clean `1`/`0` in Power Query first.",
        "ar": "مشكلة `DQ-W05` بتخلط صيغ الـ Boolean (`1/0/Y/N/TRUE`) في 4,200 صف — لازم توحّدهم لـ `1`/`0` في Power Query الأول."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Filtering only `\"1\"` silently treats `\"Y\"` and `\"TRUE\"` bounces as non-bounces, understating Bounce Rate.",
          "ar": "السبب الفني: العدّ على `\"1\"` فقط بيحسب صفوف `\"Y\"` و `\"TRUE\"` كأنها مش مرتدة."
        },
        {
          "en": "Business impact: Underreporting Bounce Rate by 6 points hides landing-page and Mobile UX friction.",
          "ar": "أثر القرار: تقليل معدل الارتداد 6 نقاط بيخفي مشاكل تجربة المستخدم وصفحات الهبوط."
        },
        {
          "en": "Live verification: After normalizing in Power Query, confirm Column Distribution shows exactly 2 distinct values (`0` and `1`) and M42 = 41.0%.",
          "ar": "التحقق في Power BI: تأكد في Column Distribution إن العمود فيه قيمتين فقط (`0` و `1`) وإن M42 يساوي 41.0%."
        }
      ],
      "takeaway": {
        "en": "Normalize mixed Boolean columns (`DQ-W05`, `DQ-S14`) in Power Query before writing any DAX filter.",
        "ar": "وحّد أي عمود Boolean مختلط (`DQ-W05` و `DQ-S14`) في Power Query قبل أي معادلة DAX."
      }
    }
  },
  {
    "id": "t2-q40",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "scenario",
    "difficulty": "Applied",
    "prompt": {
      "en": "In `Raw_Sales.csv`, 207 lines (`DQ-S11`) have `UnitPrice` recorded in EGP (~49.5× USD) instead of USD. What is the right Power Query fix?",
      "ar": "في `Raw_Sales.csv`، في 207 سطور (`DQ-S11`) سعر `UnitPrice` متسجل فيها بالجنيه (~49.5× الدولار) بدل الدولار. إيه الحل الصح في Power Query؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Convert EGP lines to USD via a Power Query FX parameter"
      },
      {
        "id": "b",
        "label": "Delete all 207 rows because they are foreign-currency outliers",
        "whyWrong": {
          "en": "Deleting valid sales erases real MENA/Egypt revenue; standardize currency instead.",
          "ar": "حذف السطور السليمة بيمسح إيرادات حقيقية؛ الصح تحويل العملة."
        }
      },
      {
        "id": "c",
        "label": "Keep EGP values and format the visual column with a `$` sign",
        "whyWrong": {
          "en": "Formatting changes only the currency symbol while leaving values ~49.5× too large!",
          "ar": "تغيير التنسيق بيحط علامة `$` بس وسايب الرقم متضخم 49.5 مرة!"
        }
      },
      {
        "id": "d",
        "label": "Apply `AVERAGE(UnitPrice)` in DAX to smooth out the currency gap",
        "whyWrong": {
          "en": "Averaging mixed-currency values still produces a completely corrupted mean.",
          "ar": "متوسط عملات مختلطة برضه رقم فاسد تماماً."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Remember Rubric Row 4 (parameters & reusable transforms) and `Data_Quality_Issues.xlsx` for `DQ-S11`.",
      "ar": "افتكر بند 4 في التقييم (Parameters) وتوصية `DQ-S11` في سجل الجودة."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Never delete valid foreign-currency sales or merely reformat symbols—standardize EGP lines to USD via a maintainable Power Query FX parameter.",
        "ar": "إوعى تمسح المبيعات أو تغير رمز العملة بس — حوّل سطور الـ EGP لـ USD باستخدام FX Parameter في Power Query."
      },
      "walkthrough": [
        {
          "en": "Why it works: Dividing EGP lines by an FX rate parameter keeps currency logic transparent, auditable, and easy to update if rates change.",
          "ar": "السبب الفني: التحويل ببارامتر FX واضح وقابل للتحديث والمراجعة في Applied Steps."
        },
        {
          "en": "Business impact: Leaving 207 EGP lines unconverted inflates those lines ~49.5×, corrupting Egypt revenue, Net Revenue, and AOV.",
          "ar": "أثر القرار: ترك 207 سطر بدون تحويل بيضخمهم 49.5 مرة ويخرب أرقام مصر والـ AOV."
        },
        {
          "en": "Live verification: Compare unit prices against `DimProduct[ListPrice]` after conversion and confirm clean Net Revenue ≈ $11.36M.",
          "ar": "التحقق في Power BI: قارن `UnitPrice` بعد التحويل مع `DimProduct[ListPrice]` وتأكد إن Net Revenue ≈ $11.36M."
        }
      ],
      "takeaway": {
        "en": "Standardize units and currencies (`DQ-S11`, `DQ-P06` lbs→kg) in Power Query before summing.",
        "ar": "وحّد العملات والوحدات (`DQ-S11` و `DQ-P06`) في Power Query قبل أي جمع."
      }
    }
  },
  {
    "id": "t2-q41",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "edge-case",
    "difficulty": "Tricky",
    "prompt": {
      "en": "A student labels every `FactSales` row with a blank `CampaignID` as `\"Organic\"` without checking `DQ-S05`. What hidden risk does Dr. Shady flag?",
      "ar": "طالب سمّى كل صف في `FactSales` فيه `CampaignID` فاضي `\"Organic\"` من غير ما يراجع `DQ-S05`. إيه الفخ اللي د. شادي بيحذر منه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Blank `CampaignID` rows are always cancelled orders",
        "whyWrong": {
          "en": "Cancelled orders are tracked in `OrderStatus`, independent of `CampaignID`.",
          "ar": "الأوردرات الملغية بتتحدد بعمود `OrderStatus` مش بـ `CampaignID`."
        }
      },
      {
        "id": "b",
        "label": "150 campaign orders have blank `CampaignID` (tracking gap)"
      },
      {
        "id": "c",
        "label": "Power BI refuses to load rows where a foreign key is blank",
        "whyWrong": {
          "en": "Power BI loads blank foreign keys normally (matching them to a blank row on the 1-side).",
          "ar": "Power BI بيحمل الـ Foreign Keys الفاضية عادي بدون رفض."
        }
      },
      {
        "id": "d",
        "label": "Blank `CampaignID` rows double-count `ActualSpend` in M34",
        "whyWrong": {
          "en": "`ActualSpend` comes from `FactMarketingCampaigns`, not `FactSales`.",
          "ar": "`ActualSpend` بيجي من جدول الحملات مش من `FactSales`."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Check `DQ-S05` in `Issue_Register_raw.csv` and `nile-assessment.md` Attribution rules.",
      "ar": "راجع `DQ-S05` في سجل مشاكل الجودة وقواعد الإسناد في دليل المراجعة."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`DQ-S05` documents 150 campaign-driven orders whose `CampaignID` went blank—recover via linkage where possible or label unresolved gaps `\"Unattributed\"`.",
        "ar": "مشكلة `DQ-S05` فيها 150 أوردر جايين من حملات لكن `CampaignID` سقط منهم — استرجعهم لو أمكن أو سمّي غير المحسوم `\"Unattributed\"`."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Treating missing tracking IDs as guaranteed Organic silently understates Campaign ROAS and overstates Organic share.",
          "ar": "السبب الفني: اعتبار كل قيمة فاضية Organic بيقلل ROAS الحملات ويكبّر حصة الأورجانيك غلط."
        },
        {
          "en": "Business impact: Management could cut a profitable paid channel whose orders lost their tracking parameter.",
          "ar": "أثر القرار: الإدارة ممكن توقف حملة ناجحة لمجرد إن الـ tracking ID بتاعها سقط."
        },
        {
          "en": "Live verification: Audit `DQ-S05` before assigning Organic, label unrecovered blanks `\"Unattributed\"`, and note the caveat in your Executive Memo.",
          "ar": "التحقق في Power BI: راجع `DQ-S05` وعلّم الحالات غير المحسومة `\"Unattributed\"` واذكرها في المذكرة التنفيذية."
        }
      ],
      "takeaway": {
        "en": "A missing `CampaignID` can be a tracking gap (`Unattributed`), not always true Organic traffic.",
        "ar": "غياب `CampaignID` ممكن يكون فجوة تتبع (`Unattributed`) مش دايماً Organic حقيقي."
      }
    }
  },
  {
    "id": "t2-q42",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "bug-hunt",
    "difficulty": "Core",
    "prompt": {
      "en": "In `Raw_Customers.csv`, 150 customers appear twice with the **same `CustomerID`** after changing segments (`DQ-C02`). What breaks if both rows stay in `DimCustomer`?",
      "ar": "في `Raw_Customers.csv`، في 150 عميل متكررين بنفس الـ `CustomerID` بعد ما غيّروا الـ Segment (`DQ-C02`). إيه اللي هيبوظ لو سبت الصفين في `DimCustomer`؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Power BI automatically merges both segments into one label",
        "whyWrong": {
          "en": "Power BI never auto-merges duplicate keys; it rejects a 1:* relationship.",
          "ar": "Power BI مش بيدمج الصفوف تلقائياً؛ بيرفض علاقة 1:*."
        }
      },
      {
        "id": "b",
        "label": "`DimDate` stops working as a marked date table",
        "whyWrong": {
          "en": "`DimCustomer` key duplicates do not affect `DimDate` marking.",
          "ar": "تكرار مفاتيح العملاء مالوش علاقة بـ `DimDate`."
        }
      },
      {
        "id": "c",
        "label": "The `1:*` join fails or forces many-to-many double-counting"
      },
      {
        "id": "d",
        "label": "Power Query converts `CustomerID` into a Boolean flag",
        "whyWrong": {
          "en": "Duplicate rows do not change column types.",
          "ar": "التكرار ما بيغيرش نوع العمود."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Every Dimension table on the `1`-side of a Star Schema MUST have a strictly unique Primary Key.",
      "ar": "أي جدول Dimension في طرف `1` من الـ Star Schema لازم مفتاحه الأساسي يكون فريد بدون تكرار."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Resolve `DQ-C02` by keeping the latest row per `CustomerID` (SCD Type 1) or modeling surrogate keys (SCD Type 2) so `DimCustomer[CustomerID]` stays unique.",
        "ar": "عالج `DQ-C02` بالاحتفاظ بأحدث سجل لكل `CustomerID` (SCD Type 1) أو عمل SCD Type 2 عشان يفضل المفتاح فريد."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Duplicate Primary Keys block a clean `1:*` join to `FactSales` and double-count revenue under many-to-many.",
          "ar": "السبب الفني: تكرار المفتاح الأساسي يمنع علاقة `1:*` السليمة ويضاعف مبيعات العميل لو اتحولت many-to-many."
        },
        {
          "en": "Business impact: Segment revenue and CLV by segment become inflated and unreliable.",
          "ar": "أثر القرار: إيرادات الـ Segments و CLV بتتضاعف وتبوظ قرارات الاستهداف."
        },
        {
          "en": "Live verification: Sort by `LastUpdated` descending (buffer if needed), deduplicate on `CustomerID`, and confirm `Unique == Distinct` in Column Profile.",
          "ar": "التحقق في Power BI: رتّب بأحدث تاريخ، أزل التكرار على `CustomerID`، وتأكد إن `Unique == Distinct`."
        }
      ],
      "takeaway": {
        "en": "Dimension Primary Keys (`CustomerID`, `ProductID`, `CampaignID`) must be 100% unique before modeling.",
        "ar": "المفاتيح الأساسية في كل جداول الـ Dimension لازم تكون فريدة 100% قبل بناء الموديل."
      }
    }
  },
  {
    "id": "t2-q43",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "Which Power Query **Merge Join Kind** isolates the 20 `FactSales` rows with invalid `ProductID = 999` (`DQ-S15`) and the 6 orphan returns (`DQ-R03`)?",
      "ar": "أنهي نوع Merge Join في Power Query بيكشف الـ 20 صف في `FactSales` اللي فيهم `ProductID = 999` (`DQ-S15`) والـ 6 مرتجعات اليتيمة (`DQ-R03`)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Inner Join",
        "whyWrong": {
          "en": "Inner Join keeps only matching keys and hides the orphans.",
          "ar": "Inner Join بيجيب المتطابقين بس وبيخفي الأيتام."
        }
      },
      {
        "id": "b",
        "label": "Right Outer Join",
        "whyWrong": {
          "en": "Right Outer Join returns all Dimension rows rather than unmatched Fact orphans.",
          "ar": "Right Outer بيجيب كل صفوف جدول الـ Dimension مش الأيتام في الـ Fact."
        }
      },
      {
        "id": "c",
        "label": "Full Outer Join",
        "whyWrong": {
          "en": "Full Outer mixes matched rows, Fact orphans, and unused Dimension keys together.",
          "ar": "Full Outer بيخلط المتطابق مع الأيتام مع المفاتيح غير المستخدمة."
        }
      },
      {
        "id": "d",
        "label": "Left Anti Join"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "You want rows in the Left table (Fact) that have NO match in the Right table (Dimension).",
      "ar": "إنت عايز الصفوف الموجودة في الجدول الشمال (Fact) ومالهاش أي تطابق في اليمين (Dimension)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Left Anti Join returns exclusively rows in the left (Fact) table with no matching key in the right (Dimension) table—ideal for orphan key audits.",
        "ar": "الـ Left Anti Join بيرجع فقط الصفوف الموجودة في الجدول الشمال (Fact) بدون تطابق في اليمين (Dimension) — مثالي لكشف الأيتام."
      },
      "walkthrough": [
        {
          "en": "Why it works: Merging `FactSales` (Left) with `DimProduct` (Right) using Left Anti surfaces all 20 `ProductID = 999` rows immediately.",
          "ar": "السبب الفني: دمج `FactSales` شمال و `DimProduct` يمين بـ Left Anti بيطلع الـ 20 صف بتوع `ProductID = 999` فوراً."
        },
        {
          "en": "Business impact: Without catching orphans, product-level revenue and channel return rates silently drop unmatched transactions.",
          "ar": "أثر القرار: بدون فحص الأيتام، مبيعات المنتجات ومرتجعات القنوات بتفقد صفوف صامتة."
        },
        {
          "en": "Live verification: Keep an orphan-audit query with `Enable Load` turned OFF so you can verify 0 orphans after mapping to an `\"Unknown\"` member.",
          "ar": "التحقق في Power BI: اعمل استعلام فحص أيتام مع إغلاق `Enable Load` وتأكد إن الناتج صفر بعد المعالجة."
        }
      ],
      "takeaway": {
        "en": "Use Left Anti Join to audit referential integrity (`DQ-S15`, `DQ-S16`, `DQ-R03`) before loading.",
        "ar": "استخدم Left Anti Join لفحص سلامة المفاتيح (`DQ-S15` و `DQ-S16` و `DQ-R03`) قبل التحميل."
      }
    }
  },
  {
    "id": "t2-q44",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "edge-case",
    "difficulty": "Core",
    "prompt": {
      "en": "In `Raw_WebsiteTraffic.csv`, 13 rows have `PageViews < Sessions` (`DQ-W02`). Why is that logically impossible for valid web tracking?",
      "ar": "في `Raw_WebsiteTraffic.csv`، في 13 صف فيهم `PageViews < Sessions` (`DQ-W02`). ليه ده مستحيل منطقياً في تتبع الويب السليم؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Every recorded session must include at least one page view"
      },
      {
        "id": "b",
        "label": "Bounced sessions always generate at least three page views",
        "whyWrong": {
          "en": "A bounced session typically has only 1 page view—still >= 1 per session.",
          "ar": "الجلسة المرتدة فيها صفحة واحدة على الأقل (مش 3)، لكن برضه PageViews >= Sessions."
        }
      },
      {
        "id": "c",
        "label": "Power BI requires `PageViews` to be an exact multiple of 10",
        "whyWrong": {
          "en": "There is no multiple-of-10 requirement; the rule is simply `PageViews >= Sessions`.",
          "ar": "مفيش قاعدة مضاعفات 10؛ القاعدة المنطقية بس إن `PageViews >= Sessions`."
        }
      },
      {
        "id": "d",
        "label": "Mobile devices never record `Sessions` in web analytics",
        "whyWrong": {
          "en": "Mobile accounts for 57.4% of all Nile sessions (220,064 sessions).",
          "ar": "الموبايل يمثل 57.4% من كل جلسات Nile (220,064 جلسة)."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Can a user start a website session without loading even 1 page?",
      "ar": "هل ينفع مستخدم يبدأ جلسة على الموقع من غير ما يفتح حتى صفحة واحدة؟"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Every valid web session generates ≥ 1 page view (`PageViews >= Sessions`); violations (`DQ-W02`) signal broken tracking tags and corrupt `Pages / Session`.",
        "ar": "كل جلسة سليمة لازم تسجل صفحة واحدة على الأقل (`PageViews >= Sessions`)؛ أي مخالفة (`DQ-W02`) معناها عطل تتبع بتبوظ `Pages / Session`."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Even a bounced visit loads 1 landing page, so `Pages / Session` can never legitimately drop below 1.0.",
          "ar": "السبب الفني: حتى الزيارة المرتدة بتحمّل صفحة هبوط واحدة، فمستحيل `Pages / Session` يكون أقل من 1."
        },
        {
          "en": "Business impact: Unflagged tracking bugs understate engagement depth (`Pages / Session = 3.62` clean).",
          "ar": "أثر القرار: تجاهل أخطاء التتبع يقلل مؤشر التفاعل (`Pages / Session = 3.62`)."
        },
        {
          "en": "Live verification: Add a Power Query validation flag `[PageViews] < [Sessions]`, document the 13 affected rows, and log your treatment under `DQ-W02`.",
          "ar": "التحقق في Power BI: أضف عمود فحص `[PageViews] < [Sessions]` ووثّق الصفوف المتأثرة تحت `DQ-W02`."
        }
      ],
      "takeaway": {
        "en": "Always enforce domain-logic invariants (`PageViews >= Sessions`, `ReturnDate >= OrderDate`, `Quantity > 0`).",
        "ar": "دايماً افحص القواعد المنطقية (`PageViews >= Sessions` و `ReturnDate >= OrderDate` و `Quantity > 0`)."
      }
    }
  },
  {
    "id": "t2-q45",
    "track": "data-analysis",
    "moduleId": "da-power-query",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "You created 4 helper staging queries in Power Query to clean `Raw_Sales.csv` before loading the final `FactSales`. What setting should you disable on those 4 staging queries?",
      "ar": "عملت 4 استعلامات وسيطة (Staging Queries) في Power Query لتنظيف `Raw_Sales.csv` قبل تحميل `FactSales` النهائي. إيه الإعداد اللي لازم تقفله على الـ 4 استعلامات دول؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Include in Report Refresh",
        "whyWrong": {
          "en": "Disabling refresh stops upstream staging queries from picking up new source data.",
          "ar": "إيقاف Refresh بيمنع الاستعلامات الوسيطة من تحديث الداتا الجديدة."
        }
      },
      {
        "id": "b",
        "label": "Enable Load"
      },
      {
        "id": "c",
        "label": "Auto Detect Data Types",
        "whyWrong": {
          "en": "Data type detection is a step option, not the setting that keeps staging tables out of VertiPaq RAM.",
          "ar": "اكتشاف الأنواع مش هو اللي بيمنع تحميل الجدول الوسيط في الموديل."
        }
      },
      {
        "id": "d",
        "label": "Query Folding",
        "whyWrong": {
          "en": "Query Folding pushes transforms to the source for speed—you never want to break it unnecessarily.",
          "ar": "Query Folding ميزة لتسريع التحميل مش إعداد لإخفاء الجداول الوسيطة."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "You still want the staging queries to refresh upstream, just NOT materialize as duplicate tables in the Power BI data model.",
      "ar": "عايز الاستعلامات الوسيطة تتحدث مع الـ Refresh بس ما تتحملش كجداول مكررة في الموديل."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Uncheck `Enable Load` (keeping `Include in Report Refresh` checked) on staging queries to save VertiPaq memory and keep Model View clean.",
        "ar": "اقفل `Enable Load` (مع إبقاء `Include in Report Refresh` شغال) على استعلامات الـ Staging لتوفير الرام وتنظيف الموديل."
      },
      "walkthrough": [
        {
          "en": "Why it works: Italicized staging queries still feed downstream `FactSales` during refresh without duplicating rows in memory.",
          "ar": "السبب الفني: الاستعلام الوسيط المائل بيتغذى منه `FactSales` وقت الـ Refresh من غير ما ياخد مساحة مكررة في الرام."
        },
        {
          "en": "Business impact: Faster 15-minute refresh target (Nile FR requirement) and zero risk of report builders dragging fields from dirty staging tables.",
          "ar": "أثر القرار: تحديث أسرع وعدم خلط مصممي التقارير بين الجداول الخام والنظيفة."
        },
        {
          "en": "Live verification: Right-click each staging query in Power Query Editor and verify its name appears in *italics* and is absent from Model View.",
          "ar": "التحقق في Power BI: تأكد إن أسماء استعلامات الـ Staging ظاهرة بخط مائل ومش موجودة في Model View."
        }
      ],
      "takeaway": {
        "en": "Disable `Enable Load` on every staging/audit query so only clean Star Schema tables enter Model View.",
        "ar": "عطّل `Enable Load` على كل استعلامات الـ Staging والفحص عشان الموديل يفضل نظيف."
      }
    }
  },
  {
    "id": "t2-q46",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "A student tries to link `FactSales[OrderID]` directly to `FactReturns[OrderID]` as a `1:*` relationship in Nile’s Model View. Why does Power BI reject it?",
      "ar": "طالب حاول يربط `FactSales[OrderID]` بـ `FactReturns[OrderID]` مباشرة بعلاقة `1:*` في Nile. ليه Power BI هيرفضها؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`OrderID` is stored as text instead of an integer key",
        "whyWrong": {
          "en": "Power BI allows 1:* relationships on text keys as long as the 1-side is unique.",
          "ar": "Power BI بيسمح بعلاقة 1:* على مفاتيح نصية عادي بشرط تكون فريدة."
        }
      },
      {
        "id": "b",
        "label": "`FactReturns` already has an active link to `DimDate`",
        "whyWrong": {
          "en": "`FactReturns[ReturnDate]` is actually an INACTIVE link to `DimDate`, and that does not block a key join.",
          "ar": "علاقة `ReturnDate` أصلاً غير نشطة، وده مش سبب رفض ربط `OrderID`."
        }
      },
      {
        "id": "c",
        "label": "`OrderID` repeats in `FactSales` across multi-line orders"
      },
      {
        "id": "d",
        "label": "Power BI forbids connecting two tables that start with `Fact`",
        "whyWrong": {
          "en": "Table naming prefixes have zero effect on the VertiPaq engine.",
          "ar": "اسم الجدول مالوش أي تأثير على محرك العلاقات."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Check `FactSales` grain: 13,291 valid lines across 10,001 orders (2,729 multi-line orders).",
      "ar": "افتكر مستوى الصف في `FactSales`: 13,291 سطر في 10,001 أوردر (2,729 أوردر فيهم أكتر من سطر)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`FactSales` is at order-line grain, so `OrderID` is NOT unique (2,729 multi-line orders). Relate `FactSales` and `FactReturns` through shared Dimensions instead.",
        "ar": "`FactSales` على مستوى سطر المنتج فـ `OrderID` متكرر (2,729 أوردر) — اربط الجدولين عبر جداول الأبعاد المشتركة مش ببعض مباشرة."
      },
      "walkthrough": [
        {
          "en": "Why it fails: A `1:*` relationship requires unique values on the `1`-side; repeating `OrderID` forces a dangerous many-to-many join.",
          "ar": "السبب الفني: علاقة `1:*` تشترط تفرد المفتاح في طرف `1`، وتكرار `OrderID` بيفرض Many-to-Many."
        },
        {
          "en": "Business impact: Fact-to-fact many-to-many joins cause row fan-out and double-counted refunds/sales.",
          "ar": "أثر القرار: ربط Fact بـ Fact بعلاقة Many-to-Many بيضاعف الأرقام والمرتجعات."
        },
        {
          "en": "Live verification: Check `Data_Model_Documentation.pdf` p. 3—connect both Facts to `DimDate`, `DimProduct`, and `DimCustomer` with single-direction `1:*` arrows.",
          "ar": "التحقق في Power BI: اربط كلا الجدولين بـ `DimDate` و `DimProduct` و `DimCustomer` بأسهم `1:*` أحادية الاتجاه."
        }
      ],
      "takeaway": {
        "en": "Never link Fact tables directly on a non-unique key; conform them through shared Dimensions.",
        "ar": "ممنوع ربط جداول الـ Fact ببعض على مفتاح متكرر؛ اجمعهم عبر Dimensions مشتركة."
      }
    }
  },
  {
    "id": "t2-q47",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "scenario",
    "difficulty": "Applied",
    "prompt": {
      "en": "An order is placed in December 2024 and returned in January 2025. In Nile’s model, `FactReturns[ReturnDate] → DimDate[FullDate]` is dashed (inactive). How do you show that refund in **January 2025**?",
      "ar": "أوردر اتباع في ديسمبر 2024 ورجع في يناير 2025. في موديل Nile، علاقة `FactReturns[ReturnDate]` بـ `DimDate` متقطعة (Inactive). إزاي تعرض مبلغ الاسترداد في **يناير 2025**؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Activate both `OrderDate` and `ReturnDate` links at once",
        "whyWrong": {
          "en": "Power BI allows only one active path between two tables without ambiguity.",
          "ar": "Power BI بيسمح بمسار نشط واحد فقط لمنع الغموض."
        }
      },
      {
        "id": "b",
        "label": "Wrap `SUM(RefundAmount)` with `ALL(DimDate)`",
        "whyWrong": {
          "en": "`ALL(DimDate)` removes the month filter completely instead of switching the date relationship.",
          "ar": "`ALL(DimDate)` بيمسح فلتر الشهر خالص بدل ما يفعّل تاريخ الإرجاع."
        }
      },
      {
        "id": "c",
        "label": "Use `RELATED(DimDate[Month])` inside `FactReturns`",
        "whyWrong": {
          "en": "`RELATED` only traverses active relationships, so it fails on an inactive dashed link.",
          "ar": "`RELATED` بتشتغل على العلاقات النشطة فقط."
        }
      },
      {
        "id": "d",
        "label": "Use `CALCULATE` with `USERELATIONSHIP` on `ReturnDate`"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Look at Measure `M29` (`Refunds by Return Date`) in Nile’s `DAX_Measures_Library.md`.",
      "ar": "افتكر معادلة `M29` في مكتبة DAX لمشروع Nile."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`M29`: `CALCULATE(SUM(FactReturns[RefundAmount]), USERELATIONSHIP(FactReturns[ReturnDate], DimDate[FullDate]))` activates the dashed date link for that measure only.",
        "ar": "معادلة `M29` تستخدم `USERELATIONSHIP` جوه `CALCULATE` لتفعيل علاقة `ReturnDate` المتقطعة داخل هذا المؤشر فقط."
      },
      "walkthrough": [
        {
          "en": "Why it works: `USERELATIONSHIP` temporarily activates the inactive `ReturnDate → FullDate` link within `CALCULATE`’s filter context.",
          "ar": "السبب الفني: `USERELATIONSHIP` تنشّط الرابط المتقطع مؤقتاً أثناء حساب هذا الـ Measure فقط."
        },
        {
          "en": "Business impact: Finance sees January cash refunds in January (when cash left) instead of distorting December sales.",
          "ar": "أثر القرار: الإدارة المالية بتشوف المرتجعات في شهر حدوثها الفعلي (يناير) بدون خلط مع مبيعات ديسمبر."
        },
        {
          "en": "Live verification: Put `DimDate[Year-Month]` on rows and confirm the Dec-sold / Jan-returned refund appears under Jan 2025.",
          "ar": "التحقق في Power BI: اعرض `M29` على محور الأشهر وتأكد إن المرتجع ظهر في يناير 2025."
        }
      ],
      "takeaway": {
        "en": "Use Role-Playing Dates + `USERELATIONSHIP` for `ReturnDate`, `CampaignStartDate`, and `InteractionDate`.",
        "ar": "استخدم `USERELATIONSHIP` مع كل التواريخ غير النشطة (`ReturnDate` و `CampaignStartDate` و `InteractionDate`)."
      }
    }
  },
  {
    "id": "t2-q48",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "bug-hunt",
    "difficulty": "Tricky",
    "prompt": {
      "en": "On Page 6 (Regional Performance), a Regional Manager selects `Region = MENA`. `Campaign Revenue` updates to MENA, yet `Marketing Spend` stays flat or blank. Why?",
      "ar": "في صفحة 6 (Regional Performance)، مدير منطقة اختار `Region = MENA`. إيراد الحملات اتفلتر لـ MENA، لكن `Marketing Spend` ما اتفلترش بالمنطقة. ليه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`FactMarketingCampaigns` has no `Region` column"
      },
      {
        "id": "b",
        "label": "`Marketing Spend` uses `ALL(DimCustomer)` inside M34",
        "whyWrong": {
          "en": "`M34` is simply `SUM(FactMarketingCampaigns[ActualSpend])`—no `ALL` modifier.",
          "ar": "معادلة `M34` هي `SUM(ActualSpend)` مباشرة بدون `ALL`."
        }
      },
      {
        "id": "c",
        "label": "RLS automatically hides `ActualSpend` from Regional Managers",
        "whyWrong": {
          "en": "The structural cause is that `FactMarketingCampaigns` is recorded at Campaign/Channel grain without a Region key.",
          "ar": "السبب الهيكلي إن جدول الحملات أصلاً مفيهوش عمود Region."
        }
      },
      {
        "id": "d",
        "label": "`DimDate` blocks cross-filtering from `DimStore` to campaigns",
        "whyWrong": {
          "en": "`DimDate` is unrelated to geographic Region filtering.",
          "ar": "`DimDate` مالوش علاقة بفلتر الـ Region."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Check the columns of `Raw_MarketingCampaigns.csv` and `nile-assessment.md` Attribution/Page 6 rules.",
      "ar": "راجع أعمدة `Raw_MarketingCampaigns.csv` وملاحظة صفحة 6 في دليل التقييم."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`FactMarketingCampaigns` tracks spend at the Campaign/Channel level with NO `Region` column; document an explicit allocation basis before quoting regional ROAS.",
        "ar": "جدول `FactMarketingCampaigns` بيسجل الصرف على مستوى الحملة والقناة فقط بدون `Region` — لازم توضح قاعدة توزيع الصرف قبل حساب ROAS إقليمي."
      },
      "walkthrough": [
        {
          "en": "Why it happens: `Region` filters `FactSales` via `DimCustomer`/`DimStore`, but no filter path reaches `FactMarketingCampaigns`.",
          "ar": "السبب الفني: `Region` بيفلتر `FactSales` عن طريق `DimCustomer`/`DimStore` بس مفيش مسار يوصل لـ `FactMarketingCampaigns`."
        },
        {
          "en": "Business impact: Dividing MENA-only Campaign Revenue by Global Marketing Spend artificially crushes regional ROAS.",
          "ar": "أثر القرار: قسمة إيراد MENA بس على الإنفاق العالمي كله بيخلي ROAS المنطقة يبان خسران غلط!"
        },
        {
          "en": "Live verification: Explain your spend-allocation assumption (e.g., proportional to regional campaign revenue or clicks) and show global vs. regional reconciliation.",
          "ar": "التحقق في Power BI: وضّح أساس التوزيع في المذكرة وتأكد إن مجموع الإنفاق الموزع يساوي الإنفاق العالمي ($957k)."
        }
      ],
      "takeaway": {
        "en": "Always verify whether numerator and denominator share the same dimension filter path before dividing!",
        "ar": "دايماً تأكد إن البسط والمقام بيتفلتروا بنفس الـ Dimension قبل ما تقسمهم على بعض!"
      }
    }
  },
  {
    "id": "t2-q49",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "Why must you click **Mark as Date Table** on `DimDate[FullDate]` (2015–2026) in Nile’s model?",
      "ar": "ليه لازم تفعّل **Mark as Date Table** على `DimDate[FullDate]` (2015–2026) في موديل Nile؟"
    },
    "options": [
      {
        "id": "a",
        "label": "It automatically fixes impossible dates like `Feb 31` in raw CSVs",
        "whyWrong": {
          "en": "Impossible dates (`DQ-S04`) must be cleaned in Power Query; marking a date table does not clean raw facts.",
          "ar": "التواريخ المستحيلة (`DQ-S04`) بتتنظف في Power Query مش بـ Mark as Date Table."
        }
      },
      {
        "id": "b",
        "label": "Enables reliable Time Intelligence (`TOTALYTD`, `SAMEPERIODLASTYEAR`)"
      },
      {
        "id": "c",
        "label": "It converts `DimDate` into a Fact table for faster `SUMX`",
        "whyWrong": {
          "en": "`DimDate` remains a Dimension table on the `1`-side of relationships.",
          "ar": "`DimDate` يفضل جدول Dimension في طرف `1`."
        }
      },
      {
        "id": "d",
        "label": "It activates all dashed inactive date relationships at once",
        "whyWrong": {
          "en": "Inactive date links stay dashed and still require `USERELATIONSHIP`.",
          "ar": "العلاقات المتقطعة تفضل غير نشطة وتحتاج `USERELATIONSHIP`."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Think about what Power BI’s built-in hidden date tables and Time Intelligence functions require.",
      "ar": "فكر في اللي بتحتاجه دوال الـ Time Intelligence زي `TOTALYTD` و `SAMEPERIODLASTYEAR`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Marking `DimDate[FullDate]` validates contiguous unique dates, disables bloated auto-date hierarchies, and ensures `TOTALYTD`/`DATEADD`/`SAMEPERIODLASTYEAR` work accurately.",
        "ar": "تعريف `DimDate[FullDate]` كجدول تاريخ يتحقق من تسلسل التواريخ بدون فراغات ويضمن دقة دوال Time Intelligence ويلغي التواريخ التلقائية الثقيلة."
      },
      "walkthrough": [
        {
          "en": "Why it works: Time Intelligence requires a contiguous date column (`4,383` days from Jan 1, 2015 to Dec 31, 2026) with no gaps or duplicates.",
          "ar": "السبب الفني: دوال الوقت تحتاج عمود تواريخ متصل (4,383 يوم) بدون فجوات أو تكرار."
        },
        {
          "en": "Business impact: Prevents wrong YoY/FYTD totals and reduces model memory footprint.",
          "ar": "أثر القرار: يمنع أخطاء مقارنات YoY و FYTD ويقلل استهلاك الذاكرة."
        },
        {
          "en": "Live verification: Right-click `DimDate` → `Mark as date table` → pick `FullDate`, and confirm M17–M23 return expected 2026 vs. 2025 YoY growth.",
          "ar": "التحقق في Power BI: تأكد من علامة جدول التاريخ على `DimDate` واختبر M18 و M20."
        }
      ],
      "takeaway": {
        "en": "Always supply and mark a dedicated contiguous `DimDate` table (`2015–2026`).",
        "ar": "دايماً عرّف جدول `DimDate` مخصص ومتصل كجدول تاريخ رسمي."
      }
    }
  },
  {
    "id": "t2-q50",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "In `FactWebsiteTraffic` (14,000 rows), each row represents a grouped batch of sessions (`Sessions` column sums to `383,496`). What goes wrong if you use `COUNTROWS(FactWebsiteTraffic)` for Total Sessions?",
      "ar": "في `FactWebsiteTraffic` (14,000 صف)، كل صف بيمثل مجموعة جلسات (مجموع عمود `Sessions` = `383,496`). إيه اللي هيبوظ لو استخدمت `COUNTROWS(FactWebsiteTraffic)` لحساب Total Sessions؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Returns `14,000` rows instead of `383,496` sessions"
      },
      {
        "id": "b",
        "label": "It double-counts `PageViews` across Desktop and Mobile",
        "whyWrong": {
          "en": "`COUNTROWS` counts table rows, not `PageViews`.",
          "ar": "`COUNTROWS` بيعد الصفوف فقط مالوش علاقة بـ `PageViews`."
        }
      },
      {
        "id": "c",
        "label": "It automatically excludes bounced sessions from the total",
        "whyWrong": {
          "en": "`COUNTROWS` counts all rows regardless of `BounceFlag`.",
          "ar": "`COUNTROWS` بيعد كل الصفوف بغض النظر عن `BounceFlag`."
        }
      },
      {
        "id": "d",
        "label": "It raises a circular dependency error in Model View",
        "whyWrong": {
          "en": "It computes without error—which makes the understated 14,000 number a silent trap!",
          "ar": "المعادلة بتشتغل من غير Error وده اللي بيخليها فخ صامت!"
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Compare `M41`: `Total Sessions = SUM(FactWebsiteTraffic[Sessions])` vs. `COUNTROWS`.",
      "ar": "قارن معادلة `M41`: `SUM(FactWebsiteTraffic[Sessions])` مقابل `COUNTROWS`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Each `FactWebsiteTraffic` row stores an aggregated `Sessions` count—always use `SUM(FactWebsiteTraffic[Sessions])` (`383,496`), never `COUNTROWS` (`14,000`).",
        "ar": "كل صف في `FactWebsiteTraffic` شايل عدد جلسات مجمّع — استخدم دايماً `SUM(Sessions)` (`383,496`) مش `COUNTROWS` (`14,000`)."
      },
      "walkthrough": [
        {
          "en": "Why it fails: `COUNTROWS` ignores the row grain and understates traffic by 96% (`14,000` vs. `383,496`).",
          "ar": "السبب الفني: `COUNTROWS` بيتجاهل الـ Grain ويقلل الترافيك بنسبة 96%."
        },
        {
          "en": "Business impact: Makes `Pages / Session` explode from `3.62` to `99.0` and ruins conversion/funnel analysis on Page 5!",
          "ar": "أثر القرار: بيخلي `Pages / Session` ينفجر من `3.62` لـ `99` ويبوظ قمع التحويل في صفحة 5!"
        },
        {
          "en": "Live verification: Check card `M41` on Page 5 reads `383,496` clean sessions and `Pages / Session` = `3.62`.",
          "ar": "التحقق في Power BI: تأكد إن كارت `M41` يعرض `383,496` جلسة و `Pages / Session = 3.62`."
        }
      ],
      "takeaway": {
        "en": "Verify every Fact table’s row grain before choosing `SUM`, `COUNTROWS`, or `DISTINCTCOUNT`.",
        "ar": "تأكد من الـ Grain بتاع كل جدول Fact قبل ما تختار `SUM` أو `COUNTROWS` أو `DISTINCTCOUNT`."
      }
    }
  },
  {
    "id": "t2-q51",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "edge-case",
    "difficulty": "Tricky",
    "prompt": {
      "en": "Why does Nile’s reference model avoid enabling **Bi-Directional** cross-filtering between Dimensions and multiple Fact tables (`FactSales`, `FactReturns`, `FactWebsiteTraffic`)?",
      "ar": "ليه التصميم المرجعي لمشروع Nile بيتجنب تشغيل **Bi-Directional** بين جداول الـ Dimensions وجداول الـ Fact المتعددة (`FactSales` و `FactReturns` و `FactWebsiteTraffic`)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Bi-Directional filtering disables `USERELATIONSHIP` in DAX",
        "whyWrong": {
          "en": "`USERELATIONSHIP` still works; the real risks are ambiguous paths, performance loss, and unintended cross-fact filtering.",
          "ar": "المشكلة الحقيقية هي المسارات الغامضة وبطء الأداء وتضخيم الأرقام بين الـ Facts."
        }
      },
      {
        "id": "b",
        "label": "Creates ambiguous filter paths and unintended cross-fact leakage"
      },
      {
        "id": "c",
        "label": "Power BI Desktop forbids Bi-Directional arrows in Star Schemas",
        "whyWrong": {
          "en": "Power BI allows toggling Both, which is why analysts accidentally break models with it.",
          "ar": "Power BI بيسمح بتشغيلها وده اللي بيوقع المحللين في الفخ."
        }
      },
      {
        "id": "d",
        "label": "It automatically converts Import mode into DirectQuery",
        "whyWrong": {
          "en": "Cross-filter direction does not change storage mode.",
          "ar": "اتجاه الفلترة ما بيغيرش وضع التخزين."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Think about what happens when `DimProduct` and `DimDate` connect to both `FactSales` and `FactReturns` with two-way arrows.",
      "ar": "فكر إيه اللي يحصل لما `DimProduct` و `DimDate` يرتبطوا بجدولين Fact بأسهم في الاتجاهين."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Keep `1:*` single-direction filters from Dimensions to Facts; Bi-Directional filtering across multi-fact models introduces ambiguity, slow queries, and cross-fact leakage.",
        "ar": "حافظ على اتجاه واحد `1:*` من الـ Dimension للـ Fact؛ الـ Bi-Directional في موديل متعدد الـ Facts يسبب مسارات غامضة وتسريب فلاتر وبطء."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Two-way arrows let filters bounce upstream from `FactSales` into `DimCustomer`/`DimProduct` and leak into `FactReturns` or `FactWebsiteTraffic`.",
          "ar": "السبب الفني: الأسهم الثنائية بتخلي الفلاتر ترجع من `FactSales` للـ Dimensions وتأثر على `FactReturns` بدون قصد."
        },
        {
          "en": "Business impact: Returns or traffic metrics silently drop customers who had no matching sales row in the active filter.",
          "ar": "أثر القرار: مؤشرات المرتجعات أو الترافيك بتتغير غلط حسب مبيعات جدول تاني."
        },
        {
          "en": "Live verification: Inspect Model View and verify every relationship arrow points strictly `1 → *` downstream (use `CROSSFILTER` inside a specific measure only when explicitly needed).",
          "ar": "التحقق في Power BI: راجع Model View وتأكد إن كل الأسهم متجهة `1 → *` في اتجاه واحد فقط."
        }
      ],
      "takeaway": {
        "en": "Single-direction `1:*` is the default Star Schema rule; never flip to Both globally.",
        "ar": "الفلترة أحادية الاتجاه `1:*` هي القاعدة الذهبية في Star Schema."
      }
    }
  },
  {
    "id": "t2-q52",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "In Nile’s Star Schema (`Data_Model_Documentation.pdf`), why is a **Star Schema** preferred over a deeply normalized **Snowflake** schema for Power BI?",
      "ar": "في موديل Nile (`Data_Model_Documentation.pdf`)، ليه بنفضّل **Star Schema** على **Snowflake** في Power BI؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Star Schema forbids creating any DAX Calculated Columns",
        "whyWrong": {
          "en": "Star Schema supports Calculated Columns (like `NetRevenue`) normally.",
          "ar": "Star Schema يدعم Calculated Columns عادي."
        }
      },
      {
        "id": "b",
        "label": "Snowflake schemas cannot store more than 10,000 rows",
        "whyWrong": {
          "en": "Snowflake has no 10,000-row limit; the drawback is extra join hops and slower queries.",
          "ar": "مفيش حد 10,000 صف؛ العيب هو كثرة الـ Joins وبطء الاستعلامات."
        }
      },
      {
        "id": "c",
        "label": "Fewer join hops, faster VertiPaq, and cleaner DAX"
      },
      {
        "id": "d",
        "label": "Star Schema automatically removes all 70 data quality issues",
        "whyWrong": {
          "en": "Data quality issues are cleaned in Power Query before reaching the schema.",
          "ar": "مشاكل الجودة بتتنظف في Power Query قبل الموديل."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Compare join depth, VertiPaq compression/query speed, and Rubric Row 5 (15 pts).",
      "ar": "قارن عدد الـ Joins وسرعة محرك VertiPaq وبساطة الـ DAX (بند 5 في التقييم: 15 نقطة)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Star Schema flattens dimension hierarchies (`Category → SubCategory → Product` in `DimProduct`), reducing join hops for faster VertiPaq performance and clean DAX.",
        "ar": "الـ Star Schema يجمع مستويات الـ Dimension في جدول واحد (مثل `DimProduct`) فيقلل الـ Joins ويسرّع VertiPaq ويبسّط DAX."
      },
      "walkthrough": [
        {
          "en": "Why it works: Every Dimension sits 1 hop from the Fact tables, minimizing relationship traversal overhead.",
          "ar": "السبب الفني: كل Dimension على بُعد خطوة واحدة من جدول الـ Fact."
        },
        {
          "en": "Business impact: Keeps all 6 report pages responsive under cross-filtering and earns full 15/15 on Rubric Row 5 (Snowflake drops to Basic 50%!).",
          "ar": "أثر القرار: يضمن سرعة التقرير ويجيب 15/15 في بند 5 (الـ Snowflake بينزلك لـ Basic 50%!)."
        },
        {
          "en": "Live verification: Confirm `DimProduct`, `DimCustomer`, and `DimStore` hold flattened descriptive attributes directly with `1:*` links to Facts.",
          "ar": "التحقق في Power BI: تأكد في Model View إن جداول الأبعاد مسطحة ومربوطة مباشرة بالـ Facts."
        }
      ],
      "takeaway": {
        "en": "Keep dimensions denormalized in a clean Star Schema—Snowflake drops Rubric Row 5 to 50%.",
        "ar": "التزم بـ Star Schema نظيف — الـ Snowflake ينزل تقييم بند 5 للنص!"
      }
    }
  },
  {
    "id": "t2-q53",
    "track": "data-analysis",
    "moduleId": "da-data-model",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "In Model View, why should you **hide Foreign Keys** (`ProductID`, `CustomerID`, `StoreID`) inside `FactSales` from Report View?",
      "ar": "في Model View، ليه لازم **تخفي مفاتيح الـ Foreign Keys** (`ProductID` و `CustomerID` و `StoreID`) من جدول `FactSales` في Report View؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Hiding Foreign Keys deletes them from memory to save 50% RAM",
        "whyWrong": {
          "en": "Hidden columns still exist in the model so relationships work; hiding is strictly for report usability.",
          "ar": "الأعمدة المخفية تفضل موجودة عشان العلاقات تشتغل؛ الإخفاء لتنظيم التقرير ومنع الأخطاء."
        }
      },
      {
        "id": "b",
        "label": "Hiding Foreign Keys enforces Dynamic Row-Level Security (RLS)",
        "whyWrong": {
          "en": "Hiding columns is UI hygiene, NOT security (use RLS + `View As`).",
          "ar": "إخفاء الأعمدة تنظيم للواجهة مش أمان RLS!"
        }
      },
      {
        "id": "c",
        "label": "Hidden Foreign Keys cannot be used inside `USERELATIONSHIP`",
        "whyWrong": {
          "en": "DAX measures can reference hidden columns normally.",
          "ar": "معادلات DAX تقدر تستخدم الأعمدة المخفية بشكل طبيعي."
        }
      },
      {
        "id": "d",
        "label": "Forces users to slice via Dimensions, never Fact keys"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "What happens if a teammate drags `FactSales[ProductID]` onto a slicer instead of `DimProduct[ProductName]`?",
      "ar": "إيه اللي يحصل لو زميلك سحب `FactSales[ProductID]` في سلايسر بدل `DimProduct[ProductName]`؟"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Hiding Fact Foreign Keys forces report builders to slice using Dimension columns, ensuring filters flow cleanly to all conformed Fact tables.",
        "ar": "إخفاء الـ Foreign Keys في جداول Fact يجبر المستخدم يسحب الفلاتر من جداول الـ Dimension فتفلتر كل الـ Facts صح."
      },
      "walkthrough": [
        {
          "en": "Why it works: Slicing `FactSales[ProductID]` filters only `FactSales` and never reaches `FactReturns`; slicing `DimProduct` filters both!",
          "ar": "السبب الفني: السلايسر على `FactSales[ProductID]` بيفلتر المبيعات بس ومش بيوصل للمرتجعات؛ أما `DimProduct` بيفلتر الاثنين!"
        },
        {
          "en": "Business impact: Prevents accidental mismatched slicers and broken cross-filtering across visuals.",
          "ar": "أثر القرار: يمنع أخطاء السلايسرز وتعارض الأرقام بين الكروت والرسومات."
        },
        {
          "en": "Live verification: Switch to Report View and verify Foreign Keys are hidden on Facts while descriptive columns are visible on Dimensions.",
          "ar": "التحقق في Power BI: راجع قائمة الحقول في Report View وتأكد إن مفاتيح الـ Fact مخفية."
        }
      ],
      "takeaway": {
        "en": "Always slice by Dimensions, aggregate from Facts (via `_Measures`), and hide Fact Foreign Keys.",
        "ar": "فلتر من الـ Dimensions، واجمع من الـ Facts عبر `_Measures`، وأخفِ مفاتيح الـ Fact."
      }
    }
  },
  {
    "id": "t2-q54",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "On Nile’s Executive Overview, `Total Revenue` (M02) reads `$12.82M` while `Net Revenue` (M01) reads `$11.36M`. A teammate forgets `OrderStatus <> \"Cancelled\"` in M01. What happens?",
      "ar": "في صفحة Executive Overview لمشروع Nile، `Total Revenue` (M02) يساوي `$12.82M` و `Net Revenue` (M01) يساوي `$11.36M`. زميلك نسي شرط `OrderStatus <> \"Cancelled\"` في M01. إيه اللي هيحصل؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`Net Revenue` jumps by ~$408k across 519 cancelled lines"
      },
      {
        "id": "b",
        "label": "`Net Revenue` equals `Total Revenue` ($12.82M) exactly",
        "whyWrong": {
          "en": "`TotalSales` also includes tax and shipping (~$1.47M gap), not just cancelled lines.",
          "ar": "الفرق بين Total و Net بيشمل الضريبة والشحن كمان (~$1.47M) مش بس الأوردرات الملغية."
        }
      },
      {
        "id": "c",
        "label": "`Net Revenue` returns `BLANK()` whenever cancelled rows exist",
        "whyWrong": {
          "en": "`SUM` silently sums cancelled rows without any error or blank.",
          "ar": "`SUM` بيجمع الملغي صامتاً من غير ما يطلع BLANK."
        }
      },
      {
        "id": "d",
        "label": "`Gross Profit` automatically deducts the cancelled lines anyway",
        "whyWrong": {
          "en": "Every sales measure (`M01`–`M06`) must explicitly apply `OrderStatus <> \"Cancelled\"`.",
          "ar": "كل معادلات المبيعات لازم تحط شرط استبعاد Cancelled بنفسها."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Check `NILE_METRICS`: 519 cancelled lines carry `$408,232` in `NetRevenue`, and `M02` also differs from `M01` by tax & shipping.",
      "ar": "افتكر أرقام Nile: في 519 سطر ملغي بقيمة `$408,232`، وكمان `TotalSales` بيشمل الضريبة والشحن."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Always filter `FactSales[OrderStatus] <> \"Cancelled\"` consistently across Net Revenue, Total Revenue, Gross Profit, Total Orders, and Units Sold—and never confuse Gross (`TotalSales`) with Net (`NetRevenue`).",
        "ar": "استبعد `OrderStatus <> \"Cancelled\"` في كل معادلات المبيعات، وفرّق دايماً بين `TotalSales` (شامل ضريبة وشحن) و `NetRevenue` (الصافي)."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Omitting the status filter inflates Net Revenue by $408,232 (519 cancelled lines) and breaks reconciliation with Gross Profit and Total Orders.",
          "ar": "السبب الفني: نسيان الفلتر بيزود الإيراد $408,232 من أوردرات ملغية ويبوظ التطابق بين المؤشرات."
        },
        {
          "en": "Business impact: Leadership celebrates phantom revenue and overestimates profit margin and order volume.",
          "ar": "أثر القرار: الإدارة بتبني قراراتها على إيرادات وهمية لم تُحصّل أصلاً."
        },
        {
          "en": "Live verification: Check `M01 = $11.36M`, `M02 = $12.82M`, `M03 = $3.43M`, `M05 = 10,001` orders, all applying `OrderStatus <> \"Cancelled\"`.",
          "ar": "التحقق في Power BI: تأكد إن M01 = $11.36M و M02 = $12.82M و M05 = 10,001 أوردر وكلهم بيستبعدوا Cancelled."
        }
      ],
      "takeaway": {
        "en": "Apply `OrderStatus <> \"Cancelled\"` uniformly across M01–M06 and keep Gross vs. Net revenue distinct.",
        "ar": "طبّق استبعاد Cancelled في كل معادلات المبيعات وافصل الإيراد الإجمالي عن الصافي."
      }
    }
  },
  {
    "id": "t2-q55",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "A teammate writes `AOV = AVERAGE(FactSales[NetRevenue])` in Nile and reports `$854.34`. Your `DIVIDE([Net Revenue], [Total Orders])` reports `$1,135.39`. Why is `$854.34` wrong?",
      "ar": "زميلك كتب `AOV = AVERAGE(FactSales[NetRevenue])` في Nile فطلع `$854.34`، بينما معادلتك `DIVIDE([Net Revenue], [Total Orders])` طلعت `$1,135.39`. ليه `$854.34` غلط؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`AVERAGE` ignores discounts while `DIVIDE` applies them",
        "whyWrong": {
          "en": "`FactSales[NetRevenue]` already nets out discounts; the error is dividing by lines instead of orders.",
          "ar": "عمود `NetRevenue` مخصوم منه الخصم أصلاً؛ الغلط إننا قسمنا على عدد السطور مش الأوردرات."
        }
      },
      {
        "id": "b",
        "label": "`AVERAGE` averages 13,291 order lines, not 10,001 orders"
      },
      {
        "id": "c",
        "label": "`AVERAGE` includes tax and shipping from `TotalSales`",
        "whyWrong": {
          "en": "Both formulas used `NetRevenue`, not `TotalSales`.",
          "ar": "المعادلتين استخدموا `NetRevenue` مش `TotalSales`."
        }
      },
      {
        "id": "d",
        "label": "`DIVIDE` rounds every order up to the nearest hundred dollars",
        "whyWrong": {
          "en": "`DIVIDE` performs exact division with safe zero-handling.",
          "ar": "`DIVIDE` بتقسم بدقة كاملة بس بتحمي من القسمة على صفر."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Remember Dr. Shady Trap #10 & #11: `FactSales` has 13,291 valid lines across only 10,001 distinct orders.",
      "ar": "افتكر فخ د. شادي #10 و #11: جدول `FactSales` فيه 13,291 سطر في 10,001 أوردر فقط."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "An order with 3 products spans 3 rows in `FactSales`; `AVERAGE(NetRevenue)` yields average *line* value (`$854.34`), whereas true `AOV` (`M07`) divides `[Net Revenue]` by `DISTINCTCOUNT(OrderID)` (`$1,135.39`).",
        "ar": "الأوردر متعدد المنتجات بياخد أكتر من صف في `FactSales`؛ فـ `AVERAGE(NetRevenue)` بيدي متوسط السطر (`$854.34`)، أما `AOV` الحقيقي (`M07`) فبيقسم على `DISTINCTCOUNT(OrderID)` (`$1,135.39`)."
      },
      "walkthrough": [
        {
          "en": "Why it fails: 2,729 orders have multiple lines, making line count (`13,291`) 33% larger than order count (`10,001`).",
          "ar": "السبب الفني: وجود 2,729 أوردر متعدد السطور خلى عدد السطور أكبر بـ 33% من عدد الأوردرات."
        },
        {
          "en": "Business impact: Understates true basket value by $281 per order, distorting free-shipping thresholds and CAC payback math.",
          "ar": "أثر القرار: تقليل قيمة السلة $281 لكل أوردر بيبوظ حسابات حد الشحن المجاني واسترداد تكلفة العميل."
        },
        {
          "en": "Live verification: Verify `M05 = 10,001` distinct orders (`OrderStatus <> \"Cancelled\"`) and `M07 = $11,355,054 / 10,001 = $1,135.39`.",
          "ar": "التحقق في Power BI: تأكد إن `M05 = 10,001` أوردر وإن `M07 = $1,135.39`."
        }
      ],
      "takeaway": {
        "en": "Always count orders with `DISTINCTCOUNT(OrderID)` and compute `AOV = DIVIDE([Net Revenue], [Total Orders])`.",
        "ar": "عد الأوردرات بـ `DISTINCTCOUNT(OrderID)` واحسب `AOV = DIVIDE([Net Revenue], [Total Orders])`."
      }
    }
  },
  {
    "id": "t2-q56",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "scenario",
    "difficulty": "Tricky",
    "prompt": {
      "en": "Dr. Shady’s Page 5 Web KPI test: Device A has `10` sessions with `80%` bounce, and Device B has `10,000` sessions with `20%` bounce. What is the true **session-weighted Bounce Rate** (`M42`)?",
      "ar": "سؤال د. شادي لصفحة 5 (Web KPIs): جهاز A عليه `10` جلسات بنسبة ارتداد `80%`، وجهاز B عليه `10,000` جلسة بنسبة ارتداد `20%`. إيه الـ **Session-Weighted Bounce Rate** الصح (`M42`)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`50.00%` (simple mean of 80% and 20%)",
        "whyWrong": {
          "en": "Averaging percentages ignores that Device B has 1,000× more sessions than Device A!",
          "ar": "متوسط النسب بيتجاهل إن جهاز B عليه 1,000 ضعف جلسات جهاز A!"
        }
      },
      {
        "id": "b",
        "label": "`40.00%` (midpoint of total bounced flags)",
        "whyWrong": {
          "en": "Weighting by sessions gives `(8 + 2,000) / 10,010 = 20.06%`, not `40%`.",
          "ar": "الوزن بالجلسات يعطي `(8 + 2,000) / 10,010 = 20.06%`."
        }
      },
      {
        "id": "c",
        "label": "`20.06%` (`2,008 / 10,010`)"
      },
      {
        "id": "d",
        "label": "`10.00%` (`10 / 10,010` weighted ratio)",
        "whyWrong": {
          "en": "`10 / 10,010` is Device A’s traffic share (~0.1%), not overall Bounce Rate.",
          "ar": "دي نسبة حصة جهاز A مش معدل الارتداد الكلي."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Compute total bounced sessions (`10 × 0.8 + 10,000 × 0.2`) and divide by total sessions (`10,010`).",
      "ar": "احسب إجمالي الجلسات المرتدة (`8 + 2,000`) واقسم على إجمالي الجلسات (`10,010`)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Never average row-level or device-level Bounce Rates—`M42` divides total bounced sessions by `[Total Sessions]` (`2,008 / 10,010 = 20.06%`; Nile overall = `41.0%`).",
        "ar": "إوعى تاخد متوسط نسب الارتداد — معادلة `M42` تقسم إجمالي الجلسات المرتدة على إجمالي الجلسات (`20.06%`؛ وفي Nile الكلي `41.0%`)."
      },
      "walkthrough": [
        {
          "en": "Why it works: Device A contributes only 8 bounced sessions while Device B contributes 2,000; dividing totals (`2,008 / 10,010`) gives `20.06%`.",
          "ar": "السبب الفني: جهاز A ساهم بـ 8 جلسات مرتدة بس وجهاز B بـ 2,000؛ فالنسبة الحقيقية `2,008 / 10,010 = 20.06%`."
        },
        {
          "en": "Business impact: Unweighted `50%` would falsely panic management into redesigning a site whose real bounce is `20.06%`!",
          "ar": "أثر القرار: المتوسط غير الموزون (`50%`) هيخلي الإدارة تفتكر الموقع منهار وهو فعلياً `20.06%`!"
        },
        {
          "en": "Live verification: In Nile’s `FactWebsiteTraffic`, verify `M42 = 41.0%` (`157,150 / 383,496`) vs. naive unweighted `AVERAGE(BounceFlag) = 40.5%`.",
          "ar": "التحقق في Power BI: تأكد إن `M42 = 41.0%` (`157,150 / 383,496`) وليس المتوسط البسيط `40.5%`."
        }
      ],
      "takeaway": {
        "en": "Always compute Bounce Rate, Conversion Rate, and Profit Margin as ratios of sums, never averages of percentages.",
        "ar": "دايماً احسب Bounce Rate و Conversion Rate و Profit Margin كقسمة مجاميع مش متوسط نسب."
      }
    }
  },
  {
    "id": "t2-q57",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "storytelling",
    "difficulty": "Applied",
    "prompt": {
      "en": "In Nile’s Group 5 Web Analytics KPI Dashboard (seed 42), Mobile drives `57.4%` of sessions (`220,064`) with `45.5%` Bounce Rate and `1.16%` Conversion Rate, while Desktop (`35.4%`) converts at `2.72%`. What is the #1 executive priority?",
      "ar": "في لوحة Web Analytics KPI لجروب 5 (Nile seed 42)، الموبايل يجلب `57.4%` من الجلسات (`220,064`) بـ Bounce Rate `45.5%` وتحويل `1.16%` بس، بينما Desktop (`35.4%`) بيحوّل `2.72%`. إيه الأولوية التنفيذية رقم 1؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Block Mobile traffic so site-wide conversion rises to 2.72%",
        "whyWrong": {
          "en": "Blocking 57.4% of traffic throws away 2,552 real mobile conversions instead of fixing mobile UX!",
          "ar": "منع 57.4% من الزوار بيضيّع 2,552 عملية تحويل حقيقية بدل إصلاح تجربة الموبايل!"
        }
      },
      {
        "id": "b",
        "label": "Double Mobile ad spend immediately to buy more sessions",
        "whyWrong": {
          "en": "Pouring ad spend into a leaky 45.5%-bounce mobile funnel burns budget with negative ROI.",
          "ar": "ضخ إعلانات على صفحة موبايل بترتد بنسبة 45.5% بيحرق الميزانية."
        }
      },
      {
        "id": "c",
        "label": "Remove Mobile rows from `FactWebsiteTraffic` as outliers",
        "whyWrong": {
          "en": "Mobile is the largest legitimate customer channel, not a data error.",
          "ar": "الموبايل أكبر قناة شرعية مش خطأ بيانات."
        }
      },
      {
        "id": "d",
        "label": "Audit Mobile landing speed, UX, and checkout conversion funnel"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Mobile has the largest volume AND the biggest leak—lifting Mobile conversion from 1.16% toward Desktop’s 2.72% unlocks huge revenue without extra ad spend.",
      "ar": "الموبايل فيه أكبر حجم ترافيك وأكبر تسريب — تحسين تحويل الموبايل من 1.16% ناحية 2.72% يضاعف المبيعات من غير صرف إعلانات زيادة."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "The Mobile Paradox (57.4% volume, 45.5% bounce, 1.16% conversion) is Nile’s highest-leverage UX optimization opportunity—fix mobile funnel friction before scaling ad spend.",
        "ar": "مفارقة الموبايل (57.4% ترافيك، 45.5% ارتداد، 1.16% تحويل) هي أكبر فرصة لتحسين العائد — صلح تجربة الموبايل قبل زيادة صرف الإعلانات."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Even a +0.5 percentage-point lift in Mobile conversion on 220,064 sessions yields ~1,100 extra converted sessions at zero extra acquisition cost.",
          "ar": "السبب الفني: رفع تحويل الموبايل 0.5% فقط على 220,064 جلسة يجيب ~1,100 تحويل إضافي بدون دولار إعلانات زيادة."
        },
        {
          "en": "Business impact: Directly improves Marketing ROI (`-35.3%`) by converting traffic Nile already paid to attract.",
          "ar": "أثر القرار: يحسن الـ Marketing ROI السالب (`-35.3%`) باستغلال الترافيك اللي الشركة دافعة فيه فعلاً."
        },
        {
          "en": "Live verification: Cross-filter Page 5 by `Device = Mobile` and rank Landing Pages by Bounce Rate and Conversion Rate to isolate the worst mobile pages first.",
          "ar": "التحقق في Power BI: فلتر صفحة 5 على `Device = Mobile` ورتب الـ Landing Pages حسب الارتداد لتحديد أسوأ صفحات الموبايل."
        }
      ],
      "takeaway": {
        "en": "Fix conversion leaks on your highest-traffic device (Mobile) before asking for more acquisition budget.",
        "ar": "عالج تسريب التحويل على أكبر جهاز (الموبايل) قبل ما تطلب زيادة ميزانية الإعلانات."
      }
    }
  },
  {
    "id": "t2-q58",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "storytelling",
    "difficulty": "Tricky",
    "prompt": {
      "en": "In Nile Retail Group (seed 42), overall **ROAS** (`M36`) is **`2.14x`**, yet **Marketing ROI** (`M37`) is **`-35.3%`**. How can both numbers be true simultaneously?",
      "ar": "في مشروع Nile (seed 42)، الـ **ROAS** (`M36`) يساوي **`2.14x`** (أكبر من 2!)، ومع ذلك الـ **Marketing ROI** (`M37`) يساوي **`-35.3%`** (خسارة!). إزاي الرقمين صح في نفس الوقت؟"
    },
    "options": [
      {
        "id": "a",
        "label": "At ~30% margin, profit ($620k) is below spend ($957k)"
      },
      {
        "id": "b",
        "label": "`M36` forgot to exclude cancelled orders while `M37` excluded them",
        "whyWrong": {
          "en": "Both `M36` and `M37` build on `[Net Revenue]` / `[Gross Profit]` with cancelled lines excluded.",
          "ar": "المعادلتين مبنيين على استبعاد الأوردرات الملغية؛ الفرق هو الإيراد مقابل هامش الربح."
        }
      },
      {
        "id": "c",
        "label": "`M37` mistakenly added Platform `AttributedRevenue` to the denominator",
        "whyWrong": {
          "en": "`M37` denominator is `[Marketing Spend]` ($957k), not platform revenue.",
          "ar": "مقام `M37` هو `[Marketing Spend]` فقط."
        }
      },
      {
        "id": "d",
        "label": "A calculation bug—any campaign with `ROAS > 1` must have positive ROI",
        "whyWrong": {
          "en": "This is Dr. Shady’s classic trap! At 30% gross margin, break-even ROAS is `1 / 0.30 = 3.33x`, NOT `1.0x`!",
          "ar": "ده فخ د. شادي الشهير! عند هامش ربح 30%، نقطة التعادل هي `ROAS = 3.33x` مش `1.0x`!"
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Compare Campaign Revenue (`$2.05M`), Campaign Gross Profit (`$619.6k`, ~30.3% margin), and Marketing Spend (`$957.5k`).",
      "ar": "قارن إيراد الحملات (`$2.05M`) وربحها الإجمالي (`$619.6k` بهامش ~30%) مع إنفاق الإعلانات (`$957.5k`)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "ROAS measures *revenue* per ad dollar (`$2.05M / $957.5k = 2.14x`), while Marketing ROI measures *profit* after ad spend (`($619.6k − $957.5k) / $957.5k = -35.3%`). At ~30% margin, break-even ROAS is ~3.3×.",
        "ar": "الـ ROAS يقيس الإيراد لكل دولار إعلان (`2.14x`)، أما Marketing ROI فيقيس الربح بعد خصم الإعلان (`-35.3%`). عند هامش ربح 30%، التعادل يحتاج `ROAS ≈ 3.3x`."
      },
      "walkthrough": [
        {
          "en": "Why it happens: Every $1 of ad spend brought $2.14 in Net Revenue, but COGS + shipping ate ~70%, leaving only $0.65 in Gross Profit against $1.00 spent.",
          "ar": "السبب الفني: كل دولار إعلان جاب $2.14 إيراد، لكن التكلفة والشحن أخدوا ~70% فتبقى $0.65 ربح بس قصاد $1.00 صرف!"
        },
        {
          "en": "Business impact: Scaling campaigns solely because Page 1’s ROAS card is Green (>2x) loses $0.35 on every first-order ad dollar unless repeat-purchase CLV recovers it.",
          "ar": "أثر القرار: زيادة الصرف لمجرد إن ROAS أخضر (>2x) بتخسر الشركة على أول طلب لو ما راجعتش هامش الربح والـ CLV."
        },
        {
          "en": "Live verification: Inspect Page 1 & Page 2 side by side—show `ROAS = 2.14x`, `Campaign Profit = $619.6k`, `Spend = $957.5k`, and `ROI = -35.3%`.",
          "ar": "التحقق في Power BI: اعرض ROAS و ROI جنباً إلى جنب في صفحة 1 و 2 وبيّن فرق الإيراد عن هامش الربح."
        }
      ],
      "takeaway": {
        "en": "ROAS > 1 (even > 2) does NOT guarantee profit—always pair ROAS with profit-based Marketing ROI (`M37`).",
        "ar": "كون ROAS أكبر من 1 أو 2 لا يضمن الربحية — قارن دايماً مع Marketing ROI المبني على الربح (`M37`)."
      }
    }
  },
  {
    "id": "t2-q59",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "In `Raw_MarketingCampaigns.csv`, `AttributedRevenue` (`DQ-M01`, `$2.01M` deduped) differs by up to 30% per campaign from sales-derived `[Campaign Revenue]` (`$2.05M`). How must Nile handle it?",
      "ar": "في `Raw_MarketingCampaigns.csv`، عمود `AttributedRevenue` (`DQ-M01` بقيمة `$2.01M`) بيختلف لحد 30% عن `[Campaign Revenue]` المحسوب من المبيعات (`$2.05M`). إزاي تتعامل معاه في Nile؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Add `AttributedRevenue` to `[Net Revenue]` for full omnichannel sales",
        "whyWrong": {
          "en": "Adding platform-reported revenue to sales revenue double-counts the same orders!",
          "ar": "جمع إيراد المنصة مع مبيعات الفواتير بيعد نفس الأوردرات مرتين!"
        }
      },
      {
        "id": "b",
        "label": "Keep `[Platform Attributed Revenue]` separate; use sales for ROAS"
      },
      {
        "id": "c",
        "label": "Delete `FactMarketingCampaigns` rows where the two figures differ",
        "whyWrong": {
          "en": "Platform attribution windows naturally differ from ERP sales; never delete valid campaigns.",
          "ar": "اختلاف نوافذ الإسناد طبيعي بين منصات الإعلان والـ ERP؛ ممنوع حذف الحملات."
        }
      },
      {
        "id": "d",
        "label": "Average the two numbers inside `M36 ROAS` to compromise",
        "whyWrong": {
          "en": "Averaging two incompatible attribution definitions breaks single-source-of-truth governance.",
          "ar": "متوسط تعريفين مختلفين بيكسر قاعدة مصدر الحقيقة الواحد."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Check Nile’s `README.md` \"Key caution\" and Measure `M38` in `DAX_Measures_Library.md`.",
      "ar": "راجع تحذير `README.md` ومعادلة `M38` في مكتبة DAX لمشروع Nile."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Keep `[Platform Attributed Revenue]` (`M38`) strictly separate for diagnostic comparison; compute official ROAS (`M36`) and ROI (`M37`) from sales-based `[Campaign Revenue]` only.",
        "ar": "احتفظ بـ `M38` منفصل للمقارنة التشخيصية فقط، واحسب ROAS (`M36`) و ROI (`M37`) من مبيعات الفواتير (`FactSales`) فقط."
      },
      "walkthrough": [
        {
          "en": "Why it works: Ad platforms use view-through/click windows that overlap across channels, whereas `FactSales` reflects actual net billed orders.",
          "ar": "السبب الفني: منصات الإعلان بتستخدم نوافذ إسناد متداخلة، أما `FactSales` فبيسجل الفواتير الفعلية فقط."
        },
        {
          "en": "Business impact: Adding `M38` into `Net Revenue` double-counts ~$2M and corrupts financial reporting.",
          "ar": "أثر القرار: جمع `M38` على `Net Revenue` بيضخم الإيرادات بحوالي 2 مليون دولار غلط."
        },
        {
          "en": "Live verification: Confirm `M36 ROAS` references `[Campaign Revenue]` (`M35`) and `M38` is never summed into any revenue total.",
          "ar": "التحقق في Power BI: تأكد إن `M36` يعتمد على `M35` فقط وإن `M38` معزول تماماً."
        }
      ],
      "takeaway": {
        "en": "Never add platform-reported `AttributedRevenue` to sales revenue—document one attribution source of truth.",
        "ar": "ممنوع جمع `AttributedRevenue` بتاع منصات الإعلان مع إيراد المبيعات."
      }
    }
  },
  {
    "id": "t2-q60",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "bug-hunt",
    "difficulty": "Tricky",
    "prompt": {
      "en": "To show each product’s share of visible sales inside a `Category` slicer, a developer writes `DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(FactSales)))`. When the user filters `Year = 2025` and `Category = Fashion`, what breaks?",
      "ar": "عشان يعرض نسبة كل منتج داخل فئة مختارة في سلايسر، مبرمج كتب `DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(FactSales)))`. لما المستخدم اختار `Year = 2025` و `Category = Fashion`، إيه اللي هيبوظ؟"
    },
    "options": [
      {
        "id": "a",
        "label": "DAX throws a syntax error because `ALL` cannot accept a Fact table",
        "whyWrong": {
          "en": "`ALL(FactSales)` is valid syntax—the bug is that it clears too many filters.",
          "ar": "الكود يشتغل بدون خطأ صياغة، بس المشكلة إنه بيمسح فلاتر أكتر من اللازم."
        }
      },
      {
        "id": "b",
        "label": "The numerator resets to zero whenever `Category = Fashion`",
        "whyWrong": {
          "en": "The numerator `[Net Revenue]` respects the slicers normally; the denominator is what broke.",
          "ar": "البسط `[Net Revenue]` سليم؛ المشكلة في المقام."
        }
      },
      {
        "id": "c",
        "label": "`ALL(FactSales)` wipes `Year`; use `ALLSELECTED(DimProduct)`"
      },
      {
        "id": "d",
        "label": "`DIVIDE` cannot compare two measures from the `_Measures` table",
        "whyWrong": {
          "en": "`DIVIDE` freely divides any two measures.",
          "ar": "`DIVIDE` بتقسم أي معادلتين عادي."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Compare `M12` (`REMOVEFILTERS(DimProduct)` = share of all products in selected year) vs. `M13` (`ALLSELECTED(DimProduct)` = share of selected category/slice).",
      "ar": "قارن `M12` (`REMOVEFILTERS(DimProduct)`) مع `M13` (`ALLSELECTED(DimProduct)` لنسبة المختار في السلايسر)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "`ALL(FactSales)` clears expanded-table filters from EVERY connected dimension (wiping `Year = 2025` too!). Use `ALLSELECTED(DimProduct)` (`M13`) for share of the user’s selected slice, or `REMOVEFILTERS(DimProduct)` (`M12`) for share of all products within the selected year.",
        "ar": "`ALL(FactSales)` بيمسح فلاتر كل الجداول المرتبطة ومنها السنة! استخدم `ALLSELECTED(DimProduct)` (`M13`) لنسبة المختار في السلايسر، أو `REMOVEFILTERS(DimProduct)` (`M12`) لنسبة كل المنتجات في السنة المختارة."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Because of expanded tables in DAX, `ALL(FactSales)` wipes `DimDate[Year]` and `DimProduct[Category]`, dividing 2025 Fashion items by 2015–2026 global sales!",
          "ar": "السبب الفني: بسبب Expanded Tables في DAX، `ALL(FactSales)` بيمسح فلتر السنة والفئة ويقسم على مبيعات 12 سنة كلها!"
        },
        {
          "en": "Business impact: Displayed product shares no longer sum to 100% and mislead category managers.",
          "ar": "أثر القرار: نسب المنتجات ما بتجمعش 100% وبتضلل مدير الفئة."
        },
        {
          "en": "Live verification: Test with `Year = 2025` + `Category = Fashion` slicers active and confirm `M13` rows sum to exactly `100.0%`.",
          "ar": "التحقق في Power BI: فعّل سلايسر السنة والفئة وتأكد إن مجموع `M13` في الجدول يساوي `100.0%`."
        }
      ],
      "takeaway": {
        "en": "Clear only the target Dimension (`REMOVEFILTERS(DimProduct)` or `ALLSELECTED(DimProduct)`), never `ALL(FactSales)`.",
        "ar": "امسح فلتر الـ Dimension المطلوب بس (`REMOVEFILTERS` أو `ALLSELECTED`) وإوعى تستخدم `ALL(FactSales)`."
      }
    }
  },
  {
    "id": "t2-q61",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "bug-hunt",
    "difficulty": "Applied",
    "prompt": {
      "en": "On Page 4’s Best-Sellers table, a developer writes `RANKX(DimProduct, [Net Revenue], , DESC, Dense)` and every single product shows **Rank = 1**. Why?",
      "ar": "في جدول الأكثر مبيعاً بصفحة 4، مبرمج كتب `RANKX(DimProduct, [Net Revenue], , DESC, Dense)` فكل منتج طلع ترتيبه **Rank = 1**. ليه؟"
    },
    "options": [
      {
        "id": "a",
        "label": "`Dense` always assigns Rank 1 to positive revenue values",
        "whyWrong": {
          "en": "`Dense` only controls tie numbering (1, 2, 2, 3), not filter context.",
          "ar": "`Dense` بيتحكم في أرقام التعادل بس، مش في سياق الفلتر."
        }
      },
      {
        "id": "b",
        "label": "`RANKX` requires a Calculated Column instead of a Measure",
        "whyWrong": {
          "en": "`RANKX` works cleanly with Measures like `[Net Revenue]`.",
          "ar": "`RANKX` بيشتغل طبيعي مع الـ Measures."
        }
      },
      {
        "id": "c",
        "label": "You must use `ASC` instead of `DESC` to rank top sellers",
        "whyWrong": {
          "en": "`DESC` ranks highest revenue as #1; `ASC` ranks lowest first.",
          "ar": "`DESC` بيرتب الأعلى رقم 1 وده المطلوب للأكثر مبيعاً."
        }
      },
      {
        "id": "d",
        "label": "Missing `ALL(DimProduct[ProductName])` leaves 1 row in context"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Inside each row of the visual, `DimProduct` is already filtered down to that single product—check Measure `M27`.",
      "ar": "جوه كل صف في الجدول، `DimProduct` متفلتر بالفعل على منتج واحد بس — افتكر معادلة `M27`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "In `M27`, wrap the first argument in `ALL(DimProduct[ProductName])` (or `ALLSELECTED`) so `RANKX` compares the current product against *all* products, not just itself.",
        "ar": "في معادلة `M27` لازم تحط `ALL(DimProduct[ProductName])` كأول معامل عشان `RANKX` يقارن المنتج بكل المنتجات مش بنفسه بس."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Without `ALL(...)`, each visual row’s Filter Context shrinks `DimProduct` to a 1-row table, so every product ranks #1 of 1!",
          "ar": "السبب الفني: بدون `ALL`، كل صف في الجدول بيفلتر `DimProduct` على منتج واحد، فيطلع الأول على نفسه!"
        },
        {
          "en": "Business impact: Top 10 Products and Campaign Profitability rankings on Pages 2 and 4 break completely.",
          "ar": "أثر القرار: جداول Top 10 وترتيب الحملات في صفحة 2 و 4 بتبوظ تماماً."
        },
        {
          "en": "Live verification: Update to `RANKX(ALL(DimProduct[ProductName]), [Net Revenue], , DESC, Dense)` and verify sequential ranks 1, 2, 3…",
          "ar": "التحقق في Power BI: عدّل المعادلة بـ `ALL(DimProduct[ProductName])` وتأكد إن الترتيب 1، 2، 3..."
        }
      ],
      "takeaway": {
        "en": "Whenever `RANKX` shows 1 on every row, wrap the table argument in `ALL(...)` or `ALLSELECTED(...)`.",
        "ar": "أول ما تلاقي `RANKX` مطلع 1 في كل الصفوف، حط `ALL(...)` أو `ALLSELECTED(...)` في أول معامل."
      }
    }
  },
  {
    "id": "t2-q62",
    "track": "data-analysis",
    "moduleId": "da-dax-kpis",
    "category": "edge-case",
    "difficulty": "Applied",
    "prompt": {
      "en": "Nile’s Fiscal Year runs **July 1 – June 30**, first sale is **June 2015**, and November averages **~1.9×** a normal month. Which Time Intelligence practice is accurate?",
      "ar": "السنة المالية في Nile بتبدأ **1 يوليو وتنتهي 30 يونيو**، وأول عملية بيع كانت في **يونيو 2015**، وشهر نوفمبر بيعمل **~1.9×** الشهر العادي. أنهي ممارسة Time Intelligence صح؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Pass `\"30/6\"` to `TOTALYTD` and flag 2015 / Nov seasonality"
      },
      {
        "id": "b",
        "label": "Use default calendar `TOTALYTD` because Power BI auto-detects July",
        "whyWrong": {
          "en": "Default `TOTALYTD` always ends Dec 31 unless you explicitly pass `\"30/6\"` (`M18`).",
          "ar": "`TOTALYTD` الافتراضية بتخلص 31 ديسمبر إلا لو كتبت `\"30/6\"` صراحة."
        }
      },
      {
        "id": "c",
        "label": "Rely solely on MoM growth in December to judge store performance",
        "whyWrong": {
          "en": "December naturally drops vs. November’s 1.9× peak—always read MoM alongside YoY (`M20`)!",
          "ar": "ديسمبر بينزل طبيعي قصاد قمة نوفمبر (1.9×) — لازم تقرأ MoM مع YoY!"
        }
      },
      {
        "id": "d",
        "label": "Report 2016 vs. 2015 YoY growth without noting 2015’s June start",
        "whyWrong": {
          "en": "2015 has only 7 months (Jun–Dec), so an unflagged 2016 YoY jump exaggerates growth!",
          "ar": "سنة 2015 فيها 7 شهور بس (يونيو–ديسمبر)، فمقارنة 2016 بيها من غير تنويه بتضخم النمو!"
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Check `M18` (`Net Revenue FYTD`), `M10` (First Sale Date = June 2015), and `M21` (November seasonality).",
      "ar": "افتكر `M18` (السنة المالية `30/6`) و `M10` (أول بيع يونيو 2015) و `M21` (موسمية نوفمبر 1.9×)."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Pass `\"30/6\"` to `TOTALYTD` for Nile’s July–June fiscal year (`M18`), read MoM alongside YoY (`M20`) due to November’s ~1.9× peak, and always flag partial 2015 (starts June).",
        "ar": "مرر `\"30/6\"` لـ `TOTALYTD` للسنة المالية، واقرأ MoM مع YoY بسبب موسمية نوفمبر (1.9×)، ونوّه دايماً إن 2015 سنة غير مكتملة (تبدأ يونيو)."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Calendar YTD resets in Jan instead of Jul, partial 2015 distorts 2016 YoY, and Nov seasonality makes Dec MoM look artificially bad.",
          "ar": "السبب الفني: YTD الميلادي بيصفّر في يناير مش يوليو، وسنة 2015 ناقصة 5 شهور، ونوفمبر 1.9× بيبوظ قراءة MoM في ديسمبر."
        },
        {
          "en": "Business impact: Prevents false panic in December and prevents misleading fiscal budget variance reports.",
          "ar": "أثر القرار: يمنع ذعر وهمي في ديسمبر ويضمن تقارير ميزانية مالية مطابقة لسنة الشركة."
        },
        {
          "en": "Live verification: Compare `M17` (calendar YTD) vs. `M18` (fiscal YTD `\"30/6\"`) in July—`M18` resets to July sales while `M17` keeps accumulating Jan–Jul.",
          "ar": "التحقق في Power BI: قارن `M17` و `M18` في شهر يوليو وتأكد إن `M18` بيبدأ من جديد في يوليو."
        }
      ],
      "takeaway": {
        "en": "Always align YTD year-end (`\"30/6\"`), flag partial periods (2015), and pair MoM with YoY under seasonality.",
        "ar": "ظبّط نهاية السنة المالية (`\"30/6\"`) ونوّه عن الفترات الناقصة (2015) واقرأ MoM مع YoY."
      }
    }
  },
  {
    "id": "t2-q63",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "On Nile’s **Page 1 (Executive Marketing Overview)**, what are the required ROAS conditional-formatting rules and the Spend slicer interaction rule?",
      "ar": "في **صفحة 1 (Executive Marketing Overview)** لمشروع Nile، إيه قواعد التنسيق الشرطي للـ ROAS وقاعدة تفاعل الـ Spend Slicer مع كروت الـ KPI؟"
    },
    "options": [
      {
        "id": "a",
        "label": "ROAS `<2` red, `2–5` amber, `>5` green; Spend slicer filters all KPI cards",
        "whyWrong": {
          "en": "The spec thresholds are `<1`, `1–2`, `>2`, and KPI cards must NOT be filtered by the spend slicer.",
          "ar": "الحدود المطلوبة هي `<1` و `1–2` و `>2`، وكروت الـ KPI لازم ما تتأثرش بالـ Spend slicer."
        }
      },
      {
        "id": "b",
        "label": "ROAS `<1` red, `1–2` amber, `>2` green; Spend slicer ignores cards"
      },
      {
        "id": "c",
        "label": "Color ROAS green whenever `Total Revenue` exceeds `$10M`",
        "whyWrong": {
          "en": "Conditional formatting must bind strictly to the `[ROAS]` measure thresholds.",
          "ar": "التنسيق الشرطي لازم يرتبط بحدود معادلة `[ROAS]` نفسها."
        }
      },
      {
        "id": "d",
        "label": "Disable all cross-filtering between Channel and Campaign visuals",
        "whyWrong": {
          "en": "The spec explicitly requires Channel and Campaign visuals to cross-filter each other.",
          "ar": "المواصفات بتطلب إن رسومات القنوات والحملات تفلتر بعضها."
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Check `Business_Requirements.docx` Section 7 (Page 1) and `nile-assessment.md` 6-Page checklist.",
      "ar": "راجع مواصفات صفحة 1 في `Business_Requirements.docx` القسم 7."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Page 1 spec: ROAS conditional format `<1` Red, `1–2` Amber, `>2` Green; Channel & Campaign visuals cross-filter each other; Edit Interactions so Spend slicer does NOT filter the 5 headline KPI cards.",
        "ar": "مواصفات صفحة 1: ROAS أحمر تحت 1، كهرماني 1–2، أخضر فوق 2؛ وتعديل Edit Interactions عشان Spend slicer ما يغيرش كروت الـ KPI."
      },
      "walkthrough": [
        {
          "en": "Why it works: Executive headline cards stay anchored as page-level benchmarks even when an analyst slices low-spend vs. high-spend campaigns.",
          "ar": "السبب الفني: كروت الإدارة العليا تفضل ثابتة كمرجع للصفحة حتى لو غيرت سلايسر الصرف."
        },
        {
          "en": "Business impact: Gives the CEO an instant traffic-light scan (2.14x = Green on ROAS, while ROI = -35.3% flags the profit warning).",
          "ar": "أثر القرار: يعطي الـ CEO قراءة فورية بالألوان بدون لخبطة في الأرقام المرجعية."
        },
        {
          "en": "Live verification: Use `Format → Edit Interactions` to set Spend Slicer → KPI Cards to `None`, then test dragging the Spend slicer live.",
          "ar": "التحقق في Power BI: عدّل `Edit Interactions` لـ None على الكروت وجرّب تحرك الـ Spend slicer قدام د. شادي."
        }
      ],
      "takeaway": {
        "en": "Lock Page 1 KPI cards against the Spend slicer via Edit Interactions and apply `<1 / 1–2 / >2` ROAS colors.",
        "ar": "اقفل تفاعل Spend slicer مع كروت صفحة 1 بـ Edit Interactions وطبّق ألوان ROAS (`<1 / 1–2 / >2`)."
      }
    }
  },
  {
    "id": "t2-q64",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "scenario",
    "difficulty": "Applied",
    "prompt": {
      "en": "On Nile’s **Page 3 (Customer Analytics)**, a teammate puts `CustomerName` and `Email` on the Customer Drill-Through page so managers can call VIP buyers. Why does this violate the spec?",
      "ar": "في **صفحة 3 (Customer Analytics)**، زميلك حط `CustomerName` و `Email` في صفحة الـ Drill-Through عشان المدير يتصل بالعملاء. ليه ده مخالف لمواصفات المشروع؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Power BI Drill-Through only accepts numeric columns",
        "whyWrong": {
          "en": "Drill-Through supports text fields; this is a strict Privacy/PII requirement.",
          "ar": "الـ Drill-Through بيقبل نصوص عادي؛ المنع هنا بسبب سياسة الخصوصية (PII)."
        }
      },
      {
        "id": "b",
        "label": "`DimCustomer` has no `Email` column in `01_Raw_Data`",
        "whyWrong": {
          "en": "`Raw_Customers.csv` DOES have `Email` (and `DQ-C03`/`DQ-C04` issues)—it must be excluded from viewer reports.",
          "ar": "الملف الخام فيه `Email` فعلاً، والمطلوب استبعاده من تقرير المشاهدين."
        }
      },
      {
        "id": "c",
        "label": "PII rules exclude Names & Emails—show `CustomerID` only"
      },
      {
        "id": "d",
        "label": "Showing `Email` doubles the `Repeat Purchase Rate` (M32)",
        "whyWrong": {
          "en": "M32 counts distinct `CustomerID`s; showing emails is a privacy/governance breach.",
          "ar": "المشكلة هنا تسريب بيانات شخصية (PII) مش خطأ حسابي في M32."
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Check `Business_Requirements.docx` Sections 6–7 and `nile-assessment.md` Security/Page 3 checks.",
      "ar": "راجع قواعد الأمان وخصوصية العملاء في `Business_Requirements.docx` القسم 6 و 7."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Nile’s privacy spec strictly excludes customer names and emails from viewer models/drill-throughs—identify records by `CustomerID` only.",
        "ar": "سياسة الخصوصية في Nile تمنع عرض أسماء وإيميلات العملاء في تقرير المشاهدين — استخدم `CustomerID` فقط في الـ Drill-Through."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Exposing PII (`CustomerName`, `Email`) in a shared BI report breaches data privacy governance and triggers a prominent audit warning.",
          "ar": "السبب الفني: عرض الأسماء والإيميلات في تقرير مشترك يعتبر تسريب بيانات شخصية (PII Breach)."
        },
        {
          "en": "Business impact: Protects customer privacy across regional/analyst viewers while still enabling full cohort, retention, and CLV analysis via `CustomerID`.",
          "ar": "أثر القرار: يحمي خصوصية العملاء مع الحفاظ على كل تحليلات الـ Cohort والـ CLV عبر `CustomerID`."
        },
        {
          "en": "Live verification: Remove or hide `FirstName`, `LastName`, `CustomerName`, and `Email` from viewer visuals and verify Page 3 drill-through shows `CustomerID` only.",
          "ar": "التحقق في Power BI: تأكد إن صفحة الـ Drill-Through في صفحة 3 تعرض `CustomerID` فقط بدون أي اسم أو إيميل."
        }
      ],
      "takeaway": {
        "en": "Never expose customer Names or Emails in viewer reports—use `CustomerID` for Page 3 drill-through.",
        "ar": "ممنوع عرض أسماء أو إيميلات العملاء للمشاهدين — استخدم `CustomerID` فقط."
      }
    }
  },
  {
    "id": "t2-q65",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "storytelling",
    "difficulty": "Core",
    "prompt": {
      "en": "On Nile’s **Page 4 (Sales & Product Performance)**, which product category triggers the mandatory **Return Rate > 10% Red Alert** in clean seed-42 data?",
      "ar": "في **صفحة 4 (Sales & Product Performance)** لمشروع Nile، أنهي فئة منتجات بتفعّل **التنبيه الأحمر (Return Rate > 10%)** في داتا seed 42 النظيفة؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Consumer Electronics (`5.1%` return rate)",
        "whyWrong": {
          "en": "Consumer Electronics leads revenue ($7.18M) but its return rate is only 5.1% (below 10%).",
          "ar": "Consumer Electronics أعلى إيراد بس مرتجعاتها 5.1% فقط (تحت 10%)."
        }
      },
      {
        "id": "b",
        "label": "Home Appliances (`5.0%` return rate)",
        "whyWrong": {
          "en": "Home Appliances sits at 5.0% return rate, well below the 10% threshold.",
          "ar": "Home Appliances معدل مرتجعاتها 5.0% تحت الحد."
        }
      },
      {
        "id": "c",
        "label": "Accessories (`3.8%` return rate)",
        "whyWrong": {
          "en": "Accessories actually has the lowest return rate (3.8%) and highest margin (50.4%).",
          "ar": "Accessories ليها أقل معدل مرتجعات (3.8%) وأعلى هامش ربح."
        }
      },
      {
        "id": "d",
        "label": "Fashion (`13.8%` return rate)"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Overall Nile Return Rate (`M44`) is `7.3%`, and only ONE category crosses the 10% red threshold.",
      "ar": "معدل المرتجعات الكلي في Nile (`M44`) هو `7.3%`، وفئة واحدة بس هي اللي عدّت حاجز 10% بالأحمر!"
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Fashion hits a **13.8%** Return Rate (856 returned / 6,198 units sold)—the only category exceeding Page 4’s 10% red conditional-formatting rule (overall = 7.3%).",
        "ar": "فئة **Fashion** وصلت لمعدل مرتجعات **13.8%** (856 من 6,198 قطعة) — الفئة الوحيدة اللي عدّت حد الـ 10% الأحمر في صفحة 4."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Even though Fashion has a strong 49.1% margin, high returns erode net profit via reverse logistics and refund leakage.",
          "ar": "السبب الفني: رغم إن هامش ربح Fashion عالي (49.1%)، المرتجعات العالية بتاكل الربح بتكاليف الشحن العكسي."
        },
        {
          "en": "Business impact: Audit `FactReturns[ReturnReason]` for Fashion (sizing charts, product photos, fit quality) to cut returns below 10%.",
          "ar": "أثر القرار: فحص أسباب الإرجاع في Fashion (المقاسات أو صور المنتجات) لخفض المرتجعات تحت 10%."
        },
        {
          "en": "Live verification: Configure conditional formatting on Page 4’s Category matrix/card (`[Return Rate] > 0.10 → Red`) and verify Fashion highlights red.",
          "ar": "التحقق في Power BI: طبّق التنسيق الشرطي `> 0.10` وتأكد إن Fashion منوّر أحمر."
        }
      ],
      "takeaway": {
        "en": "Know your real seed-42 headline alerts: Fashion Return Rate = 13.8% (>10% Red), overall = 7.3%.",
        "ar": "احفظ إنذارات مشروعك الفعلية: مرتجعات Fashion = 13.8% (أحمر فوق 10%) والكلي = 7.3%."
      }
    }
  },
  {
    "id": "t2-q66",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "bug-hunt",
    "difficulty": "Core",
    "prompt": {
      "en": "To block `regional.mena@nileretail.com` (Karim Adel) from seeing Europe and North America sales, a teammate puts `Region = \"MENA\"` in the Filters Pane and clicks the **eye icon (Hide)**. Why does this earn 0/5 on Rubric Row 9?",
      "ar": "عشان يمنع مدير منطقة MENA (`regional.mena@nileretail.com`) يشوف مبيعات أوروبا وأمريكا، زميلك حط فلتر `Region = \"MENA\"` في Filters Pane وضغط **علامة العين (Hide)**. ليه ده ياخد 0/5 في بند 9 (RLS)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "UI filters are not security—use Static + Dynamic RLS + View As"
      },
      {
        "id": "b",
        "label": "The eye icon only hides filters in Power BI Desktop, not Power BI Service",
        "whyWrong": {
          "en": "Even when hidden in Service, UI filters do not enforce model-level security on exports, Analyze in Excel, or queries.",
          "ar": "حتى في Service، إخفاء الفلتر مجرد واجهة ومش بيحمي الداتا في الموديل أو التصدير."
        }
      },
      {
        "id": "c",
        "label": "Filters Pane only supports numeric columns, not `Region` text",
        "whyWrong": {
          "en": "Filters Pane filters text normally; the failure is security, not data type.",
          "ar": "Filters Pane بيفلتر النصوص عادي؛ المشكلة إنها مش أمان RLS."
        }
      },
      {
        "id": "d",
        "label": "Karim Adel is a Country Manager for Egypt, not Regional Manager",
        "whyWrong": {
          "en": "In `UserAccess.csv`, Karim Adel is Regional Manager (MENA); Mona Farouk is Country Manager (Egypt).",
          "ar": "في `UserAccess.csv` كريم عادل هو Regional Manager لـ MENA ومنى فاروق هي مديرة مصر."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Remember Rubric Row 9 (5 pts): Excellent requires BOTH Static and Dynamic RLS (`USERPRINCIPALNAME()`) tested via `View As`.",
      "ar": "افتكر بند 9 في التقييم (5 نقاط): لازم Static و Dynamic RLS مع `USERPRINCIPALNAME()` واختبار `View As`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "UI filters are never security. Implement Static + Dynamic RLS via `03_Security/UserAccess.csv` and `USERPRINCIPALNAME()`, and demonstrate every role using **Modeling → View As**.",
        "ar": "إخفاء الفلتر في الواجهة ليس أماناً — طبّق Static + Dynamic RLS باستخدام `UserAccess.csv` و `USERPRINCIPALNAME()` وأثبتهم بـ **View As**."
      },
      "walkthrough": [
        {
          "en": "Why it fails: Hidden report filters still leave the entire dataset queryable via exports/API and fail to scale across 10 users dynamically.",
          "ar": "السبب الفني: فلاتر الواجهة المخفية لا تمنع الوصول للبيانات على مستوى الموديل."
        },
        {
          "en": "Business impact: Confidential European and North American revenue leaks to unauthorized regional viewers.",
          "ar": "أثر القرار: تسريب بيانات مناطق غير مصرح للمستخدم برؤيتها."
        },
        {
          "en": "Live verification: Open `Modeling → View As` as `regional.mena@nileretail.com` (`$6.63M`, `58.4%`), `regional.europe@nileretail.com` (`$2.19M`), and `regional.na@nileretail.com` (`$2.54M`) and verify they sum to CEO’s `$11.36M`.",
          "ar": "التحقق في Power BI: اختبر بـ `View As` لمناطق MENA و Europe و NA وتأكد إن مجموعهم يساوي CEO (`$11.36M`)."
        }
      ],
      "takeaway": {
        "en": "Full 5/5 on RLS requires BOTH Static and Dynamic roles (`UserAccess.csv`) proven live with `View As`.",
        "ar": "الدرجة الكاملة في RLS تتطلب Static + Dynamic مع إثبات عملي بـ `View As`."
      }
    }
  },
  {
    "id": "t2-q67",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "scenario",
    "difficulty": "Applied",
    "prompt": {
      "en": "When testing Dynamic RLS via **View As** on Nile’s `03_Security/UserAccess.csv`, how do you verify that additive regional security has no leaks or missing rows?",
      "ar": "أثناء اختبار Dynamic RLS بـ **View As** على جدول `UserAccess.csv`، إزاي تثبت إن مفيش تسريب ولا صفوف ضايعة؟"
    },
    "options": [
      {
        "id": "a",
        "label": "Check that all 3 Regional Managers see the exact same `$11.36M`",
        "whyWrong": {
          "en": "If Regional Managers see `$11.36M`, RLS is broken and leaking all regions!",
          "ar": "لو مدير المنطقة شاف `$11.36M` يبقى الـ RLS بايظ ومسرب كل المناطق!"
        }
      },
      {
        "id": "b",
        "label": "Confirm MENA + NA + Europe sum to CEO ($11.36M)"
      },
      {
        "id": "c",
        "label": "Verify that `analyst.paid` and `analyst.organic` see zero rows",
        "whyWrong": {
          "en": "`analyst.paid` must see Channels 2,3,4 ($3.53M) and `analyst.organic` Channels 5,6 ($1.76M).",
          "ar": "المحللين لازم يشوفوا قنواتهم المصرح بيها (`$3.53M` و `$1.76M`) مش صفر!"
        }
      },
      {
        "id": "d",
        "label": "Test RLS only as CEO (`adel.fahmy@nileretail.com`)",
        "whyWrong": {
          "en": "CEO sees `All`—testing only CEO proves nothing about restricted roles!",
          "ar": "الـ CEO بيشوف الكل؛ اختباره لوحده مش بيثبت إن المنع شغال!"
        }
      }
    ],
    "correctOptionId": "b",
    "hint": {
      "en": "Check `nile-assessment.md` Security verification: compare CEO total against the sum of the 3 disjoint regions.",
      "ar": "افتكر قاعدة التحقق في دليل المراجعة: قارن إجمالي CEO بمجموع المناطق الثلاثة للمؤشرات القابلة للجمع."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Reconcile additive metrics across disjoint RLS roles: MENA (`$6,626,655`) + North America (`$2,539,439`) + Europe (`$2,188,961`) = CEO (`$11,355,054`), and verify blocked regions show blank.",
        "ar": "طابق المؤشرات القابلة للجمع: MENA (`$6.63M`) + أمريكا الشمالية (`$2.54M`) + أوروبا (`$2.19M`) = إجمالي CEO (`$11.36M`) مع التأكد من حجب المناطق غير المصرح بها."
      },
      "walkthrough": [
        {
          "en": "Why it works: Exact reconciliation proves every valid customer/sale belongs to one authorized region with zero overlaps or orphan drops.",
          "ar": "السبب الفني: التطابق يثبت إن كل مبيعات الشركة متغطية بدون تكرار أو سقوط صفوف."
        },
        {
          "en": "Business impact: Gives leadership confidence that RLS neither leaks competitor-region data nor drops revenue.",
          "ar": "أثر القرار: يضمن للإدارة عدم تسريب بيانات وعدم نقصان تقارير المدراء."
        },
        {
          "en": "Live verification: Also test Country Managers (Egypt `$3.78M`, UAE `$1.33M`, Germany `$1.14M`) and Channel Analysts (`analyst.paid` Channels 2,3,4; `analyst.organic` Channels 5,6).",
          "ar": "التحقق في Power BI: اختبر كمان مدراء الدول (مصر، الإمارات، ألمانيا) ومحللي القنوات (`paid` و `organic`)."
        }
      ],
      "takeaway": {
        "en": "Prove RLS by testing both allowed and blocked views and reconciling regional sums to CEO.",
        "ar": "أثبت الـ RLS باختبار المسموح والمحجوب ومطابقة مجموع المناطق مع إجمالي الـ CEO."
      }
    }
  },
  {
    "id": "t2-q68",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "scenario",
    "difficulty": "Core",
    "prompt": {
      "en": "On Nile’s **Page 2 (Campaign Performance)**, how many of the 60 campaigns exceeded their `MarketingBudget`, and how must the table flag them?",
      "ar": "في **صفحة 2 (Campaign Performance)** لمشروع Nile، كام حملة من الـ 60 تعدّت الميزانية (`ActualSpend > MarketingBudget`) وإزاي الجدول يبرزهم؟"
    },
    "options": [
      {
        "id": "a",
        "label": "0 campaigns exceeded budget; no highlight is needed",
        "whyWrong": {
          "en": "Seed-42 data deliberately includes 26 over-budget campaigns (`ActualSpend > MarketingBudget`).",
          "ar": "بيانات seed 42 فيها 26 حملة تخطت الميزانية فعلياً."
        }
      },
      {
        "id": "b",
        "label": "All 60 campaigns exceeded budget due to `DQ-M02` duplicates",
        "whyWrong": {
          "en": "After deduplicating the 5 `DQ-M02` rows, 26 of the 60 unique campaigns exceeded budget.",
          "ar": "بعد إزالة الـ 5 تكرارات، 26 حملة فقط من 60 تخطت الميزانية."
        }
      },
      {
        "id": "c",
        "label": "26/60 campaigns; flag `Spend > Budget` via conditional format"
      },
      {
        "id": "d",
        "label": "Delete over-budget campaigns from `FactMarketingCampaigns`",
        "whyWrong": {
          "en": "Over-budget spend is a real financial finding to highlight, never data to delete!",
          "ar": "تجاوز الميزانية حقيقة مالية مهمة لازم تبرزها مش تمسحها!"
        }
      }
    ],
    "correctOptionId": "c",
    "hint": {
      "en": "Check `NILE_METRICS.headline.overBudgetCampaigns` (26/60) and Page 2 spec in `Business_Requirements.docx`.",
      "ar": "راجع `NILE_METRICS` (26 من 60 حملة) ومواصفات صفحة 2."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "26 of 60 Nile campaigns spent above `MarketingBudget`—flag them with conditional formatting alongside `RANKX` profitability and the Spend vs. ROAS scatter plot.",
        "ar": "في 26 حملة من 60 تجاوزت الميزانية — ميّزهم بالتنسيق الشرطي جنباً إلى جنب مع ترتيب `RANKX` و Scatter Plot للـ Spend مقابل ROAS."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Overspending budget on a negative-ROI campaign compounds losses immediately.",
          "ar": "السبب الفني: تجاوز الميزانية على حملة خسرانة بيضاعف الخسارة مباشرة."
        },
        {
          "en": "Business impact: Lets the Marketing Director tighten spend caps on the worst over-budget campaigns first.",
          "ar": "أثر القرار: يساعد مدير التسويق يوقف أو يقيّد الحملات اللي تجاوزت الميزانية بعائد ضعيف."
        },
        {
          "en": "Live verification: Check Page 2’s Over-Budget filter/highlight and verify total spend across 60 unique campaigns = `$957,467` (vs. `$968,006` total budget).",
          "ar": "التحقق في Power BI: اختبر تمييز Over Budget في صفحة 2 وتأكد إن إجمالي الصرف `$957,467` بعد إزالة تكرارات `DQ-M02`."
        }
      ],
      "takeaway": {
        "en": "Highlight `ActualSpend > MarketingBudget` (26/60 campaigns) visually on Page 2—never hide or delete overspend.",
        "ar": "ميّز الحملات اللي تجاوزت الميزانية (26/60) بالتنسيق الشرطي في صفحة 2."
      }
    }
  },
  {
    "id": "t2-q69",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "storytelling",
    "difficulty": "Core",
    "prompt": {
      "en": "For **Page 5 (Digital Marketing Analytics / Group 5 Web Analytics KPI)**, which visual combination best matches `Business_Requirements.docx` Section 7?",
      "ar": "لـ **صفحة 5 (Digital Marketing Analytics / لوحة جروب 5 Web Analytics KPI)**، أنهي تشكيلة رسومات مطابقة لمواصفات `Business_Requirements.docx` القسم 7؟"
    },
    "options": [
      {
        "id": "a",
        "label": "A single 18-column raw table of all 14,000 traffic rows",
        "whyWrong": {
          "en": "Raw row dumps fail executive visual communication and slow down rendering.",
          "ar": "عرض 14,000 صف خام في جدول واحد يشتت المدير ويبطئ التقرير."
        }
      },
      {
        "id": "b",
        "label": "Only 3D Pie Charts for every web metric",
        "whyWrong": {
          "en": "Pie charts fail for time series, funnels, and multi-channel comparisons.",
          "ar": "الـ Pie Charts سيئة للسلاسل الزمنية والـ Funnel ومقارنة القنوات الكثيرة."
        }
      },
      {
        "id": "c",
        "label": "Geographic Map + Regional Manager RLS Matrix only",
        "whyWrong": {
          "en": "Geographic Map and regional drill belong on Page 6 (Regional Performance), not Page 5.",
          "ar": "الخريطة والتوزيع الجغرافي في صفحة 6 مش صفحة 5."
        }
      },
      {
        "id": "d",
        "label": "Sessions Area, PageViews/Bounce KPIs, Funnel, Bar & Donut"
      }
    ],
    "correctOptionId": "d",
    "hint": {
      "en": "Recall the 5 visual types specified for Page 5 + slicers (`Channel`, `Device`, `Landing Page`, `Year`) + device bounce/conversion tooltip.",
      "ar": "افتكر الـ 5 رسومات المطلوبة لصفحة 5 مع سلايسرز `Channel` و `Device` و `Landing Page` و `Year`."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Page 5 requires: Sessions Area chart over time, PageViews & Bounce Rate KPI cards, Sessions-to-Conversion Funnel, Channel Performance Bar, Device Donut, and custom device Bounce/Conversion tooltips.",
        "ar": "صفحة 5 تتطلب: Area Chart للجلسات عبر الزمن، كروت PageViews و Bounce Rate، Funnel للتحويل، Bar لأداء القنوات، Donut للأجهزة، و Tooltip مخصص."
      },
      "walkthrough": [
        {
          "en": "Why it works: Each visual matches its exact analytical job—Area for volume trends, Funnel for drop-off stages, Bar for 9-channel ranking, Donut for 3-slice device share.",
          "ar": "السبب الفني: كل رسم بيخدم وظيفته بالظبط — Area للزمن، Funnel للتسرب، Bar لترتيب القنوات، Donut لـ 3 أجهزة فقط."
        },
        {
          "en": "Business impact: Surfaces the Mobile Paradox (`57.4%` share, `45.5%` bounce, `1.16%` conversion) in under 5 seconds.",
          "ar": "أثر القرار: يكشف مفارقة الموبايل في أقل من 5 ثواني للـ Manager."
        },
        {
          "en": "Live verification: Hover over the Device Donut and confirm the tooltip displays session-weighted Bounce Rate and Conversion Rate per device.",
          "ar": "التحقق في Power BI: قف بالماوس على رسم الأجهزة وتأكد إن الـ Tooltip يعرض Bounce Rate الموزون و Conversion Rate."
        }
      ],
      "takeaway": {
        "en": "Match every Page 5 visual to its exact analytical question and verify custom tooltips for Bounce & Conversion.",
        "ar": "طابق كل رسم في صفحة 5 بسؤاله التحليلي وتأكد من الـ Tooltips المخصصة."
      }
    }
  },
  {
    "id": "t2-q70",
    "track": "data-analysis",
    "moduleId": "da-storytelling",
    "category": "storytelling",
    "difficulty": "Applied",
    "prompt": {
      "en": "Under Nile’s **9-Row Assessment Rubric (100 pts)** and **Executive Memo** requirements, what earns **Excellent (100%)** on Data Quality (Row 3) and Business Insight (Row 10)?",
      "ar": "حسب **جدول تقييم مشروع Nile (100 نقطة)** و **المذكرة التنفيذية**، إيه اللي يجيب **Excellent (100%)** في جودة البيانات (بند 3) واستنتاجات البزنس (بند 10)؟"
    },
    "options": [
      {
        "id": "a",
        "label": "≥63/70 DQ IDs evidenced + ≥15 insights + 2-page Memo"
      },
      {
        "id": "b",
        "label": "Fixing 10 DQ issues and submitting a 20-page slide deck without DAX",
        "whyWrong": {
          "en": "10/70 DQ issues (14%) scores Missing (0%), and the deliverable is a focused 2-page Executive Memo.",
          "ar": "10 مشاكل من 70 (14%) تاخد 0%، والمطلوب مذكرة تنفيذية مركزة من صفحتين."
        }
      },
      {
        "id": "c",
        "label": "Counting total dirty rows fixed (e.g., 9,697 rows) as 9,697 DQ issues",
        "whyWrong": {
          "en": "`nile-assessment.md` explicitly warns: count distinct `IssueID`s out of 70—NEVER count affected rows as extra issues!",
          "ar": "دليل التقييم بيحذر صراحة: عدّ الـ `IssueID` الفريدة من 70، مش عدد الصفوف المتأثرة!"
        }
      },
      {
        "id": "d",
        "label": "Skipping the Executive Memo if all 6 Power BI pages have nice colors",
        "whyWrong": {
          "en": "The 2-page Executive Memo (budget decision, confidence level, and DQ caveats) is a required deliverable.",
          "ar": "المذكرة التنفيذية (قرار الميزانية ومستوى الثقة وتحفظات الجودة) متطلب أساسي للتسليم."
        }
      }
    ],
    "correctOptionId": "a",
    "hint": {
      "en": "Check `nile-assessment.md`: 70 distinct `IssueID`s (90% = 63 IDs) and 22 business questions (Excellent ≥ 15 defended).",
      "ar": "افتكر حدود Excellent في دليل التقييم: ≥90% من الـ 70 `IssueID` (يعني 63+) و ≥15 سؤال بزنس من 22 مع المذكرة التنفيذية."
    },
    "modelAnswer": {
      "coreConcept": {
        "en": "Excellent on Row 3 = ≥90% (≥63 of 70 distinct `IssueID`s with detection + treatment + validation evidence); Excellent on Row 10 = ≥15 of 22 business questions defended + 2-page Executive Memo with budget decision & DQ caveats.",
        "ar": "الامتياز في بند 3 = ≥90% (≥63 من 70 `IssueID` بدليل كشف ومعالجة وتحقق)؛ وبند 10 = ≥15 سؤال بزنس مدعوم بالدليل مع مذكرة صفحتين فيها قرار الميزانية وتحفظات الجودة."
      },
      "walkthrough": [
        {
          "en": "Why it matters: Counting raw affected rows instead of distinct `IssueID`s or skipping validation tests drops your rubric band immediately.",
          "ar": "السبب الفني: عد الصفوف بدل الـ `IssueID` أو عدم إثبات التحقق بعد المعالجة ينزّل درجتك فوراً."
        },
        {
          "en": "Business impact: The 2-page Executive Memo ties all 6 pages into one clear budget decision (fix `-35.3%` ROI & Mobile UX before scaling spend) with explicit confidence caveats (`DQ-S05`, `DQ-M01`).",
          "ar": "أثر القرار: المذكرة التنفيذية تربط الـ 6 صفحات بقرار ميزانية واضح ومستوى ثقة صريح."
        },
        {
          "en": "Live verification: Keep an Issue Evidence table logging `IssueID`, file/column, before/after counts, and test result for all 63+ issues.",
          "ar": "التحقق في Power BI: جهّز جدول توثيق فيه `IssueID` والملف والعدد قبل/بعد ونتيجة الاختبار."
        }
      ],
      "takeaway": {
        "en": "Track distinct `IssueID`s (target ≥63/70), defend ≥15 business questions, and state DQ risks in your 2-page Memo.",
        "ar": "وثّق ≥63 من 70 `IssueID`، دافع عن ≥15 سؤال بزنس، واذكر تحفظات الجودة في مذكرتك."
      }
    }
  }
];
