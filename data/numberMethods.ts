import { SectionData } from "@/types";

const data: SectionData = {
  id: "number-methods",
  sectionNumber: 8,
  category: "javascript",
  title: "Number & Math",
  description:
    "Number methods dan Math object adalah toolkit untuk manipulasi angka. Dari formatting Rupiah, rounding, sampai kalkulasi — semua ada di sini.",
  content: [
    {
      id: "number-conversion",
      title: "Konversi & Validasi",
      description: "Mengubah string ke number dan sebaliknya, serta validasi.",
      examples: [
        {
          label: "Number conversion dan checks",
          code: `// ─── String ke Number ────────────────────────────────────
Number("42");           // 42
Number("3.14");         // 3.14
Number("");             // 0  ← hati-hati!
Number("hello");        // NaN

parseInt("42px");       // 42 (stop di non-digit)
parseInt("0xFF", 16);   // 255 (hex)
parseFloat("3.14rem");  // 3.14

+"99";                  // 99 (unary + operator)
+"hello";               // NaN

// ─── Number ke String ────────────────────────────────────
(3.14159).toFixed(2);          // "3.14" (returns STRING!)
(1234567).toLocaleString("id-ID"); // "1.234.567"
(1000000).toLocaleString("id-ID", {
  style: "currency",
  currency: "IDR",
});                             // "Rp 1.000.000,00"
(255).toString(16);            // "ff" (hexadecimal)

// ─── Validasi ─────────────────────────────────────────────
isNaN("hello");          // true
isNaN(42);               // false
Number.isNaN("hello");   // false ← lebih strict!
Number.isNaN(NaN);       // true

Number.isFinite(1 / 0);  // false (Infinity)
Number.isInteger(3.0);   // true
Number.isInteger(3.5);   // false`,
        },
      ],
    },
    {
      id: "math-methods",
      title: "Math Object",
      description:
        "Built-in Math object menyediakan konstanta dan fungsi matematika.",
      examples: [
        {
          label: "Math methods yang sering dipakai",
          code: `// ─── Rounding ─────────────────────────────────────────────
Math.round(4.5);   // 5 (standard rounding)
Math.floor(4.9);   // 4 (selalu bulatkan ke bawah)
Math.ceil(4.1);    // 5 (selalu bulatkan ke atas)
Math.trunc(4.9);   // 4 (hapus desimal, tidak bulatkan)
Math.trunc(-4.9);  // -4 (berbeda dari floor untuk negatif!)

// Custom round ke N desimal:
const roundTo = (num: number, decimals: number) =>
  Math.round(num * 10 ** decimals) / 10 ** decimals;
roundTo(3.14159, 2); // 3.14

// ─── Min, Max, Abs ────────────────────────────────────────
Math.min(3, 1, 4, 1, 5);  // 1
Math.max(3, 1, 4, 1, 5);  // 5
Math.abs(-42);             // 42

// ─── Power & Root ─────────────────────────────────────────
Math.pow(2, 10);  // 1024
2 ** 10;          // 1024 (operator **)
Math.sqrt(16);    // 4
Math.cbrt(27);    // 3 (cube root)

// ─── Random ───────────────────────────────────────────────
Math.random();             // 0 <= x < 1
// Random integer [min, max] inclusive:
const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
randomInt(1, 6);   // dadu: 1-6
randomInt(0, 100); // persentase`,
        },
      ],
    },
  ],

  exercises: [
    {
      id: "num-ex-1",
      number: 1,
      title: "Format Rupiah yang Robust",
      difficulty: "beginner",
      description:
        'Buat fungsi `formatRupiah(amount: number, options?): string` yang memformat angka ke format Rupiah Indonesia dengan berbagai opsi.\n\nRequirements:\n- Format default: `"Rp 1.500.000"`\n- Dengan desimal: `"Rp 1.500.000,50"`\n- Singkat (abbreviated): `"Rp 1,5 jt"` untuk jutaan, `"Rp 150 rb"` untuk ribuan',
      starterCode: `type RupiahOptions = {
  showDecimals?: boolean;
  abbreviated?: boolean;
};

function formatRupiah(amount: number, options: RupiahOptions = {}): string {
  // tuliskan solusimu
}

console.log(formatRupiah(1500000));                         // "Rp 1.500.000"
console.log(formatRupiah(1500000.5, { showDecimals: true })); // "Rp 1.500.000,50"
console.log(formatRupiah(1500000, { abbreviated: true }));  // "Rp 1,5 jt"
console.log(formatRupiah(150000,  { abbreviated: true }));  // "Rp 150 rb"`,
      solution: {
        code: `type RupiahOptions = {
  showDecimals?: boolean;
  abbreviated?: boolean;
};

function formatRupiah(amount: number, options: RupiahOptions = {}): string {
  const { showDecimals = false, abbreviated = false } = options;

  if (abbreviated) {
    if (amount >= 1_000_000_000) {
      return \`Rp \${(amount / 1_000_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} M\`;
    }
    if (amount >= 1_000_000) {
      return \`Rp \${(amount / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt\`;
    }
    if (amount >= 1_000) {
      return \`Rp \${(amount / 1_000).toLocaleString("id-ID", { maximumFractionDigits: 0 })} rb\`;
    }
  }

  return amount.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });
}

console.log(formatRupiah(1500000));
// "Rp 1.500.000"
console.log(formatRupiah(1500000.5, { showDecimals: true }));
// "Rp 1.500.000,50"
console.log(formatRupiah(1500000, { abbreviated: true }));
// "Rp 1,5 jt"
console.log(formatRupiah(150000, { abbreviated: true }));
// "Rp 150 rb"
console.log(formatRupiah(2500000000, { abbreviated: true }));
// "Rp 2,5 M"`,
        explanation:
          "toLocaleString() dengan style: 'currency' adalah cara built-in yang paling robust untuk format mata uang. Untuk abbreviated, kita manually bagi dengan jutaan/ribuan dan tambahkan suffix. Numeric separators (1_000_000) membuat kode lebih readable.",
        bestPractices: [
          "Gunakan Intl.NumberFormat atau toLocaleString untuk formatting — lebih robust dari manual",
          "Numeric separators (1_000_000) untuk readability kode — tidak mempengaruhi runtime",
          "Destructure options dengan defaults di awal fungsi",
          "Handle semua magnitude: ribuan, jutaan, miliar — gunakan threshold yang jelas",
        ],
      },
    },
  ],
};

export default data;
