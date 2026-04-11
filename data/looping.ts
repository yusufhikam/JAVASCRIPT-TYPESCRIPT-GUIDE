import type { SectionData } from "@/types";

const data: SectionData = {
  id: "looping",
  sectionNumber: 1,
  category: "javascript",
  title: "Looping & Iteration",
  description:
    "Loop adalah cara kamu menjalankan blok kode berulang kali. Di JavaScript ada banyak cara — memilih yang tepat tergantung konteks dan tujuannya.",

  // ─── Content Blocks ────────────────────────────────────────────────────────
  content: [
    {
      id: "for-basic",
      title: "for — The Classic",
      description:
        "Paling fleksibel karena kamu punya kontrol penuh atas: inisialisasi variabel, kondisi berhenti, dan langkah tiap iterasi. Gunakan saat butuh index, loop mundur, atau step non-1.",
      examples: [
        {
          label: "Syntax dasar for loop",
          code: `// for (inisialisasi; kondisi; update)
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// Loop mundur — tidak bisa dilakukan dengan forEach/map
for (let i = 4; i >= 0; i--) {
  console.log(i); // 4, 3, 2, 1, 0
}

// Step custom (loncat 2)
for (let i = 0; i <= 10; i += 2) {
  console.log(i); // 0, 2, 4, 6, 8, 10
}

// Dengan array — butuh index
const fruits: string[] = ["apple", "banana", "mango"];
for (let i = 0; i < fruits.length; i++) {
  console.log(\`[\${i}] \${fruits[i]}\`);
  // [0] apple, [1] banana, [2] mango
}`,
        },
      ],
      callout: {
        type: "tip",
        title: "Kapan pakai for biasa?",
        content:
          "Pakai for klasik saat butuh: akses index manual, loop mundur, step custom (i += 2), atau perlu break/continue di tengah loop.",
      },
    },
    {
      id: "while-dowhile",
      title: "while & do...while",
      description:
        "Gunakan while saat kamu tidak tahu pasti berapa kali loop berjalan — hanya tahu kapan berhenti. do...while menjamin minimal 1x eksekusi, cocok untuk skenario 'coba dulu, cek belakangan'.",
      examples: [
        {
          label: "while vs do...while",
          code: `// while: CEK kondisi DULU → baru jalankan
let count = 0;
while (count < 3) {
  console.log("count:", count);
  count++;
}
// count: 0 | count: 1 | count: 2

// ⚠️ Jika kondisi false dari awal → tidak pernah jalan
let x = 10;
while (x < 5) {
  console.log("ini tidak akan pernah tampil");
}

// do...while: JALANKAN dulu → baru cek kondisi
// Minimal 1x pasti jalan, meskipun kondisi false dari awal
let y = 10;
do {
  console.log("ini jalan 1x:", y); // tetap tampil!
  y++;
} while (y < 5);

// Real case: keep asking until valid input
let input = "";
do {
  input = prompt("Masukkan nama (min 2 karakter):") ?? "";
} while (input.length < 2);`,
        },
      ],
    },
    {
      id: "for-of-in",
      title: "for...of vs for...in",
      description:
        "Ingat dengan mudah: 'of' = ambil NILAI-nya, 'in' = ambil KEY-nya. for...of bekerja pada iterable (array, string, Map, Set). for...in bekerja pada enumerable properties sebuah object.",
      examples: [
        {
          label: "for...of — iterasi nilai",
          code: `const names = ["Yuka", "Rin", "Hana"];

// for...of → dapat VALUE langsung, lebih bersih dari for biasa
for (const name of names) {
  console.log(name); // "Yuka", "Rin", "Hana"
}

// Bisa dapat index sekaligus dengan entries():
for (const [index, name] of names.entries()) {
  console.log(index, name); // 0 "Yuka", 1 "Rin", ...
}

// for...of juga bekerja pada string:
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}

// Dan Map, Set:
const set = new Set([1, 2, 3]);
for (const val of set) {
  console.log(val); // 1, 2, 3
}`,
        },
        {
          label: "for...in — iterasi key object",
          code: `const user = {
  name: "Yuka",
  role: "dev",
  age: 24,
};

// for...in → dapat KEY (property name)
for (const key in user) {
  console.log(key, user[key as keyof typeof user]);
  // "name" "Yuka"
  // "role" "dev"
  // "age" 24
}

// ⚠️ Hindari for...in pada array
// Ia akan iterate inherited properties juga
// Lebih baik pakai for...of atau forEach untuk array`,
        },
      ],
      callout: {
        type: "warn",
        title: "Jangan gunakan for...in untuk array!",
        content:
          "for...in pada array bisa mengiterasi inherited properties dari prototype chain, bukan hanya index array. Selalu pakai for...of, map(), atau forEach() untuk array.",
      },
    },
    {
      id: "foreach-vs-map",
      title: "forEach vs map — Perbedaan Krusial",
      description:
        "Ini yang paling sering bikin bingung. Keduanya mengiterasi array, tapi tujuan dan return value-nya sangat berbeda.",
      examples: [
        {
          label: "forEach — side effects, return undefined",
          code: `const numbers = [1, 2, 3, 4];

// forEach: untuk SIDE EFFECTS (print, update DOM, dsb)
// TIDAK mengembalikan nilai berguna
numbers.forEach((n) => {
  console.log(n * 2); // 2, 4, 6, 8
});

// Menyimpan return forEach → selalu undefined!
const hasil = numbers.forEach((n) => n * 2);
console.log(hasil); // undefined ← tidak berguna

// ❌ Tidak bisa di-chain:
// numbers.forEach(...).filter(...) // ERROR! undefined.filter is not a function`,
        },
        {
          label: "map — transformasi, return array baru",
          code: `const numbers = [1, 2, 3, 4];

// map: untuk TRANSFORMASI data
// Mengembalikan array BARU dengan panjang yang sama
const doubled = numbers.map((n) => n * 2);
console.log(doubled); // [2, 4, 6, 8]
console.log(numbers); // [1, 2, 3, 4] ← TIDAK berubah!

// ✅ Bisa di-chain karena return array:
const result = numbers
  .map((n) => n * 2)   // [2, 4, 6, 8]
  .filter((n) => n > 4); // [6, 8]

// map dengan index:
const withIndex = numbers.map((n, i) => \`[\${i}]: \${n}\`);
// ["[0]: 1", "[1]: 2", "[2]: 3", "[3]: 4"]`,
        },
      ],
      callout: {
        type: "info",
        title: "Aturan simpel forEach vs map",
        content:
          "Tanya diri sendiri: 'Apakah saya butuh hasil transformasinya?' Jika YA → map. Jika hanya mau menjalankan sesuatu (log, update, push) → forEach.",
      },
    },
  ],

  // ─── Exercises ────────────────────────────────────────────────────────────
  exercises: [
    {
      id: "loop-ex-1",
      number: 1,
      title: "Cetak Deret Fibonacci",
      difficulty: "beginner",
      description: "Buat fungsi `fibonacci(n: number): number[]` yang mengembalikan array berisi deret Fibonacci sebanyak `n` angka.\n\nContoh: `fibonacci(7)` → `[0, 1, 1, 2, 3, 5, 8]`\n\nGunakan `while` loop karena kita tahu kapan harus berhenti, bukan berapa langkahnya.",
      starterCode: `function fibonacci(n: number): number[] {
  // tuliskan solusimu di sini
}

console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]`,
      hint: "Simpan dua angka terakhir, terus tambahkan selama array belum mencapai panjang n.",
      solution: {
        code: `function fibonacci(n: number): number[] {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result: number[] = [0, 1];

  while (result.length < n) {
    const len = result.length;
    result.push(result[len - 1] + result[len - 2]);
  }

  return result;
}

console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
console.log(fibonacci(1)); // [0]
console.log(fibonacci(0)); // []`,
        explanation:
          "Kita seed array dengan [0, 1], lalu terus tambahkan jumlah dua elemen terakhir selama panjang array belum mencapai n. while dipilih karena kondisi berhentinya jelas (result.length < n), bukan jumlah iterasinya.",
        bestPractices: [
          "Handle edge cases (n <= 0, n === 1) di awal — fail fast pattern",
          "Gunakan while saat kondisi berhenti lebih alami dari jumlah iterasi",
          "Simpan panjang array ke variabel agar tidak memanggil result.length dua kali",
          "Typing eksplisit number[] pada array kosong agar TypeScript tidak infer never[]",
        ],
      },
    },
    {
      id: "loop-ex-2",
      number: 2,
      title: "Loop Array dengan Index Terbalik",
      difficulty: "beginner",
      description: "Diberikan array of strings, cetak setiap item dalam format `\"[N dari M] item\"` dimana N adalah nomor urut dari belakang (mulai 1) dan M adalah total item.\n\nInput: `[\"apple\", \"banana\", \"mango\"]`\nOutput:\n```\n[3 dari 3] apple\n[2 dari 3] banana\n[1 dari 3] mango\n```\n\nGunakan `for` biasa karena butuh kontrol index.",
      starterCode: `function printReversed(items: string[]): void {
  // tuliskan solusimu di sini
}

printReversed(["apple", "banana", "mango"]);`,
      hint: "Nomor urut dari belakang = items.length - i.",
      solution: {
        code: `function printReversed(items: string[]): void {
  const total = items.length;

  for (let i = 0; i < total; i++) {
    const reverseNum = total - i;
    console.log(\`[\${reverseNum} dari \${total}] \${items[i]}\`);
  }
}

printReversed(["apple", "banana", "mango"]);
// [3 dari 3] apple
// [2 dari 3] banana
// [1 dari 3] mango`,
        explanation:
          "for biasa dipilih karena kita butuh nilai index (i) untuk menghitung nomor urut dari belakang. Simpan items.length ke variabel total sebelum loop — menghindari akses .length berulang kali di setiap iterasi (micro-optimization yang baik jadi kebiasaan).",
        bestPractices: [
          "Cache items.length ke variabel sebelum loop untuk menghindari re-evaluation",
          "Gunakan for biasa saat butuh index yang dimanipulasi (bukan hanya dibaca)",
          "Template literal jauh lebih bersih dari string concatenation dengan +"
        ],
      },
    },
    {
      id: "loop-ex-3",
      number: 3,
      title: "Hitung Total Karakter dengan for...of",
      difficulty: "beginner",
      description: "Buat fungsi `totalChars(words: string[]): number` yang menghitung jumlah total karakter dari semua kata dalam array, mengabaikan spasi.\n\nInput: `[\"hello\", \"world\", \"foo\"]`  \nOutput: `13` (5 + 5 + 3)\n\nGunakan `for...of` karena kamu tidak butuh index, hanya nilai tiap item.",
      starterCode: `function totalChars(words: string[]): number {
  // tuliskan solusimu di sini
}

console.log(totalChars(["hello", "world", "foo"])); // 13`,
      hint: "Loop kata per kata, akses .length setiap kata.",
      solution: {
        code: `function totalChars(words: string[]): number {
  let total = 0;

  for (const word of words) {
    total += word.trim().length;
  }

  return total;
}

console.log(totalChars(["hello", "world", "foo"]));   // 13
console.log(totalChars(["  hi  ", "there"]));          // 7 (trim hapus spasi)
console.log(totalChars([]));                            // 0`,
        explanation:
          "for...of lebih bersih dari for biasa saat kamu tidak butuh index — langsung dapat nilai word, tidak perlu words[i]. Kita juga tambahkan .trim() untuk handle kata dengan spasi di pinggir.",
        bestPractices: [
          "Pilih for...of atas for biasa saat tidak butuh index — lebih readable",
          "Selalu handle edge case array kosong — return 0, bukan undefined",
          "Tambahkan .trim() untuk defensive handling input yang mungkin punya spasi",
        ],
      },
    },
    {
      id: "loop-ex-4",
      number: 4,
      title: "Bedakan forEach vs map — Jangan Sampai Tertukar!",
      difficulty: "intermediate",
      description: "Berikut adalah kode yang SALAH. Developer menggunakan `forEach` padahal ingin menghasilkan array baru. Perbaiki kode tersebut dan jelaskan mengapa ini salah.\n\n```typescript\nconst prices = [100000, 250000, 75000, 180000];\n\n// Tambah PPN 11% ke semua harga\nconst withTax = prices.forEach((price) => price * 1.11);\n\nconsole.log(withTax); // undefined ← ini bug!\n```\n\nJuga: dari array products berikut, gunakan cara yang BENAR untuk mengambil hanya nama produk yang harganya di atas 100000.",
      starterCode: `const prices = [100000, 250000, 75000, 180000];
const products = [
  { name: "Kaos", price: 90000 },
  { name: "Celana", price: 300000 },
  { name: "Topi", price: 75000 },
  { name: "Jaket", price: 450000 },
];

// 1. Perbaiki: tambah PPN 11% ke semua harga
const withTax = prices.forEach((price) => price * 1.11);

// 2. Ambil nama produk dengan harga > 100000
const expensiveNames = /* tuliskan di sini */;`,
      solution: {
        code: `const prices = [100000, 250000, 75000, 180000];
const products = [
  { name: "Kaos", price: 90000 },
  { name: "Celana", price: 300000 },
  { name: "Topi", price: 75000 },
  { name: "Jaket", price: 450000 },
];

// ✅ 1. PERBAIKAN: gunakan map, bukan forEach
const withTax = prices.map((price) => price * 1.11);
console.log(withTax); // [111000, 277500, 83250, 199800]

// ✅ 2. filter untuk saring, lalu map untuk ambil nama
const expensiveNames = products
  .filter((p) => p.price > 100000)
  .map((p) => p.name);
console.log(expensiveNames); // ["Celana", "Jaket"]

// Kapan forEach memang tepat:
// Saat kamu hanya ingin efek samping, BUKAN hasil baru
withTax.forEach((price) => {
  console.log(\`Rp \${price.toLocaleString("id-ID")}\`);
});`,
        explanation:
          "forEach selalu return undefined — ia dirancang untuk side effects (logging, update DOM, push ke array eksternal). Untuk menghasilkan array baru yang ditransformasi, selalu gunakan map. Chaining filter lalu map adalah pola yang sangat umum dan clean: saring dulu, baru transform.",
        bestPractices: [
          "Rule of thumb: 'Apakah saya butuh array hasilnya?' → YA: map, TIDAK: forEach",
          "Jangan pernah menyimpan return value forEach ke variabel — selalu undefined",
          "filter().map() lebih clear dari single reduce yang kompleks untuk kasus sederhana",
          "Urutan: filter dulu (kurangi item), baru map (transform) — lebih efisien",
        ],
      },
    },
  ],
};

export default data;
