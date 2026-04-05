"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NAV_ITEMS, NAV_GROUPS } from "@/lib/constants";
import { ALL_SECTIONS } from "@/data";
import useGuideStore from "@/store/useGuideStore";

export function AppSidebar() {
  const params = useParams();
  const activeSectionId = (params?.sectionId as string) ?? "looping";
  const { completedExercises } = useGuideStore();

  const completedBySection = ALL_SECTIONS.reduce<Record<string, number>>(
    (acc, section) => {
      acc[section.id] = section.exercises.filter((ex) =>
        completedExercises.includes(ex.id),
      ).length;
      return acc;
    },
    {},
  );

  const totalExercises = ALL_SECTIONS.reduce(
    (a, s) => a + s.exercises.length,
    0,
  );
  const completedCount = completedExercises.length;
  const progressPct =
    totalExercises > 0
      ? Math.round((completedCount / totalExercises) * 100)
      : 0;

  return (
    <Sidebar>
      {/* ── Brand ── */}
      <SidebarHeader>
        <Link href="/section/looping" className="block group">
          <h1 className="font-display text-[22px] leading-none tracking-wide ">
            <span className="text-yellow-500">JS </span>/
            <span className="text-sky-500"> TS</span>
          </h1>
          <p
            className="text-[10px] uppercase tracking-[0.14em] mt-1.5 font-medium"
            style={{ color: "var(--text-dim)" }}
          >
            Yuka&apos;s Dev Notes
          </p>
        </Link>

        {/* Progress */}
        <div className="mt-5">
          <div className="flex justify-between items-center mb-2">
            <span
              className="text-[10px] font-mono"
              style={{ color: "var(--text-dim)" }}
            >
              {completedCount}/{totalExercises} soal
            </span>
            <span
              className="text-[10px] font-mono tabular-nums font-medium"
              style={{
                color: completedCount > 0 ? "var(--red)" : "var(--text-dim)",
              }}
            >
              {progressPct}%
            </span>
          </div>
          <div
            className="h-[3px] rounded-full overflow-hidden"
            style={{ backgroundColor: "var(--bg-tertiary)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${progressPct}%`,
                backgroundColor: "var(--red)",
              }}
            />
          </div>
        </div>
      </SidebarHeader>

      {/* ── Navigation ── */}
      <SidebarContent>
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((i) => i.group === group);
          return (
            <SidebarGroup key={group}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => {
                    const isActive = activeSectionId === item.id;
                    const section = ALL_SECTIONS.find((s) => s.id === item.id);
                    const totalEx = section?.exercises.length ?? 0;
                    const completedEx = completedBySection[item.id] ?? 0;
                    const allDone = totalEx > 0 && completedEx === totalEx;

                    const isCheatSheet = item.id === "cheat-sheet";

                    return (
                      <SidebarMenuItem key={item.id}>
                        <Link
                          href={`/section/${isCheatSheet ? "cheat-sheet" : item.id}`}
                          className="w-full flex items-center gap-2.5 px-5 py-[7px] text-[12.5px] font-light border-l-[2px] transition-all duration-150"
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
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              (e.currentTarget as HTMLElement).style.color =
                                "var(--text-secondary)";
                              (
                                e.currentTarget as HTMLElement
                              ).style.borderLeftColor = "var(--border-strong)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) {
                              (e.currentTarget as HTMLElement).style.color =
                                "var(--text-muted)";
                              (
                                e.currentTarget as HTMLElement
                              ).style.borderLeftColor = "transparent";
                            }
                          }}
                        >
                          <span className="text-sm leading-none">
                            {item.icon}
                          </span>
                          <span className="flex-1 leading-tight">
                            {item.label}
                          </span>

                          {totalEx > 0 && (
                            <span
                              className="text-[10px] font-mono flex items-center gap-1 flex-shrink-0"
                              style={{
                                color: allDone ? "#7ec8a0" : "var(--text-dim)",
                              }}
                            >
                              {allDone ? (
                                <CheckCircle2 size={10} />
                              ) : (
                                <Circle size={10} />
                              )}
                              <span className="tabular-nums">
                                {completedEx}/{totalEx}
                              </span>
                            </span>
                          )}
                        </Link>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      {/* ── Footer ── */}
      <SidebarFooter>
        <p
          className="text-[10px] font-mono leading-relaxed"
          style={{ color: "var(--text-dim)" }}
        >
          {ALL_SECTIONS.reduce((a, s) => a + s.content.length, 0)} materi ·{" "}
          {totalExercises} soal latihan
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
