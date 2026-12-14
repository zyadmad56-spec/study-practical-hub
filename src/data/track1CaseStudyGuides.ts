import { CaseStudyGuide } from '../types';

export const TRACK1_CASE_STUDY_GUIDES: Record<string, CaseStudyGuide> = {
  'cs-arr-grades': {
    whyThisDs: {
      en: 'A Python list (array) stores numeric grades contiguously so built-in `sum()`, `max()`, and `min()` scan every score in a single linear pass with minimal memory overhead.',
      ar: 'قائمة بايثون (المصفوفة) بتخزن الدرجات بشكل متجاور، فالدوال الجاهزة `sum()` و `max()` و `min()` بتمسح كل الدرجات في مرور خطي سريع وبأقل استهلاك للذاكرة.',
    },
    dryRun: [
      {
        step: { en: 'Check if `grades` is empty before dividing by `len(grades)`.', ar: 'نفحص هل `grades` فاضية قبل القسمة على `len(grades)`.' },
        state: 'grades = [80, 95, 70] -> not empty -> proceed',
      },
      {
        step: { en: 'Compute `sum(grades) / len(grades)`, `max(grades)`, and `min(grades)`.', ar: 'نحسب المتوسط `sum/len` وأعلى قيمة `max` وأقل قيمة `min`.' },
        state: 'sum = 245, len = 3 -> average = 81.67, highest = 95, lowest = 70',
      },
      {
        step: { en: 'Edge case: when `grades = []`, return `None` immediately.', ar: 'الحالة الحدية: لو `grades = []` نرجّع `None` فوراً.' },
        state: 'grades = [] -> returns None (no ZeroDivisionError)',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1) extra',
      note: {
        en: '`sum`, `max`, and `min` each scan all `n` grades once, so total time is `O(n)` and only 3 scalar values are stored.',
        ar: 'كل من `sum` و `max` و `min` بتمر على `n` عنصر مرة واحدة، فالوقت الكلي `O(n)` والذاكرة الإضافية `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting the Empty-List Guard (`ZeroDivisionError` / `ValueError`)', ar: 'نسيان فحص القائمة الفارغة (`ZeroDivisionError` / `ValueError`)' },
        detail: {
          en: 'Running `sum([]) / len([])` crashes with `ZeroDivisionError`, and `max([])` crashes with `ValueError`. Always write `if not grades: return None` on line 1.',
          ar: 'تنفيذ `sum([]) / len([])` بيعمل `ZeroDivisionError` و `max([])` بيعمل `ValueError`. لازم تكتب `if not grades: return None` في أول سطر.',
        },
      },
      {
        title: { en: 'Using Integer Division `//` Instead of `/` for Average', ar: 'استخدام القسمة الصحيحة `//` بدل `/` في المتوسط' },
        detail: {
          en: '`245 // 3` truncates to `81` instead of `81.666...`. Use `/` for floating-point averages.',
          ar: 'القسمة `//` بتمسح الكسور وتطلع `81` بدل `81.67`. استخدم `/` دايماً للمتوسط.',
        },
      },
    ],
  },

  'cs-arr-ecommerce-store': {
    whyThisDs: {
      en: 'Arrays support `O(1)` direct index updates (`prices[index] = ...`) for discounts, easy linear traversal for price formatting, and simple list concatenation (`online + offline`) to merge sales channels.',
      ar: 'المصفوفات بتدعم التعديل المباشر بالـ index في `O(1)` للخصومات، والمرور السهل لعرض الأسعار، ودمج المبيعات ببساطة بـ `online + offline`.',
    },
    dryRun: [
      {
        step: { en: 'Format every price with `" EGP"` using a list comprehension.', ar: 'تحويل كل سعر إلى نص ينتهي بـ `" EGP"`.' },
        state: 'display_prices([100, 250]) -> ["100 EGP", "250 EGP"]',
      },
      {
        step: { en: 'Check `if item in products:` before calling `products.remove(item)`.', ar: 'فحص وجود المنتج قبل `products.remove(item)`.' },
        state: 'remove_out_of_stock(["Phone", "Case"], "Phone") -> ["Case"]',
      },
      {
        step: { en: 'Validate `0 <= index < len(prices)` and apply `1 - percent / 100`.', ar: 'التأكد من صحة الـ index وتطبيق الخصم `1 - percent / 100`.' },
        state: 'apply_discount([100, 200], 1, 25) -> [100, 150.0]',
      },
    ],
    complexity: {
      time: 'O(1) update · O(n) format/remove/merge',
      space: 'O(n) for formatted/merged lists',
      note: {
        en: 'Index discount update is `O(1)`. Removing by value shifts trailing items (`O(n)`), and `online + offline` builds a new list of size `n + m`.',
        ar: 'تعديل السعر بالـ index في `O(1)`، أما الحذف بالقيمة ودمج القائمتين فبيكلف `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Calling `.remove(item)` Without Checking Membership', ar: 'استدعاء `.remove(item)` بدون التأكد من وجود العنصر' },
        detail: {
          en: '`products.remove("Missing")` raises `ValueError`! Guard with `if item in products:` first.',
          ar: 'لو المنتج مش موجود `remove` بترمي `ValueError`! لازم تفحص `if item in products:` الأول.',
        },
      },
      {
        title: { en: 'Out-of-Range Index or Negative Index Slip in `apply_discount`', ar: 'فخ الفهرس خارج النطاق أو السالب في `apply_discount`' },
        detail: {
          en: 'In Python, `prices[-1]` silently edits the last item instead of failing! Always validate `0 <= index < len(prices)`.',
          ar: 'في بايثون `prices[-1]` بيعدل آخر عنصر بصمت بدل ما يرفضه! لازم شرط `0 <= index < len(prices)`.',
        },
      },
    ],
  },

  'cs-arr-crm-uni-bank': {
    whyThisDs: {
      en: 'Parallel arrays (`student_ids[i]` and `grades[i]`) share the exact same index `i`, so once linear search locates `target_id` at index `i`, updating `grades[i]` is instant `O(1)`.',
      ar: 'المصفوفات المتوازية (`student_ids[i]` و `grades[i]`) مشتركة في نفس الـ index `i`، فمجرد ما نلاقي الطالب بنعدل درجته فوراً في `O(1)`.',
    },
    dryRun: [
      {
        step: { en: 'Append a new CRM customer ID at the end of `ids`.', ar: 'إضافة عميل جديد في نهاية `ids`.' },
        state: 'add_customer([101, 102], 103) -> [101, 102, 103]',
      },
      {
        step: { en: 'Scan `student_ids` for `target_id = 202`; match at `i = 1`, update `grades[1]`.', ar: 'البحث عن `202` في `student_ids`؛ نلاقيه عند `i = 1` ونعدل `grades[1]`.' },
        state: 'student_ids=[201, 202], grades=[70, 80] -> grades=[70, 95], returns True',
      },
      {
        step: { en: 'Reverse bank transactions with slicing `txns[::-1]` so newest comes first.', ar: 'عكس المعاملات البنكية بـ `txns[::-1]` عشان الأحدث يظهر أولاً.' },
        state: 'latest_transactions(["T1", "T2", "T3"]) -> ["T3", "T2", "T1"]',
      },
    ],
    complexity: {
      time: 'O(1) append · O(n) search/reverse · O(n log n) sort',
      space: 'O(n) for sorted/reversed copy',
      note: {
        en: '`sorted(marks)` uses Timsort in `O(n log n)` and returns a new sorted list without mutating the caller’s input.',
        ar: 'دالة `sorted(marks)` بتشتغل في `O(n log n)` وترجع قائمة جديدة بدون تعديل الأصل.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Confusing `marks.sort()` (Returns `None`) With `sorted(marks)`', ar: 'الخلط بين `marks.sort()` (ترجع `None`) و `sorted(marks)`' },
        detail: {
          en: 'Writing `return marks.sort()` returns `None`! Use `return sorted(marks)` (or sort in place then `return marks`).',
          ar: 'كتابة `return marks.sort()` بترجع `None`! استخدم `return sorted(marks)` أو اعمل `sort()` ثم `return marks`.',
        },
      },
      {
        title: { en: 'Returning `False` Inside the `for` Loop on the First Mismatch', ar: 'إرجاع `False` داخل اللوب عند أول عنصر غير مطابق' },
        detail: {
          en: 'Putting `else: return False` inside the loop stops after checking index `0` only! `return False` MUST sit **after** the loop finishes.',
          ar: 'وضع `else: return False` جوه اللوب بيوقف البحث بعد أول عنصر فقط! لازم `return False` يكون **بعد** نهاية اللوب.',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'Array Reverse (`txns[::-1]`) vs. Stack (LIFO) / DLL `display_from_tail`', ar: 'عكس المصفوفة (`txns[::-1]`) مقابل Stack (LIFO) و DLL `display_from_tail`' },
      similarity: {
        en: 'All three display the most recent item first (newest-to-oldest order).',
        ar: 'التلاتة بيعرضوا آخر عنصر اتضاف أولاً (من الأحدث للأقدم).',
      },
      difference: {
        en: '`txns[::-1]` copies the whole list (`O(n)` space) just for display. A **Stack** enforces LIFO removal (`pop()`), while a **DLL** walks backward from `tail` in `O(1)` extra space without copying.',
        ar: '`txns[::-1]` بتنسخ القائمة كلها في ذاكرة جديدة (`O(n)`). أما **Stack** فبيفرض الحذف من القمة فقط (`pop()`)، و **DLL** بتمشي بالعكس من `tail` بدون أي نسخ إضافي.',
      },
    },
  },

  'cs-arr-read5': {
    whyThisDs: {
      en: 'Demonstrates Python list’s two contrasting speeds side by side: `insert(middle, x)` costs `O(n)` due to right-shifting, whereas `pop()` at the end costs `O(1)` with zero shifting.',
      ar: 'بتوضح فرق السرعة بين عمليتين في المصفوفة: `insert` في المنتصف بيكلف `O(n)` بسبب الإزاحة، بينما `pop()` في الآخر بيكلف `O(1)` بدون إزاحة.',
    },
    dryRun: [
      {
        step: { en: 'Read 5 integers via `int(input())` into `nums`.', ar: 'قراءة 5 أرقام صحيحة وتخزينها في `nums`.' },
        state: 'nums = [10, 20, 30, 40, 50]',
      },
      {
        step: { en: 'Read the 6th integer (`99`) and insert at `len(nums) // 2` (`index = 2`).', ar: 'قراءة الرقم السادس (`99`) وإدراجه في المنتصف `index = 2`.' },
        state: 'nums.insert(2, 99) -> [10, 20, 99, 30, 40, 50]',
      },
      {
        step: { en: 'Delete the last element (`50`) using `nums.pop()`.', ar: 'حذف آخر عنصر (`50`) باستخدام `nums.pop()`.' },
        state: 'nums.pop() -> returns [10, 20, 99, 30, 40]',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      note: {
        en: 'For 5 items it is instant, and in general `insert(n // 2, x)` shifts `n / 2` items (`O(n)`), while `pop()` is `O(1)`.',
        ar: 'بشكل عام الإدراج في المنتصف يزيح نصف العناصر (`O(n)`) والحذف من الآخر `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting `int()` Around `input()`', ar: 'نسيان تحويل `input()` إلى `int()`' },
        detail: {
          en: '`input()` always returns a string (`"10"`). Forgetting `int(input())` produces `["10", "20", ...]` and fails numeric tests.',
          ar: 'دالة `input()` بترجع نص دايماً (`"10"`). لو نسيت `int()` القائمة هتبقى نصوص وتفشل الاختبارات.',
        },
      },
      {
        title: { en: 'Using `/` Instead of `//` for Middle Index', ar: 'استخدام `/` بدل `//` لحساب المنتصف' },
        detail: {
          en: '`len(nums) / 2` gives float `2.5`, causing `TypeError` in `nums.insert(2.5, x)`. Always use integer division `len(nums) // 2`.',
          ar: '`len(nums) / 2` بيطلع رقم عشري `2.5` وبيعمل `TypeError` في `insert`. استخدم `//` دايماً.',
        },
      },
    ],
  },

  'cs-sll-playlist': {
    whyThisDs: {
      en: 'A playlist frequently inserts songs at the beginning, end, or right after a currently playing song. A Singly Linked List performs those insertions by rewiring 1–2 `next` pointers without shifting the entire playlist.',
      ar: 'قائمة الأغاني بتحتاج إضافة متكررة في البداية أو النهاية أو بعد أغنية معينة. القائمة المرتبطة الأحادية بتعمل ده بتعديل مؤشر `next` فقط بدون إزاحة كل الأغاني.',
    },
    dryRun: [
      {
        step: { en: 'Add `"Song A"` and `"Song B"` at the end (`add_at_end`).', ar: 'إضافة `"Song A"` و `"Song B"` في النهاية.' },
        state: 'head -> Song A -> Song B -> None',
      },
      {
        step: { en: 'Add `"Intro"` at the beginning (`new_node.next = head; head = new_node`).', ar: 'إضافة `"Intro"` في البداية.' },
        state: 'head -> Intro -> Song A -> Song B -> None',
      },
      {
        step: { en: 'Insert `"Bonus"` after `"Song A"` (`new_node.next = curr.next; curr.next = new_node`).', ar: 'إدراج `"Bonus"` بعد `"Song A"`.' },
        state: 'head -> Intro -> Song A -> Bonus -> Song B -> None',
      },
    ],
    complexity: {
      time: 'O(1) begin · O(n) end/after',
      space: 'O(1) extra per insert',
      note: {
        en: '`add_at_beginning` is `O(1)`. `add_at_end` and `add_after` walk from `head` to locate the tail or target node (`O(n)`).',
        ar: 'الإضافة في البداية `O(1)`، أما في النهاية أو بعد عنصر فمحتاجة مرور من `head` بتكلفة `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Overwriting `curr.next` Before Saving `new_node.next`', ar: 'تعديل `curr.next` قبل حفظ `new_node.next`' },
        detail: {
          en: 'If you write `curr.next = new_node` first, the rest of the playlist after `curr` is lost forever! Always wire `new_node.next = curr.next` FIRST.',
          ar: 'لو كتبت `curr.next = new_node` الأول، كل الأغاني اللي بعد `curr` هتضيع! اربط `new_node.next = curr.next` الأول دايماً.',
        },
      },
      {
        title: { en: 'Forgetting `if self.head is None` in `add_at_end`', ar: 'نسيان فحص القائمة الفارغة في `add_at_end`' },
        detail: {
          en: 'Walking `while curr.next:` when `self.head` is `None` immediately crashes with `AttributeError: NoneType has no attribute next`.',
          ar: 'تشغيل `while curr.next:` لما `head` يكون `None` بيعمل `AttributeError` فوراً.',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'SLL Music Playlist vs. Fixed Array Playlist (`dynamic_array.py`)', ar: 'قائمة الأغاني بـ SLL مقابل المصفوفة الثابتة (`dynamic_array.py`)' },
      similarity: {
        en: 'Both store an ordered sequence of songs and traverse from first to last.',
        ar: 'الاتنين بيخزنوا الأغاني بالترتيب ويمروا عليها من الأول للآخر.',
      },
      difference: {
        en: 'Array Playlist gives `O(1)` random jump (`playlist[2]`) but `O(n)` shifting on insert. SLL Playlist gives `O(1)` pointer relinking once positioned, but cannot jump by index.',
        ar: 'المصفوفة بتديك وصول مباشر `playlist[2]` في `O(1)` لكن إدراجها بيعمل إزاحة `O(n)`، أما SLL فبتدرج بتعديل مؤشر فقط لكن مفيش فيها index مباشر.',
      },
    },
  },

  'cs-sll-hospital': {
    whyThisDs: {
      en: 'Emergency/critical patients must jump straight to the front of the queue. Inserting at `head` in a Singly Linked List takes `O(1)` without shifting every waiting patient.',
      ar: 'الحالات الحرجة لازم تدخل مقدمة الطابور فوراً. الإضافة عند `head` في SLL بتحصل في `O(1)` بدون ما نزيح باقي المرضى.',
    },
    dryRun: [
      {
        step: { en: 'Normal patients `Ahmed` and `Salma` join at the tail.', ar: 'انضمام المرضى العاديين `Ahmed` و `Salma` في النهاية.' },
        state: 'head -> Ahmed -> Salma -> None',
      },
      {
        step: { en: 'Critical patient `Omar` arrives: `new_node.next = self.head; self.head = new_node`.', ar: 'وصول الحالة الحرجة `Omar` عند `head`.' },
        state: 'head -> Omar -> Ahmed -> Salma -> None',
      },
      {
        step: { en: '`format_queue()` joins node names with `" -> "` and ends with `"None"`.', ar: 'دالة `format_queue()` بتجمع الأسماء بـ `" -> "` وتنهيها بـ `"None"`.' },
        state: '"Omar -> Ahmed -> Salma -> None"',
      },
    ],
    complexity: {
      time: 'O(1) critical · O(n) normal/format',
      space: 'O(1) extra per insert',
      note: {
        en: 'Without a `tail` pointer, `add_normal` walks to the end in `O(n)`, while `add_critical` is always `O(1)`.',
        ar: 'بدون مؤشر `tail`، إضافة المريض العادي `O(n)`، بينما الحالة الحرجة دايماً `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Creating a Self-Loop in `add_critical`', ar: 'إنشاء حلقة لا نهائية في `add_critical`' },
        detail: {
          en: 'Writing `self.head = new_node` BEFORE `new_node.next = self.head` makes `Omar.next` point to `Omar` itself and hangs `format_queue()` forever!',
          ar: 'لو غيرت `self.head` قبل ما تربط `new_node.next`، العقدة `Omar` هتشاور على نفسها وتعمل Infinite Loop!',
        },
      },
      {
        title: { en: 'Missing `"None"` at the End of `format_queue()`', ar: 'نسيان `"None"` في نهاية نص الطابور' },
        detail: {
          en: 'Even for an empty queue, `format_queue()` should end with `"None"` so `"Omar -> Ahmed -> Salma -> None"` matches Slide 10 exactly.',
          ar: 'لازم النص ينتهي بـ `"None"` (حتى لو الطابور فاضي) عشان يطابق شريحة 10.',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'SLL `add_critical` vs. DLL `insert_at_begin` & Linked-List Stack `push`', ar: 'إدراج البداية في SLL مقابل DLL `insert_at_begin` و Linked-List Stack `push`' },
      similarity: {
        en: 'All three insert a new node at `head` in `O(1)` by setting `new_node.next = head` then `head = new_node`.',
        ar: 'التلاتة بيضيفوا عقدة جديدة عند `head` في `O(1)` بنفس الخطوتين: `new_node.next = head` ثم `head = new_node`.',
      },
      difference: {
        en: 'In **DLL**, you must ALSO set `old_head.prev = new_node` (if not empty). In a **Linked-List Stack**, you only ever insert & remove at `head` (never `add_normal` at the tail).',
        ar: 'في **DLL** لازم كمان تحدث `old_head.prev = new_node`. وفي **Linked-List Stack** كل العمليات بتتم عند `head` فقط (مفيش إضافة في الآخر).',
      },
    },
  },

  'cs-sll-library': {
    whyThisDs: {
      en: 'Books grouped by category on a dynamic shelf can accept a new book right after a specific category book by relinking two pointers without sliding every subsequent book.',
      ar: 'إدراج كتاب جديد بعد تصنيف معين على الرف بيتم بتعديل مؤشرين فقط في القائمة المرتبطة بدون تحريك باقي الكتب.',
    },
    dryRun: [
      {
        step: { en: 'Start `curr = head` and walk until `curr.data == category_book`.', ar: 'نبدأ بـ `curr = head` ونمشي لحد ما نلاقي `category_book`.' },
        state: 'Math -> Science (curr) -> History -> None',
      },
      {
        step: { en: 'Create `BookNode("Physics", curr.next)` and point `curr.next = new_node`.', ar: 'ننشئ العقدة الجديدة مربوطة بـ `curr.next` ثم نربط `curr.next` بها.' },
        state: 'Math -> Science -> Physics -> History -> None',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1) extra',
      note: {
        en: 'Linear scan to locate `category_book` (`O(n)`), followed by `O(1)` pointer rewiring.',
        ar: 'بحث خطي للوصول للتصنيف (`O(n)`) ثم ربط المؤشرات في `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Crashing When `category_book` Is Not Found', ar: 'حدوث Crash لو التصنيف المطلوب غير موجود' },
        detail: {
          en: 'Always loop `while curr is not None:` and only insert when `curr.data == category_book`. If the loop ends without a match, simply return `head` unchanged.',
          ar: 'استمر بـ `while curr is not None:`، ولو خلص اللوب من غير ما يلاقي الكتاب رجّع `head` زي ما هو.',
        },
      },
      {
        title: { en: 'Forgetting `break` After Inserting', ar: 'نسيان `break` بعد الإدراج' },
        detail: {
          en: 'If `new_book == category_book` and you do not `break` (or `return head`), the loop will keep matching the newly inserted node infinitely!',
          ar: 'لو اسم الكتاب الجديد نفس اسم التصنيف ونسيت `break`، اللوب هيدخل في حلقة لا نهائية!',
        },
      },
    ],
  },

  'cs-sll-course-line': {
    whyThisDs: {
      en: 'Students can drop from the front, middle, or back of a waiting line. SLL handles front deletion in `O(1)` and middle/last deletion by locating the predecessor node.',
      ar: 'الطلاب ممكن ينسحبوا من أول أو نص أو آخر طابور الانتظار. القائمة المرتبطة تحذف الأول في `O(1)` والباقي بإيجاد العقدة السابقة.',
    },
    dryRun: [
      {
        step: { en: 'Initial waiting line of 4 students.', ar: 'طابور الانتظار الابتدائي من 4 طلاب.' },
        state: '101 -> 102 -> 103 -> 104 -> None',
      },
      {
        step: { en: '`delete_first()` advances `self.head = self.head.next`.', ar: 'حذف الأول بتحريك `self.head`.' },
        state: '102 -> 103 -> 104 -> None',
      },
      {
        step: { en: '`delete_middle(103)` stops `curr` at `102` and bypasses: `curr.next = curr.next.next`.', ar: 'حذف `103` بالوقوف عند `102` وتخطيها.' },
        state: '102 -> 104 -> None',
      },
      {
        step: { en: '`delete_last()` stops at second-to-last (`102`) and sets `curr.next = None`.', ar: 'حذف الأخير بالوقوف عند قبل الأخير وجعل `.next = None`.' },
        state: '102 -> None',
      },
    ],
    complexity: {
      time: 'O(1) first · O(n) middle/last',
      space: 'O(1)',
      note: {
        en: 'Deleting the head is `O(1)`; deleting middle or last requires walking from `head` (`O(n)`).',
        ar: 'حذف البداية `O(1)`، أما المنتصف والنهاية فبيحتاجوا مرور `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: '1-Node List Crash in `delete_last()`', ar: 'فخ القائمة ذات العقدة الواحدة في `delete_last()`' },
        detail: {
          en: 'If there is only 1 node (`self.head.next is None`), looping `while curr.next.next:` crashes because `curr.next` is `None`! Handle `if self.head.next is None: self.head = None; return` first.',
          ar: 'لو القائمة فيها عقدة واحدة بس، `curr.next.next` هيعمل `AttributeError`! لازم تعالج حالة `self.head.next is None` الأول.',
        },
      },
      {
        title: { en: 'Stopping `curr` ON the Target Instead of BEFORE It', ar: 'إيقاف `curr` على العنصر المطلوب حذفه بدل قبله' },
        detail: {
          en: 'In an SLL you cannot step backward! To unlink `103`, `curr` MUST stop at `102` (`curr.next.data == 103`).',
          ar: 'في SLL مفيش رجوع للخلف! عشان تحذف `103` لازم توقف `curr` عند `102` (`curr.next.data == 103`).',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'SLL `delete_last()` vs. DLL `pop_back()`', ar: 'حذف الأخير في SLL مقابل DLL `pop_back()`' },
      similarity: {
        en: 'Both remove the final node and must handle empty and 1-node edge cases.',
        ar: 'الاتنين بيحذفوا آخر عقدة ولازم يعالجوا حالة القائمة الفاضية وحالة العقدة الواحدة.',
      },
      difference: {
        en: 'SLL has no `prev` pointer, so `delete_last()` must walk `while curr.next.next:` in **`O(n)`**. DLL stores `tail` + `prev`, so `pop_back()` does `tail = tail["prev"]` in **`O(1)`**!',
        ar: 'في SLL مفيش `prev`، فحذف الأخير بيكلف **`O(n)`**. أما في DLL وجود `tail` و `prev` بيخلي `pop_back()` يشتغل في **`O(1)`**!',
      },
    },
  },

  'cs-sll-train': {
    whyThisDs: {
      en: 'Train coaches are physically linked one after another (`C1 -> C2 -> C3 -> C4`). Detaching coach `C2` only requires re-coupling `C1` directly to `C3`.',
      ar: 'عربات القطار مربوطة ورا بعض، وفصل عربة معينة `C2` بيتم بربط العربة السابقة `C1` مباشرة بـ `C3`.',
    },
    dryRun: [
      {
        step: { en: 'If `head.data == coach_id` (e.g., removing `C1`), return `head.next`.', ar: 'لو العربة المطلوبة هي الأولى `C1`، نرجّع `head.next`.' },
        state: 'remove_coach(C1->C2->C3, "C1") -> C2 -> C3 -> None',
      },
      {
        step: { en: 'Otherwise walk `curr` until `curr.next.data == "C2"` (`curr` stops at `C1`).', ar: 'وإلا نمشي لحد ما `curr` يقف قبل `C2` (عند `C1`).' },
        state: 'curr = C1, curr.next = C2 -> set curr.next = curr.next.next',
      },
      {
        step: { en: 'Resulting train with `C2` unlinked.', ar: 'القطار الناتج بعد فصل `C2`.' },
        state: 'C1 -> C3 -> C4 -> None',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      note: {
        en: 'Worst case walks all `n` coaches to locate the target coach; unlinking itself is `O(1)`.',
        ar: 'أسوأ حالة بتمر على كل العربات في `O(n)` والفصل نفسه `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Not Returning the New `head` When `C1` Is Removed', ar: 'عدم إرجاع الـ `head` الجديد عند حذف أول عربة `C1`' },
        detail: {
          en: 'Because `remove_coach(head, coach_id)` is a standalone function (not a class method), reassigning local `head = head.next` does nothing unless you `return head`!',
          ar: 'لأن الدالة مستقلة مش جوه Class، لازم تعمل `return head` عشان المتغير الأصلي يتحدث لو حذفت `C1`.',
        },
      },
      {
        title: { en: 'Checking `curr.next.data` Before Checking `curr.next is not None`', ar: 'فحص `curr.next.data` قبل التأكد إن `curr.next` مش `None`' },
        detail: {
          en: 'If `coach_id` is missing, `curr` reaches the last coach where `curr.next` is `None`. Always guard the loop with `while curr.next and curr.next.data != coach_id:`.',
          ar: 'لو العربة غير موجودة، `curr.next` هيبقى `None`. لازم شرط `while curr.next and curr.next.data != coach_id:`.',
        },
      },
    ],
  },

  'cs-sll-attendance-orders': {
    whyThisDs: {
      en: 'Demonstrates sequential SLL traversal (visiting every node from `head` to `None`) and 1-based linear search over dynamically linked records.',
      ar: 'بتوضح المرور المتسلسل على كل عقد القائمة المرتبطة والبحث الخطي بترقيم يبدأ من 1.',
    },
    dryRun: [
      {
        step: { en: '`traverse(head)` walks `curr = curr.next` collecting each student name.', ar: '`traverse` بتمشي من `head` وتجمع أسماء الحضور.' },
        state: 'Ali -> Sara -> Mina -> None => ["Ali", "Sara", "Mina"]',
      },
      {
        step: { en: '`search_order(orders, "ORD102")` starts `pos = 1`: `ORD101` (pos 1) -> `ORD102` (pos 2 -> match!).', ar: '`search_order` تبدأ بـ `pos = 1` وتلاقي `ORD102` عند `2`.' },
        state: 'pos=1 (ORD101) -> pos=2 (ORD102) => returns 2',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1) for search · O(n) for traverse output list',
      note: {
        en: 'Both functions touch each node at most once in a single linear pass.',
        ar: 'كل دالة بتزور كل عقدة مرة واحدة على الأكثر في `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Starting `pos = 0` Instead of `pos = 1`', ar: 'بدء العداد `pos = 0` بدل `pos = 1`' },
        detail: {
          en: 'Both SLL Slide 17 and DLL Slide 18 use **1-based** positions (`ORD102` is at position `2`, NOT `1`), and return `-1` when not found.',
          ar: 'سلايدات SLL و DLL بتستخدم ترقيم يبدأ من **1** (يعني `ORD102` موقعه `2` مش `1`) وبترجع `-1` لو غير موجود.',
        },
      },
      {
        title: { en: 'Forgetting `curr = curr.next` Inside the `while` Loop', ar: 'نسيان تحريك `curr = curr.next` جوه اللوب' },
        detail: {
          en: 'Omitting `curr = curr.next` causes an infinite loop on the first node.',
          ar: 'نسيان `curr = curr.next` بيدخّل البرنامج في حلقة لا نهائية على أول عقدة.',
        },
      },
    ],
  },

  'cs-dll-urgent-bank-oop': {
    whyThisDs: {
      en: 'A Doubly Linked List maintains both `.next` and `.prev` links on each node, allowing front insertions (`insert_at_begin`) and front removals (`delete_at_begin`) in `O(1)` while preserving backward navigation.',
      ar: 'القائمة المرتبطة المزدوجة بتحتفظ بمؤشري `.next` و `.prev`، فبتنفذ الإضافة والحذف من البداية في `O(1)` مع الحفاظ على إمكانية الرجوع للخلف.',
    },
    dryRun: [
      {
        step: { en: 'Insert `"Ali"` into empty DLL -> `head` points to `Ali` (`prev=None, next=None`).', ar: 'إدراج `"Ali"` في قائمة فارغة.' },
        state: 'None <- Ali (head) -> None',
      },
      {
        step: { en: 'Insert urgent `"Omar"` at begin: `Omar.next = Ali`, `Ali.prev = Omar`, `head = Omar`.', ar: 'إدراج `"Omar"` في البداية مع ربط `prev` و `next`.' },
        state: 'None <- Omar (head) <-> Ali -> None',
      },
      {
        step: { en: '`delete_at_begin()` serves `Omar`: `head = head.next` (`Ali`), then **must** clear `head.prev = None`.', ar: 'حذف البداية يحرك `head` لـ `Ali` ويمسح `head.prev = None`.' },
        state: 'None <- Ali (head) -> None',
      },
    ],
    complexity: {
      time: 'O(1)',
      space: 'O(1)',
      note: {
        en: 'No traversal is ever needed for front insert or front delete.',
        ar: 'مفيش أي مرور على القائمة؛ الإضافة والحذف من البداية دايماً `O(1)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Leaving a Dangling `self.head.prev` Pointer After `delete_at_begin`', ar: 'نسيان تصفير `self.head.prev = None` بعد الحذف من البداية' },
        detail: {
          en: 'If you advance `self.head = self.head.next` without setting `self.head.prev = None`, the new head still points backward to the deleted node!',
          ar: 'لو حركت `self.head` ونسيت `self.head.prev = None`، الرأس الجديد هيفضل مشاور للخلف على العقدة المحذوفة!',
        },
      },
      {
        title: { en: 'Forgetting the 1-Node Case in `delete_at_begin`', ar: 'نسيان حالة العقدة الواحدة في `delete_at_begin`' },
        detail: {
          en: 'If there is only 1 node, `self.head = self.head.next` makes `self.head = None` — then `self.head.prev = None` crashes with `AttributeError`! Handle `elif self.head.next is None:` separately.',
          ar: 'لو فيه عقدة واحدة بس، `self.head` هيبقى `None` وسطر `self.head.prev = None` هيعمل `AttributeError`! عالج حالة العقدة الواحدة لوحدها.',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'DLL `insert/delete_at_begin` vs. SLL `insert/delete_at_beginning`', ar: 'الإضافة والحذف من البداية في DLL مقابل SLL' },
      similarity: {
        en: 'Both run in `O(1)` and update `self.head`.',
        ar: 'الاتنين بيشتغلوا في `O(1)` وبيحدثوا `self.head`.',
      },
      difference: {
        en: 'SLL only updates `.next`. DLL requires **two extra `.prev` lines**: `self.head.prev = new_node` on insert (when non-empty), and `self.head.prev = None` on delete (when > 1 node).',
        ar: 'في SLL بتعدل `.next` فقط، أما في DLL ففي سطرين زيادة لـ `.prev`: `self.head.prev = new_node` عند الإدراج و `self.head.prev = None` عند الحذف.',
      },
    },
  },

  'cs-dll-bus-train-music': {
    whyThisDs: {
      en: 'Tracking both `head` and `tail` in a Doubly Linked List makes all 4 deque-like ends (`push_front`, `push_back`, `pop_front`, `pop_back`) run in `O(1)`, and enables both forward (`head -> next`) and reverse (`tail -> prev`) traversal.',
      ar: 'الاحتفاظ بمؤشري `head` و `tail` في DLL بيخلي الإضافة والحذف من الطرفين في `O(1)` وبيسمح بالمرور للأمام من `head` وللخلف من `tail`.',
    },
    dryRun: [
      {
        step: { en: '`push_back("Job1")` then `push_back("Job2")`: `tail` moves to `Job2`.', ar: 'إضافة `Job1` ثم `Job2` من الخلف.' },
        state: 'head(Job1) <-> tail(Job2)',
      },
      {
        step: { en: '`push_front("Urgent")`: new node links before `head` and updates `head`.', ar: 'إضافة `Urgent` في المقدمة.' },
        state: 'head(Urgent) <-> Job1 <-> tail(Job2)',
      },
      {
        step: { en: '`pop_back()` removes `Job2` in `O(1)` via `tail = tail["prev"]; tail["next"] = None`.', ar: 'حذف الأخير في `O(1)` باستخدام `tail["prev"]`.' },
        state: 'head(Urgent) <-> tail(Job1) | backward_list() -> ["Job1", "Urgent"]',
      },
    ],
    complexity: {
      time: 'O(1) all 4 push/pop · O(n) forward/backward list',
      space: 'O(1) extra per op',
      note: {
        en: 'Keeping `tail` eliminates the `O(n)` walk on `push_back` and `pop_back`.',
        ar: 'وجود مؤشر `tail` بيلغي الحاجة للمرور في `push_back` و `pop_back`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting `global head, tail` Inside Python Functions', ar: 'نسيان `global head, tail` داخل الدوال' },
        detail: {
          en: 'In Slide 7/11/16 dict style, assigning `head = ...` without `global head, tail` creates a local variable and leaves the real DLL untouched!',
          ar: 'في أسلوب القواميس من السلايدز، لو نسيت `global head, tail` التعديل هيبقى محلي فقط ومش هيغيّر القائمة الحقيقية!',
        },
      },
      {
        title: { en: 'Not Resetting BOTH `head` and `tail` to `None` on Last-Node Pop', ar: 'عدم تصفير `head` و `tail` معاً عند حذف آخر عقدة' },
        detail: {
          en: 'When `head == tail` (1 node left), `pop_front` or `pop_back` MUST set `head = tail = None`; otherwise the other pointer stays stuck on the deleted node!',
          ar: 'لما `head == tail` (عقدة واحدة فقط)، لازم تخلي `head = tail = None` معاً وإلا المؤشر التاني هيفضل مشاور على عقدة محذوفة!',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'Dict DLL (`head` + `tail`) vs. Standard SLL (`head` only)', ar: 'DLL بمؤشري `head` و `tail` مقابل SLL بمؤشر `head` فقط' },
      similarity: {
        en: 'Both link nodes sequentially and traverse forward in `O(n)`.',
        ar: 'الاتنين بيربطوا العقد بالتسلسل ويمروا للأمام في `O(n)`.',
      },
      difference: {
        en: 'SLL cannot traverse backward and takes `O(n)` to delete the tail. DLL with `head` + `tail` does `pop_back()` in `O(1)` and walks backward from `tail` via `["prev"]`.',
        ar: 'SLL ماتقدرش تمشي بالعكس وحذف الآخر فيها `O(n)`، أما DLL فـ `pop_back()` فيها `O(1)` وتمشي بالعكس من `tail` عبر `["prev"]`.',
      },
    },
  },

  'cs-dll-warehouse': {
    whyThisDs: {
      en: 'Demonstrates searching a dict-based Doubly Linked List sequentially from `head` using `temp["data"]` and `temp["next"]` while returning a 1-based shelf position.',
      ar: 'بتوضح البحث المتسلسل في DLL مبنية بالقواميس من `head` مع إرجاع رقم الرف بدءاً من 1 أو `-1`.',
    },
    dryRun: [
      {
        step: { en: 'Start at `head` (`"Laptop"`) with `position = 1`.', ar: 'نبدأ من `head` (`"Laptop"`) بـ `position = 1`.' },
        state: 'pos=1: Laptop != Cables -> move temp = temp["next"]',
      },
      {
        step: { en: 'Advance to `"Boxes"` (`pos = 2`), then `"Cables"` (`pos = 3` -> match!).', ar: 'نتقدم لـ `"Boxes"` (`pos = 2`) ثم `"Cables"` (`pos = 3` -> تطابق!).' },
        state: 'pos=3: Cables == Cables -> returns 3',
      },
    ],
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
      note: {
        en: 'Even in a DLL, searching by value requires visiting nodes one by one in `O(n)`.',
        ar: 'حتى في DLL، البحث بالقيمة بيحتاج المرور على العقد واحدة واحدة في `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Returning `None` or `0` Instead of `-1` When Absent', ar: 'إرجاع `None` أو `0` بدل `-1` عند عدم وجود المنتج' },
        detail: {
          en: 'Slide 18 explicitly specifies returning **`-1`** when the product is not found and starting `position` at **`1`**.',
          ar: 'شريحة 18 محددة بوضوح إن الناتج عند عدم الوجود هو **`-1`** وبداية العد هي **`1`**.',
        },
      },
      {
        title: { en: 'Using `.data` Instead of `["data"]` on Dict Nodes', ar: 'استخدام `.data` بدل `["data"]` مع عقد القواميس' },
        detail: {
          en: 'Deck 4 Slide 18 uses dict nodes `{"data": ..., "prev": ..., "next": ...}` — accessing `temp.data` raises `AttributeError`!',
          ar: 'شريحة 18 بتستخدم قواميس (`dict`) مش كلاس `Node`، فكتابة `temp.data` هترمي `AttributeError`!',
        },
      },
    ],
  },

  'cs-extra-array-curve': {
    whyThisDs: {
      en: 'Combines array filtering, element-wise transformation (bonus curve capped at 100), middle insertion (`len // 2`), and descending sort — all core Python list operations.',
      ar: 'بتجمع أهم عمليات قوائم بايثون في مسألة واحدة: التصفية، تعديل العناصر بحد أقصى 100، الإدراج في المنتصف، والترتيب التنازلي.',
    },
    dryRun: [
      {
        step: { en: 'Filter out negatives (`-10`) and add `+5` capped at `100` via `min(s + 5, 100)`.', ar: 'حذف الدرجات السالبة وإضافة `+5` بحد أقصى `100`.' },
        state: '[-10, 98, 70, 85] -> clean = [100, 75, 90]',
      },
      {
        step: { en: 'Insert `makeup_score = 80` at `len(clean) // 2` (`index = 1`) WITHOUT sorting yet.', ar: 'إدراج `80` في المنتصف (`index = 1`) قبل الترتيب.' },
        state: 'prepare_scores -> [100, 80, 75, 90]',
      },
      {
        step: { en: '`process_scores` sorts the prepared list descending.', ar: '`process_scores` ترتب الناتج تنازلياً.' },
        state: 'process_scores -> [100, 90, 80, 75]',
      },
    ],
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      note: {
        en: 'Filtering and middle insertion are `O(n)`, dominated by descending `sorted(..., reverse=True)` in `O(n log n)`.',
        ar: 'التصفية والإدراج `O(n)`، والترتيب التنازلي يحدد التكلفة الكلية بـ `O(n log n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting to Cap Bonus Scores at `100`', ar: 'نسيان سقف الـ `100` بعد إضافة البونص' },
        detail: {
          en: '`98 + 5` becomes `103` unless you wrap it with `min(s + 5, 100)`.',
          ar: '`98 + 5` هتبقى `103` لو ما استخدمتش `min(s + 5, 100)`.',
        },
      },
      {
        title: { en: 'Using `.append()` Instead of `.insert(len(clean) // 2, makeup_score)`', ar: 'استخدام `.append()` بدل الإدراج في المنتصف' },
        detail: {
          en: '`prepare_scores` specifically tests middle placement before sorting — `.append()` fails that test even if `process_scores` later sorts it.',
          ar: 'دالة `prepare_scores` بتختبر وجود الدرجة في المنتصف قبل الترتيب، فـ `.append()` هيفشل الاختبار.',
        },
      },
    ],
  },

  'cs-extra-sll-tabs': {
    whyThisDs: {
      en: 'A browser tab bar lets you pin a tab to the front (`O(1)`), open a new tab at the end, close any tab by URL, and find a tab’s 1-based position — mapping cleanly to all 4 core SLL operations.',
      ar: 'شريط تبويبات المتصفح بيحتاج تثبيت في البداية (`O(1)`)، فتح في النهاية، إغلاق تبويب محدد، والبحث عن موقعه — ودي بالظبط عمليات SLL الأربع.',
    },
    dryRun: [
      {
        step: { en: '`open_tab("docs")`, `open_tab("mail")`, then `pin_tab("home")` at head.', ar: 'فتح `docs` و `mail` ثم تثبيت `home` في البداية.' },
        state: 'head -> home -> docs -> mail -> None',
      },
      {
        step: { en: '`close_tab("docs")` stops at `home` and sets `home.next = mail`.', ar: 'إغلاق `docs` بتخطيها من `home` إلى `mail`.' },
        state: 'head -> home -> mail -> None',
      },
      {
        step: { en: '`find_tab("mail")` returns 1-based position `2`.', ar: 'البحث عن `mail` يرجّع الموقع `2`.' },
        state: 'find_tab("mail") -> 2',
      },
    ],
    complexity: {
      time: 'O(1) pin · O(n) open/close/find',
      space: 'O(1) extra per op',
      note: {
        en: 'Pinning at `head` is `O(1)`; opening at end, closing by URL, and finding by URL traverse linearly in `O(n)`.',
        ar: 'التثبيت عند `head` في `O(1)`، والعمليات التانية بتمر خطياً في `O(n)`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting to Handle Closing the Head Tab in `close_tab`', ar: 'نسيان معالجة إغلاق أول تبويب (`head`) في `close_tab`' },
        detail: {
          en: 'The predecessor loop `while curr.next:` never checks `self.head.data`! Always check `if self.head.data == url: self.head = self.head.next; return` first.',
          ar: 'لوب `while curr.next:` مش بيفحص `self.head.data`! لازم تفحص `head` الأول قبل اللوب.',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'SLL Browser Tabs Manager vs. Array Stack Browser Back Button', ar: 'مدير تبويبات المتصفح (SLL) مقابل زر الرجوع في المتصفح (Array Stack)' },
      similarity: {
        en: 'Both model browser URLs in an ordered sequence.',
        ar: 'الاتنين بيتعاملوا مع عناوين صفحات المتصفح بالترتيب.',
      },
      difference: {
        en: '**Browser Tabs (SLL)** lets you close *any* tab in the middle (`close_tab(url)`) and pin to front. **Browser Back Button (Stack)** strictly enforces **LIFO** — you can ONLY go back by popping the most recent page.',
        ar: '**تبويبات المتصفح (SLL)** بتسمح تقفل أي تبويب في النص أو تثبّت في الأول. أما **زر الرجوع (Stack)** فبيشتغل بـ **LIFO** فقط — دايماً بترجع من آخر صفحة زرتها.',
      },
    },
  },

  'cs-extra-dll-undo': {
    whyThisDs: {
      en: 'Using a dict-based DLL with `head` and `tail` allows recording actions at the tail (`O(1)`), undoing the last action from the tail (`O(1)`), viewing history newest-first from `tail` (`recent_first`), and searching from `head`.',
      ar: 'استخدام DLL بمؤشري `head` و `tail` بيسمح بتسجيل الحركات والتراجع عنها في `O(1)` وعرض السجل من الأحدث للأقدم عبر `tail["prev"]`.',
    },
    dryRun: [
      {
        step: { en: 'Record `"Type A"`, `"Bold"`, `"Insert Image"` via `push_back`.', ar: 'تسجيل 3 حركات متتالية في النهاية.' },
        state: 'head(Type A) <-> Bold <-> tail(Insert Image)',
      },
      {
        step: { en: '`undo_last()` removes `tail` (`"Insert Image"`) and sets `tail = Bold; tail["next"] = None`.', ar: '`undo_last()` يحذف `tail` ويصفّر `tail["next"] = None`.' },
        state: 'head(Type A) <-> tail(Bold) (Insert Image unlinked from tail)',
      },
      {
        step: { en: '`recent_first()` walks `tail -> prev -> ...` to return newest-first.', ar: '`recent_first()` يمشي من `tail` للخلف.' },
        state: '["Bold", "Type A"]',
      },
    ],
    complexity: {
      time: 'O(1) record/undo · O(n) find/recent_first',
      space: 'O(1) extra per op',
      note: {
        en: 'Recording and undoing at `tail` are `O(1)` because every node has a `["prev"]` link.',
        ar: 'التسجيل والتراجع عند `tail` في `O(1)` بفضل مؤشر `["prev"]`.',
      },
    },
    practicalTraps: [
      {
        title: { en: 'Forgetting `tail["next"] = None` in `undo_last()`', ar: 'نسيان `tail["next"] = None` في `undo_last()`' },
        detail: {
          en: 'Leaving `tail["next"]` pointing to the undone node causes `find_action()` (which walks `head -> next`) to still find the deleted action!',
          ar: 'لو نسيت `tail["next"] = None`، دالة `find_action()` هتفضل شايفة الحركة اللي اتعملها Undo!',
        },
      },
    ],
    crossDsComparison: {
      comparedWith: { en: 'DLL Text Editor Undo (`tail`) vs. Linked-List Stack Drawing Undo (`head`)', ar: 'التراجع بـ DLL عند `tail` مقابل التراجع بـ Linked-List Stack عند `head`' },
      similarity: {
        en: 'Both implement `O(1)` Undo using dict-based linked nodes (`global head`).',
        ar: 'الاتنين بينفذوا التراجع في `O(1)` باستخدام عقد قواميس (`dict`).',
      },
      difference: {
        en: '**Linked-List Stack** only needs 1 pointer (`head`) and pushes/pops at the **beginning** (lighter memory, pure LIFO). **DLL Undo** uses 2 pointers (`head`, `tail`) + `prev`/`next` so you can also traverse chronologically forward (`head -> next`) AND reverse (`tail -> prev`).',
        ar: '**Linked-List Stack** محتاج مؤشر واحد بس (`head`) وبيضيف ويحذف من البداية (ذاكرة أقل، LIFO صافي). أما **DLL Undo** فبيحفظ `head` و `tail` ومؤشر `prev` عشان تقدر تعرض التاريخ للأمام وللخلف.',
      },
    },
  },
};
