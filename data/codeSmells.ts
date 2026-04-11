import type { SectionData } from "@/types";

const data: SectionData = {
  id: "react-code-smells",
  sectionNumber: 13,
  title: "Code Smells & Anti-Patterns",
  description:
    "Code smell adalah tanda bahwa ada yang tidak beres di kode kamu — bukan bug, tapi pattern yang membuat kode sulit dipahami, di-test, atau di-maintain. Kenali mereka sebelum masuk ke codebase production.",
  category: "react-nextjs",
  overview: {
    description: "Anti-pattern paling umum yang ditemukan di React/Next.js codebases. Menghindari ini dari awal jauh lebih mudah daripada refactor nanti.",
    rows: [
      { name: "useEffect overuse", syntax: "useEffect(fn, [derived])", returns: "—", mutates: false, useWhen: "JANGAN: derived state, transformasi data" },
      { name: "Prop drilling", syntax: "A→B→C→D (props)", returns: "—", mutates: false, useWhen: "JANGAN: lebih dari 2 level — pakai context" },
      { name: "Inline object/array props", syntax: "<C obj={{a:1}} />", returns: "—", mutates: false, useWhen: "JANGAN: buat ulang object di JSX — reference baru tiap render" },
      { name: "Index as key", syntax: "key={index}", returns: "—", mutates: false, useWhen: "JANGAN: list yang bisa di-reorder — pakai ID stabil" },
      { name: "any type", syntax: "prop: any", returns: "—", mutates: false, useWhen: "JANGAN: kehilangan semua manfaat TypeScript" },
      { name: "God Component", syntax: ">150 baris, >6 state", returns: "—", mutates: false, useWhen: "JANGAN: pecah ke sub-component dan custom hooks" },
    ],
  },
  content: [
    {
      id: "smell-useeffect",
      title: "useEffect yang Berlebihan",
      description:
        "useEffect adalah salah satu hook yang paling sering disalahgunakan. Banyak developer menggunakannya untuk semua yang 'perlu terjadi' — padahal sebagian besar kasus tidak memerlukan useEffect sama sekali.",
      examples: [
        {
          label: "Kasus yang TIDAK memerlukan useEffect",
          code: `// ── SMELL 1: Derived state pakai useEffect ──
// ❌ Salah: gunakan useEffect untuk kalkulasi dari state lain
function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0); // state redundant!

  useEffect(() => {
    setTotal(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  }, [items]); // anti-pattern: sync state via useEffect

  // ...
}

// ✅ Benar: derived state dihitung langsung (bukan state)
function Cart() {
  const [items, setItems] = useState<CartItem[]>([]);
  // Hitung langsung saat render — tidak perlu state atau effect
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  // ...
}

// ── SMELL 2: Transform data dari props dengan useEffect ──
// ❌ Salah
function UserList({ users }: { users: User[] }) {
  const [sortedUsers, setSortedUsers] = useState<User[]>([]);

  useEffect(() => {
    setSortedUsers([...users].sort((a, b) => a.name.localeCompare(b.name)));
  }, [users]);

  return <ul>{sortedUsers.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ✅ Benar: transform di render — tidak perlu state
function UserList({ users }: { users: User[] }) {
  const sortedUsers = [...users].sort((a, b) => a.name.localeCompare(b.name));
  // atau dengan useMemo jika users besar:
  // const sortedUsers = useMemo(
  //   () => [...users].sort((a, b) => a.name.localeCompare(b.name)),
  //   [users]
  // );
  return <ul>{sortedUsers.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ── SMELL 3: Fetch yang seharusnya pakai React Query/SWR ──
// ❌ Masalah: manual fetch dengan useEffect — banyak edge case
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetch("/api/products").then(r => r.json()).then(setProducts).finally(() => setLoading(false));
  }, []);
  // Tidak handle: race condition, error, stale data, refetch, cache...
}

// ✅ Gunakan React Query atau SWR untuk data fetching
import { useQuery } from "@tanstack/react-query";
function ProductList() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then(r => r.json()),
  });
  // Otomatis handle: caching, background refetch, loading/error states
}`,
        },
      ],
      callout: {
        type: "info",
        title: "Pertanyaan untuk diri sendiri sebelum pakai useEffect",
        content:
          "1. Apakah ini derived dari state/props? → Hitung langsung di render. 2. Apakah ini event handler? → Taruh di handler, bukan effect. 3. Apakah ini data fetching? → Gunakan React Query/SWR. 4. Apakah ini sinkronisasi dengan external system (DOM, WebSocket, timer)? → useEffect memang untuk ini.",
      },
    },
    {
      id: "smell-keys",
      title: "Keys yang Salah di List",
      description:
        "Key prop yang salah adalah salah satu bug paling sulit di-debug di React karena sering tidak menyebabkan error — hanya behavior yang aneh seperti state yang 'bocor' ke item yang berbeda.",
      examples: [
        {
          label: "Index sebagai key — kapan boleh, kapan tidak",
          code: `// ── MASALAH DENGAN INDEX AS KEY ──
// Saat list di-filter, di-reorder, atau item di-insert/hapus di tengah,
// React menggunakan key untuk identifikasi — index yang berubah = bug

// ❌ Bug klasik: filter list dengan index as key
const [items, setItems] = useState([
  { id: 1, text: "Item A" },
  { id: 2, text: "Item B" },
  { id: 3, text: "Item C" },
]);

// Setelah hapus "Item B": items = [{id:1,"A"}, {id:3,"C"}]
// index 0=A (sama), index 1=C (sebelumnya B!)
// React pikir item di index 1 masih "B" (hanya textnya berubah)
// Ini menyebabkan state/animation/focus yang salah

<ul>
  {items.map((item, index) => (
    <li key={index}>  {/* ❌ JANGAN */}
      <TodoItem item={item} />
    </li>
  ))}
</ul>

// ✅ Selalu gunakan ID yang stabil dan unik
<ul>
  {items.map(item => (
    <li key={item.id}>  {/* ✓ stabil meskipun order berubah */}
      <TodoItem item={item} />
    </li>
  ))}
</ul>

// ── KAPAN INDEX AMAN ──
// 1. List yang TIDAK pernah di-reorder, filter, atau hapus item tengah
// 2. List yang fully static (tidak berubah sama sekali)
// 3. List yang tidak punya stateful children (pure display)
const staticCategories = ["Pakaian", "Aksesoris", "Sepatu"];
staticCategories.map((cat, i) => (
  <span key={i}>{cat}</span>  // ✓ aman karena static
));

// ── GENERATE KEY UNTUK DATA TANPA ID ──
// Jika data dari API tidak punya ID unik:
import { useId } from "react";
function TagList({ tags }: { tags: string[] }) {
  const baseId = useId();
  return tags.map((tag, i) => (
    <Tag key={\`\${baseId}-\${i}\`} label={tag} />  // stabil + unik
  ));
}`,
        },
      ],
    },
    {
      id: "smell-typescript",
      title: "TypeScript Anti-Patterns",
      description:
        "TypeScript yang digunakan dengan buruk memberikan false sense of security tanpa manfaat. Anti-pattern ini membuat TypeScript tidak efektif atau bahkan berbahaya.",
      examples: [
        {
          label: "any, as, dan non-null assertion yang berlebihan",
          code: `// ── SMELL: any ──
// any = TypeScript off. Gunakan hanya sebagai last resort.

// ❌ Sangat buruk
function processData(data: any) {
  return data.user.name.toUpperCase(); // runtime error jika data berbeda
}

// ✅ Lebih baik: unknown + type guard
function processData(data: unknown) {
  if (
    typeof data === "object" && data !== null &&
    "user" in data &&
    typeof (data as { user: unknown }).user === "object"
  ) {
    // type-safe sekarang
  }
}

// ✅ Atau: define type yang proper
type ApiResponse = { user: { name: string } };
function processData(data: ApiResponse) {
  return data.user.name.toUpperCase(); // safe ✓
}

// ── SMELL: Type assertion berlebihan (as) ──
// as tidak melakukan runtime check — bisa menipu compiler!

// ❌ Berbahaya: memaksa tipe yang salah
const user = fetchUser() as User; // jika fetchUser() return null → crash!
console.log(user.name); // runtime error jika user ternyata null

// ✅ Lebih baik: proper return type + null check
async function getUser(): Promise<User | null> {
  return fetchUser();
}
const user = await getUser();
if (!user) return; // guard
console.log(user.name); // TypeScript tahu ini pasti User

// ── SMELL: Non-null assertion ! berlebihan ──
// ❌ Menambahkan ! untuk "diam-in" TypeScript
const username = user!.profile!.name!; // bom waktu

// ✅ Optional chaining + nullish coalescing
const username = user?.profile?.name ?? "Anonymous";

// ── TYPE YANG LEBIH EKSPRESIF ──

// ❌ Tipe terlalu generic
type Config = {
  theme: string;    // bisa "apapun"
  size: number;     // bisa angka apapun
  mode: string;     // tidak jelas
};

// ✅ Union types yang precise — autocomplete dan validation gratis
type Config = {
  theme: "light" | "dark" | "system";
  size: "sm" | "md" | "lg";
  mode: "read" | "write" | "admin";
};`,
        },
        {
          label: "Pattern TypeScript yang dianjurkan",
          code: `// ── DISCRIMINATED UNION: handle multiple states dengan aman ──
type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function useApiData<T>(url: string): RequestState<T> {
  const [state, setState] = useState<RequestState<T>>({ status: "idle" });
  // ...
  return state;
}

// Usage — TypeScript enforce exhaustive handling
function ProductDisplay() {
  const state = useApiData<Product>("/api/product/1");

  switch (state.status) {
    case "idle":    return <button>Load</button>;
    case "loading": return <Spinner />;
    case "error":   return <Error message={state.message} />; // state.message tersedia
    case "success": return <Product data={state.data} />;    // state.data tersedia
    // TypeScript error jika ada case yang tidak ditangani
  }
}

// ── CONST ASSERTION: hindari type widening ──
// ❌ TypeScript infer type terlalu lebar
const DIRECTIONS = ["north", "south", "east", "west"];
// type: string[] — kehilangan info spesifik

// ✅ as const: preserve literal types
const DIRECTIONS = ["north", "south", "east", "west"] as const;
// type: readonly ["north", "south", "east", "west"]
type Direction = typeof DIRECTIONS[number]; // "north" | "south" | "east" | "west"

// ── SATISFIES OPERATOR (TS 4.9+) ──
// Validasi tipe tanpa widening
const themeConfig = {
  primary: "#E8271A",
  secondary: "#141414",
  text: "#f0ede8",
} satisfies Record<string, string>;
// Jika ada property yang bukan string → error
// Tapi themeConfig masih punya literal types, bukan Record<string,string>`,
        },
      ],
    },
    {
      id: "smell-state",
      title: "State Management Anti-Patterns",
      description:
        "State yang tidak terorganisir adalah sumber bug yang paling sulit dilacak. Terlalu sedikit state = data tidak sync. Terlalu banyak state = performance buruk dan bug yang aneh.",
      examples: [
        {
          label: "State yang tidak perlu dan state yang salah tempat",
          code: `// ── SMELL: Terlalu banyak state terpisah yang berkaitan ──
// ❌ Buruk: 3 state yang selalu berubah bersama
const [isLoading, setIsLoading] = useState(false);
const [data, setData] = useState<User | null>(null);
const [error, setError] = useState<string | null>(null);
// Setiap update butuh set 3 state — rentan inconsistency

// ✅ Lebih baik: gabungkan ke satu state object
type FetchState<T> = 
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

const [fetchState, setFetchState] = useState<FetchState<User>>({ status: "idle" });
// Satu setState → selalu konsisten

// ── SMELL: State yang harusnya URL ──
// URL adalah sumber kebenaran untuk navigasi state
// ❌ Buruk: filter/sort/page di state component — tidak shareable, tidak bookmarkable
const [page, setPage] = useState(1);
const [sort, setSort] = useState("price-asc");
const [category, setCategory] = useState("all");

// ✅ Lebih baik: searchParams sebagai state
// URL: /products?page=2&sort=price-asc&category=fashion
import { useSearchParams } from "next/navigation";
function ProductPage() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page") ?? "1");
  const sort = searchParams.get("sort") ?? "price-asc";
  // Sekarang URL bisa di-share, di-bookmark, di-back/forward!
}

// ── SMELL: State server yang harusnya pakai React Query/Zustand ──
// ❌ Buruk: menyimpan data dari server di useState
const [user, setUser] = useState<User | null>(null);
const [products, setProducts] = useState<Product[]>([]);
const [cart, setCart] = useState<CartItem[]>([]);
// Semua fetch manual, tidak ada caching, tidak ada revalidation

// ✅ Lebih baik:
// - Server data (products, user profile) → React Query / SWR
// - Client-only state (cart, UI prefs) → Zustand dengan persist
// - URL state (filter, page) → useSearchParams`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: "smell-ex-1",
      number: 1,
      title: "Identifikasi dan Perbaiki 5 Code Smells",
      difficulty: "advanced",
      description:
        "Component berikut mengandung setidaknya 5 code smells yang berbeda. Identifikasi semuanya dan refactor menjadi kode yang clean.",
      starterCode: [
        "// Component dengan banyak masalah — identifikasi dan perbaiki semuanya!",
        "function SearchPage() {",
        "  const [query, setQuery] = useState('');",
        "  const [results, setResults] = useState([]);",
        "  const [filteredResults, setFilteredResults] = useState([]); // smell #1",
        "  const [isLoading, setIsLoading] = useState(false);",
        "  const [error, setError] = useState(null);",
        "",
        "  // smell #2",
        "  useEffect(() => {",
        "    setFilteredResults(results.filter(r => r.inStock));",
        "  }, [results]);",
        "",
        "  // smell #3",
        "  useEffect(() => {",
        "    if (!query) return;",
        "    setIsLoading(true);",
        "    fetch(`/api/search?q=${query}`)",
        "      .then(r => r.json())",
        "      .then(data => { setResults(data); setIsLoading(false); })",
        "      .catch(err => { setError(err.message); setIsLoading(false); });",
        "  }, [query]);",
        "",
        "  return (",
        "    <div>",
        "      <input value={query} onChange={e => setQuery(e.target.value)} />",
        "      {filteredResults.map((item, index) => ( // smell #4",
        "        <div key={index}>",
        "          <ResultCard item={item} style={{ padding: '16px', margin: '8px' }} /> {/* smell #5 */}",
        "        </div>",
        "      ))}",
        "    </div>",
        "  );",
        "}",
      ].join('\n'),
      hint: "Smell #1: redundant state. #2: derived state via useEffect. #3: manual fetch tanpa debounce. #4: index as key. #5: inline style object = reference baru tiap render.",
      solution: {
        code: [
          "import { useQuery } from '@tanstack/react-query';",
          "import { useDebounce } from '@/hooks/useDebounce';",
          "",
          "// Inline style di luar component = dibuat sekali, stabil",
          "const cardStyle: React.CSSProperties = { padding: '16px', margin: '8px' }; // fix #5",
          "",
          "function SearchPage() {",
          "  const [query, setQuery] = useState('');",
          "  const debouncedQuery = useDebounce(query, 300); // fix #3: debounce",
          "",
          "  // fix #3: React Query handle fetching, caching, loading/error state",
          "  const { data: results = [], isLoading, error } = useQuery({",
          "    queryKey: ['search', debouncedQuery],",
          "    queryFn: () => fetch(`/api/search?q=${debouncedQuery}`).then(r => {",
          "      if (!r.ok) throw new Error('Search failed');",
          "      return r.json();",
          "    }),",
          "    enabled: debouncedQuery.length > 0,",
          "  });",
          "",
          "  // fix #1 & #2: derived state langsung dihitung — tidak perlu state terpisah",
          "  const filteredResults = results.filter((r: SearchResult) => r.inStock);",
          "",
          "  if (error) return <ErrorMessage message={(error as Error).message} />;",
          "",
          "  return (",
          "    <div>",
          "      <input",
          "        value={query}",
          "        onChange={e => setQuery(e.target.value)}",
          "        placeholder='Cari produk...'",
          "      />",
          "      {isLoading && <Spinner />}",
          "      {filteredResults.map((item: SearchResult) => ( // fix #4: pakai ID",
          "        <div key={item.id}>",
          "          <ResultCard item={item} style={cardStyle} /> {/* fix #5: stable ref */}",
          "        </div>",
          "      ))}",
          "    </div>",
          "  );",
          "}",
        ].join('\n'),
        explanation:
          "Lima smell diperbaiki: (1) filteredResults tidak perlu jadi state — hitung langsung. (2) useEffect untuk derived state dihilangkan — kalkulasi inline. (3) Manual fetch diganti React Query + debounce untuk performance. (4) index as key diganti item.id yang stabil. (5) Inline object props dipindah ke konstanta di luar component untuk stable reference.",
        bestPractices: [
          "Derived state tidak perlu useState — hitung langsung saat render atau useMemo",
          "Debounce search query sebelum fetch — hindari request berlebihan",
          "React Query/SWR untuk server state — lebih robust dari manual useEffect fetch",
          "Key yang stabil (ID) untuk list yang bisa berubah",
          "Object/array yang di-pass sebagai prop harus stable reference — definisikan di luar component atau pakai useMemo",
        ],
      },
    },
  ],
};

export default data;
