import type { SectionData } from "@/types";

const data: SectionData = {
  id: "react-seo",
  sectionNumber: 12,
  title: "SEO di Next.js",
  description:
    "SEO di Next.js sudah jauh lebih mudah dari React murni karena Next.js support Server-Side Rendering. Tapi ada pattern dan tooling spesifik yang perlu kamu kuasai untuk hasil optimal.",
  category: "react-nextjs",
  overview: {
    description: "Next.js Metadata API dan teknik SEO modern. Core Web Vitals (LCP, CLS, FID/INP) adalah metrik yang langsung mempengaruhi Google ranking. Pahami ketiganya.",
    rows: [
      { name: "Metadata export", syntax: "export const metadata: Metadata", returns: "—", mutates: false, useWhen: "Static metadata — judul, deskripsi, OG tags" },
      { name: "generateMetadata()", syntax: "async function generateMetadata()", returns: "Metadata", mutates: false, useWhen: "Dynamic metadata berdasarkan params/data" },
      { name: "next/og", syntax: "ImageResponse", returns: "Image", mutates: false, useWhen: "Generate Open Graph image secara dinamis" },
      { name: "Sitemap", syntax: "sitemap.ts", returns: "MetadataRoute.Sitemap", mutates: false, useWhen: "Daftarkan semua URL ke search engine" },
      { name: "robots.txt", syntax: "robots.ts", returns: "MetadataRoute.Robots", mutates: false, useWhen: "Kontrol apa yang di-crawl crawler" },
      { name: "JSON-LD", syntax: "application/ld+json script", returns: "—", mutates: false, useWhen: "Structured data untuk rich snippets di Google" },
    ],
    glossary: [
      { term: "Core Web Vitals", definition: "Metrik Google untuk mengukur pengalaman user: LCP (Largest Contentful Paint, target <2.5s), CLS (Cumulative Layout Shift, target <0.1), INP (Interaction to Next Paint, target <200ms)." },
      { term: "Open Graph (OG)", definition: "Protokol metadata untuk mengontrol tampilan saat link di-share di social media (Facebook, Twitter, WhatsApp). Tanpa OG tags, social media hanya ambil teks sembarang." },
      { term: "Structured Data (JSON-LD)", definition: "Format data terstruktur yang Google gunakan untuk menampilkan rich snippets di hasil pencarian (bintang rating, harga, FAQ, dll)." },
      { term: "Crawlability", definition: "Kemampuan search engine bot untuk mengakses dan membaca konten halaman. SSR/SSG jauh lebih baik dari CSR untuk crawlability." },
    ]
  },
  content: [
    {
      id: "seo-metadata",
      title: "Metadata API — Title, Description, OG Tags",
      description:
        "Next.js 13+ punya Metadata API yang powerful dan type-safe. Gunakan untuk mengatur semua meta tags yang penting untuk SEO dan social sharing.",
      examples: [
        {
          label: "Static dan dynamic metadata",
          code: `// ── STATIC METADATA (di layout.tsx atau page.tsx) ──
import type { Metadata } from "next";

// Metadata di layout.tsx = default untuk semua child pages
// Bisa di-override di masing-masing page
export const metadata: Metadata = {
  // ── Title ──
  title: {
    default: "Toko Yuka — Fashion Terbaik Indonesia",
    template: "%s | Toko Yuka",  // "%s" diganti judul spesifik page
  },

  // ── Description ──
  description: "Temukan koleksi fashion terlengkap dengan harga terbaik. Gratis ongkir ke seluruh Indonesia.",
  keywords: ["fashion", "baju online", "celana", "indonesia"],

  // ── Open Graph (Facebook, WhatsApp, LinkedIn) ──
  openGraph: {
    title: "Toko Yuka — Fashion Terbaik Indonesia",
    description: "Koleksi fashion terlengkap, harga terbaik.",
    url: "https://tokoyuka.com",
    siteName: "Toko Yuka",
    images: [
      {
        url: "https://tokoyuka.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Toko Yuka",
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  // ── Twitter Card ──
  twitter: {
    card: "summary_large_image",
    title: "Toko Yuka",
    description: "Fashion terbaik Indonesia",
    images: ["https://tokoyuka.com/og-image.jpg"],
  },

  // ── Robots ──
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  // ── Canonical URL ──
  alternates: {
    canonical: "https://tokoyuka.com",
  },
};

// ── DYNAMIC METADATA (untuk halaman produk, blog, dsb) ──
interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  // Jika tidak ditemukan, return minimal metadata
  if (!product) {
    return {
      title: "Produk tidak ditemukan",
      robots: { index: false }, // jangan index halaman 404
    };
  }

  return {
    title: product.name,  // template dari layout: "Nama Produk | Toko Yuka"
    description: product.description.substring(0, 160), // max 160 karakter
    openGraph: {
      title: product.name,
      description: product.description.substring(0, 160),
      images: [{ url: product.imageUrl, width: 800, height: 800 }],
      type: "article",
    },
    alternates: {
      canonical: \`https://tokoyuka.com/products/\${slug}\`,
    },
  };
}`,
        },
      ],
    },
    {
      id: "seo-structured-data",
      title: "Structured Data dan JSON-LD",
      description:
        "JSON-LD adalah cara memberitahu Google tentang struktur konten kamu. Hasilnya: rich snippets di hasil pencarian — bintang rating, harga, FAQ, breadcrumb, dan lainnya.",
      examples: [
        {
          label: "JSON-LD untuk produk dan breadcrumb",
          code: `// ── JSON-LD UNTUK PRODUK ──
// Memungkinkan Google menampilkan harga, rating, ketersediaan di search results

function ProductJsonLd({ product }: { product: Product }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "IDR",
      availability: product.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Toko Yuka",
      },
    },
    aggregateRating: product.reviewCount > 0 ? {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    } : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ── JSON-LD UNTUK BREADCRUMB ──
function BreadcrumbJsonLd({ items }: { items: { label: string; url: string }[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ── PENGGUNAAN DI PAGE ──
export default async function ProductPage({ params }) {
  const product = await fetchProduct(params.slug);
  return (
    <>
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd items={[
        { label: "Home", url: "https://tokoyuka.com" },
        { label: "Fashion", url: "https://tokoyuka.com/fashion" },
        { label: product.name, url: \`https://tokoyuka.com/products/\${product.slug}\` },
      ]} />
      <ProductDetail product={product} />
    </>
  );
}`,
        },
        {
          label: "Sitemap dan robots.txt",
          code: `// ── app/sitemap.ts — auto generate sitemap.xml ──
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetchAllProducts();
  const categories = await fetchAllCategories();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: "https://tokoyuka.com",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://tokoyuka.com/products",
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
  ];

  // Dynamic product pages
  const productPages: MetadataRoute.Sitemap = products.map(product => ({
    url: \`https://tokoyuka.com/products/\${product.slug}\`,
    lastModified: product.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...productPages];
}

// ── app/robots.ts — kontrol crawler ──
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/checkout/", "/_next/"],
      },
    ],
    sitemap: "https://tokoyuka.com/sitemap.xml",
    host: "https://tokoyuka.com",
  };
}`,
        },
      ],
    },
    {
      id: "seo-cwv",
      title: "Core Web Vitals — LCP, CLS, INP",
      description:
        "Core Web Vitals adalah metrik Google yang langsung mempengaruhi ranking. Pahami masing-masing dan cara memperbaikinya di Next.js.",
      examples: [
        {
          label: "LCP, CLS, INP — definisi dan solusi",
          code: `// ── LCP: Largest Contentful Paint ──
// Berapa lama konten terbesar (biasanya hero image/text) muncul
// Target: < 2.5 detik

// Penyebab LCP lambat & solusinya:

// 1. Hero image tidak dioptimasi
// ❌ Masalah: gambar besar, format lama
<img src="/hero.jpg" /> // 2MB JPEG, tidak lazy-load preload

// ✅ Solusi: next/image dengan priority
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority />
// next/image otomatis: WebP conversion, responsive sizes, preload hint

// 2. Font menyebabkan render block
// ❌ Masalah: font dari CDN external tanpa preconnect
<link href="https://fonts.googleapis.com/..." />

// ✅ Solusi: next/font — di-host langsung, nol FOUT
import { DM_Sans } from "next/font/google";
const dmSans = DM_Sans({ subsets: ["latin"] }); // didownload saat build

// 3. Server response lambat
// ❌ Masalah: SSR setiap request + database query lambat
export const dynamic = "force-dynamic"; // setiap request fetch dari DB

// ✅ Solusi: Static + revalidate, atau cache database query
export const revalidate = 60; // cache 60 detik
// atau: React cache() untuk deduplikasi query

// ── CLS: Cumulative Layout Shift ──
// Seberapa banyak konten "melompat" saat halaman dimuat
// Target: < 0.1

// Penyebab CLS & solusinya:

// 1. Image tanpa dimensi
// ❌ Masalah: browser tidak tahu ukuran sebelum gambar load
<img src="/product.jpg" />

// ✅ Solusi: selalu specify width & height
<Image src="/product.jpg" width={400} height={400} alt="Produk" />

// 2. Font swap menyebabkan layout shift
// ❌ Masalah: fallback font berbeda ukurannya
// ✅ Solusi: next/font handle ini otomatis dengan size-adjust

// 3. Ads atau embed yang muncul tiba-tiba
// ✅ Solusi: reserve space untuk element yang akan load
<div style={{ minHeight: "250px" }}>
  <AdComponent />
</div>

// ── INP: Interaction to Next Paint ──
// Seberapa cepat halaman respond ke interaksi user
// Target: < 200ms

// Penyebab INP lambat & solusinya:

// 1. Heavy computation di main thread
// ❌ Masalah: filter/sort ribuan items langsung di handler
const handleSearch = (query) => {
  const results = massiveArray.filter(item =>
    deepComplexSearch(item, query)  // 500ms!
  );
  setResults(results);
};

// ✅ Solusi: useTransition (UI tetap responsive, update di background)
const [isPending, startTransition] = useTransition();
const handleSearch = (query) => {
  startTransition(() => {
    const results = massiveArray.filter(...);
    setResults(results); // non-urgent update
  });
};`,
        },
      ],
      callout: {
        type: "tip",
        title: "Cara cek Core Web Vitals kamu",
        content:
          "1. Chrome DevTools → Lighthouse tab (simulasi). 2. Google Search Console → Core Web Vitals report (data nyata dari user). 3. PageSpeed Insights (pagespeed.web.dev) — analisis langsung. 4. web-vitals npm package untuk track di aplikasi production.",
      },
    },
  ],
  exercises: [
    {
      id: "seo-ex-1",
      number: 1,
      title: "Implementasi Metadata Lengkap untuk Halaman Produk",
      difficulty: "intermediate",
      description:
        "Buat fungsi generateMetadata() yang lengkap untuk halaman produk e-commerce. Metadata harus mencakup: title (dengan template), description, Open Graph (title, description, image), Twitter Card, canonical URL, dan robots (jangan index jika produk tidak ada stok).",
      starterCode: [
        "import type { Metadata } from 'next';",
        "",
        "type Product = {",
        "  slug: string;",
        "  name: string;",
        "  description: string;",
        "  price: number;",
        "  imageUrl: string;",
        "  stock: number;",
        "  category: string;",
        "};",
        "",
        "// Stub fetch function",
        "async function fetchProduct(slug: string): Promise<Product | null> {",
        "  return null; // implementasi nyata fetch dari DB",
        "}",
        "",
        "const BASE_URL = 'https://tokoyuka.com';",
        "",
        "interface Props {",
        "  params: Promise<{ slug: string }>;",
        "}",
        "",
        "// Implementasikan fungsi ini:",
        "export async function generateMetadata({ params }: Props): Promise<Metadata> {",
        "  // tuliskan solusimu",
        "}",
      ].join('\n'),
      hint: "Handle 3 kasus: (1) produk tidak ditemukan, (2) produk ada tapi stok habis, (3) produk ada dan tersedia. Truncate description ke 160 karakter untuk SEO.",
      solution: {
        code: [
          "import type { Metadata } from 'next';",
          "",
          "const BASE_URL = 'https://tokoyuka.com';",
          "",
          "export async function generateMetadata({ params }: Props): Promise<Metadata> {",
          "  const { slug } = await params;",
          "  const product = await fetchProduct(slug);",
          "",
          "  // Kasus 1: produk tidak ditemukan",
          "  if (!product) {",
          "    return {",
          "      title: 'Produk Tidak Ditemukan',",
          "      description: 'Produk yang kamu cari tidak ada.',",
          "      robots: { index: false, follow: false },",
          "    };",
          "  }",
          "",
          "  const productUrl = `${BASE_URL}/products/${product.slug}`;",
          "  const truncatedDesc = product.description.length > 160",
          "    ? product.description.substring(0, 157) + '...'",
          "    : product.description;",
          "",
          "  const isOutOfStock = product.stock === 0;",
          "",
          "  return {",
          "    // title menggunakan template dari layout.tsx: 'Nama | Toko Yuka'",
          "    title: product.name,",
          "    description: truncatedDesc,",
          "",
          "    // Robots: jangan index produk habis (optional — Google masih bisa follow)",
          "    robots: {",
          "      index: !isOutOfStock,",
          "      follow: true,",
          "    },",
          "",
          "    // Open Graph untuk social sharing",
          "    openGraph: {",
          "      title: `${product.name} | Toko Yuka`,",
          "      description: truncatedDesc,",
          "      url: productUrl,",
          "      siteName: 'Toko Yuka',",
          "      images: [{",
          "        url: product.imageUrl,",
          "        width: 800,",
          "        height: 800,",
          "        alt: product.name,",
          "      }],",
          "      type: 'website',",
          "      locale: 'id_ID',",
          "    },",
          "",
          "    // Twitter Card",
          "    twitter: {",
          "      card: 'summary_large_image',",
          "      title: product.name,",
          "      description: truncatedDesc,",
          "      images: [product.imageUrl],",
          "    },",
          "",
          "    // Canonical URL — penting untuk avoid duplicate content",
          "    alternates: {",
          "      canonical: productUrl,",
          "    },",
          "  };",
          "}",
        ].join('\n'),
        explanation:
          "generateMetadata() async memungkinkan fetch data yang sama dengan page component, tapi Next.js meng-cache request sehingga hanya satu fetch ke database. Handle edge cases (produk tidak ada) dengan return minimal metadata. Truncate description ke 160 karakter karena Google hanya menampilkan sekitar itu. Canonical URL penting untuk mencegah duplicate content jika ada multiple URL yang menampilkan produk yang sama.",
        bestPractices: [
          "Selalu handle kasus produk tidak ditemukan — return {robots: {index: false}}",
          "Truncate description ke max 160 karakter untuk display optimal di search results",
          "Next.js de-duplicate fetch yang sama — fetchProduct() hanya dipanggil sekali per request",
          "title hanya perlu nama produk — template dari layout.tsx menambahkan '| Toko Yuka' otomatis",
          "Canonical URL mencegah duplicate content penalty dari Google",
        ],
      },
    },
  ],
};

export default data;
