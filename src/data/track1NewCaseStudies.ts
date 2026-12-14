import { CaseStudy } from '../types';

export const TRACK1_NEW_CASE_STUDIES: CaseStudy[] = [
  /* ===================== DYNAMIC ARRAYS (dynamic_array.py) ===================== */
  {
    id: 'cs-dyn-social-feed',
    moduleId: 'ds-arrays',
    deckSource: 'Dynamic Arrays · dynamic_array.py (#2)',
    sourceKind: 'official',
    title: {
      en: 'Dynamic Array: Social Media Feed with Capacity Doubling',
      ar: 'المصفوفة الديناميكية: خلاصة السوشيال ميديا وتضاعف السعة',
    },
    scenario: {
      en: 'From `dynamic_array.py` Case Study #2: Build `SocialMediaFeed` starting with `capacity = 1` and an empty `feed = []`. Whenever `len(self.feed) == self.capacity`, `_resize()` doubles `self.capacity` (`*= 2`) before appending the new post. Also support `delete()` to pop the latest post safely.',
      ar: 'من ملف `dynamic_array.py` حالة #2: ابني كلاس `SocialMediaFeed` يبدأ بـ `capacity = 1` وقائمة `feed = []`. كل ما `len(self.feed) == self.capacity` لازم `_resize()` يضاعف السعة (`*= 2`) قبل إضافة المنشور الجديد، مع دعم `delete()` لحذف آخر منشور بأمان.',
    },
    requirements: [
      {
        en: 'Initialize `self.feed = []`, `self.capacity = 1`, and `self.resize_count = 0`.',
        ar: 'تهيئة `self.feed = []` و `self.capacity = 1` و `self.resize_count = 0`.',
      },
      {
        en: '`_resize(self)` doubles `self.capacity` and increments `self.resize_count`.',
        ar: 'دالة `_resize(self)` تضاعف `self.capacity` وتزود `self.resize_count`.',
      },
      {
        en: '`append(self, post)` calls `self._resize()` if `len(self.feed) == self.capacity`, then appends `post`.',
        ar: 'دالة `append(self, post)` تستدعي `self._resize()` لو السعة امتلأت ثم تضيف `post`.',
      },
      {
        en: '`delete(self)` removes and returns the last post, or returns `None` if empty.',
        ar: 'دالة `delete(self)` تحذف وترجع آخر منشور، أو ترجع `None` لو الخلاصة فارغة.',
      },
    ],
    starterCode: `class SocialMediaFeed:
    def __init__(self):
        self.feed = []
        self.capacity = 1
        self.resize_count = 0

    def _resize(self):
        # TODO: double self.capacity and increment self.resize_count
        pass

    def append(self, post):
        # TODO: check if len(self.feed) == self.capacity -> _resize(), then append post
        pass

    def delete(self):
        # TODO: pop and return last post, or return None if empty
        pass
`,
    hints: [
      {
        en: 'In `append`: check `if len(self.feed) == self.capacity: self._resize()` BEFORE `self.feed.append(post)`.',
        ar: 'في `append`: افحص `if len(self.feed) == self.capacity: self._resize()` قبل `self.feed.append(post)`.',
      },
      {
        en: 'In `delete`: `if not self.feed: return None` then `return self.feed.pop()`.',
        ar: 'في `delete`: `if not self.feed: return None` ثم `return self.feed.pop()`.',
      },
    ],
    tests: [
      {
        name: 'Capacity doubles on 2nd and 3rd post (1 -> 2 -> 4)',
        description: {
          en: 'Appending 3 posts grows capacity from 1 to 4 with 2 resizes.',
          ar: 'إضافة 3 منشورات تضاعف السعة من 1 إلى 4 عبر عمليتي توسيع.',
        },
        testCode: `f = SocialMediaFeed()
f.append("Post 1")
assert f.capacity == 1 and f.resize_count == 0, f"After 1st post expected cap=1, got {f.capacity}"
f.append("Post 2")
assert f.capacity == 2 and f.resize_count == 1, f"After 2nd post expected cap=2, got {f.capacity}"
f.append("Post 3")
assert f.capacity == 4 and f.resize_count == 2, f"After 3rd post expected cap=4, got {f.capacity}"
assert f.feed == ["Post 1", "Post 2", "Post 3"]`,
      },
      {
        name: 'Delete removes latest post & handles empty feed safely',
        description: {
          en: 'delete() returns last post in LIFO/end order and None when empty.',
          ar: 'delete() يرجّع آخر منشور ويرجع None لما تكون فاضية.',
        },
        testCode: `f = SocialMediaFeed()
assert f.delete() is None
f.append("A")
f.append("B")
assert f.delete() == "B"
assert f.delete() == "A"
assert f.delete() is None`,
      },
    ],
    modelAnswerCode: `class SocialMediaFeed:
    def __init__(self):
        self.feed = []
        self.capacity = 1
        self.resize_count = 0

    def _resize(self):
        self.capacity *= 2
        self.resize_count += 1

    def append(self, post):
        if len(self.feed) == self.capacity:
            self._resize()
        self.feed.append(post)

    def delete(self):
        if not self.feed:
            return None
        return self.feed.pop()`,
    modelWalkthrough: [
      {
        en: 'Starts with `capacity = 1`, so the 1st post fits without resizing (`len == 0 < 1`).',
        ar: 'نبدأ بـ `capacity = 1`، فأول منشور بيدخل بدون توسيع (`0 < 1`).',
      },
      {
        en: 'On the 2nd post, `len == 1 == capacity` triggers `_resize()` (`capacity: 1 -> 2`). On the 3rd post, `len == 2 == capacity` triggers `_resize()` (`capacity: 2 -> 4`).',
        ar: 'عند المنشور الثاني `len == capacity == 1` فيحصل `_resize()` (`1 -> 2`)، وعند الثالث يحصل توسيع تاني (`2 -> 4`).',
      },
      {
        en: '`delete()` guards against empty lists and pops the last item in `O(1)` without shrinking `capacity`.',
        ar: '`delete()` بيحمي من القائمة الفارغة ويحذف آخر عنصر في `O(1)` مع بقاء السعة كما هي.',
      },
    ],
    guide: {
      whyThisDs: {
        en: 'A social media feed grows unpredictably as new posts arrive. A Dynamic Array lets new posts append at the end in `O(1)` amortized time while keeping contiguous memory for fast indexed reads.',
        ar: 'خلاصة المنشورات بتكبر بشكل غير متوقع. المصفوفة الديناميكية بتخلي إضافة المنشورات في الآخر `O(1)` بالمتوسط مع الحفاظ على سرعة الوصول بالـ index.',
      },
      dryRun: [
        {
          step: { en: 'Initial state: empty feed with `capacity = 1`.', ar: 'الحالة الابتدائية: قائمة فارغة وسعة `1`.' },
          state: 'feed = [], size = 0, capacity = 1, resizes = 0',
        },
        {
          step: { en: '`append("Post 1")`: `0 < 1` -> fits directly in `O(1)`.', ar: 'إضافة `Post 1`: فيه مكان فاضي (`O(1)`).' },
          state: 'feed = ["Post 1"], size = 1, capacity = 1, resizes = 0',
        },
        {
          step: { en: '`append("Post 2")`: `size == capacity (1)` -> `_resize()` doubles cap to `2`, then appends.', ar: 'إضافة `Post 2`: ممتلئة -> تضاعف السعة لـ `2` ثم إضافة.' },
          state: 'feed = ["Post 1", "Post 2"], size = 2, capacity = 2, resizes = 1',
        },
        {
          step: { en: '`append("Post 3")`: `size == capacity (2)` -> `_resize()` doubles cap to `4`, then appends.', ar: 'إضافة `Post 3`: ممتلئة -> تضاعف السعة لـ `4` ثم إضافة.' },
          state: 'feed = ["Post 1", "Post 2", "Post 3"], size = 3, capacity = 4, resizes = 2',
        },
      ],
      complexity: {
        time: 'O(1) amortized append · O(n) worst resize · O(1) delete',
        space: 'O(n) (up to 2n allocated slots)',
        note: {
          en: 'Doubling capacity ensures resize happens logarithmically rarely, keeping average append cost `O(1)`.',
          ar: 'تضاعف السعة بيخلي التوسيع نادر جداً، فيفضل متوسط تكلفة الإضافة `O(1)`.',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Resizing AFTER Appending Instead of BEFORE', ar: 'عمل التوسيع بعد الإضافة بدل قبلها' },
          detail: {
            en: 'If you append first and then check `len == capacity`, the 1st post immediately triggers a resize (`cap=2`) even though `capacity=1` already had room for it!',
            ar: 'لو أضفت الأول وبعدين فحصت `len == capacity`، أول منشور هيضاعف السعة فوراً رغم إن كان ليه مكان!',
          },
        },
        {
          title: { en: 'Calling `self.feed.pop()` on an Empty Feed', ar: 'استدعاء `pop()` على خلاصة فارغة' },
          detail: {
            en: 'Always check `if not self.feed: return None` to avoid `IndexError`.',
            ar: 'لازم تفحص `if not self.feed: return None` عشان ماتاخدش `IndexError`.',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Dynamic Array (`append`/`pop` at end) vs. Array Stack (`push`/`pop`)', ar: 'المصفوفة الديناميكية (`append`/`pop`) مقابل Array Stack (`push`/`pop`)' },
        similarity: {
          en: 'Both use Python list `append()` and `pop()` at the end in `O(1)` amortized time.',
          ar: 'الاتنين بيستخدموا `append()` و `pop()` في نهاية القائمة في `O(1)`.',
        },
        difference: {
          en: 'A **Dynamic Array** allows reading/updating *any* index `arr[i]` in `O(1)`. A **Stack** is an abstract restriction that only permits accessing the **top** (`peek`/`pop`/`push`).',
          ar: '**المصفوفة الديناميكية** بتسمح بقراءة وتعديل أي عنصر بالـ index `arr[i]`. أما **Stack** فبيقيدك تتعامل مع **القمة (top)** فقط.',
        },
      },
    },
  },

  {
    id: 'cs-dyn-task-shift',
    moduleId: 'ds-arrays',
    deckSource: 'Dynamic Arrays · dynamic_array.py (#3)',
    sourceKind: 'official',
    title: {
      en: 'Manual Array Shifting: Priority Task List (insert_at & remove_at)',
      ar: 'الإزاحة اليدوية في المصفوفة: قائمة المهام حسب الأولوية',
    },
    scenario: {
      en: 'From `dynamic_array.py` Example #3: Implement manual `O(n)` shifting WITHOUT calling `list.insert()` or `list.pop(i)` (only `append(None)` and end `pop()` are allowed): write `insert_at_index(arr, index, item)` (shift right from the end backward) and `delete_at_index(arr, index)` (shift left from `index` forward, then `pop()`).',
      ar: 'من ملف `dynamic_array.py` مثال #3: نفّذ الإزاحة اليدوية `O(n)` بدون استخدام `list.insert()` أو `list.pop(i)`: اكتب `insert_at_index(arr, index, item)` (إزاحة لليمين من الآخر للخلف) و `delete_at_index(arr, index)` (إزاحة لليسار من `index` للأمام ثم `pop()`).',
    },
    requirements: [
      {
        en: '`insert_at_index(arr, index, item)`: append `None`, shift `arr[i + 1] = arr[i]` backward from `len(arr) - 2` down to `index`, write `arr[index] = item`, return `arr`.',
        ar: '`insert_at_index`: أضف `None` في الآخر، أزح العناصر لليمين بالعكس من `len(arr) - 2` حتى `index`، ضع `item`، وارجع `arr`.',
      },
      {
        en: '`delete_at_index(arr, index)`: validate `0 <= index < len(arr)` (raise `IndexError` if invalid), shift left `arr[i] = arr[i + 1]`, call `arr.pop()`, return `arr`.',
        ar: '`delete_at_index`: تأكد من صحة الـ index (ارمي `IndexError` لو خطأ)، أزح لليسار، اعمل `arr.pop()`، وارجع `arr`.',
      },
    ],
    starterCode: `def insert_at_index(arr, index, item):
    # TODO: extend with None, shift right backward, place item at index, return arr
    pass

def delete_at_index(arr, index):
    # TODO: validate index, shift left forward, pop last duplicate, return arr
    pass
`,
    hints: [
      {
        en: 'Right-shift loop: `for i in range(len(arr) - 2, index - 1, -1): arr[i + 1] = arr[i]`.',
        ar: 'لوب الإزاحة لليمين: `for i in range(len(arr) - 2, index - 1, -1): arr[i + 1] = arr[i]`.',
      },
      {
        en: 'Left-shift loop: `for i in range(index, len(arr) - 1): arr[i] = arr[i + 1]` followed by `arr.pop()`.',
        ar: 'لوب الإزاحة لليسار: `for i in range(index, len(arr) - 1): arr[i] = arr[i + 1]` وبعدها `arr.pop()`.',
      },
    ],
    tests: [
      {
        name: 'Insert urgent task at index 1 shifts tasks right',
        description: {
          en: 'Inserting at index 1 preserves all existing items in order.',
          ar: 'الإدراج في index 1 يزيح العناصر التالية لليمين بدون فقدان أي عنصر.',
        },
        testCode: `tasks = ["Task A", "Task B", "Task C"]
res = insert_at_index(tasks, 1, "URGENT")
assert res == ["Task A", "URGENT", "Task B", "Task C"], f"Got {res}"`,
      },
      {
        name: 'Delete at index 1 shifts tasks left & guards out-of-range',
        description: {
          en: 'Deleting index 1 removes URGENT cleanly and invalid index raises IndexError.',
          ar: 'حذف index 1 يزيح العناصر لليسار والـ index الخاطئ يرمي IndexError.',
        },
        testCode: `tasks = ["Task A", "URGENT", "Task B", "Task C"]
res = delete_at_index(tasks, 1)
assert res == ["Task A", "Task B", "Task C"], f"Got {res}"
try:
    delete_at_index(tasks, 99)
    assert False, "Expected IndexError"
except IndexError:
    pass`,
      },
    ],
    modelAnswerCode: `def insert_at_index(arr, index, item):
    arr.append(None)
    for i in range(len(arr) - 2, index - 1, -1):
        arr[i + 1] = arr[i]
    arr[index] = item
    return arr

def delete_at_index(arr, index):
    if index < 0 or index >= len(arr):
        raise IndexError("Index out of bounds for removal.")
    for i in range(index, len(arr) - 1):
        arr[i] = arr[i + 1]
    arr.pop()
    return arr`,
    modelWalkthrough: [
      {
        en: '`arr.append(None)` opens 1 extra slot at the end so shifting right stays in bounds.',
        ar: '`arr.append(None)` بيفتح خانة فاضية في الآخر عشان الإزاحة لليمين تفضل داخل حدود المصفوفة.',
      },
      {
        en: 'Backward loop `range(len(arr) - 2, index - 1, -1)` copies each element one slot right without overwriting any uncopied neighbor.',
        ar: 'اللوب العكسي بينقل كل عنصر خانة لليمين بدون ما يمسح العنصر اللي لسه ماتنقلش.',
      },
      {
        en: 'For deletion, the forward loop overwrites `arr[index]` by shifting everything left, and `arr.pop()` removes the leftover duplicate at the end.',
        ar: 'في الحذف، اللوب الأمامي بيزيح العناصر لليسار فوق العنصر المحذوف، و `arr.pop()` بيمسح النسخة المكررة في الآخر.',
      },
    ],
    guide: {
      whyThisDs: {
        en: 'Reveals the exact `O(n)` work Python hides inside `list.insert(i, x)` and `list.pop(i)` — why middle edits in contiguous arrays are expensive.',
        ar: 'بتكشف الشغل الحقيقي (`O(n)`) اللي بايثون بتخفيه جوه `list.insert()` و `list.pop(i)` وبتوضح ليه التعديل في نص المصفوفة مكلف.',
      },
      dryRun: [
        {
          step: { en: 'Extend `["A", "B", "C"]` with `None` before inserting `"U"` at `index = 1`.', ar: 'إضافة `None` في الآخر قبل إدراج `"U"` عند `index = 1`.' },
          state: '["A", "B", "C", None]',
        },
        {
          step: { en: 'Loop backward: `i = 2` moves `"C"` -> slot 3; `i = 1` moves `"B"` -> slot 2.', ar: 'الإزاحة بالعكس: نقل `"C"` ثم `"B"` لليمين.' },
          state: '["A", "B", "B", "C"] -> write arr[1] = "U" -> ["A", "U", "B", "C"]',
        },
        {
          step: { en: 'Delete `index = 1`: shift left (`i=1`: `"B"`, `i=2`: `"C"`), then `pop()` duplicate `"C"`.', ar: 'حذف `index = 1`: إزاحة لليسار ثم `pop()` للعنصر المكرر.' },
          state: '["A", "B", "C", "C"] -> pop() -> ["A", "B", "C"]',
        },
      ],
      complexity: {
        time: 'O(n)',
        space: 'O(1) extra (in-place)',
        note: {
          en: 'Inserting or deleting near the front shifts almost all `n` items (`O(n)`).',
          ar: 'الإدراج أو الحذف قرب البداية بيزيح تقريباً كل العناصر (`O(n)`).',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Looping Forward on Right-Shift Insert (Smears One Value Everywhere!)', ar: 'المشي للأمام أثناء الإزاحة لليمين (بيكرر نفس القيمة!)' },
          detail: {
            en: 'Running `for i in range(index, len(arr) - 1): arr[i + 1] = arr[i]` copies `arr[index]` into every trailing slot! Right-shift MUST go **backward** (`step = -1`).',
            ar: 'لو مشيت للأمام في الإزاحة لليمين هتمسح كل العناصر وتكرر `arr[index]` في المصفوفة كلها! الإزاحة لليمين لازم تكون **بالعكس**.',
          },
        },
        {
          title: { en: 'Forgetting `arr.pop()` After Left-Shift Deletion', ar: 'نسيان `arr.pop()` بعد الإزاحة لليسار في الحذف' },
          detail: {
            en: 'Without `arr.pop()`, the last element appears twice at the end (`["A", "B", "C", "C"]`).',
            ar: 'بدون `arr.pop()` آخر عنصر هيفضل متكرر مرتين في نهاية المصفوفة.',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Manual Array Shifting (`O(n)`) vs. SLL / DLL Pointer Relinking (`O(1)`)', ar: 'الإزاحة اليدوية في المصفوفة (`O(n)`) مقابل ربط المؤشرات في SLL / DLL (`O(1)`)' },
        similarity: {
          en: 'Both insert or remove an element in the middle of an ordered sequence.',
          ar: 'الاتنين بيدرجوا أو يحذفوا عنصر في منتصف تسلسل مرتب.',
        },
        difference: {
          en: 'Contiguous arrays MUST shift every trailing element in memory (`O(n)`). Once you have the node reference, SLL/DLL only rewire 1–2 pointers (`O(1)`) with zero shifting.',
          ar: 'المصفوفات المتجاورة مضطرة تزيح كل العناصر التالية في الذاكرة (`O(n)`). أما SLL/DLL بمجرد الوصول للعقدة بتعدل مؤشر أو اتنين فقط (`O(1)`).',
        },
      },
    },
  },

  {
    id: 'cs-dyn-score-recent',
    moduleId: 'ds-arrays',
    deckSource: 'Dynamic Arrays · dynamic_array.py (#4 & #5)',
    sourceKind: 'official',
    title: {
      en: 'Manual Dynamic Array Expand (ScoreRecorder) & Recent Documents',
      ar: 'التوسيع اليدوي للمصفوفة (ScoreRecorder) وقائمة المستندات الحديثة',
    },
    scenario: {
      en: 'From `dynamic_array.py` Examples #4 & #5: Implement (1) `ScoreRecorder` with fixed-slot storage `[None] * self.capacity` (starting at `capacity = 3`) and `expand()` that doubles capacity and manually copies all `self.n` scores into the new array; and (2) `recent_docs_newest_first(docs)` returning recently opened documents in newest-first order.',
      ar: 'من ملف `dynamic_array.py` أمثلة #4 و #5: نفّذ (1) كلاس `ScoreRecorder` بمخزن `[None] * self.capacity` (يبدأ بـ `3`) ودالة `expand()` اللي تضاعف السعة وتنسخ العناصر يدوياً للمصفوفة الجديدة؛ و (2) دالة `recent_docs_newest_first(docs)` لعرض المستندات من الأحدث للأقدم.',
    },
    requirements: [
      {
        en: '`ScoreRecorder.__init__`: `self.n = 0`, `self.capacity = 3`, `self.scores = [None] * self.capacity`.',
        ar: 'تهيئة `self.n = 0` و `self.capacity = 3` و `self.scores = [None] * self.capacity`.',
      },
      {
        en: '`expand(self)`: allocate `new_scores = [None] * (self.capacity * 2)`, copy `0..self.n - 1`, replace `self.scores` and `self.capacity`.',
        ar: '`expand()`: حجز مصفوفة جديدة ضعف السعة، نسخ العناصر من `0` إلى `self.n - 1`، وتحديث `self.scores` و `self.capacity`.',
      },
      {
        en: '`record_score(self, points)`: call `self.expand()` if `self.n == self.capacity`, write `self.scores[self.n] = points`, increment `self.n`.',
        ar: '`record_score(points)`: استدعاء `expand()` لو امتلأت، الكتابة في `self.scores[self.n]`، وزيادة `self.n`.',
      },
      {
        en: '`recent_docs_newest_first(docs)`: return `list(reversed(docs))` without mutating `docs`.',
        ar: '`recent_docs_newest_first(docs)`: إرجاع قائمة بالمستندات من الأحدث للأقدم بدون تعديل القائمة الأصلية.',
      },
    ],
    starterCode: `class ScoreRecorder:
    def __init__(self):
        self.n = 0
        self.capacity = 3
        self.scores = [None] * self.capacity

    def __len__(self):
        return self.n

    def expand(self):
        # TODO: double capacity, allocate new [None] array, copy self.n items, update self.scores & self.capacity
        pass

    def record_score(self, points):
        # TODO: expand if full, store points at self.scores[self.n], increment self.n
        pass

def recent_docs_newest_first(docs):
    # TODO: return newest-first list without mutating docs
    pass
`,
    hints: [
      {
        en: 'In `expand`: `new_cap = self.capacity * 2`, `new_scores = [None] * new_cap`, copy via `for i in range(self.n): new_scores[i] = self.scores[i]`.',
        ar: 'في `expand`: أنشئ `new_scores = [None] * (self.capacity * 2)` وانسخ العناصر بـ `for i in range(self.n):`.',
      },
      {
        en: 'For `recent_docs_newest_first`: `return list(reversed(docs))`.',
        ar: 'لدالة المستندات: `return list(reversed(docs))`.',
      },
    ],
    tests: [
      {
        name: 'ScoreRecorder expands from capacity 3 to 6 on 4th score',
        description: {
          en: 'First 3 scores fill capacity 3; 4th score triggers expand() to 6 with trailing None slots.',
          ar: 'أول 3 درجات تملأ السعة 3، والرابعة توسّعها إلى 6 مع خانات None الفاضية.',
        },
        testCode: `g = ScoreRecorder()
for p in [2, 3, 1]:
    g.record_score(p)
assert len(g) == 3 and g.capacity == 3 and g.scores == [2, 3, 1]
g.record_score(2)
assert len(g) == 4 and g.capacity == 6
assert g.scores == [2, 3, 1, 2, None, None], f"Got {g.scores}"`,
      },
      {
        name: 'Recent Documents newest-first without mutating original',
        description: {
          en: 'Returns reversed copy while keeping original docs intact.',
          ar: 'يرجّع نسخة معكوسة مع بقاء القائمة الأصلية بدون تغيير.',
        },
        testCode: `docs = ["report1.pdf", "invoice.xlsx", "notes.txt"]
assert recent_docs_newest_first(docs) == ["notes.txt", "invoice.xlsx", "report1.pdf"]
assert docs == ["report1.pdf", "invoice.xlsx", "notes.txt"]`,
      },
    ],
    modelAnswerCode: `class ScoreRecorder:
    def __init__(self):
        self.n = 0
        self.capacity = 3
        self.scores = [None] * self.capacity

    def __len__(self):
        return self.n

    def expand(self):
        new_cap = self.capacity * 2
        new_scores = [None] * new_cap
        for i in range(self.n):
            new_scores[i] = self.scores[i]
        self.scores = new_scores
        self.capacity = new_cap

    def record_score(self, points):
        if self.n == self.capacity:
            self.expand()
        self.scores[self.n] = points
        self.n += 1

def recent_docs_newest_first(docs):
    return list(reversed(docs))`,
    modelWalkthrough: [
      {
        en: '`self.scores = [None] * self.capacity` simulates a raw fixed-capacity memory block.',
        ar: '`[None] * self.capacity` يحاكي حجز بلوك ذاكرة متجاور بسعة ثابتة.',
      },
      {
        en: 'When `self.n == self.capacity`, `expand()` allocates `2 * capacity`, copies all `self.n` values (`O(n)`), and swaps the reference.',
        ar: 'عند امتلاء السعة، `expand()` تحجز ضعف الحجم وتنسخ كل العناصر (`O(n)`) وتبدّل المرجع.',
      },
      {
        en: '`list(reversed(docs))` iterates from newest to oldest without mutating `docs`.',
        ar: '`list(reversed(docs))` يعرض المستندات من الأحدث للأقدم بدون تغيير القائمة الأصلية.',
      },
    ],
    guide: {
      whyThisDs: {
        en: 'Shows the low-level mechanics of dynamic arrays: separating logical length (`self.n`) from physical allocated capacity (`self.capacity`) and manually copying on resize.',
        ar: 'بتوضح الآلية الحقيقية للمصفوفات الديناميكية: الفصل بين العدد الفعلي (`self.n`) والسعة المحجوزة (`self.capacity`) والنسخ اليدوي عند التوسيع.',
      },
      dryRun: [
        {
          step: { en: 'Record `2, 3, 1` into the 3 pre-allocated slots (`O(1)` each).', ar: 'تسجيل `2, 3, 1` في الخانات الثلاث المحجوزة.' },
          state: 'scores = [2, 3, 1], n = 3, capacity = 3 (FULL)',
        },
        {
          step: { en: 'Record `2` (4th score): `n == capacity` -> `expand()` allocates 6 slots and copies `[2, 3, 1]`.', ar: 'الدرجة الرابعة تشغّل `expand()` فتضاعف لـ 6 وتنسخ `[2, 3, 1]`.' },
          state: 'new_scores = [2, 3, 1, None, None, None], capacity = 6',
        },
        {
          step: { en: 'Write `scores[3] = 2` and increment `n = 4`.', ar: 'كتابة الدرجة الجديدة في الخانة 3 وزيادة `n`.' },
          state: 'scores = [2, 3, 1, 2, None, None], n = 4, capacity = 6',
        },
      ],
      complexity: {
        time: 'O(1) amortized record_score · O(n) expand()',
        space: 'O(n) (temporarily 3n during copy)',
        note: {
          en: 'During `expand()`, both the old array (`n`) and new array (`2n`) exist briefly until `self.scores = new_scores` releases the old block.',
          ar: 'أثناء `expand()` بتكون المصفوفة القديمة والجديدة موجودتين مؤقتاً لحد ما نستبدل `self.scores`.',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Using `self.scores.append(points)` Instead of `self.scores[self.n] = points`', ar: 'استخدام `.append()` بدل الكتابة في `self.scores[self.n]`' },
          detail: {
            en: 'Because `self.scores` is pre-filled with `[None, None, None]`, calling `.append(2)` creates `[None, None, None, 2]` instead of filling slot `0`!',
            ar: 'لأن `self.scores` مملوءة مسبقاً بـ `None`، استدعاء `.append(2)` هيخليها `[None, None, None, 2]` بدل ما يكتب في الخانة `0`!',
          },
        },
        {
          title: { en: 'Using `docs.reverse()` Which Mutates Input and Returns `None`', ar: 'استخدام `docs.reverse()` اللي بتغيّر الأصل وترجع `None`' },
          detail: {
            en: '`docs.reverse()` modifies `docs` in place and returns `None`. Use `list(reversed(docs))` or `docs[::-1]`.',
            ar: '`docs.reverse()` بترجع `None` وتغيّر القائمة الأصلية. استخدم `list(reversed(docs))` أو `docs[::-1]`.',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Dynamic Array `expand()` vs. Linked List Dynamic Growth', ar: 'توسيع المصفوفة الديناميكية (`expand`) مقابل النمو الديناميكي للقائمة المرتبطة' },
        similarity: {
          en: 'Both grow dynamically at runtime without knowing the final size up front.',
          ar: 'الاتنين بيكبروا ديناميكياً وقت التشغيل بدون معرفة الحجم النهائي مسبقاً.',
        },
        difference: {
          en: '**Dynamic Array** allocates a bigger contiguous block and **copies** all `n` items (`O(n)` spike) but keeps `O(1)` indexing. **Linked List** never copies old items — it allocates 1 node at a time (`O(1)`), at the cost of extra `next` pointers and no random indexing.',
          ar: '**المصفوفة الديناميكية** بتحجز بلوك أكبر وتنسخ كل العناصر (`O(n)`) لكن بتحافظ على الوصول المباشر `O(1)`. **القائمة المرتبطة** مش بتنسخ أي حاجة وبتحجز عقدة واحدة كل مرة، لكن بتستهلك مؤشرات إضافية وبدون وصول مباشر بالـ index.',
        },
      },
    },
  },

  /* ===================== DECK 5: STACK DATA STRUCTURE (Stack Data Structure.pptx) ===================== */
  {
    id: 'cs-stack-browser-back',
    moduleId: 'ds-stack',
    deckSource: 'Stack · Slide 9 (Array Stack)',
    sourceKind: 'official',
    title: {
      en: 'Stack Using Array: Browser Back Button (LIFO)',
      ar: 'Stack باستخدام المصفوفة: زر الرجوع في المتصفح (LIFO)',
    },
    scenario: {
      en: 'Slide 9 Exact Case Study: Each visited web page is pushed onto an array-based stack (`stack = []`). Pressing **Back** removes the last visited page (`LIFO`). Implement `push(value)`, `pop()`, `is_empty()`, `peek()`, and `display()` (returning the history list in bottom-to-top order).',
      ar: 'حالة شريحة 9 بالنص: كل صفحة تزورها بتتخزن في Stack مبني على مصفوفة (`stack = []`). الضغط على **Back** بيحذف آخر صفحة زرتها (`LIFO`). نفّذ `push(value)` و `pop()` و `is_empty()` و `peek()` و `display()`.',
    },
    requirements: [
      {
        en: 'Use module-level `stack = []` (matching Slide 9 deck style).',
        ar: 'استخدام `stack = []` على مستوى الملف (نفس أسلوب شريحة 9).',
      },
      {
        en: '`push(value)` appends `value` to `stack`.',
        ar: '`push(value)` تضيف الصفحة لنهاية `stack`.',
      },
      {
        en: '`pop()` returns `None` if `is_empty()`, else removes and returns the top page.',
        ar: '`pop()` ترجع `None` لو فارغ، وإلا تحذف وترجع آخر صفحة.',
      },
      {
        en: '`peek()` returns `None` if `is_empty()`, else returns `stack[-1]` without removing it.',
        ar: '`peek()` ترجع `None` لو فارغ، وإلا ترجع `stack[-1]` بدون حذفها.',
      },
    ],
    starterCode: `stack = []

def push(value):
    # TODO: add visited page to top of stack
    pass

def is_empty():
    # TODO: return True if stack has no pages
    pass

def pop():
    # TODO: guard empty stack -> return None, else pop top page
    pass

def peek():
    # TODO: guard empty stack -> return None, else return top page without removing
    pass

def display():
    # TODO: return a copy of stack history
    pass
`,
    hints: [
      {
        en: 'Push with `stack.append(value)`, pop with `stack.pop()`, peek with `stack[-1]`.',
        ar: 'الإضافة بـ `stack.append(value)`، الحذف بـ `stack.pop()`، والقراءة بـ `stack[-1]`.',
      },
      {
        en: 'In both `pop()` and `peek()`, check `if is_empty(): return None` first!',
        ar: 'في كل من `pop()` و `peek()`، افحص `if is_empty(): return None` الأول!',
      },
    ],
    tests: [
      {
        name: 'Browser Back Button follows strict LIFO order',
        description: {
          en: 'Visiting Google -> YouTube -> GitHub and pressing Back pops GitHub first, leaving YouTube on top.',
          ar: 'زيارة Google ثم YouTube ثم GitHub ثم Back تحذف GitHub وتترك YouTube في القمة.',
        },
        testCode: `stack.clear()
assert is_empty() is True
assert pop() is None
assert peek() is None
push("Google")
push("YouTube")
push("GitHub")
assert is_empty() is False
assert peek() == "GitHub"
assert display() == ["Google", "YouTube", "GitHub"]
assert pop() == "GitHub"
assert peek() == "YouTube"
assert pop() == "YouTube"
assert pop() == "Google"
assert is_empty() is True`,
      },
    ],
    modelAnswerCode: `stack = []

def push(value):
    stack.append(value)

def is_empty():
    return len(stack) == 0

def pop():
    if is_empty():
        print("Stack is empty. Cannot go back.")
        return None
    return stack.pop()

def peek():
    if is_empty():
        print("No pages in history")
        return None
    return stack[-1]

def display():
    print("Browser History:")
    for page in stack:
        print(page)
    return list(stack)`,
    modelWalkthrough: [
      {
        en: 'The **end** of the Python list (`stack[-1]`) acts as the Stack **Top**, so `push` (`append`) and `pop` (`stack.pop()`) both run in `O(1)` with zero shifting.',
        ar: '**نهاية** القائمة (`stack[-1]`) هي **قمة المكدس**، فـ `append()` و `pop()` بيشتغلوا في `O(1)` بدون أي إزاحة.',
      },
      {
        en: 'Both `pop()` and `peek()` call `is_empty()` first to prevent `IndexError` (Stack Underflow).',
        ar: 'كل من `pop()` و `peek()` بتفحص `is_empty()` الأول لمنع Stack Underflow.',
      },
      {
        en: '`peek()` reads `stack[-1]` without removing it, whereas `pop()` removes and returns it.',
        ar: '`peek()` بتقرأ `stack[-1]` بدون حذف، أما `pop()` فبتحذفه وترجّعه.',
      },
    ],
    styleNote: {
      en: 'Mirrors Slide 9 of `Stack Data Structure.pptx` line-for-line (`stack = []`, `append`, `pop`, `len(stack) == 0`, `stack[-1]`).',
      ar: 'يطابق كود شريحة 9 من `Stack Data Structure.pptx` سطراً بسطر.',
    },
    guide: {
      whyThisDs: {
        en: 'Browser Back navigation is inherently **LIFO** — you always return from the most recently visited page to the one right before it. A Python list implements an Array Stack in `O(1)` per operation.',
        ar: 'زر الرجوع في المتصفح طبيعته **LIFO** — دايماً بترجع من آخر صفحة زرتها للي قبلها مباشرة. وقائمة بايثون بتنفذ Array Stack في `O(1)` لكل عملية.',
      },
      dryRun: [
        {
          step: { en: 'Visit `"Google"`, `"YouTube"`, `"GitHub"` via `push()`.', ar: 'زيارة 3 صفحات متتالية بـ `push()`.' },
          state: 'stack = ["Google", "YouTube", "GitHub"] (top = "GitHub")',
        },
        {
          step: { en: '`peek()` shows current page `"GitHub"` without popping.', ar: '`peek()` تعرض الصفحة الحالية بدون حذفها.' },
          state: 'peek() -> "GitHub" | stack unchanged (len = 3)',
        },
        {
          step: { en: 'Press Back (`pop()`): removes `"GitHub"`; top becomes `"YouTube"`.', ar: 'الضغط على Back (`pop()`): يحذف `"GitHub"` وتصبح `"YouTube"` هي القمة.' },
          state: 'pop() -> "GitHub" | stack = ["Google", "YouTube"] (top = "YouTube")',
        },
      ],
      complexity: {
        time: 'O(1) push/pop/peek/is_empty · O(n) display',
        space: 'O(n) for n visited pages',
        note: {
          en: 'All 4 core stack operations run in `O(1)` because the top is at the end of the list.',
          ar: 'العمليات الأربع الأساسية في `O(1)` لأن القمة في نهاية القائمة.',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Using `insert(0, value)` / `pop(0)` Instead of `append()` / `pop()`', ar: 'استخدام `insert(0)` أو `pop(0)` بدل `append()` و `pop()`' },
          detail: {
            en: 'Treating index `0` as the top forces Python to shift every element on every push and pop — degrading Stack from `O(1)` to `O(n)`!',
            ar: 'جعل الفهرس `0` هو القمة بيجبر بايثون تزيح كل العناصر مع كل Push و Pop، وده بيدمر الأداء من `O(1)` لـ `O(n)`!',
          },
        },
        {
          title: { en: 'Confusing `peek()` With `pop()`', ar: 'الخلط بين `peek()` و `pop()`' },
          detail: {
            en: '`peek()` MUST NOT remove the element (`return stack[-1]`). Using `stack.pop()` inside `peek()` silently destroys the top of the stack!',
            ar: '`peek()` لازم تقرأ بس (`stack[-1]`) بدون حذف. لو استخدمت `pop()` جوه `peek()` هتدمر قمة المكدس!',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Array Stack (Top at End) vs. Linked List Stack (Top at `head`)', ar: 'Array Stack (القمة في النهاية) مقابل Linked List Stack (القمة عند `head`)' },
        similarity: {
          en: 'Both enforce strict LIFO and provide `O(1)` `push`, `pop`, `peek`, and `is_empty`.',
          ar: 'الاتنين بيطبقوا LIFO بدقة وبيدوك `O(1)` لكل العمليات الأساسية.',
        },
        difference: {
          en: '**Array Stack** puts `top` at the **END** (`stack[-1]`) to avoid `O(n)` shifting. **Linked List Stack** puts `top` at the **BEGINNING (`head`)** to avoid `O(n)` traversal!',
          ar: '**Array Stack** بيحط القمة في **النهاية** عشان يتجنب الإزاحة، أما **Linked List Stack** فبيحط القمة في **البداية (`head`)** عشان يتجنب المرور على القائمة!',
        },
      },
    },
  },

  {
    id: 'cs-stack-drawing-undo',
    moduleId: 'ds-stack',
    deckSource: 'Stack · Slide 11 (Linked List Stack)',
    sourceKind: 'official',
    title: {
      en: 'Stack Using Linked List: Undo Actions in a Drawing App',
      ar: 'Stack باستخدام القائمة المرتبطة: التراجع في تطبيق الرسم',
    },
    scenario: {
      en: 'Slide 11 Exact Case Study: In a drawing app, every action (`"draw line"`, `"draw circle"`, `"draw square"`) is pushed onto a **Linked-List Stack** (`head = None`, dict nodes `{"value": value, "next": None}`). Pressing **Undo** pops from `head` so the last action is undone first (`LIFO`).',
      ar: 'حالة شريحة 11 بالنص: في تطبيق رسم، كل حركة (`"draw line"`, `"draw circle"`, `"draw square"`) بتتضاف لـ **Stack بقائمة مرتبطة** (`head = None` وعقد قواميس `{"value": value, "next": None}`). وعند الضغط على **Undo** بنعمل `pop` من `head` عشان آخر حركة تتلغي أولاً (`LIFO`).',
    },
    requirements: [
      {
        en: 'Implement `create_node(value)` returning `{"value": value, "next": None}` and module-level `head = None`.',
        ar: 'تنفيذ `create_node(value)` يرجّع `{"value": value, "next": None}` مع `head = None`.',
      },
      {
        en: '`push(value)` inserts a new node at `head` in `O(1)` using `global head`.',
        ar: '`push(value)` يدرج عقدة جديدة عند `head` في `O(1)` باستخدام `global head`.',
      },
      {
        en: '`pop()` returns `None` if `head is None`, else removes `head` and returns its `"value"`.',
        ar: '`pop()` يرجّع `None` لو فارغ، وإلا يحذف `head` ويرجّع `"value"`.',
      },
      {
        en: '`is_empty()`, `peek()`, and `traverse()` (returning actions from top/head to bottom).',
        ar: 'تنفيذ `is_empty()` و `peek()` و `traverse()` (ترجّع الحركات من القمة للأسفل).',
      },
    ],
    starterCode: `def create_node(value):
    return {"value": value, "next": None}

head = None

def push(value):
    global head
    # TODO: create node, link new_node["next"] = head, update head = new_node
    pass

def is_empty():
    # TODO: return head is None
    pass

def pop():
    global head
    # TODO: if head is None return None; save head["value"], advance head, return removed
    pass

def peek():
    # TODO: if is_empty() return None; return head["value"]
    pass

def traverse():
    # TODO: walk from head to None and return list of values (top -> bottom)
    pass
`,
    hints: [
      {
        en: 'In `push`: ALWAYS write `new_node["next"] = head` BEFORE `head = new_node`.',
        ar: 'في `push`: اكتب `new_node["next"] = head` قبل `head = new_node` دايماً.',
      },
      {
        en: 'In `pop`: save `removed = head["value"]`, then `head = head["next"]`, then `return removed`.',
        ar: 'في `pop`: احفظ `removed = head["value"]` الأول وبعدين حرّك `head = head["next"]`.',
      },
    ],
    tests: [
      {
        name: 'Drawing App Undo pops actions in LIFO order from head',
        description: {
          en: 'Pushing line -> circle -> square places square at head and Undo removes square first.',
          ar: 'إضافة line ثم circle ثم square تضع square عند head والـ Undo يحذفها أولاً.',
        },
        testCode: `head = None
assert is_empty() is True
assert pop() is None
assert peek() is None
push("draw line")
push("draw circle")
push("draw square")
assert is_empty() is False
assert peek() == "draw square"
assert traverse() == ["draw square", "draw circle", "draw line"]
assert pop() == "draw square"
assert pop() == "draw circle"
assert peek() == "draw line"
assert pop() == "draw line"
assert is_empty() is True`,
      },
    ],
    modelAnswerCode: `def create_node(value):
    return {"value": value, "next": None}

head = None

def push(value):
    global head
    new_node = create_node(value)
    new_node["next"] = head
    head = new_node

def is_empty():
    return head is None

def pop():
    global head
    if head is None:
        print("Stack is empty")
        return None
    removed = head["value"]
    head = head["next"]
    return removed

def peek():
    if is_empty():
        print("Stack is empty")
        return None
    return head["value"]

def traverse():
    actions = []
    curr = head
    while curr is not None:
        actions.append(curr["value"])
        curr = curr["next"]
    return actions`,
    modelWalkthrough: [
      {
        en: 'Every `push(value)` prepends a new dict node at `head` in strict `O(1)` — no array resizing ever needed.',
        ar: 'كل `push(value)` بيضيف عقدة جديدة في بداية القائمة (`head`) في `O(1)` بدون أي إعادة تحجيم.',
      },
      {
        en: '`pop()` checks `head is None`, saves `removed = head["value"]`, advances `head = head["next"]`, and returns `removed`.',
        ar: '`pop()` بيتأكد إن `head` مش `None`، يحفظ القيمة، يحرك `head` للعقدة التالية، ويرجع القيمة المحذوفة.',
      },
      {
        en: '`traverse()` walks from `head` to `None`, so it naturally lists actions from most recent (top) to oldest (bottom).',
        ar: '`traverse()` بيمشي من `head` إلى `None`، فبيعرض الحركات تلقائياً من الأحدث (القمة) للأقدم.',
      },
    ],
    styleNote: {
      en: 'Mirrors Slide 11 of `Stack Data Structure.pptx` verbatim (`create_node` dict with `"value"` & `"next"`, plus `global head`). Note that the key name is `"value"` here (unlike Deck 4 DLL which used `"data"`).',
      ar: 'يطابق كود شريحة 11 من `Stack Data Structure.pptx` بالنص (`create_node` بمفتاحي `"value"` و `"next"` مع `global head`). انتبه إن المفتاح هنا `"value"` مش `"data"`.',
    },
    guide: {
      whyThisDs: {
        en: 'A drawing app can record hundreds or thousands of strokes without a fixed capacity cap. A Linked List Stack grows dynamically one node at a time and executes `push` and `pop` in guaranteed worst-case `O(1)` at `head`.',
        ar: 'تطبيق الرسم ممكن يسجل مئات الحركات بدون حد أقصى ثابت. الـ Stack بالقائمة المرتبطة بيكبر عقدة بعقدة وبينفذ `push` و `pop` في `O(1)` مضمونة عند `head`.',
      },
      dryRun: [
        {
          step: { en: '`push("draw line")` then `push("draw circle")` then `push("draw square")` at `head`.', ar: 'إضافة 3 حركات رسم متتالية عند `head`.' },
          state: 'head -> "draw square" -> "draw circle" -> "draw line" -> None',
        },
        {
          step: { en: 'Press Undo (`pop()`): saves `"draw square"`, moves `head` to `"draw circle"`.', ar: 'الضغط على Undo (`pop()`): يحذف `"draw square"` ويحرك `head` لـ `"draw circle"`.' },
          state: 'removed = "draw square" | head -> "draw circle" -> "draw line" -> None',
        },
        {
          step: { en: '`peek()` reads `head["value"]` (`"draw circle"`) without removing it.', ar: '`peek()` يقرأ `"draw circle"` بدون حذفها.' },
          state: 'peek() -> "draw circle"',
        },
      ],
      complexity: {
        time: 'O(1) push/pop/peek/is_empty · O(n) traverse',
        space: 'O(n) (value + next pointer per node)',
        note: {
          en: 'Guaranteed `O(1)` worst-case `push` (never triggers an `O(n)` array resize copy).',
          ar: '`O(1)` مضمونة حتى في أسوأ حالة (بدون أي نسخ `O(n)` زي المصفوفات).',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Mixing Up Dict Keys: `"value"` (Stack Slide 11) vs. `"data"` (DLL Deck 4)', ar: 'فخ الخلط بين اسم المفتاح: `"value"` (Stack شريحة 11) مقابل `"data"` (DLL)' },
          detail: {
            en: 'Slide 11 uses `{"value": value, "next": None}`, whereas Deck 4 DLL used `{"data": val, ...}`. Using the wrong key raises `KeyError`!',
            ar: 'شريحة 11 بتستخدم `"value"`، بينما سلايدز DLL كانت بتستخدم `"data"`. استخدام المفتاح الخطأ بيعمل `KeyError`!',
          },
        },
        {
          title: { en: 'Reversing Pointer Order in `push()` or Forgetting `global head`', ar: 'عكس ترتيب المؤشرات في `push()` أو نسيان `global head`' },
          detail: {
            en: 'Setting `head = new_node` before `new_node["next"] = head` creates an infinite self-loop! And forgetting `global head` leaves the real stack permanently `None`.',
            ar: 'تعديل `head` قبل ربط `new_node["next"]` بيعمل حلقة لا نهائية، ونسيان `global head` بيخلي المكدس فاضي طول الوقت.',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Linked-List Stack (`head`) vs. General SLL & DLL Undo (`tail`)', ar: 'Linked-List Stack عند `head` مقابل SLL العامة و DLL Undo عند `tail`' },
        similarity: {
          en: 'Uses the exact same node linking as SLL `insert_at_beginning` and `delete_first`, and solves Undo just like DLL Undo.',
          ar: 'بيستخدم نفس كود الإضافة والحذف في بداية SLL، وبيحل مشكلة الـ Undo زي DLL.',
        },
        difference: {
          en: 'Unlike a general **SLL**, a Stack forbids inserting/deleting in the middle or tail. Unlike **DLL Undo**, it needs only 1 pointer (`head`) and no `prev` links — saving memory when you only need LIFO Undo.',
          ar: 'عكس **SLL** العامة، الـ Stack ممنوع فيه الإضافة أو الحذف في النص أو الآخر. وعكس **DLL Undo**، بيحتاج مؤشر واحد بس (`head`) وبدون `prev` فبيوفر ذاكرة.',
        },
      },
    },
  },

  {
    id: 'cs-extra-stack-brackets',
    moduleId: 'ds-stack',
    deckSource: 'Extra Practice · Stack',
    sourceKind: 'extra',
    title: {
      en: 'Balanced Brackets & Expression Validator (Stack LIFO)',
      ar: 'فاحص الأقواس المتوازنة في التعبيرات البرمجية (Stack LIFO)',
    },
    scenario: {
      en: 'Exam-Style Extra #4 (classic Stack practical exam problem): Write `is_balanced(expr)` that checks whether every opening bracket `(`, `[`, `{` in a string is closed by the **matching** closing bracket `)`, `]`, `}` in the exact LIFO nesting order (e.g., `"({[]})"` -> `True`, `"([)]"` -> `False`).',
      ar: 'تدريب إضافي بمستوى الامتحان #4 (أشهر مسألة عملية على Stack): اكتب دالة `is_balanced(expr)` تفحص هل كل قوس مفتوح `(`, `[`, `{` بيتقفل بالقوس المطابق ليه `)`, `]`, `}` بنفس ترتيب LIFO الصحيح (مثلاً `"({[]})"` -> `True` و `"([)]"` -> `False`).',
    },
    requirements: [
      {
        en: 'Push every opening bracket `(`, `[`, `{` onto a stack.',
        ar: 'أضف كل قوس مفتوح `(`, `[`, `{` إلى الـ Stack.',
      },
      {
        en: 'When seeing a closing bracket `)`, `]`, `}`, if stack is empty OR top does not match, return `False`; else pop.',
        ar: 'عند رؤية قوس مغلق `)`, `]`, `}`: لو الـ Stack فاضي أو القمة مش مطابقة رجّع `False`، وإلا اعمل `pop()`.',
      },
      {
        en: 'Ignore non-bracket characters (like `a + (b * [c])`) and return `len(stack) == 0` at the end.',
        ar: 'تجاهل الحروف والأرقام الأخرى، وفي النهاية رجّع `len(stack) == 0`.',
      },
    ],
    starterCode: `def is_balanced(expr):
    # TODO: use a stack (list) + pairs dict to validate brackets
    pass
`,
    hints: [
      {
        en: 'Use `pairs = {")": "(", "]": "[", "}": "{"}` so checking a closing bracket is just `if not stack or stack[-1] != pairs[ch]: return False`.',
        ar: 'استخدم قاموس `pairs = {")": "(", "]": "[", "}": "{"}` عشان تقارن القمة بسرعة.',
      },
      {
        en: 'At the end of the loop, do NOT blindly `return True` — return `len(stack) == 0` in case unclosed brackets like `"((("` remain!',
        ar: 'في نهاية اللوب ماترجّعش `True` وخلاص — لازم ترجّع `len(stack) == 0` تحسباً لوجود أقواس مفتوحة لم تُغلق!',
      },
    ],
    tests: [
      {
        name: 'Valid nested & mixed expressions return True',
        description: {
          en: 'Handles nested brackets, empty string, and math expressions with variables.',
          ar: 'يتعامل مع الأقواس المتداخلة والنص الفارغ والتعبيرات الرياضية.',
        },
        testCode: `assert is_balanced("({[]})") is True
assert is_balanced("a + (b * [c - {d}])") is True
assert is_balanced("") is True`,
      },
      {
        name: 'Mismatched, crossed, or unclosed brackets return False',
        description: {
          en: 'Catches crossed order "([)]", stray closing ")", and unclosed "(()".',
          ar: 'يكتشف التداخل الخاطئ "([)]" والقوس المغلق الزائد ")" والقوس المفتوح غير المغلق "(()".',
        },
        testCode: `assert is_balanced("([)]") is False
assert is_balanced(")") is False
assert is_balanced("(()") is False
assert is_balanced("{[}") is False`,
      },
    ],
    modelAnswerCode: `def is_balanced(expr):
    stack = []
    pairs = {")": "(", "]": "[", "}": "{"}
    for ch in expr:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return len(stack) == 0`,
    modelWalkthrough: [
      {
        en: 'Each opening bracket `(`, `[`, `{` is pushed so the **most recently opened** bracket always sits at `stack[-1]`.',
        ar: 'كل قوس مفتوح بيتضاف للـ Stack بحيث يكون **آخر قوس اتفتح** دايماً في القمة `stack[-1]`.',
      },
      {
        en: 'When a closing bracket arrives, it MUST close the most recently opened bracket (`pairs[ch] == stack[-1]`). If the stack is empty or mismatched, return `False` immediately.',
        ar: 'لما ييجي قوس مغلق لازم يطابق آخر قوس مفتوح في القمة؛ لو المكدس فاضي أو مفيش تطابق نرجّع `False` فوراً.',
      },
      {
        en: 'Finally, `len(stack) == 0` guarantees no unclosed opening brackets were left behind.',
        ar: 'أخيراً `len(stack) == 0` بتضمن إن مفيش أي أقواس مفتوحة اتنست بدون إغلاق.',
      },
    ],
    guide: {
      whyThisDs: {
        en: 'Bracket nesting is pure **LIFO**: the last bracket opened MUST be the first bracket closed. A Stack tracks open brackets in exact reverse-closing order in `O(n)` time.',
        ar: 'تداخل الأقواس هو تطبيق مثالي لـ **LIFO**: آخر قوس اتفتح لازم يكون أول قوس يتقفل. والـ Stack بيحلها في مرور واحد `O(n)`.',
      },
      dryRun: [
        {
          step: { en: 'Scan `"([)]"`: push `"("`, then push `"["`.', ar: 'تتبع `"([)]"`: نضيف `"("` ثم `"["`.' },
          state: 'stack = ["(", "["] (top = "[")',
        },
        {
          step: { en: 'Next char is `")"`, which expects `"("`, but `stack[-1]` is `"["` -> mismatch!', ar: 'الحرف التالي `")"` متوقع `"("` لكن القمة `"["` -> خطأ!' },
          state: 'stack[-1] ("[" ) != pairs[")"] ("(") -> returns False immediately',
        },
      ],
      complexity: {
        time: 'O(n)',
        space: 'O(n)',
        note: {
          en: 'Each character is pushed and popped at most once (`O(n)` time); worst-case space is `O(n)` if all characters are opening brackets.',
          ar: 'كل حرف بيدخل ويخرج مرة واحدة على الأكثر (`O(n)` وقت و `O(n)` ذاكرة في أسوأ حالة).',
        },
      },
      practicalTraps: [
        {
          title: { en: 'Returning `True` Instead of `len(stack) == 0` at the End', ar: 'إرجاع `True` بدل `len(stack) == 0` في نهاية الدالة' },
          detail: {
            en: 'For `"(()"`, the loop finishes with `stack = ["("]` and never hits a mismatch — returning `True` gives a wrong answer! Always `return len(stack) == 0`.',
            ar: 'مع `"(()"` اللوب هيخلص من غير أي خطأ وفيه `"("` لسه في المكدس — لازم `return len(stack) == 0`.',
          },
        },
        {
          title: { en: 'Popping Before Checking `if not stack:` on Leading Closing Bracket `")"`', ar: 'عمل `pop()` بدون فحص `if not stack:` لما يبدأ النص بقوس مغلق `")"`' },
          detail: {
            en: 'Input `")"` hits `elif ch in pairs:` while `stack` is empty — checking `stack[-1]` without `if not stack:` crashes with `IndexError`!',
            ar: 'لو النص بدأ بـ `")"` والمكدس فاضي، قراءة `stack[-1]` بدون `if not stack:` هتعمل `IndexError`!',
          },
        },
      ],
      crossDsComparison: {
        comparedWith: { en: 'Stack (LIFO) vs. Simple Counter (`count += 1 / -= 1`)', ar: 'الـ Stack (LIFO) مقابل عدّاد بسيط (`count += 1 / -= 1`)' },
        similarity: {
          en: 'For a single bracket type like `"(()())"`, a counter can track how many are open.',
          ar: 'مع نوع واحد بس من الأقواس زي `"(()())"`، العدّاد البسيط يقدر يعد المفتوح والمقفول.',
        },
        difference: {
          en: 'With **multiple bracket types** (`()`, `[]`, `{}`), counters fail on crossed strings like `"([)]"` (counts both reach 0!). Only a **Stack** remembers **which** bracket opened most recently.',
          ar: 'مع **تعدد أنواع الأقواس** (`()`, `[]`, `{}`), العدّاد بيفشل مع `"([)]"` لأن العدد بيوصل لصفر! الـ **Stack** بس هو اللي بيفتكر **أي** قوس اتفتح آخر واحد.',
        },
      },
    },
  },
];
