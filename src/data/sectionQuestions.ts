import type { PracticeQuestion, BilingualText } from '../types';

const modules = ['da-power-query', 'da-data-model', 'da-dax-kpis', 'da-storytelling'];
const t = (en: string, ar: string): BilingualText => ({ en, ar });

function question(
  id: string, page: number, difficulty: PracticeQuestion['difficulty'], prompt: BilingualText,
  labels: [string, string, string, string], key: number, explanation: BilingualText,
  codeSnippet?: string,
): PracticeQuestion {
  const section = page < 62 ? 0 : page < 98 ? 1 : page < 136 ? 2 : 3;
  const letters = 'abcd';
  const hint = t(`Check the example on PDF page ${page}.`, `راجع المثال في صفحة ${page} من الملف.`);
  return {
    id: 'lotus-' + id, track: 'data-analysis', moduleId: modules[section], difficulty, prompt,
    category: codeSnippet ? 'bug-hunt' : section === 3 ? 'storytelling' : 'scenario',
    options: labels.map((label, i) => ({id: letters[i], label})),
    correctOptionId: letters[key], hint,
    ...(codeSnippet ? {codeSnippet, codeLanguage: 'dax' as const} : {}),
    modelAnswer: {
      coreConcept: explanation,
      walkthrough: [t(`Compare each option with the rule on p. ${page}.`, `قارن كل اختيار بالقاعدة في صفحة ${page}.`), t(labels[key], labels[key])],
      takeaway: t(`Data Analysis (Power BI) · Section ${section+1} · p. ${page}`, `سكشن ${section+1} · صفحة ${page} من ملف Power BI`),
    },
  };
}

export const SECTION_QUESTIONS = [
  question('storage', 11, 'Core', t('Lotus uses local CSV files and needs responsive offline analysis. Which storage mode fits?', 'ملفات Lotus محلية بصيغة CSV وعايز تحلل من غير اتصال. تختار إيه؟'),
    ['DirectQuery', 'Import', 'Live connection', 'Direct Lake'], 1, t('Import stores a compressed copy and refreshes it when requested.', 'Import بيحفظ نسخة مضغوطة ويحدّثها لما تعمل Refresh.')),
  question('profile', 20, 'Applied', t('The preview shows zero missing emails, but later rows have blanks. What should you change first?', 'المعاينة مفيهاش إيميلات ناقصة مع إن آخر الملف فيه فراغات. تغيّر إيه الأول؟'),
    ['Data category', 'Column name', 'Profiling scope', 'Sort direction'], 2, t('Switch from the first 1,000 rows to profiling the entire dataset before drawing conclusions.', 'غيّر نطاق الفحص من أول ألف صف لكل البيانات قبل ما تحكم.')),
  question('nulls', 25, 'Applied', t('632 Lotus orders have no employee because they came online. What preserves revenue?', 'فيه 632 طلب أونلاين من غير موظف. إزاي تحافظ على الإيرادات؟'),
    ['Keep and label', 'Remove blanks', 'Fill down', 'Inner join employees'], 0, t('A missing employee is valid for this channel. Dropping those sales would remove EGP 2.42M.', 'الطلب الأونلاين ممكن يتم من غير موظف. حذفه هيضيّع حوالي 2.42 مليون جنيه.')),
  question('locale', 19, 'Core', t('28/12/1995 fails as a US date. Which conversion preserves the day and month?', 'التاريخ 28/12/1995 بيطلع خطأ بالإعداد الأمريكي. تختار إيه؟'),
    ['US Date', 'Whole Number', 'Replace errors', 'UK Date locale'], 3, t('Parse day-first dates with the right locale before applying display formatting.', 'حوّل التاريخ بإعداد اليوم قبل الشهر وبعدين ظبط طريقة العرض.')),
  question('trim', 28, 'Applied', t('Cash, cash and Cash with a trailing space must be one lookup value. What comes before deduplication?', 'عندك Cash وcash وCash بعدها مسافة. تعمل إيه قبل حذف التكرار؟'),
    ['Trim and normalize case', 'Sort and index', 'Group and count', 'Replace nulls'], 0, t('Trim removes surrounding spaces. Consistent capitalization removes the other difference.', 'Trim بيشيل المسافات على الأطراف وتوحيد الحروف بيشيل الفرق الباقي.')),
  question('append', 53, 'Applied', t('The two Lotus order files have the same columns and 7,942 and 4,058 different orders. How do you get 12,000 rows?', 'جدولين بنفس الأعمدة فيهم 7,942 و4,058 طلب مختلف. تجمعهم في 12,000 صف إزاي؟'),
    ['Left anti', 'Inner merge', 'Append', 'Unpivot'], 2, t('Append stacks rows by column name. A merge matches records using a key.', 'Append بيضيف الصفوف حسب اسم العمود. Merge بيربط بس باستخدام مفتاح.')),
  question('grain', 66, 'Core', t('Which Lotus table records one product line within an order?', 'أنهي جدول في Lotus بيسجّل سطر منتج جوه طلب؟'),
    ['Dim_Products', 'Fact_Orders', 'Fact_Returns', 'Fact_Order_Details'], 3, t('The detail table can contain several rows per order. The product dimension describes products.', 'جدول التفاصيل فيه أكتر من سطر للطلب. جدول المنتجات بيوصف المنتج.')),
  question('flow', 84, 'Applied', t('With one-way filters from products to details, which table filters details by category?', 'مع اتجاه واحد من المنتجات للتفاصيل، هتفلتر التفاصيل بالفئة من أنهي جدول؟'),
    ['Fact_Orders', 'Dim_Products', 'Dim_Date', 'Fact_Returns'], 1, t('Select the category on the one side. Its product keys restrict the matching lines.', 'اختار الفئة من ناحية الواحد. مفاتيح المنتجات بتحدد السطور المرتبطة.')),
  question('ambiguity', 89, 'Tricky', t('Stores can reach orders directly and via employees. What risk comes from two conflicting paths?', 'المتاجر بتوصل للطلبات مباشرة وعن طريق الموظفين. إيه الخطر لو المسارين متعارضين؟'),
    ['Ambiguous filtering', 'Duplicate physical rows', 'Missing date values', 'Lost query steps'], 0, t('Choose one intended active path. Relationships can change visibility without duplicating the stored rows.', 'حدّد المسار النشط المطلوب. العلاقة ممكن تغيّر الصفوف الظاهرة من غير نسخ الصفوف نفسها.')),
  question('inactive', 90, 'Tricky', t('Which function inside CALCULATE uses the existing inactive return-date relationship?', 'أنهي دالة جوه CALCULATE بتستخدم علاقة تاريخ المرتجع غير النشطة؟'),
    ['RELATED', 'USERELATIONSHIP', 'DISTINCTCOUNT', 'ALLSELECTED'], 1, t('Activate the existing date path for this calculation and test a return made in a later month.', 'فعّل علاقة التاريخ للحساب ده وجرّب مرتجع حصل في شهر مختلف.')),
  question('month', 94, 'Core', t('How can MonthName follow January to December on every chart?', 'ترتّب أسماء الشهور من يناير لديسمبر في كل الرسومات إزاي؟'),
    ['Sort by revenue', 'Set data category', 'Hide MonthNo', 'Sort by MonthNo'], 3, t('In Column tools choose Sort by column for the month label and supply its numeric month.', 'من Column tools اختار Sort by column للاسم وحدّد رقم الشهر.')),
  question('keys', 92, 'Applied', t('Keep a foreign key in a relationship but remove it from the report field list. What do you do?', 'عايز تخلي المفتاح في العلاقة وتشيله من قائمة حقول التقرير. تعمل إيه؟'),
    ['Delete column', 'Disable load', 'Hide in report view', 'Remove relationship'], 2, t('Hiding reduces visual clutter while preserving relationships. Security requires separate rules.', 'الإخفاء بينظّم قائمة الحقول وبيحافظ على العلاقات. الأمان محتاج قواعد منفصلة.')),
  question('column', 109, 'Core', t('A row-level price band should appear on a slicer. Which DAX object fits?', 'عايز فئة سعر كل صف تظهر في Slicer. تستخدم إيه في DAX؟'),
    ['Measure', 'Calculated column', 'Measure table', 'Quick measure'], 1, t('A stored category groups rows. A measure computes a result for the current filters.', 'الفئة المخزّنة بتجمع الصفوف والـMeasure بيحسب نتيجة حسب الفلاتر.')),
  question('orders', 119, 'Applied', t('Which expression counts distinct orders in the visible detail rows?', 'إيه التعبير اللي يعدّ الطلبات المختلفة في سطور التفاصيل الظاهرة؟'),
    ['SUM of order_id', 'COUNT of order_id', 'COUNTROWS of details', 'DISTINCTCOUNT of order_id'], 3, t('One order may have multiple lines. Count each visible order ID once.', 'الطلب فيه أكتر من سطر. عدّ رقم الطلب مرة واحدة.'), 'Orders = COUNTROWS(Fact_Order_Details)'),
  question('total', 131, 'Tricky', t('The same customer is the only buyer in January and February. What is the two-month distinct total?', 'نفس العميل هو الوحيد اللي اشترى في يناير وفبراير. كام عميل مختلف في إجمالي الشهرين؟'),
    ['2', '0', '1', 'BLANK'], 2, t('The total recalculates the distinct set across both months. Both entries belong to one buyer.', 'الإجمالي بيحسب العملاء المختلفين في الشهرين مع بعض. الاتنين لنفس الشخص.')),
  question('share', 133, 'Tricky', t('Store share should preserve Year. Which denominator filter should replace ALL on the fact table?', 'نسبة الفرع لازم تحتفظ بالسنة. هتستبدل ALL على جدول الطلبات بإيه في المقام؟'),
    ['REMOVEFILTERS(Dim_Stores)', 'ALL(Dim_Date)', 'ALL(Fact_Order_Details)', 'REMOVEFILTERS()'], 0, t('Clear the store dimension only. The selected time period should still restrict both values.', 'شيل فلتر المتجر بس عشان الفترة تفضل مؤثرة على البسط والمقام.'), 'Share = DIVIDE([Total Revenue], CALCULATE([Total Revenue], ALL(Fact_Orders)))'),
  question('margin', 119, 'Applied', t('Total profit is EGP 9,702,829 on EGP 45,350,979 revenue. Which margin should the card show?', 'الربح 9,702,829 والإيراد 45,350,979 جنيه. نسبة الربح كام؟'),
    ['8.8%', '27.2%', '78.6%', '21.4%'], 3, t('Divide total profit by total revenue. Store percentages have different weights.', 'اقسم الربح الكلي على الإيراد الكلي. كل فرع وزنه مختلف.')),
  question('filter', 129, 'Applied', t('Which operation evaluates Total Revenue under an Electronics category filter?', 'أنهي عملية بتحسب الإيراد تحت فلتر فئة الإلكترونيات؟'),
    ['CONCATENATE', 'AVERAGE', 'CALCULATE', 'COUNTROWS'], 2, t('CALCULATE changes the filter context before evaluating the measure.', 'CALCULATE بتعدّل سياق الفلتر قبل حساب المعادلة.')),
  question('chart', 145, 'Core', t('Compare 14 stores and show a monthly trend. Which pair reads best?', 'تقارن 14 فرع وتوضح الاتجاه الشهري. تختار إيه؟'),
    ['Pie and donut', 'Bar and line', 'Line and map', 'Card and scatter'], 1, t('Sorted bars compare store values. A line preserves time order.', 'الأعمدة المرتبة بتقارن الفروع والخط بيظهر التغيير مع الوقت.')),
  question('scope', 151, 'Core', t('Limit one chart to Cairo while its neighboring card stays global. Which filter scope?', 'تفلتر رسم واحد على القاهرة والكارت اللي جنبه يفضل عام. أنهي نطاق؟'),
    ['Visual', 'Page', 'Report', 'All pages'], 0, t('A visual-level filter applies to the selected visual only.', 'فلتر الرسم بيأثر على الرسم المختار بس.')),
  question('interactions', 162, 'Applied', t('A region chart should leave the company card unchanged. Which interaction applies to the card?', 'عايز اختيار المنطقة ميتحكمش في كارت الشركة. تختار إيه للكارت؟'),
    ['Filter', 'Highlight', 'None', 'Drill down'], 2, t('Select the source chart and choose None on the target card under Edit interactions.', 'اختار الرسم المصدر ومن Edit interactions حدّد None على الكارت.')),
  question('drill', 160, 'Applied', t('Open a separate detail page carrying the selected store. Which feature?', 'تفتح صفحة تفاصيل منفصلة وتاخد معاها الفرع المحدد إزاي؟'),
    ['Drill down', 'Drillthrough', 'Expand level', 'Sort by column'], 1, t('A drillthrough field transfers context to a target page. Drill down stays within a hierarchy.', 'حقل Drillthrough بينقل سياق الفلتر لصفحة تانية. Drill down بيتنقل جوه التسلسل.')),
  question('security', 166, 'Applied', t('Which model feature restricts the rows visible to a regional viewer?', 'إيه اللي بيقيّد الصفوف اللي يقدر يشوفها مسؤول منطقة؟'),
    ['Row-level security', 'Hidden slicer', 'Page navigation', 'Bookmark'], 0, t('Test a role with View as, including a forbidden region. Hidden controls alone cannot enforce row access.', 'اختبر الدور بـ View as وجرّب منطقة ممنوعة كمان. إخفاء الفلتر لوحده مش حماية.')),
  question('overview', 168, 'Core', t('Which metric belongs with revenue, profit and orders on the Lotus overview?', 'إيه المؤشر الرابع مع الإيراد والربح والطلبات في ملخص Lotus؟'),
    ['Pages per visit', 'Ad spend', 'Lead volume', 'Return rate'], 3, t('The four cards summarize demand, profit and returns. The regional and monthly charts explain movement.', 'الكروت الأربعة بتلخص الطلب والربح والمرتجعات، والرسومات بتوضّح التغيير.')),
];
