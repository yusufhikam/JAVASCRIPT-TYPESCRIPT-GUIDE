import type { SectionData } from "@/types";
import { ContentBlock } from "./ContentBlock";
import { ExerciseCard } from "./ExerciseCard";
import { PenLine } from "lucide-react";

interface SectionBlockProps {
  section: SectionData;
}

export function SectionBlock({ section }: SectionBlockProps) {
  return (
    <section
      id={section.id}
      className="px-8 py-10 border-b scroll-mt-12"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Section header */}
      <div
        className="flex items-center gap-4 mb-6 pb-5 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-display text-5xl leading-none select-none"
          style={{ color: "var(--red)", opacity: 0.5 }}
        >
          {String(section.sectionNumber).padStart(2, "0")}
        </span>
        <div>
          <h2
            className="font-display text-3xl leading-none tracking-wide"
            style={{ color: "var(--text-primary)" }}
          >
            {section.title}
          </h2>
          <p
            className="text-[13px] mt-1.5 leading-relaxed max-w-lg"
            style={{ color: "var(--text-muted)" }}
          >
            {section.description}
          </p>
        </div>
      </div>

      {/* Content blocks */}
      <div className="mb-10">
        {section.content.map((block) => (
          <ContentBlock key={block.id} block={block} />
        ))}
      </div>

      {/* Exercises */}
      {section.exercises.length > 0 && (
        <div>
          {/* Exercises header */}
          <div
            className="flex items-center gap-2.5 mb-5 pb-3 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <PenLine size={15} style={{ color: "var(--red)" }} />
            <h3
              className="text-[13px] uppercase tracking-widest font-medium"
              style={{ color: "var(--text-muted)" }}
            >
              Soal Latihan — {section.exercises.length} soal
            </h3>
          </div>

          <div className="space-y-4">
            {section.exercises.map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
