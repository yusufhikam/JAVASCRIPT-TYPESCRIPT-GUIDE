"use client";

import { NAV_ITEMS, NAV_GROUPS } from "@/lib/constants";
import { ALL_SECTIONS } from "@/data";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle } from "lucide-react";
import useGuideStore from "@/store/useGuideStore";

export function Sidebar() {
  const { activeSection, sidebarOpen, setActiveSection, completedExercises } =
    useGuideStore();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  // Count completed exercises per section
  const completedBySection = ALL_SECTIONS.reduce<Record<string, number>>(
    (acc, section) => {
      acc[section.id] = section.exercises.filter((ex) =>
        completedExercises.includes(ex.id),
      ).length;
      return acc;
    },
    {},
  );

  if (!sidebarOpen) return null;

  return (
    <aside
      className="sticky top-0 h-screen flex-shrink-0 flex flex-col border-r overflow-hidden"
      style={{
        width: "var(--sidebar-w)",
        minWidth: "var(--sidebar-w)",
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border)",
      }}
    >
      {/* Brand */}
      <div
        className="px-5 py-5 border-b flex-shrink-0"
        style={{ borderColor: "var(--border)" }}
      >
        <h1
          className="font-display text-2xl leading-none tracking-wide"
          style={{ color: "var(--text-primary)" }}
        >
          JS/<span style={{ color: "var(--red)" }}>TS</span>
        </h1>
        <p
          className="text-[10px] uppercase tracking-widest mt-1.5 font-medium"
          style={{ color: "var(--text-dim)" }}
        >
          Yuka&apos;s Dev Notes
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((i) => i.group === group);
          return (
            <div key={group} className="mb-4">
              {/* Group label */}
              <p
                className="px-5 py-1.5 text-[10px] uppercase tracking-widest font-medium"
                style={{ color: "var(--text-dim)" }}
              >
                {group}
              </p>

              {/* Nav items */}
              {items.map((item) => {
                const isActive = activeSection === item.id;
                const sectionData = ALL_SECTIONS.find((s) => s.id === item.id);
                const totalEx = sectionData?.exercises.length ?? 0;
                const completedEx = completedBySection[item.id] ?? 0;
                const allDone = totalEx > 0 && completedEx === totalEx;

                return (
                  <div key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "w-full flex items-center gap-2.5 px-5 py-2",
                        "text-left text-[13px] transition-all duration-150",
                        "border-l-2",
                        isActive
                          ? "border-l-red-500 bg-brand-dim"
                          : "border-l-transparent hover:border-l-border-strong",
                      )}
                      style={{
                        color: isActive
                          ? "var(--text-primary)"
                          : "var(--text-muted)",
                        backgroundColor: isActive
                          ? "var(--red-dim)"
                          : "transparent",
                        borderLeftColor: isActive
                          ? "var(--red)"
                          : "transparent",
                      }}
                    >
                      <span className="text-[14px]">{item.icon}</span>
                      <span className="flex-1 font-light">{item.label}</span>

                      {/* Exercise completion indicator */}
                      {totalEx > 0 && (
                        <span
                          className="text-[10px] font-mono flex items-center gap-1"
                          style={{
                            color: allDone ? "#7ec8a0" : "var(--text-dim)",
                          }}
                        >
                          {allDone ? (
                            <CheckCircle2 size={11} />
                          ) : (
                            <Circle size={11} />
                          )}
                          {completedEx}/{totalEx}
                        </span>
                      )}
                    </button>

                    {/* Subsections — only show if active */}
                    {/* {isActive && item.group && (
                      <div className="pl-10 pb-1">
                        {item.subsections.map((sub) => (
                          <button
                            key={sub.id}
                            onClick={() => scrollToSection(sub.id)}
                            className="block w-full text-left py-1 text-[12px] transition-colors"
                            style={{ color: "var(--text-muted)" }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.color =
                                "var(--text-secondary)")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color =
                                "var(--text-muted)")
                            }
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )} */}
                  </div>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-5 py-3 border-t flex-shrink-0"
        style={{ borderColor: "var(--border)" }}
      >
        <p
          className="text-[10px] font-mono"
          style={{ color: "var(--text-dim)" }}
        >
          {ALL_SECTIONS.reduce((a, s) => a + s.content.length, 0)} materi •{" "}
          {ALL_SECTIONS.reduce((a, s) => a + s.exercises.length, 0)} soal
        </p>
      </div>
    </aside>
  );
}
