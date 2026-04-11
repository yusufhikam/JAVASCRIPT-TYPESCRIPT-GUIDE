import { SectionData } from "@/types";

const data: SectionData = {
  id: "object-methods",
  sectionNumber: 4,
  category: "javascript",
  title: "Object Methods",
  description:
    "Object.keys(), values(), entries(), dan fromEntries() adalah tools utama untuk mengiterasi dan mentransformasi object. Kuasai keempatnya dan kamu bisa memanipulasi data dari API dengan mudah.",

  content: [
    {
      id: "object-iteration",
      title: "Keys, Values, Entries — Mengiterasi Object",
      description:
        "Tiga method ini mengubah object menjadi array sehingga kamu bisa menggunakan semua array methods (map, filter, reduce) pada object.",
      examples: [
        {
          label: "Object.keys, values, entries",
          code: `const user = { name: "Yuka", age: 24, city: "Semarang" };

// keys → array of property names
Object.keys(user);    // ["name", "age", "city"]

// values → array of property values
Object.values(user);  // ["Yuka", 24, "Semarang"]

// entries → array of [key, value] pairs
Object.entries(user); // [["name","Yuka"], ["age",24], ["city","Semarang"]]

// ─── Manfaat utama: iterasi object dengan array methods ───
// 1. Loop key-value dengan destructuring
Object.entries(user).forEach(([key, value]) => {
  console.log(\`\${key}: \${value}\`);
});

// 2. Filter hanya value yang string
const stringValues = Object.entries(user)
  .filter(([, val]) => typeof val === "string")
  .map(([key]) => key);
// ["name", "city"]

// 3. Transform semua values
const uppercased = Object.fromEntries(
  Object.entries(user).map(([k, v]) => [k, String(v).toUpperCase()])
);
// { name: "YUKA", age: "24", city: "SEMARANG" }`,
        },
      ],
    },
    {
      id: "object-merge",
      title: "Merge, Assign, dan fromEntries",
      description:
        "Object.assign() dan spread operator digunakan untuk merge objects. Object.fromEntries() adalah kebalikan dari entries() — mengubah array of pairs kembali ke object.",
      examples: [
        {
          label: "Object.assign vs spread vs fromEntries",
          code: `// Object.assign: merge ke target (mutates target!)
const defaults = { theme: "dark", lang: "id", fontSize: 14 };
const userPrefs = { lang: "en", fontSize: 16 };
const merged1 = Object.assign({}, defaults, userPrefs);
// { theme: "dark", lang: "en", fontSize: 16 }

// ✅ Spread lebih clean dan immutable (lebih disarankan):
const merged2 = { ...defaults, ...userPrefs };
// { theme: "dark", lang: "en", fontSize: 16 }
// userPrefs override defaults, defaults menjadi fallback

// Object.fromEntries: array of [key, val] → object
const pairs: [string, number][] = [["a", 1], ["b", 2], ["c", 3]];
Object.fromEntries(pairs); // { a: 1, b: 2, c: 3 }

// Power combo: Object.entries → map transform → Object.fromEntries
// Transform semua harga dengan diskon 20%:
const prices = { kaos: 150000, topi: 80000, celana: 300000 };
const discounted = Object.fromEntries(
  Object.entries(prices).map(([item, price]) => [item, price * 0.8])
);
// { kaos: 120000, topi: 64000, celana: 240000 }

// Hapus field tertentu dari object:
const { password, ...safeUser } = { name: "Yuka", email: "y@a.com", password: "secret" };
// safeUser = { name: "Yuka", email: "y@a.com" } — no password!`,
        },
      ],
      callout: {
        type: "tip",
        title: "Object.entries + map + Object.fromEntries = Transform Object",
        content:
          "Ini adalah trio paling powerful untuk transformasi object. Ingat polanya: entries() untuk buka, map/filter untuk modifikasi, fromEntries() untuk tutup kembali ke object.",
      },
    },
  ],

  exercises: [
    {
      id: "obj-ex-1",
      number: 1,
      title: "Config Merger dengan Priority",
      difficulty: "beginner",
      description:
        "Buat fungsi `mergeConfig<T>(defaults: T, overrides: Partial<T>): T` yang merge dua config object. `overrides` mengoverride `defaults`, tapi hanya untuk field yang nilainya tidak `null` atau `undefined`.",
      starterCode: `function mergeConfig<T extends object>(defaults: T, overrides: Partial<T>): T {
  // tuliskan solusimu
}

const defaultConfig = {
  theme: "dark",
  lang: "id",
  fontSize: 14,
  animations: true,
};

const userOverride = {
  lang: "en",
  fontSize: undefined, // tidak override karena undefined
  animations: false,
};

console.log(mergeConfig(defaultConfig, userOverride));
// { theme: "dark", lang: "en", fontSize: 14, animations: false }`,
      solution: {
        code: `function mergeConfig<T extends object>(defaults: T, overrides: Partial<T>): T {
  // Filter out undefined/null dari overrides, lalu merge
  const cleanOverrides = Object.fromEntries(
    Object.entries(overrides).filter(([, val]) => val !== undefined && val !== null)
  );
  return { ...defaults, ...cleanOverrides };
}

const defaultConfig = {
  theme: "dark",
  lang: "id",
  fontSize: 14,
  animations: true,
};

const userOverride = {
  lang: "en",
  fontSize: undefined,
  animations: false,
};

console.log(mergeConfig(defaultConfig, userOverride));
// { theme: "dark", lang: "en", fontSize: 14, animations: false }`,
        explanation:
          "Pola entries + filter + fromEntries digunakan untuk membersihkan object sebelum merge. val !== undefined && val !== null (atau val != null secara singkat) adalah cara idiomatic untuk cek keduanya sekaligus.",
        bestPractices: [
          "Generic <T extends object> membuat fungsi reusable untuk object type apapun",
          "val != null (double equals) shorthand untuk !== undefined && !== null",
          "Spread order matters: yang di kanan override yang di kiri",
          "Partial<T> adalah utility type TypeScript yang membuat semua field optional",
        ],
      },
    },
    {
      id: "obj-ex-2",
      number: 2,
      title: "Hapus Fields Secara Dinamis dari Object",
      difficulty: "intermediate",
      description:
        "Buat fungsi `omit<T, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>` yang menghapus field tertentu dari object secara immutable.\n\nIni adalah utility function yang sangat umum di codebase modern — mirip fungsi `omit` dari Lodash.",
      starterCode: `function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  // tuliskan solusimu
}

const user = {
  id: 1,
  name: "Yuka",
  email: "yuka@example.com",
  password: "hashed_password",
  token: "secret_token",
};

// Hapus password dan token sebelum send ke client
const safeUser = omit(user, ["password", "token"]);
console.log(safeUser); // { id: 1, name: "Yuka", email: "..." }`,
      solution: {
        code: `function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const keysSet = new Set(keys as string[]);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keysSet.has(key))
  ) as Omit<T, K>;
}

const user = {
  id: 1,
  name: "Yuka",
  email: "yuka@example.com",
  password: "hashed_password",
  token: "secret_token",
};

const safeUser = omit(user, ["password", "token"]);
console.log(safeUser); // { id: 1, name: "Yuka", email: "yuka@example.com" }

// Companion: pick (kebalikan omit)
function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  const keysSet = new Set(keys as string[]);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => keysSet.has(key))
  ) as Pick<T, K>;
}

const minimal = pick(user, ["id", "name"]);
console.log(minimal); // { id: 1, name: "Yuka" }`,
        explanation:
          "Menggunakan Set untuk lookup O(1) — lebih efisien dari keys.includes() yang O(n). Pola filter key yang tidak ada di Set lalu fromEntries adalah cara immutable untuk 'hapus field'. Implementasi companion pick() menunjukkan keduanya adalah dua sisi dari koin yang sama.",
        bestPractices: [
          "Gunakan Set untuk lookup — jauh lebih cepat dari Array.includes() untuk banyak keys",
          "Omit<T, K> dan Pick<T, K> adalah TypeScript built-in utility types yang penting dikenal",
          "Selalu immutable: jangan delete obj[key], tapi filter dan rebuild",
          "Buat companion pick() sekalian — mereka sering dibutuhkan bersama",
        ],
      },
    },
  ],
};

export default data;
