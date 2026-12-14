import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Download, Upload, Trash2, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Lang, ProgressState } from '../types';
import { decodeSyncCode, encodeSyncCode, mergeProgress } from '../utils/storage';

interface SyncModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  progress: ProgressState;
  onImport: (next: ProgressState) => void;
  onReset: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  open,
  onClose,
  lang,
  progress,
  onImport,
  onReset,
}) => {
  const [importText, setImportText] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!open) {
      setConfirmReset(false);
      setStatusMsg(null);
    }
  }, [open]);

  if (!open) return null;

  const syncCode = encodeSyncCode(progress);

  const handleCopy = () => {
    navigator.clipboard?.writeText(syncCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleImport = () => {
    const decoded = decodeSyncCode(importText);
    if (!decoded) {
      setStatusMsg({
        type: 'err',
        text: lang === 'ar' ? 'كود المزامنة غير صالح.' : 'Invalid Sync Code format.',
      });
      return;
    }
    const merged = mergeProgress(progress, decoded);
    onImport(merged);
    setImportText('');
    setConfirmReset(false);
    setStatusMsg({
      type: 'ok',
      text:
        lang === 'ar'
          ? 'تم دمج التقدم بنجاح مع الحفاظ على أكوادك ومسوداتك المحلية!'
          : 'Progress merged safely — your local code and defense drafts were preserved!',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-700 bg-white p-6 shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'مزامنة وحفظ التقدم (بدون تسجيل دخول)' : 'Sync & Progress Backup (No Login)'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Sync Modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
              <div className="font-mono text-lg font-bold text-cyan-500">
                {progress.completedSections.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'دروس مكتملة' : 'Sections Done'}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
              <div className="font-mono text-lg font-bold text-indigo-400">
                {progress.solvedQuestions.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'أسئلة محلولة' : 'MCQs Mastered'}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
              <div className="font-mono text-lg font-bold text-emerald-400">
                {progress.solvedCaseStudies.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'حالات عملية' : 'Cases Solved'}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
              <div className="font-mono text-lg font-bold text-teal-400">
                {(progress.practicedStories || []).length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'قصص متدربة' : 'Defenses Done'}
              </div>
            </div>
          </div>

          {/* Safe-merge notice */}
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-800 dark:text-emerald-200"
          >
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              {lang === 'ar'
                ? 'الاستيراد بيدمج التقدم بأمان (Merge) ومش بيمسح أكواد بايثون أو مسودات المناقشة المحفوظة على جهازك.'
                : 'Importing safely merges completion history and never overwrites your local Python code or Defense Lab drafts.'}
            </span>
          </div>

          {/* Export */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Download className="h-3.5 w-3.5 text-cyan-500" />
              {lang === 'ar' ? 'كود التصدير (انسخه لنقل تقدمك لجهاز آخر)' : 'Export Sync Code'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={syncCode}
                className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? (lang === 'ar' ? 'تم' : 'Copied') : lang === 'ar' ? 'نسخ' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Import */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Upload className="h-3.5 w-3.5 text-indigo-400" />
              {lang === 'ar' ? 'استيراد ودمج كود المزامنة' : 'Import & Merge Sync Code'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="CLHUB-..."
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={handleImport}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                {lang === 'ar' ? 'دمج' : 'Merge'}
              </button>
            </div>
            {statusMsg && (
              <p
                className={`mt-1.5 text-xs font-medium ${
                  statusMsg.type === 'ok' ? 'text-emerald-500' : 'text-rose-500'
                }`}
              >
                {statusMsg.text}
              </p>
            )}
          </div>

          {/* Reset with 2-step confirmation */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <span className="text-xs text-slate-500">
              {lang === 'ar' ? 'يُحفظ التقدم محلياً في المتصفح تلقائياً.' : 'Progress is auto-saved locally in your browser.'}
            </span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'تصفير التقدم' : 'Reset Progress'}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                    setStatusMsg({
                      type: 'ok',
                      text: lang === 'ar' ? 'تم تصفير التقدم بالكامل.' : 'All local progress reset.',
                    });
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {lang === 'ar' ? 'تأكيد المسح النهائي' : 'Confirm Full Reset'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
