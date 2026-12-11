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
} from 'lucide-react';
import { Lang, StorytellingAudience, StorytellingCase } from '../types';
import { RichText } from './RichText';

interface StorytellingLabProps {
  cases: StorytellingCase[];
  lang: Lang;
  practicedIds: string[];
  attemptedIds: string[];
  savedPitches: Record<string, string>;
  onSavePitch: (caseId: string, pitch: string) => void;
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

export const StorytellingLab: React.FC<StorytellingLabProps> = ({
  cases,
  lang,
  practicedIds,
  attemptedIds,
  savedPitches,
  onSavePitch,
  onMarkAttempted,
  onMarkPracticed,
  initialCaseId,
}) => {
  const [audienceFilter, setAudienceFilter] = useState<'all' | StorytellingAudience>('all');
  const [activeId, setActiveId] = useState<string>(initialCaseId || cases[0]?.id || '');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean[]>>({});
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (initialCaseId && cases.some((c) => c.id === initialCaseId)) {
      setActiveId(initialCaseId);
    }
  }, [initialCaseId, cases]);

  const filteredCases =
    audienceFilter === 'all' ? cases : cases.filter((c) => c.audience === audienceFilter);

  const activeCase =
    filteredCases.find((c) => c.id === activeId) || filteredCases[0] || cases[0];

  if (!activeCase) return null;

  const isPracticed = practicedIds.includes(activeCase.id);
  const isUnlocked = attemptedIds.includes(activeCase.id) || isPracticed;
  const draftPitch = savedPitches[activeCase.id] || '';
  const checklistState =
    checkedItems[activeCase.id] || activeCase.checklistPrompts.map(() => false);

  const toggleChecklistItem = (idx: number) => {
    setCheckedItems((prev) => {
      const current = prev[activeCase.id] || activeCase.checklistPrompts.map(() => false);
      const updated = current.map((val, i) => (i === idx ? !val : val));
      return { ...prev, [activeCase.id]: updated };
    });
  };

  const handleUnlockScript = () => {
    onMarkAttempted(activeCase.id);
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

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shrink-0">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'مختبر سرد القصة والدفاع التنفيذي (Storytelling & Defense Lab)'
                  : 'Storytelling & Executive Defense Lab'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                {lang === 'ar'
                  ? 'اتدرب على أسئلة د. شادي الصعبة، اكتب ردك التنفيذي، وافتح السكربت الإنجليزي النموذجي للمناقشة.'
                  : 'Rehearse Dr. Shady defense traps, draft your own executive recommendation, and unlock the English-only model defense script.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <UserCheck className="w-4 h-4" />
            <span>
              {practicedIds.length}/{cases.length}{' '}
              {lang === 'ar' ? 'سيناريو متدرب' : 'Practiced'}
            </span>
          </div>
        </div>

        {/* Audience Filter */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          {(['all', 'executive', 'manager', 'analyst'] as const).map((aud) => (
            <button
              key={aud}
              onClick={() => {
                setAudienceFilter(aud);
                const firstMatch =
                  aud === 'all' ? cases[0] : cases.find((c) => c.audience === aud);
                if (firstMatch) setActiveId(firstMatch.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                audienceFilter === aud
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {AUDIENCE_LABELS[aud][lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Case Selector */}
        <div className="lg:col-span-4 space-y-2">
          {filteredCases.map((c, idx) => {
            const active = c.id === activeCase.id;
            const done = practicedIds.includes(c.id);
            const attempted = attemptedIds.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/10 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    #{idx + 1} · {AUDIENCE_LABELS[c.audience].en.split(' ')[0]}
                  </span>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'تم التدريب' : 'Practiced'}
                    </span>
                  ) : attempted ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      <Unlock className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'مفتوح' : 'Unlocked'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Circle className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {c.title[lang]}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {c.sourceDeck}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Active Case Workspace */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm space-y-5">
            {/* Title Row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    {AUDIENCE_LABELS[activeCase.audience][lang]}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {activeCase.sourceDeck}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeCase.title[lang]}
                </h3>
              </div>

              <button
                onClick={() => onMarkPracticed(activeCase.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  isPracticed
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isPracticed
                  ? lang === 'ar'
                    ? 'متدرب عليه ✓'
                    : 'Marked Practiced ✓'
                  : lang === 'ar'
                  ? 'تحديد كـ تم التدريب'
                  : 'Mark Defense Practiced'}
              </button>
            </div>

            {/* KPI Snapshot Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeCase.kpiSnapshot.map((kpi, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </div>
                  <div className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {kpi.value}
                  </div>
                  {kpi.note && (
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {kpi.note[lang]}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Raw Situation */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                {lang === 'ar' ? 'الموقف الخام (Raw Situation)' : 'Raw Business Situation'}
              </div>
              <RichText
                text={activeCase.rawSituation[lang]}
                lang={lang}
                className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
              />
            </div>

            {/* Dr. Shady Trap Prompt */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1.5">
                <ShieldAlert className="w-4 h-4" />
                {lang === 'ar' ? 'فخ المناقشة (Dr. Shady Challenge)' : 'Dr. Shady Defense Trap'}
              </div>
              <RichText
                text={activeCase.shadyTrapPrompt[lang]}
                lang={lang}
                className="text-sm text-slate-800 dark:text-amber-100 leading-relaxed font-medium"
              />
            </div>

            {/* Bilingual Defense Checklist */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'نقاط لازم تغطيها في ردك (Defense Checklist)'
                  : 'Required Defense Points Checklist'}
              </div>
              <div className="space-y-2">
                {activeCase.checklistPrompts.map((item, idx) => {
                  const checked = checklistState[idx] || false;
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleChecklistItem(idx)}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all ${
                        checked
                          ? 'border-emerald-500/40 bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <RichText
                        text={item[lang]}
                        lang={lang}
                        className="text-sm text-slate-700 dark:text-slate-200 flex-1"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recommended Visuals & Action */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300 mb-1">
                  <BarChart3 className="w-4 h-4" />
                  {lang === 'ar' ? 'الرسم البياني الأنسب' : 'Recommended Visual'}
                </div>
                <RichText
                  text={activeCase.recommendedVisuals[lang]}
                  lang={lang}
                  className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                />
              </div>
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                  <Target className="w-4 h-4" />
                  {lang === 'ar' ? 'القرار التنفيذي الصح' : 'Recommended Action'}
                </div>
                <RichText
                  text={activeCase.recommendedAction[lang]}
                  lang={lang}
                  className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                />
              </div>
            </div>

            {/* User Pitch Draft Area */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'اكتب مسودة ردك بالإنجليزي قبل ما تفتح السكربت النموذجي (يُحفظ تلقائياً)'
                  : 'Draft Your English Executive Pitch (Auto-Saved Locally)'}
              </label>
              <textarea
                rows={4}
                dir="ltr"
                value={draftPitch}
                onChange={(e) => onSavePitch(activeCase.id, e.target.value)}
                placeholder="Write a 3-sentence executive defense: (1) reject the trap, (2) cite the right metric/formula, (3) state the concrete business action..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={handleUnlockScript}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm hover:opacity-95 transition-opacity"
                >
                  {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  {isUnlocked
                    ? lang === 'ar'
                      ? 'السكربت الإنجليزي مفتوح بالأسفل'
                      : 'Model English Script Unlocked Below'
                    : lang === 'ar'
                    ? 'تأكيد المحاولة وفتح السكربت الإنجليزي النموذجي'
                    : 'Submit Draft & Unlock Model English Script'}
                </button>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'ar'
                    ? 'ملاحظة: السكربت النموذجي بالإنجليزي فقط لتدريب المناقشة'
                    : 'Note: Model Executive Script is strictly English-only for defense prep'}
                </span>
              </div>
            </div>

            {/* Unlocked Model English Script + Shady Defense Feedback */}
            {isUnlocked && (
              <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <Sparkles className="w-4 h-4" />
                      Model Executive English Script — Defense Ready
                    </div>
                    <button
                      onClick={handleCopyScript}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500"
                    >
                      {copiedScript ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Script
                        </>
                      )}
                    </button>
                  </div>
                  <p
                    dir="ltr"
                    className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 font-medium bg-white/80 dark:bg-slate-950/70 p-3.5 rounded-lg border border-emerald-500/15"
                  >
                    {activeCase.modelExecutiveScript}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'ar'
                      ? 'تعليق د. شادي على الدفاع'
                      : 'Dr. Shady Defense Coaching'}
                  </div>
                  {activeCase.shadyDefenseFeedback.map((fb, i) => (
                    <RichText
                      key={i}
                      text={fb[lang]}
                      lang={lang}
                      className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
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
