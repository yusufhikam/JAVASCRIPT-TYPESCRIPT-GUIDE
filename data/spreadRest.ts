import { SectionData } from "@/types";

const data: SectionData = {
  id: "spread-rest",
  sectionNumber: 6,
  category: "javascript",
  title: "Spread & Rest Operator",
  description:
    "Keduanya menggunakan '...' (tiga titik) tapi tujuannya berlawanan: Spread = menyebar/expand, Rest = mengumpulkan. Memahami perbedaan konteksnya adalah kunci.",

  content: [
    {
      id: "spread-array-obj",
      title: "Spread — Menyebarkan",
      description:
        "Spread digunakan saat mau 'meledakkan' array/object menjadi elemen individual. Sangat berguna untuk copy immutable, merge, dan passing args ke function.",
      examples: [
        {
          label: "Spread pada array",
          code: `// ─── Copy array (BUKAN reference) ────────────────────────
const original = [1, 2, 3];
const copy = [...original]; // buat copy baru
copy.push(4);
console.log(original); // [1, 2, 3] ← tidak terpengaruh!
console.log(copy);     // [1, 2, 3, 4]

// ─── Merge dua array ──────────────────────────────────────
const a = [1, 2, 3];
const b = [4, 5, 6];
const merged = [...a, ...b]; // [1, 2, 3, 4, 5, 6]

// Bisa sisipkan di posisi manapun:
const withMiddle = [...a, 99, 100, ...b]; // [1, 2, 3, 99, 100, 4, 5, 6]

// ─── Spread ke function arguments ─────────────────────────
const nums = [5, 1, 9, 3, 7];
Math.max(...nums); // 9 — spread sebagai args
Math.min(...nums); // 1

// Tanpa spread harus:
Math.max.apply(null, nums); // cara lama, tidak perlu lagi`,
        },
        {
          label: "Spread pada object",
          code: `// ─── Copy object ─────────────────────────────────────────
const user = { name: "Yuka", age: 24 };
const userCopy = { ...user }; // shallow copy

// ─── Merge objects ────────────────────────────────────────
const defaults = { theme: "dark", lang: "id", notifications: true };
const overrides = { lang: "en", notifications: false };
const merged = { ...defaults, ...overrides };
// { theme: "dark", lang: "en", notifications: false }
// URUTAN PENTING: yang di kanan override yang di kiri

// ─── Tambah/override field ────────────────────────────────
const updatedUser = { ...user, age: 25, city: "Semarang" };
// { name: "Yuka", age: 25, city: "Semarang" }

// ─── Immutable update nested object (penting di React!) ───
type State = {
  user: { name: string; age: number };
  settings: { theme: string };
};
const state: State = {
  user: { name: "Yuka", age: 24 },
  settings: { theme: "dark" },
};
// Update hanya user.age, segalanya lain tidak berubah:
const newState = {
  ...state,
  user: { ...state.user, age: 25 }, // spread nested!
};`,
        },
      ],
      callout: {
        type: "warn",
        title: "Spread hanya shallow copy!",
        content:
          "Spread membuat salinan satu level saja. Object atau array yang nested masih di-share reference-nya. Untuk deep copy, gunakan structuredClone() (modern) atau JSON.parse(JSON.stringify(obj)) (legacy).",
      },
    },
    {
      id: "rest-params",
      title: "Rest — Mengumpulkan",
      description:
        "Rest mengumpulkan 'sisa' arguments atau elemen ke dalam satu variabel array. Selalu di posisi terakhir.",
      examples: [
        {
          label: "Rest di function parameter dan destructuring",
          code: `// ─── Rest di function parameters ─────────────────────────
// Menerima jumlah argument yang tidak terbatas
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}
sum(1, 2, 3);          // 6
sum(10, 20, 30, 40);   // 100
sum();                  // 0

// Mix: arg fixed + rest
function log(level: string, ...messages: string[]): void {
  console.log(\`[\${level}]\`, messages.join(" "));
}
log("INFO", "Server", "started", "on", "port", "3000");
// [INFO] Server started on port 3000

// ─── Rest di array destructuring ─────────────────────────
const [first, second, ...rest] = [1, 2, 3, 4, 5];
// first = 1, second = 2, rest = [3, 4, 5]

const [head, ...tail] = ["a", "b", "c", "d"];
// head = "a", tail = ["b", "c", "d"]

// ─── Rest di object destructuring ────────────────────────
const { name, age, ...metadata } = {
  name: "Yuka",
  age: 24,
  city: "Semarang",
  role: "dev",
  joinDate: "2024",
};
// name = "Yuka", age = 24
// metadata = { city: "Semarang", role: "dev", joinDate: "2024" }

// Use case: pisahkan props yang di-forward vs yang digunakan
function Component({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={\`custom \${className}\`} {...props}>{children}</div>;
  // {...props} spread semua attribute lain (onClick, id, aria-*, dll)
}`,
        },
      ],
    },
  ],

  exercises: [
    {
      id: "spread-ex-1",
      number: 1,
      title: "Immutable State Update untuk React",
      difficulty: "beginner",
      description:
        "Simulasikan update state di React tanpa mutate. Diberikan state dan action, hasilkan state baru yang correct menggunakan spread.\n\nIni adalah pola yang WAJIB dikuasai sebelum bekerja dengan React atau Redux.",
      starterCode: `type AppState = {
  user: {
    name: string;
    age: number;
    preferences: {
      theme: "dark" | "light";
      notifications: boolean;
    };
  };
  cart: { id: number; name: string; qty: number }[];
  isLoading: boolean;
};

const state: AppState = {
  user: {
    name: "Yuka",
    age: 24,
    preferences: { theme: "dark", notifications: true },
  },
  cart: [
    { id: 1, name: "Kaos", qty: 2 },
    { id: 2, name: "Topi", qty: 1 },
  ],
  isLoading: false,
};

// 1. Update user.age menjadi 25
const state1 = /* tuliskan */;

// 2. Toggle theme (dark → light)
const state2 = /* tuliskan */;

// 3. Update qty item id=1 di cart menjadi 3
const state3 = /* tuliskan */;

// 4. Set isLoading menjadi true
const state4 = /* tuliskan */;`,
      solution: {
        code: `type AppState = {
  user: {
    name: string;
    age: number;
    preferences: {
      theme: "dark" | "light";
      notifications: boolean;
    };
  };
  cart: { id: number; name: string; qty: number }[];
  isLoading: boolean;
};

const state: AppState = {
  user: {
    name: "Yuka",
    age: 24,
    preferences: { theme: "dark", notifications: true },
  },
  cart: [
    { id: 1, name: "Kaos", qty: 2 },
    { id: 2, name: "Topi", qty: 1 },
  ],
  isLoading: false,
};

// 1. Update user.age (nested spread)
const state1: AppState = {
  ...state,
  user: { ...state.user, age: 25 },
};

// 2. Toggle theme (double nested spread)
const state2: AppState = {
  ...state,
  user: {
    ...state.user,
    preferences: {
      ...state.user.preferences,
      theme: state.user.preferences.theme === "dark" ? "light" : "dark",
    },
  },
};

// 3. Update specific array item (map + spread)
const state3: AppState = {
  ...state,
  cart: state.cart.map((item) =>
    item.id === 1 ? { ...item, qty: 3 } : item
  ),
};

// 4. Simple top-level update
const state4: AppState = { ...state, isLoading: true };`,
        explanation:
          "Nested immutable update membutuhkan spread di setiap level. Ini memang verbose untuk nesting dalam, itulah mengapa library seperti Immer (dipakai React Query, Redux Toolkit) ada — untuk menyederhanakan nested immutable updates dengan syntax yang terasa mutable.",
        bestPractices: [
          "Selalu spread dari luar ke dalam: {...state, user: {...state.user, preferences: {...state.user.preferences, theme: ...}}}",
          "Untuk update item spesifik dalam array: cart.map(item => item.id === id ? {...item, ...changes} : item)",
          "Jika nesting terlalu dalam (> 3 level), pertimbangkan restrukturisasi state atau gunakan Immer",
          "Verifikasi dengan === bahwa object lain tidak berubah reference (shouldComponentUpdate / React.memo)",
        ],
      },
    },
    {
      id: "spread-ex-2",
      number: 2,
      title: "Fungsi Logger dengan Rest Parameters",
      difficulty: "beginner",
      description:
        "Buat fungsi `createLogger(prefix: string)` yang return sebuah logger object dengan method `info`, `warn`, dan `error`. Setiap method menerima jumlah argument tidak terbatas.\n\nFormat output: `[PREFIX][LEVEL] message1 message2 ...`\nContoh: `[APP][INFO] Server started on port 3000`",
      starterCode: `function createLogger(prefix: string) {
  // return object dengan method info, warn, error
  // setiap method pakai rest parameter
}

const logger = createLogger("APP");
logger.info("Server started on port", 3000);
// [APP][INFO] Server started on port 3000

logger.warn("Memory usage high:", "85%");
// [APP][WARN] Memory usage high: 85%

logger.error("Unhandled exception:", new Error("oops").message);
// [APP][ERROR] Unhandled exception: oops`,
      solution: {
        code: `function createLogger(prefix: string) {
  const formatPrefix = (level: string) => \`[\${prefix}][\${level}]\`;

  return {
    info: (...messages: unknown[]): void => {
      console.log(formatPrefix("INFO"), ...messages);
    },
    warn: (...messages: unknown[]): void => {
      console.warn(formatPrefix("WARN"), ...messages);
    },
    error: (...messages: unknown[]): void => {
      console.error(formatPrefix("ERROR"), ...messages);
    },
  };
}

const logger = createLogger("APP");
logger.info("Server started on port", 3000);
// [APP][INFO] Server started on port 3000

logger.warn("Memory usage high:", "85%");
// [APP][WARN] Memory usage high: 85%

// Type-safe dengan generics (advanced):
function createTypedLogger(prefix: string) {
  const log = (level: string, ...messages: unknown[]): void => {
    const timestamp = new Date().toISOString();
    console.log(\`\${timestamp} [\${prefix}][\${level}]\`, ...messages);
  };
  return {
    info:  (...msgs: unknown[]) => log("INFO", ...msgs),
    warn:  (...msgs: unknown[]) => log("WARN", ...msgs),
    error: (...msgs: unknown[]) => log("ERROR", ...msgs),
  };
}`,
        explanation:
          "...messages sebagai rest parameter mengumpulkan semua argument ke dalam array. Kemudian ...messages sebagai spread saat memanggil console.log menyebarkan array itu kembali sebagai individual arguments — sehingga console.log menampilkannya secara natural (bukan sebagai array).",
        bestPractices: [
          "unknown[] lebih type-safe dari any[] untuk rest params yang menerima semua tipe",
          "Re-spread rest params ke console.log (...messages) agar output natural, bukan array",
          "Factory function pattern (createLogger) menggunakan closure untuk share prefix",
          "DRY: buat private helper (log) yang dipakai semua methods daripada repeat logic",
        ],
      },
    },
    {
      id: "spread-ex-3",
      number: 3,
      title: "Merge Array Unik dari Multiple Sources",
      difficulty: "intermediate",
      description:
        "Buat fungsi `mergeUnique<T>(...arrays: T[][]): T[]` yang menggabungkan multiple arrays dan menghapus duplikat. Juga buat versi yang menerima custom equality check untuk object arrays.",
      starterCode: `// Merge primitive arrays (hapus duplikat)
function mergeUnique<T>(...arrays: T[][]): T[] {
  // tuliskan solusimu
}

console.log(mergeUnique([1, 2, 3], [2, 3, 4], [3, 4, 5]));
// [1, 2, 3, 4, 5]

// Merge object arrays by field
function mergeUniqueBy<T>(
  keyFn: (item: T) => unknown,
  ...arrays: T[][]
): T[] {
  // tuliskan solusimu
}

const arr1 = [{ id: 1, name: "Yuka" }, { id: 2, name: "Rin" }];
const arr2 = [{ id: 2, name: "Rin" }, { id: 3, name: "Hana" }];
console.log(mergeUniqueBy((u) => u.id, arr1, arr2));
// [{ id: 1 }, { id: 2 }, { id: 3 }]`,
      solution: {
        code: `// Untuk primitif: spread semua arrays → Set (hapus duplikat)
function mergeUnique<T>(...arrays: T[][]): T[] {
  return [...new Set(arrays.flat())];
}

console.log(mergeUnique([1, 2, 3], [2, 3, 4], [3, 4, 5]));
// [1, 2, 3, 4, 5]

console.log(mergeUnique(["a", "b"], ["b", "c"], ["c", "d"]));
// ["a", "b", "c", "d"]

// Untuk objects: gunakan Map dengan custom key
function mergeUniqueBy<T>(
  keyFn: (item: T) => unknown,
  ...arrays: T[][]
): T[] {
  const map = new Map<unknown, T>();
  arrays.flat().forEach((item) => {
    const key = keyFn(item);
    if (!map.has(key)) {
      map.set(key, item);
    }
  });
  return [...map.values()];
}

const arr1 = [{ id: 1, name: "Yuka" }, { id: 2, name: "Rin" }];
const arr2 = [{ id: 2, name: "Rin Updated" }, { id: 3, name: "Hana" }];
console.log(mergeUniqueBy((u) => u.id, arr1, arr2));
// [{ id: 1, name: "Yuka" }, { id: 2, name: "Rin" }, { id: 3, name: "Hana" }]
// id: 2 dari arr2 di-skip karena sudah ada dari arr1`,
        explanation:
          "...arrays sebagai rest parameter menerima N arrays. arrays.flat() meratakan array of arrays jadi satu array. Set untuk deduplicate primitif. Untuk object, Map dengan custom key lebih reliable karena object equality di JS menggunakan reference bukan value.",
        bestPractices: [
          "arrays.flat() setelah rest param lebih clean dari manual concat atau reduce",
          "Set untuk primitif, Map dengan keyFn untuk objects — pilih yang tepat",
          "first-wins strategy: if (!map.has(key)) berarti data dari array pertama yang dipertahankan",
          "Fungsi higher-order dengan keyFn: (item: T) => unknown adalah pattern yang sangat reusable",
        ],
      },
    },
  ],
};

export default data;
