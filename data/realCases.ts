import type { SectionData } from "@/types";

const data: SectionData = {
  id: "real-cases",
  sectionNumber: 7,
  category: "javascript",
  title: "Real Case Problems",
  description:
    "Masalah nyata yang kamu temui saat building aplikasi. Bukan teori — ini pattern yang dipakai setiap hari oleh developer yang berpengalaman.",

  content: [
    {
      id: "rc-minmax",
      title: "Cari Min / Max dari Array",
      description:
        "Mencari nilai terkecil/terbesar baik dari array primitif maupun array of objects.",
      examples: [
        {
          label: "Semua cara mencari min/max",
          code: `const scores = [45, 92, 78, 30, 65, 88];

// Cara 1: Math.min/max + spread (paling clean untuk primitif)
const min = Math.min(...scores); // 30
const max = Math.max(...scores); // 92

// ⚠️ Math.min/max + spread tidak cocok untuk array sangat besar
// (stack overflow jika array > ~100K items)

// Cara 2: reduce (lebih safe untuk array besar)
const minSafe = scores.reduce((a, b) => (a < b ? a : b));
const maxSafe = scores.reduce((a, b) => (a > b ? a : b));

// Cara 3: sort (dapat keduanya sekaligus, tapi O(n log n))
const sorted = [...scores].sort((a, b) => a - b);
const [smallest] = sorted;
const largest = sorted.at(-1)!;

// ─── Cari OBJECT dengan nilai min/max ─────────────────────
const products = [
  { id: 1, name: "Kaos",   price: 150000, stock: 10 },
  { id: 2, name: "Topi",   price: 80000,  stock: 0 },
  { id: 3, name: "Celana", price: 300000, stock: 5 },
  { id: 4, name: "Jaket",  price: 450000, stock: 3 },
];

// Produk termahal:
const mostExpensive = products.reduce((max, cur) =>
  cur.price > max.price ? cur : max
);
// { id: 4, name: "Jaket", price: 450000 }

// Produk termurah yang ada stoknya:
const cheapestInStock = products
  .filter((p) => p.stock > 0)
  .reduce((min, cur) => (cur.price < min.price ? cur : min));
// { id: 1, name: "Kaos", price: 150000 }`,
        },
      ],
    },
    {
      id: "rc-unique",
      title: "Hapus Duplikat",
      description: "Berbagai cara menghilangkan nilai ganda dari array.",
      examples: [
        {
          label: "Hapus duplikat primitif dan object",
          code: `// ─── Primitif: gunakan Set ────────────────────────────────
const tags = ["react", "css", "react", "js", "css", "ts"];
const unique = [...new Set(tags)];
// ["react", "css", "js", "ts"]

// ─── Objects by field: gunakan Map ────────────────────────
const users = [
  { id: 1, name: "Yuka" },
  { id: 2, name: "Rin" },
  { id: 1, name: "Yuka" }, // duplikat!
];
const uniqueUsers = [
  ...new Map(users.map((u) => [u.id, u])).values()
];
// [{ id: 1, name: "Yuka" }, { id: 2, name: "Rin" }]

// ─── Cara manual: filter + indexOf ────────────────────────
// Untuk kasus di mana Set tidak tersedia atau butuh custom logic
const uniqueManual = tags.filter((tag, i) => tags.indexOf(tag) === i);
// Hanya simpan item di index pertama kemunculannya`,
        },
      ],
    },
    {
      id: "rc-group",
      title: "Group Data by Key",
      description:
        "Mengorganisir array of objects menjadi object yang dikelompokkan berdasarkan field tertentu.",
      examples: [
        {
          label: "Group by field dengan reduce",
          code: `const orders = [
  { id: 1, status: "pending",   amount: 150000 },
  { id: 2, status: "completed", amount: 300000 },
  { id: 3, status: "pending",   amount: 75000 },
  { id: 4, status: "cancelled", amount: 200000 },
  { id: 5, status: "completed", amount: 450000 },
];

type Order = typeof orders[0];

// Group by status:
const grouped = orders.reduce<Record<string, Order[]>>((acc, order) => {
  const key = order.status;
  acc[key] = acc[key] ? [...acc[key], order] : [order];
  return acc;
}, {});
// {
//   pending:   [{ id:1 }, { id:3 }],
//   completed: [{ id:2 }, { id:5 }],
//   cancelled: [{ id:4 }]
// }

// Hitung total per group:
const totalByStatus = Object.fromEntries(
  Object.entries(grouped).map(([status, orders]) => [
    status,
    orders.reduce((sum, o) => sum + o.amount, 0),
  ])
);
// { pending: 225000, completed: 750000, cancelled: 200000 }`,
        },
      ],
    },
    {
      id: "rc-transform",
      title: "Transform API Response",
      description:
        "API sering mengembalikan format yang berbeda dari yang dibutuhkan UI. Transform adalah pekerjaan sehari-hari.",
      examples: [
        {
          label: "Normalize API response ke UI format",
          code: `// Data dari API (snake_case, inconsistent types)
type ApiUser = {
  user_id: number;
  full_name: string;
  is_active: 0 | 1;
  created_at: string;
  profile: { avatar_url: string | null } | null;
};

// Format yang dibutuhkan UI (camelCase, proper types)
type UIUser = {
  id: number;
  name: string;
  isActive: boolean;
  joinDate: string;
  avatarUrl: string;
};

const DEFAULT_AVATAR = "/images/default-avatar.png";

function normalizeUser(api: ApiUser): UIUser {
  return {
    id:        api.user_id,
    name:      api.full_name,
    isActive:  api.is_active === 1,
    joinDate:  new Date(api.created_at).toLocaleDateString("id-ID"),
    avatarUrl: api.profile?.avatar_url ?? DEFAULT_AVATAR,
  };
}

// Normalize array sekaligus:
function normalizeUsers(apiUsers: ApiUser[]): UIUser[] {
  return apiUsers.map(normalizeUser);
}`,
        },
      ],
      callout: {
        type: "tip",
        title: "Selalu pisahkan normalize function",
        content:
          "Buat fungsi normalizer terpisah (bukan inline di fetch/useQuery). Ini membuatnya testable, reusable, dan mudah diubah saat API berubah format.",
      },
    },
  ],

  exercises: [
    {
      id: "rc-ex-1",
      number: 1,
      title: "Implementasi Simple Search Engine",
      difficulty: "intermediate",
      description: "Buat fungsi `searchProducts(products, query, fields)` yang memfilter produk berdasarkan query string. Search harus:\n- Case-insensitive\n- Mencari di multiple fields yang ditentukan\n- Return produk yang cocok di SALAH SATU field (OR, bukan AND)\n- Trim query sebelum search",
      starterCode: `type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  tags: string[];
};

function searchProducts(
  products: Product[],
  query: string,
  fields: (keyof Product)[]
): Product[] {
  // tuliskan solusimu
}

const products: Product[] = [
  { id: 1, name: "React Hoodie", description: "Comfortable hoodie for devs", category: "fashion", tags: ["react", "dev"] },
  { id: 2, name: "TypeScript Mug", description: "Coffee mug with TS logo", category: "accessories", tags: ["typescript", "coffee"] },
  { id: 3, name: "Next.js Poster", description: "Wall art for your workspace", category: "decoration", tags: ["nextjs", "art"] },
];

console.log(searchProducts(products, "react", ["name", "description", "tags"]));`,
      hint: "Loop setiap product, lalu cek apakah query match di salah satu field. Untuk field array (tags), gunakan some().",
      solution: {
        code: `type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  tags: string[];
};

function searchProducts(
  products: Product[],
  query: string,
  fields: (keyof Product)[]
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) return products; // empty query = return semua

  return products.filter((product) =>
    fields.some((field) => {
      const value = product[field];

      // Handle array fields (tags)
      if (Array.isArray(value)) {
        return value.some((v) =>
          String(v).toLowerCase().includes(normalizedQuery)
        );
      }

      // Handle string/number fields
      return String(value).toLowerCase().includes(normalizedQuery);
    })
  );
}

const products: Product[] = [
  { id: 1, name: "React Hoodie", description: "Comfortable hoodie for devs", category: "fashion", tags: ["react", "dev"] },
  { id: 2, name: "TypeScript Mug", description: "Coffee mug with TS logo", category: "accessories", tags: ["typescript", "coffee"] },
  { id: 3, name: "Next.js Poster", description: "Wall art for your workspace", category: "decoration", tags: ["nextjs", "art"] },
];

// Search "react" di name, description, dan tags
console.log(searchProducts(products, "react", ["name", "tags"]));
// [{ id: 1, name: "React Hoodie" }]

// Search "dev" 
console.log(searchProducts(products, "dev", ["description", "tags"]));
// [{ id: 1 }] — "dev" di description dan tags`,
        explanation:
          "Nested some() adalah pattern yang powerful: fields.some() = cocok di salah satu field, Array.isArray check untuk handle field yang berupa array. Normalize query dan value ke lowercase sebelum compare — jangan lupa ini!",
        bestPractices: [
          "Guard dengan empty query check — return semua jika query kosong",
          "Normalize KEDUANYA: query dan value sebelum compare (toLowerCase)",
          "Array.isArray() guard membuat fungsi robust untuk field yang bisa string atau array",
          "keyof Product membuat TypeScript validate bahwa fields yang dikirim valid",
        ],
      },
    },
    {
      id: "rc-ex-2",
      number: 2,
      title: "Kalkulasi Statistik Array",
      difficulty: "intermediate",
      description: "Buat fungsi `calculateStats(numbers: number[]): Stats` yang mengembalikan statistik lengkap dari array angka dalam SATU pass (satu reduce, bukan multiple passes).\n\nStats yang dibutuhkan:\n- `min`, `max`\n- `sum`, `avg` (average/rata-rata)\n- `count` (panjang array)\n- `median` (nilai tengah)",
      starterCode: `type Stats = {
  min: number;
  max: number;
  sum: number;
  avg: number;
  count: number;
  median: number;
};

function calculateStats(numbers: number[]): Stats {
  // tuliskan solusimu
  // Bonus: satu reduce untuk min, max, sum — median perlu sort terpisah
}

console.log(calculateStats([4, 1, 7, 2, 9, 3, 6]));`,
      solution: {
        code: `type Stats = {
  min: number;
  max: number;
  sum: number;
  avg: number;
  count: number;
  median: number;
};

function calculateStats(numbers: number[]): Stats {
  if (numbers.length === 0) {
    throw new Error("Cannot calculate stats of empty array");
  }

  const count = numbers.length;

  // Satu reduce untuk min, max, sum sekaligus
  const { min, max, sum } = numbers.reduce(
    (acc, n) => ({
      min: Math.min(acc.min, n),
      max: Math.max(acc.max, n),
      sum: acc.sum + n,
    }),
    { min: Infinity, max: -Infinity, sum: 0 }
  );

  // Median butuh sorted array — tidak bisa in-place
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(count / 2);
  const median =
    count % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2 // rata-rata dua tengah
      : sorted[mid];

  return { min, max, sum, avg: sum / count, count, median };
}

console.log(calculateStats([4, 1, 7, 2, 9, 3, 6]));
// { min: 1, max: 9, sum: 32, avg: 4.57, count: 7, median: 4 }

console.log(calculateStats([1, 2, 3, 4]));
// { min: 1, max: 4, sum: 10, avg: 2.5, count: 4, median: 2.5 }`,
        explanation:
          "Gunakan Infinity dan -Infinity sebagai initial values untuk min/max agar aman dengan semua angka. Median memerlukan sorted array — ini tidak bisa diintegrasikan ke reduce tanpa kompleksitas berlebihan, jadi dipisah. Destruktur hasil reduce untuk readability.",
        bestPractices: [
          "Throw error untuk empty array — jangan return NaN atau undefined yang diam-diam buggy",
          "Infinity/-Infinity sebagai initial min/max lebih aman dari numbers[0] jika array bisa kosong",
          "Gabungkan kalkulasi serupa dalam satu reduce untuk efficiency (satu pass = O(n))",
          "Median perlu sort terpisah — tidak perlu dipaksakan dalam satu reduce, readability lebih penting",
        ],
      },
    },
    {
      id: "rc-ex-3",
      number: 3,
      title: "Method Chaining Pipeline — Produk Terfeatured",
      difficulty: "advanced",
      description: "Buat fungsi `getFeaturedProducts(products, options)` yang menerapkan pipeline filtering, sorting, dan transformasi dalam satu method chain yang readable.\n\nRequirements:\n- Filter berdasarkan category (opsional)\n- Filter hanya yang stoknya > 0\n- Filter rating >= minRating (default 4.0)\n- Sort berdasarkan sortBy field (rating atau price)\n- Limit jumlah hasil\n- Transform ke UIProduct format",
      starterCode: `type Product = {
  id: number;
  name: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
};

type UIProduct = {
  id: number;
  name: string;
  formattedPrice: string;
  rating: string;
  badge: "Top Rated" | "Available" | null;
};

type FeaturedOptions = {
  category?: string;
  minRating?: number;
  sortBy?: "rating" | "price";
  limit?: number;
};

function getFeaturedProducts(
  products: Product[],
  options: FeaturedOptions = {}
): UIProduct[] {
  // tuliskan method chain di sini
}`,
      solution: {
        code: `type Product = {
  id: number;
  name: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
};

type UIProduct = {
  id: number;
  name: string;
  formattedPrice: string;
  rating: string;
  badge: "Top Rated" | "Available" | null;
};

type FeaturedOptions = {
  category?: string;
  minRating?: number;
  sortBy?: "rating" | "price";
  limit?: number;
};

function getFeaturedProducts(
  products: Product[],
  options: FeaturedOptions = {}
): UIProduct[] {
  const {
    category,
    minRating = 4.0,
    sortBy = "rating",
    limit = 10,
  } = options;

  return products
    // 1. Filter kategori (skip jika undefined)
    .filter((p) => !category || p.category === category)
    // 2. Filter ada stok
    .filter((p) => p.stock > 0)
    // 3. Filter rating minimum
    .filter((p) => p.rating >= minRating)
    // 4. Sort (spread dulu untuk immutable)
    .toSorted((a, b) =>
      sortBy === "rating" ? b.rating - a.rating : a.price - b.price
    )
    // 5. Limit hasil
    .slice(0, limit)
    // 6. Transform ke UIProduct
    .map((p) => ({
      id: p.id,
      name: p.name,
      formattedPrice: \`Rp \${p.price.toLocaleString("id-ID")}\`,
      rating: p.rating.toFixed(1),
      badge: p.rating >= 4.8 ? "Top Rated" : p.stock < 5 ? "Available" : null,
    }));
}

// Usage:
const products: Product[] = [
  { id: 1, name: "Jaket Premium", price: 450000, rating: 4.9, stock: 3, category: "fashion" },
  { id: 2, name: "Kaos Basic",    price: 120000, rating: 4.2, stock: 50, category: "fashion" },
  { id: 3, name: "Tas Selempang", price: 200000, rating: 4.7, stock: 0, category: "accessories" },
];

console.log(getFeaturedProducts(products, { category: "fashion", limit: 5 }));`,
        explanation:
          "Setiap step dalam chain punya satu tanggung jawab. Urutan filter → sort → slice → map adalah pola yang optimal: saring dulu (kurangi data), sort (kurang relevan untuk data besar), limit (kurangi lebih jauh), baru transform (transform hanya yang lolos). !category || p.category === category adalah idiom untuk 'skip filter jika tidak ada value'.",
        bestPractices: [
          "Urutan optimal: filter (reduce) → sort → slice (reduce lagi) → map (transform)",
          "Destructure options dengan default values di awal fungsi untuk readability",
          "!category || p.category === category: idiom clean untuk optional filter",
          "toSorted() (ES2023) atau [...arr].sort() untuk immutable sort — hindari sort() langsung",
          "Setiap step chain = satu tanggung jawab, mudah untuk debug satu step di tengah",
        ],
      },
    },
  ],
};

export default data;
