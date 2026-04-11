// ─── Code & Content Types ────────────────────────────────────────────────────

export interface CodeExample {
  label?: string;
  code: string;
  language?: "typescript" | "javascript" | "bash" | "json" | "tsx" | "css";
}

export interface Callout {
  type: "tip" | "warn" | "info" | "danger";
  title?: string;
  content: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  example?: string;
}

// Overview table row — used at top of each section
export interface OverviewRow {
  name: string; // method/concept name
  syntax?: string; // optional: syntax hint
  returns?: string; // what it returns
  mutates?: boolean; // does it mutate?
  useWhen: string; // when to use
}

export interface SectionOverview {
  description: string;
  rows: OverviewRow[];
  glossary?: GlossaryTerm[];
}

export interface ContentBlock {
  id: string;
  title: string;
  description: string;
  examples: CodeExample[];
  callout?: Callout;
  glossary?: GlossaryTerm[];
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

export type SectionCategory = "javascript" | "react-nextjs" | "intro";

export interface SectionData {
  id: string;
  sectionNumber: number;
  title: string;
  description: string;
  category: SectionCategory;
  overview?: SectionOverview; // NEW: table + glossary at top
  content: ContentBlock[];
  exercises: Exercise[];
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  group: string;
}

// ─── Comparison Table Types ───────────────────────────────────────────────────

export interface ComparisonRow {
  method: string;
  purpose: string;
  returnValue: string;
  canBreak: boolean;
  useWhen: string;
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
