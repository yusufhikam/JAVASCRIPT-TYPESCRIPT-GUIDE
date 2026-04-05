"use client";

import Link from "next/link";
import type { SectionData } from "@/types";
import { ContentBlock } from "./ContentBlock";
import { ExerciseCard } from "./ExerciseCard";
import { QuickDecisionSection } from "./QuickDecisionSection";
import { PenLine, BookOpen, ChevronRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import useGuideStore from "@/store/useGuideStore";

interface SectionPageContentProps {
  section: SectionData;
}

export function SectionPageContent({ section }: SectionPageContentProps) {
  const { completedExercises } = useGuideStore();

  const completedInSection = section.exercises.filter((ex) =>
    completedExercises.includes(ex.id),
  ).length;

  const allDone =
    section.exercises.length > 0 &&
    completedInSection === section.exercises.length;

  // Next section for CTA
  const currentIdx = NAV_ITEMS.findIndex((n) => n.id === section.id);
  const nextSection =
    currentIdx < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIdx + 1] : null;

  const isQuickDecision = section.id === "quick-decision";

  return (
    <div className="max-w-4xl mx-auto px-8 py-10 animate-fade-in">
      {/* ── Section Header ── */}
      <div
        className="flex items-start gap-5 mb-10 pb-7 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-display text-7xl leading-none select-none flex-shrink-0 mt-1"
          style={{ color: "var(--red)", opacity: 0.35 }}
        >
          {String(section.sectionNumber).padStart(2, "0")}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1
              className="font-display text-4xl leading-none tracking-wide"
              style={{ color: "var(--text-primary)" }}
            >
              {section.title}
            </h1>
            {allDone && (
              <span
                className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded border"
                style={{
                  color: "#7ec8a0",
                  backgroundColor: "rgba(126,200,160,0.1)",
                  borderColor: "rgba(126,200,160,0.25)",
                }}
              >
                ✓ Selesai
              </span>
            )}
          </div>

          <p
            className="text-[14px] leading-relaxed mb-4"
            style={{ color: "var(--text-muted)", maxWidth: "620px" }}
          >
            {section.description}
          </p>

          {/* Stats */}
          {!isQuickDecision && (
            <div className="flex items-center gap-5">
              <span
                className="text-[11px] font-mono flex items-center gap-1.5"
                style={{ color: "var(--text-dim)" }}
              >
                <BookOpen size={11} />
                {section.content.length} materi
              </span>
              {section.exercises.length > 0 && (
                <span
                  className="text-[11px] font-mono flex items-center gap-1.5"
                  style={{
                    color:
                      completedInSection === section.exercises.length
                        ? "#7ec8a0"
                        : "var(--text-dim)",
                  }}
                >
                  <PenLine size={11} />
                  {completedInSection}/{section.exercises.length} soal selesai
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Quick Decision special render ── */}
      {isQuickDecision ? (
        <QuickDecisionSection />
      ) : (
        <>
          {/* ── Content Blocks ── */}
          <div className="mb-14 space-y-2">
            {section.content.map((block) => (
              <ContentBlock key={block.id} block={block} />
            ))}
          </div>

          {/* ── Exercises ── */}
          {section.exercises.length > 0 && (
            <div>
              {/* Exercises header */}
              <div
                className="flex items-center gap-2.5 mb-6 pb-3 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-1 h-4 rounded-full"
                  style={{ backgroundColor: "var(--red)" }}
                />
                <h2
                  className="text-[13px] uppercase tracking-widest font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  Soal Latihan
                </h2>
                <span
                  className="ml-auto text-[11px] font-mono"
                  style={{ color: "var(--text-dim)" }}
                >
                  {completedInSection}/{section.exercises.length} selesai
                </span>
              </div>

              <div className="space-y-4">
                {section.exercises.map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* ── Next section CTA ── */}
      {nextSection && (
        <div
          className="mt-12 pt-8 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p
            className="text-[11px] uppercase tracking-widest mb-3"
            style={{ color: "var(--text-dim)" }}
          >
            Lanjut ke
          </p>
          <Link
            href={`/section/${nextSection.id}`}
            className="inline-flex items-center gap-3 px-5 py-3 rounded border transition-all group"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--red-border)";
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "var(--red-dim)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "var(--bg-secondary)";
            }}
          >
            <span className="text-lg">{nextSection.icon}</span>
            <div>
              <p
                className="text-[13px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {nextSection.label}
              </p>
              <p className="text-[11px]" style={{ color: "var(--text-dim)" }}>
                Section berikutnya
              </p>
            </div>
            <ChevronRight
              size={16}
              className="ml-auto"
              style={{ color: "var(--text-dim)" }}
            />
          </Link>
        </div>
      )}

      <div className="h-16" />
    </div>
  );
}
