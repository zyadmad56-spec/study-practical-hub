import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  RotateCcw,
  Sparkles,
  Filter,
  X,
  Shuffle,
  GraduationCap,
  List,
  Square,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';
import {
  FirstAttemptOutcome,
  Lang,
  PracticeQuestion,
  QuestionCategory,
  StudyModule,
} from '../types';
import { RichText } from './RichText';
import { CodeBlock } from './CodeBlock';

interface PracticeSectionProps {
  questions: PracticeQuestion[];
  modules?: StudyModule[];
  lang: Lang;
  solvedIds: string[];
  firstAttemptResults?: Record<string, FirstAttemptOutcome>;
  onSolve: (questionId: string) => void;
  onAttempt: (questionId: string) => void;
  onRecordFirstAttempt?: (questionId: string, outcome: FirstAttemptOutcome) => void;
  initialModuleFilter?: string;
  targetQuestion?: { id: string; nonce: number } | null;
  onConsumeTargetQuestion?: () => void;
}

const DISPLAY_LETTERS = ['A', 'B', 'C', 'D'] as const;

/** Deterministic seeded Fisher-Yates shuffle so option order stays fixed across language/theme toggles */
export function getShuffledOptions(q: PracticeQuestion, sessionSeed: number) {
  const arr = [...q.options];
  let hash = sessionSeed * 2654435761;
  for (let i = 0; i < q.id.length; i++) {
    hash = (Math.imul(hash ^ q.id.charCodeAt(i), 16777619) >>> 0);
  }
  let state = hash || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr.map((opt, idx) => ({
    ...opt,
    displayLetter: DISPLAY_LETTERS[idx] || String.fromCharCode(65 + idx),
  }));
}

const CATEGORY_LABELS: Record<QuestionCategory, { en: string; ar: string; color: string }> = {
  tracing: {
    en: 'Code Tracing',
    ar: 'تتبع الكود',
    color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  },
  'bug-hunt': {
    en: 'Bug Hunt',
    ar: 'اكتشف الخطأ',
    color: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  },
  'edge-case': {
    en: 'Edge Case',
    ar: 'حالة طرفية',
    color: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  scenario: {
    en: 'Scenario',
    ar: 'سيناريو عملي',
    color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  },
  storytelling: {
    en: 'Storytelling & KPIs',
    ar: 'سرد القصة والـ KPIs',
    color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  },
};

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  questions,
  modules = [],
  lang,
  solvedIds,
  firstAttemptResults = {},
  onSolve,
  onAttempt,
  onRecordFirstAttempt,
  initialModuleFilter = 'all',
  targetQuestion = null,
  onConsumeTargetQuestion,
}) => {
  const [quizMode, setQuizMode] = useState<'study' | 'exam'>('study');
  const [viewMode, setViewMode] = useState<'list' | 'focus'>('list');
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [sessionSeed, setSessionSeed] = useState<number>(() => Math.floor(Date.now() / 1000) % 99991 + 1);
  const [sessionLimit, setSessionLimit] = useState<'all' | 5 | 10>('all');

  const [selectedModule, setSelectedModule] = useState<string>(initialModuleFilter || 'all');
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'Core' | 'Applied' | 'Tricky'>('all');
  const [onlyMissed, setOnlyMissed] = useState<boolean>(false);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong' | null>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [assistedIds, setAssistedIds] = useState<Record<string, boolean>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<PracticeQuestion[] | null>(null);
  const examSubmitted = submittedQuestions !== null;
  const [modelModalQuestion, setModelModalQuestion] = useState<PracticeQuestion | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedModule(initialModuleFilter || 'all');
  }, [initialModuleFilter]);

  useEffect(() => {
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setOnlyMissed(false);
    setFocusIndex(0);
    setSubmittedQuestions(null);
  }, [questions]);

  // Compute filtered list
  const filteredBase = useMemo(() => {
    return questions.filter((q) => {
      if (selectedModule !== 'all' && q.moduleId !== selectedModule) return false;
      if (selectedCategory !== 'all' && q.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      if (onlyMissed) {
        const first = firstAttemptResults[q.id];
        if (first === 'unaided') return false;
      }
      return true;
    });
  }, [questions, selectedModule, selectedCategory, selectedDifficulty, onlyMissed, firstAttemptResults]);

  const eligible = useMemo(() => {
    if (sessionLimit === 'all') return filteredBase;
    return filteredBase.slice(0, sessionLimit);
  }, [filteredBase, sessionLimit]);

  // Recording a correct first attempt removes it from the missed filter.
  // Grade and review the original paper until a retake or a filter change.
  const filtered = submittedQuestions ?? eligible;

  // Clamp focusIndex when filtered list shrinks
  useEffect(() => {
    if (focusIndex >= filtered.length && filtered.length > 0) {
      setFocusIndex(0);
    }
  }, [filtered.length, focusIndex]);

  // Deep-link from GlobalSearchModal
  useEffect(() => {
    if (!targetQuestion?.id) return;
    if (!questions.some((q) => q.id === targetQuestion.id)) return;
    setSelectedModule('all');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setOnlyMissed(false);
    setSessionLimit('all');
    if (quizMode === 'exam') {
      setSubmittedQuestions(null);
      setSelectedOptions({});
      setCheckedStatus({});
    }
    setHighlightedId(targetQuestion.id);
    const idx = questions.findIndex((q) => q.id === targetQuestion.id);
    if (idx >= 0) setFocusIndex(idx);
    setTimeout(() => {
      document.getElementById(`practice-q-${targetQuestion.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 90);
    onConsumeTargetQuestion?.();
  }, [targetQuestion, questions, onConsumeTargetQuestion]);

  const resetExamIfNeeded = () => {
    if (quizMode === 'exam') {
      setSubmittedQuestions(null);
      setSelectedOptions({});
      setCheckedStatus({});
    }
  };

  // Precompute shuffled options per question for this session
  const shuffledMap = useMemo(() => {
    const map: Record<string, ReturnType<typeof getShuffledOptions>> = {};
    for (const q of questions) {
      map[q.id] = getShuffledOptions(q, sessionSeed);
    }
    return map;
  }, [questions, sessionSeed]);

  const handleSwitchMode = (nextMode: 'study' | 'exam') => {
    setQuizMode(nextMode);
    setSelectedOptions({});
    setCheckedStatus({});
    setShowHint({});
    setSubmittedQuestions(null);
    setModelModalQuestion(null);
  };

  const handleReshuffle = () => {
    setSessionSeed((s) => s + 1);
    setSelectedOptions({});
    setCheckedStatus({});
    setShowHint({});
    setSubmittedQuestions(null);
  };

  const handleRevealHint = (qId: string) => {
    setShowHint((p) => ({ ...p, [qId]: true }));
    if (!firstAttemptResults[qId] && !checkedStatus[qId]) {
      setAssistedIds((p) => ({ ...p, [qId]: true }));
      onRecordFirstAttempt?.(qId, 'assisted');
    }
  };

  const handleOpenModelAnswer = (q: PracticeQuestion) => {
    if (!firstAttemptResults[q.id] && !checkedStatus[q.id]) {
      setAssistedIds((p) => ({ ...p, [q.id]: true }));
      onRecordFirstAttempt?.(q.id, 'assisted');
    }
    setModelModalQuestion(q);
  };

  const handleSelectOption = (q: PracticeQuestion, optId: string) => {
    if (quizMode === 'exam') {
      if (examSubmitted) return;
      setSelectedOptions((prev) => ({ ...prev, [q.id]: optId }));
      return;
    }

    if (checkedStatus[q.id] === 'correct') return;
    setSelectedOptions((prev) => ({ ...prev, [q.id]: optId }));
    onAttempt(q.id);
    const isCorrect = optId === q.correctOptionId;
    if (!firstAttemptResults[q.id]) {
      if (isCorrect) {
        onRecordFirstAttempt?.(q.id, assistedIds[q.id] ? 'assisted' : 'unaided');
      } else {
        onRecordFirstAttempt?.(q.id, 'wrong');
      }
    }
    if (isCorrect) {
      setCheckedStatus((prev) => ({ ...prev, [q.id]: 'correct' }));
      onSolve(q.id);
    } else {
      setCheckedStatus((prev) => ({ ...prev, [q.id]: 'wrong' }));
    }
  };

  const handleSubmitExam = () => {
    const nextStatus: Record<string, 'correct' | 'wrong' | null> = {};
    for (const q of filtered) {
      const picked = selectedOptions[q.id];
      if (!picked) {
        nextStatus[q.id] = null;
        continue;
      }
      onAttempt(q.id);
      const ok = picked === q.correctOptionId;
      nextStatus[q.id] = ok ? 'correct' : 'wrong';
      if (!firstAttemptResults[q.id]) {
        onRecordFirstAttempt?.(q.id, ok ? 'unaided' : 'wrong');
      }
      if (ok) onSolve(q.id);
    }
    setCheckedStatus(nextStatus);
    setSubmittedQuestions(filtered);
  };

  const handleTryAgainWithHint = (qId: string) => {
    setSelectedOptions((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    setCheckedStatus((prev) => ({ ...prev, [qId]: null }));
    setShowHint((prev) => ({ ...prev, [qId]: true }));
  };

  // Stats
  const unaidedCount = filtered.filter((q) => firstAttemptResults[q.id] === 'unaided').length;
  const solvedCount = filtered.filter((q) => solvedIds.includes(q.id)).length;
  const examAnsweredCount = filtered.filter((q) => Boolean(selectedOptions[q.id])).length;
  const examCorrectCount = filtered.filter((q) => selectedOptions[q.id] === q.correctOptionId).length;

  const visibleQuestions =
    viewMode === 'focus' && filtered.length > 0
      ? [{ q: filtered[Math.min(focusIndex, filtered.length - 1)], idx: Math.min(focusIndex, filtered.length - 1) }]
      : filtered.map((q, idx) => ({ q, idx }));

  const modalShuffled = modelModalQuestion ? shuffledMap[modelModalQuestion.id] || [] : [];
  const modalCorrectOpt = modalShuffled.find((o) => o.id === modelModalQuestion?.correctOptionId);

  return (
    <div className="space-y-5">
      {/* Mode & Controls Header */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Study vs Exam Mode */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => handleSwitchMode('study')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  quizMode === 'study'
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'وضع المذاكرة' : 'Study Mode'}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode('exam')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  quizMode === 'exam'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'وضع الامتحان (بدون تلميحات)' : 'Exam Mode (Blind)'}
              </button>
            </div>

            {/* List vs Focus View */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                  viewMode === 'list' ? 'bg-slate-800 text-white dark:bg-slate-700' : 'text-slate-500'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'قائمة' : 'List'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                  viewMode === 'focus' ? 'bg-slate-800 text-white dark:bg-slate-700' : 'text-slate-500'
                }`}
              >
                <Square className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'سؤال بسؤال' : 'Focus (1-by-1)'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleReshuffle}
              title={lang === 'ar' ? 'إعادة خلط الاختيارات' : 'Reshuffle Choices'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              <Shuffle className="h-3.5 w-3.5 text-cyan-500" />
              {lang === 'ar' ? 'خلط' : 'Shuffle'}
            </button>
          </div>

          {/* Honest Stats Pill */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {quizMode === 'study' ? (
              <>
                <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-emerald-600 dark:text-emerald-400">
                  {lang === 'ar'
                    ? `أول محاولة بدون مساعدة: ${unaidedCount}/${filtered.length}`
                    : `1st-Try Unaided: ${unaidedCount}/${filtered.length}`}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {lang === 'ar'
                    ? `محلول: ${solvedCount}/${filtered.length}`
                    : `Solved: ${solvedCount}/${filtered.length}`}
                </span>
              </>
            ) : (
              <span className="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-indigo-600 dark:text-indigo-300">
                {lang === 'ar'
                  ? `تم اختيار ${examAnsweredCount} من ${filtered.length}`
                  : `Answered ${examAnsweredCount} / ${filtered.length}`}
              </span>
            )}
          </div>
        </div>

        {/* Module Filter Row */}
        {modules.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => {
                setSelectedModule('all');
                setFocusIndex(0);
                resetExamIfNeeded();
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                selectedModule === 'all'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? `كل الوحدات (${questions.length})` : `All Modules (${questions.length})`}
            </button>
            {modules.map((m) => {
              const cnt = questions.filter((q) => q.moduleId === m.id).length;
              if (cnt === 0) return null;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setSelectedModule(m.id);
                    setFocusIndex(0);
                    resetExamIfNeeded();
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    selectedModule === m.id
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {m.badge} ({cnt})
                </button>
              );
            })}
          </div>
        )}

        {/* Secondary Filters: Category, Difficulty, Missed-Only, Quick-Session Size */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'Core', 'Applied', 'Tricky'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => {
                  setSelectedDifficulty(diff);
                  setFocusIndex(0);
                  resetExamIfNeeded();
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                  selectedDifficulty === diff
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {diff === 'all' ? (lang === 'ar' ? 'كل الصعوبات' : 'All Levels') : diff}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setOnlyMissed((v) => !v);
                setFocusIndex(0);
                resetExamIfNeeded();
              }}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-bold transition ${
                onlyMissed
                  ? 'border-rose-500 bg-rose-500/20 text-rose-600 dark:text-rose-300'
                  : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lang === 'ar' ? 'أخطائي / لم أجبها وحدي' : 'Missed / Needs Practice'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="font-semibold text-slate-500">
              {lang === 'ar' ? 'طول الجلسة:' : 'Session:'}
            </span>
            {(['all', 5, 10] as const).map((lim) => (
              <button
                key={String(lim)}
                type="button"
                onClick={() => {
                  setSessionLimit(lim);
                  setFocusIndex(0);
                  resetExamIfNeeded();
                }}
                className={`rounded-md px-2 py-1 font-mono font-bold ${
                  sessionLimit === lim
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {lim === 'all' ? (lang === 'ar' ? 'الكل' : 'All') : `${lim}Q`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exam Mode Banner / Result Summary */}
      {quizMode === 'exam' && (
        <div className="rounded-2xl border border-indigo-500/35 bg-indigo-500/10 p-4">
          {!examSubmitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-indigo-900 dark:text-indigo-200" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <span className="font-bold">
                  {lang === 'ar' ? 'وضع الامتحان الأعمى نشط: ' : 'Blind Exam Mode Active: '}
                </span>
                {lang === 'ar'
                  ? 'التلميحات والحلول والشارات مخفية حتى تضغط "تسليم الامتحان".'
                  : 'Hints, model answers, and prior mastery badges are hidden until you submit.'}
              </div>
              <button
                type="button"
                disabled={filtered.length === 0}
                onClick={handleSubmitExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                <Award className="h-4 w-4" />
                {lang === 'ar'
                  ? `تسليم الامتحان (${examAnsweredCount}/${filtered.length})`
                  : `Submit Exam (${examAnsweredCount}/${filtered.length})`}
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === 'ar'
                    ? `نتيجة الامتحان: ${examCorrectCount} / ${filtered.length} (${Math.round((examCorrectCount / Math.max(1, filtered.length)) * 100)}%)`
                    : `Exam Score: ${examCorrectCount} / ${filtered.length} (${Math.round((examCorrectCount / Math.max(1, filtered.length)) * 100)}%)`}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  {lang === 'ar'
                    ? `إجابات صحيحة: ${examCorrectCount} · أخطاء: ${examAnsweredCount - examCorrectCount} · بدون إجابة: ${filtered.length - examAnsweredCount}`
                    : `Correct: ${examCorrectCount} · Incorrect: ${examAnsweredCount - examCorrectCount} · Skipped: ${filtered.length - examAnsweredCount}`}
                </div>
              </div>
              <button
                type="button"
                onClick={handleReshuffle}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'امتحان جديد بخلط جديد' : 'Retake with New Shuffle'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Focus Navigation Strip */}
      {viewMode === 'focus' && filtered.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/70">
          <button
            type="button"
            disabled={focusIndex === 0}
            onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            {lang === 'ar' ? 'السابق' : 'Prev'}
          </button>
          <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
            {focusIndex + 1} / {filtered.length}
          </span>
          <button
            type="button"
            disabled={focusIndex >= filtered.length - 1}
            onClick={() => setFocusIndex((i) => Math.min(filtered.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200"
          >
            {lang === 'ar' ? 'التالي' : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Empty Filter State */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/60">
          {lang === 'ar'
            ? 'لا توجد أسئلة تطابق الفلاتر المختارة حالياً.'
            : 'No questions match the current filters.'}
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-5">
        {visibleQuestions.map(({ q, idx }) => {
          const picked = selectedOptions[q.id];
          const status = checkedStatus[q.id];
          const isSolved = solvedIds.includes(q.id);
          const firstOutcome = firstAttemptResults[q.id];
          const catMeta = CATEGORY_LABELS[q.category];
          const options = shuffledMap[q.id] || [];
          const hideHistoryInExam = quizMode === 'exam' && !examSubmitted;
          const isHighlighted = highlightedId === q.id;

          return (
            <div
              key={q.id}
              id={`practice-q-${q.id}`}
              className={`scroll-mt-24 rounded-2xl border p-5 transition ${
                isHighlighted
                  ? 'border-cyan-500 bg-cyan-500/5 ring-2 ring-cyan-500/40'
                  : !hideHistoryInExam && isSolved
                  ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              {/* Header */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-200 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Q{idx + 1}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${catMeta.color}`}>
                    {catMeta[lang]}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {q.difficulty}
                  </span>
                </div>

                {!hideHistoryInExam && (
                  <div className="flex items-center gap-2">
                    {firstOutcome === 'unaided' && (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'صحيح من أول محاولة' : '1st-Try Unaided'}
                      </span>
                    )}
                    {firstOutcome === 'assisted' && (
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-300">
                        {lang === 'ar' ? 'بمساعدة (تلميح/حل)' : 'Assisted'}
                      </span>
                    )}
                    {firstOutcome === 'wrong' && isSolved && (
                      <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-bold text-cyan-600 dark:text-cyan-300">
                        {lang === 'ar' ? 'تم تصحيحه بعد إعادة' : 'Corrected on Retry'}
                      </span>
                    )}
                    {!firstOutcome && isSolved && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        {lang === 'ar' ? 'محلول (سابقاً)' : 'Solved (Legacy)'}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Prompt */}
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className={`mb-4 text-[15px] font-medium text-slate-900 dark:text-slate-100 ${
                  lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                }`}
              >
                <RichText text={q.prompt[lang]} lang={lang} />
              </div>

              {q.codeSnippet && (
                <CodeBlock
                  rawCode={q.codeSnippet}
                  language={q.codeLanguage || 'python'}
                  lang={lang}
                />
              )}

              {/* Hint Box (Study Mode only) */}
              {quizMode === 'study' && showHint[q.id] && (
                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-800 dark:text-amber-200"
                >
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div className="min-w-0 flex-1">
                    <span className="font-bold">{lang === 'ar' ? 'تلميح: ' : 'Hint: '}</span>
                    <RichText text={q.hint[lang]} lang={lang} />
                  </div>
                </div>
              )}

              {/* Shuffled Options (Always LTR for technical English options) */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" dir="ltr">
                {options.map((opt) => {
                  const isPicked = picked === opt.id;
                  const isCorrectOpt = opt.id === q.correctOptionId;
                  let btnStyle =
                    'border-slate-200 bg-slate-50/70 hover:border-cyan-400/60 hover:bg-cyan-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/50';

                  if (hideHistoryInExam) {
                    if (isPicked) {
                      btnStyle = 'border-indigo-500 bg-indigo-500/15 text-indigo-900 dark:text-indigo-200';
                    }
                  } else if (quizMode === 'exam' && examSubmitted) {
                    if (picked && isCorrectOpt) {
                      btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                    } else if (isPicked) {
                      btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                    }
                  } else {
                    if (status === 'correct' && isCorrectOpt) {
                      btnStyle =
                        'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                    } else if (status === 'wrong' && isPicked) {
                      btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(q, opt.id)}
                      className={`flex min-w-0 items-start gap-3 rounded-xl border p-3.5 text-left transition ${btnStyle}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold uppercase">
                        {opt.displayLetter}
                      </span>
                      <span className="min-w-0 flex-1 [overflow-wrap:anywhere] text-sm font-medium leading-snug">
                        <RichText text={opt.label} lang="en" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Retry / Model Answer Bar */}
              {!hideHistoryInExam && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-2">
                    {status === 'correct' && (
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        {lang === 'ar'
                          ? 'إجابة ممتازة! راجع الشرح النموذجي لتثبيت الفكرة.'
                          : 'Spot on! Open the Model Answer to lock in the reasoning.'}
                      </span>
                    )}
                    {status === 'wrong' && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-rose-600 dark:text-rose-400">
                          <XCircle className="h-4 w-4" />
                          {lang === 'ar' ? 'ليست الإجابة الصحيحة.' : 'Not quite right.'}
                        </span>
                        {quizMode === 'study' && (
                          <button
                            type="button"
                            onClick={() => handleTryAgainWithHint(q.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-500/25 dark:text-amber-300"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            {lang === 'ar' ? 'حاول تاني (تلميح فقط)' : 'Try Again (Hint Only)'}
                          </button>
                        )}
                      </div>
                    )}
                    {quizMode === 'study' && !status && !showHint[q.id] && (
                      <button
                        type="button"
                        onClick={() => handleRevealHint(q.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-amber-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-amber-300"
                      >
                        <Lightbulb className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'اعرض تلميح' : 'Need a Hint?'}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenModelAnswer(q)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {lang === 'ar' ? 'اعرض الإجابة النموذجية' : 'Show Model Answer'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Model Answer Modal (Uses live shuffled display letters A–D!) */}
      {modelModalQuestion && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setModelModalQuestion(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-white p-6 shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? 'الإجابة النموذجية والشرح التفصيلي' : 'Model Answer & Deep Walkthrough'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModelModalQuestion(null)}
                aria-label="Close Model Answer"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Correct Option Highlight (Uses live shuffled displayLetter!) */}
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4" dir="ltr">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {lang === 'ar' ? 'الإجابة الصحيحة' : 'Correct Answer'}
                </div>
                <div className="font-semibold text-slate-900 dark:text-white">
                  ({modalCorrectOpt?.displayLetter || modelModalQuestion.correctOptionId.toUpperCase()}){' '}
                  <RichText text={modalCorrectOpt?.label || ''} lang="en" />
                </div>
              </div>

              {/* Core Concept */}
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className={`rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 ${
                  lang === 'ar' ? 'text-right' : 'text-left'
                }`}
              >
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {lang === 'ar' ? 'الفكرة الأساسية' : 'Core Concept'}
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200">
                  <RichText text={modelModalQuestion.modelAnswer.coreConcept[lang]} lang={lang} />
                </p>
              </div>

              {/* Step-by-step Walkthrough */}
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'ar' ? 'الشرح خطوة بخطوة' : 'Step-by-Step Walkthrough'}
                </h4>
                <ol className="space-y-2">
                  {modelModalQuestion.modelAnswer.walkthrough.map((step, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2.5 rounded-lg bg-slate-100/80 p-3 text-sm text-slate-800 dark:bg-slate-800/60 dark:text-slate-200 ${
                        lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                        <RichText text={step[lang]} lang={lang} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {modalShuffled.some(o => o.whyWrong) && (
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-500">
                  {lang === 'ar' ? 'لماذا الاختيارات الأخرى خاطئة؟' : 'Why Other Options Fail'}
                </h4>
                <div className="space-y-2">
                  {modalShuffled
                    .filter((o) => o.id !== modelModalQuestion.correctOptionId && o.whyWrong)
                    .map((o) => (
                      <div
                        key={o.id}
                        className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono font-bold uppercase text-rose-500">
                          ({o.displayLetter}){' '}
                        </span>
                        <RichText text={o.whyWrong![lang]} lang={lang} />
                      </div>
                    ))}
                </div>
              </div>

              )}
              {/* Exam Takeaway */}
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3.5 text-xs font-medium text-indigo-900 dark:text-indigo-200"
              >
                <span className="font-bold">{lang === 'ar' ? 'الخلاصة للامتحان: ' : 'Key Takeaway: '}</span>
                <RichText text={modelModalQuestion.modelAnswer.takeaway[lang]} lang={lang} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
