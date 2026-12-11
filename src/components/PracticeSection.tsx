import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  RotateCcw,
  Sparkles,
  Filter,
  X,
} from 'lucide-react';
import { Lang, PracticeQuestion, QuestionCategory } from '../types';
import { RichText } from './RichText';
import { CodeBlock } from './CodeBlock';

interface PracticeSectionProps {
  questions: PracticeQuestion[];
  lang: Lang;
  solvedIds: string[];
  onSolve: (questionId: string) => void;
  onAttempt: (questionId: string) => void;
  moduleFilter?: string;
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
  lang,
  solvedIds,
  onSolve,
  onAttempt,
  moduleFilter = 'all',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'all'>('all');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong' | null>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [modelModalQuestion, setModelModalQuestion] = useState<PracticeQuestion | null>(null);

  useEffect(() => {
    setSelectedCategory('all');
  }, [questions]);

  const filtered = questions.filter((q) => {
    if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
    if (selectedCategory !== 'all' && q.category !== selectedCategory) return false;
    return true;
  });

  const handleSelectOption = (q: PracticeQuestion, optId: string) => {
    if (checkedStatus[q.id] === 'correct') return;
    setSelectedOptions((prev) => ({ ...prev, [q.id]: optId }));
    onAttempt(q.id);
    if (optId === q.correctOptionId) {
      setCheckedStatus((prev) => ({ ...prev, [q.id]: 'correct' }));
      onSolve(q.id);
    } else {
      setCheckedStatus((prev) => ({ ...prev, [q.id]: 'wrong' }));
    }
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

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {lang === 'ar'
              ? `الكل (${questions.filter((q) => moduleFilter === 'all' || q.moduleId === moduleFilter).length})`
              : `All (${questions.filter((q) => moduleFilter === 'all' || q.moduleId === moduleFilter).length})`}
          </button>
          {(Object.keys(CATEGORY_LABELS) as QuestionCategory[]).map((cat) => {
            const count = questions.filter(
              (q) => (moduleFilter === 'all' || q.moduleId === moduleFilter) && q.category === cat
            ).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {CATEGORY_LABELS[cat][lang]} ({count})
              </button>
            );
          })}
        </div>
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {lang === 'ar'
            ? `تم حل ${filtered.filter((q) => solvedIds.includes(q.id)).length} من ${filtered.length}`
            : `Solved ${filtered.filter((q) => solvedIds.includes(q.id)).length} / ${filtered.length}`}
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-5">
        {filtered.map((q, index) => {
          const picked = selectedOptions[q.id];
          const status = checkedStatus[q.id];
          const isSolved = solvedIds.includes(q.id);
          const catMeta = CATEGORY_LABELS[q.category];

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-5 transition ${
                isSolved
                  ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/15'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              {/* Header */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-200 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Q{index + 1}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${catMeta.color}`}>
                    {catMeta[lang]}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {q.difficulty}
                  </span>
                </div>
                {isSolved && (
                  <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    {lang === 'ar' ? 'تم الحل' : 'Mastered'}
                  </span>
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

              {/* Hint Box */}
              {showHint[q.id] && (
                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-800 dark:text-amber-200"
                >
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <div>
                    <span className="font-bold">{lang === 'ar' ? 'تلميح: ' : 'Hint: '}</span>
                    <RichText text={q.hint[lang]} lang={lang} />
                  </div>
                </div>
              )}

              {/* Options */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const isPicked = picked === opt.id;
                  const isCorrectOpt = opt.id === q.correctOptionId;
                  let btnStyle =
                    'border-slate-200 bg-slate-50/70 hover:border-cyan-400/60 hover:bg-cyan-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/50';

                  if (status === 'correct' && isCorrectOpt) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (status === 'wrong' && isPicked) {
                    btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(q, opt.id)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${btnStyle}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold uppercase">
                        {opt.id}
                      </span>
                      <span className="text-sm font-medium leading-snug">
                        <RichText text={opt.label} lang="en" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Retry / Model Answer Bar */}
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
                      <button
                        type="button"
                        onClick={() => handleTryAgainWithHint(q.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-500/25 dark:text-amber-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'حاول تاني (تلميح فقط)' : 'Try Again (Hint Only)'}
                      </button>
                    </div>
                  )}
                  {!status && !showHint[q.id] && (
                    <button
                      type="button"
                      onClick={() => setShowHint((p) => ({ ...p, [q.id]: true }))}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-amber-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-amber-300"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'اعرض تلميح' : 'Need a Hint?'}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setModelModalQuestion(q)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {lang === 'ar' ? 'اعرض الإجابة النموذجية' : 'Show Model Answer'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Model Answer Modal */}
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
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Correct Option Highlight */}
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {lang === 'ar' ? 'الإجابة الصحيحة' : 'Correct Answer'}
                </div>
                <div className="font-semibold text-slate-900 dark:text-white">
                  ({modelModalQuestion.correctOptionId.toUpperCase()}){' '}
                  <RichText
                    text={
                      modelModalQuestion.options.find(
                        (o) => o.id === modelModalQuestion.correctOptionId
                      )?.label || ''
                    }
                    lang="en"
                  />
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
                      className="flex items-start gap-2.5 rounded-lg bg-slate-100/80 p-3 text-sm text-slate-800 dark:bg-slate-800/60 dark:text-slate-200"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
                        {i + 1}
                      </span>
                      <RichText text={step[lang]} lang={lang} />
                    </li>
                  ))}
                </ol>
              </div>

              {/* Why Wrong Options Fail */}
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-500">
                  {lang === 'ar' ? 'لماذا الاختيارات الأخرى خاطئة؟' : 'Why Other Options Fail'}
                </h4>
                <div className="space-y-2">
                  {modelModalQuestion.options
                    .filter((o) => o.id !== modelModalQuestion.correctOptionId && o.whyWrong)
                    .map((o) => (
                      <div
                        key={o.id}
                        className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono font-bold uppercase text-rose-500">
                          ({o.id}){' '}
                        </span>
                        <RichText text={o.whyWrong![lang]} lang={lang} />
                      </div>
                    ))}
                </div>
              </div>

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
