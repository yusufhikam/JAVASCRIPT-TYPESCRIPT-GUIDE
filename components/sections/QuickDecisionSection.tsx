import { Map } from "lucide-react";

type Row = {
  question: string;
  approach: string;
  method: string;
};

const ROWS: Row[] = [
  { question: "Ubah setiap item jadi bentuk lain?", approach: "Transform", method: "map()" },
  { question: "Ambil item yang memenuhi kondisi?", approach: "Saring", method: "filter()" },
  { question: "Hasilkan satu nilai dari semua item?", approach: "Akumulasi", method: "reduce()" },
  { question: "Cari satu item spesifik?", approach: "Pencarian", method: "find()" },
  { question: "Ada satu item yang cocok? (boolean)", approach: "Cek eksistensi", method: "some()" },
  { question: "Semua item cocok kondisi? (boolean)", approach: "Cek universal", method: "every()" },
  { question: "Jalankan efek samping per item?", approach: "Side effect", method: "forEach()" },
  { question: "Butuh index, break, atau step custom?", approach: "Kontrol manual", method: "for" },
  { question: "Loop sampai kondisi selesai?", approach: "Kondisi", method: "while" },
  { question: "Flatten array nested + transform?", approach: "Map + flatten", method: "flatMap()" },
  { question: "Hapus duplikat dari array primitif?", approach: "Unique", method: "[...new Set(arr)]" },
  { question: "Copy array tanpa mutate?", approach: "Immutable copy", method: "[...arr] / slice()" },
  { question: "Merge dua object?", approach: "Spread merge", method: "{...a, ...b}" },
  { question: "Update satu field object (immutable)?", approach: "Spread update", method: "{...obj, field: val}" },
  { question: "Cari max/min dari array?", approach: "Math", method: "Math.max(...arr)" },
  { question: "Cari object dengan nilai max/min?", approach: "Reduce compare", method: "reduce()" },
  { question: "Group items berdasarkan field?", approach: "Group by", method: "reduce() ke Record" },
  { question: "Transform object → sama tapi beda value?", approach: "Object transform", method: "entries + map + fromEntries" },
  { question: "Hapus field dari object?", approach: "Omit (rest)", method: "const {field, ...rest} = obj" },
];

export function QuickDecisionSection() {
  return (
    <section
      id="quick-decision"
      className="px-8 py-10 scroll-mt-12"
    >
      {/* Header */}
      <div
        className="flex items-center gap-4 mb-6 pb-5 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-display text-5xl leading-none select-none"
          style={{ color: "var(--red)", opacity: 0.5 }}
        >
          09
        </span>
        <div>
          <h2
            className="font-display text-3xl leading-none tracking-wide"
            style={{ color: "var(--text-primary)" }}
          >
            Quick Decision Guide
          </h2>
          <p
            className="text-[13px] mt-1.5 leading-relaxed max-w-lg"
            style={{ color: "var(--text-muted)" }}
          >
            Flowchart singkat: saat nulis kode, mau pakai apa? Bookmark ini
            sebagai referensi cepat.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="rounded border overflow-hidden" style={{ borderColor: "var(--border)" }}>
        {/* Table header */}
        <div
          className="grid grid-cols-[1fr_auto_auto] gap-px"
          style={{ backgroundColor: "var(--border)" }}
        >
          {["Pertanyaan", "Approach", "Method / Pattern"].map((h) => (
            <div
              key={h}
              className="px-4 py-2.5 text-[10px] uppercase tracking-widest font-medium"
              style={{
                backgroundColor: "var(--bg-tertiary)",
                color: "var(--text-dim)",
              }}
            >
              {h}
            </div>
          ))}
        </div>

        {/* Table rows */}
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {ROWS.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_auto_auto] gap-px group"
              style={{ backgroundColor: "var(--border)" }}
            >
              {/* Question */}
              <div
                className="px-4 py-3 text-[13px] transition-colors"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  color: "var(--text-secondary)",
                }}
              >
                {row.question}
              </div>

              {/* Approach */}
              <div
                className="px-4 py-3 text-[11px] whitespace-nowrap"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  color: "var(--text-muted)",
                }}
              >
                {row.approach}
              </div>

              {/* Method */}
              <div
                className="px-4 py-3 whitespace-nowrap"
                style={{ backgroundColor: "var(--bg-secondary)" }}
              >
                <code
                  className="text-[11px] font-mono px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: "var(--bg-tertiary)",
                    color: "#e8b96a",
                    border: "1px solid var(--border)",
                  }}
                >
                  {row.method}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div
        className="mt-6 flex items-start gap-2.5 p-4 rounded border-l-2"
        style={{
          backgroundColor: "var(--red-dim)",
          borderLeftColor: "var(--red)",
          borderColor: "var(--border)",
        }}
      >
        <Map size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
        <p className="text-[12px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-primary)" }}>Ingat:</strong> Jangan
          optimize prematurely. Pilih method yang paling readable dulu. Kalau ada
          performance issue, baru profile dan optimize. Kode yang mudah dibaca
          oleh team-mu adalah prioritas pertama.
        </p>
      </div>
    </section>
  );
}
