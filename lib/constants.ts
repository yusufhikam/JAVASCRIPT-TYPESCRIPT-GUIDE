import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  {
    id: "looping",
    label: "Looping & Iteration",
    icon: "🔁",
    group: "Dasar",
    subsections: [
      { id: "for-basic", label: "for, while, do...while" },
      { id: "for-of-in", label: "for...of vs for...in" },
      { id: "foreach-map", label: "forEach vs map" },
    ],
  },
  {
    id: "array-methods",
    label: "Array Methods",
    icon: "📦",
    group: "Array & Iterasi",
    subsections: [
      { id: "map", label: "map()" },
      { id: "filter", label: "filter()" },
      { id: "reduce", label: "reduce()" },
      { id: "flatmap", label: "flatMap()" },
      { id: "find-some-every", label: "find / some / every" },
    ],
  },
  {
    id: "string-methods",
    label: "String Methods",
    icon: "🔤",
    group: "Built-in Methods",
  },
  {
    id: "object-methods",
    label: "Object Methods",
    icon: "🗂️",
    group: "Built-in Methods",
  },
  {
    id: "number-methods",
    label: "Number & Math",
    icon: "🔢",
    group: "Built-in Methods",
  },
  {
    id: "destructuring",
    label: "Destructuring",
    icon: "📤",
    group: "Modern JS/TS",
    subsections: [
      { id: "object-destructure", label: "Object Destructuring" },
      { id: "array-destructure", label: "Array Destructuring" },
    ],
  },
  {
    id: "spread-rest",
    label: "Spread & Rest",
    icon: "✨",
    group: "Modern JS/TS",
  },
  {
    id: "real-cases",
    label: "Real Case Problems",
    icon: "⚡",
    group: "Real World",
    subsections: [
      { id: "rc-minmax", label: "Min / Max" },
      { id: "rc-unique", label: "Hapus Duplikat" },
      { id: "rc-group", label: "Group by Key" },
      { id: "rc-transform", label: "Transform API" },
    ],
  },
  {
    id: "cheat-sheet",
    label: "Cheat Sheet",
    icon: "📋",
    group: "Referensi",
  },
  {
    id: "quick-decision",
    label: "Decision Guide",
    icon: "🗺️",
    group: "Referensi",
  },
];

export const NAV_GROUPS = [...new Set(NAV_ITEMS.map((i) => i.group))];
