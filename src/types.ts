export type Lang = 'en' | 'ar';
export type TrackId = 'python-ds' | 'data-analysis';
export type ThemeMode = 'dark' | 'light';

export type VisualizerId =
  | 'array-ops'
  | 'dynamic-array-ops'
  | 'sll-ops'
  | 'dll-ops'
  | 'stack-ops'
  | 'lotus-pq-pipeline'
  | 'lotus-star-schema'
  | 'lotus-kpi-story'
  | 'da-mean-median-balance'
  | 'da-dispersion-stability'
  | 'da-skew-zscore-corr'
  | 'da-kpi-tree';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface AnnotatedLine {
  code: string;
  note?: BilingualText;
  highlight?: 'cyan' | 'amber' | 'rose' | 'emerald';
}

export interface EdgeCaseTrap {
  title: BilingualText;
  wrongCode?: string;
  rightCode?: string;
  explanation: BilingualText;
}

export interface StudySection {
  id: string;
  title: BilingualText;
  deckRef?: string;
  summary: BilingualText;
  deepWalkthrough: BilingualText[];
  analogy?: BilingualText;
  codeLanguage?: 'python' | 'dax' | 'm';
  annotatedCode?: AnnotatedLine[];
  styleNote?: BilingualText;
  keyTable?: {
    headers: string[];
    rows: string[][];
  };
  traps?: EdgeCaseTrap[];
  visualizerId?: VisualizerId;
}

export interface StudyModule {
  id: string;
  track: TrackId;
  group?: 'da-theory' | 'power-bi';
  order: number;
  badge: string;
  title: BilingualText;
  subtitle: BilingualText;
  deckSource: string;
  sections: StudySection[];
}

export type QuestionCategory = 'tracing' | 'bug-hunt' | 'edge-case' | 'scenario' | 'storytelling';

export interface PracticeQuestion {
  id: string;
  track: TrackId;
  moduleId: string;
  category: QuestionCategory;
  difficulty: 'Core' | 'Applied' | 'Tricky';
  prompt: BilingualText;
  codeSnippet?: string;
  codeLanguage?: 'python' | 'dax' | 'm';
  options: {
    id: string;
    label: string;
    whyWrong?: BilingualText;
  }[];
  correctOptionId: string;
  hint: BilingualText;
  modelAnswer: {
    coreConcept: BilingualText;
    walkthrough: BilingualText[];
    takeaway: BilingualText;
  };
}

export interface CaseStudyTest {
  name: string;
  description: BilingualText;
  mockInputs?: string[];
  testCode: string; // Python assertions appended after user code
}

export interface CaseStudyDryRunStep {
  step: BilingualText;
  state: string;
}

export interface CaseStudyTrap {
  title: BilingualText;
  detail: BilingualText;
}

export interface CaseStudyCrossDsNote {
  comparedWith: BilingualText;
  similarity: BilingualText;
  difference: BilingualText;
}

export interface CaseStudyGuide {
  whyThisDs: BilingualText;
  dryRun: CaseStudyDryRunStep[];
  complexity: {
    time: string;
    space: string;
    note: BilingualText;
  };
  practicalTraps: CaseStudyTrap[];
  crossDsComparison?: CaseStudyCrossDsNote;
}

export interface CaseStudy {
  id: string;
  moduleId: string;
  deckSource: string;
  sourceKind: 'official' | 'extra';
  title: BilingualText;
  scenario: BilingualText;
  requirements: BilingualText[];
  starterCode: string;
  hints: BilingualText[];
  tests: CaseStudyTest[];
  modelAnswerCode: string;
  modelWalkthrough: BilingualText[];
  styleNote?: BilingualText;
  guide?: CaseStudyGuide;
}

export type StorytellingAudience = 'executive' | 'manager' | 'analyst';

export type DefensePillarId = 'intuition' | 'impact' | 'technical' | 'traps';

export interface DefenseRubricCheck {
  pillar: DefensePillarId;
  weight: number; // 35, 30, 20, 15 (sum = 100)
  criterion: BilingualText;
}

export interface StorytellingCase {
  id: string;
  moduleId: string;
  sourceDeck: string;
  audience: StorytellingAudience;
  title: BilingualText;
  rawSituation: BilingualText;
  /** Non-spoiler raw inputs shown BEFORE submission */
  rawKpiSnapshot?: { label: string; value: string; note?: BilingualText }[];
  /** Full diagnostic KPIs (may contain computed answers) shown AFTER unlock */
  kpiSnapshot: { label: string; value: string; note?: BilingualText }[];
  shadyTrapPrompt: BilingualText;
  /** Stage 2 follow-up objection asked after initial draft */
  followUpPrompt?: BilingualText;
  /** Model reply to the Stage 2 follow-up */
  followUpModelAnswer?: string;
  /** Dr. Shady 4-pillar self-check rubric (35/30/20/15) */
  rubricChecks?: DefenseRubricCheck[];
  checklistPrompts: BilingualText[];
  recommendedVisuals: BilingualText;
  recommendedAction: BilingualText;
  modelExecutiveScript: string;
  shadyDefenseFeedback: BilingualText[];
}

export type FirstAttemptOutcome = 'unaided' | 'assisted' | 'wrong';

export interface PowerBiProgress {
  current: string;
  checks: Record<string, number[]>;
  done: string[];
}

export interface ProgressState {
  powerBiLab?: PowerBiProgress;
  completedSections: string[];
  solvedQuestions: string[];
  attemptedQuestions: Record<string, number>;
  firstAttemptResults?: Record<string, FirstAttemptOutcome>;
  solvedCaseStudies: string[];
  attemptedCaseStudies: string[]; // Unlocks model answer popup!
  savedCode: Record<string, string>;
  practicedStories?: string[];
  attemptedStories?: string[];
  savedPitches?: Record<string, string>;
  storyFollowUpDrafts?: Record<string, string>;
  storyRubricChecks?: Record<string, boolean[]>;
}
