import { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  // ── Intro ──
  {
    id: "intro",
    label: "Mental Model",
    icon: "🧠",
    group: "Mulai di Sini",
  },
  // ── JavaScript Fundamentals ──
  {
    id: "looping",
    label: "Looping & Iteration",
    icon: "🔁",
    group: "JavaScript Dasar",
  },
  {
    id: "array-methods",
    label: "Array Methods",
    icon: "📦",
    group: "JavaScript Dasar",
  },
  {
    id: "string-methods",
    label: "String Methods",
    icon: "🔤",
    group: "JavaScript Dasar",
  },
  {
    id: "object-methods",
    label: "Object Methods",
    icon: "🗂️",
    group: "JavaScript Dasar",
  },
  {
    id: "number-methods",
    label: "Number & Math",
    icon: "🔢",
    group: "JavaScript Dasar",
  },
  // ── Modern JS/TS ──
  {
    id: "destructuring",
    label: "Destructuring",
    icon: "📤",
    group: "Modern JS/TS",
  },
  {
    id: "spread-rest",
    label: "Spread & Rest",
    icon: "✨",
    group: "Modern JS/TS",
  },
  // ── Real World ──
  {
    id: "real-cases",
    label: "Real Case Problems",
    icon: "⚡",
    group: "Real World",
  },
  {
    id: "cheat-sheet",
    label: "Cheat Sheet",
    icon: "📋",
    group: "Real World",
  },
  {
    id: "quick-decision",
    label: "Decision Guide",
    icon: "🗺️",
    group: "Real World",
  },
  // ── React & Next.js ──
  {
    id: "react-clean-code",
    label: "Clean Code",
    icon: "🧹",
    group: "React & Next.js",
  },
  {
    id: "react-performance",
    label: "Performance",
    icon: "⚡",
    group: "React & Next.js",
  },
  {
    id: "react-seo",
    label: "SEO",
    icon: "🔍",
    group: "React & Next.js",
  },
  {
    id: "react-code-smells",
    label: "Code Smells",
    icon: "🚨",
    group: "React & Next.js",
  },
];

export const NAV_GROUPS = [...new Set(NAV_ITEMS.map((i) => i.group))];
