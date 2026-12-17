import React from 'react';
import { CheckCircle2, Circle, AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';
import { Lang, StudySection, VisualizerId } from '../types';
import { RichText } from './RichText';
import { CodeBlock } from './CodeBlock';
import {
  ArrayOpsVisualizer,
  DynamicArrayOpsVisualizer,
  SllOpsVisualizer,
  DllOpsVisualizer,
  StackOpsVisualizer,
} from './visualizers/Track1Visualizers';
import {
  LotusPqPipelineVisualizer,
  LotusStarSchemaVisualizer,
  LotusKpiStoryVisualizer,
} from './visualizers/Track2Visualizers';
import {
  DaMeanMedianBalanceVisualizer,
  DaDispersionStabilityVisualizer,
  DaSkewZscoreCorrVisualizer,
  DaKpiTreeVisualizer,
} from './visualizers/Track2TheoryVisualizers';

const VISUALIZER_REGISTRY: Record<VisualizerId, React.FC<{ lang: Lang }>> = {
  'array-ops': ArrayOpsVisualizer,
  'dynamic-array-ops': DynamicArrayOpsVisualizer,
  'sll-ops': SllOpsVisualizer,
  'dll-ops': DllOpsVisualizer,
  'stack-ops': StackOpsVisualizer,
  'lotus-pq-pipeline': LotusPqPipelineVisualizer,
  'lotus-star-schema': LotusStarSchemaVisualizer,
  'lotus-kpi-story': LotusKpiStoryVisualizer,
  'da-mean-median-balance': DaMeanMedianBalanceVisualizer,
  'da-dispersion-stability': DaDispersionStabilityVisualizer,
  'da-skew-zscore-corr': DaSkewZscoreCorrVisualizer,
  'da-kpi-tree': DaKpiTreeVisualizer,
};

interface StudySectionCardProps {
  section: StudySection;
  lang: Lang;
  completed: boolean;
  onToggleComplete: (id: string) => void;
  onLab?: () => void;
}

export const StudySectionCard: React.FC<StudySectionCardProps> = ({
  section,
  lang,
  completed,
  onToggleComplete,
  onLab,
}) => {
  const renderVisualizer = () => {
    if (!section.visualizerId) return null;
    const VisualizerComponent = VISUALIZER_REGISTRY[section.visualizerId];
    return <VisualizerComponent lang={lang} />;
  };

  return (
    <article
      id={section.id}
      className="min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition dark:border-slate-800 dark:bg-slate-900/60 sm:p-6"
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
        <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-w-0 flex-1">
          {section.deckRef && (
            <span className="mb-1.5 inline-block rounded-md bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-600 dark:text-cyan-400">
              {section.deckRef}
            </span>
          )}
          <h3
            className={`text-xl font-extrabold text-slate-900 dark:text-white ${
              lang === 'ar' ? 'font-arabic' : ''
            }`}
          >
            {section.title[lang]}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            <RichText text={section.summary[lang]} lang={lang} />
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(section.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
            completed
              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
          }`}
        >
          {completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {completed
            ? lang === 'ar'
              ? 'مكتمل'
              : 'Completed'
            : lang === 'ar'
            ? 'حدّده كمكتمل'
            : 'Mark Done'}
        </button>
      </div>

      {onLab && (
        <button type="button" onClick={onLab} className="mb-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-300 px-3 text-sm font-bold text-slate-950 hover:bg-amber-200 sm:w-auto">
          {lang === 'ar' ? 'طبّق الدرس على Nile في Power BI Desktop' : 'Try this on Nile in Power BI Desktop'}
        </button>
      )}

      {/* Deep Walkthrough Paragraphs */}
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`space-y-3 text-[15px] text-slate-800 dark:text-slate-200 ${
          lang === 'ar' ? 'text-right' : 'text-left'
        }`}
      >
        {section.deepWalkthrough.map((p, i) => (
          <p key={i}>
            <RichText text={p[lang]} lang={lang} />
          </p>
        ))}
      </div>

      {/* Analogy Callout */}
      {section.analogy && (
        <div
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className={`my-4 flex items-start gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 text-sm text-indigo-950 dark:text-indigo-100 ${
            lang === 'ar' ? 'text-right' : 'text-left'
          }`}
        >
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-400" />
          <div className="min-w-0 flex-1">
            <div className="mb-0.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
              {lang === 'ar' ? 'تشبيه عملي لتثبيت الفكرة' : 'Mental Model & Analogy'}
            </div>
            <RichText text={section.analogy[lang]} lang={lang} />
          </div>
        </div>
      )}

      {/* Interactive Visualizer */}
      {renderVisualizer()}

      {/* Annotated Code */}
      {section.annotatedCode && (
        <CodeBlock
          lines={section.annotatedCode}
          language={section.codeLanguage || 'python'}
          lang={lang}
        />
      )}

      {/* Style Note */}
      {section.styleNote && (
        <div
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
          className="my-3 flex items-start gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-xs text-cyan-900 dark:text-cyan-200"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
          <div className="min-w-0 flex-1">
            <RichText text={section.styleNote[lang]} lang={lang} />
          </div>
        </div>
      )}

      {/* Comparison / Reference Table */}
      {section.keyTable && (
        <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800" dir="ltr">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100 font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                {section.keyTable.headers.map((h, i) => (
                  <th key={i} className="px-4 py-2.5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.keyTable.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className="border-b border-slate-200/70 last:border-0 dark:border-slate-800/70"
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-2.5 ${
                        ci === 0
                          ? 'font-mono font-semibold text-cyan-700 dark:text-cyan-300'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <RichText text={cell} lang="en" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edge-Case Traps */}
      {section.traps && section.traps.length > 0 && (
        <div className="mt-5 space-y-3">
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500"
          >
            <AlertTriangle className="h-4 w-4" />
            <span>{lang === 'ar' ? 'أفخاخ الامتحان والحالات الطرفية' : 'Exam Traps & Edge Cases'}</span>
          </div>
          {section.traps.map((trap, i) => (
            <div
              key={i}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 text-sm"
            >
              <div className="mb-1.5 font-bold text-rose-600 dark:text-rose-400">
                {trap.title[lang]}
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                <RichText text={trap.explanation[lang]} lang={lang} />
              </p>
              {(trap.wrongCode || trap.rightCode) && (
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" dir="ltr">
                  {trap.wrongCode && (
                    <pre className="min-w-0 overflow-x-auto rounded-lg border border-rose-500/30 bg-slate-950 p-2.5 font-mono text-xs text-rose-300">
                      {`# WRONG\n${trap.wrongCode}`}
                    </pre>
                  )}
                  {trap.rightCode && (
                    <pre className="min-w-0 overflow-x-auto rounded-lg border border-emerald-500/30 bg-slate-950 p-2.5 font-mono text-xs text-emerald-300">
                      {`# RIGHT\n${trap.rightCode}`}
                    </pre>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </article>
  );
};
