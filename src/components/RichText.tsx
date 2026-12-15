import React from 'react';
import { Lang } from '../types';

interface RichTextProps {
  text: string;
  lang?: Lang;
  className?: string;
}

/**
 * Clean inline renderer for `inline code`, **bold**, and safe non-space-bounded *italic*
 * (so math formulas like `ATV = UPT * AP` never accidentally italicize).
 * Also cleans stray simple LaTeX markers like $s^2$ or $n$.
 */
export const RichText: React.FC<RichTextProps> = ({ text, lang = 'en', className = '' }) => {
  const cleaned = text
    .replace(/\$s\^2\$/g, 's²')
    .replace(/\$([a-zA-Z])\$/g, '$1');

  const tokens = cleaned.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^\s*](?:[^*]*[^\s*])?\*)/g);

  return (
    <span
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`${lang === 'ar' ? 'font-arabic leading-relaxed' : 'leading-relaxed'} ${className}`}
    >
      {tokens.map((tok, i) => {
        if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
          return (
            <code
              key={i}
              dir="ltr"
              className="mx-0.5 inline [overflow-wrap:anywhere] rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-cyan-800 dark:bg-slate-800/90 dark:text-cyan-300"
            >
              {tok.slice(1, -1)}
            </code>
          );
        }
        if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
          return (
            <strong key={i} className="font-semibold text-slate-950 dark:text-white">
              {tok.slice(2, -2)}
            </strong>
          );
        }
        if (tok.startsWith('*') && tok.endsWith('*') && tok.length >= 3) {
          return (
            <em key={i} className="italic text-slate-900 dark:text-slate-100">
              {tok.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
    </span>
  );
};
