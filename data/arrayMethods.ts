import type { SectionData } from "@/types";

const data: SectionData = {
  id: "array-methods",
  sectionNumber: 2,
  category: "javascript",
  title: "Array Methods",
  description:
    "Array methods adalah senjata utama JS developer. Kuasai ini dan kamu bisa manipulasi data apapun dengan kode yang clean, readable, dan functional.",

  content: [
    {
      id: "map",
      title: "map() — Transform Setiap Item",
      description:
        "map() menghasilkan array BARU dengan panjang yang SAMA, di mana setiap item adalah hasil transformasi dari item aslinya. Array asli tidak pernah diubah.",
      examples: [
        {
          label: "map() dasar",
          code: `// Signature: array.map((item, index?, array?) => newItem)
const prices = [100000, 250000, 75000];

// Transform semua harga: tambah PPN 11%
const withTax = prices.map((price) => price * 1.11);
// [111000, 277500, 83250]

// Transform array of objects
type Product = { id: number; name: string; price: number };
const products: Product[] = [
  { id: 1, name: "Kaos", price: 150000 },
  { id: 2, name: "Celana", price: 300000 },
];

// Ambil hanya name-nya
const names = products.map((p) => p.name);
// ["Kaos", "Celana"]

// Tambah field baru ke setiap object (spread + new field)
const withDiscount = products.map((p) => ({
  ...p,
  discountedPrice: p.price * 0.8,
  discountLabel: "Diskon 20%",
}));
// [{ id:1, name:"Kaos", price:150000, discountedPrice:120000, ... }]`,
        },
      ],
      callout: {
        type: "tip",
        title: "map() selalu return array dengan panjang sama",
        content:
          "Jika input 5 item → output 5 item. Jika ingin mengurangi item, gunakan filter() dulu.",
      },
    },
    {
      id: "filter",
      title: "filter() — Saring Data",
      description:
        "filter() mengembalikan array baru yang hanya berisi item-item di mana callback-nya return true. Panjang output bisa lebih pendek dari input.",
      examples: [
        {
          label: "filter() dasar",
          code: `const scores = [45, 78, 92, 30, 65, 88];

// Ambil nilai >= 70
const passing = scores.filter((score) => score >= 70);
// [78, 92, 88]

// Filter object array
type User = { name: string; isActive: boolean; age: number };
const users: User[] = [
  { name: "Yuka", isActive: true, age: 24 },
  { name: "Rin",  isActive: false, age: 19 },
  { name: "Hana", isActive: true, age: 22 },
];

// Ambil yang aktif saja
const activeUsers = users.filter((u) => u.isActive);

// Filter + map (chaining — pola yang sangat umum)
const activeNames = users
  .filter((u) => u.isActive && u.age >= 20)
  .map((u) => u.name);
// ["Yuka", "Hana"]

// Filter out null/undefined (type-safe!)
const maybeValues: (string | null | undefined)[] = ["a", null, "b", undefined, "c"];
const validValues = maybeValues.filter((v): v is string => v != null);
// ["a", "b", "c"]  ← TypeScript tahu ini string[], bukan (string|null|undefined)[]`,
        },
      ],
    },
    {
      id: "reduce",
      title: "reduce() — Akumulasi Jadi Satu Nilai",
      description:
        "reduce() adalah yang paling powerful sekaligus paling sering disalahgunakan. Bayangkan kamu punya 'tas' (accumulator) yang kamu isi sambil berjalan melewati setiap item.",
      examples: [
        {
          label: "reduce() dari sederhana ke kompleks",
          code: `// Signature: array.reduce((acc, item, index?) => newAcc, initialValue)

// 1. Sum — paling sederhana
const nums = [10, 20, 30, 40];
const total = nums.reduce((acc, cur) => acc + cur, 0);
// Step: 0+10=10 → 10+20=30 → 30+30=60 → 60+40=100
console.log(total); // 100

// 2. Total harga dari cart (real case)
const cart = [
  { name: "Kaos",  price: 150000, qty: 2 },
  { name: "Topi",  price: 80000,  qty: 1 },
  { name: "Jaket", price: 450000, qty: 1 },
];
const grandTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
// 150000*2 + 80000*1 + 450000*1 = 830000

// 3. Array → Object (group by)
const people = [
  { name: "Yuka", city: "Semarang" },
  { name: "Rin",  city: "Jakarta" },
  { name: "Hana", city: "Semarang" },
];
type PersonMap = Record<string, typeof people>;
const byCity = people.reduce<PersonMap>((acc, person) => {
  const key = person.city;
  if (!acc[key]) acc[key] = [];
  acc[key].push(person);
  return acc;
}, {});
// { Semarang: [{ Yuka }, { Hana }], Jakarta: [{ Rin }] }`,
        },
      ],
      callout: {
        type: "warn",
        title: "Selalu sertakan initialValue!",
        content:
          "Tanpa initialValue, reduce akan menggunakan elemen pertama sebagai acc awal dan mulai dari index 1. Ini bisa menyebabkan bug yang sulit ditemukan, terutama pada array kosong (akan throw TypeError).",
      },
    },
    {
      id: "flatmap",
      title: "flatMap() — map + flatten",
      description:
        "flatMap() adalah shortcut dari .map(...).flat(1). Sangat berguna saat callback map menghasilkan array, dan kamu ingin hasilnya diratakan satu level.",
      examples: [
        {
          label: "flatMap() vs map().flat()",
          code: `// Masalah: map menghasilkan array of arrays
const sentences = ["hello world", "foo bar baz"];
const nested = sentences.map((s) => s.split(" "));
// [["hello", "world"], ["foo", "bar", "baz"]] ← nested!

// Solusi 1: map + flat (dua step)
const flat1 = sentences.map((s) => s.split(" ")).flat();
// ["hello", "world", "foo", "bar", "baz"]

// Solusi 2: flatMap (satu step, lebih efisien)
const flat2 = sentences.flatMap((s) => s.split(" "));
// ["hello", "world", "foo", "bar", "baz"]

// Real case: expand items dari multiple orders
const orders = [
  { id: 1, items: ["kaos", "topi"] },
  { id: 2, items: ["celana"] },
  { id: 3, items: ["jaket", "tas", "sepatu"] },
];
const allItems = orders.flatMap((o) => o.items);
// ["kaos", "topi", "celana", "jaket", "tas", "sepatu"]

// flatMap juga bisa dipakai untuk filter + expand sekaligus:
// Return [] untuk skip item, return [item] atau [a, b] untuk include
const nums = [1, 2, 3, 4, 5];
const doubledEvens = nums.flatMap((n) =>
  n % 2 === 0 ? [n, n * 2] : []
);
// [2, 4, 4, 8] ← hanya genap, setiap genap jadi [n, n*2]`,
        },
      ],
    },
    {
      id: "find-some-every",
      title: "find / findIndex / some / every / includes",
      description:
        "Method-method ini untuk mencari atau mengecek kondisi dalam array. Semua berhenti begitu menemukan hasil (short-circuit) — lebih efisien dari filter() untuk pencarian.",
      examples: [
        {
          label: "find, some, every, includes",
          code: `const users = [
  { id: 1, name: "Yuka", age: 24, role: "admin" },
  { id: 2, name: "Rin",  age: 19, role: "viewer" },
  { id: 3, name: "Hana", age: 30, role: "editor" },
];

// find → kembalikan item PERTAMA yang cocok, atau undefined
const admin = users.find((u) => u.role === "admin");
// { id: 1, name: "Yuka", ... }
const notFound = users.find((u) => u.id === 99);
// undefined

// findIndex → kembalikan INDEX item yang cocok, atau -1
const idx = users.findIndex((u) => u.name === "Hana");
// 2
const notFoundIdx = users.findIndex((u) => u.id === 99);
// -1

// some → ada SATU PUN yang cocok? (boolean, short-circuit)
const hasAdmin = users.some((u) => u.role === "admin");   // true
const hasMinor = users.some((u) => u.age < 18);           // false

// every → SEMUA cocok? (boolean, short-circuit)
const allAdults  = users.every((u) => u.age >= 18);       // true
const allAdmins  = users.every((u) => u.role === "admin"); // false

// includes → cek nilai primitif (bukan object)
const roles = ["admin", "editor", "viewer"];
roles.includes("admin");     // true
roles.includes("superuser"); // false`,
        },
      ],
    },
    {
      id: "sort-slice",
      title: "sort / slice / splice — Perhatikan Mutability!",
      description:
        "sort(), splice(), push(), pop(), reverse() MENGUBAH array asli (mutate). Ini sering jadi sumber bug di React karena state seharusnya immutable. Selalu buat copy dulu!",
      examples: [
        {
          label: "sort dan slice yang aman (immutable)",
          code: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];

// ❌ sort langsung mengubah array asli!
nums.sort((a, b) => a - b); // nums sekarang sudah berubah!

// ✅ Selalu spread dulu untuk sort yang aman:
const original = [3, 1, 4, 1, 5, 9, 2, 6];
const ascending  = [...original].sort((a, b) => a - b); // [1,1,2,3,4,5,6,9]
const descending = [...original].sort((a, b) => b - a); // [9,6,5,4,3,2,1,1]
// original tidak berubah: [3, 1, 4, 1, 5, 9, 2, 6]

// Sort objects berdasarkan field:
const products = [
  { name: "Celana", price: 300000 },
  { name: "Kaos",   price: 150000 },
  { name: "Topi",   price: 80000 },
];
const cheapestFirst = [...products].sort((a, b) => a.price - b.price);

// sort string (alphabetical):
const names = ["Hana", "Yuka", "Rin"];
const sorted = [...names].sort(); // ["Hana", "Rin", "Yuka"]
// atau eksplisit:
const sorted2 = [...names].sort((a, b) => a.localeCompare(b));

// slice: ambil sebagian — TIDAK mutate
const arr = [10, 20, 30, 40, 50];
arr.slice(1, 3);  // [20, 30] (dari index 1, sebelum index 3)
arr.slice(-2);    // [40, 50] (2 dari belakang)
arr.slice(0, 5);  // [10, 20, 30, 40, 50] (copy seluruh array)`,
        },
      ],
      callout: {
        type: "danger",
        title: "Mutable methods di React = bug tersembunyi",
        content:
          "Di React, jangan pernah mutate state langsung. sort(), splice(), push() langsung pada state array akan menyebabkan React tidak mendeteksi perubahan dan UI tidak re-render. Selalu gunakan [...arr] atau arr.slice() dulu sebelum memodifikasi.",
      },
    },
  ],

  exercises: [
    {
      id: "arr-ex-1",
      number: 1,
      title: "Format Harga Cart ke Rupiah",
      difficulty: "beginner",
      description: "Diberikan array cart items, gunakan `map()` untuk menghasilkan array baru di mana setiap item memiliki field tambahan `formattedPrice` dan `subtotal` yang sudah diformat ke Rupiah.\n\nInput:\n```typescript\nconst cart = [\n  { name: \"Kaos\", price: 150000, qty: 2 },\n  { name: \"Topi\", price: 80000, qty: 1 },\n  { name: \"Jaket\", price: 450000, qty: 1 },\n];\n```\n\nOutput yang diharapkan setiap item: tambahkan `formattedPrice` dan `subtotal` (qty * price) dan `formattedSubtotal`.",
      starterCode: `const cart = [
  { name: "Kaos", price: 150000, qty: 2 },
  { name: "Topi", price: 80000, qty: 1 },
  { name: "Jaket", price: 450000, qty: 1 },
];

function formatRupiah(amount: number): string {
  return \`Rp \${amount.toLocaleString("id-ID")}\`;
}

const enrichedCart = cart.map((item) => {
  // tambahkan formattedPrice, subtotal, formattedSubtotal
});`,
      hint: "Gunakan spread ...item untuk mempertahankan field yang ada, lalu tambahkan field baru.",
      solution: {
        code: `const cart = [
  { name: "Kaos", price: 150000, qty: 2 },
  { name: "Topi", price: 80000, qty: 1 },
  { name: "Jaket", price: 450000, qty: 1 },
];

function formatRupiah(amount: number): string {
  return \`Rp \${amount.toLocaleString("id-ID")}\`;
}

const enrichedCart = cart.map((item) => ({
  ...item,
  formattedPrice: formatRupiah(item.price),
  subtotal: item.price * item.qty,
  formattedSubtotal: formatRupiah(item.price * item.qty),
}));

console.log(enrichedCart);
// [
//   { name: "Kaos", price: 150000, qty: 2,
//     formattedPrice: "Rp 150.000",
//     subtotal: 300000, formattedSubtotal: "Rp 300.000" },
//   ...
// ]

// Bonus: total keseluruhan
const grandTotal = enrichedCart.reduce((acc, item) => acc + item.subtotal, 0);
console.log(formatRupiah(grandTotal)); // Rp 830.000`,
        explanation:
          "Pola {...item, newField: value} adalah cara idiomatic di JS/TS untuk membuat object baru berdasarkan yang lama + tambahan field. Ini immutable — item asli tidak diubah. Pisahkan format logic ke fungsi tersendiri (formatRupiah) agar reusable.",
        bestPractices: [
          "Gunakan spread ...item untuk copy semua field yang ada, hindari listing ulang semua field",
          "Pisahkan formatting logic ke utility function yang reusable",
          "Selalu return object baru dari map, jangan mutate item asli",
          "Kalkulasi subtotal di dalam map agar tidak perlu loop tambahan untuk reduce nanti",
        ],
      },
    },
    {
      id: "arr-ex-2",
      number: 2,
      title: "Filter & Transform: User Aktif yang Eligible",
      difficulty: "intermediate",
      description: "Dari array users berikut, hasilkan array nama (string[]) dari user yang:\n1. Status `isActive` = true\n2. Berumur minimal 21 tahun\n3. Bukan role \"banned\"\n\nUrutkan hasilnya secara alphabetical.",
      starterCode: `type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  role: "admin" | "editor" | "viewer" | "banned";
};

const users: User[] = [
  { id: 1, name: "Yuka",  age: 24, isActive: true,  role: "admin" },
  { id: 2, name: "Rin",   age: 19, isActive: true,  role: "viewer" },
  { id: 3, name: "Hana",  age: 30, isActive: false, role: "editor" },
  { id: 4, name: "Dio",   age: 22, isActive: true,  role: "banned" },
  { id: 5, name: "Arya",  age: 25, isActive: true,  role: "editor" },
];

const eligibleNames: string[] = /* tuliskan solusimu */;
console.log(eligibleNames); // ["Arya", "Yuka"]`,
      hint: "Chain: filter (3 kondisi) → map (ambil nama) → sort (alphabetical).",
      solution: {
        code: `type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
  role: "admin" | "editor" | "viewer" | "banned";
};

const users: User[] = [
  { id: 1, name: "Yuka",  age: 24, isActive: true,  role: "admin" },
  { id: 2, name: "Rin",   age: 19, isActive: true,  role: "viewer" },
  { id: 3, name: "Hana",  age: 30, isActive: false, role: "editor" },
  { id: 4, name: "Dio",   age: 22, isActive: true,  role: "banned" },
  { id: 5, name: "Arya",  age: 25, isActive: true,  role: "editor" },
];

const eligibleNames: string[] = users
  .filter((u) => u.isActive)           // Rin, Yuka, Dio, Arya
  .filter((u) => u.age >= 21)          // Yuka, Dio, Arya
  .filter((u) => u.role !== "banned")  // Yuka, Arya
  .map((u) => u.name)                  // ["Yuka", "Arya"]
  .sort();                             // ["Arya", "Yuka"]

console.log(eligibleNames); // ["Arya", "Yuka"]

// Alternatif: gabungkan semua kondisi dalam 1 filter
const eligibleNames2 = users
  .filter((u) => u.isActive && u.age >= 21 && u.role !== "banned")
  .map((u) => u.name)
  .sort();`,
        explanation:
          "Chaining multiple filter() boleh dipisah (lebih readable) atau digabung (lebih performant). Untuk jumlah data kecil, readability > performance. Untuk data besar, satu filter dengan && lebih efisien karena hanya satu pass. sort() tanpa argument menggunakan string comparison default (alphabetical).",
        bestPractices: [
          "Urutan yang efisien: filter dulu (kurangi item), baru map (transform) — hindari transform data yang akan dibuang",
          "Untuk kondisi filter yang banyak, pisah atau gabung sesuai readability tim",
          "sort() setelah map string sudah cukup untuk alphabetical — tidak perlu localeCompare untuk nama ASCII",
          "Naming yang deskriptif: eligibleNames bukan result atau filtered",
        ],
      },
    },
    {
      id: "arr-ex-3",
      number: 3,
      title: "Hitung Statistik Cart dengan reduce()",
      difficulty: "intermediate",
      description: "Dari array cart items, hitung dalam SATU reduce():\n- `totalItems`: total jumlah unit (sum of qty)\n- `totalPrice`: total harga (sum of price * qty)\n- `avgPrice`: rata-rata harga per item (bukan per unit)\n- `mostExpensive`: nama item termahal",
      starterCode: `const cart = [
  { name: "Kaos",  price: 150000, qty: 3 },
  { name: "Topi",  price: 80000,  qty: 2 },
  { name: "Jaket", price: 450000, qty: 1 },
  { name: "Tas",   price: 220000, qty: 2 },
];

type CartStats = {
  totalItems: number;
  totalPrice: number;
  avgPrice: number;
  mostExpensive: string;
};

const stats = cart.reduce<CartStats>(/* tuliskan solusimu */, {
  totalItems: 0,
  totalPrice: 0,
  avgPrice: 0,
  mostExpensive: "",
});`,
      hint: "avgPrice bisa dihitung SETELAH reduce selesai, bukan di dalam. Atau hitung di reduce dengan membagi totalPrice dengan cart.length.",
      solution: {
        code: `const cart = [
  { name: "Kaos",  price: 150000, qty: 3 },
  { name: "Topi",  price: 80000,  qty: 2 },
  { name: "Jaket", price: 450000, qty: 1 },
  { name: "Tas",   price: 220000, qty: 2 },
];

type CartStats = {
  totalItems: number;
  totalPrice: number;
  avgPrice: number;
  mostExpensive: string;
};

const stats = cart.reduce<CartStats>(
  (acc, item) => ({
    totalItems: acc.totalItems + item.qty,
    totalPrice: acc.totalPrice + item.price * item.qty,
    avgPrice: 0, // akan dihitung setelah reduce
    mostExpensive:
      item.price > (cart.find((i) => i.name === acc.mostExpensive)?.price ?? 0)
        ? item.name
        : acc.mostExpensive,
  }),
  { totalItems: 0, totalPrice: 0, avgPrice: 0, mostExpensive: "" }
);

// Hitung avgPrice setelah reduce (lebih bersih)
stats.avgPrice = stats.totalPrice / cart.length;

console.log(stats);
// { totalItems: 8, totalPrice: 1180000, avgPrice: 295000, mostExpensive: "Jaket" }

// ✅ Cara lebih clean: hitung semuanya, avgPrice di luar reduce
const { totalItems, totalPrice, mostExpensive } = cart.reduce(
  (acc, item) => ({
    totalItems: acc.totalItems + item.qty,
    totalPrice: acc.totalPrice + item.price * item.qty,
    mostExpensive:
      item.price > acc.maxPrice
        ? { name: item.name, maxPrice: item.price }
        : { name: acc.mostExpensive, maxPrice: acc.maxPrice },
  }),
  { totalItems: 0, totalPrice: 0, mostExpensive: "", maxPrice: 0 }
);`,
        explanation:
          "reduce() ideal untuk mengakumulasi multiple values sekaligus dalam satu pass. Untuk avgPrice, lebih bersih menghitung setelah reduce karena memerlukan length array yang sudah kita ketahui. Tracking mostExpensive dengan maxPrice terpisah lebih efisien dari find() di dalam reduce.",
        bestPractices: [
          "Hitung derived values (avgPrice) di luar reduce jika bergantung pada hasil akhir reduce",
          "Gunakan reduce untuk multiple accumulations sekaligus — lebih efisien dari beberapa pass terpisah",
          "Selalu sertakan TypeScript generic pada reduce: reduce<Type>((acc, item) => ..., initialValue)",
          "initialValue harus selalu ada dan typed dengan benar untuk menghindari runtime errors",
        ],
      },
    },
    {
      id: "arr-ex-4",
      number: 4,
      title: "flatMap untuk Extract & Expand Data",
      difficulty: "intermediate",
      description: "Diberikan array of blog posts, setiap post punya array of tags. Hasilkan:\n1. Array semua unique tags dari semua posts (gunakan flatMap + Set)\n2. Array of objects `{ tag, count }` yang menunjukkan berapa kali setiap tag muncul, diurutkan dari yang terbanyak",
      starterCode: `const posts = [
  { id: 1, title: "React Basics",     tags: ["react", "javascript", "frontend"] },
  { id: 2, title: "TypeScript Guide", tags: ["typescript", "javascript"] },
  { id: 3, title: "Next.js Deep",     tags: ["nextjs", "react", "frontend"] },
  { id: 4, title: "CSS Tricks",       tags: ["css", "frontend"] },
];

// 1. Semua unique tags
const uniqueTags: string[] = /* tuliskan */;

// 2. Tag dengan hitungannya, sorted by count desc
type TagCount = { tag: string; count: number };
const tagStats: TagCount[] = /* tuliskan */;`,
      hint: "Untuk no.2, gunakan flatMap dulu untuk dapat semua tags, lalu reduce untuk menghitung, lalu sort.",
      solution: {
        code: `const posts = [
  { id: 1, title: "React Basics",     tags: ["react", "javascript", "frontend"] },
  { id: 2, title: "TypeScript Guide", tags: ["typescript", "javascript"] },
  { id: 3, title: "Next.js Deep",     tags: ["nextjs", "react", "frontend"] },
  { id: 4, title: "CSS Tricks",       tags: ["css", "frontend"] },
];

// 1. Semua unique tags
const allTags = posts.flatMap((post) => post.tags);
// ["react","javascript","frontend","typescript","javascript","nextjs","react","frontend","css","frontend"]

const uniqueTags = [...new Set(allTags)];
// ["react","javascript","frontend","typescript","nextjs","css"]

// 2. Tag dengan hitungannya
type TagCount = { tag: string; count: number };

const tagStats: TagCount[] = Object.entries(
  allTags.reduce<Record<string, number>>((acc, tag) => {
    acc[tag] = (acc[tag] ?? 0) + 1;
    return acc;
  }, {})
)
  .map(([tag, count]) => ({ tag, count }))
  .sort((a, b) => b.count - a.count);

console.log(tagStats);
// [
//   { tag: "frontend", count: 3 },
//   { tag: "javascript", count: 2 },
//   { tag: "react", count: 2 },
//   { tag: "typescript", count: 1 },
//   ...
// ]`,
        explanation:
          "Pipeline: flatMap untuk expand nested arrays → reduce untuk count → Object.entries untuk ubah ke array → map untuk reshape → sort untuk urutan. Pola reduce count dengan (acc[key] ?? 0) + 1 adalah idiom standar untuk frequency counting di JavaScript.",
        bestPractices: [
          "flatMap + Set adalah pola idiomatik untuk mendapat unique values dari nested arrays",
          "Pola (acc[key] ?? 0) + 1 lebih safe dari acc[key] + 1 karena handle undefined",
          "Object.entries → map adalah cara clean untuk mengubah plain object ke array",
          "Pisahkan pipeline yang panjang ke variabel intermediate untuk readability",
        ],
      },
    },
    {
      id: "arr-ex-5",
      number: 5,
      title: "Immutable Sort — Jangan Mutate State!",
      difficulty: "beginner",
      description: "Ini adalah bug klasik di React. Kode berikut terlihat benar tapi sebenarnya mutate array asli yang harusnya immutable.\n\nIdentifikasi bug-nya dan perbaiki dengan cara yang benar:\n\n```typescript\n// Simulasi React state\nconst [products, setProducts] = useState([...]);\n\n// Handler untuk sort\nconst handleSort = (field: \"name\" | \"price\") => {\n  const sorted = products.sort((a, b) => {\n    if (field === \"name\") return a.name.localeCompare(b.name);\n    return a.price - b.price;\n  });\n  setProducts(sorted);\n};\n```",
      starterCode: `type Product = { id: number; name: string; price: number };

// Simulasi state
let products: Product[] = [
  { id: 1, name: "Celana", price: 300000 },
  { id: 2, name: "Kaos",   price: 150000 },
  { id: 3, name: "Topi",   price: 80000 },
];

// ❌ SALAH: fungsi ini memiliki bug
function sortProductsBuggy(field: "name" | "price"): Product[] {
  return products.sort((a, b) => {
    if (field === "name") return a.name.localeCompare(b.name);
    return a.price - b.price;
  });
}

// ✅ Perbaiki fungsi di bawah ini:
function sortProducts(field: "name" | "price"): Product[] {
  // tuliskan solusimu
}`,
      hint: "Gunakan spread [...products] atau products.slice() sebelum sort().",
      solution: {
        code: `type Product = { id: number; name: string; price: number };

let products: Product[] = [
  { id: 1, name: "Celana", price: 300000 },
  { id: 2, name: "Kaos",   price: 150000 },
  { id: 3, name: "Topi",   price: 80000 },
];

// ✅ BENAR: spread dulu sebelum sort
function sortProducts(field: "name" | "price"): Product[] {
  return [...products].sort((a, b) => {
    if (field === "name") return a.name.localeCompare(b.name);
    return a.price - b.price;
  });
}

// Test: products asli tidak berubah
const byName  = sortProducts("name");
const byPrice = sortProducts("price");

console.log("Asli:   ", products.map(p => p.name)); // ["Celana","Kaos","Topi"]
console.log("By name:", byName.map(p => p.name));   // ["Celana","Kaos","Topi"]
console.log("By price:", byPrice.map(p => p.name)); // ["Topi","Kaos","Celana"]

// Alternatif menggunakan toSorted() (ES2023, lebih explicit):
function sortProductsModern(field: "name" | "price"): Product[] {
  return products.toSorted((a, b) => {
    if (field === "name") return a.name.localeCompare(b.name);
    return a.price - b.price;
  });
}`,
        explanation:
          "sort() mutates array asli — ini adalah sumber bug klasik di React. Spread [...arr] atau arr.slice() membuat shallow copy sehingga sort() hanya mengubah copy tersebut. ES2023 memperkenalkan toSorted() yang secara built-in tidak mutate, tapi support-nya masih perlu dicek.",
        bestPractices: [
          "SELALU spread sebelum sort() jika array adalah state React atau tidak ingin dimutate",
          "Buat mental model: sort, splice, push, pop, reverse = DANGER (mutate)",
          "map, filter, reduce, slice, flatMap, concat = AMAN (return new array)",
          "ES2023 toSorted(), toReversed(), toSpliced() adalah versi immutable dari mutable counterparts-nya",
        ],
      },
    },
  ],
};

export default data;
