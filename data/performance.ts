import type { SectionData } from "@/types";

const data: SectionData = {
  id: "react-performance",
  sectionNumber: 11,
  title: "Performance Optimization",
  description:
    "React sudah sangat cepat secara default. Optimization premature adalah sumber masalah — selalu measure dulu, optimize kedua. Tapi ada pola yang memang perlu kamu tahu agar tidak membuat aplikasi lambat dari awal.",
  category: "react-nextjs",
  overview: {
    description: "Tools dan teknik optimasi React dari yang paling sering dipakai hingga advanced. Urutan prioritas: hindari re-render yang tidak perlu → lazy load → memoize kalkulasi berat → virtualize list panjang.",
    rows: [
      { name: "React.memo", syntax: "memo(Component)", returns: "Component", mutates: false, useWhen: "Component sering re-render dengan props yang sama" },
      { name: "useMemo", syntax: "useMemo(() => expr, deps)", returns: "Cached value", mutates: false, useWhen: "Kalkulasi berat yang hasilnya sama jika deps tidak berubah" },
      { name: "useCallback", syntax: "useCallback(fn, deps)", returns: "Cached fn", mutates: false, useWhen: "Function di-pass ke memo child atau deps useEffect" },
      { name: "lazy + Suspense", syntax: "lazy(() => import(...))", returns: "Component", mutates: false, useWhen: "Code splitting — load component hanya saat dibutuhkan" },
      { name: "useTransition", syntax: "startTransition(fn)", returns: "—", mutates: false, useWhen: "Update UI yang tidak urgent — search, filter, dsb" },
      { name: "Key prop", syntax: "key={stableId}", returns: "—", mutates: false, useWhen: "List yang di-reorder — key stabil hindari DOM recreation" },
    ],
    glossary: [
      { term: "Re-render", definition: "Saat React memanggil function component kembali untuk menghasilkan JSX terbaru. Re-render ≠ DOM update — React membandingkan (reconcile) dulu sebelum update DOM." },
      { term: "Reconciliation", definition: "Proses React membandingkan virtual DOM lama dan baru untuk menentukan DOM mutation minimal yang diperlukan. Menggunakan algoritma diffing O(n)." },
      { term: "Memoization", definition: "Teknik caching hasil fungsi berdasarkan inputnya. Jika input sama, return cache. Di React: useMemo untuk value, useCallback untuk function, React.memo untuk component." },
      { term: "Hydration", definition: "Proses React mengambil alih HTML statik dari server dan menambahkan event listeners serta state. Terjadi setelah SSR/SSG." },
    ]
  },
  content: [
    {
      id: "perf-renders",
      title: "Memahami React Re-renders",
      description:
        "Component re-render terjadi ketika: (1) state berubah, (2) parent re-render, (3) context berubah. Kebanyakan re-render tidak masalah karena React sudah dioptimasi. Tapi re-render yang menyebabkan operasi berat atau re-render cascade bisa jadi masalah.",
      examples: [
        {
          label: "Mengapa component re-render dan cara tracenya",
          code: `// ── TRIGGER RE-RENDER ──
// 1. setState dipanggil (meski nilai sama!)
const [count, setCount] = useState(0);
setCount(0); // masih trigger re-render!

// Solusi: functional update dengan early return
setCount(prev => {
  if (prev === 0) return prev; // tidak trigger re-render
  return prev + 1;
});

// 2. Parent re-render → child re-render (tanpa memo)
function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>{count}</button>
      <ExpensiveChild /> {/* re-render setiap parent re-render! */}
    </>
  );
}

// Solusi: React.memo
const ExpensiveChild = React.memo(function ExpensiveChild() {
  console.log("ExpensiveChild render"); // hanya jika props berubah
  return <div>Expensive content</div>;
});

// 3. Object/array props selalu dianggap baru
function Parent() {
  return <Child options={{ theme: "dark" }} />; // object baru setiap render!
}

// Solusi: definisikan di luar component atau useMemo
const OPTIONS = { theme: "dark" }; // stabil — tidak recreate setiap render
function Parent() {
  return <Child options={OPTIONS} />;
}`,
        },
        {
          label: "useMemo dan useCallback — kapan pakai, kapan tidak",
          code: `// ── useMemo: memoize kalkulasi berat ──

// ❌ JANGAN memoize yang ringan — overhead useMemo lebih besar dari manfaatnya
const doubled = useMemo(() => count * 2, [count]); // terlalu sederhana!

// ✅ Gunakan useMemo untuk:
// 1. Kalkulasi berat dengan data besar
const sortedProducts = useMemo(
  () => [...products].sort((a, b) => a.price - b.price),
  [products] // hanya sort ulang jika products berubah
);

// 2. Referential equality untuk object yang di-pass ke memo child
const chartConfig = useMemo(
  () => ({ colors: theme.colors, fontFamily: theme.font }),
  [theme.colors, theme.font]
);

// ── useCallback: memoize function ──

// ❌ JANGAN pakai untuk semua handler — useCallback sendiri punya cost
const handleClick = useCallback(() => {
  setCount(c => c + 1);
}, []); // tidak perlu — tidak di-pass ke memo child

// ✅ Gunakan useCallback saat:
// 1. Function di-pass ke memo child
const handleItemSelect = useCallback((id: number) => {
  setSelectedId(id);
}, []); // stabil — ProductList.memo tidak re-render karena handler berubah

const ProductList = React.memo(({ onSelect }: { onSelect: (id: number) => void }) => {
  return <div onClick={() => onSelect(1)}>Product</div>;
});

// 2. Function sebagai dependency useEffect
const fetchData = useCallback(async () => {
  const data = await api.getProducts();
  setProducts(data);
}, []); // stabil identity

useEffect(() => {
  fetchData();
}, [fetchData]); // fetchData tidak berubah → effect tidak infinite loop`,
        },
      ],
      callout: {
        type: "warn",
        title: "Jangan over-optimize!",
        content:
          "useMemo dan useCallback bukan selalu lebih baik. Keduanya punya overhead (memory untuk cache + comparison). Rule of thumb: measure dulu dengan React DevTools Profiler. Hanya optimize jika ada masalah nyata. Premature optimization adalah penyebab 90% kode yang sulit dibaca.",
      },
    },
    {
      id: "perf-nextjs",
      title: "Next.js Performance Patterns",
      description:
        "Next.js menyediakan banyak tools built-in untuk performance. Memilih rendering strategy yang tepat adalah optimasi terbesar yang bisa kamu lakukan.",
      examples: [
        {
          label: "Static vs Dynamic rendering — pilih yang tepat",
          code: `// ── NEXT.JS RENDERING STRATEGIES ──

// 1. STATIC (SSG) — render di build time
// Terbaik untuk: landing page, blog, dokumentasi, catalog
// Waktu TTFB: paling cepat (served dari CDN/cache)
// async Server Component — default di Next.js App Router
export default async function ProductCatalogPage() {
  const products = await fetchProducts(); // dijalankan saat BUILD
  return <ProductList products={products} />;
}

// 2. STATIC dengan ISR — revalidate setelah N detik
export const revalidate = 3600; // rebuild setiap 1 jam
export default async function PricingPage() {
  const pricing = await fetchPricing();
  return <PricingTable pricing={pricing} />;
}

// 3. DYNAMIC — render setiap request
// Gunakan saat data HARUS real-time atau user-specific
import { cookies, headers } from "next/headers";
export const dynamic = "force-dynamic";
export default async function UserDashboard() {
  const session = await getSession(cookies());
  const data = await fetchUserData(session.userId);
  return <Dashboard data={data} />;
}

// 4. generateStaticParams — SSG untuk dynamic routes
// Render semua halaman produk saat build
export async function generateStaticParams() {
  const products = await fetchProductIds();
  return products.map(p => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await fetchProduct(params.id);
  return <ProductDetail product={product} />;
}`,
        },
        {
          label: "Image, Font, dan Script optimization",
          code: `// ── next/image: otomatis optimize gambar ──
import Image from "next/image";

// ❌ Jangan: img HTML biasa — tidak dioptimasi
<img src="/hero.jpg" alt="Hero" />

// ✅ next/image: WebP conversion, lazy loading, size hints
<Image
  src="/hero.jpg"
  alt="Hero banner"
  width={1200}
  height={600}
  priority          // Untuk above-the-fold images (LCP image!)
  placeholder="blur" // Blur placeholder saat loading
  quality={85}       // Kompresi (default 75)
/>

// Untuk dynamic images dari external URL:
// tambahkan domain di next.config.ts:
// images: { domains: ["cdn.example.com"] }

// ── next/font: zero CLS, tidak ada FOUT ──
import { Bebas_Neue, DM_Sans } from "next/font/google";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",      // fallback font dulu, ganti saat load
  variable: "--font-bebas",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
});

// Di layout.tsx — apply ke body
export default function RootLayout({ children }) {
  return (
    <html className={\`\${bebasNeue.variable} \${dmSans.variable}\`}>
      <body>{children}</body>
    </html>
  );
}

// ── next/script: kontrol kapan script di-load ──
import Script from "next/script";

// strategy="lazyOnload": load setelah semua resource lain
<Script src="https://analytics.example.com/script.js" strategy="lazyOnload" />

// strategy="beforeInteractive": load sebelum hydration (gunakan jarang)
// strategy="afterInteractive": default — load setelah hydration`,
        },
      ],
    },
    {
      id: "perf-bundle",
      title: "Bundle Size dan Code Splitting",
      description:
        "Bundle yang kecil = halaman yang lebih cepat di-load. Next.js sudah melakukan automatic code splitting per route, tapi ada pattern tambahan yang bisa kamu terapkan.",
      examples: [
        {
          label: "Dynamic imports dan lazy loading",
          code: `// ── React.lazy + Suspense (client-side) ──
import { lazy, Suspense } from "react";

// Komponen berat yang tidak perlu di-load awal
const HeavyChartComponent = lazy(() => import("@/components/HeavyChart"));
const RichTextEditor = lazy(() => import("@/components/Editor"));

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<ChartSkeleton />}>
        <HeavyChartComponent data={data} />
      </Suspense>
      <Suspense fallback={<EditorSkeleton />}>
        <RichTextEditor />
      </Suspense>
    </div>
  );
}

// ── Next.js dynamic() — dengan SSR control ──
import dynamic from "next/dynamic";

// Hanya load di client — komponen yang butuh window/browser API
const MapComponent = dynamic(() => import("@/components/Map"), {
  ssr: false,             // tidak di-render di server
  loading: () => <MapSkeleton />,
});

// ── Conditional loading — hanya load saat dibutuhkan ──
function ProductPage() {
  const [showReviews, setShowReviews] = useState(false);
  const ReviewSection = showReviews
    ? dynamic(() => import("@/components/ReviewSection"))
    : null;

  return (
    <div>
      <ProductInfo />
      <button onClick={() => setShowReviews(true)}>
        Lihat {reviewCount} ulasan
      </button>
      {ReviewSection && <ReviewSection productId={id} />}
    </div>
  );
}`,
        },
        {
          label: "Menghindari import yang memperbesar bundle",
          code: `// ── TREE SHAKING: import hanya yang dibutuhkan ──

// ❌ Import seluruh library — semua masuk bundle!
import _ from "lodash";
const result = _.groupBy(items, "category");

// ✅ Import hanya function yang dipakai
import groupBy from "lodash/groupBy";
// Atau lebih baik: tulis sendiri (tidak tambah dependency)
const grouped = items.reduce((acc, item) => {
  (acc[item.category] = acc[item.category] || []).push(item);
  return acc;
}, {});

// ── DATE LIBRARIES: date-fns jauh lebih ringan dari moment ──
// ❌ moment.js — 67KB! Tidak tree-shakeable
import moment from "moment";
moment().format("DD MMMM YYYY");

// ✅ date-fns — tree-shakeable, hanya import yang dipakai
import { format } from "date-fns";
import { id } from "date-fns/locale";
format(new Date(), "dd MMMM yyyy", { locale: id });

// ── ICON LIBRARIES: import spesifik ──
// ❌ Salah cara import — semua icons masuk bundle
import * as Icons from "lucide-react";
<Icons.Search />

// ✅ Named import — hanya Search yang masuk bundle
import { Search, X, ChevronDown } from "lucide-react";

// ── ANALISIS BUNDLE: cek apa yang membesar ──
// Jalankan: npx @next/bundle-analyzer
// Di next.config.ts:
// const withBundleAnalyzer = require("@next/bundle-analyzer")({
//   enabled: process.env.ANALYZE === "true",
// });
// export default withBundleAnalyzer(nextConfig);`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: "perf-ex-1",
      number: 1,
      title: "Fix Re-render yang Berlebihan",
      difficulty: "intermediate",
      description:
        "Component berikut punya masalah performance — ExpensiveList re-render setiap ProductPage re-render, bahkan saat props yang di-pass ke ExpensiveList tidak berubah.\n\nIdentifikasi masalahnya dan perbaiki menggunakan React.memo dan useCallback dengan benar.",
      starterCode: [
        "type Product = { id: number; name: string; price: number };",
        "",
        "// Komponen ini expensive — misalnya render ratusan items",
        "function ExpensiveList({",
        "  products,",
        "  onSelect,",
        "}: {",
        "  products: Product[];",
        "  onSelect: (id: number) => void;",
        "}) {",
        "  console.log('ExpensiveList rendered!');",
        "  return (",
        "    <ul>",
        "      {products.map(p => (",
        "        <li key={p.id} onClick={() => onSelect(p.id)}>",
        "          {p.name} — Rp {p.price.toLocaleString('id-ID')}",
        "        </li>",
        "      ))}",
        "    </ul>",
        "  );",
        "}",
        "",
        "function ProductPage() {",
        "  const [products] = useState<Product[]>([",
        "    { id: 1, name: 'Kaos', price: 150000 },",
        "    { id: 2, name: 'Celana', price: 300000 },",
        "  ]);",
        "  const [selectedId, setSelectedId] = useState<number | null>(null);",
        "  const [filterText, setFilterText] = useState('');",
        "",
        "  // BUG: handler ini dibuat ulang setiap render",
        "  const handleSelect = (id: number) => {",
        "    setSelectedId(id);",
        "  };",
        "",
        "  return (",
        "    <div>",
        "      <input",
        "        value={filterText}",
        "        onChange={e => setFilterText(e.target.value)}",
        "        placeholder='Filter...'",
        "      />",
        "      {/* BUG: ExpensiveList re-render setiap user ketik! */}",
        "      <ExpensiveList products={products} onSelect={handleSelect} />",
        "      {selectedId && <p>Selected: {selectedId}</p>}",
        "    </div>",
        "  );",
        "}",
      ].join('\n'),
      hint: "Dua langkah: (1) wrap ExpensiveList dengan React.memo, (2) wrap handleSelect dengan useCallback agar identity-nya stabil antar render.",
      solution: {
        code: [
          "type Product = { id: number; name: string; price: number };",
          "",
          "// ✅ Wrap dengan React.memo — skip re-render jika props sama",
          "const ExpensiveList = React.memo(function ExpensiveList({",
          "  products,",
          "  onSelect,",
          "}: {",
          "  products: Product[];",
          "  onSelect: (id: number) => void;",
          "}) {",
          "  console.log('ExpensiveList rendered!'); // sekarang hanya saat products berubah",
          "  return (",
          "    <ul>",
          "      {products.map(p => (",
          "        <li key={p.id} onClick={() => onSelect(p.id)}>",
          "          {p.name} — Rp {p.price.toLocaleString('id-ID')}",
          "        </li>",
          "      ))}",
          "    </ul>",
          "  );",
          "});",
          "",
          "function ProductPage() {",
          "  const [products] = useState<Product[]>([",
          "    { id: 1, name: 'Kaos', price: 150000 },",
          "    { id: 2, name: 'Celana', price: 300000 },",
          "  ]);",
          "  const [selectedId, setSelectedId] = useState<number | null>(null);",
          "  const [filterText, setFilterText] = useState('');",
          "",
          "  // ✅ useCallback: handleSelect identity stabil antar render",
          "  const handleSelect = useCallback((id: number) => {",
          "    setSelectedId(id);",
          "  }, []); // tidak ada deps — setSelectedId stabil dari useState",
          "",
          "  return (",
          "    <div>",
          "      <input",
          "        value={filterText}",
          "        onChange={e => setFilterText(e.target.value)}",
          "        placeholder='Filter...'",
          "      />",
          "      {/* Sekarang ExpensiveList TIDAK re-render saat filter berubah */}",
          "      <ExpensiveList products={products} onSelect={handleSelect} />",
          "      {selectedId && <p>Selected: {selectedId}</p>}",
          "    </div>",
          "  );",
          "}",
        ].join('\n'),
        explanation:
          "Tanpa React.memo, ExpensiveList re-render setiap kali ProductPage re-render (yaitu setiap user mengetik di filter). Dengan React.memo, React akan skip re-render jika products dan onSelect reference-nya sama. Tapi itu saja tidak cukup — handleSelect tanpa useCallback dibuat ulang setiap render (reference baru), sehingga memo check gagal. useCallback memastikan handleSelect punya identity yang stabil.",
        bestPractices: [
          "React.memo dan useCallback harus dipasang bersama agar efektif",
          "useState setter (setSelectedId) sudah stabil dari React — tidak perlu di deps useCallback",
          "Jangan wrap semua component dengan memo — hanya yang terbukti bermasalah",
          "Gunakan React DevTools Profiler untuk verify — bukan asumsi",
        ],
      },
    },
  ],
};

export default data;
