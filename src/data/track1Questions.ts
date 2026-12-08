import { PracticeQuestion } from '../types';

export const TRACK1_QUESTIONS: PracticeQuestion[] = [
  {
    id: 't1-q1',
    track: 'python-ds',
    moduleId: 'ds-sll',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'A student wrote `insert_at_beginning` for the Hospital Queue (Omar before Ahmed -> Salma). What happens when this code runs?',
      ar: 'طالب كتب دالة `insert_at_beginning` لطابور المستشفى (عشان يدخل Omar قبل Ahmed -> Salma). إيه اللي هيحصل لما الكود ده يشتغل؟',
    },
    codeSnippet: `def insert_at_beginning(self, data):
    new_node = Node(data)
    self.head = new_node
    new_node.next = self.head`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: 'Works normally: Omar -> Ahmed -> Salma -> None',
        whyWrong: {
          en: '`self.head` was overwritten BEFORE saving the old head, so Ahmed and Salma are completely lost!',
          ar: 'المؤشر `self.head` اتغيّر قبل ما نحفظ العقدة القديمة، فـ Ahmed و Salma ضاعوا تماماً!',
        },
      },
      {
        id: 'b',
        label: 'Loses Ahmed & Salma AND creates an infinite self-loop (`Omar -> Omar -> ...`)',
      },
      {
        id: 'c',
        label: 'Raises `AttributeError: NoneType has no attribute next`',
        whyWrong: {
          en: '`new_node` is a valid `Node` object, so accessing `.next` does not raise an error — it silently points to itself!',
          ar: '`new_node` كائن سليم مش `None`، فمفيش Error هيطلع — لكنه هيعمل حلقة لا نهائية على نفسه!',
        },
      },
      {
        id: 'd',
        label: 'Inserts Omar at the end instead of the beginning',
        whyWrong: {
          en: 'No traversal happens here; `self.head` immediately becomes `new_node`.',
          ar: 'مفيش أي مرور على القائمة هنا؛ `self.head` اتغيّر فوراً لـ `new_node`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Trace line 3 (`self.head = new_node`) first — what does `self.head` point to by the time line 4 executes?',
      ar: 'تتبع السطر 3 الأول (`self.head = new_node`) — لما نوصل للسطر 4، `self.head` بيكون بيشاور على إيه؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Pointer rewiring order in Linked Lists: ALWAYS preserve the link to the existing chain (`new_node.next = self.head`) BEFORE overwriting `self.head`.',
        ar: 'ترتيب تعديل المؤشرات في القائمة المرتبطة: لازم دايماً تربط `new_node.next = self.head` الأول قبل ما تغير `self.head`.',
      },
      walkthrough: [
        {
          en: 'Line 3 sets `self.head = new_node` (`Omar`). The only reference to `Ahmed -> Salma` is now gone!',
          ar: 'السطر 3 بيخلي `self.head` يشاور على `Omar`، وبكده فقدنا المرجع الوحيد لـ `Ahmed -> Salma`.',
        },
        {
          en: 'Line 4 executes `new_node.next = self.head`, which means `Omar.next = Omar` — an infinite self-loop!',
          ar: 'السطر 4 بينفذ `new_node.next = self.head` يعني `Omar.next = Omar` — حلقة لا نهائية عند أي طباعة!',
        },
      ],
      takeaway: {
        en: 'Swap lines 3 and 4: `new_node.next = self.head` MUST come first.',
        ar: 'بدّل السطرين 3 و 4: اربط `new_node.next` الأول دايماً.',
      },
    },
  },
  {
    id: 't1-q2',
    track: 'python-ds',
    moduleId: 'ds-dll',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In `pop_back()` on a DLL containing `UrgentA <-> Job1 <-> Job2`, the student forgot the last line (`tail["next"] = None`). What will `display_from_head()` vs `display_from_tail()` print?',
      ar: 'في دالة `pop_back()` على قائمة `UrgentA <-> Job1 <-> Job2`، الطالب نسي آخر سطر (`tail["next"] = None`). إيه اللي هتطبعه `display_from_head()` مقابل `display_from_tail()`؟',
    },
    codeSnippet: `def pop_back():
    global head, tail
    if tail is None: return
    if head == tail: head = tail = None
    else:
        tail = tail["prev"]
        # MISSING: tail["next"] = None`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: 'Forward: `UrgentA, Job1, Job2` | Backward: `Job1, UrgentA`',
      },
      {
        id: 'b',
        label: 'Forward: `UrgentA, Job1` | Backward: `Job2, Job1, UrgentA`',
        whyWrong: {
          en: '`tail` WAS moved back to `Job1`, so backward traversal starts at `Job1`, not `Job2`!',
          ar: 'الـ `tail` اتحرك فعلاً لـ `Job1`، فالطباعة العكسية هتبدأ من `Job1` مش `Job2`!',
        },
      },
      {
        id: 'c',
        label: 'Both print `UrgentA, Job1` correctly',
        whyWrong: {
          en: '`Job1["next"]` still points to `Job2`, so forward traversal keeps walking right into `Job2`!',
          ar: 'مؤشر `Job1["next"]` لسه بيشاور على `Job2`، فالطباعة الأمامية هتكمل لحد `Job2`!',
        },
      },
      {
        id: 'd',
        label: 'Raises `KeyError` on `tail["prev"]`',
        whyWrong: {
          en: 'All nodes have `"prev"` and `"next"` keys; no `KeyError` occurs.',
          ar: 'كل العقد فيها مفاتيح `"prev"` و `"next"` فمفيش `KeyError`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Which pointer does `display_from_head()` follow (`next`), and which node does `display_from_tail()` start from (`tail`)?',
      ar: 'الطباعة للأمام بتتبع أي مؤشر (`next`)؟ والطباعة للخلف بتبدأ منين (`tail`)؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Moving `tail` backward updates backward traversal, but does NOT sever the forward `next` link from the new tail to the old tail.',
        ar: 'ترجيع `tail` لورا بيحدث الطباعة العكسية، لكنه مش بيقطع رابط `next` الأمامي بين الـ `tail` الجديد والقديم.',
      },
      walkthrough: [
        {
          en: '`tail` now points to `Job1`, so `display_from_tail()` prints `Job1` then `UrgentA` (correct).',
          ar: '`tail` بقى عند `Job1`، فـ `display_from_tail()` بتطبع `Job1` ثم `UrgentA`.',
        },
        {
          en: 'However, `Job1["next"]` still points to `Job2`, so `display_from_head()` prints `UrgentA`, `Job1`, AND the "deleted" `Job2`!',
          ar: 'لكن `Job1["next"]` لسه بيشاور على `Job2`، فـ `display_from_head()` هتطبع `Job2` كأنها متمسحتش!',
        },
      ],
      takeaway: {
        en: 'Always sever the dangling pointer: `tail["next"] = None` in `pop_back()`, and `head["prev"] = None` in `pop_front()`.',
        ar: 'دايماً اقطع المؤشر الزيادة: `tail["next"] = None` في `pop_back()` و `head["prev"] = None` في `pop_front()`.',
      },
    },
  },
  {
    id: 't1-q3',
    track: 'python-ds',
    moduleId: 'ds-arrays',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Trace the Slide 7 Array case study code below. What is the exact final printed list?',
      ar: 'تتبع كود حالة شريحة 7 للمصفوفات. إيه القائمة النهائية اللي هتتطبع بالظبط؟',
    },
    codeSnippet: `nums = [10, 20, 30, 40, 50]
nums.insert(len(nums) // 2, 99)
nums.pop()
print(nums)`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: '`[10, 20, 99, 30, 40]`',
      },
      {
        id: 'b',
        label: '`[10, 20, 30, 99, 40]`',
        whyWrong: {
          en: '`len(nums) // 2` is `5 // 2 == 2`, so `99` is inserted BEFORE index 2 (`30`), not after it.',
          ar: '`5 // 2 == 2`، يعني `99` بتدخل في الفهرس 2 (قبل `30`) مش بعده.',
        },
      },
      {
        id: 'c',
        label: '`[10, 20, 99, 40, 50]`',
        whyWrong: {
          en: '`insert()` shifts `30` right rather than overwriting it, and `pop()` removes `50`.',
          ar: 'دالة `insert()` بتعمل إزاحة لـ `30` مش بتستبدله، و `pop()` بتحذف `50`.',
        },
      },
      {
        id: 'd',
        label: '`[20, 99, 30, 40, 50]`',
        whyWrong: {
          en: '`pop()` with no arguments removes the LAST element (`50`), not the first (`10`).',
          ar: '`pop()` بدون رقم بتحذف آخر عنصر (`50`) مش أول عنصر (`10`).',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Evaluate `5 // 2` first, remember `insert(2, 99)` shifts index 2..4 right, and `pop()` removes the last slot.',
      ar: 'احسب `5 // 2` الأول، وافتكر إن `insert(2, 99)` بتزق العناصر لليمين، و `pop()` بتمسح الأخير.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Integer division `5 // 2` equals `2`; `list.insert(i, x)` shifts elements right; `list.pop()` removes the tail.',
        ar: 'القسمة الصحيحة `5 // 2` تساوي `2`؛ `insert` تزيح العناصر لليمين؛ `pop()` تحذف الآخر.',
      },
      walkthrough: [
        {
          en: 'Start: `[10, 20, 30, 40, 50]`, `len(nums) // 2 = 2`.',
          ar: 'البداية: `[10, 20, 30, 40, 50]` والمنتصف `2`.',
        },
        {
          en: 'After `insert(2, 99)`: `[10, 20, 99, 30, 40, 50]`.',
          ar: 'بعد `insert(2, 99)`: `[10, 20, 99, 30, 40, 50]`.',
        },
        {
          en: 'After `pop()`: removes `50` → `[10, 20, 99, 30, 40]`.',
          ar: 'بعد `pop()`: يتحذف `50` وتبقى `[10, 20, 99, 30, 40]`.',
        },
      ],
      takeaway: {
        en: 'Always trace `insert` as a shift-right, never an overwrite.',
        ar: 'دايماً افتكر إن `insert` بتعمل إزاحة لليمين مش استبدال.',
      },
    },
  },
  {
    id: 't1-q4',
    track: 'python-ds',
    moduleId: 'ds-basics',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'What happens when you execute this OOP code combining Encapsulation (`__pin`) and Abstraction (`ABC`)?',
      ar: 'إيه اللي هيحصل لما تشغّل الكود ده اللي بيجمع بين التغليف (`__pin`) والتجريد (`ABC`)؟',
    },
    codeSnippet: `from abc import ABC, abstractmethod

class Account(ABC):
    def __init__(self, pin):
        self.__pin = pin
    @abstractmethod
    def withdraw(self, amount):
        pass

a = Account(1234)
print(a.__pin)`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: 'Prints `1234`',
        whyWrong: {
          en: 'It fails even before reaching `print` because `Account` is abstract!',
          ar: 'الكود هيوقف قبل ما يوصل لـ `print` أصلاً لأن `Account` كلاس مجرد!',
        },
      },
      {
        id: 'b',
        label: 'Raises `TypeError` on `a = Account(1234)` because abstract classes with `@abstractmethod` cannot be instantiated',
      },
      {
        id: 'c',
        label: 'Raises `AttributeError` on `a.__pin` only',
        whyWrong: {
          en: '`a.__pin` WOULD raise `AttributeError` on a concrete subclass, but `Account(1234)` fails first with `TypeError`!',
          ar: '`a.__pin` كان هيطلع `AttributeError` فعلاً، بس السطر اللي قبله `Account(1234)` هيضرب `TypeError` الأول!',
        },
      },
      {
        id: 'd',
        label: 'Prints `None`',
        whyWrong: {
          en: 'Python strictly forbids instantiating an `ABC` that still has unimplemented abstract methods.',
          ar: 'بايثون بتمنع إنشاء كائن مباشر من كلاس مجرد لسه فيه `@abstractmethod`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Look closely at line 10: `Account` inherits from `ABC` and has `@abstractmethod` on `withdraw`.',
      ar: 'بص كويس على السطر 10: `Account` وارث من `ABC` وعنده `@abstractmethod`.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'An Abstract Base Class (`ABC`) with at least one `@abstractmethod` cannot be instantiated directly — Python raises `TypeError` immediately.',
        ar: 'أي كلاس مجرد (`ABC`) فيه `@abstractmethod` مينفعش تعمل منه كائن مباشر — بايثون بتطلع `TypeError` فوراً.',
      },
      walkthrough: [
        {
          en: 'Line 10 calls `Account(1234)`. Python sees `withdraw` is abstract and raises `TypeError: Can\'t instantiate abstract class Account`.',
          ar: 'السطر 10 بيحاول ينشئ `Account(1234)` فيضرب `TypeError` فوراً.',
        },
        {
          en: 'Even if you created a concrete subclass implementing `withdraw`, line 11 (`a.__pin`) would then raise `AttributeError` due to private name mangling.',
          ar: 'وحتى لو عملت كلاس فرعي نفّذ `withdraw`، السطر 11 (`a.__pin`) كان هيضرب `AttributeError` بسبب التغليف الخاص.',
        },
      ],
      takeaway: {
        en: 'Always subclass an `ABC` and implement every `@abstractmethod` before creating objects.',
        ar: 'لازم تعمل كلاس فرعي وتنفذ كل الـ `@abstractmethod` قبل ما تنشئ أي كائن.',
      },
    },
  },
  {
    id: 't1-q5',
    track: 'python-ds',
    moduleId: 'ds-sll',
    category: 'edge-case',
    difficulty: 'Applied',
    prompt: {
      en: 'In a Singly Linked List `delete_last()` method, what happens if the list has **only 1 node** (`head -> [101 | None]`) and you omit the `if self.head.next is None:` check?',
      ar: 'في دالة `delete_last()` لقائمة أحادية فيها **عقدة واحدة فقط** (`head -> [101 | None]`)، إيه اللي هيحصل لو نسيت شرط `if self.head.next is None:`؟',
    },
    codeSnippet: `def delete_last(self):
    if self.head is None:
        return
    curr = self.head
    while curr.next.next:
        curr = curr.next
    curr.next = None`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: 'Deletes the single node cleanly and sets `self.head = None`',
        whyWrong: {
          en: '`self.head` is never modified, and `curr.next` is `None`!',
          ar: '`self.head` متغيرش أصلاً، و `curr.next` قيمتها `None`!',
        },
      },
      {
        id: 'b',
        label: 'Raises `AttributeError: NoneType object has no attribute next` on `curr.next.next`',
      },
      {
        id: 'c',
        label: 'Enters an infinite loop',
        whyWrong: {
          en: 'It crashes immediately on the very first evaluation of `curr.next.next`.',
          ar: 'الكود هيضرب فوراً في أول فحص لـ `curr.next.next`.',
        },
      },
      {
        id: 'd',
        label: 'Does nothing and leaves `[101]` untouched',
        whyWrong: {
          en: 'Evaluating `.next` on `None` throws an exception in Python.',
          ar: 'استدعاء `.next` على `None` بيطلع `AttributeError` في بايثون.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'When there is 1 node, `curr` is `self.head`, so `curr.next` is `None`. What is `None.next`?',
      ar: 'لما يكون فيه عقدة واحدة، `curr.next` بتساوي `None`. إيه نتيجة `None.next`؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Always guard single-node lists (`if self.head.next is None:`) before dereferencing `curr.next.next`.',
        ar: 'لازم دايماً تعالج حالة العقدة الواحدة (`if self.head.next is None:`) قبل ما توصل لـ `curr.next.next`.',
      },
      walkthrough: [
        {
          en: '`curr = self.head` (`[101 | None]`), so `curr.next` is `None`.',
          ar: '`curr` واقف على العقدة الوحيدة، فـ `curr.next` يساوي `None`.',
        },
        {
          en: '`while curr.next.next:` tries to read `.next` on `None` → crashes with `AttributeError`!',
          ar: 'الشرط `curr.next.next` بيحاول يقرا `.next` من `None` → فيضرب `AttributeError`!',
        },
      ],
      takeaway: {
        en: 'For any Linked List exam function, always test 3 cases: Empty (`0` nodes), Single (`1` node), and Multi (`3+` nodes).',
        ar: 'في أي دالة Linked List في الامتحان، اختبر دايماً 3 حالات: فاضية، عقدة واحدة، وأكتر من عقدة.',
      },
    },
  },
  {
    id: 't1-q6',
    track: 'python-ds',
    moduleId: 'ds-dll',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Using Slide 18’s Warehouse `search(value)` on `Laptop <-> Boxes <-> Cables <-> Router`, what does `search("Cables") + search("Mouse")` return?',
      ar: 'باستخدام دالة `search(value)` من شريحة 18 على المخزن `Laptop <-> Boxes <-> Cables <-> Router`، إيه ناتج `search("Cables") + search("Mouse")`؟',
    },
    codeSnippet: `def search(value):
    temp = head
    position = 1
    while temp:
        if temp["data"] == value:
            return position
        temp = temp["next"]
        position += 1
    return -1`,
    codeLanguage: 'python',
    options: [
      { id: 'a', label: '`2` (because `3 + (-1) = 2`)' },
      {
        id: 'b',
        label: '`1` (because `2 + (-1) = 1`)',
        whyWrong: {
          en: '`position` starts at `1` (1-based), not `0`, so `"Cables"` is at `3`, not `2`!',
          ar: 'المتغير `position` بيبدأ من `1` مش `0`، فـ `"Cables"` موقعها `3` مش `2`!',
        },
      },
      {
        id: 'c',
        label: '`3` (because `"Mouse"` returns `0`)',
        whyWrong: {
          en: 'When not found, Slide 18 returns `-1`, not `0`.',
          ar: 'لو العنصر مش موجود الدالة بترجع `-1` مش `0`.',
        },
      },
      {
        id: 'd',
        label: 'Raises `TypeError`',
        whyWrong: {
          en: 'Both calls return integers (`3` and `-1`), so `+` adds them cleanly.',
          ar: 'الاتنين بيرجعوا أرقام صحيحة (`3` و `-1`) فمفيش `TypeError`.',
        },
      },
    ],
    correctOptionId: 'a',
    hint: {
      en: 'Count 1-based: Laptop=1, Boxes=2, Cables=3. And what does `search` return when `"Mouse"` is missing?',
      ar: 'عد بدءاً من 1: Laptop=1، Boxes=2، Cables=3. والدالة بترجع كام لو `"Mouse"` مش موجود؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'DLL Slide 18 `search()` uses 1-based indexing and `-1` as the not-found sentinel.',
        ar: 'دالة البحث في شريحة 18 بتستخدم ترقيم يبدأ من 1 وبترجع `-1` عند عدم الوجود.',
      },
      walkthrough: [
        {
          en: '`search("Cables")` visits Laptop (1) → Boxes (2) → Cables (3) → returns `3`.',
          ar: '`search("Cables")` بتمر على Laptop (1) ثم Boxes (2) ثم Cables (3) فترجع `3`.',
        },
        {
          en: '`search("Mouse")` walks to `None` → returns `-1`. `3 + (-1) = 2`.',
          ar: '`search("Mouse")` بتوصل لـ `None` وترجع `-1`. إذن `3 + (-1) = 2`.',
        },
      ],
      takeaway: {
        en: 'Always check whether an exam function starts `position` at `0` or `1` before tracing!',
        ar: 'دايماً راجع العداد بيبدأ من `0` ولا `1` قبل ما تحسب النتيجة!',
      },
    },
  },
];
