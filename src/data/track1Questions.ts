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
        label: 'Inserts Omar cleanly: `Omar -> Ahmed -> Salma -> None`',
        whyWrong: {
          en: '`self.head` was overwritten BEFORE saving the old head, so Ahmed and Salma are completely lost!',
          ar: 'المؤشر `self.head` اتغيّر قبل ما نحفظ العقدة القديمة، فـ Ahmed و Salma ضاعوا تماماً!',
        },
      },
      {
        id: 'b',
        label: 'Raises `AttributeError` when assigning `new_node.next`',
        whyWrong: {
          en: '`new_node` is a valid `Node` object, so accessing `.next` does not raise an error — it silently points to itself!',
          ar: '`new_node` كائن سليم مش `None`، فمفيش Error هيطلع — لكنه هيعمل حلقة لا نهائية على نفسه!',
        },
      },
      {
        id: 'c',
        label: 'Orphans `Ahmed -> Salma` and forms self-loop `Omar -> Omar`',
      },
      {
        id: 'd',
        label: 'Appends `Omar` at the tail after `Ahmed -> Salma` instead',
        whyWrong: {
          en: 'No traversal happens here; `self.head` immediately becomes `new_node`.',
          ar: 'مفيش أي مرور على القائمة هنا؛ `self.head` اتغيّر فوراً لـ `new_node`.',
        },
      },
    ],
    correctOptionId: 'c',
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
        label: 'Forward: `UrgentA, Job1` | Backward: `Job2, Job1, UrgentA`',
        whyWrong: {
          en: '`tail` WAS moved back to `Job1`, so backward traversal starts at `Job1`, not `Job2`!',
          ar: 'الـ `tail` اتحرك فعلاً لـ `Job1`، فالطباعة العكسية هتبدأ من `Job1` مش `Job2`!',
        },
      },
      {
        id: 'b',
        label: 'Forward: `UrgentA, Job1` | Backward: `Job1, UrgentA` cleanly',
        whyWrong: {
          en: '`Job1["next"]` still points to `Job2`, so forward traversal keeps walking right into `Job2`!',
          ar: 'مؤشر `Job1["next"]` لسه بيشاور على `Job2`، فالطباعة الأمامية هتكمل لحد `Job2`!',
        },
      },
      {
        id: 'c',
        label: 'Raises `KeyError` when reading `tail["prev"]` in `pop_back`',
        whyWrong: {
          en: 'All nodes have `"prev"` and `"next"` keys; no `KeyError` occurs.',
          ar: 'كل العقد فيها مفاتيح `"prev"` و `"next"` فمفيش `KeyError`.',
        },
      },
      {
        id: 'd',
        label: 'Forward: `UrgentA, Job1, Job2` | Backward: `Job1, UrgentA`',
      },
    ],
    correctOptionId: 'd',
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
        label: 'Prints `1234` cleanly from `a.__pin`',
        whyWrong: {
          en: 'It fails even before reaching `print` because `Account` is abstract!',
          ar: 'الكود هيوقف قبل ما يوصل لـ `print` أصلاً لأن `Account` كلاس مجرد!',
        },
      },
      {
        id: 'b',
        label: 'Raises `TypeError` on `a = Account(1234)`',
      },
      {
        id: 'c',
        label: 'Raises `AttributeError` on `print(a.__pin)`',
        whyWrong: {
          en: '`a.__pin` WOULD raise `AttributeError` on a concrete subclass, but `Account(1234)` fails first with `TypeError`!',
          ar: '`a.__pin` كان هيطلع `AttributeError` فعلاً، بس السطر اللي قبله `Account(1234)` هيضرب `TypeError` الأول!',
        },
      },
      {
        id: 'd',
        label: 'Prints `None` because `withdraw` uses `pass`',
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
        label: 'Deletes node `[101]` cleanly and sets `self.head = None`',
        whyWrong: {
          en: '`self.head` is never modified, and `curr.next` is `None`!',
          ar: '`self.head` متغيرش أصلاً، و `curr.next` قيمتها `None`!',
        },
      },
      {
        id: 'b',
        label: 'Enters an infinite loop scanning `curr.next` forever',
        whyWrong: {
          en: 'It crashes immediately on the very first evaluation of `curr.next.next`.',
          ar: 'الكود هيضرب فوراً في أول فحص لـ `curr.next.next`.',
        },
      },
      {
        id: 'c',
        label: 'Raises `AttributeError` on `curr.next.next`',
      },
      {
        id: 'd',
        label: 'Exits silently and leaves node `[101]` unchanged',
        whyWrong: {
          en: 'Evaluating `.next` on `None` throws an exception in Python.',
          ar: 'استدعاء `.next` على `None` بيطلع `AttributeError` في بايثون.',
        },
      },
    ],
    correctOptionId: 'c',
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
      {
        id: 'a',
        label: '`1`',
        whyWrong: {
          en: '`position` starts at `1` (1-based), not `0`, so `"Cables"` is at `3`, not `2`!',
          ar: 'المتغير `position` بيبدأ من `1` مش `0`، فـ `"Cables"` موقعها `3` مش `2`!',
        },
      },
      {
        id: 'b',
        label: '`3`',
        whyWrong: {
          en: 'When not found, Slide 18 returns `-1`, not `0`.',
          ar: 'لو العنصر مش موجود الدالة بترجع `-1` مش `0`.',
        },
      },
      {
        id: 'c',
        label: 'Raises `TypeError`',
        whyWrong: {
          en: 'Both calls return integers (`3` and `-1`), so `+` adds them cleanly.',
          ar: 'الاتنين بيرجعوا أرقام صحيحة (`3` و `-1`) فمفيش `TypeError`.',
        },
      },
      { id: 'd', label: '`2`' },
    ],
    correctOptionId: 'd',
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
  {
    id: 't1-q8',
    track: 'python-ds',
    moduleId: 'ds-arrays',
    category: 'tracing',
    difficulty: 'Applied',
    prompt: {
      en: 'In `ScoreRecorder` (`dynamic_array.py`), `self.capacity` starts at `3` (`scores = [None, None, None]`). After calling `record_score()` **4 times** with `(2, 3, 1, 2)`, what are `len(game)`, `game.capacity`, and the time complexity of the 4th call?',
      ar: 'في كلاس `ScoreRecorder` من `dynamic_array.py`، السعة بتبدأ بـ `3`. بعد استدعاء `record_score()` **4 مرات** بالقيم `(2, 3, 1, 2)`، ما قيمة `len(game)` و `game.capacity` والتعقيد الزمني للاستدعاء الرابع؟',
    },
    options: [
      {
        id: 'a',
        label: '`n = 4`, `capacity = 4`, `O(1)`',
        whyWrong: {
          en: '`expand()` doubles capacity (`3 * 2 = 6`), it does NOT increment by 1.',
          ar: 'دالة `expand()` بتضاعف السعة (`3 * 2 = 6`) مش بتزودها بـ 1.',
        },
      },
      {
        id: 'b',
        label: '`n = 4`, `capacity = 6`, `O(n)` (triggered `expand()` copy)',
      },
      {
        id: 'c',
        label: '`n = 4`, `capacity = 6`, `O(1)` (no copying occurred)',
        whyWrong: {
          en: 'The 4th call triggers `expand()`, which loops `for i in range(self.n)` to copy all 3 old scores — that single call is `O(n)`.',
          ar: 'الاستدعاء الرابع بيشغّل `expand()` اللي بتنسخ الـ 3 عناصر القديمة في لوب `O(n)`.',
        },
      },
      {
        id: 'd',
        label: 'Raises `IndexError` on the 4th call',
        whyWrong: {
          en: '`if self.n == self.capacity: self.expand()` runs BEFORE writing `self.scores[self.n]`.',
          ar: 'شرط `self.n == self.capacity` بيشغّل `expand()` قبل الكتابة، فمفيش `IndexError`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'First 3 scores fill slots 0, 1, 2 (`n == capacity == 3`). What does `expand()` multiply `capacity` by, and what loop runs inside it?',
      ar: 'أول 3 درجات بتملا الخانات 0 و 1 و 2 (`n == capacity == 3`). دالة `expand()` بتضرب السعة في كام وإيه اللوب اللي جواها؟',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Dynamic arrays double capacity (`old_cap * 2`) when full and copy existing `n` elements in `O(n)` — making individual resizes `O(n)` while average append stays `O(1)` amortized.',
        ar: 'المصفوفات الديناميكية تضاعف السعة عند الامتلاء وتنسخ العناصر القديمة في `O(n)`، بينما المتوسط يظل `O(1)` amortized.',
      },
      walkthrough: [
        {
          en: 'Calls 1–3 write into slots `0, 1, 2` in `O(1)` each -> `n = 3, capacity = 3`.',
          ar: 'الاستدعاءات 1–3 بتكتب في `0, 1, 2` في `O(1)` -> `n = 3, capacity = 3`.',
        },
        {
          en: 'Call 4 sees `self.n == self.capacity (3)` -> `expand()` allocates `new_cap = 6`, copies 3 items (`O(n)`), then writes slot `3` -> `n = 4, capacity = 6`.',
          ar: 'الاستدعاء الرابع يلاقيها ممتلئة -> `expand()` تحجز `6` وتنسخ 3 عناصر (`O(n)`) ثم تكتب في خانة `3`.',
        },
      ],
      takeaway: {
        en: 'Dynamic array append: `O(1)` amortized, `O(n)` worst-case when resizing.',
        ar: 'إضافة المصفوفة الديناميكية: `O(1)` بالمتوسط و `O(n)` في أسوأ حالة عند التوسيع.',
      },
    },
  },
  {
    id: 't1-q9',
    track: 'python-ds',
    moduleId: 'ds-arrays',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'A student wrote manual `insert_at_index(arr, 1, "U")` on `arr = ["A", "B", "C"]` using a **forward** loop. What is `arr` after this buggy code runs?',
      ar: 'طالب كتب `insert_at_index(arr, 1, "U")` على `arr = ["A", "B", "C"]` باستخدام لوب **للأمام**. إيه الناتج بعد تشغيل الكود الخاطئ ده؟',
    },
    codeSnippet: `arr = ["A", "B", "C"]
arr.append(None)
for i in range(1, len(arr) - 1):
    arr[i + 1] = arr[i]
arr[1] = "U"`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: '`["A", "U", "B", "C"]`',
        whyWrong: {
          en: 'When `i = 1`, `arr[2]` becomes `"B"` (overwriting `"C"` BEFORE `"C"` is copied!).',
          ar: 'لما `i = 1`، `arr[2]` بياخد `"B"` ويمسح `"C"` قبل ما تتنسخ!',
        },
      },
      {
        id: 'b',
        label: '`["A", "U", "B", "B"]`',
      },
      {
        id: 'c',
        label: '`["A", "U", "C", None]`',
        whyWrong: {
          en: 'The loop runs for `i = 1` and `i = 2`, overwriting both slot 2 and slot 3 with `"B"`.',
          ar: 'اللوب بيمر على `i = 1` و `i = 2` فبيكتب `"B"` في الخانتين 2 و 3.',
        },
      },
      {
        id: 'd',
        label: 'Raises `IndexError`',
        whyWrong: {
          en: '`len(arr)` is 4, so `i` goes `1, 2` and `i + 1` goes `2, 3` — all in bounds.',
          ar: 'طول المصفوفة 4 فالفهارس `2` و `3` داخل النطاق ومفيش `IndexError`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Trace `i = 1` (`arr[2] = arr[1]`) then `i = 2` (`arr[3] = arr[2]`) step by step!',
      ar: 'تتبع `i = 1` (`arr[2] = arr[1]`) وبعدين `i = 2` (`arr[3] = arr[2]`) خطوة بخطوة!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Right-shifting for manual array insertion MUST loop **backward** (`range(len(arr) - 2, index - 1, -1)`), whereas left-shifting for deletion loops **forward**.',
        ar: 'الإزاحة لليمين (إدراج) لازم تمشي **بالعكس**، بينما الإزاحة لليسار (حذف) بتمشي **للأمام**.',
      },
      walkthrough: [
        {
          en: 'Start: `["A", "B", "C", None]`. At `i = 1`: `arr[2] = arr[1]` -> `["A", "B", "B", None]` (`"C"` is overwritten!).',
          ar: 'البداية `["A", "B", "C", None]`. عند `i = 1`: `arr[2]` يبقى `"B"` وتضيع `"C"`.',
        },
        {
          en: 'At `i = 2`: `arr[3] = arr[2]` -> `["A", "B", "B", "B"]`. Finally `arr[1] = "U"` -> `["A", "U", "B", "B"]`.',
          ar: 'عند `i = 2`: `arr[3]` يبقى `"B"`، وأخيراً `arr[1] = "U"` -> `["A", "U", "B", "B"]`.',
        },
      ],
      takeaway: {
        en: 'Shift right = loop backward (`-1`). Shift left = loop forward (`+1`).',
        ar: 'إزاحة لليمين = لوب عكسي (`-1`). إزاحة لليسار = لوب أمامي (`+1`).',
      },
    },
  },
  {
    id: 't1-q10',
    track: 'python-ds',
    moduleId: 'ds-stack',
    category: 'tracing',
    difficulty: 'Core',
    prompt: {
      en: 'Using the Browser Back Button Array Stack (Slide 9), trace these calls starting from an empty stack:\n`push("Home")`, `push("News")`, `push("Sports")`, `peek()`, `pop()`, `push("Weather")`, `pop()`.\nWhat does `peek()` return at the very end?',
      ar: 'باستخدام Array Stack لزر الرجوع في المتصفح (شريحة 9)، تتبع العمليات التالية من مكدس فارغ:\n`push("Home")`, `push("News")`, `push("Sports")`, `peek()`, `pop()`, `push("Weather")`, `pop()`.\nماذا ترجّع `peek()` في النهاية؟',
    },
    options: [
      {
        id: 'a',
        label: '`"Home"`',
        whyWrong: {
          en: '`"Home"` is at the bottom of the stack (FIFO would return it, not LIFO).',
          ar: '`"Home"` في قاع المكدس مش في القمة.',
        },
      },
      {
        id: 'b',
        label: '`"News"`',
      },
      {
        id: 'c',
        label: '`"Sports"`',
        whyWrong: {
          en: '`"Sports"` was removed by the first `pop()`.',
          ar: '`"Sports"` اتحذفت بأول `pop()`.',
        },
      },
      {
        id: 'd',
        label: '`"Weather"`',
        whyWrong: {
          en: '`"Weather"` was pushed and then immediately removed by the second `pop()`.',
          ar: '`"Weather"` اتضافت وبعدها اتحذفت فوراً بتاني `pop()`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Remember `peek()` does NOT remove anything, while `pop()` removes the top element.',
      ar: 'افتكر إن `peek()` مش بتحذف حاجة، أما `pop()` فبتحذف عنصر القمة.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Stack follows LIFO: `peek()` only reads `stack[-1]` without mutating the stack, while `pop()` removes `stack[-1]`.',
        ar: 'المكدس يتبع LIFO: دالة `peek()` تقرأ القمة بدون حذف، و `pop()` تحذف القمة.',
      },
      walkthrough: [
        {
          en: 'After 3 pushes: `["Home", "News", "Sports"]`. `peek()` returns `"Sports"` (stack unchanged).',
          ar: 'بعد 3 إضافات: `["Home", "News", "Sports"]`. ودالة `peek()` لا تغير المكدس.',
        },
        {
          en: '`pop()` removes `"Sports"` -> `["Home", "News"]`. `push("Weather")` -> `["Home", "News", "Weather"]`. `pop()` removes `"Weather"` -> `["Home", "News"]`. Final `peek()` = `"News"`.',
          ar: 'بعد `pop` ثم `push("Weather")` ثم `pop` يتبقى `["Home", "News"]` فتكون القمة `"News"`.',
        },
      ],
      takeaway: {
        en: '`peek()` never changes stack size; only `push()` and `pop()` do.',
        ar: '`peek()` لا تغيّر حجم المكدس أبداً؛ فقط `push()` و `pop()`.',
      },
    },
  },
  {
    id: 't1-q11',
    track: 'python-ds',
    moduleId: 'ds-stack',
    category: 'bug-hunt',
    difficulty: 'Tricky',
    prompt: {
      en: 'In the Drawing App Linked-List Stack (Slide 11), `head` currently holds `"draw circle" -> "draw line" -> None`. A student calls this buggy `pop()` function — what happens?',
      ar: 'في تطبيق الرسم باستخدام Linked-List Stack (شريحة 11)، `head` فيها `"draw circle" -> "draw line" -> None`. لو طالب استدعى دالة `pop()` الخاطئة دي، إيه اللي هيحصل؟',
    },
    codeSnippet: `def pop():
    global head
    if head is None:
        return None
    head = head["next"]
    return head["value"]`,
    codeLanguage: 'python',
    options: [
      {
        id: 'a',
        label: 'Returns `"draw circle"` cleanly',
        whyWrong: {
          en: '`head` was moved to `"draw line"` BEFORE reading `head["value"]`!',
          ar: 'تم تحريك `head` إلى `"draw line"` قبل قراءة `head["value"]`!',
        },
      },
      {
        id: 'b',
        label: 'Returns `"draw line"` (wrong item!) and crashes with `TypeError` when popping the last node',
      },
      {
        id: 'c',
        label: 'Creates an infinite loop',
        whyWrong: {
          en: 'There is no loop or self-referencing pointer here; it just reads the wrong node (or `None`).',
          ar: 'مفيش لوب هنا؛ الكود بس بيقرأ العقدة الغلط (أو `None`).',
        },
      },
      {
        id: 'd',
        label: 'Leaves `"draw circle"` at `head` without removing it',
        whyWrong: {
          en: '`head = head["next"]` DOES remove `"draw circle"`, it just returns the wrong value.',
          ar: 'السطر `head = head["next"]` فعلاً حذف `"draw circle"` لكنه رجّع قيمة غلط.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Check which node `head` points to AFTER `head = head["next"]` — and what happens when only 1 node is left!',
      ar: 'شوف `head` بيشاور على إيه بعد `head = head["next"]` — وإيه هيحصل لما تكون فاضلة عقدة واحدة بس!',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Always save `removed = head["value"]` BEFORE advancing `head = head["next"]`.',
        ar: 'احفظ القيمة `removed = head["value"]` دايماً قبل تحريك `head = head["next"]`.',
      },
      walkthrough: [
        {
          en: 'Moving `head` first makes `head` point to `"draw line"`, so `return head["value"]` returns `"draw line"` instead of the popped `"draw circle"`.',
          ar: 'تحريك `head` الأول بيخلّيه يرجّع `"draw line"` بدل `"draw circle"` اللي اتحذفت.',
        },
        {
          en: 'Even worse: on a 1-node stack, `head = head["next"]` sets `head = None`, so `head["value"]` crashes with `TypeError: NoneType object is not subscriptable`!',
          ar: 'والأسوأ: لو فيه عقدة واحدة بس، `head` هيبقى `None` و `head["value"]` هيعمل `TypeError`!',
        },
      ],
      takeaway: {
        en: 'Correct order: `removed = head["value"]` → `head = head["next"]` → `return removed`.',
        ar: 'الترتيب الصحيح: احفظ `removed` الأول ← حرّك `head` ← رجّع `removed`.',
      },
    },
  },
  {
    id: 't1-q12',
    track: 'python-ds',
    moduleId: 'ds-stack',
    category: 'scenario',
    difficulty: 'Applied',
    prompt: {
      en: 'To achieve **`O(1)`** time for both `push()` and `pop()`, which end should be used as the **Top** in an **Array Stack** vs. a **Singly Linked List Stack**?',
      ar: 'لتحقيق وقت **`O(1)`** لكل من `push()` و `pop()`، أي طرف لازم نستخدمه كقمة (**Top**) في **Array Stack** مقابل **Singly Linked List Stack**؟',
    },
    options: [
      {
        id: 'a',
        label: 'Array Stack: **Beginning (index 0)** · Linked List Stack: **End (tail)**',
        whyWrong: {
          en: 'That is the exact worst choice for BOTH! Array index 0 shifts in `O(n)`, and SLL tail pop walks in `O(n)`.',
          ar: 'ده أسوأ اختيار للاتنين! بداية المصفوفة بتعمل إزاحة `O(n)` وآخر SLL بيحتاج مرور `O(n)`.',
        },
      },
      {
        id: 'b',
        label: 'Array Stack: **End (`stack[-1]`)** · Linked List Stack: **Beginning (`head`)**',
      },
      {
        id: 'c',
        label: 'Both should use the **End**',
        whyWrong: {
          en: 'In a Singly Linked List, popping from the end requires finding the second-to-last node (`O(n)`).',
          ar: 'في SLL الحذف من الآخر بيحتاج إيجاد العقدة قبل الأخيرة في `O(n)`.',
        },
      },
      {
        id: 'd',
        label: 'Both should use the **Beginning**',
        whyWrong: {
          en: 'In an Array/Python list, `insert(0, x)` and `pop(0)` shift all `n` elements (`O(n)`).',
          ar: 'في المصفوفة `insert(0, x)` و `pop(0)` بيزيحوا كل العناصر في `O(n)`.',
        },
      },
    ],
    correctOptionId: 'b',
    hint: {
      en: 'Think about what is expensive in each structure: shifting in arrays vs. finding the predecessor of tail in SLL.',
      ar: 'فكّر إيه اللي مكلف في كل هيكل: الإزاحة في المصفوفة مقابل إيجاد ما قبل الآخر في SLL.',
    },
    modelAnswer: {
      coreConcept: {
        en: 'Array Stack uses the **end** (`append`/`pop`) to avoid shifting; Linked List Stack uses **`head`** (beginning) to avoid traversal.',
        ar: 'Array Stack يستخدم **النهاية** لتجنب الإزاحة؛ و Linked List Stack يستخدم **البداية (`head`)** لتجنب المرور.',
      },
      walkthrough: [
        {
          en: 'Array: `append()` and `pop()` at index `n - 1` touch zero other slots (`O(1)` amortized).',
          ar: 'المصفوفة: `append()` و `pop()` في الآخر بدون إزاحة (`O(1)`).',
        },
        {
          en: 'SLL: inserting and deleting at `head` only update 1–2 references (`O(1)` worst-case).',
          ar: 'القائمة المرتبطة: الإضافة والحذف عند `head` بتعديل مؤشر واحد فقط (`O(1)`).',
        },
      ],
      takeaway: {
        en: 'Classic exam cross-DS trap: Array Stack top = **end**, Linked-List Stack top = **`head`**!',
        ar: 'فخ امتحان شهير: قمة Array Stack = **النهاية**، وقمة Linked-List Stack = **البداية (`head`)**!',
      },
    },
  },
];
