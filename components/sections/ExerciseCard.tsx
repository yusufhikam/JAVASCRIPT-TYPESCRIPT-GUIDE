"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  BookOpen,
  Star,
} from "lucide-react";
import type { Exercise } from "@/types";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { DifficultyBadge } from "@/components/shared/DifficultyBadge";
import { cn } from "@/lib/utils";
import useGuideStore from "@/store/useGuideStore";

interface ExerciseCardProps {
  exercise: Exercise;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  const { completedExercises, markCompleted, unmarkCompleted } =
    useGuideStore();
  const isCompleted = completedExercises.includes(exercise.id);

  const toggleCompleted = () => {
    if (isCompleted) {
      unmarkCompleted(exercise.id);
    } else {
      markCompleted(exercise.id);
    }
  };

  return (
    <div
      className={cn(
        "rounded border overflow-hidden transition-all duration-200",
        isCompleted ? "opacity-80" : "",
      )}
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: isCompleted ? "rgba(126,200,160,0.2)" : "var(--border)",
      }}
    >
      {/* Card Header */}
      <div
        className="px-5 py-4 border-b flex items-start gap-3"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          borderColor: "var(--border)",
        }}
      >
        {/* Exercise number */}
        <div
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded font-display text-lg"
          style={{
            backgroundColor: "var(--red-dim)",
            color: "var(--red)",
            border: "1px solid var(--red-border)",
          }}
        >
          {exercise.number}
        </div>

        {/* Title & meta */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4
              className="text-[14px] font-medium leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {exercise.title}
            </h4>
            <DifficultyBadge difficulty={exercise.difficulty} />
          </div>
        </div>

        {/* Completed toggle */}
        <button
          onClick={toggleCompleted}
          className="flex-shrink-0 transition-colors p-0.5"
          aria-label={isCompleted ? "Tandai belum selesai" : "Tandai selesai"}
          title={isCompleted ? "Tandai belum selesai" : "Tandai selesai"}
        >
          {isCompleted ? (
            <CheckCircle2 size={18} style={{ color: "#7ec8a0" }} />
          ) : (
            <Circle size={18} style={{ color: "var(--text-dim)" }} />
          )}
        </button>
      </div>

      {/* Card Body */}
      <div className="px-5 py-4">
        {/* Description — render markdown-like text with code */}
        <div
          className="text-[13px] leading-relaxed whitespace-pre-line mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          {exercise.description.split(/```([\s\S]*?)```/).map((part, i) =>
            i % 2 === 0 ? (
              <span key={i}>{part}</span>
            ) : (
              <code
                key={i}
                className="block my-2 p-3 rounded text-[12px] font-mono overflow-x-auto"
                style={{
                  backgroundColor: "var(--code-bg)",
                  color: "#7ec8a0",
                  border: "1px solid var(--border)",
                }}
              >
                {part.replace(/^typescript\n/, "")}
              </code>
            ),
          )}
        </div>

        {/* Starter code */}
        {exercise.starterCode && (
          <div className="mb-4">
            <p
              className="text-[11px] uppercase tracking-wider font-medium mb-2 flex items-center gap-1.5"
              style={{ color: "var(--text-dim)" }}
            >
              <BookOpen size={11} />
              Starter Code
            </p>
            <CodeBlock
              example={{
                code: exercise.starterCode,
                language: "typescript",
              }}
            />
          </div>
        )}

        {/* Hint toggle */}
        {exercise.hint && (
          <div className="mb-4">
            <button
              onClick={() => setHintVisible(!hintVisible)}
              className="flex items-center gap-1.5 text-[12px] transition-colors py-1"
              style={{ color: hintVisible ? "#e8b96a" : "var(--text-dim)" }}
            >
              <Lightbulb size={12} />
              {hintVisible ? "Sembunyikan hint" : "Tampilkan hint"}
            </button>
            {hintVisible && (
              <div
                className="mt-2 px-3 py-2 rounded text-[12px] leading-relaxed border-l-2"
                style={{
                  backgroundColor: "rgba(232,185,106,0.06)",
                  borderLeftColor: "#e8b96a",
                  color: "var(--text-secondary)",
                }}
              >
                {exercise.hint}
              </div>
            )}
          </div>
        )}

        {/* Solution Accordion */}
        <div
          className="rounded border overflow-hidden"
          style={{ borderColor: "var(--border)" }}
        >
          {/* Accordion trigger */}
          <button
            onClick={() => setSolutionOpen(!solutionOpen)}
            className={cn(
              "w-full flex items-center justify-between px-4 py-3",
              "text-[13px] font-medium transition-all duration-150",
            )}
            style={{
              backgroundColor: solutionOpen
                ? "var(--red-dim)"
                : "var(--bg-tertiary)",
              color: solutionOpen ? "var(--red)" : "var(--text-muted)",
            }}
          >
            <div className="flex items-center gap-2">
              <Star size={13} />
              <span>Lihat Solusi & Best Practice</span>
            </div>
            {solutionOpen ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </button>

          {/* Accordion content */}
          {solutionOpen && (
            <div className="border-t" style={{ borderColor: "var(--border)" }}>
              {/* Solution code */}
              <div className="p-4 pb-0">
                <p
                  className="text-[11px] uppercase tracking-wider font-medium mb-2"
                  style={{ color: "var(--text-dim)" }}
                >
                  Solusi
                </p>
                <CodeBlock
                  example={{
                    code: exercise.solution.code,
                    language: "typescript",
                    label: "Solution",
                  }}
                />
              </div>

              {/* Explanation */}
              <div className="px-4 py-3">
                <p
                  className="text-[11px] uppercase tracking-wider font-medium mb-2"
                  style={{ color: "var(--text-dim)" }}
                >
                  Penjelasan
                </p>
                <p
                  className="text-[13px] leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {exercise.solution.explanation}
                </p>
              </div>

              {/* Best practices */}
              <div
                className="mx-4 mb-4 rounded border-l-2 p-3"
                style={{
                  backgroundColor: "rgba(126,200,160,0.05)",
                  borderLeftColor: "#7ec8a0",
                  borderColor: "var(--border)",
                }}
              >
                <p
                  className="text-[11px] uppercase tracking-wider font-medium mb-2 flex items-center gap-1.5"
                  style={{ color: "#7ec8a0" }}
                >
                  <CheckCircle2 size={11} />
                  Best Practices
                </p>
                <ul className="space-y-1.5">
                  {exercise.solution.bestPractices.map((bp, i) => (
                    <li
                      key={i}
                      className="text-[12px] leading-relaxed flex items-start gap-2"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: "#7ec8a0" }}
                      />
                      {bp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
