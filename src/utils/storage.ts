import { ProgressState, ThemeMode, Lang, TrackId, FirstAttemptOutcome } from '../types';

import { POWER_BI_LAB } from '../data/powerBiLab';
import type { PowerBiProgress } from '../types';

export const EMPTY_LAB: PowerBiProgress = {current: POWER_BI_LAB[0].id, checks: {}, done: []};

function readLab(value: unknown): PowerBiProgress {
  if (!value || typeof value !== 'object') return EMPTY_LAB;
  const data = value as Partial<PowerBiProgress>;
  const ids = POWER_BI_LAB.map(t => t.id);
  const checks: PowerBiProgress['checks'] = {};
  for (const task of POWER_BI_LAB) {
    const list = data.checks?.[task.id];
    if (Array.isArray(list)) checks[task.id] = task.steps.map((_,i) => i).filter(i => list.includes(i));
  }
  return {
    current: ids.find(id => id === data.current) ?? EMPTY_LAB.current,
    done: ids.filter(id => Array.isArray(data.done) && data.done.includes(id)),
    checks,
  };
}

function mergeLab(local?: PowerBiProgress, incoming?: PowerBiProgress): PowerBiProgress {
  const a = readLab(local), b = readLab(incoming);
  const done = [...new Set([...a.done, ...b.done])];
  const checks = { ...a.checks };
  for (const [id, steps] of Object.entries(b.checks)) {
    checks[id] = [...new Set([...(checks[id] ?? []), ...steps])];
  }
  return { current: local ? a.current : b.current, done, checks };
}

const PROGRESS_KEY = 'codelab_hub_progress_v1';
const PREFS_KEY = 'codelab_hub_prefs_v1';

export const DEFAULT_PROGRESS: ProgressState = {
  completedSections: [],
  solvedQuestions: [],
  attemptedQuestions: {},
  firstAttemptResults: {},
  solvedCaseStudies: [],
  attemptedCaseStudies: [],
  savedCode: {},
  practicedStories: [],
  attemptedStories: [],
  savedPitches: {},
  storyFollowUpDrafts: {},
  storyRubricChecks: {},
};

export interface UserPrefs {
  theme: ThemeMode;
  lang: Lang;
  activeTrack: TrackId;
}

export const DEFAULT_PREFS: UserPrefs = {
  theme: 'dark',
  lang: 'en',
  activeTrack: 'python-ds',
};

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      powerBiLab: parsed.powerBiLab ? readLab(parsed.powerBiLab) : undefined,
      firstAttemptResults: parsed.firstAttemptResults || {},
      practicedStories: Array.isArray(parsed.practicedStories) ? parsed.practicedStories : [],
      attemptedStories: Array.isArray(parsed.attemptedStories) ? parsed.attemptedStories : [],
      savedPitches: parsed.savedPitches || {},
      storyFollowUpDrafts: parsed.storyFollowUpDrafts || {},
      storyRubricChecks: parsed.storyRubricChecks || {},
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadPrefs(): UserPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: UserPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

function unionStrings(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b]));
}

/**
 * Safe merge: unions completion sets and first-attempt records while preserving
 * all unsynced local drafts (savedCode, savedPitches, storyFollowUpDrafts, attemptedQuestions).
 */
export function mergeProgress(local: ProgressState, incoming: ProgressState): ProgressState {
  const mergedFirst: Record<string, FirstAttemptOutcome> = {
    ...(incoming.firstAttemptResults || {}),
    ...(local.firstAttemptResults || {}),
  };

  return {
    ...local,
    powerBiLab: mergeLab(local.powerBiLab, incoming.powerBiLab),
    completedSections: unionStrings(local.completedSections, incoming.completedSections),
    solvedQuestions: unionStrings(local.solvedQuestions, incoming.solvedQuestions),
    attemptedQuestions: {
      ...(incoming.attemptedQuestions || {}),
      ...(local.attemptedQuestions || {}),
    },
    firstAttemptResults: mergedFirst,
    solvedCaseStudies: unionStrings(local.solvedCaseStudies, incoming.solvedCaseStudies),
    attemptedCaseStudies: unionStrings(local.attemptedCaseStudies, incoming.attemptedCaseStudies),
    savedCode: {
      ...(incoming.savedCode || {}),
      ...(local.savedCode || {}),
    },
    practicedStories: unionStrings(local.practicedStories, incoming.practicedStories),
    attemptedStories: unionStrings(local.attemptedStories, incoming.attemptedStories),
    savedPitches: {
      ...(incoming.savedPitches || {}),
      ...(local.savedPitches || {}),
    },
    storyFollowUpDrafts: {
      ...(incoming.storyFollowUpDrafts || {}),
      ...(local.storyFollowUpDrafts || {}),
    },
    storyRubricChecks: {
      ...(incoming.storyRubricChecks || {}),
      ...(local.storyRubricChecks || {}),
    },
  };
}

export function encodeSyncCode(progress: ProgressState): string {
  const payload = JSON.stringify({
    v: 1,
    bi: progress.powerBiLab,
    cs: progress.completedSections,
    sq: progress.solvedQuestions,
    fa: progress.firstAttemptResults || {},
    sc: progress.solvedCaseStudies,
    ac: progress.attemptedCaseStudies,
    ps: progress.practicedStories || [],
    as: progress.attemptedStories || [],
  });
  const bytes = new TextEncoder().encode(payload);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return 'CLHUB-' + btoa(bin);
}

export function decodeSyncCode(code: string): ProgressState | null {
  try {
    const trimmed = code.trim();
    if (!trimmed.startsWith('CLHUB-')) return null;
    const b64 = trimmed.slice(6);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const data = JSON.parse(json);
    if (data.v !== 1) return null;

    const validOutcomes = new Set<FirstAttemptOutcome>(['unaided', 'assisted', 'wrong']);
    const firstAttemptResults: Record<string, FirstAttemptOutcome> = {};
    if (data.fa && typeof data.fa === 'object') {
      for (const [k, v] of Object.entries(data.fa)) {
        if (typeof v === 'string' && validOutcomes.has(v as FirstAttemptOutcome)) {
          firstAttemptResults[k] = v as FirstAttemptOutcome;
        }
      }
    }

    return {
      ...DEFAULT_PROGRESS,
      powerBiLab: readLab(data.bi),
      completedSections: Array.isArray(data.cs) ? data.cs.filter((x: unknown) => typeof x === 'string') : [],
      solvedQuestions: Array.isArray(data.sq) ? data.sq.filter((x: unknown) => typeof x === 'string') : [],
      firstAttemptResults,
      solvedCaseStudies: Array.isArray(data.sc) ? data.sc.filter((x: unknown) => typeof x === 'string') : [],
      attemptedCaseStudies: Array.isArray(data.ac) ? data.ac.filter((x: unknown) => typeof x === 'string') : [],
      practicedStories: Array.isArray(data.ps) ? data.ps.filter((x: unknown) => typeof x === 'string') : [],
      attemptedStories: Array.isArray(data.as) ? data.as.filter((x: unknown) => typeof x === 'string') : [],
    };
  } catch {
    return null;
  }
}
