import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Copy, Download, Lightbulb, Monitor, RotateCcw } from 'lucide-react';
import { POWER_BI_LAB as tasks } from '../data/powerBiLab';
import { TRACK2_MODULES } from '../data/track2Modules';
import type { Lang, PowerBiProgress } from '../types';

const sections = TRACK2_MODULES.filter(m => m.group === 'power-bi');
export function readResult(input: string, percentage: boolean) {
  const value = input.trim().replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776)).replace(/٫/g, '.').replace(/٬/g, ',');
  if (percentage) {
    if (!/^\d+(?:[.,]\d{1,2})?\s*[%٪]?$/.test(value)) return NaN;
    return Number(value.replace(/[%٪]/, '').replace(',', '.'));
  }
  if (!/^(?:\d+|\d{1,3}(?:[, ]\d{3})+)$/.test(value)) return NaN;
  return Number(value.replace(/[, ]/g, ''));
}

interface Props {
  lang: Lang;
  progress: PowerBiProgress;
  onChange: (next: PowerBiProgress) => void;
  onRead: (module: string, lesson: string) => void;
}

export function PowerBiLab({ lang, progress, onChange, onRead }: Props) {
  const ar = lang === 'ar';
  const tr = (en: string, eg: string) => ar ? eg : en;
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<'invalid' | 'wrong' | null>(null);
  const [hint, setHint] = useState(false);
  const [copied, setCopied] = useState('');
  const idx = Math.max(0, tasks.findIndex(t => t.id === progress.current));
  const task = tasks[idx];
  const module = sections.find(m => m.sections.some(s => s.id === task.id))!;
  const lesson = module.sections.find(s => s.id === task.id)!;
  const complete = progress.done.includes(task.id);
  const checked = progress.checks[task.id] ?? [];
  const ready = task.steps.every((_, i) => checked.includes(i));
  const percentage = !Number.isInteger(task.expected);
  const count = tasks.filter(t => progress.done.includes(t.id)).length;
  const Forward = ar ? ArrowLeft : ArrowRight;
  const Back = ar ? ArrowRight : ArrowLeft;

  function go(id: string) {
    setError(null); setAnswer(''); setHint(false); setCopied('');
    onChange({ ...progress, current: id });
    document.getElementById('power-bi-lab')?.scrollIntoView({ block: 'start' });
  }
  function toggle(i: number) {
    const list = checked.includes(i) ? checked.filter(j => j !== i) : [...checked, i];
    onChange({ ...progress, checks: { ...progress.checks, [task.id]: list } });
  }
  function submit() {
    if (!ready || complete) return;
    const result = readResult(answer, percentage);
    if (!Number.isFinite(result)) {
      setError('invalid');
    } else if (result !== task.expected) {
      setError('wrong');
      setHint(true);
    } else {
      setError(null); setHint(false);
      onChange({ ...progress, done: [...progress.done, task.id] });
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(task.formula!);
      setCopied(tr('Copied', 'اتنسخ'));
    } catch {
      setCopied(tr('Select the code to copy', 'حدّد الكود وانسخه يدوي'));
    }
  }

  return (
    <section id="power-bi-lab" dir={ar ? 'rtl' : 'ltr'} className="min-w-0 scroll-mt-28 space-y-4 text-slate-900 dark:text-slate-100 [overflow-wrap:anywhere]">
      <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-4 text-white sm:p-6">
        <div className="flex items-center justify-between gap-3 text-xs font-bold text-amber-300">
          <span className="flex items-center gap-2"><Monitor size={18}/> POWER BI DESKTOP</span>
          <span><bdi dir="ltr">{count} / {tasks.length}</bdi> {tr('verified','تم التحقق')}</span>
        </div>
        <h2 className="mt-3 text-xl font-bold">{tr('Nile traffic workshop','ورشة تحليل زيارات Nile')}</h2>
        <details key={idx === 0 ? 'start' : 'practice'} open={idx === 0}>
          <summary className="cursor-pointer py-3 text-sm font-semibold text-amber-300">
            {tr('Setup and CSV files', 'خطوات البداية وملفات التدريب CSV')}
          </summary>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-300">{tr('Open Power BI Desktop on your computer. Follow along here or on your phone. Use one report for the full workshop. We check the numbers you type, with no access to your report.', 'افتح Power BI Desktop على الكمبيوتر وتابع من هنا أو من موبايلك. اشتغل في نفس التقرير طول الورشة. بنراجع الأرقام اللي بتكتبها من غير وصول لملفك.')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Traffic','Channels'].map(name => <a key={name} href={`/nile/${name}.csv`} download={`${name}.csv`} dir="ltr" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-4 text-sm font-bold text-slate-950 hover:bg-amber-200"><Download size={16}/>{name}.csv</a>)}
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-300">{tr('Use these files only · 300 Nile traffic batches and a channel lookup. Save both on your computer. The full project has different totals.', 'نزّل الملفين على الكمبيوتر واستخدمهم هنا بس. العيّنة فيها 300 صف زيارات وجدول قنوات من Nile. إجماليات المشروع الكامل مختلفة.')}</p>
        </details>
      </div>
      <div className="grid items-start gap-4 xl:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label={tr('Workshop tasks','تمارين الورشة')} className="hidden space-y-1 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 xl:block">
          {sections.map(m => <div key={m.id}>
            <p dir="ltr" className="px-2 pb-1 pt-3 text-xs font-bold text-slate-500 dark:text-slate-400">{m.badge}</p>
            {m.sections.map(s => {
              const t = tasks.find(item => item.id === s.id)!;
              return <button type="button" key={s.id} onClick={() => go(s.id)} aria-current={task.id === t.id ? 'step' : undefined}
                className="flex w-full items-center gap-2 rounded-lg p-2 text-start text-sm hover:bg-slate-100 aria-[current=step]:bg-amber-100 aria-[current=step]:text-amber-950 dark:hover:bg-slate-800 dark:aria-[current=step]:bg-amber-300">
                {progress.done.includes(s.id) ? <Check size={16} className="shrink-0 text-emerald-600"/> : <span className="text-xs opacity-70">{tasks.indexOf(t)+1}</span>}
                {t.title[lang]}</button>;
            })}
          </div>)}
        </nav>
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <select aria-label={tr('Choose task','اختار التمرين')} value={task.id} onChange={e => go(e.target.value)}
            className="mb-4 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-2 text-sm dark:border-slate-700 dark:bg-slate-800 xl:hidden">
            {sections.map(m => <optgroup key={m.id} label={m.badge}>{tasks.map((t,i) => m.sections.some(s => s.id === t.id) && <option key={t.id} value={t.id}>{progress.done.includes(t.id) ? '✓ ' : ''}{i+1}. {t.title[lang]}</option>)}</optgroup>)}
          </select>
          <div className="flex items-center gap-1" aria-hidden="true">{tasks.map(t => <span key={t.id} className={`h-1.5 flex-1 rounded-full ${progress.done.includes(t.id) ? 'bg-emerald-500' : t.id === task.id ? 'bg-amber-400' : 'bg-slate-200 dark:bg-slate-700'}`}/>)}</div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span dir="ltr">{module.badge} · {idx+1} / {tasks.length}</span>
            <button type="button" onClick={() => onRead(module.id,task.id)} className="inline-flex items-center gap-1 py-2 text-cyan-700 dark:text-cyan-300"><BookOpen size={15}/>{tr('Read lesson','راجع الشرح')} <bdi>{lesson.deckRef}</bdi></button>
          </div>
          <h3 className="mb-3 text-xl font-extrabold">{task.title[lang]}</h3>
          {idx > 0 && !progress.done.includes(tasks[idx-1].id) && <button type="button" onClick={() => go(tasks[idx-1].id)} className="mb-3 text-start text-sm text-amber-800 underline dark:text-amber-300">{tr('Continues from','التمرين مبني على')} {tasks[idx-1].title[lang]}</button>}
          <ol className="space-y-2">
            {task.steps.map((step,i) => <li key={task.id+i}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 dark:bg-slate-800/70">
                <input type="checkbox" checked={complete || checked.includes(i)} disabled={complete} onChange={() => toggle(i)} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"/>
                <span>{step[lang]}</span>
              </label>
            </li>)}
          </ol>
          {task.formula && <div className="mt-3 rounded-xl bg-slate-950 p-3 text-slate-100" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-300"><strong>{module.id === 'da-power-query' ? 'Power Query M · Optional' : 'DAX'}</strong><button type="button" onClick={copy} className="inline-flex items-center gap-1 p-2"><Copy size={14}/>{copied || tr('Copy','نسخ')}</button></div>
            <pre className="select-all whitespace-pre-wrap break-words font-mono text-xs leading-6">{task.formula}</pre>
          </div>}
          <form onSubmit={e => {e.preventDefault(); submit();}} className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
            <p id="bi-question" className="text-base font-bold">{task.question[lang]}</p>
            {complete ? <div role="status" className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
              <strong className="mb-1 flex items-center gap-2"><CheckCircle2 size={18}/>{tr('Correct','إجابة صح')} · <bdi>{task.expected}{percentage && '%'}</bdi></strong>
              {task.takeaway[lang]}
              {task.monthlySessions && <MonthlyCheck values={task.monthlySessions} lang={lang}/>}
              <button type="button" className="mt-3 flex items-center gap-2 underline" onClick={() => {
                setAnswer(''); setCopied('');
                onChange({...progress, checks:{...progress.checks,[task.id]:[]}, done:progress.done.filter(id=>id!==task.id)});
              }}><RotateCcw size={13}/>{tr('Redo this task','أعد التمرين ده')}</button>
            </div> : <>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input key={task.id} id="bi-result" aria-labelledby="bi-question" dir="ltr" inputMode={percentage?'decimal':'numeric'} autoComplete="off" placeholder={percentage?'00.00%':'123'} value={answer} onChange={e=>{setError(null); setAnswer(e.target.value);}} className="h-11 w-32 min-w-0 flex-1 rounded-xl border border-slate-300 bg-transparent px-3 dark:border-slate-600"/>
                <button type="submit" disabled={!ready || !answer.trim()} className="min-h-11 rounded-xl bg-amber-300 px-4 text-sm font-bold text-slate-950 hover:bg-amber-200 disabled:opacity-50">{tr('Check result','راجع النتيجة')}</button>
              </div>
              {!ready && <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{tr('Tick each step as you complete it to unlock checking.', 'علّم على كل خطوة تنفذها عشان تقدر تراجع إجابتك.')}</p>}
              <div role="alert" className="mt-2 text-sm text-rose-700 dark:text-rose-300">
                {error === 'invalid' && tr('Enter a valid number in the format shown.', 'اكتب رقم صحيح بنفس التنسيق الموضّح.')}
                {error === 'wrong' && tr('Try again. Check the steps above.', 'جرّب تاني وراجع الخطوات اللي فوق.')}
              </div>
              <button type="button" aria-expanded={hint} className="flex items-center gap-1 py-2 text-sm font-bold text-cyan-700 dark:text-cyan-300" onClick={()=>setHint(!hint)}><Lightbulb size={16}/>{hint ? tr('Hide hint','اخفي التلميح') : tr('Show hint','محتاج تلميح؟')}</button>
              {hint && <p className="text-sm leading-6">{task.hint[lang]}</p>}
            </>}
          </form>
          <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm font-bold">
            <button type="button" disabled={!idx} className="flex min-h-11 items-center gap-1 disabled:opacity-40" onClick={()=>go(tasks[idx-1].id)}><Back size={16}/>{tr('Previous','السابق')}</button>
            {idx < tasks.length-1 ? <button type="button" className="flex min-h-11 items-center gap-1 rounded-xl bg-cyan-700 px-4 text-white" onClick={()=>go(tasks[idx+1].id)}>{complete ? tr('Next task','التمرين التالي') : tr('Skip for now','تخطى مؤقتًا')}<Forward size={16}/></button> :
              count < tasks.length ? <button type="button" onClick={()=>go(tasks.find(t=>!progress.done.includes(t.id))!.id)}>{tr('First unfinished task','أول تمرين ناقص')}</button> : null}
          </div>
          {count === tasks.length && <p role="status" className="mt-4 text-sm font-bold text-emerald-700 dark:text-emerald-300">{tr('All 11 checks passed. Save your report and try a fresh device filter.', 'خلصت الـ11 تمرين. احفظ التقرير وجرّب تغيّر الجهاز لوحدك.')}</p>}
        </div>
      </div>
    </section>
  );
}

function MonthlyCheck({values, lang}: {values: number[]; lang: Lang}) {
  const peak = Math.max(...values);
  const [month, setMonth] = useState(values.indexOf(peak));
  const format = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en', { month: 'long' });
  const names = values.map((_, i) => format.format(new Date(2015, i, 1)));
  const x = (i: number) => 5 + 90 * i / (values.length - 1);
  const y = (n: number) => 34 - 30 * n / peak;
  return (
    <figure className="mt-3 max-w-md rounded-xl bg-white p-3 text-slate-900">
      <figcaption className="font-bold">
        {lang === 'ar' ? 'قارن رسمك بالعينة · جلسات 2015' : 'Compare your chart · 2015 sessions'}
      </figcaption>
      <svg viewBox="0 0 100 40" direction="ltr" className="w-full" aria-hidden="true">
        <path d="M5 34 H95" stroke="#cbd5e1" strokeWidth=".4" />
        <polyline points={values.map((n, i) => x(i) + ',' + y(n)).join(' ')} fill="none" stroke="#0e7490" strokeWidth=".8" />
        {values.map((n, i) => <g key={i}>
          <circle cx={x(i)} cy={y(n)} r={month === i ? 2 : 1} fill={month === i ? '#c2410c' : '#0e7490'} />
          <text x={x(i)} y="39" fontSize="3.6" textAnchor="middle">{i + 1}</text>
        </g>)}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <select aria-label={lang === 'ar' ? 'قارن شهر' : 'Compare month'} className="h-11 rounded-lg border border-slate-400 bg-white px-2"
          value={month} onChange={e => setMonth(Number(e.target.value))}>
          {names.map((name, i) => <option value={i} key={name}>{name}</option>)}
        </select>
        <output className="font-bold text-orange-800">{values[month]} {lang === 'ar' ? 'جلسة' : 'sessions'}</output>
      </div>
    </figure>
  );
}
