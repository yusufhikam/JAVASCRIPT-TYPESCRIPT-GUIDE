import type { SectionData } from "@/types";

const data: SectionData = {
  id: "destructuring",
  sectionNumber: 5,
  category: "javascript",
  title: "Destructuring",
  description:
    "Destructuring adalah syntax untuk 'unpack' nilai dari array atau object langsung ke variabel. Ini adalah fitur yang paling sering kamu gunakan di React — dari useState, props, API response, sampai custom hooks.",

  content: [
    {
      id: "object-destructure",
      title: "Object Destructuring",
      description:
        "Mengambil property dari object langsung ke variabel yang namanya sama. Bisa rename, beri default value, dan nested.",
      examples: [
        {
          label: "Object destructuring lengkap",
          code: `const user = {
  name: "Yuka",
  age: 24,
  address: {
    city: "Semarang",
    province: "Jawa Tengah",
  },
};

// ─── Basic ────────────────────────────────────────────────
// Tanpa destructuring (verbose):
const name1 = user.name;
const age1  = user.age;

// Dengan destructuring (clean):
const { name, age } = user;
// name = "Yuka", age = 24

// ─── Rename ───────────────────────────────────────────────
// Saat nama variable bentrok atau perlu nama lain:
const { name: userName, age: userAge } = user;
// userName = "Yuka", userAge = 24

// ─── Default Value ────────────────────────────────────────
// Jika property undefined, gunakan default
const { name: n, role = "guest" } = user;
// n = "Yuka", role = "guest" (karena user.role undefined)

// ─── Nested Destructuring ─────────────────────────────────
const { name: nm, address: { city } } = user;
// nm = "Yuka", city = "Semarang"

// ─── Rest dalam Object ────────────────────────────────────
const { name: uName, ...rest } = user;
// uName = "Yuka", rest = { age: 24, address: {...} }`,
        },
        {
          label: "Destructuring di function parameter (React pattern)",
          code: `// Paling sering dipakai di React component props
type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: "primary" | "ghost";
  disabled?: boolean;
};

// Tanpa destructuring:
function Button1(props: ButtonProps) {
  return <button onClick={props.onClick}>{props.label}</button>;
}

// Dengan destructuring di parameter — jauh lebih clean:
function Button({ label, onClick, variant = "primary", disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} className={variant} disabled={disabled}>
      {label}
    </button>
  );
}

// Custom hook juga pakai ini:
function useUser() {
  return { name: "Yuka", age: 24, isLoggedIn: true };
}
const { name, isLoggedIn } = useUser(); // ambil yang dibutuhkan saja`,
        },
      ],
    },
    {
      id: "array-destructure",
      title: "Array Destructuring",
      description:
        "Mengambil elemen array berdasarkan posisi. Paling sering kamu lihat di useState React dan ketika bekerja dengan API yang return array (seperti entries, split, dll).",
      examples: [
        {
          label: "Array destructuring lengkap",
          code: `const colors = ["red", "green", "blue", "yellow"];

// ─── Basic ────────────────────────────────────────────────
const [first, second] = colors;
// first = "red", second = "green"

// ─── Skip element dengan koma ─────────────────────────────
const [primary, , tertiary] = colors;
// primary = "red", tertiary = "blue" (green diskip)

// ─── Default value ────────────────────────────────────────
const [a, b, c, d = "purple"] = colors;
// d = "yellow" (ada, tidak perlu default)
const [p, q, r, s, t = "black"] = colors;
// t = "black" (index 4 tidak ada)

// ─── Rest elements ────────────────────────────────────────
const [head, ...tail] = colors;
// head = "red", tail = ["green", "blue", "yellow"]

// ─── Swap dua variabel — trik keren! ─────────────────────
let x = 1, y = 2;
[x, y] = [y, x];
// x = 2, y = 1 (tanpa temp variable!)

// ─── React useState pattern ───────────────────────────────
// useState return [value, setter] — selalu destructure!
// const [count, setCount] = useState(0);
// const [user, setUser] = useState<User | null>(null);

// ─── Destructure dari split ───────────────────────────────
const [firstName, lastName] = "Yuka Hikam".split(" ");
// firstName = "Yuka", lastName = "Hikam"

const [protocol, , hostname] = "https://example.com".split("://");
// protocol = "https", hostname = "example.com" (kedua diskip)`,
        },
      ],
    },
  ],

  exercises: [
    {
      id: "dest-ex-1",
      number: 1,
      title: "Destructure API Response yang Dalam",
      difficulty: "beginner",
      description: "Diberikan response dari API, extract semua nilai yang dibutuhkan menggunakan destructuring (nested, rename, default value) dalam SATU baris destructuring.\n\nKamu perlu extract:\n- `id` dari user\n- `firstName` (rename dari `first_name`)\n- `email`\n- `cityName` (dari `address.city`, rename)\n- `plan` dengan default `\"free\"` jika subscription tidak ada",
      starterCode: `const apiResponse = {
  user: {
    id: 42,
    first_name: "Yuka",
    last_name: "Hikam",
    email: "yuka@example.com",
    address: {
      city: "Semarang",
      province: "Jawa Tengah",
    },
    // subscription: undefined (tidak ada)
  },
};

// Extract semua dalam satu destructuring:
const {
  user: {
    // tuliskan destructuring yang tepat
  },
} = apiResponse;

console.log(id, firstName, email, cityName, plan);`,
      solution: {
        code: `const apiResponse = {
  user: {
    id: 42,
    first_name: "Yuka",
    last_name: "Hikam",
    email: "yuka@example.com",
    address: {
      city: "Semarang",
      province: "Jawa Tengah",
    },
  },
};

const {
  user: {
    id,
    first_name: firstName,        // rename snake_case → camelCase
    email,
    address: { city: cityName },  // nested + rename
    subscription: plan = "free",  // undefined → default "free"
  },
} = apiResponse;

console.log(id);        // 42
console.log(firstName); // "Yuka"
console.log(email);     // "yuka@example.com"
console.log(cityName);  // "Semarang"
console.log(plan);      // "free"`,
        explanation:
          "Nested destructuring bisa sangat dalam, tapi hindari lebih dari 2-3 level karena mulai sulit dibaca. Rename (first_name: firstName) sangat berguna untuk konversi snake_case API ke camelCase codebase. Default value (subscription: plan = 'free') adalah cara elegant untuk handle field opsional.",
        bestPractices: [
          "Rename snake_case ke camelCase saat destructure API response — konsistenkan konvensi",
          "Jangan nested terlalu dalam (> 3 level) — lebih baik destructure bertahap",
          "Default value di destructuring lebih clean dari: const plan = apiResponse.user.subscription ?? 'free'",
          "Kalau destructuring terlalu panjang, pertimbangkan helper function atau type assertion",
        ],
      },
    },
    {
      id: "dest-ex-2",
      number: 2,
      title: "Swap, Extract, dan Reorder",
      difficulty: "beginner",
      description: "Tiga soal singkat dalam satu latihan:\n\n1. **Swap** nilai dua variabel `a` dan `b` tanpa temp variable\n2. **Extract** elemen pertama dan terakhir dari array sekaligus (hint: gunakan rest untuk skip tengah-tengah, lalu ambil elemen terakhir rest)\n3. **Reorder** function yang return array `[error, data]` dan kamu ingin menggunakannya sebagai `{data, error}`",
      starterCode: `// 1. Swap
let a = "hello";
let b = "world";
// lakukan swap di sini
console.log(a, b); // "world", "hello"

// 2. Extract first & last
const nums = [10, 20, 30, 40, 50];
// extract first dan last dalam satu destructuring
console.log(first, last); // 10, 50

// 3. Reorder hasil function
function fetchData(): [Error | null, string | null] {
  return [null, "data payload"]; // [error, data]
}
// gunakan destructuring agar mudah dibaca`,
      solution: {
        code: `// 1. Swap dengan array destructuring
let a = "hello";
let b = "world";
[a, b] = [b, a];
console.log(a, b); // "world" "hello"

// 2. First & last dalam satu destructuring
const nums = [10, 20, 30, 40, 50];
const [first, ...middle] = nums;
const last = middle[middle.length - 1]; // 50

// Atau: destructure panjang (lebih explicit tapi verbose):
const [f, , , , l] = nums; // skip 3 di tengah

// 3. Reorder error-first convention
function fetchData(): [Error | null, string | null] {
  return [null, "data payload"];
}

// Rename saat destructure — sangat berguna!
const [fetchError, fetchedData] = fetchData();
// atau dengan rename yang lebih descriptive:
const [error, data] = fetchData();
if (error) {
  console.error("Gagal:", error);
} else {
  console.log("Berhasil:", data); // "data payload"
}`,
        explanation:
          "Swap dengan [a, b] = [b, a] bekerja karena sisi kanan dievaluasi dulu membuat array baru [b, a], baru kemudian destructured ke kiri. Error-first pattern ([error, data]) umum di Node.js callbacks dan beberapa library — destructuring dengan rename membuat kode lebih readable.",
        bestPractices: [
          "[a, b] = [b, a] adalah idiomatic JS swap — tidak perlu temp variable",
          "Untuk extract first & last: [first, ...rest] lalu rest.at(-1) adalah cara paling clean",
          "Rename saat destructure tuple: const [err, data] = fetchData() bukan const [0, 1] = ...",
          "at(-1) lebih clean dari array[array.length - 1] untuk akses dari belakang (ES2022)",
        ],
      },
    },
    {
      id: "dest-ex-3",
      number: 3,
      title: "Destructuring di forEach dengan entries()",
      difficulty: "intermediate",
      description: "Gunakan `Object.entries()` dengan `forEach` dan destructuring untuk membangun string konfigurasi dalam format `KEY=VALUE` (seperti file .env), dipisah baris baru.\n\nInput: `{ DB_HOST: \"localhost\", DB_PORT: \"5432\", APP_ENV: \"production\" }`\nOutput: `\"DB_HOST=localhost\\nDB_PORT=5432\\nAPP_ENV=production\"`",
      starterCode: `function toEnvFormat(config: Record<string, string>): string {
  // gunakan Object.entries + forEach/map + destructuring
}

const config = {
  DB_HOST: "localhost",
  DB_PORT: "5432",
  APP_ENV: "production",
};

console.log(toEnvFormat(config));`,
      solution: {
        code: `function toEnvFormat(config: Record<string, string>): string {
  return Object.entries(config)
    .map(([key, value]) => \`\${key}=\${value}\`)
    .join("\\n");
}

// Alternatif dengan forEach (jika butuh side effect per line):
function toEnvFormatVerbose(config: Record<string, string>): string {
  const lines: string[] = [];
  Object.entries(config).forEach(([key, value]) => {
    lines.push(\`\${key}=\${value}\`);
  });
  return lines.join("\\n");
}

const config = {
  DB_HOST: "localhost",
  DB_PORT: "5432",
  APP_ENV: "production",
};

console.log(toEnvFormat(config));
// DB_HOST=localhost
// DB_PORT=5432
// APP_ENV=production`,
        explanation:
          "Object.entries() + .map(([key, value]) => ...) adalah pola yang sangat powerful dan idiomatik. Destructuring [key, value] langsung di parameter map membuat kode sangat clean. Versi map + join lebih functional dan concise dari versi forEach + push.",
        bestPractices: [
          "Object.entries + map(([k, v]) => ...) + join adalah pola standar untuk format object ke string",
          "Destructuring langsung di parameter callback: .map(([key, value]) => ...) bukan .map((pair) => pair[0])",
          "Prefer map().join() atas forEach + push — lebih functional dan tidak perlu state array external",
          "Record<string, string> adalah utility type yang tepat untuk typed key-value maps",
        ],
      },
    },
  ],
};

export default data;
