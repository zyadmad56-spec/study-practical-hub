import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  FlaskConical,
  Lightbulb,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Loader2,
  X,
  Code2,
  Sparkles,
  BookOpen,
  AlertTriangle,
  GitCompareArrows,
  Gauge,
  Compass,
  ListChecks,
} from 'lucide-react';
import { CaseStudy, Lang } from '../types';
import { RichText } from './RichText';
import { CodeBlock } from './CodeBlock';
import { runPythonCode, runPythonTests, TestCaseResult } from '../utils/pyodideRunner';

interface CaseStudiesLabProps {
  caseStudies: CaseStudy[];
  lang: Lang;
  solvedIds: string[];
  attemptedIds: string[];
  savedCode: Record<string, string>;
  onSaveCode: (caseId: string, code: string) => void;
  onMarkAttempted: (caseId: string) => void;
  onMarkSolved: (caseId: string) => void;
  initialCaseId?: string;
}

export const CaseStudiesLab: React.FC<CaseStudiesLabProps> = ({
  caseStudies,
  lang,
  solvedIds,
  attemptedIds,
  savedCode,
  onSaveCode,
  onMarkAttempted,
  onMarkSolved,
  initialCaseId,
}) => {
  const [activeId, setActiveId] = useState<string>(initialCaseId || caseStudies[0]?.id || '');
  const [labMode, setLabMode] = useState<'walkthrough' | 'practice'>('walkthrough');
  const [deckFilter, setDeckFilter] = useState<string>('all');
  const [running, setRunning] = useState(false);
  const [pyStatus, setPyStatus] = useState<string | null>(null);
  const [consoleOut, setConsoleOut] = useState<{ stdout: string; error?: string; ms?: number } | null>(null);
  const [testResults, setTestResults] = useState<TestCaseResult[] | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [showModelPopup, setShowModelPopup] = useState(false);
  const runTokenRef = useRef(0);
  const activeIdRef = useRef(activeId);

  useEffect(() => {
    if (initialCaseId && caseStudies.some((c) => c.id === initialCaseId)) {
      setDeckFilter('all');
      setActiveId(initialCaseId);
      setConsoleOut(null);
      setTestResults(null);
      setShowModelPopup(false);
    }
  }, [initialCaseId, caseStudies]);

  const moduleFilters: { id: string; label: { en: string; ar: string } }[] = [
    { id: 'ds-arrays', label: { en: 'Arrays & Dynamic', ar: 'Arrays والديناميكية' } },
    { id: 'ds-sll', label: { en: 'Singly LL', ar: 'Singly LL' } },
    { id: 'ds-dll', label: { en: 'Doubly LL', ar: 'Doubly LL' } },
    { id: 'ds-stack', label: { en: 'Stack (LIFO)', ar: 'Stack (المكدس)' } },
  ];
  const visibleCases =
    deckFilter === 'all'
      ? caseStudies
      : deckFilter === 'official'
      ? caseStudies.filter((c) => c.sourceKind === 'official')
      : deckFilter === 'extra'
      ? caseStudies.filter((c) => c.sourceKind === 'extra')
      : caseStudies.filter((c) => c.moduleId === deckFilter);

  const activeCase = visibleCases.find((c) => c.id === activeId) || visibleCases[0] || caseStudies[0];
  activeIdRef.current = activeCase?.id || '';

  useEffect(() => {
    if (activeCase && activeCase.id !== activeId) {
      setActiveId(activeCase.id);
      setConsoleOut(null);
      setTestResults(null);
      setShowModelPopup(false);
    }
  }, [activeCase, activeId]);

  if (!activeCase) return null;

  const code = savedCode[activeCase.id] ?? activeCase.starterCode;
  const isAttempted = attemptedIds.includes(activeCase.id);
  const isSolved = solvedIds.includes(activeCase.id);
  const hintCount = revealedHints[activeCase.id] || 0;

  const handleSelectCase = (id: string) => {
    setActiveId(id);
    setConsoleOut(null);
    setTestResults(null);
    setShowModelPopup(false);
  };

  const handleRunOnly = async () => {
    const launchedId = activeCase.id;
    const token = ++runTokenRef.current;
    setRunning(true);
    setTestResults(null);
    const defaultInputs = activeCase.tests[0]?.mockInputs || [];
    const res = await runPythonCode(code, defaultInputs, (msg) => {
      if (runTokenRef.current === token) setPyStatus(msg);
    });
    if (runTokenRef.current !== token) return;
    setPyStatus(null);
    if (!res.runtimeError) {
      onMarkAttempted(launchedId);
    }
    if (activeIdRef.current === launchedId) {
      setConsoleOut({
        stdout: res.stdout || (res.error ? '' : '(No printed output)'),
        error: res.error,
        ms: res.durationMs,
      });
    }
    setRunning(false);
  };

  const handleRunTests = async () => {
    const launchedId = activeCase.id;
    const token = ++runTokenRef.current;
    setRunning(true);
    setConsoleOut(null);
    const results = await runPythonTests(code, activeCase.tests, (msg) => {
      if (runTokenRef.current === token) setPyStatus(msg);
    });
    if (runTokenRef.current !== token) return;
    setPyStatus(null);
    const hadRuntimeErr = results.some((r) => r.runtimeError);
    if (!hadRuntimeErr && results.length > 0) {
      onMarkAttempted(launchedId);
    }
    if (activeIdRef.current === launchedId) {
      setTestResults(results);
    }
    if (!hadRuntimeErr && results.length > 0 && results.every((r) => r.passed)) {
      onMarkSolved(launchedId);
    }
    setRunning(false);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      {/* Left Case List */}
      <div className="min-w-0 space-y-3 lg:col-span-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang === 'ar' ? 'تصفية حسب المحاضرة' : 'Filter by Deck'}
            </span>
            <span className="font-mono text-xs text-emerald-500">
              {solvedIds.length}/{caseStudies.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setDeckFilter('all')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                deckFilter === 'all'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'الكل' : 'All'} ({caseStudies.length})
            </button>
            <button
              type="button"
              onClick={() => setDeckFilter('official')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                deckFilter === 'official'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'من السلايدز' : 'Official Slides'} (
              {caseStudies.filter((c) => c.sourceKind === 'official').length})
            </button>
            <button
              type="button"
              onClick={() => setDeckFilter('extra')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                deckFilter === 'extra'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'تدريب إضافي' : 'Extra Practice'} (
              {caseStudies.filter((c) => c.sourceKind === 'extra').length})
            </button>
            {moduleFilters.map((mf) => {
              const count = caseStudies.filter((c) => c.moduleId === mf.id).length;
              if (count === 0) return null;
              return (
                <button
                  key={mf.id}
                  type="button"
                  onClick={() => setDeckFilter(mf.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    deckFilter === mf.id
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {mf.label[lang]} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-h-64 space-y-2 overflow-y-auto pr-1 lg:max-h-[70vh]">
          {visibleCases.map((cs, idx) => {
            const active = cs.id === activeCase.id;
            const solved = solvedIds.includes(cs.id);
            const attempted = attemptedIds.includes(cs.id);
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => handleSelectCase(cs.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/10 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[11px] font-bold text-cyan-600 dark:text-cyan-400">
                      #{idx + 1} · {cs.deckSource}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        cs.sourceKind === 'official'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {cs.sourceKind === 'official'
                        ? lang === 'ar'
                          ? 'من السلايدز'
                          : 'Official'
                        : lang === 'ar'
                        ? 'إضافي'
                        : 'Extra'}
                    </span>
                  </div>
                  {solved ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : attempted ? (
                    <Unlock className="h-3.5 w-3.5 text-amber-500" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </div>
                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className={`text-sm font-bold text-slate-900 dark:text-slate-100 ${
                    lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                  }`}
                >
                  {cs.title[lang]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Interactive Workspace (Walkthrough Mode vs Coding Practice Mode) */}
      <div className="min-w-0 space-y-4 lg:col-span-8">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/70 sm:p-5">
          {/* Mode Toggle Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
            <div className="grid w-full grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80 sm:inline-flex sm:w-auto">
              <button
                type="button"
                onClick={() => setLabMode('walkthrough')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-center text-xs font-bold leading-tight transition sm:px-3.5 sm:py-1.5 ${
                  labMode === 'walkthrough'
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'الشرح والمراجعة' : 'Walkthrough'}</span>
              </button>
              <button
                type="button"
                onClick={() => setLabMode('practice')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-center text-xs font-bold leading-tight transition sm:px-3.5 sm:py-1.5 ${
                  labMode === 'practice'
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Code2 className="h-3.5 w-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'التدريب والكتابة' : 'Coding Practice'}</span>
              </button>
            </div>
            {isSolved && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                <CheckCircle2 className="h-4 w-4" />
                {lang === 'ar' ? 'جميع الاختبارات ناجحة' : 'All Tests Passed'}
              </span>
            )}
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                {activeCase.deckSource}
              </span>
              <h3
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className={`mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white ${
                  lang === 'ar' ? 'font-arabic' : ''
                }`}
              >
                {activeCase.title[lang]}
              </h3>
            </div>
          </div>

          <p
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className={`mb-4 text-sm text-slate-700 dark:text-slate-300 ${
              lang === 'ar' ? 'font-arabic text-right' : 'text-left'
            }`}
          >
            <RichText text={activeCase.scenario[lang]} lang={lang} />
          </p>

          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang === 'ar' ? 'المطلوب تنفيذه' : 'Requirements'}
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {activeCase.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                  <div className="min-w-0 flex-1 break-words">
                    <RichText text={req[lang]} lang={lang} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {labMode === 'walkthrough' ? (
            <div className="min-w-0 space-y-4">
              {/* Why This Data Structure Fits */}
              {activeCase.guide?.whyThisDs && (
                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className={`rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 ${
                    lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    <Compass className="h-4 w-4" />
                    {lang === 'ar' ? 'لماذا هذا الهيكل تحديداً؟' : 'Why This Data Structure Fits'}
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200">
                    <RichText text={activeCase.guide.whyThisDs[lang]} lang={lang} />
                  </p>
                </div>
              )}

              {/* Step-by-Step Dry Run / Trace */}
              {activeCase.guide?.dryRun && activeCase.guide.dryRun.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400"
                  >
                    <ListChecks className="h-4 w-4" />
                    {lang === 'ar' ? 'تتبع التنفيذ خطوة بخطوة (Dry Run)' : 'Step-by-Step Dry Run / Trace'}
                  </div>
                  <div className="space-y-2.5">
                    {activeCase.guide.dryRun.map((dr, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70"
                      >
                        <div
                          dir={lang === 'ar' ? 'rtl' : 'ltr'}
                          className={`mb-1.5 flex items-start gap-2 text-xs text-slate-800 dark:text-slate-200 ${
                            lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                          }`}
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1 break-words">
                            <RichText text={dr.step[lang]} lang={lang} />
                          </div>
                        </div>
                        <div
                          dir="ltr"
                          className="overflow-x-auto whitespace-pre-wrap break-words rounded-md bg-slate-950 px-3 py-1.5 font-mono text-[11px] text-emerald-300 sm:whitespace-pre"
                        >
                          {dr.state}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Model Solution Code */}
              <div>
                <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {lang === 'ar' ? 'الحل النموذجي الكامل (بنفس أسلوب المحاضرة)' : 'Model Solution (Deck Style)'}
                  </span>
                </div>
                <CodeBlock
                  rawCode={activeCase.modelAnswerCode}
                  language="python"
                  lang={lang}
                  title="Model Solution"
                />
                {activeCase.styleNote && (
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="mt-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-900 dark:text-cyan-200"
                  >
                    <RichText text={activeCase.styleNote[lang]} lang={lang} />
                  </div>
                )}
              </div>

              {/* Line-by-Line Walkthrough */}
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {lang === 'ar' ? 'شرح منطق الحل بالتفصيل' : 'Solution Logic Walkthrough'}
                </h4>
                {activeCase.modelWalkthrough.map((step, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 rounded-lg bg-slate-100 p-3 text-sm text-slate-800 dark:bg-slate-800/70 dark:text-slate-200 ${
                      lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                    }`}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1 break-words">
                      <RichText text={step[lang]} lang={lang} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Time & Space Complexity */}
              {activeCase.guide?.complexity && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="mb-2 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <Gauge className="h-4 w-4" />
                      {lang === 'ar' ? 'التعقيد الزمني والمكاني' : 'Time & Space Complexity'}
                    </span>
                    <div className="flex flex-wrap gap-2 font-mono text-xs" dir="ltr">
                      <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                        Time: {activeCase.guide.complexity.time}
                      </span>
                      <span className="rounded-md bg-slate-200 px-2.5 py-0.5 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        Space: {activeCase.guide.complexity.space}
                      </span>
                    </div>
                  </div>
                  <p
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className={`text-xs text-slate-700 dark:text-slate-300 ${
                      lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                    }`}
                  >
                    <RichText text={activeCase.guide.complexity.note[lang]} lang={lang} />
                  </p>
                </div>
              )}

              {/* Common Practical Exam Traps */}
              {activeCase.guide?.practicalTraps && activeCase.guide.practicalTraps.length > 0 && (
                <div className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4">
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400"
                  >
                    <AlertTriangle className="h-4 w-4" />
                    {lang === 'ar' ? 'أفخاخ الامتحان العملي الشائعة' : 'Common Practical Exam Traps'}
                  </div>
                  <div className="space-y-2.5">
                    {activeCase.guide.practicalTraps.map((trap, idx) => (
                      <div
                        key={idx}
                        dir={lang === 'ar' ? 'rtl' : 'ltr'}
                        className={`rounded-lg border border-amber-500/20 bg-white/80 p-3 text-xs dark:bg-slate-900/70 ${
                          lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                        }`}
                      >
                        <div className="mb-1 font-bold text-amber-700 dark:text-amber-300">
                          <RichText text={trap.title[lang]} lang={lang} />
                        </div>
                        <div className="text-slate-700 dark:text-slate-300">
                          <RichText text={trap.detail[lang]} lang={lang} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Conditional Cross-DS Comparison — ONLY rendered when genuine overlap exists */}
              {activeCase.guide?.crossDsComparison && (
                <div className="min-w-0 rounded-xl border border-violet-500/35 bg-violet-500/5 p-4">
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="mb-2 flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400"
                  >
                    <GitCompareArrows className="h-4 w-4 shrink-0" />
                    <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                      {lang === 'ar' ? 'لا تخلط بينهما: ' : "Don't Mix Them Up: "}
                      <RichText text={activeCase.guide.crossDsComparison.comparedWith[lang]} lang={lang} />
                    </span>
                  </div>
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
                      lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                    }`}
                  >
                    <div className="min-w-0 rounded-lg border border-violet-500/20 bg-white/80 p-3 text-xs dark:bg-slate-900/70">
                      <div className="mb-1 font-bold text-violet-700 dark:text-violet-300">
                        {lang === 'ar' ? 'وجه التشابه (سبب الخلط)' : 'Why Students Mix Them Up'}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        <RichText text={activeCase.guide.crossDsComparison.similarity[lang]} lang={lang} />
                      </div>
                    </div>
                    <div className="min-w-0 rounded-lg border border-emerald-500/25 bg-white/80 p-3 text-xs dark:bg-slate-900/70">
                      <div className="mb-1 font-bold text-emerald-700 dark:text-emerald-300">
                        {lang === 'ar' ? 'الفرق الحاسم في الامتحان' : 'Key Exam Difference'}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        <RichText text={activeCase.guide.crossDsComparison.difference[lang]} lang={lang} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick CTA to try coding */}
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setLabMode('practice')}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-500"
                >
                  <Code2 className="h-4 w-4" />
                  {lang === 'ar' ? 'جرّب تكتب الحل بنفسك في المحرر' : 'Practice This Case in the Code Editor'}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Hints */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {activeCase.hints.length > 0 && hintCount < activeCase.hints.length && (
              <button
                type="button"
                onClick={() =>
                  setRevealedHints((p) => ({ ...p, [activeCase.id]: (p[activeCase.id] || 0) + 1 }))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {lang === 'ar'
                  ? `اكشف تلميح (${hintCount + 1}/${activeCase.hints.length})`
                  : `Reveal Hint (${hintCount + 1}/${activeCase.hints.length})`}
              </button>
            )}
            <button
              type="button"
              onClick={() => onSaveCode(activeCase.id, activeCase.starterCode)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === 'ar' ? 'إعادة الكود الأصلي' : 'Reset Starter Code'}
            </button>
          </div>

          {hintCount > 0 && (
            <div className="mb-4 space-y-2">
              {activeCase.hints.slice(0, hintCount).map((h, i) => (
                <div
                  key={i}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="rounded-lg border border-amber-500/25 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200"
                >
                  <span className="font-bold">{lang === 'ar' ? `تلميح ${i + 1}: ` : `Hint ${i + 1}: `}</span>
                  <RichText text={h[lang]} lang={lang} />
                </div>
              ))}
            </div>
          )}

          {/* Python Code Editor */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3.5 py-2">
              <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-slate-300">
                <Code2 className="h-4 w-4 shrink-0 text-cyan-400" />
                <span className="truncate">solution.py (Python 3 · Pyodide WebAssembly)</span>
              </div>
              {pyStatus && (
                <span className="flex items-center gap-1.5 text-xs text-cyan-400">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  {pyStatus}
                </span>
              )}
            </div>
            <textarea
              value={code}
              onChange={(e) => onSaveCode(activeCase.id, e.target.value)}
              spellCheck={false}
              rows={13}
              dir="ltr"
              className="w-full resize-y bg-slate-950 p-4 font-mono text-[13px] leading-6 text-slate-100 outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={running}
                onClick={handleRunOnly}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-700 disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
              >
                {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 text-cyan-400" />}
                {lang === 'ar' ? 'تشغيل الكود' : 'Run Code'}
              </button>
              <button
                type="button"
                disabled={running}
                onClick={handleRunTests}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <FlaskConical className="h-4 w-4" />}
                {lang === 'ar' ? 'تشغيل الاختبارات الآلية' : 'Run Automated Tests'}
              </button>
            </div>

            {/* Answer-After-Attempt Locked / Unlocked Button */}
            <button
              type="button"
              disabled={!isAttempted}
              onClick={() => setShowModelPopup(true)}
              title={
                isAttempted
                  ? undefined
                  : lang === 'ar'
                  ? 'شغّل محاولتك أولاً لفتح الإجابة النموذجية'
                  : 'Run at least one attempt first to unlock the Model Answer'
              }
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                isAttempted
                  ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                  : 'cursor-not-allowed border border-slate-300 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-500'
              }`}
            >
              {isAttempted ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              {isAttempted
                ? lang === 'ar'
                  ? 'عرض الإجابة النموذجية والشرح'
                  : 'View Model Answer & Walkthrough'
                : lang === 'ar'
                ? 'جرّب تشغيل كودك أولاً لفتح الحل'
                : 'Attempt & Run First to Unlock Answer'}
            </button>
          </div>

          {/* Console Output */}
          {consoleOut && (
            <div className="mt-4 min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs" dir="ltr">
              <div className="mb-1.5 flex items-center justify-between text-slate-400">
                <span>Console Output</span>
                {consoleOut.ms !== undefined && <span>{consoleOut.ms} ms</span>}
              </div>
              {consoleOut.stdout && (
                <pre className="overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] text-emerald-300">
                  {consoleOut.stdout}
                </pre>
              )}
              {consoleOut.error && (
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] text-rose-400">
                  {consoleOut.error}
                </pre>
              )}
            </div>
          )}

          {/* Automated Test Results */}
          {testResults && (
            <div className="mt-4 space-y-2">
              {testResults.map((tr, i) => (
                <div
                  key={i}
                  className={`rounded-xl border p-3.5 text-xs ${
                    tr.passed
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {tr.passed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-500" />
                    )}
                    <span>{tr.name}</span>
                  </div>
                  {tr.error && (
                    <pre
                      dir="ltr"
                      className="mt-2 overflow-x-auto rounded bg-slate-950 p-2.5 font-mono text-[11px] text-rose-300"
                    >
                      {tr.error}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
            </>
          )}
        </div>
      </div>

      {/* Model Answer Popup Modal */}
      {showModelPopup && isAttempted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setShowModelPopup(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700 bg-white p-6 shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? 'الإجابة النموذجية والشرح سطراً بسطر' : 'Model Answer & Line-by-Line Walkthrough'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModelPopup(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="min-w-0">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {lang === 'ar' ? 'محاولتك' : 'Your Attempt'}
                </div>
                <CodeBlock rawCode={code} language="python" lang={lang} title="Your Code" />
              </div>
              <div className="min-w-0">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-500">
                  {lang === 'ar' ? 'الحل النموذجي (بنفس أسلوب المحاضرة)' : 'Model Solution (Deck Style)'}
                </div>
                <CodeBlock
                  rawCode={activeCase.modelAnswerCode}
                  language="python"
                  lang={lang}
                  title="Model Solution"
                />
              </div>
            </div>

            {activeCase.styleNote && (
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="my-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-900 dark:text-cyan-200"
              >
                <RichText text={activeCase.styleNote[lang]} lang={lang} />
              </div>
            )}

            <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="mt-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {lang === 'ar' ? 'خطوات الحل بالتفصيل' : 'Step-by-Step Walkthrough'}
              </h4>
              {activeCase.modelWalkthrough.map((step, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 rounded-lg bg-slate-100 p-3 text-sm text-slate-800 dark:bg-slate-800/70 dark:text-slate-200 ${
                    lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                  }`}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                    <RichText text={step[lang]} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
