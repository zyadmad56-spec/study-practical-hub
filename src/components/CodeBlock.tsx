import React, { useState } from 'react';
import { Check, Copy, MessageSquareText } from 'lucide-react';
import { AnnotatedLine, Lang } from '../types';
import { RichText } from './RichText';

interface CodeBlockProps {
  lines?: AnnotatedLine[];
  rawCode?: string;
  language?: 'python' | 'dax' | 'm';
  lang: Lang;
  title?: string;
}

const PY_KEYWORDS = new Set([
  'def', 'class', 'if', 'elif', 'else', 'for', 'while', 'return', 'import', 'from',
  'as', 'in', 'is', 'not', 'and', 'or', 'None', 'True', 'False', 'global', 'pass',
  'break', 'continue', 'try', 'except', 'super', 'self',
]);

const DAX_KEYWORDS = new Set([
  'VAR', 'RETURN', 'CALCULATE', 'SUM', 'SUMX', 'AVERAGE', 'DIVIDE', 'DISTINCTCOUNT',
  'COUNTROWS', 'COUNT', 'COUNTA', 'ALL', 'FILTER', 'RELATED', 'USERELATIONSHIP',
  'SAMEPERIODLASTYEAR', 'IF', 'IFERROR', 'SWITCH', 'TRUE', 'IN', 'DATEDIFF', 'DATE',
  'TODAY', 'YEAR', 'EOMONTH', 'MAX', 'MIN', 'SEARCH', 'MID', 'LEN', 'UPPER',
]);

function tokenizeLine(code: string, language: 'python' | 'dax' | 'm'): React.ReactNode[] {
  // Handle full or trailing comment
  const commentChar = language === 'python' ? '#' : '//';
  let mainPart = code;
  let commentPart = '';

  let inStr: string | null = null;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (inStr) {
      if (ch === inStr && code[i - 1] !== '\\') inStr = null;
    } else if (ch === '"' || ch === "'") {
      inStr = ch;
    } else if (
      (commentChar === '#' && ch === '#') ||
      (commentChar === '//' && ch === '/' && code[i + 1] === '/')
    ) {
      mainPart = code.slice(0, i);
      commentPart = code.slice(i);
      break;
    }
  }

  const parts = mainPart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);
  const kwSet = language === 'python' ? PY_KEYWORDS : DAX_KEYWORDS;

  const nodes: React.ReactNode[] = parts.map((p, idx) => {
    if (!p) return null;
    if ((p.startsWith('"') && p.endsWith('"')) || (p.startsWith("'") && p.endsWith("'"))) {
      return (
        <span key={idx} className="text-emerald-400">
          {p}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(p)) {
      return (
        <span key={idx} className="text-amber-300">
          {p}
        </span>
      );
    }
    if (kwSet.has(p)) {
      return (
        <span key={idx} className="font-semibold text-indigo-400">
          {p}
        </span>
      );
    }
    return <span key={idx}>{p}</span>;
  });

  if (commentPart) {
    nodes.push(
      <span key="comment" className="italic text-slate-500">
        {commentPart}
      </span>
    );
  }
  return nodes;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  lines,
  rawCode,
  language = 'python',
  lang,
  title,
}) => {
  const [copied, setCopied] = useState(false);
  const [showNotes, setShowNotes] = useState(true);

  const normalizedLines: AnnotatedLine[] =
    lines || (rawCode ? rawCode.split('\n').map((code) => ({ code })) : []);

  const hasAnyNotes = normalizedLines.some((l) => Boolean(l.note));

  const handleCopy = () => {
    const plain = normalizedLines.map((l) => l.code).join('\n');
    navigator.clipboard?.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const highlightBg: Record<string, string> = {
    cyan: 'bg-cyan-500/10 border-l-2 border-cyan-400',
    amber: 'bg-amber-500/10 border-l-2 border-amber-400',
    rose: 'bg-rose-500/10 border-l-2 border-rose-400',
    emerald: 'bg-emerald-500/10 border-l-2 border-emerald-400',
  };

  return (
    <div className="my-4 min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 shadow-sm dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            {title || (language === 'python' ? 'Python 3' : language === 'dax' ? 'DAX Formula' : 'Power Query M')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasAnyNotes && (
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                showNotes
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? (showNotes ? 'إخفاء الشرح' : 'إظهار الشرح') : showNotes ? 'Hide Notes' : 'Show Notes'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : lang === 'ar' ? 'نسخ' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto p-2.5 font-mono text-xs leading-6 sm:p-3 sm:text-[13px]" dir="ltr">
        {normalizedLines.map((line, idx) => (
          <div
            key={idx}
            className={`group rounded px-2 py-0.5 ${
              line.highlight ? highlightBg[line.highlight] : 'hover:bg-slate-900/60'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="w-6 shrink-0 select-none text-right text-xs text-slate-600">
                {idx + 1}
              </span>
              <pre className="flex-1 whitespace-pre text-slate-100">
                {tokenizeLine(line.code, language)}
              </pre>
            </div>
            {showNotes && line.note && (
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className={`mt-1 mb-1.5 ml-9 rounded-lg border border-cyan-500/20 bg-cyan-950/35 px-3 py-1.5 font-sans text-xs text-cyan-100 ${
                  lang === 'ar' ? 'font-arabic text-right' : 'text-left'
                }`}
              >
                <RichText text={line.note[lang]} lang={lang} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
