import { StudyModule } from '../types';

export const TRACK1_MODULES: StudyModule[] = [
  /* ===================== DECK 1: DATA STRUCTURES BASICS ===================== */
  {
    id: 'ds-basics',
    track: 'python-ds',
    order: 1,
    badge: 'Deck 01',
    title: {
      en: 'Python & OOP Foundations for Data Structures',
      ar: 'أساسيات بايثون والبرمجة كائنية التوجه (OOP)',
    },
    subtitle: {
      en: 'Primitive vs. Non-Primitive, Control Flow, Functions, Classes, Encapsulation, Inheritance, Polymorphism & Abstraction',
      ar: 'الأنواع الأولية وغير الأولية، الجمل الشرطية والحلقات، الدوال، الكلاسات، التغليف، الوراثة، تعدد الأشكال والتجريد',
    },
    deckSource: 'Data Structures basics.pptx (24 Slides)',
    sections: [
      {
        id: 'basics-types',
        deckRef: 'Slides 2–7',
        title: {
          en: 'Primitive vs. Non-Primitive & Core Control Flow',
          ar: 'البيانات الأولية وغير الأولية وأساسيات التحكم في الكود',
        },
        summary: {
          en: 'Why every complex data structure is built out of primitive values plus loops, conditionals, and functions.',
          ar: 'إزاي كل هيكل بيانات معقد بيتبني فوق البيانات الأولية باستخدام الشروط والحلقات والدوال.',
        },
        deepWalkthrough: [
          {
            en: '**Primitive Data Structures** (`int`, `float`, `str`, `bool`) are the atomic building blocks provided directly by Python. **Non-Primitive Data Structures** combine primitives into organized collections — either **Linear** (`Array`, `Linked List`, `Stack`, `Queue`) or **Non-Linear** (`Trees`, `Graphs`, `Tables`, `Sets`).',
            ar: '**هياكل البيانات الأولية** (`int`, `float`, `str`, `bool`) هي الطوب الأساسي اللي بايثون بتديهولك جاهز. أما **غير الأولية** فهي التراكيب اللي بتجمع البيانات دي سوا — يا إما **خطية (Linear)** زي المصفوفة والقائمة المرتبطة، أو **غير خطية (Non-Linear)** زي الأشجار والرسوم البيانية.',
          },
          {
            en: 'In practical exams, `if-else` guards every edge case (like `if head is None:`), `for`/`while` loops traverse sequences, and `def` functions isolate operations so you can test each behavior independently.',
            ar: 'في الامتحان العملي، جملة `if-else` هي اللي بتحميك من الحالات الطرفية (زي لما القائمة تكون فاضية `if head is None:`)، والحلقات `for` و `while` بتلف على العناصر، والدوال `def` بتقسم الحل لخطوات منظمة سهلة الاختبار.',
          },
        ],
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'def check_positive(number):',
            note: {
              en: 'Slide 5 & 7 pattern: wrap decision logic inside a reusable function.',
              ar: 'أسلوب شرائح 5 و 7: حط منطق الفحص جوه دالة عشان تقدر تعيد استخدامها.',
            },
          },
          {
            code: '    if number > 0:',
            highlight: 'cyan',
            note: {
              en: 'Strict `>` means `0` goes to the `else` branch ("not positive").',
              ar: 'العلامة `>` معناها إن الصفر `0` هيروح لفرع `else` ("ليس موجباً").',
            },
          },
          {
            code: '        return "The number is positive."',
          },
          {
            code: '    else:',
          },
          {
            code: '        return "The number is not positive."',
          },
          {
            code: '',
          },
          {
            code: 'def square(number):',
            note: {
              en: 'Slide 7 exact example: `square(4)` returns `16`.',
              ar: 'مثال شريحة 7 بالنص: استدعاء `square(4)` بيرجع `16`.',
            },
          },
          {
            code: '    return number * number',
          },
        ],
        keyTable: {
          headers: ['Category', 'Examples', 'Memory / Organization'],
          rows: [
            ['Primitive', '`int`, `float`, `bool`, `str`', 'Single atomic value'],
            ['Non-Primitive (Linear)', '`Array`, `Linked List`, `Stack`, `Queue`', 'Sequential order (1-to-1)'],
            ['Non-Primitive (Non-Linear)', '`Tree`, `Graph`, `Table`, `Set`', 'Hierarchical or network links'],
          ],
        },
      },
      {
        id: 'basics-oop-encapsulation',
        deckRef: 'Slides 8–17',
        title: {
          en: 'Classes, Encapsulation (Access Modifiers) & Inheritance',
          ar: 'الكلاسات، التغليف ومحددات الوصول، والوراثة',
        },
        summary: {
          en: 'How Python models Blueprints (`class`) vs Instances (`object`), controls visibility (`public`, `_protected`, `__private`), and reuses code with `super()`.',
          ar: 'إزاي بايثون بتمثل القالب (`class`) مقابل الكائن (`object`)، وبتحمي البيانات بمحددات الوصول، وبتورّث الخصائص باستخدام `super()`.',
        },
        deepWalkthrough: [
          {
            en: 'A **Class** is the blueprint (e.g., `class Vehicle:`), while an **Object** is a concrete instance holding actual data (`my_car = Car("Red", "Toyota", 120, 4)`). Changing a class affects future objects; changing an object affects only that instance.',
            ar: '**الكلاس (Class)** هو التصميم أو القالب (زي `Vehicle`)، بينما **الكائن (Object)** هو نسخة فعلية ببيانات حقيقية (`my_car`). التعديل في الكلاس بيأثر على الكائنات، لكن تعديل كائن واحد بيأثر عليه هو بس.',
          },
          {
            en: '**Encapsulation** bundles attributes and methods inside a class and controls access with naming conventions: **Public** (`name` — accessible anywhere), **Protected** (`_name` — convention for internal & subclass use), and **Private** (`__name` — triggers Python **name mangling** to `_ClassName__name`, raising `AttributeError` on direct external access).',
            ar: '**التغليف (Encapsulation)** بيحمي البيانات جوه الكلاس عن طريق 3 مستويات: **عام (Public)** بدون شرطة سفلية، **محمي (Protected)** بشرطة واحدة `_` للاستخدام الداخلي والكلاسات الفرعية، و**خاص (Private)** بشرطتين `__` وده بيعمل **تغيير للاسم (Name Mangling)** فيمنع الوصول المباشر من بره الكلاس.',
          },
          {
            en: '**Inheritance** lets a child class (`class Car(Vehicle):`) inherit attributes and methods from a parent class, calling `super().__init__(...)` to reuse the parent constructor and overriding `display_info()` while still invoking `super().display_info()`.',
            ar: '**الوراثة (Inheritance)** بتخلي الكلاس الفرعي `Car(Vehicle)` يورث كل خصائص ودوال الكلاس الأب، ويستدعي `super().__init__` عشان ميعيدش كتابة الكود، ويقدر يضيف تفاصيل جديدة فوق `super().display_info()`.',
          },
        ],
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'class Vehicle:',
            note: {
              en: 'Exact Slide 17 Parent Class.',
              ar: 'الكلاس الأب من شريحة 17 بالنص.',
            },
          },
          {
            code: '    def __init__(self, color, brand, speed):',
          },
          {
            code: '        self.color = color',
          },
          {
            code: '        self.brand = brand',
          },
          {
            code: '        self.speed = speed',
          },
          {
            code: '    def display_info(self):',
          },
          {
            code: '        print(f"Brand: {self.brand}, Color: {self.color}, Speed: {self.speed} km/h")',
          },
          {
            code: '',
          },
          {
            code: 'class Car(Vehicle):',
            highlight: 'cyan',
            note: {
              en: '`Car` inherits from `Vehicle` by placing `Vehicle` inside parentheses.',
              ar: 'الكلاس `Car` بيورث من `Vehicle` بكتابته بين القوسين.',
            },
          },
          {
            code: '    def __init__(self, color, brand, speed, num_doors):',
          },
          {
            code: '        super().__init__(color, brand, speed)',
            highlight: 'emerald',
            note: {
              en: 'Calls parent constructor — do NOT pass `self` inside `super().__init__(...)`!',
              ar: 'يستدعي مُنشئ الأب — لاحظ إنك مش بتبعت `self` جوه `super().__init__`!',
            },
          },
          {
            code: '        self.num_doors = num_doors',
          },
          {
            code: '    def display_info(self):',
          },
          {
            code: '        super().display_info()',
          },
          {
            code: '        print(f"Number of Doors: {self.num_doors}")',
          },
        ],
        traps: [
          {
            title: {
              en: 'Private `__balance` Name Mangling Trap',
              ar: 'فخ المتغير الخاص `__balance` (Name Mangling)',
            },
            wrongCode: 'acc = Account(500)\nprint(acc.__balance)  # AttributeError!',
            rightCode: 'acc = Account(500)\nprint(acc.get_balance())  # Use a getter method',
            explanation: {
              en: 'Double underscore `__attr` is mangled by Python to `_ClassName__attr`. Accessing `acc.__balance` outside the class raises `AttributeError`.',
              ar: 'الشرطتين `__` بتخلي بايثون تغير الاسم داخلياً لـ `_ClassName__attr`، فلو حاولت تقراه مباشرة من بره هيطلع `AttributeError`.',
            },
          },
        ],
      },
      {
        id: 'basics-poly-abstraction',
        deckRef: 'Slides 18–22',
        title: {
          en: 'Polymorphism & Abstraction (ABC)',
          ar: 'تعدد الأشكال (Polymorphism) والتجريد (Abstraction)',
        },
        summary: {
          en: 'One interface with multiple implementations (`len()`, `+`, class polymorphism) and enforcing blueprints with `ABC` + `@abstractmethod`.',
          ar: 'واجهة واحدة بأكثر من تنفيذ (زي `len()` و `+` والكلاسات) وفرض العقد البرمجي باستخدام `ABC` و `@abstractmethod`.',
        },
        deepWalkthrough: [
          {
            en: '**Function Polymorphism**: Built-ins adapt to input type — `len("Python")` counts characters (`6`), `len([1, 2, 3])` counts items (`3`); `5 + 3` adds integers (`8`), while `"Hi " + "Ziad"` concatenates strings (`"Hi Ziad"`).',
            ar: '**تعدد الأشكال في الدوال**: دالة زي `len()` بتشتغل على النصوص والقوائم والقواميس كل واحد بطريقته، وعامل `+` بيجمع الأرقام ويدمج النصوص.',
          },
          {
            en: '**Class Polymorphism** (Slide 21): Different classes define methods with the **same name** (e.g., `speak()`). Put instances in a tuple `(Dog(), Cat())` and iterate with a `for` loop — each object executes its own implementation.',
            ar: '**تعدد الأشكال في الكلاسات** (شريحة 21): كلاسات مختلفة فيها نفس اسم الدالة، بتحط كائناتها في `tuple` وتلف عليها بـ `for` فكل كائن ينفذ طريقته الخاصة.',
          },
          {
            en: '**Abstraction** (Slide 22): Hides complex internals (like an ATM machine: you see Withdraw, not the bank database). Using `from abc import ABC, abstractmethod`, an abstract class **cannot be instantiated directly**, and any child class **must implement** all `@abstractmethod` methods.',
            ar: '**التجريد (Abstraction)** (شريحة 22): بيخفي التفاصيل المعقدة (زي ماكينة ATM بتعرضلك سحب وإيداع مش الكود الداخلي). باستخدام `ABC` و `@abstractmethod` مينفعش تعمل كائن مباشر من الكلاس المجرد، وأي كلاس فرعي ملزم ينفذ الدوال المجردة.',
          },
        ],
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'from abc import ABC, abstractmethod',
            note: {
              en: 'Required import from Python standard library `abc` module.',
              ar: 'الاستيراد الأساسي من مكتبة `abc` القياسية في بايثون.',
            },
          },
          {
            code: 'class Shape(ABC):',
            highlight: 'cyan',
          },
          {
            code: '    @abstractmethod',
            highlight: 'amber',
            note: {
              en: 'Forces every subclass to implement `area()` — instantiating `Shape()` raises `TypeError`!',
              ar: 'بيجبر أي كلاس فرعي يكتب دالة `area()` — ولو حاولت تعمل `Shape()` مباشرة هيطلع `TypeError`!',
            },
          },
          {
            code: '    def area(self):',
          },
          {
            code: '        pass',
          },
          {
            code: 'class Square(Shape):',
          },
          {
            code: '    def __init__(self, side):',
          },
          {
            code: '        self.side = side',
          },
          {
            code: '    def area(self):',
          },
          {
            code: '        return self.side * self.side',
          },
        ],
      },
    ],
  },

  /* ===================== DECK 2: ARRAYS ===================== */
  {
    id: 'ds-arrays',
    track: 'python-ds',
    order: 2,
    badge: 'Deck 02',
    title: {
      en: 'Arrays & Python Lists in Memory',
      ar: 'المصفوفات (Arrays) وقوائم بايثون في الذاكرة',
    },
    subtitle: {
      en: 'Contiguous memory, 0-based indexing, Python Array vs. List, shifting cost O(n), and all deck operations',
      ar: 'الذاكرة المتجاورة، الفهرسة من صفر، الفرق بين Array و List في بايثون، وتكلفة الإزاحة O(n)',
    },
    deckSource: 'Data Structure Arrays.pptx (8 Slides)',
    sections: [
      {
        id: 'arrays-memory',
        deckRef: 'Slides 2–5',
        title: {
          en: 'Contiguous Memory, Array vs. List & Operations',
          ar: 'الذاكرة المتجاورة، الفرق بين Array و List، والعمليات الأساسية',
        },
        summary: {
          en: 'Why reading `arr[i]` is instant O(1), while inserting or deleting in the middle costs O(n) due to shifting.',
          ar: 'ليه القراءة بالـ index سريعة جداً O(1)، بينما الإضافة أو الحذف في النص بتكلف O(n) بسبب الإزاحة.',
        },
        deepWalkthrough: [
          {
            en: 'A classic **Array** has four defining traits (Slide 3): **Fixed size**, **Homogeneous elements** (same data type), **0-based indexed access**, and **Contiguous memory** (elements sit side-by-side in RAM).',
            ar: '**المصفوفة (Array)** لها 4 خصائص أساسية (شريحة 3): **حجم ثابت**، **عناصر متجانسة** من نفس النوع، **وصول مباشر بالفهرس** يبدأ من `0`، و**ذاكرة متجاورة** جنب بعض في الرام.',
          },
          {
            en: 'In Python (Slide 4), `array.array` stores homogeneous typed values using **less memory** and faster numerical operations, whereas a Python **`list`** can hold mixed types and grows/shrinks dynamically at the cost of higher memory overhead.',
            ar: 'في بايثون (شريحة 4)، `array.array` بيخزن نوع واحد فقط وبيوفر ذاكرة وأسرع في الأرقام، أما **`list`** فمرنة وبتشيل أنواع مختلفة وبتكبر وتصغر ديناميكياً لكن بتستهلك ذاكرة أكتر.',
          },
        ],
        analogy: {
          en: 'Think of an Array as **numbered cinema seats in one row**: finding seat #8 takes 1 second (`O(1)`), but squeezing a new person into seat #2 forces everyone from seat #2 to the end to stand up and shift right (`O(n)`).',
          ar: 'تخيّل المصفوفة زي **صف كراسي مرقّمة في السينما**: لو عايز كرسي رقم 8 بتروحله فوراً (`O(1)`)، لكن لو عايز تقعّد حد جديد في كرسي رقم 2 لازم كل اللي بعده يقوموا يتزحزحوا كرسي لليمين (`O(n)`).',
        },
        visualizerId: 'array-ops',
        keyTable: {
          headers: ['Operation', 'Python List Method', 'Time Complexity', 'Why?'],
          rows: [
            ['Access / Update by index', '`arr[i]` / `arr[i] = x`', '`O(1)`', 'Direct address calculation'],
            ['Insert / Delete at end', '`arr.append(x)` / `arr.pop()`', '`O(1)` amortized', 'No shifting needed'],
            ['Insert / Delete at start or middle', '`arr.insert(i, x)` / `arr.pop(i)`', '`O(n)`', 'Must shift all elements to the right'],
            ['Linear Search', '`x in arr` / `arr.index(x)`', '`O(n)`', 'Must check elements one by one'],
            ['Sort', '`arr.sort()`', '`O(n log n)`', 'Timsort algorithm'],
          ],
        },
        traps: [
          {
            title: {
              en: 'Middle Index & `remove()` vs `pop()` Trap',
              ar: 'فخ الفرق بين `remove(value)` و `pop(index)`',
            },
            wrongCode: 'nums = [10, 20, 30, 40, 50]\nnums.remove(2)  # ValueError! 2 is not in list',
            rightCode: 'nums = [10, 20, 30, 40, 50]\nnums.pop(2)     # Removes index 2 (value 30)\nnums.pop()      # Removes last element (50)',
            explanation: {
              en: '`remove(x)` searches for the **value** `x` (raises `ValueError` if missing), whereas `pop(i)` deletes by **index** `i` (defaulting to the last element when called as `pop()`).',
              ar: 'دالة `remove(x)` بتدور على **القيمة** `x`، أما `pop(i)` فبتحذف حسب **الموقع (index)**، ولو ناديتها فاضية `pop()` بتمسح آخر عنصر.',
            },
          },
        ],
      },
    ],
  },

  /* ===================== DECK 3: SINGLY LINKED LIST ===================== */
  {
    id: 'ds-sll',
    track: 'python-ds',
    order: 3,
    badge: 'Deck 03',
    title: {
      en: 'Singly & Circular Linked Lists',
      ar: 'القوائم المرتبطة الأحادية والدائرية (SLL)',
    },
    subtitle: {
      en: 'Non-contiguous nodes, Array vs. Linked List, Insert (begin/middle/end), Delete (first/specific/last), Traverse & Search',
      ar: 'العقد غير المتجاورة، المقارنة مع المصفوفة، الإدراج والحذف في البداية والمنتصف والنهاية، المرور والبحث',
    },
    deckSource: 'linked list.pptx (17 Slides)',
    sections: [
      {
        id: 'sll-structure',
        deckRef: 'Slides 1–8',
        title: {
          en: 'Nodes, Pointers, Types & Array vs. Linked List',
          ar: 'بنية العقدة، أنواع القوائم المرتبطة، والمقارنة مع المصفوفة',
        },
        summary: {
          en: 'Dynamic memory allocation without shifting: how each Node holds `data` + `next` pointer, and when to choose a Linked List over an Array.',
          ar: 'إزاي القائمة المرتبطة بتكبر وتصغر بدون إزاحة، وإمتى تختارها بدل المصفوفة.',
        },
        deepWalkthrough: [
          {
            en: 'A **Linked List** is a linear data structure of **Nodes** scattered anywhere in RAM. Each Singly Linked List node holds two fields: **`data`** (the payload) and **`next`** (a reference to the next node, ending with `None`).',
            ar: '**القائمة المرتبطة (Linked List)** هي سلسلة من **العقد (Nodes)** مش شرط تكون جنب بعض في الذاكرة. كل عقدة فيها حاجتين: **البيانات (`data`)** ومؤشر **التالي (`next`)** اللي بيشاور على العقدة اللي بعدها، وآخر عقدة بتشاور على `None`.',
          },
          {
            en: 'The 4 types covered in Slides 4–7: **Singly** (one-way, ends in `None`), **Doubly** (`prev` + `next`), **Circular** (last node points back to `head`), and **Doubly Circular** (last `next` → `head` AND `head.prev` → last).',
            ar: 'الـ 4 أنواع في الشرائح: **أحادية (Singly)** في اتجاه واحد، **مزدوجة (Doubly)** باتجاهين، **دائرية (Circular)** آخر عقدة ترجع لـ `head`، و**مزدوجة دائرية (Doubly Circular)**.',
          },
        ],
        keyTable: {
          headers: ['Feature', 'Array', 'Linked List'],
          rows: [
            ['Memory layout', 'Contiguous block', 'Non-contiguous (individual nodes)'],
            ['Size', 'Fixed (or expensive resize)', 'Dynamic (grows/shrinks at runtime)'],
            ['Random Access `arr[i]`', '`O(1)` instant', '`O(n)` sequential traversal from `head`'],
            ['Insert / Delete at head', '`O(n)` (shift all)', '`O(1)` (rewire 1–2 pointers)'],
            ['Insert / Delete in middle', '`O(n)` shifting', 'Pointer rewiring is `O(1)` once predecessor is found'],
          ],
        },
      },
      {
        id: 'sll-operations',
        deckRef: 'Slides 9–17',
        title: {
          en: 'All SLL Operations: Insert, Delete, Traverse & Search',
          ar: 'جميع عمليات القائمة الأحادية: الإدراج، الحذف، المرور، والبحث',
        },
        summary: {
          en: 'Master pointer rewiring order so you never orphan the list or crash on empty / 1-node edge cases.',
          ar: 'اتقن ترتيب تعديل المؤشرات عشان القائمة متتقطعش منك ولا يضرب معاك خطأ في الحالات الطرفية.',
        },
        deepWalkthrough: [
          {
            en: '**Insert at Beginning** (`O(1)`): Create `new_node`, set `new_node.next = self.head` **FIRST**, then `self.head = new_node`.',
            ar: '**الإدراج في البداية (`O(1)`)**: أنشئ `new_node`، خلي `new_node.next = self.head` **الأول**، وبعدها حرّك `self.head = new_node`.',
          },
          {
            en: '**Insert at End** (`O(n)` without tail): If `self.head is None`, `self.head = new_node`. Otherwise loop `while curr.next:` until `curr` stops at the **last node** (NOT `None`!), then set `curr.next = new_node`.',
            ar: '**الإدراج في النهاية**: لو القائمة فاضية خلي `self.head = new_node`. غير كده لف بشرط `while curr.next:` عشان تقف عند **آخر عقدة** (مش عند `None`!)، وبعدها `curr.next = new_node`.',
          },
          {
            en: '**Delete Specific Node** (e.g., Train Coach `C2` or Student `103`): Handle 3 cases: (1) Empty list → return, (2) Target is at `head` → `self.head = self.head.next`, (3) Target is after `curr` → find `curr` where `curr.next.data == target`, then bypass with `curr.next = curr.next.next`.',
            ar: '**حذف عقدة معينة**: عندك 3 حالات لازم تعالجهم: (1) القائمة فاضية، (2) الهدف هو أول عقدة `head` فبتحرك `self.head = self.head.next`، (3) الهدف في النص أو الآخر فبتوقف `curr` عند العقدة اللي قبله وتعمل `curr.next = curr.next.next`.',
          },
        ],
        visualizerId: 'sll-ops',
        codeLanguage: 'python',
        annotatedCode: [
          { code: 'class Node:' },
          { code: '    def __init__(self, data):' },
          { code: '        self.data = data' },
          { code: '        self.next = None' },
          { code: '' },
          { code: 'class SinglyLinkedList:' },
          { code: '    def __init__(self):' },
          { code: '        self.head = None' },
          { code: '' },
          {
            code: '    def insert_at_beginning(self, data):',
            highlight: 'cyan',
            note: {
              en: 'Hospital Queue Case Study: Critical patient Omar enters first.',
              ar: 'حالة طابور المستشفى: المريض الحرج Omar يدخل الأول.',
            },
          },
          { code: '        new_node = Node(data)' },
          {
            code: '        new_node.next = self.head',
            highlight: 'emerald',
            note: {
              en: 'ALWAYS connect `new_node.next` before reassigning `self.head`!',
              ar: 'دايماً اربط `new_node.next` قبل ما تغير `self.head`!',
            },
          },
          { code: '        self.head = new_node' },
          { code: '' },
          {
            code: '    def delete_node(self, target):',
            highlight: 'amber',
            note: {
              en: 'Train Coach C2 & Course Waiting Line Case Studies.',
              ar: 'حالة عربة القطار C2 وحالة طابور تسجيل الكورسات.',
            },
          },
          { code: '        if self.head is None:' },
          { code: '            return' },
          { code: '        if self.head.data == target:' },
          { code: '            self.head = self.head.next' },
          { code: '            return' },
          { code: '        curr = self.head' },
          {
            code: '        while curr.next and curr.next.data != target:',
            highlight: 'cyan',
            note: {
              en: 'Check `curr.next` BEFORE `curr.next.data` so missing targets never crash with `AttributeError`!',
              ar: 'افحص `curr.next` قبل `curr.next.data` عشان لو القيمة مش موجودة ميضربش `AttributeError`!',
            },
          },
          { code: '            curr = curr.next' },
          { code: '        if curr.next:' },
          { code: '            curr.next = curr.next.next' },
        ],
        traps: [
          {
            title: {
              en: 'Looping `while curr:` instead of `while curr.next:` on Insert-at-End',
              ar: 'فخ استخدام `while curr:` بدل `while curr.next:` عند الإضافة في الآخر',
            },
            wrongCode: 'curr = self.head\nwhile curr:\n    curr = curr.next\ncurr.next = new_node  # AttributeError: NoneType has no attribute next!',
            rightCode: 'curr = self.head\nwhile curr.next:\n    curr = curr.next\ncurr.next = new_node  # curr is the actual last node!',
            explanation: {
              en: 'When `while curr:` finishes, `curr` is `None` — you walked right off the end of the list! Use `while curr.next:` to stop ON the last node.',
              ar: 'لما حلقة `while curr:` تخلص، بيكون `curr` وصل لـ `None` وعدّى آخر عقدة! استخدم `while curr.next:` عشان تقف فوق آخر عقدة.',
            },
          },
        ],
      },
    ],
  },

  /* ===================== DECK 4: DOUBLY LINKED LIST ===================== */
  {
    id: 'ds-dll',
    track: 'python-ds',
    order: 4,
    badge: 'Deck 04',
    title: {
      en: 'Doubly Linked List (DLL) — Dict & OOP Styles',
      ar: 'القائمة المرتبطة المزدوجة (DLL) — أسلوب القاموس والكلاسات',
    },
    subtitle: {
      en: '`prev` & `next` pointers, O(1) `push_front`/`push_back`/`pop_front`/`pop_back`, forward/backward display & 1-based Search',
      ar: 'مؤشرا `prev` و `next`، عمليات الإضافة والحذف في O(1)، الطباعة للأمام والخلف، والبحث بترقيم يبدأ من 1',
    },
    deckSource: 'Doubly Linked List (DLL).pptx (19 Slides)',
    sections: [
      {
        id: 'dll-core',
        deckRef: 'Slides 1–11',
        title: {
          en: 'DLL Structure: `push_front`, `push_back`, `pop_front`, `pop_back`',
          ar: 'بنية القائمة المزدوجة وعمليات الإضافة والحذف من الطرفين',
        },
        summary: {
          en: 'Why adding a `prev` pointer + tracking `tail` upgrades `pop_back` from O(n) to O(1) — mirroring the exact deck Python style.',
          ar: 'ليه إضافة مؤشر `prev` مع الاحتفاظ بـ `tail` بيخلّي `pop_back` تشتغل في O(1) بدل O(n) — بنفس أسلوب الكود في السلايدز.',
        },
        deepWalkthrough: [
          {
            en: 'Each **DLL node** stores **3 fields**: `prev`, `data`, and `next`. In the official DLL deck, slides 7, 11, 13, 15, and 18 implement nodes as **Python dictionaries** (`{"data": value, "prev": None, "next": None}`) with `global head, tail`, while slides 5 & 9 show OOP `class` methods (`insert_at_begin`, `delete_at_begin`).',
            ar: 'كل عقدة في **DLL** فيها 3 حقول: `prev` و `data` و `next`. في سلايدز المادة، الشرائح 7 و 11 و 13 و 15 و 18 بتستخدم **أسلوب القاموس (dict)** مع `global head, tail`، بينما شرائح 5 و 9 بتعرض أسلوب الكلاس (`self.head`).',
          },
          {
            en: 'Every DLL modification must carefully handle **3 edge cases**: (1) **Empty list** (`head is None` / `tail is None`), (2) **Single-node list** (`head == tail` → deleting sets BOTH `head = tail = None`), and (3) **Multi-node list** (remember to sever `head["prev"] = None` after `pop_front` and `tail["next"] = None` after `pop_back`!).',
            ar: 'أي عملية تعديل في DLL لازم تعالج **3 حالات**: (1) القائمة فاضية، (2) القائمة فيها عقدة واحدة (`head == tail` فالحذف بيخلي الاتنين `None`)، و (3) أكتر من عقدة (لا تنسَ تصفير `head["prev"] = None` بعد `pop_front` و `tail["next"] = None` بعد `pop_back`).',
          },
        ],
        visualizerId: 'dll-ops',
        codeLanguage: 'python',
        annotatedCode: [
          {
            code: 'head = None',
            note: {
              en: 'Exact Deck Style (Slides 7, 11, 13, 15, 18): dict-based node helper + global `head, tail`.',
              ar: 'نفس أسلوب السلايدز بالظبط: دالة بتنشئ قاموس للعقدة مع متغيرين `head, tail`.',
            },
          },
          { code: 'tail = None' },
          { code: '' },
          { code: 'def node(value):' },
          { code: '    return {"data": value, "prev": None, "next": None}' },
          { code: '' },
          {
            code: 'def push_back(value):',
            highlight: 'cyan',
            note: {
              en: 'Slide 7 exact code (Bus Passengers Case Study).',
              ar: 'كود شريحة 7 بالنص (حالة ركاب الأتوبيس).',
            },
          },
          { code: '    global head, tail' },
          { code: '    new_node = node(value)' },
          { code: '    if tail is None:  # empty' },
          { code: '        head = tail = new_node' },
          { code: '    else:' },
          { code: '        tail["next"] = new_node' },
          { code: '        new_node["prev"] = tail' },
          { code: '        tail = new_node' },
          { code: '' },
          {
            code: 'def pop_back():',
            highlight: 'emerald',
            note: {
              en: 'Slide 11 exact code (Train Carriage Maintenance Case Study).',
              ar: 'كود شريحة 11 بالنص (حالة إزالة آخر عربة قطار).',
            },
          },
          { code: '    global head, tail' },
          { code: '    if tail is None:' },
          { code: '        return' },
          { code: '    if head == tail:  # only one node' },
          { code: '        head = tail = None' },
          { code: '    else:' },
          { code: '        tail = tail["prev"]' },
          {
            code: '        tail["next"] = None',
            highlight: 'amber',
            note: {
              en: 'Severs the forward pointer so `display_from_head()` stops at the new tail!',
              ar: 'يقطع الرابط الأمامي عشان الطباعة للأمام تقف عند الـ `tail` الجديد!',
            },
          },
        ],
        styleNote: {
          en: 'OOP equivalent note: In class-based style (Slides 5 & 9), `tail["prev"]` simply becomes `self.tail.prev` and `node(value)` becomes `Node(value)`.',
          ar: 'ملاحظة على أسلوب الكلاس: في أسلوب `class` (شرائح 5 و 9)، بدل `tail["prev"]` بنكتب `self.tail.prev` وبدل `node(value)` بنكتب `Node(value)`.',
        },
      },
      {
        id: 'dll-traverse-search',
        deckRef: 'Slides 12–18',
        title: {
          en: 'Forward/Backward Traversal & 1-Based Search',
          ar: 'المرور للأمام وللخلف والبحث بترقيم يبدأ من 1',
        },
        summary: {
          en: 'Walking `head -> next` (`display_from_head`), walking `tail -> prev` (`display_from_tail`), and returning 1-based position or `-1` in `search(value)`.',
          ar: 'المرور من `head` باستخدام `next`، والمرور العكسي من `tail` باستخدام `prev`، ودالة البحث اللي بترجع الموقع بدءاً من 1 أو `-1`.',
        },
        deepWalkthrough: [
          {
            en: '`display_from_head()` starts at `temp = head` and advances `temp = temp["next"]` (Teacher Attendance List, Slide 13). `display_from_tail()` starts at `temp = tail` and moves backward via `temp = temp["prev"]` (Music Player last-played → first, Slide 15).',
            ar: 'دالة `display_from_head()` بتبدأ من `head` وتمشي بـ `temp["next"]` (كشف الحضور، شريحة 13). ودالة `display_from_tail()` بتبدأ من `tail` وترجع بـ `temp["prev"]` (مشغل الموسيقى من آخر أغنية للأولى، شريحة 15).',
          },
          {
            en: 'Watch the **1-based position** in `search(value)` (Slide 17–18 Warehouse Case Study): `position` starts at **`1`** (not `0`!), increments each step, returns `position` on match, and returns **`-1`** if `temp` reaches `None`.',
            ar: 'خلي بالك من الترقيم في دالة `search(value)` (شريحة 17–18 حالة المخزن): المتغير `position` بيبدأ من **`1`** (مش `0`!)، ولو العنصر مش موجود بترجع **`-1`**.',
          },
        ],
        codeLanguage: 'python',
        annotatedCode: [
          { code: 'def display_from_head():' },
          { code: '    temp = head' },
          { code: '    while temp:' },
          { code: '        print(temp["data"])' },
          { code: '        temp = temp["next"]' },
          { code: '' },
          { code: 'def display_from_tail():' },
          { code: '    temp = tail' },
          { code: '    while temp:' },
          { code: '        print(temp["data"])' },
          { code: '        temp = temp["prev"]' },
          { code: '' },
          {
            code: 'def search(value):',
            highlight: 'cyan',
            note: {
              en: 'Slide 18 exact code: returns 1-based position or `-1` if absent.',
              ar: 'كود شريحة 18 بالنص: بيرجع الموقع بدءاً من 1 أو `-1` لو مش موجود.',
            },
          },
          { code: '    temp = head' },
          { code: '    position = 1' },
          { code: '    while temp:' },
          { code: '        if temp["data"] == value:' },
          { code: '            return position' },
          { code: '        temp = temp["next"]' },
          { code: '        position += 1' },
          { code: '    return -1  # value not found' },
        ],
      },
    ],
  },
];
