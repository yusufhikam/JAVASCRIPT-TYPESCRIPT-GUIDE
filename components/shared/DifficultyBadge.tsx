import { getDifficultyColor, getDifficultyLabel } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DifficultyBadgeProps {
  difficulty: "beginner" | "intermediate" | "advanced";
  className?: string;
}

export function DifficultyBadge({ difficulty, className }: DifficultyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded border",
        getDifficultyColor(difficulty),
        className
      )}
    >
      {getDifficultyLabel(difficulty)}
    </span>
  );
}
