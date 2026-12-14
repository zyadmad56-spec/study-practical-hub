import { CaseStudy } from '../types';
import { TRACK1_CASE_STUDY_GUIDES } from './track1CaseStudyGuides';
import { TRACK1_NEW_CASE_STUDIES } from './track1NewCaseStudies';

const BASE_TRACK1_CASE_STUDIES: CaseStudy[] = [
  /* =========================================================================
     OFFICIAL POWERPOINT CASE STUDIES (ALL 4 DECKS — 100% COVERAGE FIRST)
     ========================================================================= */

  /* --- DECK 2: ARRAYS (SLIDE 6 ITEMS 1-9 & SLIDE 7) --- */
  {
    id: 'cs-arr-grades',
    moduleId: 'ds-arrays',
    deckSource: 'Arrays · Slide 6 (#1)',
    sourceKind: 'official',
    title: {
      en: 'University Student Grades Analyzer (Avg / Max / Min)',
      ar: 'محلل درجات طلاب الجامعة (المتوسط، الأعلى، الأقل)',
    },
    scenario: {
      en: 'Slide 6 Case #1: A university system needs to store students’ grades and calculate average, highest, and lowest marks using arrays (lists). Return `None` if the list is empty.',
      ar: 'حالة شريحة 6 رقم 1: نظام جامعي بيخزن درجات الطلاب في قائمة ويحسب المتوسط وأعلى درجة وأقل درجة، ولو القائمة فاضية يرجّع `None`.',
    },
    requirements: [
      {
        en: 'Implement `analyze_grades(grades)` returning `{"average": ..., "highest": ..., "lowest": ...}`.',
        ar: 'نفّذ `analyze_grades(grades)` لترجع `{"average": ..., "highest": ..., "lowest": ...}`.',
      },
      {
        en: 'Return `None` safely when `grades` is empty.',
        ar: 'رجّع `None` بأمان لو القائمة فاضية.',
      },
    ],
    starterCode: `def analyze_grades(grades):
    # Handle empty list, then return average, highest, lowest
    pass

print(analyze_grades([85, 92, 78, 95, 80]))
`,
    hints: [
      {
        en: 'Check `if not grades: return None` first to avoid `ZeroDivisionError`.',
        ar: 'افحص `if not grades: return None` الأول لتجنب القسمة على صفر.',
      },
    ],
    tests: [
      {
        name: 'Normal Case: 5 grades',
        description: { en: 'Average 86.0, Highest 95, Lowest 78', ar: 'اختبار 5 درجات' },
        testCode: `assert analyze_grades([85, 92, 78, 95, 80]) == {"average": 86.0, "highest": 95, "lowest": 78}`,
      },
      {
        name: 'Edge Case: Empty & 1-element list',
        description: { en: 'Empty returns None; [100] returns all 100', ar: 'حالة القائمة الفاضية وعنصر واحد' },
        testCode: `assert analyze_grades([]) is None
assert analyze_grades([100]) == {"average": 100.0, "highest": 100, "lowest": 100}`,
      },
    ],
    modelAnswerCode: `def analyze_grades(grades):
    if not grades:
        return None
    return {
        "average": sum(grades) / len(grades),
        "highest": max(grades),
        "lowest": min(grades),
    }`,
    modelWalkthrough: [
      {
        en: 'Guard against empty input with `if not grades: return None`.',
        ar: 'نحمي الدالة من القائمة الفاضية بـ `if not grades: return None`.',
      },
      {
        en: 'Compute mean with `sum(grades) / len(grades)`, plus `max` and `min` in `O(n)`.',
        ar: 'نحسب المتوسط والأعلى والأقل باستخدام `sum` و `max` و `min` في `O(n)`.',
      },
    ],
  },
  {
    id: 'cs-arr-ecommerce-store',
    moduleId: 'ds-arrays',
    deckSource: 'Arrays · Slide 6 (#2, #4, #7, #9)',
    sourceKind: 'official',
    title: {
      en: 'E-Commerce Store: Display Prices, Discount Update, Remove & Merge',
      ar: 'المتجر الإلكتروني: عرض الأسعار، تحديث الخصم، حذف المنتهي، ودمج المبيعات',
    },
    scenario: {
      en: 'Slide 6 Cases #2, #4, #7 & #9: Implement 4 store array operations: (1) `display_prices(prices)` returning formatted strings like `"100 EGP"`, (2) `remove_out_of_stock(products, item)`, (3) `apply_discount(prices, index, percent)` updating a product price after discount, and (4) `merge_sales(online, offline)`.',
      ar: 'حالات شريحة 6 أرقام 2 و 4 و 7 و 9: نفّذ 4 عمليات للمتجر: عرض كل الأسعار، حذف منتج نفد من المخزون، تحديث سعر منتج بعد الخصم، ودمج مبيعات الأونلاين والأوفلاين.',
    },
    requirements: [
      {
        en: '`display_prices([100, 250])` returns `["100 EGP", "250 EGP"]`.',
        ar: '`display_prices([100, 250])` ترجع `["100 EGP", "250 EGP"]`.',
      },
      {
        en: '`apply_discount(prices, idx, percent)` updates `prices[idx]` in place (if `idx` is valid) and returns `prices`.',
        ar: '`apply_discount` تعدّل سعر المنتج عند الفهرس `idx` بنسبة الخصم وترجع القائمة.',
      },
      {
        en: '`remove_out_of_stock` must not crash when `item` is missing.',
        ar: '`remove_out_of_stock` لا تضرب خطأ لو المنتج غير موجود.',
      },
    ],
    starterCode: `def display_prices(prices):
    pass

def remove_out_of_stock(products, item):
    pass

def apply_discount(prices, index, percent):
    pass

def merge_sales(online, offline):
    pass
`,
    hints: [
      {
        en: 'For `apply_discount`: check `if 0 <= index < len(prices): prices[index] = prices[index] * (1 - percent / 100)`.',
        ar: 'في `apply_discount`: افحص صلاحية الفهرس ثم اضرب السعر في `(1 - percent / 100)`.',
      },
    ],
    tests: [
      {
        name: 'All 4 E-Commerce Array Cases (#2, #4, #7, #9)',
        description: { en: 'Display, remove, discount update, merge', ar: 'اختبار العمليات الـ 4' },
        testCode: `assert display_prices([100, 250]) == ["100 EGP", "250 EGP"]
assert remove_out_of_stock(["Shirt", "Shoes"], "Shoes") == ["Shirt"]
assert apply_discount([100, 200, 500], 1, 20) == [100, 160.0, 500]
assert merge_sales([10, 20], [30, 40]) == [10, 20, 30, 40]`,
      },
      {
        name: 'Edge Cases: Missing item & invalid discount index',
        description: { en: 'No ValueError or IndexError', ar: 'بدون أخطاء في الحالات الطرفية' },
        testCode: `assert remove_out_of_stock(["Shirt"], "Hat") == ["Shirt"]
assert apply_discount([100], 5, 10) == [100]`,
      },
    ],
    modelAnswerCode: `def display_prices(prices):
    return [f"{p} EGP" for p in prices]

def remove_out_of_stock(products, item):
    if item in products:
        products.remove(item)
    return products

def apply_discount(prices, index, percent):
    if 0 <= index < len(prices):
        prices[index] = prices[index] * (1 - percent / 100)
    return prices

def merge_sales(online, offline):
    return online + offline`,
    modelWalkthrough: [
      {
        en: 'Direct index update `prices[index] = ...` runs in `O(1)` after verifying `0 <= index < len(prices)`.',
        ar: 'تعديل السعر بالـ index بيحصل في `O(1)` بعد التأكد من إن الفهرس داخل حدود القائمة.',
      },
      {
        en: '`online + offline` concatenates both lists cleanly without mutating the originals.',
        ar: 'الجمع `online + offline` بيدمج القائمتين في قائمة واحدة.',
      },
    ],
  },
  {
    id: 'cs-arr-crm-uni-bank',
    moduleId: 'ds-arrays',
    deckSource: 'Arrays · Slide 6 (#3, #5, #6, #8)',
    sourceKind: 'official',
    title: {
      en: 'CRM Add, University Search & Update, Sort Marks & Banking Reverse',
      ar: 'إضافة عميل CRM، بحث وتحديث درجة طالب، ترتيب الدرجات، وعكس معاملات البنك',
    },
    scenario: {
      en: 'Slide 6 Cases #3, #5, #6 & #8: Implement `add_customer(ids, new_id)`, `update_student_grade(student_ids, grades, target_id, new_grade)` (searches for `target_id` and updates their grade, returning `True`/`False`), `sort_marks(marks)` ascending, and `latest_transactions(txns)` showing newest at top.',
      ar: 'حالات شريحة 6 أرقام 3 و 5 و 6 و 8: إضافة عميل جديد، البحث عن رقم طالب وتحديث درجته، ترتيب الدرجات تصاعدياً، وعرض أحدث المعاملات البنكية في الأول.',
    },
    requirements: [
      {
        en: '`update_student_grade` searches `student_ids` for `target_id`; if found at `i`, updates `grades[i] = new_grade` and returns `True`, else `False`.',
        ar: '`update_student_grade` تبحث عن `target_id` وتعدّل `grades[i]` وترجع `True`، وإلا `False`.',
      },
    ],
    starterCode: `def add_customer(ids, new_id):
    pass

def update_student_grade(student_ids, grades, target_id, new_grade):
    pass

def sort_marks(marks):
    pass

def latest_transactions(txns):
    pass
`,
    hints: [
      {
        en: 'Use `for i in range(len(student_ids)): if student_ids[i] == target_id: grades[i] = new_grade; return True`.',
        ar: 'لف على الفهارس `for i in range(len(student_ids)):` ولو طابق عدّل `grades[i]` ورجّع `True`.',
      },
    ],
    tests: [
      {
        name: 'All 4 Operations (#3, #5, #6, #8)',
        description: { en: 'CRM add, student search+update, ascending sort, reverse transactions', ar: 'اختبار العمليات الـ 4' },
        testCode: `assert add_customer([1, 2], 3) == [1, 2, 3]
ids, g = [101, 102, 103], [70, 80, 90]
assert update_student_grade(ids, g, 102, 95) is True and g == [70, 95, 90]
assert update_student_grade(ids, g, 999, 50) is False
assert sort_marks([88, 70, 95, 82]) == [70, 82, 88, 95]
assert latest_transactions(["T1", "T2", "T3"]) == ["T3", "T2", "T1"]`,
      },
    ],
    modelAnswerCode: `def add_customer(ids, new_id):
    ids.append(new_id)
    return ids

def update_student_grade(student_ids, grades, target_id, new_grade):
    for i in range(len(student_ids)):
        if student_ids[i] == target_id:
            grades[i] = new_grade
            return True
    return False

def sort_marks(marks):
    return sorted(marks)

def latest_transactions(txns):
    return txns[::-1]`,
    modelWalkthrough: [
      {
        en: 'Linear search finds `target_id` in `O(n)`, then updates the parallel `grades[i]` slot in `O(1)`.',
        ar: 'البحث الخطي بيجيب موقع الطالب في `O(n)` ثم بيحدث الدرجة في `O(1)`.',
      },
    ],
  },
  {
    id: 'cs-arr-read5',
    moduleId: 'ds-arrays',
    deckSource: 'Arrays · Slide 7',
    sourceKind: 'official',
    title: {
      en: 'Read 5 Integers, Insert Middle & Delete Last',
      ar: 'قراءة 5 أرقام، إدراج رقم في المنتصف، وحذف الأخير',
    },
    scenario: {
      en: 'Slide 7 Exact Case Study: Implement `process_five_numbers()` that reads 5 integers via `input()`, inserts 1 new integer (read via `input()`) in the middle (`index 2`), deletes the last element, and returns the final list.',
      ar: 'حالة شريحة 7 بالنص: اكتب دالة `process_five_numbers()` تقرأ 5 أرقام صحيحة عبر `input()`، وتدرج رقماً جديداً في المنتصف (`index 2`)، ثم تحذف آخر عنصر وترجع القائمة.',
    },
    requirements: [
      {
        en: 'Read 5 integers + 1 new integer via `int(input())`.',
        ar: 'اقرأ 5 أرقام ثم الرقم الجديد عبر `int(input())`.',
      },
      {
        en: 'Insert at `len(nums) // 2` and pop the last element.',
        ar: 'أدرج في `len(nums) // 2` واحذف آخر عنصر بـ `pop()`.',
      },
    ],
    starterCode: `def process_five_numbers():
    nums = []
    # Read 5 integers, insert 1 new int at middle, delete last
    return nums
`,
    hints: [
      {
        en: 'Use `for _ in range(5): nums.append(int(input()))`, then `nums.insert(len(nums) // 2, int(input()))`, then `nums.pop()`.',
        ar: 'اقرأ 5 أرقام بـ `for` ثم `nums.insert(len(nums) // 2, int(input()))` ثم `nums.pop()`.',
      },
    ],
    tests: [
      {
        name: 'Normal Case: [10, 20, 30, 40, 50] + insert 99 -> delete 50',
        description: { en: 'Result must be [10, 20, 99, 30, 40]', ar: 'النتيجة: [10, 20, 99, 30, 40]' },
        mockInputs: ['10', '20', '30', '40', '50', '99'],
        testCode: `assert process_five_numbers() == [10, 20, 99, 30, 40]`,
      },
      {
        name: 'Negative & Zero Values',
        description: { en: 'Mock inputs: -5, 0, 7, 8, 9, 42', ar: 'اختبار أرقام سالبة وصفر' },
        mockInputs: ['-5', '0', '7', '8', '9', '42'],
        testCode: `assert process_five_numbers() == [-5, 0, 42, 7, 8]`,
      },
    ],
    modelAnswerCode: `def process_five_numbers():
    nums = []
    for _ in range(5):
        nums.append(int(input()))
    new_num = int(input())
    nums.insert(len(nums) // 2, new_num)
    nums.pop()
    return nums`,
    modelWalkthrough: [
      {
        en: '`insert(2, new_num)` shifts indices 2..4 right (`O(n)`), then `pop()` removes the last element in `O(1)`.',
        ar: '`insert(2, new_num)` بتعمل إزاحة لليمين ثم `pop()` بتحذف الأخير في `O(1)`.',
      },
    ],
  },

  /* --- DECK 3: SINGLY LINKED LIST (SLIDES 9, 10, 11, 13, 14, 15, 17) --- */
  {
    id: 'cs-sll-playlist',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slide 9',
    sourceKind: 'official',
    title: {
      en: 'Case Study 1: Music Playlist (Insert End / Beginning / Middle)',
      ar: 'حالة 1: قائمة تشغيل الموسيقى (إدراج في النهاية والبداية والمنتصف)',
    },
    scenario: {
      en: 'Slide 9 Exact Case Study: Each song is a node in a Singly Linked List. Support `add_at_end(song)`, `add_at_beginning(song)`, `add_after(target, new_song)`, and `to_list()`.',
      ar: 'حالة شريحة 9 بالنص: كل أغنية هي عقدة في القائمة الأحادية. نفّذ الإضافة في النهاية، والبداية، وبعد أغنية معينة.',
    },
    requirements: [
      {
        en: 'Handle empty playlist on `add_at_end` and missing target on `add_after`.',
        ar: 'عالج القائمة الفاضية وغياب الأغنية الهدف بدون أخطاء.',
      },
    ],
    starterCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class Playlist:
    def __init__(self):
        self.head = None

    def add_at_beginning(self, song):
        pass

    def add_at_end(self, song):
        pass

    def add_after(self, target, new_song):
        pass

    def to_list(self):
        out, curr, seen = [], self.head, set()
        while curr:
            if id(curr) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(curr))
            out.append(curr.data)
            curr = curr.next
        return out
`,
    hints: [
      {
        en: 'In `add_after`, ALWAYS set `new_node.next = curr.next` BEFORE `curr.next = new_node`.',
        ar: 'في `add_after` اربط `new_node.next = curr.next` الأول قبل `curr.next = new_node`.',
      },
    ],
    tests: [
      {
        name: 'Begin + End + Middle Insertion',
        description: { en: 'Builds Song1 -> Song2 -> Song3 -> Song4', ar: 'بناء السلسلة الكاملة' },
        testCode: `pl = Playlist()
pl.add_at_end("Song2")
pl.add_at_beginning("Song1")
pl.add_at_end("Song4")
pl.add_after("Song2", "Song3")
assert pl.to_list() == ["Song1", "Song2", "Song3", "Song4"]`,
      },
      {
        name: 'Edge Case: Missing target & empty list',
        description: { en: 'No AttributeError when target absent', ar: 'بدون خطأ لو الهدف غير موجود' },
        testCode: `pl = Playlist()
pl.add_after("Missing", "X")
assert pl.to_list() == []`,
      },
    ],
    modelAnswerCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class Playlist:
    def __init__(self):
        self.head = None

    def add_at_beginning(self, song):
        new_node = Node(song)
        new_node.next = self.head
        self.head = new_node

    def add_at_end(self, song):
        new_node = Node(song)
        if self.head is None:
            self.head = new_node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = new_node

    def add_after(self, target, new_song):
        curr = self.head
        while curr and curr.data != target:
            curr = curr.next
        if curr is None:
            return
        new_node = Node(new_song)
        new_node.next = curr.next
        curr.next = new_node

    def to_list(self):
        out, curr, seen = [], self.head, set()
        while curr:
            if id(curr) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(curr))
            out.append(curr.data)
            curr = curr.next
        return out`,
    modelWalkthrough: [
      {
        en: 'Preserving `new_node.next` before updating `self.head` or `curr.next` keeps the chain intact.',
        ar: 'ربط `new_node.next` أولاً بيمنع قطع باقي القائمة.',
      },
    ],
  },
  {
    id: 'cs-sll-hospital',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slide 10',
    sourceKind: 'official',
    title: {
      en: 'Case Study 2: Hospital Queue (Critical Patient at Beginning)',
      ar: 'حالة 2: طابور المستشفى (إدراج المريض الحرج في البداية)',
    },
    scenario: {
      en: 'Slide 10 Exact Case Study: Normal patients (`Ahmed`, `Salma`) join the end; critical patient (`Omar`) is inserted at the beginning. Output: `"Omar -> Ahmed -> Salma -> None"`.',
      ar: 'حالة شريحة 10 بالنص: المرضى العاديون في الآخر، والمريض الحرج `Omar` في البداية ليصبح الناتج `"Omar -> Ahmed -> Salma -> None"`.',
    },
    requirements: [
      {
        en: 'Implement `add_normal(name)`, `add_critical(name)`, and `format_queue()`.',
        ar: 'نفّذ `add_normal` و `add_critical` و `format_queue`.',
      },
    ],
    starterCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class HospitalQueue:
    def __init__(self):
        self.head = None

    def add_normal(self, name):
        pass

    def add_critical(self, name):
        pass

    def format_queue(self):
        pass
`,
    hints: [
      {
        en: 'Collect node data in a list `parts`, append `"None"`, and return `" -> ".join(parts)`.',
        ar: 'اجمع الأسماء في قائمة وأضف `"None"` في آخرها ثم ادمجهم بـ `" -> ".join(parts)`.',
      },
    ],
    tests: [
      {
        name: 'Slide 10 Exact Output: Omar -> Ahmed -> Salma -> None',
        description: { en: 'Exact hospital queue scenario', ar: 'مطابق لشريحة 10' },
        testCode: `hq = HospitalQueue()
hq.add_normal("Ahmed")
hq.add_normal("Salma")
hq.add_critical("Omar")
assert hq.format_queue() == "Omar -> Ahmed -> Salma -> None"`,
      },
      {
        name: 'Edge Case: Empty queue',
        description: { en: 'Returns "None"', ar: 'ترجع "None"' },
        testCode: `assert HospitalQueue().format_queue() == "None"`,
      },
    ],
    modelAnswerCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class HospitalQueue:
    def __init__(self):
        self.head = None

    def add_normal(self, name):
        new_node = Node(name)
        if self.head is None:
            self.head = new_node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = new_node

    def add_critical(self, name):
        new_node = Node(name)
        new_node.next = self.head
        self.head = new_node

    def format_queue(self):
        parts, curr = [], self.head
        while curr:
            parts.append(str(curr.data))
            curr = curr.next
        parts.append("None")
        return " -> ".join(parts)`,
    modelWalkthrough: [
      {
        en: 'Critical patients insert at `head` in `O(1)` without shifting any existing patients.',
        ar: 'المريض الحرج يدخل عند `head` في `O(1)` بدون أي إزاحة.',
      },
    ],
  },
  {
    id: 'cs-sll-library',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slide 11',
    sourceKind: 'official',
    title: {
      en: 'Library Book Arrangement (Insert After Category)',
      ar: 'ترتيب كتب المكتبة (إدراج كتاب جديد بعد تصنيف معين)',
    },
    scenario: {
      en: 'Slide 11 Exact Case Study: Books on a shelf are arranged by category in a linked list. Implement `insert_after_category(head, category_book, new_book)` to insert `new_book` right after `category_book` and return `head`.',
      ar: 'حالة شريحة 11 بالنص: الكتب مرتبة على الرف في قائمة مرتبطة؛ اكتب دالة `insert_after_category(head, category_book, new_book)` لإدراج الكتاب الجديد بعد التصنيف المطلوب.',
    },
    requirements: [
      {
        en: 'Return the unchanged `head` if `head is None` or `category_book` is not found.',
        ar: 'رجّع `head` كما هو لو القائمة فاضية أو التصنيف غير موجود.',
      },
    ],
    starterCode: `class BookNode:
    def __init__(self, title, next_node=None):
        self.data = title
        self.next = next_node

def insert_after_category(head, category_book, new_book):
    pass
`,
    hints: [
      {
        en: 'Walk `curr` until `curr.data == category_book`, then `new_node = BookNode(new_book, curr.next); curr.next = new_node`.',
        ar: 'امشِ حتى `curr.data == category_book` ثم أنشئ العقدة الجديدة واربطها بـ `curr.next`.',
      },
    ],
    tests: [
      {
        name: 'Insert "AI Basics" after "Science"',
        description: { en: 'History -> Science -> AI Basics -> Art', ar: 'إدراج كتاب في المنتصف' },
        testCode: `h = BookNode("History", BookNode("Science", BookNode("Art")))
h = insert_after_category(h, "Science", "AI Basics")
out, c = [], h
while c: out.append(c.data); c = c.next
assert out == ["History", "Science", "AI Basics", "Art"]`,
      },
      {
        name: 'Edge Case: Missing category & empty shelf',
        description: { en: 'Does not crash', ar: 'لا يضرب خطأ' },
        testCode: `assert insert_after_category(None, "Science", "AI") is None`,
      },
    ],
    modelAnswerCode: `class BookNode:
    def __init__(self, title, next_node=None):
        self.data = title
        self.next = next_node

def insert_after_category(head, category_book, new_book):
    curr = head
    while curr and curr.data != category_book:
        curr = curr.next
    if curr is not None:
        new_node = BookNode(new_book, curr.next)
        curr.next = new_node
    return head`,
    modelWalkthrough: [
      {
        en: 'Passing `curr.next` directly into `BookNode(new_book, curr.next)` guarantees the trailing shelf stays connected.',
        ar: 'تمرير `curr.next` عند إنشاء العقدة الجديدة يضمن عدم فقدان باقي الكتب.',
      },
    ],
  },
  {
    id: 'cs-sll-course-line',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slide 13',
    sourceKind: 'official',
    title: {
      en: 'University Course Waiting Line (Delete First, Middle 103 & Last)',
      ar: 'طابور تسجيل الكورسات (حذف الأول، والمنتصف 103، والأخير)',
    },
    scenario: {
      en: 'Slide 13 Exact Case Study: Store student IDs in a linked list and implement `delete_first()`, `delete_middle(student_id)` (e.g., `103`), and `delete_last()`.',
      ar: 'حالة شريحة 13 بالنص: طابور تسجيل الكورسات؛ نفّذ حذف أول طالب، وحذف طالب من المنتصف مثل `103`، وحذف آخر طالب.',
    },
    requirements: [
      {
        en: 'Handle empty list and 1-node list safely in all 3 methods.',
        ar: 'عالج القائمة الفاضية وقائمة العقدة الواحدة بأمان في الـ 3 دوال.',
      },
    ],
    starterCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class CourseWaitingLine:
    def __init__(self, ids=None):
        self.head = None
        for sid in (ids or []):
            n = Node(sid)
            if not self.head: self.head = n
            else:
                c = self.head
                while c.next: c = c.next
                c.next = n

    def delete_first(self):
        pass

    def delete_middle(self, student_id):
        pass

    def delete_last(self):
        pass

    def to_list(self):
        out, c, seen = [], self.head, set()
        while c:
            if id(c) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(c))
            out.append(c.data)
            c = c.next
        return out
`,
    hints: [
      {
        en: 'For `delete_last`: if `self.head.next is None`, set `self.head = None`; else loop `while curr.next.next:`.',
        ar: 'في `delete_last`: عالج العقدة الواحدة أولاً، ثم استخدم `while curr.next.next:` للوقوف عند قبل الأخير.',
      },
    ],
    tests: [
      {
        name: 'Slide 13 Exact Flow: Delete first, 103, and last',
        description: { en: '[101, 102, 103, 104, 105] -> [102, 104]', ar: 'مطابق لشريحة 13' },
        testCode: `wl = CourseWaitingLine([101, 102, 103, 104, 105])
wl.delete_first()
wl.delete_middle(103)
wl.delete_last()
assert wl.to_list() == [102, 104]`,
      },
      {
        name: 'Edge Cases: Empty & 1-student line',
        description: { en: 'No AttributeError on 0 or 1 node', ar: 'بدون خطأ في حالة 0 أو 1 عقدة' },
        testCode: `e = CourseWaitingLine()
e.delete_first(); e.delete_middle(103); e.delete_last()
assert e.to_list() == []
one = CourseWaitingLine([101])
one.delete_last()
assert one.to_list() == []`,
      },
    ],
    modelAnswerCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class CourseWaitingLine:
    def __init__(self, ids=None):
        self.head = None
        for sid in (ids or []):
            n = Node(sid)
            if not self.head: self.head = n
            else:
                c = self.head
                while c.next: c = c.next
                c.next = n

    def delete_first(self):
        if self.head:
            self.head = self.head.next

    def delete_middle(self, student_id):
        if not self.head:
            return
        if self.head.data == student_id:
            self.head = self.head.next
            return
        curr = self.head
        while curr.next and curr.next.data != student_id:
            curr = curr.next
        if curr.next:
            curr.next = curr.next.next

    def delete_last(self):
        if not self.head:
            return
        if self.head.next is None:
            self.head = None
            return
        curr = self.head
        while curr.next.next:
            curr = curr.next
        curr.next = None

    def to_list(self):
        out, c, seen = [], self.head, set()
        while c:
            if id(c) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(c))
            out.append(c.data)
            c = c.next
        return out`,
    modelWalkthrough: [
      {
        en: 'Each rule from Slide 13 maps 1-to-1: move `head` (first), find predecessor & bypass (middle), find second-last & set `.next = None` (last).',
        ar: 'كل قاعدة من شريحة 13 مطبقة حرفياً: تحريك `head`، وتخطي المنتصف، وتصفير `next` لقبل الأخير.',
      },
    ],
  },
  {
    id: 'cs-sll-train',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slide 14',
    sourceKind: 'official',
    title: {
      en: 'Train Coaches — Remove Specific Coach (C2)',
      ar: 'عربات القطار — حذف عربة محددة (C2)',
    },
    scenario: {
      en: 'Slide 14 Exact Case Study: Coaches `C1 -> C2 -> C3 -> C4`. Implement `remove_coach(head, coach_id)` to unlink a specific coach (including if it is the head coach `C1`) and return the new `head`.',
      ar: 'حالة شريحة 14 بالنص: عربات القطار `C1 -> C2 -> C3 -> C4`. اكتب دالة `remove_coach(head, coach_id)` لحذف عربة معينة وإرجاع `head` الجديد.',
    },
    requirements: [
      {
        en: 'Removing `C2` yields `C1 -> C3 -> C4`.',
        ar: 'حذف `C2` ينتج `C1 -> C3 -> C4`.',
      },
    ],
    starterCode: `class Coach:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node

def remove_coach(head, coach_id):
    pass
`,
    hints: [
      {
        en: 'If `head.data == coach_id`, return `head.next`. Otherwise stop `curr` right before `coach_id` and set `curr.next = curr.next.next`.',
        ar: 'لو الهدف هو `head` رجّع `head.next`، غير كده اقف قبله واعمل `curr.next = curr.next.next`.',
      },
    ],
    tests: [
      {
        name: 'Slide 14: Remove C2 from C1->C2->C3->C4',
        description: { en: 'Exact Slide 14 result', ar: 'مطابق لشريحة 14' },
        testCode: `t = Coach("C1", Coach("C2", Coach("C3", Coach("C4"))))
t = remove_coach(t, "C2")
out, c = [], t
while c: out.append(c.data); c = c.next
assert out == ["C1", "C3", "C4"]`,
      },
      {
        name: 'Edge Case: Remove Head Coach C1',
        description: { en: 'Returns C2 as new head', ar: 'حذف أول عربة' },
        testCode: `t = Coach("C1", Coach("C2"))
t = remove_coach(t, "C1")
assert t.data == "C2" and t.next is None`,
      },
    ],
    modelAnswerCode: `class Coach:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node

def remove_coach(head, coach_id):
    if head is None:
        return None
    if head.data == coach_id:
        return head.next
    curr = head
    while curr.next and curr.next.data != coach_id:
        curr = curr.next
    if curr.next:
        curr.next = curr.next.next
    return head`,
    modelWalkthrough: [
      {
        en: 'Returning `head` lets the caller update their head pointer cleanly when `C1` itself is deleted.',
        ar: 'إرجاع `head` بيضمن تحديث بداية القطار لو أول عربة `C1` هي اللي اتحذفت.',
      },
    ],
  },
  {
    id: 'cs-sll-attendance-orders',
    moduleId: 'ds-sll',
    deckSource: 'Linked List · Slides 15 & 17',
    sourceKind: 'official',
    title: {
      en: 'Attendance Traverse & Order Tracking Search (ORD102)',
      ar: 'كشف الحضور (المرور) وتتبع الطلبات (البحث عن ORD102)',
    },
    scenario: {
      en: 'Slides 15 & 17 Exact Case Studies: Implement `traverse(head)` for the Attendance List (`Ali -> Sara -> Mina`) and `search_order(head, order_id)` for Order Tracking (`ORD101 -> ORD102 -> ORD103`), returning 1-based position or `-1`.',
      ar: 'حالات شرائح 15 و 17 بالنص: المرور على كشف الحضور (`Ali -> Sara -> Mina`) والبحث عن الطلب `ORD102` بترقيم يبدأ من 1 أو `-1`.',
    },
    requirements: [
      {
        en: '`search_order(orders, "ORD102")` returns `2`; missing order returns `-1`.',
        ar: 'البحث عن `"ORD102"` يرجّع `2`؛ وغير الموجود يرجّع `-1`.',
      },
    ],
    starterCode: `class Node:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node

def traverse(head):
    pass

def search_order(head, order_id):
    pass
`,
    hints: [
      {
        en: 'Start `pos = 1` and advance `curr = curr.next` each step.',
        ar: 'ابدأ `pos = 1` وحرّك `curr = curr.next` في كل خطوة.',
      },
    ],
    tests: [
      {
        name: 'Slides 15 & 17 Exact Scenarios',
        description: { en: 'Attendance list & ORD102 at pos 2', ar: 'مطابق لشرائح 15 و 17' },
        testCode: `att = Node("Ali", Node("Sara", Node("Mina")))
assert traverse(att) == ["Ali", "Sara", "Mina"]
orders = Node("ORD101", Node("ORD102", Node("ORD103")))
assert search_order(orders, "ORD102") == 2
assert search_order(orders, "ORD999") == -1
assert traverse(None) == [] and search_order(None, "ORD101") == -1`,
      },
    ],
    modelAnswerCode: `class Node:
    def __init__(self, data, next_node=None):
        self.data = data
        self.next = next_node

def traverse(head):
    out, curr = [], head
    while curr:
        out.append(curr.data)
        curr = curr.next
    return out

def search_order(head, order_id):
    curr, pos = head, 1
    while curr:
        if curr.data == order_id:
            return pos
        curr = curr.next
        pos += 1
    return -1`,
    modelWalkthrough: [
      {
        en: 'Sequential traversal visits each node once in `O(n)` time.',
        ar: 'المرور التسلسلي يزور كل عقدة مرة واحدة في زمن `O(n)`.',
      },
    ],
  },

  /* --- DECK 4: DOUBLY LINKED LIST (SLIDES 5, 7, 9, 11, 13, 15, 16, 18) --- */
  {
    id: 'cs-dll-urgent-bank-oop',
    moduleId: 'ds-dll',
    deckSource: 'DLL · Slides 5 & 9 (OOP)',
    sourceKind: 'official',
    title: {
      en: 'Urgent Patients & Bank Queue (DLL OOP: insert_at_begin / delete_at_begin)',
      ar: 'المرضى الحرجون وطابور البنك (DLL بأسلوب الكلاس)',
    },
    scenario: {
      en: 'DLL Slides 5 & 9 Exact OOP Style: Implement `insert_at_begin(self, data)` (Urgent Patients entering front) and `delete_at_begin(self)` (Bank Queue serving first customer, handling empty, 1-node, and multi-node cases).',
      ar: 'حالات شرائح 5 و 9 من DLL بأسلوب الكلاس بالنص: دخول مريض حرج في البداية `insert_at_begin` وخدمة أول عميل في البنك `delete_at_begin`.',
    },
    requirements: [
      {
        en: 'Mirror exact Slide 5 & 9 OOP attributes: `Node(data)` with `.prev` and `.next`, and `self.head`.',
        ar: 'استخدم نفس خصائص السلايدز: `Node(data)` مع `.prev` و `.next` و `self.head`.',
      },
      {
        en: 'When deleting from a multi-node DLL, set `self.head.prev = None`.',
        ar: 'عند الحذف من قائمة بها أكثر من عقدة، صفّر `self.head.prev = None`.',
      },
    ],
    starterCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert_at_begin(self, data):
        pass

    def delete_at_begin(self):
        pass

    def to_list(self):
        out, c, seen = [], self.head, set()
        while c:
            if id(c) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(c))
            out.append(c.data)
            c = c.next
        return out
`,
    hints: [
      {
        en: 'In `delete_at_begin`: check `self.head is None`, `elif self.head.next is None: self.head = None`, `else: self.head = self.head.next; self.head.prev = None`.',
        ar: 'في `delete_at_begin`: عالج الفاضية ثم العقدة الواحدة ثم `self.head = self.head.next; self.head.prev = None`.',
      },
    ],
    tests: [
      {
        name: 'Slides 5 & 9: Urgent Patients + Bank Serve',
        description: { en: 'Verifies prev/next pointers and edge cases', ar: 'اختبار المؤشرات والحالات الطرفية' },
        testCode: `dll = DoublyLinkedList()
dll.insert_at_begin("Patient1")
dll.insert_at_begin("UrgentA")
assert dll.to_list() == ["UrgentA", "Patient1"]
assert dll.head.prev is None and dll.head.next.prev is dll.head
dll.delete_at_begin()
assert dll.to_list() == ["Patient1"] and dll.head.prev is None
dll.delete_at_begin()
assert dll.head is None
dll.delete_at_begin()  # empty safe`,
      },
    ],
    modelAnswerCode: `class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert_at_begin(self, data):
        new_node = Node(data)
        if self.head is None:
            self.head = new_node
        else:
            self.head.prev = new_node
            new_node.next = self.head
            self.head = new_node

    def delete_at_begin(self):
        if self.head is None:
            return
        elif self.head.next is None:
            self.head = None
        else:
            self.head = self.head.next
            self.head.prev = None

    def to_list(self):
        out, c, seen = [], self.head, set()
        while c:
            if id(c) in seen:
                raise RuntimeError("Cycle / infinite loop detected in linked list!")
            seen.add(id(c))
            out.append(c.data)
            c = c.next
        return out`,
    modelWalkthrough: [
      {
        en: 'Mirrors exact Slide 5 (`insert_at_begin`) and Slide 9 (`delete_at_begin`) code from the instructor’s screenshots.',
        ar: 'مطابق حرفياً لكود شريحتي 5 و 9 الموجود في صور السلايدز.',
      },
    ],
  },
  {
    id: 'cs-dll-bus-train-music',
    moduleId: 'ds-dll',
    deckSource: 'DLL · Slides 7, 11, 13, 15, 16',
    sourceKind: 'official',
    title: {
      en: 'Bus, Train Carriage, Attendance, Music & Printer Job (Full Dict DLL)',
      ar: 'الأتوبيس، عربة القطار، الحضور، الموسيقى، ومدير الطابعة (DLL كامل بأسلوب القاموس)',
    },
    scenario: {
      en: 'DLL Slides 7, 11, 13, 15 & 16 Exact Dict Style: Implement `push_front`, `push_back` (Bus), `pop_front`, `pop_back` (Train Carriage), `forward_list` (Attendance), and `backward_list` (Music Player reverse) to run the Slide 16 Printer Job sequence.',
      ar: 'حالات شرائح 7 و 11 و 13 و 15 و 16 بأسلوب القاموس: نفّذ كل عمليات DLL لتشغيل سيناريو مدير مهام الطابعة (شريحة 16) بالكامل.',
    },
    requirements: [
      {
        en: 'Use dict-style nodes `{"data": val, "prev": None, "next": None}` with `global head, tail`.',
        ar: 'استخدم عقد القاموس مع `global head, tail` كما في السلايدز.',
      },
    ],
    starterCode: `head = None
tail = None

def node(value):
    return {"data": value, "prev": None, "next": None}

def push_front(value):
    global head, tail
    pass

def push_back(value):
    global head, tail
    pass

def pop_front():
    global head, tail
    pass

def pop_back():
    global head, tail
    pass

def forward_list():
    out, temp, seen = [], head, set()
    while temp:
        if id(temp) in seen:
            raise RuntimeError("Cycle / infinite loop detected in forward traversal!")
        seen.add(id(temp))
        out.append(temp["data"])
        temp = temp["next"]
    return out

def backward_list():
    out, temp, seen = [], tail, set()
    while temp:
        if id(temp) in seen:
            raise RuntimeError("Cycle / infinite loop detected in backward traversal!")
        seen.add(id(temp))
        out.append(temp["data"])
        temp = temp["prev"]
    return out
`,
    hints: [
      {
        en: 'In `pop_back`: `if head == tail: head = tail = None`, else `tail = tail["prev"]; tail["next"] = None`.',
        ar: 'في `pop_back`: عالج العقدة الواحدة `head == tail` ثم `tail = tail["prev"]; tail["next"] = None`.',
      },
    ],
    tests: [
      {
        name: 'Slide 16 Exact Printer Job Flow',
        description: { en: 'Job1, Job2, UrgentA, UrgentB -> pop_front -> pop_back', ar: 'تسلسل شريحة 16 بالنص' },
        testCode: `head = tail = None
push_back("Job1"); push_back("Job2")
push_front("UrgentA"); push_front("UrgentB")
assert forward_list() == ["UrgentB", "UrgentA", "Job1", "Job2"]
pop_front(); pop_back()
assert forward_list() == ["UrgentA", "Job1"]
assert backward_list() == ["Job1", "UrgentA"]`,
      },
      {
        name: 'Edge Case: Empty & 1-node pop',
        description: { en: 'Resets both head and tail to None', ar: 'تصفير head و tail عند التفريغ' },
        testCode: `head = tail = None
push_front("Only"); pop_back()
assert head is None and tail is None
pop_front(); pop_back()`,
      },
    ],
    modelAnswerCode: `head = None
tail = None

def node(value):
    return {"data": value, "prev": None, "next": None}

def push_front(value):
    global head, tail
    new_node = node(value)
    if head is None:
        head = tail = new_node
    else:
        new_node["next"] = head
        head["prev"] = new_node
        head = new_node

def push_back(value):
    global head, tail
    new_node = node(value)
    if tail is None:
        head = tail = new_node
    else:
        tail["next"] = new_node
        new_node["prev"] = tail
        tail = new_node

def pop_front():
    global head, tail
    if head is None:
        return
    if head == tail:
        head = tail = None
    else:
        head = head["next"]
        head["prev"] = None

def pop_back():
    global head, tail
    if tail is None:
        return
    if head == tail:
        head = tail = None
    else:
        tail = tail["prev"]
        tail["next"] = None

def forward_list():
    out, temp, seen = [], head, set()
    while temp:
        if id(temp) in seen:
            raise RuntimeError("Cycle / infinite loop detected in forward traversal!")
        seen.add(id(temp))
        out.append(temp["data"])
        temp = temp["next"]
    return out

def backward_list():
    out, temp, seen = [], tail, set()
    while temp:
        if id(temp) in seen:
            raise RuntimeError("Cycle / infinite loop detected in backward traversal!")
        seen.add(id(temp))
        out.append(temp["data"])
        temp = temp["prev"]
    return out`,
    modelWalkthrough: [
      {
        en: 'All 4 end operations run in `O(1)` because both `head` and `tail` are tracked.',
        ar: 'كل عمليات الإضافة والحذف من الطرفين بتتنفذ في `O(1)`.',
      },
    ],
  },
  {
    id: 'cs-dll-warehouse',
    moduleId: 'ds-dll',
    deckSource: 'DLL · Slide 18',
    sourceKind: 'official',
    title: {
      en: 'Warehouse Product Search (DLL 1-Based Position)',
      ar: 'البحث عن منتجات المخزن في القائمة المزدوجة',
    },
    scenario: {
      en: 'Slide 18 Exact Case Study: Warehouse DLL `Laptop <-> Boxes <-> Cables <-> Router`. Implement `search(value)` returning the **1-based position** or `-1`.',
      ar: 'حالة شريحة 18 بالنص: مخزن به `Laptop <-> Boxes <-> Cables <-> Router`. اكتب دالة `search(value)` لترجع الموقع بدءاً من 1 أو `-1`.',
    },
    requirements: [
      {
        en: 'Traverse from `head` using `temp["data"]` and `temp["next"]`.',
        ar: 'امشِ من `head` باستخدام `temp["data"]` و `temp["next"]`.',
      },
    ],
    starterCode: `head = None
tail = None

def push_back(value):
    global head, tail
    n = {"data": value, "prev": None, "next": None}
    if tail is None: head = tail = n
    else: tail["next"] = n; n["prev"] = tail; tail = n

def search(value):
    pass
`,
    hints: [
      {
        en: 'Start `position = 1` and return `-1` if the loop finishes without a match.',
        ar: 'ابدأ `position = 1` ورجّع `-1` لو خلصت الحلقة بدون تطابق.',
      },
    ],
    tests: [
      {
        name: 'Slide 18 Exact Warehouse List',
        description: { en: 'Cables -> 3, Laptop -> 1, Printer -> -1', ar: 'اختبار شريحة 18' },
        testCode: `head = tail = None
for item in ["Laptop", "Boxes", "Cables", "Router"]:
    push_back(item)
assert search("Laptop") == 1 and search("Cables") == 3 and search("Printer") == -1
head = tail = None
assert search("Laptop") == -1`,
      },
    ],
    modelAnswerCode: `head = None
tail = None

def push_back(value):
    global head, tail
    n = {"data": value, "prev": None, "next": None}
    if tail is None: head = tail = n
    else: tail["next"] = n; n["prev"] = tail; tail = n

def search(value):
    temp = head
    position = 1
    while temp:
        if temp["data"] == value:
            return position
        temp = temp["next"]
        position += 1
    return -1`,
    modelWalkthrough: [
      {
        en: 'Matches Slide 18 line for line (`position = 1`, returns `-1` when absent).',
        ar: 'مطابق سطراً بسطر لكود شريحة 18.',
      },
    ],
  },

  /* =========================================================================
     EXTRA EXAM-STYLE PRACTICE CASE STUDIES (3 MAX — SAME LEVEL & PATTERN)
     ========================================================================= */
  {
    id: 'cs-extra-array-curve',
    moduleId: 'ds-arrays',
    deckSource: 'Extra Practice · Arrays',
    sourceKind: 'extra',
    title: {
      en: 'Exam Score Filter, Bonus Curve & Top Leaderboard',
      ar: 'تصفية درجات الامتحان، إضافة درجات الرأفة، وترتيب الأوائل',
    },
    scenario: {
      en: 'Exam-Style Extra #1 (same level as Arrays Slides 6–7): Write two functions: (1) `prepare_scores(scores, makeup_score)` that filters out negative scores, adds `+5` capped at `100`, and inserts `makeup_score` in the middle (`len // 2`) WITHOUT sorting yet; and (2) `process_scores(scores, makeup_score)` that calls `prepare_scores` and returns the final list sorted **descending**.',
      ar: 'تدريب إضافي #1 (بنفس مستوى شرائح 6–7): اكتب دالتين: (1) `prepare_scores(scores, makeup_score)` تحذف الدرجات السالبة، وتضيف `+5` بحد أقصى `100`، وتدرج `makeup_score` في المنتصف (`len // 2`) قبل الترتيب؛ و(2) `process_scores(scores, makeup_score)` تستدعيها وترجع القائمة مرتبة **تنازلياً**.',
    },
    requirements: [
      {
        en: '`prepare_scores(scores, makeup_score)`: keep `s >= 0`, curve via `min(s + 5, 100)`, then insert `makeup_score` at `len(clean) // 2` and return `clean`.',
        ar: '`prepare_scores(scores, makeup_score)`: احتفظ بـ `s >= 0`، أضف `+5` بحد أقصى `100`، ثم أدرج `makeup_score` عند `len(clean) // 2` وارجع القائمة.',
      },
      {
        en: '`process_scores(scores, makeup_score)`: return `sorted(prepare_scores(scores, makeup_score), reverse=True)`.',
        ar: '`process_scores(scores, makeup_score)`: ارجع `sorted(prepare_scores(scores, makeup_score), reverse=True)`.',
      },
    ],
    starterCode: `def prepare_scores(scores, makeup_score):
    pass

def process_scores(scores, makeup_score):
    pass
`,
    hints: [
      {
        en: 'In `prepare_scores`: build `clean = [min(s + 5, 100) for s in scores if s >= 0]`, then `clean.insert(len(clean) // 2, makeup_score)` and `return clean`.',
        ar: 'في `prepare_scores`: اعمل `clean = [min(s + 5, 100) for s in scores if s >= 0]` ثم `clean.insert(len(clean) // 2, makeup_score)` وارجعها.',
      },
    ],
    tests: [
      {
        name: 'Middle Insertion Verified Before Sorting',
        description: { en: 'prepare_scores([-10, 70, 98, 85], 80) == [75, 80, 100, 90]', ar: 'التأكد من إدراج الدرجة في المنتصف قبل الترتيب' },
        testCode: `assert prepare_scores([-10, 70, 98, 85], 80) == [75, 80, 100, 90]`,
      },
      {
        name: 'Final Descending Leaderboard',
        description: { en: '[-10, 70, 98, 85] + makeup 80 -> [100, 90, 80, 75]', ar: 'اختبار الترتيب التنازلي النهائي' },
        testCode: `assert process_scores([-10, 70, 98, 85], 80) == [100, 90, 80, 75]`,
      },
      {
        name: 'Edge Case: All scores invalid/empty',
        description: { en: 'Both prepare_scores and process_scores return [makeup_score]', ar: 'يرجع [makeup_score] لو القائمة فاضية بعد الفلترة' },
        testCode: `assert prepare_scores([-5, -1], 60) == [60]\nassert process_scores([-5, -1], 60) == [60]`,
      },
    ],
    modelAnswerCode: `def prepare_scores(scores, makeup_score):
    clean = [min(s + 5, 100) for s in scores if s >= 0]
    clean.insert(len(clean) // 2, makeup_score)
    return clean

def process_scores(scores, makeup_score):
    return sorted(prepare_scores(scores, makeup_score), reverse=True)`,
    modelWalkthrough: [
      {
        en: 'Separating `prepare_scores` verifies that `makeup_score` was truly inserted at `len // 2` (using `.append()` would fail the placement test), before `process_scores` sorts descending.',
        ar: 'فصل `prepare_scores` يتأكد إن `makeup_score` اتحط فعلاً في المنتصف `len // 2` (لو استخدمت `.append()` الاختبار الأول هيفشل)، وبعدها `process_scores` بترتّب تنازلياً.',
      },
    ],
  },
  {
    id: 'cs-extra-sll-tabs',
    moduleId: 'ds-sll',
    deckSource: 'Extra Practice · SLL',
    sourceKind: 'extra',
    title: {
      en: 'Browser Tabs Manager (Pin Front, Open End, Close Tab & Find)',
      ar: 'مدير تبويبات المتصفح (تثبيت في الأول، فتح في الآخر، إغلاق وبحث)',
    },
    scenario: {
      en: 'Exam-Style Extra #2 (same level as SLL Slides 9–17): Build `TabManager` (Singly Linked List) with `open_tab(url)` (insert at end), `pin_tab(url)` (insert at beginning), `close_tab(url)` (delete specific node), and `find_tab(url)` (return 1-based position or `-1`).',
      ar: 'تدريب إضافي #2 (بنفس مستوى شرائح SLL): اعمل كلاس `TabManager` يدعم فتح تبويب في الآخر، وتثبيت تبويب في الأول، وإغلاق تبويب محدد، والبحث عن موقع تبويب بدءاً من 1.',
    },
    requirements: [
      {
        en: 'Handle closing head tab, middle tab, missing tab, and empty tab list safely.',
        ar: 'عالج إغلاق أول تبويب أو الأوسط أو غير الموجود بدون أخطاء.',
      },
    ],
    starterCode: `class TabNode:
    def __init__(self, url):
        self.data = url
        self.next = None

class TabManager:
    def __init__(self):
        self.head = None

    def open_tab(self, url):
        pass

    def pin_tab(self, url):
        pass

    def close_tab(self, url):
        pass

    def find_tab(self, url):
        pass
`,
    hints: [
      {
        en: 'Reuse the exact SLL patterns: `pin_tab` = insert at beginning, `open_tab` = insert at end, `close_tab` = delete specific node, `find_tab` = 1-based search.',
        ar: 'نفس دوال SLL بالظبط: `pin_tab` إدراج في البداية، `open_tab` في النهاية، `close_tab` حذف عقدة، `find_tab` بحث من 1.',
      },
    ],
    tests: [
      {
        name: 'Full Browser Tab Lifecycle',
        description: { en: 'Open, pin, close middle, find remaining & missing', ar: 'اختبار دورة حياة التبويبات' },
        testCode: `tm = TabManager()
tm.open_tab("docs.python.org")
tm.open_tab("github.com")
tm.pin_tab("portal.hnu.edu")
assert tm.find_tab("portal.hnu.edu") == 1
assert tm.find_tab("github.com") == 3
tm.close_tab("docs.python.org")
assert tm.find_tab("github.com") == 2
assert tm.find_tab("docs.python.org") == -1`,
      },
      {
        name: 'Edge Case: Close head & empty',
        description: { en: 'Safe on empty and head removal', ar: 'آمن عند الفاضي وحذف الأول' },
        testCode: `tm = TabManager()
tm.close_tab("x")
tm.pin_tab("only")
tm.close_tab("only")
assert tm.find_tab("only") == -1`,
      },
    ],
    modelAnswerCode: `class TabNode:
    def __init__(self, url):
        self.data = url
        self.next = None

class TabManager:
    def __init__(self):
        self.head = None

    def open_tab(self, url):
        n = TabNode(url)
        if not self.head:
            self.head = n
            return
        c = self.head
        while c.next:
            c = c.next
        c.next = n

    def pin_tab(self, url):
        n = TabNode(url)
        n.next = self.head
        self.head = n

    def close_tab(self, url):
        if not self.head:
            return
        if self.head.data == url:
            self.head = self.head.next
            return
        c = self.head
        while c.next and c.next.data != url:
            c = c.next
        if c.next:
            c.next = c.next.next

    def find_tab(self, url):
        c, pos = self.head, 1
        while c:
            if c.data == url:
                return pos
            c = c.next
            pos += 1
        return -1`,
    modelWalkthrough: [
      {
        en: 'Tests all 4 core SLL operations in a realistic exam scenario.',
        ar: 'يختبر العمليات الأربع الأساسية لـ SLL في سيناريو امتحان عملي.',
      },
    ],
  },
  {
    id: 'cs-extra-dll-undo',
    moduleId: 'ds-dll',
    deckSource: 'Extra Practice · DLL',
    sourceKind: 'extra',
    title: {
      en: 'Text Editor Action History (Dict DLL: Record, Undo, Reverse & Search)',
      ar: 'سجل أوامر محرر النصوص (DLL بأسلوب القاموس: تسجيل، تراجع، عكس، وبحث)',
    },
    scenario: {
      en: 'Exam-Style Extra #3 (exact Deck 4 dict style): Implement `record_action(action)` (`push_back`), `undo_last()` (`pop_back`), `find_action(action)` (1-based search or `-1`), and `recent_first()` (backward traversal from `tail`).',
      ar: 'تدريب إضافي #3 (بنفس أسلوب القاموس في DLL): نفّذ تسجيل أمر `record_action`، التراجع عن آخر أمر `undo_last`، البحث بترقيم يبدأ من 1، وعرض الأوامر من الأحدث للأقدم.',
    },
    requirements: [
      {
        en: 'Use `global head, tail` and dict nodes `{"data": ..., "prev": None, "next": None}`.',
        ar: 'استخدم `global head, tail` وعقد القاموس كما في محاضرة DLL.',
      },
    ],
    starterCode: `head = None
tail = None

def record_action(action):
    global head, tail
    pass

def undo_last():
    global head, tail
    pass

def find_action(action):
    pass

def recent_first():
    pass
`,
    hints: [
      {
        en: 'Remember to set `tail["next"] = None` in `undo_last()` when more than 1 node exists, and `head = tail = None` when `head == tail`.',
        ar: 'لا تنسَ تصفير `tail["next"] = None` عند التراجع، وتصفير `head = tail = None` لو فيها عنصر واحد.',
      },
    ],
    tests: [
      {
        name: 'Record, Undo, Search & Backward Display',
        description: { en: 'Checks O(1) undo and backward traversal', ar: 'اختبار التراجع والمرور العكسي والبحث' },
        testCode: `head = tail = None
record_action("Type A")
record_action("Bold")
record_action("Delete")
undo_last()
assert recent_first() == ["Bold", "Type A"]
assert find_action("Bold") == 2 and find_action("Delete") == -1`,
      },
      {
        name: 'Edge Case: Undo until empty',
        description: { en: 'Both head and tail become None', ar: 'تفريغ كامل بدون خطأ' },
        testCode: `head = tail = None
record_action("Init"); undo_last(); undo_last()
assert head is None and tail is None and recent_first() == []`,
      },
    ],
    modelAnswerCode: `head = None
tail = None

def record_action(action):
    global head, tail
    n = {"data": action, "prev": None, "next": None}
    if tail is None:
        head = tail = n
    else:
        tail["next"] = n
        n["prev"] = tail
        tail = n

def undo_last():
    global head, tail
    if tail is None:
        return
    if head == tail:
        head = tail = None
    else:
        tail = tail["prev"]
        tail["next"] = None

def find_action(action):
    temp, pos = head, 1
    while temp:
        if temp["data"] == action:
            return pos
        temp = temp["next"]
        pos += 1
    return -1

def recent_first():
    out, temp = [], tail
    while temp:
        out.append(temp["data"])
        temp = temp["prev"]
    return out`,
    modelWalkthrough: [
      {
        en: 'Combines `push_back`, `pop_back`, `display_from_tail`, and `search` in the exact Deck 4 dict style.',
        ar: 'يجمع `push_back` و `pop_back` و `display_from_tail` و `search` بنفس أسلوب القاموس في المحاضرة الرابعة.',
      },
    ],
  },
];

const ENRICHED_BASE: CaseStudy[] = BASE_TRACK1_CASE_STUDIES.map((cs) => ({
  ...cs,
  guide: cs.guide ?? TRACK1_CASE_STUDY_GUIDES[cs.id],
}));

const OFFICIAL_NEW = TRACK1_NEW_CASE_STUDIES.filter((cs) => cs.sourceKind === 'official');
const EXTRA_NEW = TRACK1_NEW_CASE_STUDIES.filter((cs) => cs.sourceKind === 'extra');

export const TRACK1_CASE_STUDIES: CaseStudy[] = [
  ...ENRICHED_BASE.filter((cs) => cs.sourceKind === 'official'),
  ...OFFICIAL_NEW,
  ...ENRICHED_BASE.filter((cs) => cs.sourceKind === 'extra'),
  ...EXTRA_NEW,
];
