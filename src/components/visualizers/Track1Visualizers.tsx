import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, ArrowRight, ArrowLeftRight, Plus, Minus, Eye, HelpCircle } from 'lucide-react';
import { Lang } from '../../types';
import { RichText } from '../RichText';

interface VisualizerProps {
  lang: Lang;
}

/* =========================== 1. ARRAY OPERATIONS VISUALIZER =========================== */
interface ArrayStep {
  title: { en: string; ar: string };
  codeLine: string;
  items: (string | number | null)[];
  highlightIdx: number[];
  shiftedIdx?: number[];
  note: { en: string; ar: string };
}

const ARRAY_SCENARIOS: Record<
  'insert-mid' | 'delete-last',
  { label: { en: string; ar: string }; steps: ArrayStep[] }
> = {
  'insert-mid': {
    label: { en: 'Insert 99 at Middle (Index 2)', ar: 'إدراج 99 في المنتصف (Index 2)' },
    steps: [
      {
        title: { en: 'Initial Contiguous Array (5 integers)', ar: 'المصفوفة الابتدائية المتجاورة (5 أرقام)' },
        codeLine: 'nums = [10, 20, 30, 40, 50]',
        items: [10, 20, 30, 40, 50],
        highlightIdx: [],
        note: {
          en: 'All elements sit in contiguous memory slots (addresses 1000..1016). Index 2 currently holds `30`.',
          ar: 'كل العناصر متخزنة جنب بعض في الذاكرة (عناوين متجاورة). الخانة رقم `2` فيها حالياً `30`.',
        },
      },
      {
        title: { en: 'Shift Elements Right to Free Index 2', ar: 'إزاحة العناصر لليمين لتفريغ Index 2' },
        codeLine: '# nums.insert(2, 99) shifts indices 4 → 3 → 2 right',
        items: [10, 20, null, 30, 40, 50],
        highlightIdx: [2],
        shiftedIdx: [3, 4, 5],
        note: {
          en: 'Because arrays are contiguous, `50`, `40`, and `30` MUST shift one slot right — this costs **O(n)** time.',
          ar: 'عشان الـ Array متجاور في الذاكرة، لازم نعمل إزاحة لـ `50` و `40` و `30` خطوة لليمين — وده بيكلف وقت **O(n)**.',
        },
      },
      {
        title: { en: 'Write 99 into Index 2', ar: 'كتابة 99 في الخانة رقم 2' },
        codeLine: 'nums.insert(2, 99)  # -> [10, 20, 99, 30, 40, 50]',
        items: [10, 20, 99, 30, 40, 50],
        highlightIdx: [2],
        note: {
          en: 'Now `nums[2] == 99`, and the array length increased from `5` to `6`.',
          ar: 'دلوقتي `nums[2] == 99` وطول المصفوفة زاد من `5` إلى `6`.',
        },
      },
    ],
  },
  'delete-last': {
    label: { en: 'Delete Last Element (pop)', ar: 'حذف آخر عنصر (pop)' },
    steps: [
      {
        title: { en: 'Before Deleting Last Element', ar: 'قبل حذف آخر عنصر' },
        codeLine: 'nums = [10, 20, 99, 30, 40, 50]',
        items: [10, 20, 99, 30, 40, 50],
        highlightIdx: [5],
        note: {
          en: 'Target to remove is the last element `50` at index `5`.',
          ar: 'الهدف هو حذف آخر عنصر `50` الموجود في Index `5`.',
        },
      },
      {
        title: { en: 'Pop Last Element — O(1) No Shifting!', ar: 'حذف آخر عنصر في O(1) بدون إزاحة!' },
        codeLine: 'nums.pop()  # removes 50 with zero shifts',
        items: [10, 20, 99, 30, 40],
        highlightIdx: [],
        note: {
          en: 'Deleting from the end needs **zero shifts**, so it runs in **O(1)** time. Final list: `[10, 20, 99, 30, 40]`.',
          ar: 'الحذف من الآخر مش محتاج أي إزاحة، فبيحصل في وقت **O(1)**. النتيجة النهائية: `[10, 20, 99, 30, 40]`.',
        },
      },
    ],
  },
};

export const ArrayOpsVisualizer: React.FC<VisualizerProps> = ({ lang }) => {
  const [scenario, setScenario] = useState<'insert-mid' | 'delete-last'>('insert-mid');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = ARRAY_SCENARIOS[scenario].steps;
  const step = steps[stepIdx];

  return (
    <div className="my-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950 p-3.5 text-slate-100 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
          {lang === 'ar' ? 'محاكي ذاكرة المصفوفة (خطوة بخطوة)' : 'Interactive Array Memory Visualizer'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['insert-mid', 'delete-last'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setScenario(k);
                setStepIdx(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                scenario === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {ARRAY_SCENARIOS[k].label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Memory Boxes */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2 py-3" dir="ltr">
        {step.items.map((val, idx) => {
          const isHl = step.highlightIdx.includes(idx);
          const isShifted = step.shiftedIdx?.includes(idx);
          return (
            <div key={idx} className="flex flex-col items-center">
              <span className="mb-1 font-mono text-[10px] text-slate-500">0x{1000 + idx * 4}</span>
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold transition-all ${
                  isHl
                    ? 'scale-105 border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-lg shadow-cyan-500/20'
                    : isShifted
                    ? 'border-amber-400 bg-amber-500/15 text-amber-200'
                    : 'border-slate-700 bg-slate-900 text-slate-200'
                }`}
              >
                {val === null ? '___' : val}
              </div>
              <span className="mt-1 font-mono text-xs text-slate-400">[{idx}]</span>
            </div>
          );
        })}
      </div>

      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-cyan-300" dir="ltr">
        {step.codeLine}
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm text-slate-200 ${
          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <div className="mb-1 text-xs font-bold text-cyan-400">
          Step {stepIdx + 1}/{steps.length}: {step.title[lang]}
        </div>
        <RichText text={step.note[lang]} lang={lang} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'ar' ? 'إعادة' : 'Reset'}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            {lang === 'ar' ? 'السابق' : 'Prev'}
          </button>
          <button
            type="button"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-40"
          >
            {lang === 'ar' ? 'التالي' : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================== 2. SINGLY LINKED LIST VISUALIZER =========================== */
interface SllNode {
  data: string;
  addr: string;
  highlight?: 'cyan' | 'amber' | 'rose' | 'emerald';
}

interface SllStep {
  title: { en: string; ar: string };
  codeLine: string;
  nodes: SllNode[];
  headIdx: number | null;
  currIdx?: number | null;
  floatingNode?: SllNode;
  note: { en: string; ar: string };
}

const SLL_SCENARIOS: Record<
  'insert-begin' | 'delete-specific',
  { label: { en: string; ar: string }; steps: SllStep[] }
> = {
  'insert-begin': {
    label: { en: 'Insert Critical Patient "Omar" at Beginning', ar: 'إدراج المريض الحرج "Omar" في البداية' },
    steps: [
      {
        title: { en: 'Initial Hospital Queue', ar: 'طابور المستشفى الابتدائي' },
        codeLine: '# head -> [Ahmed] -> [Salma] -> None',
        nodes: [
          { data: 'Ahmed', addr: '0x201' },
          { data: 'Salma', addr: '0x504' },
        ],
        headIdx: 0,
        note: {
          en: '`head` points to `Ahmed`. Notice nodes are NOT in contiguous addresses (`0x201`, `0x504`).',
          ar: 'المؤشر `head` بيشاور على `Ahmed`. لاحظ إن العقد مش متجاورة في الذاكرة (`0x201`, `0x504`).',
        },
      },
      {
        title: { en: 'Step 1: Create new_node("Omar")', ar: 'خطوة 1: إنشاء عقدة جديدة Omar' },
        codeLine: 'new_node = Node("Omar")',
        nodes: [
          { data: 'Ahmed', addr: '0x201' },
          { data: 'Salma', addr: '0x504' },
        ],
        headIdx: 0,
        floatingNode: { data: 'Omar', addr: '0x912', highlight: 'emerald' },
        note: {
          en: 'A brand new node `Omar` is allocated in memory with `next = None`.',
          ar: 'اتحجزت عقدة جديدة اسمها `Omar` في الذاكرة ومؤشر `next` بتاعها حالياً `None`.',
        },
      },
      {
        title: { en: 'Step 2: Link new_node.next = head FIRST!', ar: 'خطوة 2: اربط new_node.next = head الأول!' },
        codeLine: 'new_node.next = head  # MUST come before moving head!',
        nodes: [
          { data: 'Omar', addr: '0x912', highlight: 'emerald' },
          { data: 'Ahmed', addr: '0x201', highlight: 'cyan' },
          { data: 'Salma', addr: '0x504' },
        ],
        headIdx: 1,
        note: {
          en: 'CRITICAL ORDER: Point `Omar.next` to `Ahmed` BEFORE moving `head`. If you moved `head = new_node` first, you would lose the entire rest of the list!',
          ar: 'ترتيب حاسم: لازم تخلي `Omar.next` يشاور على `Ahmed` قبل ما تحرك `head`. لو حركت `head` الأول هتفقد باقي القائمة كلها!',
        },
      },
      {
        title: { en: 'Step 3: Move head = new_node — O(1)', ar: 'خطوة 3: حرّك head = new_node في O(1)' },
        codeLine: 'head = new_node  # Omar -> Ahmed -> Salma -> None',
        nodes: [
          { data: 'Omar', addr: '0x912', highlight: 'cyan' },
          { data: 'Ahmed', addr: '0x201' },
          { data: 'Salma', addr: '0x504' },
        ],
        headIdx: 0,
        note: {
          en: 'Done in **O(1)**! Zero elements shifted. Output: `Omar -> Ahmed -> Salma -> None`.',
          ar: 'تمت العملية في **O(1)** بدون أي إزاحة! النتيجة: `Omar -> Ahmed -> Salma -> None`.',
        },
      },
    ],
  },
  'delete-specific': {
    label: { en: 'Delete Train Coach "C2" (Middle)', ar: 'حذف عربة القطار "C2" من المنتصف' },
    steps: [
      {
        title: { en: 'Initial Train Coaches', ar: 'عربات القطار الابتدائية' },
        codeLine: '# head -> C1 -> C2 -> C3 -> C4 -> None',
        nodes: [
          { data: 'C1', addr: '0x10' },
          { data: 'C2', addr: '0x44', highlight: 'rose' },
          { data: 'C3', addr: '0x88' },
          { data: 'C4', addr: '0xC2' },
        ],
        headIdx: 0,
        currIdx: 0,
        note: {
          en: 'We want to remove `C2`. To unlink `C2`, we must stop `curr` at the node **BEFORE** `C2` (which is `C1`).',
          ar: 'عايزين نحذف `C2`. عشان نفك ربطها لازم نوقف `curr` عند العقدة اللي **قبلها** مباشرة وهي `C1`.',
        },
      },
      {
        title: { en: 'Check curr.next.data == "C2"', ar: 'فحص هل curr.next.data == "C2"' },
        codeLine: 'if curr.next.data == "C2":  # True at curr = C1',
        nodes: [
          { data: 'C1', addr: '0x10', highlight: 'amber' },
          { data: 'C2', addr: '0x44', highlight: 'rose' },
          { data: 'C3', addr: '0x88', highlight: 'emerald' },
          { data: 'C4', addr: '0xC2' },
        ],
        headIdx: 0,
        currIdx: 0,
        note: {
          en: '`curr` is `C1`. Its `next` is `C2` (target), and `curr.next.next` is `C3`.',
          ar: '`curr` واقف عند `C1`. العقدة التالية له هي `C2` (المطلوب حذفها)، واللي بعدها `curr.next.next` هي `C3`.',
        },
      },
      {
        title: { en: 'Bypass C2 by Rewiring One Pointer', ar: 'تخطي C2 بتعديل مؤشر واحد فقط' },
        codeLine: 'curr.next = curr.next.next  # C1 -> C3 -> C4 -> None',
        nodes: [
          { data: 'C1', addr: '0x10', highlight: 'cyan' },
          { data: 'C3', addr: '0x88', highlight: 'emerald' },
          { data: 'C4', addr: '0xC2' },
        ],
        headIdx: 0,
        currIdx: 0,
        note: {
          en: '`C1.next` now points directly to `C3`. `C2` is unlinked and garbage-collected by Python!',
          ar: 'مؤشر `C1.next` بقى بيشاور مباشرة على `C3`. العقدة `C2` اتفصلت وبايثون هيحذفها تلقائياً من الذاكرة!',
        },
      },
    ],
  },
};

export const SllOpsVisualizer: React.FC<VisualizerProps> = ({ lang }) => {
  const [scenario, setScenario] = useState<'insert-begin' | 'delete-specific'>('insert-begin');
  const [stepIdx, setStepIdx] = useState(0);
  const steps = SLL_SCENARIOS[scenario].steps;
  const step = steps[stepIdx];

  const colorMap = {
    cyan: 'border-cyan-400 bg-cyan-500/15 text-cyan-200',
    amber: 'border-amber-400 bg-amber-500/15 text-amber-200',
    rose: 'border-rose-400 bg-rose-500/15 text-rose-200',
    emerald: 'border-emerald-400 bg-emerald-500/15 text-emerald-200',
  };

  return (
    <div className="my-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-indigo-500/30 bg-slate-950 p-3.5 text-slate-100 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">
          {lang === 'ar' ? 'محاكي مؤشرات القائمة المرتبطة (SLL)' : 'Interactive Singly Linked List Visualizer'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['insert-begin', 'delete-specific'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setScenario(k);
                setStepIdx(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                scenario === k ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {SLL_SCENARIOS[k].label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Floating new node if any */}
      {step.floatingNode && (
        <div className="mb-3 flex justify-center" dir="ltr">
          <div className="flex items-center gap-2 rounded-xl border-2 border-dashed border-emerald-400 bg-emerald-500/10 px-3 py-2 font-mono text-xs">
            <span className="font-bold text-emerald-300">new_node:</span>
            <span className="font-bold text-white">{step.floatingNode.data}</span>
            <span className="text-slate-400">| next: None</span>
          </div>
        </div>
      )}

      {/* Linked Nodes Chain */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2 py-3" dir="ltr">
        {step.nodes.map((n, idx) => (
          <React.Fragment key={n.addr}>
            <div className="flex flex-col items-center">
              <div className="mb-1 flex gap-1">
                {step.headIdx === idx && (
                  <span className="rounded bg-cyan-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    head
                  </span>
                )}
                {step.currIdx === idx && (
                  <span className="rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    curr
                  </span>
                )}
              </div>
              <div
                className={`flex items-center overflow-hidden rounded-xl border-2 font-mono text-xs ${
                  n.highlight ? colorMap[n.highlight] : 'border-slate-700 bg-slate-900 text-slate-200'
                }`}
              >
                <div className="px-3 py-2.5 font-bold">{n.data}</div>
                <div className="border-l border-current/25 bg-slate-950/60 px-2 py-2.5 text-[10px] text-slate-400">
                  next
                </div>
              </div>
              <span className="mt-1 font-mono text-[10px] text-slate-500">{n.addr}</span>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-cyan-400" />
          </React.Fragment>
        ))}
        <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-400">
          None
        </span>
      </div>

      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-indigo-300" dir="ltr">
        {step.codeLine}
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm text-slate-200 ${
          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <div className="mb-1 text-xs font-bold text-indigo-400">
          Step {stepIdx + 1}/{steps.length}: {step.title[lang]}
        </div>
        <RichText text={step.note[lang]} lang={lang} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'ar' ? 'إعادة' : 'Reset'}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            {lang === 'ar' ? 'السابق' : 'Prev'}
          </button>
          <button
            type="button"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-400 disabled:opacity-40"
          >
            {lang === 'ar' ? 'التالي' : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================== 3. DOUBLY LINKED LIST VISUALIZER =========================== */
interface DllStep {
  title: { en: string; ar: string };
  codeLine: string;
  nodes: string[];
  headIdx: number | null;
  tailIdx: number | null;
  activeIdx?: number | null;
  note: { en: string; ar: string };
}

const DLL_SCENARIOS: Record<
  'push-back' | 'pop-back',
  { label: { en: string; ar: string }; steps: DllStep[] }
> = {
  'push-back': {
    label: { en: 'push_back("Job2") — Dict Style', ar: 'push_back("Job2") — أسلوب القاموس' },
    steps: [
      {
        title: { en: 'Current DLL with head & tail', ar: 'القائمة المزدوجة الحالية مع head و tail' },
        codeLine: '# None <- [UrgentA] <-> [Job1] -> None',
        nodes: ['UrgentA', 'Job1'],
        headIdx: 0,
        tailIdx: 1,
        note: {
          en: '`head` is `UrgentA` and `tail` is `Job1`. Because we track `tail`, `push_back` is **O(1)** without looping!',
          ar: '`head` عند `UrgentA` و `tail` عند `Job1`. لأننا بنحتفظ بـ `tail`، الإضافة في الآخر بتحصل في **O(1)** بدون Loop!',
        },
      },
      {
        title: { en: 'Link tail["next"] = new_node & new_node["prev"] = tail', ar: 'ربط tail["next"] و new_node["prev"]' },
        codeLine: 'tail["next"] = new_node; new_node["prev"] = tail',
        nodes: ['UrgentA', 'Job1', 'Job2'],
        headIdx: 0,
        tailIdx: 1,
        activeIdx: 2,
        note: {
          en: 'Two pointers updated in BOTH directions between `Job1` and `Job2`. Notice `tail` still points to `Job1` until the final line.',
          ar: 'بنربط المؤشرين في الاتجاهين بين `Job1` و `Job2`. لاحظ إن `tail` لسه عند `Job1` لحد آخر سطر.',
        },
      },
      {
        title: { en: 'Move tail = new_node', ar: 'تحريك tail = new_node' },
        codeLine: 'tail = new_node',
        nodes: ['UrgentA', 'Job1', 'Job2'],
        headIdx: 0,
        tailIdx: 2,
        activeIdx: 2,
        note: {
          en: 'Now `tail` is `Job2` with `next = None`. Both forward (`display_from_head`) and backward (`display_from_tail`) traversals stay intact!',
          ar: 'دلوقتي `tail` بقى `Job2` و `next = None`. كده الطباعة للأمام وللخلف شغالة بشكل سليم 100%!',
        },
      },
    ],
  },
  'pop-back': {
    label: { en: 'pop_back() — Remove Last Carriage', ar: 'pop_back() — إزالة آخر عربة قطار' },
    steps: [
      {
        title: { en: 'Before pop_back()', ar: 'قبل استدعاء pop_back()' },
        codeLine: '# None <- [UrgentA] <-> [Job1] <-> [Job2] -> None',
        nodes: ['UrgentA', 'Job1', 'Job2'],
        headIdx: 0,
        tailIdx: 2,
        activeIdx: 2,
        note: {
          en: 'We first check `if tail is None: return` and `if head == tail: head = tail = None`. Here we have 3 nodes, so we enter `else`.',
          ar: 'الأول بنتأكد هل القائمة فاضية أو فيها عقدة واحدة فقط (`head == tail`). هنا فيه 3 عقد فبندخل في `else`.',
        },
      },
      {
        title: { en: 'Move tail = tail["prev"]', ar: 'رجّع tail خطوة للخلف: tail = tail["prev"]' },
        codeLine: 'tail = tail["prev"]  # O(1) thanks to prev pointer!',
        nodes: ['UrgentA', 'Job1', 'Job2'],
        headIdx: 0,
        tailIdx: 1,
        activeIdx: 1,
        note: {
          en: 'Unlike SLL (which needed an **O(n)** loop to find second-last), DLL jumps directly to `Job1` via `tail["prev"]` in **O(1)**!',
          ar: 'على عكس SLL اللي كانت محتاجة Loop بـ **O(n)** عشان تجيب قبل الأخير، هنا `tail["prev"]` وصلنا لـ `Job1` في **O(1)**!',
        },
      },
      {
        title: { en: 'Sever Forward Link: tail["next"] = None', ar: 'قطع الرابط الأمامي: tail["next"] = None' },
        codeLine: 'tail["next"] = None',
        nodes: ['UrgentA', 'Job1'],
        headIdx: 0,
        tailIdx: 1,
        note: {
          en: 'CRITICAL: If you forget `tail["next"] = None`, `display_from_head()` will still print the deleted `Job2`!',
          ar: 'مهم جداً: لو نسيت `tail["next"] = None`، دالة `display_from_head()` هتفضل تطبع `Job2` كأنها متمسحتش!',
        },
      },
    ],
  },
};

export const DllOpsVisualizer: React.FC<VisualizerProps> = ({ lang }) => {
  const [scenario, setScenario] = useState<'push-back' | 'pop-back'>('push-back');
  const [stepIdx, setStepIdx] = useState(0);
  const steps = DLL_SCENARIOS[scenario].steps;
  const step = steps[stepIdx];

  return (
    <div className="my-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-950 p-3.5 text-slate-100 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
          {lang === 'ar' ? 'محاكي القائمة المرتبطة المزدوجة (DLL)' : 'Interactive Doubly Linked List Visualizer'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['push-back', 'pop-back'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setScenario(k);
                setStepIdx(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                scenario === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {DLL_SCENARIOS[k].label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-center gap-2 py-3" dir="ltr">
        <span className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-500">
          None
        </span>
        <ArrowLeftRight className="h-3.5 w-3.5 text-slate-600" />
        {step.nodes.map((val, idx) => (
          <React.Fragment key={val}>
            <div className="flex flex-col items-center">
              <div className="mb-1 flex gap-1">
                {step.headIdx === idx && (
                  <span className="rounded bg-cyan-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    head
                  </span>
                )}
                {step.tailIdx === idx && (
                  <span className="rounded bg-emerald-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    tail
                  </span>
                )}
              </div>
              <div
                className={`flex items-center overflow-hidden rounded-xl border-2 font-mono text-xs ${
                  step.activeIdx === idx
                    ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                    : 'border-slate-700 bg-slate-900 text-slate-200'
                }`}
              >
                <div className="border-r border-current/25 bg-slate-950/60 px-1.5 py-2 text-[10px] text-slate-400">
                  prev
                </div>
                <div className="px-3 py-2 font-bold">{val}</div>
                <div className="border-l border-current/25 bg-slate-950/60 px-1.5 py-2 text-[10px] text-slate-400">
                  next
                </div>
              </div>
            </div>
            <ArrowLeftRight className="h-4 w-4 text-emerald-400" />
          </React.Fragment>
        ))}
        <span className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-500">
          None
        </span>
      </div>

      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-emerald-300" dir="ltr">
        {step.codeLine}
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm text-slate-200 ${
          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        <div className="mb-1 text-xs font-bold text-emerald-400">
          Step {stepIdx + 1}/{steps.length}: {step.title[lang]}
        </div>
        <RichText text={step.note[lang]} lang={lang} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'ar' ? 'إعادة' : 'Reset'}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            {lang === 'ar' ? 'السابق' : 'Prev'}
          </button>
          <button
            type="button"
            disabled={stepIdx === steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-40"
          >
            {lang === 'ar' ? 'التالي' : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================== 4. DYNAMIC ARRAY RESIZE VISUALIZER =========================== */
export const DynamicArrayOpsVisualizer: React.FC<VisualizerProps> = ({ lang }) => {
  const [items, setItems] = useState<number[]>([10, 20]);
  const [capacity, setCapacity] = useState<number>(2);
  const [nextVal, setNextVal] = useState<number>(30);
  const [lastEvent, setLastEvent] = useState<{
    kind: 'init' | 'append' | 'resize' | 'pop' | 'empty';
    copied: number;
    oldCap?: number;
    newCap?: number;
    val?: number;
  }>({ kind: 'init', copied: 0 });

  const handleAppend = () => {
    if (capacity >= 16 && items.length >= 16) return;
    const val = nextVal;
    setNextVal((v) => v + 10);
    if (items.length === capacity) {
      const oldCap = capacity;
      const newCap = capacity * 2;
      const copied = items.length;
      setCapacity(newCap);
      setItems((prev) => [...prev, val]);
      setLastEvent({ kind: 'resize', copied, oldCap, newCap, val });
    } else {
      setItems((prev) => [...prev, val]);
      setLastEvent({ kind: 'append', copied: 0, val });
    }
  };

  const handlePop = () => {
    if (items.length === 0) {
      setLastEvent({ kind: 'empty', copied: 0 });
      return;
    }
    const removed = items[items.length - 1];
    setItems((prev) => prev.slice(0, -1));
    setLastEvent({ kind: 'pop', copied: 0, val: removed });
  };

  const handleReset = () => {
    setItems([10, 20]);
    setCapacity(2);
    setNextVal(30);
    setLastEvent({ kind: 'init', copied: 0 });
  };

  const slots = Array.from({ length: capacity }, (_, i) => (i < items.length ? items[i] : null));

  const codePreview =
    lastEvent.kind === 'resize'
      ? `if self.n == self.capacity: expand()  # ${lastEvent.oldCap} -> ${lastEvent.newCap} (copied ${lastEvent.copied} items, O(n))\nself.scores[${items.length - 1}] = ${lastEvent.val}`
      : lastEvent.kind === 'append'
      ? `self.scores[${items.length - 1}] = ${lastEvent.val}  # free slot exists -> O(1)`
      : lastEvent.kind === 'pop'
      ? `removed = arr.pop()  # removed ${lastEvent.val} in O(1); capacity stays ${capacity}`
      : lastEvent.kind === 'empty'
      ? `# Cannot pop: array is empty (size == 0)`
      : `capacity = 2; size = 2  # Array is FULL — next append triggers expand()!`;

  return (
    <div className="my-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-amber-500/30 bg-slate-950 p-3.5 text-slate-100 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
          {lang === 'ar'
            ? 'محاكي المصفوفة الديناميكية (تضاعف السعة Capacity Doubling)'
            : 'Interactive Dynamic Array Resize Visualizer'}
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">
            size = <strong className="text-cyan-400">{items.length}</strong>
          </span>
          <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">
            capacity = <strong className="text-amber-400">{capacity}</strong>
          </span>
          {lastEvent.kind === 'resize' ? (
            <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 font-bold text-amber-300">
              O(n) RESIZE ({lastEvent.oldCap} → {lastEvent.newCap})
            </span>
          ) : lastEvent.kind === 'append' || lastEvent.kind === 'pop' ? (
            <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 font-bold text-emerald-300">
              O(1) Direct
            </span>
          ) : null}
        </div>
      </div>

      {/* Memory Slots */}
      <div className="mb-4 flex flex-wrap items-center gap-2 py-2" dir="ltr">
        {slots.map((val, idx) => {
          const isNew = (lastEvent.kind === 'append' || lastEvent.kind === 'resize') && idx === items.length - 1;
          const isCopied = lastEvent.kind === 'resize' && idx < lastEvent.copied;
          return (
            <div key={idx} className="flex flex-col items-center">
              <div
                className={`flex h-12 min-w-[54px] items-center justify-center rounded-xl border-2 px-2 font-mono text-sm font-bold transition-all ${
                  isNew
                    ? 'scale-105 border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-lg shadow-emerald-500/20'
                    : isCopied
                    ? 'border-amber-400 bg-amber-500/15 text-amber-200'
                    : val === null
                    ? 'border-dashed border-slate-700 bg-slate-900/50 text-slate-600'
                    : 'border-slate-700 bg-slate-900 text-slate-200'
                }`}
              >
                {val === null ? 'None' : val}
              </div>
              <span className="mt-1 font-mono text-[10px] text-slate-500">[{idx}]</span>
            </div>
          );
        })}
      </div>

      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-amber-300 whitespace-pre-wrap" dir="ltr">
        {codePreview}
      </div>

      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-sm text-slate-200 ${
          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
        }`}
      >
        {lastEvent.kind === 'resize' ? (
          <RichText
            lang={lang}
            text={
              lang === 'ar'
                ? `المصفوفة كانت ممتلئة (\`size == capacity == ${lastEvent.oldCap}\`)! تم حجز مصفوفة جديدة بسعة مضاعفة **${lastEvent.newCap}**، ونسخ **${lastEvent.copied}** عنصر قديم (\`O(n)\`)، ثم إضافة \`${lastEvent.val}\`.`
                : `Array was FULL (\`size == capacity == ${lastEvent.oldCap}\`)! Allocated a new array of capacity **${lastEvent.newCap}**, copied **${lastEvent.copied}** existing items (\`O(n)\`), then placed \`${lastEvent.val}\`.`
            }
          />
        ) : lastEvent.kind === 'append' ? (
          <RichText
            lang={lang}
            text={
              lang === 'ar'
                ? `يوجد مكان فاضي في الذاكرة المحجوزة (\`size < capacity\`)، فتم وضع \`${lastEvent.val}\` مباشرة في **O(1)** بدون أي نسخ.`
                : `Spare capacity was available (\`size < capacity\`), so \`${lastEvent.val}\` was written directly in **O(1)** with zero copying.`
            }
          />
        ) : lastEvent.kind === 'pop' ? (
          <RichText
            lang={lang}
            text={
              lang === 'ar'
                ? `تم حذف آخر عنصر (\`${lastEvent.val}\`) في **O(1)**. لاحظ أن السعة (\`capacity = ${capacity}\`) تظل كما هي لاستقبال إضافات جديدة بسرعة.`
                : `Removed last item (\`${lastEvent.val}\`) in **O(1)**. Notice \`capacity\` stays **${capacity}** so future appends remain fast.`
            }
          />
        ) : lastEvent.kind === 'empty' ? (
          <RichText
            lang={lang}
            text={
              lang === 'ar'
                ? 'المصفوفة فارغة حالياً (`size == 0`) — لا يوجد عنصر لحذفه.'
                : 'Array is currently empty (`size == 0`) — nothing to pop.'
            }
          />
        ) : (
          <RichText
            lang={lang}
            text={
              lang === 'ar'
                ? 'اضغط **Append** لمشاهدة تضاعف السعة (`2 → 4 → 8`) ولاحظ متى يكون الإدراج `O(1)` ومتى يكلف `O(n)` للنسخ.'
                : 'Click **Append** to watch capacity double (`2 → 4 → 8`) and see when an append is `O(1)` vs. an `O(n)` copy-resize.'
            }
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'ar' ? 'إعادة' : 'Reset'}
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePop}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-slate-700"
          >
            <Minus className="h-3.5 w-3.5" />
            {lang === 'ar' ? 'حذف آخر عنصر Pop' : 'Pop Last'}
          </button>
          <button
            type="button"
            disabled={capacity >= 16 && items.length >= 16}
            onClick={handleAppend}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            {lang === 'ar' ? `إضافة Append(${nextVal})` : `Append(${nextVal})`}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================== 5. DUAL-MODE STACK VISUALIZER (ARRAY vs LINKED LIST) =========================== */
export const StackOpsVisualizer: React.FC<VisualizerProps> = ({ lang }) => {
  const [impl, setImpl] = useState<'array' | 'linked-list'>('array');
  // Bottom -> Top order for internal storage; top is always stack[stack.length - 1]
  const [stack, setStack] = useState<string[]>(['Home', 'Courses', 'DSA']);
  const [counter, setCounter] = useState<number>(1);
  const [highlightTop, setHighlightTop] = useState<'none' | 'push' | 'peek'>('none');
  const [status, setStatus] = useState<{
    code: string;
    en: string;
    ar: string;
    tone: 'neutral' | 'emerald' | 'amber' | 'rose';
  }>({
    code: "stack = ['Home', 'Courses', 'DSA']  # top = 'DSA'",
    en: 'Try **Push**, **Pop**, **Peek**, or **IsEmpty**, and switch between **Array Stack** and **Linked List Stack** to compare how `top` works.',
    ar: 'جرّب **Push** و **Pop** و **Peek** و **IsEmpty**، وبدّل بين **Array Stack** و **Linked List Stack** عشان تقارن طريقة عمل `top`.',
    tone: 'neutral',
  });

  const handlePush = () => {
    if (stack.length >= 6) {
      setStatus({
        code: '# Visual limit (6 items) reached — try Pop!',
        en: 'Visual stack limit (6 items) reached (like `isFull()` in a fixed-size array stack!). Try **Pop** first.',
        ar: 'وصلنا للحد الأقصى للعرض (6 عناصر) زي `isFull()` في الـ Array الثابت! جرّب **Pop** الأول.',
        tone: 'amber',
      });
      return;
    }
    const label = impl === 'array' ? `Page_${counter}` : `Draw_${counter}`;
    setCounter((c) => c + 1);
    setStack((prev) => [...prev, label]);
    setHighlightTop('push');
    setStatus({
      code:
        impl === 'array'
          ? `stack.append('${label}')  # O(1) amortized at index ${stack.length}`
          : `new_node = create_node('${label}'); new_node['next'] = head; head = new_node  # O(1) at head`,
      en:
        impl === 'array'
          ? `Pushed \`'${label}'\` to the **end** of the Python list (\`top = ${stack.length}\`).`
          : `Created a new node \`'${label}'\`, pointed \`new_node['next'] = head\`, and moved \`head\` to it in **O(1)**.`,
      ar:
        impl === 'array'
          ? `تمت إضافة \`'${label}'\` في **نهاية** القائمة (\`top = ${stack.length}\`).`
          : `تم إنشاء عقدة جديدة \`'${label}'\` وربط \`new_node['next'] = head\` ثم تحريك \`head\` إليها في **O(1)**.`,
      tone: 'emerald',
    });
  };

  const handlePop = () => {
    if (stack.length === 0) {
      setHighlightTop('none');
      setStatus({
        code: impl === 'array' ? 'if len(stack) == 0: return None  # Stack Underflow!' : 'if head is None: return None  # Stack Underflow!',
        en: '**Stack Underflow!** Cannot `pop()` from an empty stack (`top = -1` / `head = None`). Always check `is_empty()` first.',
        ar: '**Stack Underflow!** لا يمكن عمل `pop()` من مكدس فارغ (`top = -1` / `head = None`). لازم تفحص `is_empty()` الأول.',
        tone: 'rose',
      });
      return;
    }
    const removed = stack[stack.length - 1];
    setStack((prev) => prev.slice(0, -1));
    setHighlightTop('none');
    setStatus({
      code:
        impl === 'array'
          ? `removed = stack.pop()  # returned '${removed}' in O(1)`
          : `removed = head['value']; head = head['next']  # returned '${removed}' in O(1)`,
      en:
        impl === 'array'
          ? `Popped \`'${removed}'\` from the top (LIFO). New \`top\` index is \`${stack.length - 2}\`.`
          : `Removed \`head\` (\`'${removed}'\`) and moved \`head = head['next']\` in **O(1)** — no traversal needed!`,
      ar:
        impl === 'array'
          ? `تم حذف \`'${removed}'\` من القمة (LIFO). الفهرس الجديد لـ \`top\` هو \`${stack.length - 2}\`.`
          : `تم حذف \`head\` (\`'${removed}'\`) وتحريك \`head = head['next']\` في **O(1)** بدون أي مرور على القائمة!`,
      tone: 'amber',
    });
  };

  const handlePeek = () => {
    if (stack.length === 0) {
      setHighlightTop('none');
      setStatus({
        code: 'if is_empty(): return None',
        en: 'Stack is empty — `peek()` returns `None` safely instead of crashing with `IndexError` / `TypeError`.',
        ar: 'المكدس فارغ — دالة `peek()` بترجع `None` بأمان بدل ما تعمل Crash بـ `IndexError` أو `TypeError`.',
        tone: 'rose',
      });
      return;
    }
    const topVal = stack[stack.length - 1];
    setHighlightTop('peek');
    setStatus({
      code: impl === 'array' ? `return stack[-1]  # -> '${topVal}' (no removal)` : `return head['value']  # -> '${topVal}' (no removal)`,
      en: `**Peek** reads the top item \`'${topVal}'\` in **O(1)** **without removing it** (size remains \`${stack.length}\`).`,
      ar: `دالة **Peek** بتقرأ عنصر القمة \`'${topVal}'\` في **O(1)** **بدون حذفه** (الحجم لسه \`${stack.length}\`).`,
      tone: 'emerald',
    });
  };

  const handleIsEmpty = () => {
    const empty = stack.length === 0;
    setHighlightTop('none');
    setStatus({
      code: impl === 'array' ? `len(stack) == 0  # -> ${empty ? 'True' : 'False'}` : `head is None  # -> ${empty ? 'True' : 'False'}`,
      en: empty
        ? '`is_empty()` is **`True`** (`top = -1` / `head = None`).'
        : `\`is_empty()\` is **\`False\`** — stack currently holds \`${stack.length}\` element(s).`,
      ar: empty
        ? '`is_empty()` بترجع **`True`** (`top = -1` / `head = None`).'
        : `\`is_empty()\` بترجع **\`False\`** — المكدس فيه حالياً \`${stack.length}\` عناصر.`,
      tone: 'neutral',
    });
  };

  const handleReset = () => {
    setStack(['Home', 'Courses', 'DSA']);
    setCounter(1);
    setHighlightTop('none');
    setStatus({
      code:
        impl === 'array'
          ? "stack = ['Home', 'Courses', 'DSA']  # top index = 2"
          : "head -> 'DSA' -> 'Courses' -> 'Home' -> None",
      en: 'Stack reset to 3 elements with `DSA` at the top.',
      ar: 'تمت إعادة المكدس لـ 3 عناصر مع `DSA` في القمة.',
      tone: 'neutral',
    });
  };

  const linkedOrder = [...stack].reverse(); // head (top) -> bottom

  return (
    <div className="my-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-violet-500/30 bg-slate-950 p-3.5 text-slate-100 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-violet-400">
          {lang === 'ar'
            ? 'محاكي المكدس (Stack): مصفوفة مقابل قائمة مرتبطة'
            : 'Dual-Mode Stack Visualizer: Array vs. Linked List'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setImpl('array');
              setHighlightTop('none');
              setStatus({
                code:
                  stack.length === 0
                    ? 'stack = []  # top = -1 (Empty)'
                    : `stack = [${stack.map((s) => `'${s}'`).join(', ')}]  # top index = ${stack.length - 1}`,
                en: 'Switched to **Array Stack**: `top` sits at the **end** (`stack[-1]`) so `append()` and `pop()` run in `O(1)`.',
                ar: 'تم التبديل إلى **Array Stack**: القمة `top` في **نهاية** القائمة (`stack[-1]`) عشان `append()` و `pop()` يشتغلوا في `O(1)`.',
                tone: 'neutral',
              });
            }}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              impl === 'array'
                ? 'bg-violet-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ar' ? 'Stack باستخدام Array' : 'Array Stack (list)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setImpl('linked-list');
              setHighlightTop('none');
              setStatus({
                code:
                  linkedOrder.length === 0
                    ? 'head = None  # Empty Linked List Stack'
                    : `head -> ${linkedOrder.map((s) => `'${s}'`).join(' -> ')} -> None`,
                en: 'Switched to **Linked List Stack**: `head` IS the **top**, so both `push()` and `pop()` happen at `head` in `O(1)`.',
                ar: 'تم التبديل إلى **Linked List Stack**: المؤشر `head` هو **القمة**، فكل من `push()` و `pop()` بيتموا عند `head` في `O(1)`.',
                tone: 'neutral',
              });
            }}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              impl === 'linked-list'
                ? 'bg-violet-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {lang === 'ar' ? 'Stack باستخدام Linked List' : 'Linked List Stack (head)'}
          </button>
        </div>
      </div>

      {/* Visual Stage */}
      {impl === 'array' ? (
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2" dir="ltr">
          {/* Contiguous Array Representation */}
          <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>Python List Memory</span>
              <span className="text-violet-300">top = {stack.length - 1}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 py-2">
              {stack.length === 0 ? (
                <span className="rounded-lg border border-dashed border-slate-700 px-3 py-2 font-mono text-xs text-slate-500">
                  [] (Empty · top = -1)
                </span>
              ) : (
                stack.map((item, idx) => {
                  const isTop = idx === stack.length - 1;
                  return (
                    <div key={`${item}-${idx}`} className="flex flex-col items-center">
                      <span
                        className={`mb-1 h-4 font-mono text-[10px] font-bold ${
                          isTop ? 'text-violet-400' : 'text-transparent'
                        }`}
                      >
                        TOP
                      </span>
                      <div
                        className={`rounded-xl border-2 px-3 py-2 font-mono text-xs font-bold transition-all ${
                          isTop && highlightTop === 'push'
                            ? 'scale-105 border-emerald-400 bg-emerald-500/20 text-emerald-200'
                            : isTop && highlightTop === 'peek'
                            ? 'scale-105 border-amber-400 bg-amber-500/20 text-amber-200'
                            : isTop
                            ? 'border-violet-400 bg-violet-500/20 text-violet-200'
                            : 'border-slate-700 bg-slate-900 text-slate-200'
                        }`}
                      >
                        {item}
                      </div>
                      <span className="mt-1 font-mono text-[10px] text-slate-500">[{idx}]</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Vertical LIFO Bucket */}
          <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
            <div className="mb-2 font-mono text-[11px] text-slate-400">LIFO Vertical View (Top ↑)</div>
            <div className="mx-auto flex min-h-[112px] w-44 flex-col-reverse justify-start gap-1.5 rounded-b-xl border-x-2 border-b-2 border-slate-700 bg-slate-950/60 p-2">
              {stack.length === 0 ? (
                <div className="my-auto text-center font-mono text-xs text-slate-600">Empty Stack</div>
              ) : (
                stack.map((item, idx) => {
                  const isTop = idx === stack.length - 1;
                  return (
                    <div
                      key={`v-${item}-${idx}`}
                      className={`flex items-center justify-between rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                        isTop
                          ? 'border-violet-400 bg-violet-500/20 text-violet-200'
                          : 'border-slate-800 bg-slate-900 text-slate-300'
                      }`}
                    >
                      <span>{item}</span>
                      {isTop && <span className="text-[10px] text-violet-300">← top</span>}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Linked List Stack Representation */
        <div className="mb-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50 p-4" dir="ltr">
          <div className="mb-2 font-mono text-[11px] text-slate-400">
            Linked List Stack — Push &amp; Pop both operate at <span className="text-violet-300">head (TOP)</span> in O(1)
          </div>
          <div className="flex items-center gap-2 py-2">
            <span className="rounded-lg bg-violet-500/20 px-2.5 py-1 font-mono text-xs font-bold text-violet-300">
              HEAD / TOP
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-violet-400" />
            {linkedOrder.length === 0 ? (
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-500">
                None (Empty)
              </span>
            ) : (
              <>
                {linkedOrder.map((val, i) => {
                  const isHead = i === 0;
                  return (
                    <React.Fragment key={`ll-${val}-${i}`}>
                      <div
                        className={`flex overflow-hidden rounded-xl border-2 font-mono text-xs transition-all ${
                          isHead && highlightTop === 'push'
                            ? 'scale-105 border-emerald-400 bg-emerald-500/20'
                            : isHead && highlightTop === 'peek'
                            ? 'scale-105 border-amber-400 bg-amber-500/20'
                            : isHead
                            ? 'border-violet-400 bg-violet-500/20'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        <div className="px-3 py-2 font-bold text-white">{val}</div>
                        <div className="border-l border-slate-700 bg-slate-950/60 px-2 py-2 text-[10px] text-slate-400">
                          next
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
                    </React.Fragment>
                  );
                })}
                <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-500">
                  None
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Executed Code */}
      <div className="mb-3 rounded-lg bg-slate-900 px-3.5 py-2 font-mono text-xs text-violet-300" dir="ltr">
        {status.code}
      </div>

      {/* Status Explanation */}
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`mb-4 rounded-xl border p-3.5 text-sm ${
          status.tone === 'rose'
            ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            : status.tone === 'amber'
            ? 'border-amber-500/40 bg-amber-500/10 text-amber-100'
            : status.tone === 'emerald'
            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
            : 'border-slate-800 bg-slate-900/60 text-slate-200'
        } ${lang === 'ar' ? 'font-arabic text-right' : 'text-left'}`}
      >
        <RichText text={status[lang]} lang={lang} />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'ar' ? 'إعادة' : 'Reset'}
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleIsEmpty}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
          >
            <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
            isEmpty()
          </button>
          <button
            type="button"
            onClick={handlePeek}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-slate-700"
          >
            <Eye className="h-3.5 w-3.5" />
            Peek()
          </button>
          <button
            type="button"
            onClick={handlePop}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-slate-700"
          >
            <Minus className="h-3.5 w-3.5" />
            Pop()
          </button>
          <button
            type="button"
            onClick={handlePush}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-violet-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Push()
          </button>
        </div>
      </div>
    </div>
  );
};
