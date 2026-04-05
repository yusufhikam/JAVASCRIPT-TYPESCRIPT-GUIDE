"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ToggleThemeButton() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={setTheme.bind(null, theme === "dark" ? "light" : "dark")}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[12px] font-medium border transition-all flex-shrink-0"
      style={{
        backgroundColor: "var(--bg-tertiary)",
        borderColor: "var(--border)",
        color: "var(--text-secondary)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "var(--border-strong)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
      }}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
      <span className="hidden sm:inline">
        {theme === "dark" ? "Light" : "Dark"}
      </span>
    </button>
  );
}
