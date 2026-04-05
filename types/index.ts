// ─── Code & Content Types ────────────────────────────────────────────────────

export interface CodeExample {
  label?: string;
  code: string;
  language?: "typescript" | "javascript" | "bash" | "json";
}

export interface Callout {
  type: "tip" | "warn" | "info" | "danger";
  title?: string;
  content: string;
}

export interface ContentBlock {
  id: string;
  title: string;
  description: string;
  examples: CodeExample[];
  callout?: Callout;
}

// ─── Exercise Types ───────────────────────────────────────────────────────────

export interface ExerciseSolution {
  code: string;
  explanation: string;
  bestPractices: string[];
}

export interface Exercise {
  id: string;
  number: number;
  title: string;
  description: string;
  starterCode?: string;
  hint?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  solution: ExerciseSolution;
}

// ─── Section Types ────────────────────────────────────────────────────────────

export interface SectionData {
  id: string;
  sectionNumber: number;
  title: string;
  description: string;
  content: ContentBlock[];
  exercises: Exercise[];
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavSubItem {
  id: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  group: string;
  subsections?: NavSubItem[];
}

// ─── Comparison Table Types ───────────────────────────────────────────────────

export interface ComparisonRow {
  method: string;
  purpose: string;
  returnValue: string;
  canBreak: boolean;
  useWhen: string;
}

// ─── Store Types ──────────────────────────────────────────────────────────────

export interface GuideState {
  activeSection: string;
  expandedExercises: Set<string>;
  completedExercises: Set<string>;
  setActiveSection: (id: string) => void;
  toggleExercise: (id: string) => void;
  markCompleted: (id: string) => void;
}

export interface cheatSheetArrayMethodReturns {
  method: string;
  return: string;
  mutates: "Immutable" | "Mutable";
}

export interface cheatSheetCommonMistakes {
  mistake: string;
  correction: string;
}
