import type { BilingualText } from '../types';

export interface LabTask {
  id: string;
  title: BilingualText;
  steps: BilingualText[];
  formula?: string;
  question: BilingualText;
  expected: number;
  monthlySessions?: number[];
  hint: BilingualText;
  takeaway: BilingualText;
}

const t = (en: string, ar: string) => ({ en, ar });

// Targets are scoped to the accompanying de-identified 300-batch exercise.
export const POWER_BI_LAB: LabTask[] = [
  {
    id: 'lotus-pq-modes-ribbon-profiling',
    title: t('Import and profile traffic', 'استورد الزيارات وافحص الأعمدة'),
    steps: [
      t('Open Power BI Desktop on your computer. Start a blank report and save it as Nile Practice.pbix.', 'افتح Power BI Desktop على الكمبيوتر. اختار Blank report واحفظ الملف باسم Nile Practice.pbix.'),
      t('Home → Get data → Text/CSV → Traffic.csv → Transform Data. Name the query Traffic. Remove the automatic Changed Type step if present, keeping the headers.', 'من Home اختار Get data ثم Text/CSV وافتح Traffic.csv. اضغط Transform Data وسمّي الاستعلام Traffic. احذف خطوة Changed Type التلقائية لو موجودة وسيب العناوين.'),
      t('Set TrafficID, ChannelID, Sessions, PageViews and ConversionFlag to Whole Number. Keep Date, DeviceType, LandingPage and BounceFlag as Text for now.', 'خلّي TrafficID وChannelID وSessions وPageViews وConversionFlag أرقام صحيحة. سيب Date وDeviceType وLandingPage وBounceFlag نصوص مؤقتًا.'),
      t('View → Column quality and Column profile. Select the whole dataset in the status bar. Select DeviceType and inspect Empty.', 'من View فعّل Column quality وColumn profile واختار كل البيانات من الشريط تحت. حدّد DeviceType وشوف عدد Empty.'),
    ],
    question: t('How many rows have an empty DeviceType?', 'كام صف نوع الجهاز فيه فاضي؟'),
    expected: 8,
    hint: t('Read the count in Column statistics, not the rounded percentage. Keep the blank rows.', 'شوف العدد في Column statistics بدل النسبة المقرّبة. سيب الصفوف الفاضية.'),
    takeaway: t('Those rows still carry real sessions. Give them their own category.', 'الصفوف دي فيها زيارات فعلية. خصّص لها فئة مستقلة.'),
  },
  {
    id: 'lotus-pq-cleaning-transforms-m',
    title: t('Clean devices and dates', 'وحّد الأجهزة والتواريخ'),
    steps: [
      t('Select Date → Change Type → Using Locale → Date, English (United Kingdom). Check that 04/05/2015 becomes 4 May. If ISO rows fail, remove this step and use the formula below in a custom column named ParsedDate. Set its type to Date and replace Date with it.', 'على Date اختار Change Type ثم Using Locale وحدد Date وEnglish (United Kingdom). اتأكد إن 04/05/2015 بقت 4 مايو. لو ظهر خطأ ارجع خطوة، واستخدم المعادلة في Custom Column باسم ParsedDate. حوّله لتاريخ واستبدل بيه Date.'),
      t('On DeviceType apply Transform → Format → Trim, then UPPERCASE. Replace the entire value MOB with MOBILE. Use the advanced option to match the entire cell.', 'اعمل Trim وبعدها UPPERCASE على DeviceType. بدّل MOB بـ MOBILE مع تفعيل Match entire cell contents عشان متغيرش كلمة MOBILE نفسها.'),
      t('Replace null or empty labels with UNKNOWN. Use the DeviceType profile or filter to MOBILE, read the row count, then remove that filter step.', 'بدّل القيم الفاضية أو null بـ UNKNOWN. فلتر على MOBILE وشوف عدد الصفوف وبعدها احذف خطوة الفلتر.'),
    ],
    formula: 'if Text.Contains([Date], "/") then Date.FromText([Date], [Format="dd/MM/yyyy", Culture="en-GB"]) else Date.FromText([Date], [Format="yyyy-MM-dd", Culture="en-US"])',
    question: t('How many traffic rows now belong to MOBILE?', 'كام صف بقى تابع لـ MOBILE بعد التنظيف؟'),
    expected: 100,
    hint: t('Combine mobile, Mobile and MOB. Count rows, not the values in Sessions.', 'جمّع mobile وMobile وMOB. عدّ الصفوف بس من غير جمع Sessions.'),
    takeaway: t('A traffic row represents a batch. The number of visits in those batches comes later.', 'الصف بيمثل مجموعة جلسات. هنحسب عدد الجلسات نفسها بعدين.'),
  },
  {
    id: 'lotus-pq-reshape-combine-staging',
    title: t('Append, group and audit', 'ضم الصفوف وراجع المجاميع'),
    steps: [
      t('Right-click Traffic → Reference twice. Name them FirstHalf and SecondHalf. Filter TrafficID to ≤ 150 in the first and > 150 in the second.', 'اعمل Reference مرتين من Traffic باسم FirstHalf وSecondHalf. فلتر TrafficID في الأول لحد 150 شامل، وفي التاني أكبر من 150.'),
      t('Home → Append Queries as New. Stack the two halves as Audit. Confirm 300 rows. A merge here would try to match columns by a key.', 'اختار Append Queries as New واجمع الجزئين في Audit. اتأكد إن الناتج 300 صف. الـMerge هنا كان هيحاول يربط الجداول بمفتاح.'),
      t('In Audit, Group By DeviceType and sum Sessions. Select the summed column → Transform → Statistics → Sum. Disable Enable load for Audit and both halves. Keep the original Traffic loaded.', 'في Audit اعمل Group By على DeviceType واجمع Sessions. حدّد عمود المجموع واختار Transform ثم Statistics ثم Sum. اقفل Enable load للثلاثة وسيب Traffic مفعّل.'),
    ],
    question: t('How many sessions survived the split and append?', 'بعد التقسيم والضم، إجمالي الجلسات كام؟'),
    expected: 2441,
    hint: t('Check that TrafficID 150 appears exactly once. Clear the earlier mobile filter and include UNKNOWN.', 'اتأكد إن الصف 150 موجود مرة واحدة وإنك شلت فلتر الموبايل وحسبت UNKNOWN.'),
    takeaway: t('A correct append preserves both the row count and the sum. Load only the table needed by the report.', 'الضم الصح بيحافظ على عدد الصفوف والمجموع. حمّل بس الجدول اللي محتاجه التقرير.'),
  },
  {
    id: 'lotus-dm-star-schema-lotus',
    title: t('Build a channel dimension', 'جهّز جدول القنوات'),
    steps: [
      t('In Power Query select Home → New Source → Text/CSV. Import Channels.csv as Channels. Set ChannelID to Whole Number and trim ChannelName.', 'من Power Query اختار Home ثم New Source ثم Text/CSV. استورد Channels.csv باسم Channels. خلّي ChannelID رقم صحيح واعمل Trim لاسم القناة.'),
      t('Profile Channels[ChannelID]. Check that every key occurs once. The exercise lookup excludes one conflicting ID row.', 'افحص ChannelID في Channels. اتأكد إن كل مفتاح موجود مرة واحدة. الجدول التدريبي استبعد صف فيه مفتاح مكرر ببيانات مختلفة.'),
      t('From Traffic use Merge Queries as New with Channels on ChannelID. Choose Left Anti and verify zero orphans. Disable load on this audit. Close & Apply.', 'من Traffic اعمل Merge Queries as New مع Channels على ChannelID. اختار Left Anti واتأكد إن مفيش صفوف من غير قناة. اقفل التحميل للاستعلام ده واضغط Close & Apply.'),
    ],
    question: t('How many distinct channel keys are on the lookup side?', 'كام مفتاح مختلف في جدول القنوات؟'),
    expected: 9,
    hint: t('Use the Channels profile. The empty anti-join contains only unmatched rows.', 'بص على بروفايل Channels. الـLeft Anti الفاضي بيعرض بس الصفوف اللي ملهاش مقابل.'),
    takeaway: t('Unique channel keys let a single channel label filter many traffic batches.', 'كل اسم قناة يقدر يفلتر مجموعات زيارات كتير بمفتاح واحد.'),
  },
  {
    id: 'lotus-dm-cardinality-filter-ambiguity',
    title: t('Test the filter path', 'اختبر مسار الفلتر'),
    steps: [
      t('In Model view connect Channels[ChannelID] to Traffic[ChannelID]. If already detected, edit the existing relationship. Use an active one-to-many relationship with Single direction from Channels.', 'في Model view اربط ChannelID بين Channels وTraffic. لو العلاقة موجودة عدّلها. اختار One to many واتجاه Single من Channels وفعّل العلاقة.'),
      t('In Report view create a table with Channels[ChannelName] and Sum of Traffic[Sessions]. Clear all filters. Find channel 1, google ads.', 'في Report view اعمل جدول فيه ChannelName من Channels ومجموع Sessions من Traffic. شيل الفلاتر ودور على القناة 1، google ads.'),
    ],
    question: t('What is the session total for google ads?', 'كام جلسة جاية من google ads؟'),
    expected: 527,
    hint: t('If every channel shows 2,441, check the solid relationship line and the arrow. If you see 63, change Count to Sum.', 'لو كل قناة فيها 2,441 راجع خط العلاقة والسهم. لو لقيت 63 غيّر Count إلى Sum.'),
    takeaway: t('The dimension filters rows before the sum is evaluated. A repeated grand total flags a broken path.', 'جدول القنوات بيفلتر الصفوف قبل الجمع. تكرار الإجمالي في كل صف علامة إن العلاقة محتاجة مراجعة.'),
  },
  {
    id: 'lotus-dm-inactive-dates-hygiene',
    title: t('Put months in calendar order', 'رتّب الشهور زمنيًا'),
    steps: [
      t('Transform data → Traffic. Select Date and use Add Column → Date → Month to add the month number and month name. Rename them MonthNo and MonthName. Close & Apply.', 'افتح Transform data وحدد Date في Traffic. من Add Column ثم Date ثم Month أضف رقم الشهر واسمه وسمّيهم MonthNo وMonthName. اضغط Close & Apply.'),
      t('Select MonthName in Table view → Column tools → Sort by column → MonthNo. Hide MonthNo and Traffic[ChannelID] in report view.', 'حدّد MonthName في Table view واختار Sort by column على MonthNo. اخفِ MonthNo وChannelID بتاع Traffic من التقرير.'),
      t('Make a table of MonthName and Sum of Sessions, sorted by month ascending. This exercise spans part of 2015 only.', 'اعمل جدول باسم الشهر ومجموع الجلسات ورتبه تصاعدي حسب الشهر. العينة بتغطي جزء من 2015 بس.'),
    ],
    question: t('How many sessions are in the first calendar month, January?', 'كام جلسة في أول شهر زمني، يناير؟'),
    expected: 140,
    hint: t('April appears first under alphabetical sorting. Check the visual’s own sort menu too.', 'الترتيب الأبجدي بيبدأ بأبريل بالإنجليزي. راجع كمان ترتيب الجدول من قائمة الرسم.'),
    takeaway: t('Sort order is a model property. For a multi-year model, add a date dimension and a year-month key.', 'الترتيب جزء من الموديل. لو معاك أكتر من سنة اعمل جدول تاريخ ومفتاح سنة وشهر.'),
  },
  {
    id: 'lotus-dax-context-measures-tree',
    title: t('Write your first measure', 'اكتب أول Measure'),
    steps: [
      t('In Report view select Traffic → New measure. Enter the DAX below and press Enter. Put the measure on a Card with Display units set to None.', 'اختار Traffic ثم New measure واكتب معادلة DAX اللي تحت. حطها على Card وخلي Display units على None.'),
      t('Add a slicer for Traffic[DeviceType]. Select MOBILE only. Compare the card with the row count you saw in Power Query.', 'أضف Slicer على DeviceType واختار MOBILE بس. قارن الكارت بعدد الصفوف اللي شفته في Power Query.'),
    ],
    formula: 'Total Sessions = SUM(Traffic[Sessions])',
    question: t('What number is on the mobile card?', 'إيه الرقم اللي ظهر على كارت الموبايل؟'),
    expected: 829,
    hint: t('100 counts batches. A measure must sum Sessions and respond to the device filter.', '100 ده عدد المجموعات. الـMeasure لازم يجمع Sessions ويتأثر بفلتر الجهاز.'),
    takeaway: t('The same measure returns another value when you clear the slicer. Its filter context changed.', 'نفس المعادلة بتدي نتيجة مختلفة لما تشيل الفلتر لأن سياق الحساب اتغيّر.'),
  },
  {
    id: 'lotus-dax-calculate-all-iterators-time',
    title: t('Calculate weighted bounce', 'احسب معدل الارتداد بالجلسات'),
    steps: [
      t('Keep MOBILE selected. In Table view confirm BounceFlag is Text. Make a second measure with the DAX below. Use semicolons as separators if required by your locale.', 'سيب MOBILE متحدد. اتأكد إن BounceFlag نص. اعمل Measure تانية بالكود ده. لو إعدادات جهازك بتطلب فاصل منقوط استخدمه بين المعاملات.'),
      t('Format the measure as Percentage with two decimals. Add it to a second card. The denominator must retain the device filter.', 'اختار Percentage بمنزلتين عشريتين واعرضها في كارت تاني. لازم المقام يفضل متأثر بفلتر الجهاز.'),
    ],
    formula: 'Bounce Rate =\nVAR Bounced = CALCULATE(\n    [Total Sessions],\n    Traffic[BounceFlag] IN { "1", "Y", "TRUE" }\n)\nRETURN DIVIDE(Bounced, [Total Sessions])',
    question: t('What percentage appears for MOBILE? Enter two decimals.', 'كام في المية لمستخدمي MOBILE؟ اكتب منزلتين عشريتين.'),
    expected: 42.22,
    hint: t('Divide 350 bounced sessions by the mobile total and multiply by 100. Include all three true labels.', 'اقسم 350 جلسة مرتدة على إجمالي جلسات الموبايل واضرب في 100. راجع التلات قيم اللي معناها صح.'),
    takeaway: t('A simple average of flags gives each batch equal weight. Summing sessions accounts for batch size.', 'متوسط العلامات بيساوي بين المجموعات. جمع الجلسات بيراعي حجم كل مجموعة.'),
  },
  {
    id: 'lotus-pbi-design-visual-matrix',
    title: t('Find the peak on a line chart', 'اكتشف الذروة من الرسم'),
    steps: [
      t('Clear the device slicer. On a page named Overview put MonthName on the X-axis and Total Sessions on the Y-axis of a line chart. Sort by MonthName ascending.', 'شيل فلتر الجهاز. على صفحة Overview اعمل Line chart وحط MonthName على X وTotal Sessions على Y. رتّب تصاعدي باسم الشهر.'),
      t('Turn on data labels. Add Bounce Rate to Tooltips. Identify the highest point and check it against the table.', 'فعّل Data labels وأضف Bounce Rate للـTooltips. دور على أعلى نقطة وقارنها بالجدول.'),
    ],
    question: t('How many sessions does the busiest month show?', 'كام جلسة في أكتر شهر عليه زيارات؟'),
    expected: 320,
    monthlySessions: [140, 237, 311, 225, 255, 312, 320, 256, 193, 192],
    hint: t('Hover over July. Make sure no device or channel is selected.', 'قف على يوليو واتأكد إن مفيش جهاز أو قناة متحددة.'),
    takeaway: t('July leads this sample. The extract ends in October, so the chart cannot establish a full-year peak.', 'يوليو أعلى شهر في العينة. البيانات بتنتهي في أكتوبر فمينفعش نعمّم على السنة كلها.'),
  },
  {
    id: 'lotus-pbi-interactivity-bookmarks-rls',
    title: t('Isolate a benchmark card', 'ثبّت كارت المقارنة'),
    steps: [
      t('Duplicate the Total Sessions card. Name one All devices and the other Selected device. Select the device slicer → Format → Edit interactions.', 'انسخ كارت Total Sessions. سمّي واحد All devices والتاني Selected device. اختار Slicer الجهاز ثم Format ثم Edit interactions.'),
      t('Choose None above All devices and Filter above the other card. Select MOBILE. Clear other selections. Switch between devices and watch both cards.', 'اختار None فوق All devices وFilter فوق الكارت التاني. اختار MOBILE وشيل أي اختيارات تانية. غيّر الجهاز وراقب الكارتين.'),
    ],
    question: t('With MOBILE selected, how many sessions are outside that device? Subtract the two cards.', 'مع اختيار MOBILE، كام جلسة خارج الموبايل؟ اطرح الكارتين.'),
    expected: 1612,
    hint: t('The fixed card should still show 2,441. The responsive card should show 829.', 'الكارت الثابت المفروض يفضل 2,441 والتاني يعرض 829.'),
    takeaway: t('Edit interactions changes presentation. Access restrictions belong in the data model.', 'Edit interactions بيتحكم في العرض. صلاحيات الوصول مكانها الموديل.'),
  },
  {
    id: 'lotus-pbi-lotus-4pages-mobile',
    title: t('Build a drillthrough and reset', 'اعمل صفحة تفاصيل وزر رجوع'),
    steps: [
      t('On Overview, clear slicers and selections. Create a bookmark named Reset with Data enabled. Assign it to a button via Action → Bookmark. Add a table with DeviceType and Total Sessions.', 'في Overview امسح الاختيارات واعمل Bookmark باسم Reset مع تفعيل Data. اربطه بزرار من Action ثم Bookmark. أضف جدول فيه DeviceType وTotal Sessions.'),
      t('Create Device detail. Add Traffic[DeviceType] to the Drill-through field well. Add a table of Channels[ChannelName] with Total Sessions, and a Back button.', 'اعمل صفحة Device detail وحط DeviceType في خانة Drill-through. ضيف جدول فيه ChannelName من Channels وTotal Sessions وزر Back.'),
      t('On Overview right-click the MOBILE row → Drill through → Device detail. Read google ads. Go back, test Reset with Ctrl+click in Desktop, arrange the two cards in Mobile layout and save.', 'من Overview اضغط كليك يمين على صف MOBILE واختار Drill through لصفحة التفاصيل. اقرأ google ads. ارجع وجرّب Reset بـ Ctrl مع الضغط. رتّب الكارتين في Mobile layout واحفظ.'),
    ],
    question: t('How many google ads sessions are on the MOBILE detail page?', 'كام جلسة من google ads في تفاصيل MOBILE؟'),
    expected: 160,
    hint: t('527 covers all devices. The detail page must receive MOBILE and the channel must filter Traffic.', '527 لكل الأجهزة. اتأكد إن MOBILE وصل لصفحة التفاصيل وإن القناة بتفلتر Traffic.'),
    takeaway: t('The detail page combines device and channel filters. Explain that difference to a manager without naming a DAX function.', 'صفحة التفاصيل بتجمع فلتر الجهاز والقناة. اشرح الفرق لمديرك من غير أسماء دوال DAX.'),
  },
];
