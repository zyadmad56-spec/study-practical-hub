import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Code2,
  BarChart3,
  Search,
  Sun,
  Moon,
  Languages,
  CloudCog,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Terminal,
  Sparkles,
  Mic,
  LayoutDashboard,
  MonitorPlay,
  X,
  ArrowRight,
} from 'lucide-react';
import { FirstAttemptOutcome, Lang, ProgressState, ThemeMode, TrackId } from './types';
import {
  DEFAULT_PROGRESS,
  EMPTY_LAB,
  loadPrefs,
  loadProgress,
  savePrefs,
  saveProgress,
} from './utils/storage';
import { TRACK1_MODULES } from './data/track1Modules';
import { TRACK1_CASE_STUDIES } from './data/track1CaseStudies';
import { TRACK1_QUESTIONS } from './data/track1Questions';
import { TRACK2_MODULES } from './data/track2Modules';
import { TRACK2_QUESTIONS } from './data/track2Questions';
import { TRACK2_STORYTELLING_CASES } from './data/track2StorytellingCases';
import { StudySectionCard } from './components/StudySectionCard';
import { PracticeSection } from './components/PracticeSection';
import { CaseStudiesLab } from './components/CaseStudiesLab';
import { StorytellingLab } from './components/StorytellingLab';
import { ProjectDashboardsLab } from './components/ProjectDashboardsLab';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SyncModal } from './components/SyncModal';

import { PowerBiLab } from './components/PowerBiLab';
import { POWER_BI_LAB } from './data/powerBiLab';

type ViewTab = 'workshop' | 'study' | 'dashboards' | 'cases' | 'storytelling' | 'practice';

export default function App() {
  const [startLab] = useState(() => window.location.hash === '#nile-lab' || document.documentElement.dataset.entry === 'nile');
  const initialPrefs = useMemo(() => loadPrefs(), []);
  const [theme, setTheme] = useState<ThemeMode>(initialPrefs.theme);
  const [lang, setLang] = useState<Lang>(initialPrefs.lang);
  const [activeTrack, setActiveTrack] = useState<TrackId>(startLab ? 'data-analysis' : initialPrefs.activeTrack);
  const [activeTab, setActiveTab] = useState<ViewTab>(startLab ? 'workshop' : 'study');
  const [activeModuleId, setActiveModuleId] = useState<string>('');
  const [practiceModuleFilter, setPracticeModuleFilter] = useState<string>('all');
  const [targetQuestion, setTargetQuestion] = useState<{ id: string; nonce: number } | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | undefined>(undefined);
  const [activeStoryId, setActiveStoryId] = useState<string | undefined>(undefined);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [syncOpen, setSyncOpen] = useState<boolean>(false);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  const allModules = useMemo(() => [...TRACK1_MODULES, ...TRACK2_MODULES], []);
  const allQuestions = useMemo(() => [...TRACK1_QUESTIONS, ...TRACK2_QUESTIONS], []);

  const trackModules = activeTrack === 'python-ds' ? TRACK1_MODULES : TRACK2_MODULES;
  const trackQuestions = activeTrack === 'python-ds' ? TRACK1_QUESTIONS : TRACK2_QUESTIONS;

  const currentModule =
    trackModules.find((m) => m.id === activeModuleId) || trackModules[0];

  useEffect(() => {
    if (startLab) document.getElementById('power-bi-lab')?.scrollIntoView({ block: 'start' });
  }, [startLab]);

  // Reload the current workshop task without leaving a stale lab link on other tabs.
  useEffect(() => {
    const { hash, pathname, search, protocol } = window.location;
    if (protocol === 'file:') return;
    const inWorkshop = activeTab === 'workshop';
    if (inWorkshop !== (hash === '#nile-lab')) {
      window.history.replaceState(window.history.state, '', pathname + search + (inWorkshop ? '#nile-lab' : ''));
    }
  }, [activeTab]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    savePrefs({ theme, lang, activeTrack });
  }, [theme, lang, activeTrack]);

  // Persist progress
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Ctrl+K Global Search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSwitchTrack = (track: TrackId) => {
    setActiveTrack(track);
    if (track === 'data-analysis' && activeTab === 'cases') {
      setActiveTab('study');
    } else if (track === 'python-ds' && (activeTab === 'storytelling' || activeTab === 'dashboards' || activeTab === 'workshop')) {
      setActiveTab('study');
    }
    const firstMod = track === 'python-ds' ? TRACK1_MODULES[0] : TRACK2_MODULES[0];
    setActiveModuleId(firstMod.id);
    setPracticeModuleFilter('all');
    setTargetQuestion(null);
    setMobileMenuOpen(false);
  };

  const toggleSectionComplete = (secId: string) => {
    setProgress((p) => {
      const exists = p.completedSections.includes(secId);
      return {
        ...p,
        completedSections: exists
          ? p.completedSections.filter((id) => id !== secId)
          : [...p.completedSections, secId],
      };
    });
  };

  const markQuestionSolved = (qId: string) => {
    setProgress((p) =>
      p.solvedQuestions.includes(qId)
        ? p
        : { ...p, solvedQuestions: [...p.solvedQuestions, qId] }
    );
  };

  const markQuestionAttempted = (qId: string) => {
    setProgress((p) => ({
      ...p,
      attemptedQuestions: {
        ...p.attemptedQuestions,
        [qId]: (p.attemptedQuestions[qId] || 0) + 1,
      },
    }));
  };

  const recordFirstAttempt = (qId: string, outcome: FirstAttemptOutcome) => {
    setProgress((p) => {
      const current = p.firstAttemptResults || {};
      if (current[qId]) return p; // Never overwrite original first attempt
      return {
        ...p,
        firstAttemptResults: { ...current, [qId]: outcome },
      };
    });
  };

  const saveCaseCode = (caseId: string, code: string) => {
    setProgress((p) => ({ ...p, savedCode: { ...p.savedCode, [caseId]: code } }));
  };

  const markCaseAttempted = (caseId: string) => {
    setProgress((p) =>
      p.attemptedCaseStudies.includes(caseId)
        ? p
        : { ...p, attemptedCaseStudies: [...p.attemptedCaseStudies, caseId] }
    );
  };

  const markCaseSolved = (caseId: string) => {
    setProgress((p) =>
      p.solvedCaseStudies.includes(caseId)
        ? p
        : { ...p, solvedCaseStudies: [...p.solvedCaseStudies, caseId] }
    );
  };

  const saveStoryPitch = (storyId: string, pitch: string) => {
    setProgress((p) => ({
      ...p,
      savedPitches: { ...(p.savedPitches || {}), [storyId]: pitch },
    }));
  };

  const saveStoryFollowUp = (storyId: string, draft: string) => {
    setProgress((p) => ({
      ...p,
      storyFollowUpDrafts: { ...(p.storyFollowUpDrafts || {}), [storyId]: draft },
    }));
  };

  const saveStoryRubric = (storyId: string, checks: boolean[]) => {
    setProgress((p) => ({
      ...p,
      storyRubricChecks: { ...(p.storyRubricChecks || {}), [storyId]: checks },
    }));
  };

  const markStoryAttempted = (storyId: string) => {
    setProgress((p) => {
      const current = p.attemptedStories || [];
      return current.includes(storyId)
        ? p
        : { ...p, attemptedStories: [...current, storyId] };
    });
  };

  const markStoryPracticed = (storyId: string) => {
    setProgress((p) => {
      const current = p.practicedStories || [];
      const exists = current.includes(storyId);
      return {
        ...p,
        practicedStories: exists
          ? current.filter((id) => id !== storyId)
          : [...current, storyId],
      };
    });
  };

  const jumpToSection = (modId: string, secId: string) => {
    setActiveModuleId(modId);
    setActiveTab('study');
    setMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById(secId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const workshop = progress.powerBiLab ?? EMPTY_LAB;
  const openWorkshop = (id?: string) => {
    if (id) setProgress(p => ({ ...p, powerBiLab: { ...(p.powerBiLab ?? EMPTY_LAB), current: id } }));
    setActiveTab('workshop');
    setMobileMenuOpen(false);
    requestAnimationFrame(() => document.getElementById('power-bi-lab')?.scrollIntoView({ block: 'start' }));
  };
  const labButton = (
    <button type="button" onClick={() => openWorkshop()} aria-pressed={activeTab === 'workshop'}
      className="inline-flex items-center gap-2 rounded-xl border border-amber-500/50 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-700 hover:bg-amber-400/25 aria-pressed:bg-amber-300 aria-pressed:text-slate-950 dark:text-amber-300 dark:aria-pressed:text-slate-950">
      <MonitorPlay size={16} />
      {lang === 'ar' ? 'تطبيق Power BI على Nile' : 'Power BI Lab · Nile'}
      <bdi>{workshop.done.length}/{POWER_BI_LAB.length}</bdi>
    </button>
  );

  // Track progress counts
  const trackSectionIds = trackModules.flatMap((m) => m.sections.map((s) => s.id));
  const doneSectionsCount = trackSectionIds.filter((id) =>
    progress.completedSections.includes(id)
  ).length;
  const doneQuestionsCount = trackQuestions.filter((q) =>
    progress.solvedQuestions.includes(q.id)
  ).length;

  const renderSidebarNav = () => (
    <nav className="space-y-4">
      {trackModules.map((mod, idx) => {
        const prevGroup = idx > 0 ? trackModules[idx - 1].group : undefined;
        const showGroupHeader =
          activeTrack === 'data-analysis' && mod.group && mod.group !== prevGroup;
        return (
          <div key={mod.id} className="space-y-1">
            {showGroupHeader && (
              <div className="pb-1 pt-2 text-[10px] font-extrabold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                {mod.group === 'da-theory'
                  ? lang === 'ar'
                    ? 'المجموعة 1 · أساسيات التحليل والـ KPIs'
                    : 'Group 1 · Data Analysis Theory (Ch. 3–4)'
                  : lang === 'ar'
                  ? 'المجموعة 2 · سكاشن Power BI (Lotus Egypt)'
                  : 'Group 2 · Power BI sections (Lotus Egypt)'}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveModuleId(mod.id);
                setActiveTab('study');
                setMobileMenuOpen(false);
              }}
              className={`w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-bold transition ${
                activeTab === 'study' && currentModule.id === mod.id
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
              }`}
            >
              <span className="mr-1.5 font-mono text-[10px] opacity-70">{mod.badge}</span>
              {mod.title[lang]}
            </button>
            <div className="space-y-0.5 pl-3">
              {mod.sections.map((sec) => {
                const done = progress.completedSections.includes(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpToSection(mod.id, sec.id)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                    <span className="truncate">{sec.title[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800">
        {activeTrack === 'python-ds' && (
          <button
            type="button"
            onClick={() => {
              setActiveTab('cases');
              setMobileMenuOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-bold transition ${
              activeTab === 'cases'
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-emerald-500" />
              {lang === 'ar' ? 'مختبر الحالات العملية' : 'Case Studies Lab'}
            </span>
            <span className="font-mono text-[11px]">
              {progress.solvedCaseStudies.length}/{TRACK1_CASE_STUDIES.length}
            </span>
          </button>
        )}

        {activeTrack === 'data-analysis' && (
          <>
            {labButton}
            <button
              type="button"
              onClick={() => {
                setActiveTab('dashboards');
                setMobileMenuOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                activeTab === 'dashboards'
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-cyan-500" />
                {lang === 'ar' ? 'لوحات مشروع Nile (Web + 6P)' : 'Project Dashboards (Web + 6P)'}
              </span>
              <span className="font-mono text-[11px]">6P</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('storytelling');
                setMobileMenuOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                activeTab === 'storytelling'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Mic className="h-4 w-4 text-emerald-500" />
                {lang === 'ar' ? 'مختبر مناقشة د. شادي' : 'Dr. Shady Defense Lab'}
              </span>
              <span className="font-mono text-[11px]">
                {(progress.practicedStories || []).length}/{TRACK2_STORYTELLING_CASES.length}
              </span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => {
            setTargetQuestion(null);
            setActiveTab('practice');
            setMobileMenuOpen(false);
          }}
          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-bold transition ${
            activeTab === 'practice'
              ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
          }`}
        >
          <span className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-indigo-400" />
            {lang === 'ar' ? 'تدريب الأسئلة التفاعلية' : 'Practice Questions'}
          </span>
          <span className="font-mono text-[11px]">
            {doneQuestionsCount}/{trackQuestions.length}
          </span>
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* ==================== TOP HEADER (Responsive 2-row on mobile, 1-row on md+) ==================== */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-3 py-2.5 md:h-16 md:flex-row md:items-center md:justify-between md:gap-3 md:px-4 md:py-0">
          {/* Row 1 (Mobile) / Left+Right (Desktop) */}
          <div className="flex w-full items-center justify-between gap-2 md:w-auto">
            <div className="flex items-center gap-2">
              {/* Mobile TOC Drawer Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle Mobile Menu"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
              </button>
              {/* Desktop Sidebar Toggle */}
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                aria-label="Toggle Table of Contents"
                className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:inline-flex"
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="h-5 w-5" />
                ) : (
                  <PanelLeftOpen className="h-5 w-5" />
                )}
              </button>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20">
                  <Terminal className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-sm">
                    CodeLab Study Hub
                  </div>
                  <div className="hidden font-mono text-[10px] text-cyan-600 dark:text-cyan-400 sm:block">
                    Python DS · Power BI
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile quick tools (visible < md) */}
            <div className="flex items-center gap-1 md:hidden">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open Search"
                className="rounded-lg border border-slate-200 bg-slate-100/80 p-2 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <Search className="h-4 w-4 text-cyan-500" />
              </button>
              <button
                type="button"
                onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-300"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                aria-label="Toggle Theme"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
              </button>
              <button
                type="button"
                onClick={() => setSyncOpen(true)}
                aria-label="Sync Progress"
                className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <CloudCog className="h-4 w-4 text-cyan-500" />
              </button>
            </div>
          </div>

          {/* Row 2 (Mobile full-width) / Center (Desktop): Dual Track Switcher */}
          <div className="grid w-full grid-cols-2 items-center rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900 md:flex md:w-auto">
            <button
              type="button"
              onClick={() => handleSwitchTrack('python-ds')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                activeTrack === 'python-ds'
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Code2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{lang === 'ar' ? 'بايثون (DS)' : 'Python DS'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTrack('data-analysis')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                activeTrack === 'data-analysis'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{lang === 'ar' ? 'Power BI و KPIs' : 'Power BI & KPIs'}</span>
            </button>
          </div>

          {/* Desktop Right: Search, Language, Theme, Sync */}
          <div className="hidden items-center gap-1.5 md:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <Search className="h-3.5 w-3.5 text-cyan-500" />
              <span>{lang === 'ar' ? 'بحث...' : 'Search'}</span>
              <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-300"
              title="Toggle English / Egyptian Arabic"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle Dark/Light Theme"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => setSyncOpen(true)}
              aria-label="Sync Progress"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              title={lang === 'ar' ? 'مزامنة التقدم' : 'Sync & Backup Progress'}
            >
              <CloudCog className="h-4 w-4 text-cyan-500" />
            </button>
          </div>
        </div>
      </header>

      {/* ==================== MOBILE SLIDE-OVER TOC DRAWER ==================== */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="h-full w-80 max-w-[85vw] overflow-y-auto border-r border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2.5 dark:border-slate-800">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {activeTrack === 'python-ds' ? 'Track 1 · Python DS' : 'Track 2 · Power BI & DA'}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Mobile Menu"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* ==================== BODY LAYOUT ==================== */}
      <div className="mx-auto flex max-w-[1440px]">
        {/* Desktop Collapsible Sidebar TOC */}
        {sidebarOpen && (
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-white/70 p-4 dark:border-slate-800/80 dark:bg-slate-950/80 lg:block">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {activeTrack === 'python-ds' ? 'Track 1 · Syllabus TOC' : 'Track 2 · Ch.3–4 & Power BI'}
              </span>
              <span className="font-mono text-xs text-cyan-500">
                {doneSectionsCount}/{trackSectionIds.length}
              </span>
            </div>
            {renderSidebarNav()}
          </aside>
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-3 py-5 sm:px-6 lg:px-8">
          {/* Track Hero Banner */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 text-white shadow-lg dark:border-slate-800 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-w-0 max-w-2xl">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeTrack === 'python-ds'
                    ? `Track 1 · Practical Exam · ${TRACK1_MODULES.length} Decks + Dynamic Arrays & Stack`
                    : 'Track 2 · Ch. 3–4 + Power BI Desktop'}
                </div>
                <h1
                  className={`text-xl font-extrabold tracking-tight sm:text-3xl ${
                    lang === 'ar' ? 'font-arabic' : ''
                  }`}
                >
                  {activeTrack === 'python-ds'
                    ? lang === 'ar'
                      ? 'هياكل البيانات بلغة بايثون — شرح تفاعلي ومختبر عملي'
                      : 'Python Data Structures — Deep Visualizers & Live Lab'
                    : lang === 'ar'
                    ? 'تحليل البيانات وسكاشن Power BI'
                    : 'Data Analysis & Power BI Sections'}
                </h1>
                <p className="mt-2 text-sm text-slate-300">
                  {activeTrack === 'python-ds'
                    ? lang === 'ar'
                      ? `مخصص بالكامل لمحاضرات المادة الـ ${TRACK1_MODULES.length} (شاملة المصفوفات الديناميكية و Stack) مع محاكاة خطوة بخطوة للذاكرة والمؤشرات، ووضع مراجعة الحالات بدون كود + تشغيل حقيقي لبايثون (Pyodide).`
                      : `Strictly aligned to all ${TRACK1_MODULES.length} course decks (including Dynamic Arrays & Stack) with interactive pointer/resize visualizers, zero-code Case Study Walkthroughs, and real WebAssembly Python (Pyodide) tests.`
                    : lang === 'ar'
                    ? 'ذاكر السكاشن الأربعة بمثال Lotus Egypt، وبعدها افتح Power BI Desktop وطبّق بنفسك على بيانات Nile خطوة بخطوة.'
                    : 'Study the four sections with Lotus Egypt, then open Power BI Desktop and build a report with the Nile sample.'}
                </p>
              </div>

              {/* Compact Progress Pills */}
              <div className="flex flex-wrap gap-2.5">
                <div className="rounded-xl border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 text-center">
                  <div className="font-mono text-lg font-bold text-cyan-400">
                    {doneSectionsCount}/{trackSectionIds.length}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {lang === 'ar' ? 'دروس مكتملة' : 'Sections'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 text-center">
                  <div className="font-mono text-lg font-bold text-indigo-400">
                    {doneQuestionsCount}/{trackQuestions.length}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {lang === 'ar' ? 'أسئلة محلولة' : 'Practice'}
                  </div>
                </div>
                {activeTrack === 'python-ds' && (
                  <div className="rounded-xl border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 text-center">
                    <div className="font-mono text-lg font-bold text-emerald-400">
                      {progress.solvedCaseStudies.length}/{TRACK1_CASE_STUDIES.length}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {lang === 'ar' ? 'حالات عملية' : 'Cases'}
                    </div>
                  </div>
                )}
                {activeTrack === 'data-analysis' && (
                  <div className="rounded-xl border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 text-center">
                    <div className="font-mono text-lg font-bold text-emerald-400">
                      {(progress.practicedStories || []).length}/{TRACK2_STORYTELLING_CASES.length}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {lang === 'ar' ? 'مناقشة د. شادي' : 'Defense Lab'}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sub-Navigation Tabs */}
            <div dir={activeTrack === 'data-analysis' && lang === 'ar' ? 'rtl' : 'ltr'} className="mt-5 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('study')}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === 'study'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                {lang === 'ar' ? 'الشرح والمحاكاة' : 'Study & Visualizers'}
              </button>

              {activeTrack === 'data-analysis' && <span className="dark inline-flex text-amber-300">{labButton}</span>}
              {activeTrack === 'data-analysis' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('dashboards')}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === 'dashboards'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {lang === 'ar' ? 'لوحات Nile الإضافية' : 'Nile dashboards · Extra'}
                </button>
              )}

              {activeTrack === 'python-ds' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('cases')}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === 'cases'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <FlaskConical className="h-4 w-4" />
                  {lang === 'ar'
                    ? `مختبر الحالات العملية (${TRACK1_CASE_STUDIES.length})`
                    : `Case Studies Lab (${TRACK1_CASE_STUDIES.length})`}
                </button>
              )}

              {activeTrack === 'data-analysis' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('storytelling')}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === 'storytelling'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Mic className="h-4 w-4" />
                  {lang === 'ar'
                    ? `مختبر مناقشة د. شادي (${TRACK2_STORYTELLING_CASES.length})`
                    : `Dr. Shady Defense Lab (${TRACK2_STORYTELLING_CASES.length})`}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setTargetQuestion(null);
                  setActiveTab('practice');
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === 'practice'
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                {lang === 'ar'
                  ? `تدريب الأسئلة (${trackQuestions.length})`
                  : `Practice Questions (${trackQuestions.length})`}
              </button>
            </div>
          </section>

          {/* ==================== TAB 1: STUDY & VISUALIZERS ==================== */}
          {activeTab === 'study' && (
            <div className="space-y-6">
              {/* Module Switcher Bar */}
              <div className="flex flex-wrap gap-2">
                {trackModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      currentModule.id === mod.id
                        ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[10px] opacity-75">{mod.badge}</span>
                    {mod.title[lang]}
                  </button>
                ))}
              </div>

              {/* Active Module Header + Direct "Practice this Module" CTA */}
              <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="flex-1">
                  <div className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    {currentModule.deckSource}
                  </div>
                  <h2
                    className={`mt-1 text-xl font-extrabold text-slate-900 dark:text-white ${
                      lang === 'ar' ? 'font-arabic' : ''
                    }`}
                  >
                    {currentModule.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {currentModule.subtitle[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTargetQuestion(null);
                    setPracticeModuleFilter(currentModule.id);
                    setActiveTab('practice');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-500"
                >
                  <span>{lang === 'ar' ? 'تدرّب على أسئلة هذه الوحدة' : 'Practice This Module'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Sections */}
              <div className="space-y-6">
                {currentModule.sections.map((sec) => (
                  <StudySectionCard
                    key={sec.id}
                    section={sec}
                    lang={lang}
                    completed={progress.completedSections.includes(sec.id)}
                    onToggleComplete={toggleSectionComplete}
                    onLab={currentModule.group === 'power-bi' ? () => openWorkshop(sec.id) : undefined}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'workshop' && activeTrack === 'data-analysis' && (
            <PowerBiLab lang={lang} progress={workshop} onRead={jumpToSection}
              onChange={powerBiLab => setProgress(p => ({ ...p, powerBiLab }))} />
          )}

          {/* ==================== TAB 2A: PROJECT DASHBOARDS (TRACK 2) ==================== */}
          {activeTab === 'dashboards' && activeTrack === 'data-analysis' && (
            <ProjectDashboardsLab lang={lang} />
          )}

          {/* ==================== TAB 2B: TRACK 1 CASE STUDIES LAB ==================== */}
          {activeTab === 'cases' && activeTrack === 'python-ds' && (
            <CaseStudiesLab
              caseStudies={TRACK1_CASE_STUDIES}
              lang={lang}
              solvedIds={progress.solvedCaseStudies}
              attemptedIds={progress.attemptedCaseStudies}
              savedCode={progress.savedCode}
              onSaveCode={saveCaseCode}
              onMarkAttempted={markCaseAttempted}
              onMarkSolved={markCaseSolved}
              initialCaseId={activeCaseId}
            />
          )}

          {/* ==================== TAB 2C: TRACK 2 DR. SHADY DEFENSE LAB ==================== */}
          {activeTab === 'storytelling' && activeTrack === 'data-analysis' && (
            <StorytellingLab
              cases={TRACK2_STORYTELLING_CASES}
              lang={lang}
              practicedIds={progress.practicedStories || []}
              attemptedIds={progress.attemptedStories || []}
              savedPitches={progress.savedPitches || {}}
              savedFollowUpDrafts={progress.storyFollowUpDrafts || {}}
              savedRubricChecks={progress.storyRubricChecks || {}}
              onSavePitch={saveStoryPitch}
              onSaveFollowUp={saveStoryFollowUp}
              onSaveRubric={saveStoryRubric}
              onMarkAttempted={markStoryAttempted}
              onMarkPracticed={markStoryPracticed}
              initialCaseId={activeStoryId}
            />
          )}

          {/* ==================== TAB 3: PRACTICE QUESTIONS ==================== */}
          {activeTab === 'practice' && (
            <PracticeSection
              questions={trackQuestions}
              modules={trackModules}
              lang={lang}
              solvedIds={progress.solvedQuestions}
              firstAttemptResults={progress.firstAttemptResults || {}}
              onSolve={markQuestionSolved}
              onAttempt={markQuestionAttempted}
              onRecordFirstAttempt={recordFirstAttempt}
              initialModuleFilter={practiceModuleFilter}
              targetQuestion={targetQuestion}
              onConsumeTargetQuestion={() => setTargetQuestion(null)}
            />
          )}
        </main>
      </div>

      {/* Global Search Modal */}
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        modules={allModules}
        caseStudies={TRACK1_CASE_STUDIES}
        storytellingCases={TRACK2_STORYTELLING_CASES}
        questions={allQuestions}
        onNavigate={(r) => {
          setActiveTrack(r.track);
          if (r.kind === 'section' && r.targetModuleId && r.targetSectionId) {
            jumpToSection(r.targetModuleId, r.targetSectionId);
          } else if (r.kind === 'case-study' && r.targetCaseId) {
            setActiveCaseId(r.targetCaseId);
            setActiveTab('cases');
          } else if (r.kind === 'storytelling' && r.targetStoryId) {
            setActiveStoryId(r.targetStoryId);
            setActiveTab('storytelling');
          } else {
            setPracticeModuleFilter('all');
            if (r.targetQuestionId) {
              setTargetQuestion({ id: r.targetQuestionId, nonce: Date.now() });
            }
            setActiveTab('practice');
          }
        }}
      />

      {/* Sync Progress Modal */}
      <SyncModal
        open={syncOpen}
        onClose={() => setSyncOpen(false)}
        lang={lang}
        progress={progress}
        onImport={(next) => setProgress(next)}
        onReset={() => setProgress(DEFAULT_PROGRESS)}
      />
    </div>
  );
}
