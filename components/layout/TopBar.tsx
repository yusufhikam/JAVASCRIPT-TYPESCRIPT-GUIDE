"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NAV_ITEMS } from "@/lib/constants";
import { useEffect, useEffectEvent, useState } from "react";
import ToggleThemeButton from "../shared/ToggleTheme";

export default function TopBar() {
  const [isMounted, setIsMounted] = useState(false);
  const params = useParams();
  const activeSectionId = (params?.sectionId as string) ?? "looping";

  const currentIdx = NAV_ITEMS.findIndex((n) => n.id === activeSectionId);
  const prev = currentIdx > 0 ? NAV_ITEMS[currentIdx - 1] : null;
  const next =
    currentIdx < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIdx + 1] : null;
  const current = NAV_ITEMS[currentIdx];

  const handleSetIsMounted = useEffectEvent(setIsMounted);

  useEffect(() => handleSetIsMounted(true), []);

  if (!isMounted) {
    return null;
  }

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 h-12 border-b flex-shrink-0"
      style={{
        backgroundColor: "var(--bg-elevated)",
        borderColor: "var(--border)",
      }}
    >
      {/* Left: trigger + breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger style={{ color: "var(--text-muted)" }} />

        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className="text-[11px] hidden sm:block"
            style={{ color: "var(--text-dim)" }}
          >
            JS/TS
          </span>
          <span
            className="text-[11px] hidden sm:block"
            style={{ color: "var(--text-dim)" }}
          >
            /
          </span>
          {current && (
            <span
              className="text-[12px] font-medium truncate flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="hidden sm:inline">{current.icon}</span>
              {current.label}
            </span>
          )}
        </div>
      </div>

      {/* Center: prev / next */}
      <div className="flex items-center gap-1.5">
        {prev ? (
          <Link
            href={`/section/${prev.id}`}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[11px] border transition-all"
            style={{
              backgroundColor: "var(--bg-tertiary)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-primary)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border-strong)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-muted)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
            }}
          >
            <ChevronLeft size={12} />
            <span className="hidden md:inline max-w-[100px] truncate">
              {prev.label}
            </span>
          </Link>
        ) : (
          <div className="w-8" />
        )}

        {next ? (
          <Link
            href={`/section/${next.id}`}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[11px] border transition-all"
            style={{
              backgroundColor: "var(--bg-tertiary)",
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-primary)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border-strong)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color =
                "var(--text-muted)";
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
            }}
          >
            <span className="hidden md:inline max-w-[100px] truncate">
              {next.label}
            </span>
            <ChevronRight size={12} />
          </Link>
        ) : (
          <div className="w-8" />
        )}
      </div>

      {/* Right: theme toggle */}
      <ToggleThemeButton />
    </header>
  );
}
