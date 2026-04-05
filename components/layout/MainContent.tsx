"use client";

import { ALL_SECTIONS } from "@/data";
import { SectionBlock } from "../sections/SectionBlock";
import { QuickDecisionSection } from "../sections/QuickDecisionSection";
import { useEffect } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_IDS = ALL_SECTIONS.map((s) => s.id);

export default function MainContent() {
  useActiveSection(SECTION_IDS);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="flex-1 min-w-0">
      {/* Page Header */}
      <div
        className="px-8 pt-10 pb-8 border-b"
        style={{
          background:
            "linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-base) 100%)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="inline-block text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 border mb-4"
          style={{
            color: "var(--red)",
            backgroundColor: "var(--red-dim)",
            borderColor: "var(--red-border)",
          }}
        >
          Dev Reference
        </span>
        <h1
          className="font-display text-5xl leading-none tracking-wide mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          JavaScript &amp; TypeScript
          <br />
          <span style={{ color: "var(--red)" }}>Complete</span> Guide
        </h1>
        <p
          className="text-sm max-w-xl leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Dari looping sampai destructuring — semua yang kamu butuhkan untuk
          translate logic ke syntax, lengkap dengan soal latihan dan solusi best
          practice.
        </p>
      </div>

      {/* Sections */}
      <div className="max-w-4xl">
        {ALL_SECTIONS.map((section) => (
          <SectionBlock key={section.id} section={section} />
        ))}
        <QuickDecisionSection />
      </div>
    </main>
  );
}
