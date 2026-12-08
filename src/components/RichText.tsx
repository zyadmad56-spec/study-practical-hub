import React from 'react';
import { Lang } from '../types';

interface RichTextProps {
  text: string;
  lang?: Lang;
  className?: string;
}

/**
 * Clean inline renderer for **bold** and `inline code` without ever leaking raw backticks
 * or HTML-escaped entities. Automatically applies RTL + Cairo font when lang === 'ar'.
 */
export const RichText: React.FC<RichTextProps> = ({ text, lang = 'en', className = '' }) => {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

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
              className="mx-0.5 inline-block rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[0.86em] font-medium text-cyan-800 dark:bg-slate-800/90 dark:text-cyan-300"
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
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
    </span>
  );
};
