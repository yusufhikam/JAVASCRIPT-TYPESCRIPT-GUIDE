import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Returns difficulty badge color variant */
export function getDifficultyColor(
  difficulty: "beginner" | "intermediate" | "advanced",
) {
  const map = {
    beginner: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    intermediate: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    advanced: "text-red-400 bg-red-400/10 border-red-400/20",
  } as const;
  return map[difficulty];
}

/** Returns difficulty label in Indonesian */
export function getDifficultyLabel(
  difficulty: "beginner" | "intermediate" | "advanced",
) {
  const map = {
    beginner: "Pemula",
    intermediate: "Menengah",
    advanced: "Lanjutan",
  } as const;
  return map[difficulty];
}
