import {
  ARRAY_METHODS_RETURNS,
  COMMON_MISTAKES,
  LOOP_DECISION_TREE,
} from "@/data/cheatSheet";
import { cn } from "@/lib/utils";
import { CircleAlert } from "lucide-react";

export default function CheatSheetPage() {
  return (
    <main className="p-5">
      {/* HEADER */}
      <div
        className="flex items-start gap-5 mb-10 pb-7 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-display text-7xl leading-none select-none flex-shrink-0 mt-1"
          style={{ color: "var(--red)", opacity: 0.35 }}
        >
          {String(8).padStart(2, "0")}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1
              className="font-display text-4xl leading-none tracking-wide"
              style={{ color: "var(--text-primary)" }}
            >
              Cheat Sheet
            </h1>
          </div>

          <p
            className="text-[14px] leading-relaxed mb-4"
            style={{ color: "var(--text-muted)", maxWidth: "620px" }}
          >
            Ini adalah referensi cepat yang dapat dilihat kapan saja saat lupa
            method mana yang harus dipakai.
          </p>
        </div>
      </div>

      <div className="dark:bg-zinc-800 bg-white p-5 rounded-sm border">
        <h3 className="font-bold text-lg">🔄️ Loop Decision Tree</h3>

        <div className="mt-5 space-y-5 px-5">
          {LOOP_DECISION_TREE.map((item, idx) => (
            <div
              className="flex items-center justify-between gap-5 bg-gray-100  px-4 py-2 rounded-[4px] dark:bg-transparent"
              key={idx}
            >
              <h5 className="text-xs font-medium inline-flex items-center gap-2">
                <span className="opacity-100 text-lg">{item.emoji}</span>
                <span className="dark:opacity-40">{item.title}</span>
              </h5>
              <p className="font-mono py-1 px-3 rounded-[4px] text-xs bg-red-500/35 dark:text-white text-red-700">
                {item.code}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="dark:bg-zinc-800 bg-white p-5 rounded-sm border mt-10">
        <h3 className="font-bold text-lg">🚀 Array Method Returns</h3>

        <table className="table-auto w-full mt-10">
          <thead className="border-b-2 ">
            <tr className="text-left">
              <th className="py-2 px-4">Method</th>
              <th className="py-2 px-4">Returns</th>
              <th className="py-2 px-4">Mutates?</th>
            </tr>
          </thead>
          <tbody>
            {ARRAY_METHODS_RETURNS.map((item, idx) => (
              <tr key={idx} className="text-sm">
                <td className="border-b w-1/3 px-4 py-4 text-sky-500 dark:text-sky-400 font-mono">
                  {item.method}
                </td>
                <td className="border-b px-4 py-4 dark:opacity-70">
                  {item.return}
                </td>
                <td className={cn("border-b px-4 py-4")}>
                  <span
                    className={cn(
                      "px-2 py-1 rounded font-semibold text-xs",
                      item.mutates === "Immutable"
                        ? "bg-emerald-500/50 text-emerald-600 dark:text-emerald-400 dark:bg-emerald-500/30"
                        : "bg-yellow-500/50 dark:bg-orange-500/30 text-yellow-700 dark:text-yellow-400",
                    )}
                  >
                    {item.mutates}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="dark:bg-zinc-800 bg-white p-5 rounded-sm border mt-10">
        <h3 className="font-bold text-lg">🚨 Common Mistakes</h3>

        <div className="space-y-5 mt-5 px-2.5">
          {COMMON_MISTAKES.map((item, idx) => (
            <div
              className="border-red-500/50 dark:border-red-800 flex gap-4 border p-3 dark:bg-red-900/10 bg-red-300/20 rounded-sm"
              key={idx}
            >
              <CircleAlert color="red" />

              <div className="font-semibold text-sm space-y-3">
                <p className="text-red-700 dark:text-red-400">
                  ❌ {item.mistake}
                </p>
                <p className="text-emerald-700 dark:text-emerald-400">
                  ✅ {item.correction}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
