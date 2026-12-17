import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, BookOpen, Code2, HelpCircle, ArrowRight, Mic } from 'lucide-react';
import { CaseStudy, Lang, PracticeQuestion, StorytellingCase, StudyModule, TrackId } from '../types';

export interface SearchResult {
  id: string;
  track: TrackId;
  kind: 'section' | 'case-study' | 'storytelling' | 'question';
  title: string;
  subtitle: string;
  targetModuleId?: string;
  targetSectionId?: string;
  targetCaseId?: string;
  targetStoryId?: string;
  targetQuestionId?: string;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  modules: StudyModule[];
  caseStudies: CaseStudy[];
  storytellingCases?: StorytellingCase[];
  questions: PracticeQuestion[];
  onNavigate: (result: SearchResult) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  lang,
  modules,
  caseStudies,
  storytellingCases = [],
  questions,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    for (const mod of modules) {
      for (const sec of mod.sections) {
        const hay = `${mod.title.en} ${mod.title.ar} ${sec.title.en} ${sec.title.ar} ${sec.summary.en} ${sec.summary.ar}`.toLowerCase();
        if (!q || hay.includes(q)) {
          out.push({
            id: `sec-${sec.id}`,
            track: mod.track,
            kind: 'section',
            title: sec.title[lang],
            subtitle: `${mod.badge} · ${mod.title[lang]}`,
            targetModuleId: mod.id,
            targetSectionId: sec.id,
          });
        }
      }
    }

    for (const cs of caseStudies) {
      const hay = `${cs.title.en} ${cs.title.ar} ${cs.scenario.en} ${cs.scenario.ar} ${cs.deckSource}`.toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          id: `cs-${cs.id}`,
          track: 'python-ds',
          kind: 'case-study',
          title: cs.title[lang],
          subtitle: `Case Study · ${cs.deckSource}`,
          targetCaseId: cs.id,
        });
      }
    }

    for (const sc of storytellingCases) {
      const hay = `${sc.title.en} ${sc.title.ar} ${sc.rawSituation.en} ${sc.rawSituation.ar} ${sc.shadyTrapPrompt.en} ${sc.sourceDeck} ${sc.audience}`.toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          id: `st-${sc.id}`,
          track: 'data-analysis',
          kind: 'storytelling',
          title: sc.title[lang],
          subtitle: `Defense Lab · ${sc.sourceDeck}`,
          targetStoryId: sc.id,
        });
      }
    }

    for (const pq of questions) {
      const optsText = pq.options.map((o) => o.label).join(' ');
      const hay = `${pq.id} ${pq.prompt.en} ${pq.prompt.ar} ${optsText} ${pq.modelAnswer.coreConcept.en} ${pq.category} ${pq.codeSnippet || ''}`.toLowerCase();
      if (q && hay.includes(q)) {
        out.push({
          id: `pq-${pq.id}`,
          track: pq.track,
          kind: 'question',
          title: pq.prompt[lang].slice(0, 95) + (pq.prompt[lang].length > 95 ? '...' : ''),
          subtitle: `Practice (${pq.category} · ${pq.difficulty})`,
          targetModuleId: pq.moduleId,
          targetQuestionId: pq.id,
        });
      }
    }

    return out.slice(0, 20);
  }, [query, modules, caseStudies, storytellingCases, questions, lang]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 p-4 pt-16 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 text-cyan-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث في المسارين: Linked List، Bounce Rate، ROAS، RANKX، RLS، DQ-W01...'
                : 'Search both tracks: Linked List, Bounce Rate, ROAS, RANKX, RLS, DQ-W01...'
            }
            className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              {lang === 'ar' ? 'لا توجد نتائج مطابقة.' : 'No matching topics found.'}
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  onNavigate(r);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      r.kind === 'section'
                        ? 'bg-cyan-500/15 text-cyan-500'
                        : r.kind === 'case-study' || r.kind === 'storytelling'
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-indigo-500/15 text-indigo-400'
                    }`}
                  >
                    {r.kind === 'section' ? (
                      <BookOpen className="h-4 w-4" />
                    ) : r.kind === 'case-study' ? (
                      <Code2 className="h-4 w-4" />
                    ) : r.kind === 'storytelling' ? (
                      <Mic className="h-4 w-4" />
                    ) : (
                      <HelpCircle className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {r.title}
                    </div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {r.track === 'python-ds' ? 'Track 1 · Python DS' : 'Track 2 · Power BI & DA'} —{' '}
                      {r.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
