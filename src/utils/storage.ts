import { ProgressState, ThemeMode, Lang, TrackId } from '../types';

const PROGRESS_KEY = 'codelab_hub_progress_v1';
const PREFS_KEY = 'codelab_hub_prefs_v1';

export const DEFAULT_PROGRESS: ProgressState = {
  completedSections: [],
  solvedQuestions: [],
  attemptedQuestions: {},
  solvedCaseStudies: [],
  attemptedCaseStudies: [],
  savedCode: {},
  practicedStories: [],
  attemptedStories: [],
  savedPitches: {},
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
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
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

export function encodeSyncCode(progress: ProgressState): string {
  const payload = JSON.stringify({
    v: 1,
    cs: progress.completedSections,
    sq: progress.solvedQuestions,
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
    return {
      ...DEFAULT_PROGRESS,
      completedSections: Array.isArray(data.cs) ? data.cs : [],
      solvedQuestions: Array.isArray(data.sq) ? data.sq : [],
      solvedCaseStudies: Array.isArray(data.sc) ? data.sc : [],
      attemptedCaseStudies: Array.isArray(data.ac) ? data.ac : [],
      practicedStories: Array.isArray(data.ps) ? data.ps : [],
      attemptedStories: Array.isArray(data.as) ? data.as : [],
    };
  } catch {
    return null;
  }
}
