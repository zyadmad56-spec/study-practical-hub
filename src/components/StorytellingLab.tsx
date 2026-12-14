import React, { useEffect, useState } from 'react';
import {
  Mic,
  ShieldAlert,
  CheckCircle2,
  Circle,
  Lock,
  Unlock,
  Sparkles,
  Copy,
  Check,
  BarChart3,
  Target,
  UserCheck,
  Eye,
  MessageSquareWarning,
  ArrowRight,
  Award,
} from 'lucide-react';
import { Lang, StorytellingAudience, StorytellingCase } from '../types';
import { RichText } from './RichText';

interface StorytellingLabProps {
  cases: StorytellingCase[];
  lang: Lang;
  practicedIds: string[];
  attemptedIds: string[];
  savedPitches: Record<string, string>;
  savedFollowUpDrafts?: Record<string, string>;
  savedRubricChecks?: Record<string, boolean[]>;
  onSavePitch: (caseId: string, pitch: string) => void;
  onSaveFollowUp?: (caseId: string, draft: string) => void;
  onSaveRubric?: (caseId: string, checks: boolean[]) => void;
  onMarkAttempted: (caseId: string) => void;
  onMarkPracticed: (caseId: string) => void;
  initialCaseId?: string;
}

const AUDIENCE_LABELS: Record<'all' | StorytellingAudience, { en: string; ar: string }> = {
  all: { en: 'All Audiences', ar: 'كل المستويات' },
  executive: { en: 'Executive / CEO', ar: 'الإدارة العليا (Executive)' },
  manager: { en: 'Department Manager', ar: 'مدير القسم (Manager)' },
  analyst: { en: 'Technical / Analyst Defense', ar: 'مناقشة فنية (Analyst)' },
};

const PILLAR_LABELS = {
  intuition: { en: 'Conceptual & Statistical Intuition', ar: 'الفهم الإحصائي والمفاهيمي' },
  impact: { en: 'Business Impact & Decision', ar: 'أثر القرار على البزنس' },
  technical: { en: 'Technical & Data Precision', ar: 'دقة الأرقام و DAX' },
  traps: { en: 'Trap & Edge-Case Resistance', ar: 'تجنب الأفخاخ والحالات الطرفية' },
};

export const StorytellingLab: React.FC<StorytellingLabProps> = ({
  cases,
  lang,
  practicedIds,
  attemptedIds,
  savedPitches,
  savedFollowUpDrafts = {},
  savedRubricChecks = {},
  onSavePitch,
  onSaveFollowUp,
  onSaveRubric,
  onMarkAttempted,
  onMarkPracticed,
  initialCaseId,
}) => {
  const [audienceFilter, setAudienceFilter] = useState<'all' | StorytellingAudience>('all');
  const [activeId, setActiveId] = useState<string>(initialCaseId || cases[0]?.id || '');
  // Stage per case: 1 = Opening Trap, 2 = Follow-Up Objection, 3 = Full Review Unlocked
  const [stageByCase, setStageByCase] = useState<Record<string, 1 | 2 | 3>>({});
  const [peekModeByCase, setPeekModeByCase] = useState<Record<string, boolean>>({});
  const [spokenByCase, setSpokenByCase] = useState<Record<string, boolean>>({});
  const [localFollowUpDrafts, setLocalFollowUpDrafts] = useState<Record<string, string>>({});
  const [localRubricChecks, setLocalRubricChecks] = useState<Record<string, boolean[]>>({});
  const [validationErr, setValidationErr] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (initialCaseId && cases.some((c) => c.id === initialCaseId)) {
      setAudienceFilter('all');
      setActiveId(initialCaseId);
      setValidationErr(null);
    }
  }, [initialCaseId, cases]);

  const filteredCases =
    audienceFilter === 'all' ? cases : cases.filter((c) => c.audience === audienceFilter);

  const activeCase =
    filteredCases.find((c) => c.id === activeId) || filteredCases[0] || cases[0];

  if (!activeCase) return null;

  const isPracticed = practicedIds.includes(activeCase.id);
  const isAttempted = attemptedIds.includes(activeCase.id);
  const draftPitch = savedPitches[activeCase.id] || '';
  const followUpDraft =
    onSaveFollowUp ? savedFollowUpDrafts[activeCase.id] || '' : localFollowUpDrafts[activeCase.id] || '';
  const hasFollowUp = Boolean(activeCase.followUpPrompt);

  // Determine live stage (never unlock silently just because practiced or blank!)
  const stage: 1 | 2 | 3 = stageByCase[activeCase.id] || (isAttempted ? 3 : 1);
  const isPeeking = Boolean(peekModeByCase[activeCase.id]);
  const showReview = stage === 3 || isPeeking;

  const rubricItems = activeCase.rubricChecks || [];
  const rubricState =
    (onSaveRubric ? savedRubricChecks[activeCase.id] : localRubricChecks[activeCase.id]) ||
    rubricItems.map(() => false);
  const convictionScore = rubricItems.reduce(
    (sum, item, idx) => sum + (rubricState[idx] ? item.weight : 0),
    0
  );

  const handleFollowUpChange = (val: string) => {
    if (onSaveFollowUp) {
      onSaveFollowUp(activeCase.id, val);
    } else {
      setLocalFollowUpDrafts((p) => ({ ...p, [activeCase.id]: val }));
    }
    setValidationErr(null);
  };

  const handleToggleRubric = (idx: number) => {
    const updated = rubricItems.map((_, i) => (i === idx ? !rubricState[i] : Boolean(rubricState[i])));
    if (onSaveRubric) {
      onSaveRubric(activeCase.id, updated);
    } else {
      setLocalRubricChecks((p) => ({ ...p, [activeCase.id]: updated }));
    }
  };

  const handleStage1Submit = (spokenAloud = false) => {
    if (!spokenAloud && draftPitch.trim().length < 8) {
      setValidationErr(
        lang === 'ar'
          ? 'اكتب ردك الأولي (جملة على الأقل) أو اضغط "أجبت شفهياً" قبل المتابعة.'
          : 'Write your initial defense draft (at least a short sentence) or click "I Answered Aloud" to proceed.'
      );
      return;
    }
    setValidationErr(null);
    setPeekModeByCase((p) => ({ ...p, [activeCase.id]: false }));
    if (spokenAloud) setSpokenByCase((p) => ({ ...p, [activeCase.id]: true }));
    if (hasFollowUp) {
      setStageByCase((p) => ({ ...p, [activeCase.id]: 2 }));
    } else {
      onMarkAttempted(activeCase.id);
      setStageByCase((p) => ({ ...p, [activeCase.id]: 3 }));
    }
  };

  const handleStage2Submit = (spokenAloud = false) => {
    if (!spokenAloud && followUpDraft.trim().length < 5) {
      setValidationErr(
        lang === 'ar'
          ? 'رد على اعتراض د. شادي (أو اضغط "أجبت شفهياً") لفتح التقييم والسكربت النموذجي.'
          : 'Respond to Dr. Shady’s follow-up objection (or click "I Answered Aloud") to unlock the review.'
      );
      return;
    }
    setValidationErr(null);
    setPeekModeByCase((p) => ({ ...p, [activeCase.id]: false }));
    onMarkAttempted(activeCase.id);
    setStageByCase((p) => ({ ...p, [activeCase.id]: 3 }));
  };

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(activeCase.modelExecutiveScript);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const displayedKpis = showReview
    ? activeCase.kpiSnapshot
    : activeCase.rawKpiSnapshot || activeCase.kpiSnapshot;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
              <Mic className="h-5 w-5" />
            </div>
            <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'مختبر مناقشة د. شادي لمشروع Nile (مرحلتين بدون حرق للإجابة)'
                  : 'Dr. Shady Nile Defense Lab (Spoiler-Free 2-Stage Rehearsal)'}
              </h2>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                {lang === 'ar'
                  ? '1) اكتب ردك على الفخ بدون ما تشوف الحل، 2) واجه اعتراض د. شادي، 3) قيّم نفسك على الـ 4 محاور (35/30/20/15) وافتح السكربت.'
                  : 'Stage 1: Answer the opening trap blind → Stage 2: Handle Dr. Shady’s follow-up objection → Stage 3: Self-score on the 4 pillars (35/30/20/15) & review.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <UserCheck className="h-4 w-4" />
            <span>
              {practicedIds.length}/{cases.length}{' '}
              {lang === 'ar' ? 'مناقشة متدرب عليها' : 'Defenses Practiced'}
            </span>
          </div>
        </div>

        {/* Audience Filter */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          {(['all', 'executive', 'manager', 'analyst'] as const).map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => {
                setAudienceFilter(aud);
                setValidationErr(null);
                const firstMatch =
                  aud === 'all' ? cases[0] : cases.find((c) => c.audience === aud);
                if (firstMatch) setActiveId(firstMatch.id);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                audienceFilter === aud
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {AUDIENCE_LABELS[aud][lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout (Compact selector on mobile, split sidebar on desktop) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Mobile Compact Case Selector */}
        <div className="lg:hidden">
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
            {lang === 'ar' ? 'اختر سيناريو المناقشة' : 'Select Defense Scenario'}
          </label>
          <select
            value={activeCase.id}
            onChange={(e) => {
              setActiveId(e.target.value);
              setValidationErr(null);
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {filteredCases.map((c, idx) => (
              <option key={c.id} value={c.id}>
                #{idx + 1} · {c.title[lang]} {practicedIds.includes(c.id) ? '✓' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Left Case Selector */}
        <div className="hidden space-y-2 lg:col-span-4 lg:block">
          {filteredCases.map((c, idx) => {
            const active = c.id === activeCase.id;
            const done = practicedIds.includes(c.id);
            const attempted = attemptedIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveId(c.id);
                  setValidationErr(null);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    #{idx + 1} · {AUDIENCE_LABELS[c.audience].en.split(' ')[0]}
                  </span>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'مكتمل' : 'Practiced'}
                    </span>
                  ) : attempted ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <Unlock className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'مفتوح' : 'Reviewed'}
                    </span>
                  ) : (
                    <Circle className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </div>
                <div className="text-sm font-bold leading-snug text-slate-900 dark:text-white">
                  {c.title[lang]}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {c.sourceDeck}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Active Case Workspace */}
        <div className="space-y-5 lg:col-span-8">
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-6">
            {/* Title + Stage Indicator */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    {AUDIENCE_LABELS[activeCase.audience][lang]}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {activeCase.sourceDeck}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeCase.title[lang]}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {stage === 3 && (
                  <button
                    type="button"
                    onClick={() => onMarkPracticed(activeCase.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                      isPracticed
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isPracticed
                      ? lang === 'ar'
                        ? 'تم التدريب ✓'
                        : 'Practiced ✓'
                      : lang === 'ar'
                      ? 'تحديد كمكتمل'
                      : 'Mark Practiced'}
                  </button>
                )}
              </div>
            </div>

            {/* Stage Progress Stepper */}
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-center text-[11px] font-bold dark:border-slate-800 dark:bg-slate-950/60">
              <div className={`rounded-lg py-1.5 ${stage >= 1 ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300' : 'text-slate-400'}`}>
                1. {lang === 'ar' ? 'الموقف والرد' : 'Brief & Answer'}
              </div>
              <div className={`rounded-lg py-1.5 ${stage >= 2 ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300' : 'text-slate-400'}`}>
                2. {lang === 'ar' ? 'اعتراض د. شادي' : 'Follow-Up Trap'}
              </div>
              <div className={`rounded-lg py-1.5 ${stage === 3 ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300' : 'text-slate-400'}`}>
                3. {lang === 'ar' ? 'التقييم والحل' : '4-Pillar Review'}
              </div>
            </div>

            {/* Raw Situation */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'الموقف الخام (Raw Brief)' : 'Raw Business Brief'}
              </div>
              <RichText
                text={activeCase.rawSituation[lang]}
                lang={lang}
                className="text-sm leading-relaxed text-slate-700 dark:text-slate-200"
              />
            </div>

            {/* KPI Cards (Non-spoiler Raw before unlock; Diagnostic after unlock) */}
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {showReview
                  ? lang === 'ar'
                    ? 'الأرقام التشخيصية بعد الحل'
                    : 'Diagnostic KPIs (Unlocked)'
                  : lang === 'ar'
                  ? 'المدخلات الخام المتاحة لك في المناقشة'
                  : 'Raw Evidence Available to You'}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {displayedKpis.map((kpi, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border p-3.5 ${
                      showReview
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
                    }`}
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {kpi.label}
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-slate-900 dark:text-white">
                      {kpi.value}
                    </div>
                    {kpi.note && (
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {kpi.note[lang]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Dr. Shady Opening Trap Prompt */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <ShieldAlert className="h-4 w-4" />
                {lang === 'ar' ? 'سؤال د. شادي (المرحلة 1)' : 'Dr. Shady Opening Challenge (Stage 1)'}
              </div>
              <RichText
                text={activeCase.shadyTrapPrompt[lang]}
                lang={lang}
                className="text-sm font-medium leading-relaxed text-slate-800 dark:text-amber-100"
              />
            </div>

            {/* STAGE 1 INPUT */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'اكتب ردك التنفيذي (قرار مباشر + رقم داعم + خطوة عملية):'
                  : 'Draft Your Opening Defense (Direct Decision + Evidence + Action):'}
              </label>
              <textarea
                rows={4}
                dir="ltr"
                value={draftPitch}
                onChange={(e) => {
                  onSavePitch(activeCase.id, e.target.value);
                  setValidationErr(null);
                }}
                placeholder="Start with your clear recommendation in sentence 1, cite the verified Nile metric, and state the concrete next step..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              {stage === 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStage1Submit(false)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95"
                    >
                      <ArrowRight className="h-4 w-4" />
                      {lang === 'ar' ? 'إرسال الرد ومواجهة سؤال المتابعة' : 'Submit & Face Follow-Up'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStage1Submit(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-bold text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'أجبت شفهياً (بصوت عالي)' : 'I Answered Aloud'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPeekModeByCase((p) => ({ ...p, [activeCase.id]: !p[activeCase.id] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {isPeeking
                      ? lang === 'ar'
                        ? 'إخفاء المثال'
                        : 'Hide Example'
                      : lang === 'ar'
                      ? 'مشاهدة المثال للمذاكرة فقط'
                      : 'Peek Example (Study Only)'}
                  </button>
                </div>
              )}
            </div>

            {/* STAGE 2: DR. SHADY FOLLOW-UP OBJECTION */}
            {stage >= 2 && activeCase.followUpPrompt && (
              <div className="space-y-3 rounded-xl border border-rose-500/35 bg-rose-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  <MessageSquareWarning className="h-4 w-4" />
                  {lang === 'ar'
                    ? 'اعتراض د. شادي (المرحلة 2 — Follow-Up)'
                    : 'Dr. Shady Follow-Up Objection (Stage 2)'}
                </div>
                <RichText
                  text={activeCase.followUpPrompt[lang]}
                  lang={lang}
                  className="text-sm font-medium text-slate-800 dark:text-rose-100"
                />
                <textarea
                  rows={3}
                  dir="ltr"
                  value={followUpDraft}
                  onChange={(e) => handleFollowUpChange(e.target.value)}
                  placeholder="Answer Dr. Shady’s follow-up probe with concrete evidence or DAX/Power Query proof..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {stage === 2 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStage2Submit(false)}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500"
                    >
                      <Unlock className="h-4 w-4" />
                      {lang === 'ar' ? 'تأكيد الرد وفتح التقييم والسكربت' : 'Submit & Unlock 4-Pillar Review'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStage2Submit(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-bold text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'أجبت شفهياً' : 'I Answered Aloud'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {validationErr && (
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-300"
              >
                {validationErr}
              </div>
            )}

            {/* STAGE 3 (OR STUDY PEEK): UNLOCKED REVIEW, 4-PILLAR RUBRIC, VISUAL/ACTION & GOLDEN SCRIPT */}
            {showReview && (
              <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                {isPeeking && stage < 3 && (
                  <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    <Lock className="h-3.5 w-3.5" />
                    {lang === 'ar'
                      ? 'وضع المعاينة للمذاكرة فقط — لن يتم احتساب السيناريو كمكتمل إلا بعد إرسال محاولتك.'
                      : 'Study Peek Mode — reading the example does not count as a practiced defense attempt.'}
                  </div>
                )}

                {spokenByCase[activeCase.id] && stage === 3 && (
                  <div className="text-xs font-medium text-cyan-600 dark:text-cyan-400">
                    {lang === 'ar' ? '✓ مسجّل كتدريب شفهي (Self-reported spoken defense)' : '✓ Logged as self-reported spoken practice'}
                  </div>
                )}

                {/* Dr. Shady 4-Pillar Self-Check Rubric (35/30/20/15) */}
                {rubricItems.length > 0 && (
                  <div className="space-y-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                        <Award className="h-4 w-4" />
                        {lang === 'ar'
                          ? 'تقييم د. شادي الذاتي (الـ 4 محاور: 35 / 30 / 20 / 15)'
                          : 'Dr. Shady 4-Pillar Practice Self-Check (35/30/20/15)'}
                      </div>
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-xs font-extrabold ${
                          convictionScore >= 95
                            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                            : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        Practice Score: {convictionScore}% {convictionScore >= 95 ? '✓ Ready!' : '(Target ≥95%)'}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {rubricItems.map((item, idx) => {
                        const checked = Boolean(rubricState[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleToggleRubric(idx)}
                            className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                              checked
                                ? 'border-emerald-500/40 bg-emerald-500/10'
                                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50'
                            }`}
                          >
                            {checked ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                <span>{PILLAR_LABELS[item.pillar][lang]}</span>
                                <span className="font-mono text-indigo-500">{item.weight}%</span>
                              </div>
                              <RichText
                                text={item.criterion[lang]}
                                lang={lang}
                                className="mt-0.5 block text-xs text-slate-800 dark:text-slate-200"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Recommended Visual & Action (Now spoiler-free — only shown AFTER attempt!) */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
                      <BarChart3 className="h-4 w-4" />
                      {lang === 'ar' ? 'الرسم البياني الأنسب' : 'Recommended Visual'}
                    </div>
                    <RichText
                      text={activeCase.recommendedVisuals[lang]}
                      lang={lang}
                      className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    />
                  </div>
                  <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3.5">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      <Target className="h-4 w-4" />
                      {lang === 'ar' ? 'القرار التنفيذي الصح' : 'Recommended Action'}
                    </div>
                    <RichText
                      text={activeCase.recommendedAction[lang]}
                      lang={lang}
                      className="text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    />
                  </div>
                </div>

                {/* Golden Model Script */}
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <Sparkles className="h-4 w-4" />
                      Golden Model Defense Script (English)
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyScript}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {copiedScript ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Script
                        </>
                      )}
                    </button>
                  </div>
                  <p
                    dir="ltr"
                    className="rounded-lg border border-emerald-500/15 bg-white/80 p-3.5 text-sm font-medium leading-relaxed text-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                  >
                    {activeCase.modelExecutiveScript}
                  </p>

                  {activeCase.followUpModelAnswer && (
                    <div className="mt-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Model Reply to Stage 2 Follow-Up
                      </div>
                      <p dir="ltr" className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {activeCase.followUpModelAnswer}
                      </p>
                    </div>
                  )}
                </div>

                {/* Dr. Shady Coaching Notes */}
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'ar' ? 'تعليق د. شادي على الدفاع' : 'Dr. Shady Defense Coaching'}
                  </div>
                  {activeCase.shadyDefenseFeedback.map((fb, i) => (
                    <RichText
                      key={i}
                      text={fb[lang]}
                      lang={lang}
                      className="block text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
