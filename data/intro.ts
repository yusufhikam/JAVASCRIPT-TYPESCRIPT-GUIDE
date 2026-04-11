import type { SectionData } from "@/types";

const data: SectionData = {
  id: "intro",
  sectionNumber: 0,
  title: "Mental Model",
  description:
    "Sebelum masuk ke syntax dan method, kamu perlu membangun cara berpikir yang benar. Kebanyakan developer junior bingung bukan karena tidak hafal method, tapi karena belum punya mental model yang solid.",
  category: "intro",
  content: [
    {
      id: "mm-whats-programming",
      title: "Programming = Transformasi Data",
      description:
        "Pada dasarnya, semua program yang kamu tulis hanya melakukan satu hal: menerima data, mentransformasinya, dan mengeluarkan data baru. Selebihnya adalah detail implementasi.",
      examples: [
        {
          label: "Data flow sederhana",
          code: `// INPUT → PROSES → OUTPUT
// Ini adalah inti dari semua program

// Contoh 1: UI component
// Input: array produk dari API
// Proses: filter yang tersedia + sort by harga
// Output: list produk yang ditampilkan di layar

// Contoh 2: form submission
// Input: data dari user (nama, email, password)
// Proses: validasi + hash password + simpan ke DB
// Output: user baru di database + redirect ke dashboard

// Contoh 3: search feature
// Input: query string dari user
// Proses: filter data berdasarkan query
// Output: array hasil yang matching`,
        },
      ],
    },
    {
      id: "mm-values-types",
      title: "Values, Types, dan References",
      description:
        "JavaScript punya dua kategori nilai: primitif (disalin langsung) dan object/array (disalin referensinya). Ini adalah sumber bug #1 bagi developer yang belum paham.",
      examples: [
        {
          label: "Primitive vs Reference — perbedaan krusial",
          code: `// ── PRIMITIF: number, string, boolean, null, undefined, symbol ──
// Disalin by VALUE — masing-masing punya salinan sendiri

let a = 5;
let b = a;  // b dapat SALINAN dari nilai a
b = 10;
console.log(a); // 5 — a TIDAK berubah
console.log(b); // 10

// String juga primitif
let name1 = "Yuka";
let name2 = name1;
name2 = "Rin";
console.log(name1); // "Yuka" — tidak terpengaruh

// ── REFERENCE: object, array, function ──
// Disalin by REFERENCE — keduanya menunjuk ke lokasi memori SAMA

const obj1 = { name: "Yuka", age: 24 };
const obj2 = obj1;  // obj2 menunjuk ke OBJECT YANG SAMA
obj2.name = "Rin";
console.log(obj1.name); // "Rin" — obj1 IKUT BERUBAH!

const arr1 = [1, 2, 3];
const arr2 = arr1;  // SAMA, bukan copy
arr2.push(4);
console.log(arr1); // [1, 2, 3, 4] — arr1 berubah!

// ── SOLUSI: buat copy eksplisit ──
const arr3 = [...arr1];  // shallow copy via spread
const obj3 = { ...obj1 }; // shallow copy object
arr3.push(99);
console.log(arr1); // [1, 2, 3, 4] — aman, tidak berubah`,
        },
        {
          label: "Equality: == vs === vs Object.is()",
          code: `// == (loose equality): konversi tipe dulu, baru compare
0 == false;   // true  ← BAHAYA
"" == false;  // true  ← BAHAYA
null == undefined; // true (satu pengecualian yang berguna)

// === (strict equality): tipe DAN nilai harus sama
0 === false;  // false ✓
"5" === 5;    // false ✓
null === undefined; // false ✓

// Object/array equality: membandingkan REFERENCE, bukan isi!
[1,2,3] === [1,2,3]; // false — dua array berbeda di memori
{} === {};           // false — dua object berbeda

// Cara bandingkan isi object/array:
JSON.stringify([1,2,3]) === JSON.stringify([1,2,3]); // true (simple)
// Untuk deep equal yang proper, gunakan library seperti lodash isEqual

// Object.is(): seperti === tapi handle NaN dan -0 dengan benar
Object.is(NaN, NaN); // true  (=== return false untuk NaN!)
Object.is(-0, 0);    // false (=== return true)

// ── ATURAN PRAKTIS ──
// Selalu gunakan === kecuali untuk: null == undefined check`,
        },
      ],
      callout: {
        type: "danger",
        title: "Aturan #1: Jangan pernah gunakan ==",
        content:
          "Gunakan === selalu. Satu-satunya pengecualian yang diterima banyak developer: (value == null) untuk mengecek null ATAU undefined sekaligus, tapi bahkan ini bisa diganti dengan (value === null || value === undefined) untuk kejelasan.",
      },
    },
    {
      id: "mm-mutation",
      title: "Mutation vs Immutability",
      description:
        "Mutasi adalah mengubah data yang sudah ada. Immutability adalah membuat data baru alih-alih mengubah yang lama. Di dunia React dan functional programming, immutability adalah standar.",
      examples: [
        {
          label: "Mutable vs Immutable approach",
          code: `// ── MUTABLE: mengubah data asli ──
const users = [
  { id: 1, name: "Yuka", score: 80 },
  { id: 2, name: "Rin",  score: 65 },
];

// ❌ Mutable — mengubah object asli
function addBonusMutable(users, bonus) {
  for (let i = 0; i < users.length; i++) {
    users[i].score += bonus; // MUTATE!
  }
  return users;
}
// Sekarang array asli berubah — sulit di-track, sumber bug di React

// ✅ Immutable — buat data baru
function addBonusImmutable(users, bonus) {
  return users.map(user => ({
    ...user,           // copy semua field yang ada
    score: user.score + bonus  // override hanya score
  }));
}
// Array asli tidak berubah, fungsi ini "pure"

// ── MENGAPA PENTING DI REACT ──
// React mendeteksi perubahan dengan membandingkan reference
// Jika kamu mutate state langsung, React tidak tahu ada perubahan
// dan UI tidak akan re-render!

// ❌ Jangan lakukan ini di React:
const [items, setItems] = useState([1, 2, 3]);
// items.push(4);   // MUTATE — React tidak detect!
// setItems(items); // Reference sama → no re-render

// ✅ Lakukan ini:
// setItems([...items, 4]); // Array baru → React detect → re-render`,
        },
      ],
      callout: {
        type: "tip",
        title: "Hafal: Array methods mana yang MUTATE vs yang AMAN",
        content:
          "MUTATE (hati-hati): push, pop, shift, unshift, splice, sort, reverse, fill. AMAN (return baru): map, filter, reduce, slice, concat, flatMap, toSorted, toReversed. Di React, selalu gunakan yang AMAN untuk state updates.",
      },
    },
    {
      id: "mm-sync-async",
      title: "Synchronous vs Asynchronous",
      description:
        "JavaScript berjalan single-threaded — hanya bisa mengerjakan satu hal dalam satu waktu. Namun dengan async, JavaScript bisa 'menunggu' operasi lambat (API, file) tanpa memblokir thread utama.",
      examples: [
        {
          label: "Sync vs Async — mental model dasar",
          code: `// ── SYNCHRONOUS: baris per baris, tunggu sampai selesai ──
console.log("1");
console.log("2");
console.log("3");
// Output: 1, 2, 3 — selalu berurutan

// ── ASYNCHRONOUS: tidak blokir, lanjut dulu ──
console.log("1");
setTimeout(() => console.log("2 (async)"), 0);
console.log("3");
// Output: 1, 3, 2 — "2" dicetak TERAKHIR meskipun delay 0ms!
// Ini karena setTimeout masuk ke event queue, dijalankan setelah
// call stack kosong

// ── PROMISE: promise = "janji" untuk nilai di masa depan ──
// States: pending → fulfilled | rejected

fetch("https://api.example.com/users") // returns Promise
  .then(res => res.json())             // saat fulfilled, proses response
  .then(data => console.log(data))     // saat json selesai
  .catch(err => console.error(err));   // saat ada error

// ── ASYNC/AWAIT: syntax yang lebih bersih untuk Promise ──
// Async function SELALU return Promise
async function getUsers() {
  try {
    const res = await fetch("https://api.example.com/users");
    // await: "tunggu" Promise resolve, tapi TIDAK memblokir thread
    const data = await res.json();
    return data; // Promise<data>
  } catch (error) {
    console.error("Gagal fetch:", error);
    throw error; // re-throw agar pemanggil bisa handle
  }
}

// ── KESALAHAN UMUM ──
// async function mengembalikan Promise, bukan nilai langsung!
const result = getUsers(); // Promise<User[]>, bukan User[]!
const users = await getUsers(); // User[] ✓ (hanya bisa di dalam async)`,
        },
      ],
      glossary: [
        {
          term: "Event Loop",
          definition:
            "Mekanisme JavaScript untuk mengelola eksekusi async. Event loop terus memeriksa apakah call stack kosong, lalu mengambil task dari queue untuk dijalankan.",
          example: "setTimeout, setInterval, Promise callbacks semua melalui event loop",
        },
        {
          term: "Call Stack",
          definition:
            "Struktur data LIFO (Last In First Out) yang melacak function calls yang sedang berjalan. Saat function dipanggil, ia push ke stack. Saat selesai, ia pop dari stack.",
        },
        {
          term: "Promise",
          definition:
            "Object yang merepresentasikan nilai yang mungkin belum tersedia. Memiliki 3 state: pending (belum selesai), fulfilled (berhasil), rejected (gagal).",
        },
      ],
    },
    {
      id: "mm-scope-closure",
      title: "Scope, Hoisting, dan Closure",
      description:
        "Scope menentukan di mana variabel bisa diakses. Closure adalah fitur JavaScript di mana inner function 'mengingat' variabel dari outer scope-nya meskipun outer function sudah selesai dieksekusi.",
      examples: [
        {
          label: "Scope dan var vs let vs const",
          code: `// ── var: function-scoped, di-hoist ──
function example() {
  console.log(x); // undefined (bukan error!) — var di-hoist
  var x = 5;
  console.log(x); // 5

  if (true) {
    var y = 10; // var tidak peduli block {}
  }
  console.log(y); // 10 — masih bisa diakses!
}

// ── let & const: block-scoped, TIDAK di-hoist ──
function betterExample() {
  // console.log(x); // ReferenceError — TDZ (Temporal Dead Zone)
  let x = 5;
  console.log(x); // 5

  if (true) {
    let y = 10; // hanya ada di dalam block ini
    const z = 20; // sama seperti let, tapi tidak bisa reassign
  }
  // console.log(y); // ReferenceError — di luar scope
}

// ── CLOSURE: function yang "ingat" scope di mana ia dibuat ──
function createCounter() {
  let count = 0; // variabel ini "ditangkap" oleh closure

  return {
    increment: () => { count++; },
    decrement: () => { count--; },
    getCount:  () => count,
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.getCount(); // 3
// count tidak bisa diakses langsung dari luar — data encapsulation!

// ── CLOSURE DI REACT ──
// useState, useEffect, event handlers semuanya menggunakan closure
function Counter() {
  const [count, setCount] = useState(0);
  
  // Handler ini "capture" nilai count dari saat ia dibuat
  const handleClick = () => {
    console.log(count); // selalu punya akses ke count terbaru
    setCount(count + 1);
  };
  
  return <button onClick={handleClick}>{count}</button>;
}`,
        },
      ],
      callout: {
        type: "tip",
        title: "Aturan sederhana: const by default, let jika perlu reassign",
        content:
          "Jangan pernah gunakan var di kode modern. Gunakan const untuk semua deklarasi, ganti ke let hanya jika variabel perlu di-reassign (loop counter, accumulator). const untuk array/object tidak berarti immutable — kamu masih bisa mengubah isinya, hanya tidak bisa reassign variabelnya.",
      },
    },
    {
      id: "mm-functions",
      title: "Functions: First-Class Citizens",
      description:
        "Di JavaScript, function adalah 'first-class citizen' — artinya function bisa disimpan di variabel, dioper sebagai argument, dan di-return dari function lain. Ini adalah fondasi dari higher-order functions dan functional programming.",
      examples: [
        {
          label: "Function declarations, expressions, dan arrow functions",
          code: `// ── 3 cara membuat function ──

// 1. Function Declaration — di-hoist, bisa dipanggil sebelum dideklarasi
function greet(name: string): string {
  return "Halo " + name;
}

// 2. Function Expression — TIDAK di-hoist
const greet2 = function(name: string): string {
  return "Halo " + name;
};

// 3. Arrow Function — syntax ringkas, this dari context luar
const greet3 = (name: string): string => "Halo " + name;
// Jika body satu ekspresi, return implisit (tanpa {} dan return)

// ── Arrow function: perhatian khusus dengan 'this' ──
const obj = {
  name: "Yuka",
  // Regular function: this = obj saat dipanggil sebagai method
  greetRegular: function() {
    return "Halo " + this.name; // "Halo Yuka" ✓
  },
  // Arrow function: this dari enclosing scope (bukan obj!)
  greetArrow: () => {
    return "Halo " + this.name; // "Halo undefined" ✗
  }
};

// ── HIGHER-ORDER FUNCTIONS ──
// Function yang menerima function lain sebagai argument atau return function

// Contoh: function yang menerima function (callback)
function doTwice(fn: () => void) {
  fn();
  fn();
}
doTwice(() => console.log("hello")); // "hello" dicetak 2x

// Contoh: function yang return function (factory/closure)
function multiplier(factor: number) {
  return (number: number) => number * factor; // return function!
}
const double = multiplier(2);
const triple = multiplier(3);
double(5); // 10
triple(5); // 15

// ── Di sinilah map, filter, reduce bekerja ──
// Mereka adalah higher-order functions yang menerima callback
[1,2,3].map(n => n * 2);       // callback: n => n * 2
[1,2,3].filter(n => n > 1);    // callback: n => n > 1`,
        },
      ],
    },
    {
      id: "mm-how-to-learn",
      title: "Cara Belajar yang Efektif",
      description:
        "Belajar programming bukan tentang menghafal syntax — melainkan tentang melatih cara berpikir. Berikut mental model untuk mempercepat proses belajar kamu.",
      examples: [
        {
          label: "Framework berpikir saat menghadapi masalah",
          code: `// Ketika dapat soal atau menemukan masalah, tanyakan:

// STEP 1: Apa INPUT-nya?
// - Tipe data apa? (array, object, string, number?)
// - Seperti apa strukturnya?
// - Apakah bisa kosong/null/undefined?

// STEP 2: Apa OUTPUT yang diharapkan?
// - Tipe data apa returnnya?
// - Perubahan apa yang terjadi?

// STEP 3: Apa TRANSFORMASI yang dibutuhkan?
// - Apakah perlu membuat data baru? → map/filter/reduce
// - Apakah perlu mencari sesuatu? → find/some/includes
// - Apakah perlu mengubah bentuk? → reduce/Object.fromEntries
// - Apakah perlu satu nilai dari banyak? → reduce

// CONTOH NYATA:
// Soal: "Dari array orders, hitung total revenue bulan ini
//        hanya dari orders yang status-nya 'completed'"

// INPUT:  Order[] — array of order objects
// OUTPUT: number — total revenue (satu angka)
// TRANSFORMASI:
//   1. filter: ambil hanya yang completed
//   2. reduce: jumlahkan amount-nya

type Order = { status: string; amount: number; date: string };
const orders: Order[] = [/* ... */];

const monthlyRevenue = orders
  .filter(o => o.status === "completed")
  .filter(o => new Date(o.date).getMonth() === new Date().getMonth())
  .reduce((sum, o) => sum + o.amount, 0);

// Kamu sudah bisa solve ini sebelum tahu semua method!
// Kunci: tahu TUJUAN dulu, baru cari tool yang tepat.`,
        },
      ],
      callout: {
        type: "info",
        title: "Cara membaca error message",
        content:
          "Jangan panik saat melihat error. Baca dari atas ke bawah: baris pertama adalah jenis error (TypeError, ReferenceError, SyntaxError), baris berikutnya adalah lokasi (file + line number), lalu stack trace. 90% error adalah: (1) typo nama variabel/function, (2) undefined/null saat diakses, (3) tipe data tidak sesuai yang diharapkan.",
      },
      glossary: [
        {
          term: "TypeError",
          definition:
            "Error saat operasi dilakukan pada nilai dengan tipe yang salah. Contoh: memanggil .map() pada undefined, atau mengakses property dari null.",
          example: "Cannot read properties of undefined (reading 'map')",
        },
        {
          term: "ReferenceError",
          definition:
            "Error saat mencoba mengakses variabel yang tidak terdefinisi di scope saat ini.",
          example: "variableName is not defined",
        },
        {
          term: "SyntaxError",
          definition:
            "Error saat parser tidak bisa membaca kode karena penulisan yang tidak valid. Biasanya kurung yang tidak tertutup, tanda koma yang hilang, dll.",
          example: "Unexpected token '}'",
        },
      ],
    },
  ],
  exercises: [],
};

export default data;
