import {
  cheatSheetArrayMethodReturns,
  cheatSheetCommonMistakes,
} from "@/types";

export const LOOP_DECISION_TREE = [
  {
    title: "Butuh index manual / break",
    emoji: "🎯",
    code: "for classic",
  },
  {
    title: "Loop array / string, bisa break",
    emoji: "🔄️",
    code: "for...of",
  },
  {
    title: "Loop key object",
    emoji: "🗝️",
    code: "for...in / Object.keys()",
  },
  {
    title: "Kondisi tidak tentu kapan stop",
    emoji: "⏳",
    code: "while",
  },
  {
    title: "Harus jalan minimal 1x",
    emoji: "▶️",
    code: "do...while",
  },
  {
    title: "Side effect, tidak butuh return",
    emoji: "📝",
    code: "forEach",
  },
  {
    title: "Transform tiap item → array baru",
    emoji: "🔄️",
    code: "map",
  },
  {
    title: "Saring item yang sesuai kondisi",
    emoji: "🔍",
    code: "filter",
  },
  {
    title: "Cari 1 item pertama yang match",
    emoji: "🎯",
    code: "find",
  },
  {
    title: "Akumulasi → 1 nilai (sum, object)",
    emoji: "📊",
    code: "reduce",
  },
  {
    title: "map + flatten nested array",
    emoji: "📦",
    code: "flatMap",
  },
  {
    title: "Ada satu yang match?",
    emoji: "❓",
    code: "some",
  },
  {
    title: "Semua match?",
    emoji: "✅",
    code: "every",
  },
] as const;

export const ARRAY_METHODS_RETURNS: cheatSheetArrayMethodReturns[] = [
  {
    method: "map",
    return: "new Array",
    mutates: "Immutable",
  },
  {
    method: "filter",
    return: "new Array",
    mutates: "Immutable",
  },
  {
    method: "reduce",
    return: "single value",
    mutates: "Immutable",
  },
  {
    method: "flatMap",
    return: "new Array (flat)",
    mutates: "Immutable",
  },
  {
    method: "find",
    return: "single value (first match) / undefined",
    mutates: "Immutable",
  },
  {
    method: "findIndex",
    return: "number (-1)",
    mutates: "Immutable",
  },
  {
    method: "some",
    return: "boolean",
    mutates: "Immutable",
  },
  {
    method: "every",
    return: "boolean",
    mutates: "Immutable",
  },
  {
    method: "forEach",
    return: "void (undefined)",
    mutates: "Immutable",
  },
  {
    method: "sort",
    return: "sorted Array (reference / same array)",
    mutates: "Mutable",
  },
  {
    method: "splice",
    return: "removed items",
    mutates: "Mutable",
  },
  {
    method: "push / pop",
    return: "new length (number) / item",
    mutates: "Mutable",
  },
  {
    method: "slice",
    return: "new Array (shallow copy)",
    mutates: "Immutable",
  },
];

export const COMMON_MISTAKES: cheatSheetCommonMistakes[] = [
  {
    mistake: "Menggunakan forEach padahal butuh return",
    correction: "Gunakan map()",
  },
  {
    mistake: "Lupa [...arr] sebelum .sort()",
    correction:
      "sort() mutasi array asli! Buat copy dulu dengan spread operator atau slice()",
  },
  {
    mistake: "for...in pada array",
    correction: "gunakan for...of untuk array, for...in untuk object",
  },
  {
    mistake: "Tidak handle undefined dari .find()",
    correction: "Selalu check: if (found) {...} atau gunakan optional chaining",
  },
  {
    mistake: "Langsung mutasi state di React",
    correction:
      "Gunakan immutable pattern (spread + map/filter) untuk update state yang melibatkan array/object",
  },
];
