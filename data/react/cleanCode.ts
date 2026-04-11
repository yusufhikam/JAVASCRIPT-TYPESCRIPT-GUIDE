import type { SectionData } from "@/types";

const data: SectionData = {
  id: "react-clean-code",
  sectionNumber: 10,
  title: "Clean Code — React & TypeScript",
  description:
    "Clean code bukan tentang membuat kode yang 'pintar' — tapi kode yang mudah dibaca, dipahami, dan diubah oleh siapapun di tim kamu, termasuk diri sendiri 6 bulan ke depan.",
  category: "react-nextjs",
  overview: {
    description: "Prinsip-prinsip clean code yang berlaku spesifik di ekosistem React dan TypeScript. Ini bukan opini — ini adalah pola yang disepakati industri setelah bertahun-tahun pengalaman kolektif.",
    rows: [
      { name: "Single Responsibility", syntax: "1 component = 1 concern", returns: "—", mutates: false, useWhen: "Component melakukan terlalu banyak hal" },
      { name: "Naming Convention", syntax: "PascalCase component, camelCase fn", returns: "—", mutates: false, useWhen: "Semua penulisan nama" },
      { name: "Props Interface", syntax: "type Props = {...}", returns: "—", mutates: false, useWhen: "Semua component yang menerima props" },
      { name: "Early Return", syntax: "if (!data) return null", returns: "—", mutates: false, useWhen: "Guard clauses, loading/error states" },
      { name: "Custom Hook", syntax: "function use*()", returns: "—", mutates: false, useWhen: "Logic yang dipakai di >1 component" },
      { name: "Composition", syntax: "children / render prop", returns: "—", mutates: false, useWhen: "Component yang perlu flexible content" },
    ],
    glossary: [
      { term: "Single Responsibility Principle (SRP)", definition: "Setiap module/class/function harus punya satu alasan untuk berubah. Di React: satu component = satu tanggung jawab." },
      { term: "DRY (Don't Repeat Yourself)", definition: "Hindari duplikasi logic. Jika kamu copy-paste kode lebih dari 2 kali, itu sinyal untuk extract ke function/hook/component tersendiri." },
      { term: "Separation of Concerns", definition: "Pisahkan logic, UI, dan data fetching. Di React: data di hooks, presentasi di components, utils di lib/" },
    ]
  },
  content: [
    {
      id: "cc-naming",
      title: "Penamaan yang Bermakna",
      description:
        "Nama yang baik adalah dokumentasi terbaik. Pembaca harus bisa menebak apa yang dilakukan sebuah variabel, function, atau component hanya dari namanya — tanpa perlu membaca implementasinya.",
      examples: [
        {
          label: "Variables, functions, dan components",
          code: `// ── VARIABEL: nama harus deskriptif, hindari singkatan ──

// ❌ Buruk
const d = new Date();
const u = users.filter(x => x.a);
const n = 86400;
const flag = true;

// ✅ Baik
const currentDate = new Date();
const activeUsers = users.filter(user => user.isActive);
const SECONDS_PER_DAY = 86400; // konstanta → UPPER_SNAKE_CASE
const isLoading = true;

// ── BOOLEAN: awali dengan is, has, can, should ──
// ❌ Buruk
const loading = true;
const visible = false;
const admin = user.role === "admin";

// ✅ Baik
const isLoading = true;
const isVisible = false;
const isAdmin = user.role === "admin";
const hasPermission = roles.includes("editor");
const canEdit = isAdmin || hasPermission;
const shouldShowBanner = !isDismissed && isNewUser;

// ── FUNCTIONS: awali dengan kata kerja ──
// ❌ Buruk
function userData() {}
function email(user) {}
function modal() {}

// ✅ Baik
function fetchUserData() {}
function sendConfirmationEmail(user) {}
function openProductModal() {}
function calculateTotalWithTax(price: number, taxRate: number) {}

// ── COMPONENTS: noun atau noun phrase ──
// ❌ Buruk
function ShowUser() {}
function DataCard() {}  // terlalu generic

// ✅ Baik
function UserProfileCard() {}
function ProductPriceDisplay() {}
function OrderStatusBadge() {}`,
        },
        {
          label: "Event handlers — konvensi React",
          code: `// Event handlers: awali dengan 'handle' untuk handlers,
// prop dengan 'on' untuk callback props

// ── COMPONENT DEFINITION ──
interface ProductCardProps {
  product: Product;
  onAddToCart: (id: number) => void;    // prop: on + event
  onWishlistToggle: (id: number) => void;
}

function ProductCard({ product, onAddToCart, onWishlistToggle }: ProductCardProps) {
  // ── HANDLER FUNCTIONS: handle + event ──
  const handleAddToCart = () => {
    onAddToCart(product.id);
  };

  const handleWishlistToggle = () => {
    onWishlistToggle(product.id);
  };

  return (
    <div>
      <button onClick={handleAddToCart}>Add to Cart</button>
      <button onClick={handleWishlistToggle}>Wishlist</button>
    </div>
  );
}

// ── PARENT USAGE ──
function ProductList() {
  const handleCartAdd = (id: number) => {
    // logic add to cart
  };

  const handleWishlist = (id: number) => {
    // logic wishlist
  };

  return (
    <ProductCard
      product={product}
      onAddToCart={handleCartAdd}     // on* = event prop
      onWishlistToggle={handleWishlist}
    />
  );
}`,
        },
      ],
    },
    {
      id: "cc-component-structure",
      title: "Struktur Component yang Bersih",
      description:
        "Setiap React component harus mengikuti urutan yang konsisten sehingga developer lain bisa langsung tahu di mana mencari sesuatu tanpa scroll ke mana-mana.",
      examples: [
        {
          label: "Urutan penulisan di dalam component",
          code: `// URUTAN YANG DISEPAKATI (dari atas ke bawah):
// 1. Types/interfaces
// 2. Constants (di luar component jika static)
// 3. Component declaration
//   a. Hooks (useState, useEffect, useContext, custom hooks)
//   b. Derived state / computed values
//   c. Event handlers
//   d. Effects (useEffect — jika belum di hook)
//   e. Early returns (loading, error, empty states)
//   f. JSX return

// ── CONTOH KONKRET ──

// 1. Types di atas file
type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

// 2. Konstanta di luar component (tidak perlu re-create tiap render)
const MAX_QUANTITY = 10;
const FREE_SHIPPING_THRESHOLD = 500000;

// 3. Component
function ShoppingCart() {
  // a. Hooks — urut: state, context, custom hooks
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { user } = useAuth();
  const { formatRupiah } = useCurrency();

  // b. Derived state — kalkulasi dari state/props yang ada
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const hasFreeShipping = totalPrice >= FREE_SHIPPING_THRESHOLD;
  const isEmpty = items.length === 0;

  // c. Event handlers
  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity > MAX_QUANTITY) return;
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await processCheckout(items, user.id);
    } finally {
      setIsCheckingOut(false);
    }
  };

  // e. Early returns — sebelum JSX utama
  if (isEmpty) {
    return <EmptyCart />;
  }

  // f. Main render
  return (
    <div>
      {items.map(item => (
        <CartItemRow
          key={item.id}
          item={item}
          onQuantityChange={handleQuantityChange}
          onRemove={handleRemoveItem}
        />
      ))}
      <CartSummary
        total={totalPrice}
        itemCount={itemCount}
        hasFreeShipping={hasFreeShipping}
        onCheckout={handleCheckout}
        isLoading={isCheckingOut}
      />
    </div>
  );
}`,
        },
        {
          label: "Ukuran component — kapan harus dipecah",
          code: `// Panduan ukuran:
// - Jika component > 150 baris → pertimbangkan pecah
// - Jika return JSX > 50 baris → pasti perlu pecah
// - Jika punya lebih dari 5-6 useState → mungkin terlalu banyak concern

// ❌ Component yang terlalu besar dan melakukan terlalu banyak
function ProductPage() {
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  // ... 50 more lines of logic

  return (
    <div>
      {/* 100+ lines of JSX */}
    </div>
  );
}

// ✅ Dipecah berdasarkan concern
function ProductPage() {
  return (
    <div>
      <ProductGallery />
      <ProductInfo />
      <ProductActions />
      <ProductTabs />
    </div>
  );
}

// Masing-masing punya file sendiri dan state sendiri
function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0);
  // logic gallery saja
}

function ProductActions() {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  // logic add to cart dan wishlist saja
}`,
        },
      ],
      callout: {
        type: "tip",
        title: "The 'newspaper' rule",
        content:
          "Tulis component seperti koran: yang paling penting (summary) di atas, detail di bawah. Props interface → constants → state → derived → handlers → render. Pembaca bisa stop membaca kapanpun dan sudah dapat informasi yang relevan.",
      },
    },
    {
      id: "cc-props-types",
      title: "Props dan TypeScript yang Tepat",
      description:
        "TypeScript di React bukan hanya tentang menghindari error — tapi tentang membuat API component yang self-documenting. Props yang well-typed adalah kontrak yang jelas antara komponen.",
      examples: [
        {
          label: "Props pattern yang benar",
          code: `// ── BASIC PROPS TYPING ──
// Selalu definisikan type/interface untuk props

// ❌ Jangan: any props
function Button(props: any) {
  return <button onClick={props.onClick}>{props.children}</button>;
}

// ✅ Typed props dengan interface
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "ghost";  // optional + union type
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

function Button({
  label,
  onClick,
  variant = "primary",   // default value
  size = "md",
  disabled = false,
  isLoading = false,
  className,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        buttonVariants({ variant, size }),
        className  // allow className override dari parent
      )}
    >
      {isLoading ? <Spinner /> : label}
    </button>
  );
}

// ── EXTENDS HTML PROPS: lebih fleksibel ──
// Saat component adalah wrapper HTML element
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

function Input({ label, error, hint, className, ...inputProps }: InputProps) {
  return (
    <div>
      <label>{label}</label>
      <input
        className={cn("input-base", error && "input-error", className)}
        {...inputProps}  // spread semua HTML props (onChange, value, placeholder, etc)
      />
      {error && <p className="text-red-500">{error}</p>}
      {hint && !error && <p className="text-gray-500">{hint}</p>}
    </div>
  );
}

// ── DISCRIMINATED UNION PROPS: conditional props yang type-safe ──
type AlertProps =
  | { type: "info" | "success"; message: string; onDismiss?: () => void }
  | { type: "error"; message: string; onRetry: () => void; onDismiss?: () => void };
  // error type WAJIB punya onRetry

function Alert(props: AlertProps) {
  return (
    <div>
      {props.message}
      {props.type === "error" && (
        <button onClick={props.onRetry}>Coba Lagi</button>
      )}
    </div>
  );
}`,
        },
        {
          label: "Menghindari prop drilling dengan composition",
          code: `// ── PROP DRILLING: masalah yang sering terjadi ──
// Data harus melewati banyak layer component yang tidak memerlukannya

// ❌ Prop drilling — Header tidak butuh user, tapi harus pass ke bawah
function App() {
  const user = { name: "Yuka", avatar: "..." };
  return <Layout user={user} />;
}
function Layout({ user }) {
  return <Header user={user} />;
}
function Header({ user }) {
  return <NavBar user={user} />;
}
function NavBar({ user }) {
  return <UserMenu user={user} />; // yang butuh user hanya di sini!
}

// ── SOLUSI 1: Context API (untuk global/shared state) ──
const UserContext = createContext<User | null>(null);

function App() {
  const user = { name: "Yuka", avatar: "..." };
  return (
    <UserContext.Provider value={user}>
      <Layout />  // tidak perlu pass user!
    </UserContext.Provider>
  );
}

function UserMenu() {
  const user = useContext(UserContext); // ambil langsung dari context
  return <div>{user?.name}</div>;
}

// ── SOLUSI 2: Component Composition (untuk layout) ──
// Pass component sebagai children atau render prop

function App() {
  const user = { name: "Yuka" };
  return (
    <Layout
      header={<Header userMenu={<UserMenu user={user} />} />}
    >
      <MainContent />
    </Layout>
  );
}
// Layout tidak tahu tentang user sama sekali — clean!`,
        },
      ],
    },
    {
      id: "cc-custom-hooks",
      title: "Custom Hooks — Extracting Logic",
      description:
        "Custom hooks adalah cara paling idiomatic di React untuk reuse stateful logic. Jika kamu punya logic yang sama di lebih dari satu component — atau component kamu terasa terlalu 'pintar' — itu sinyal untuk buat custom hook.",
      examples: [
        {
          label: "Mengekstrak logic ke custom hook",
          code: `// ── SEBELUM: logic bercampur di component ──
function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    fetch("/api/products")
      .then(res => {
        if (!res.ok) throw new Error("Gagal fetch produk");
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  return <div>{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
}

// ── SESUDAH: logic di-extract ke custom hook ──

// Hook ini bisa dipakai di component manapun!
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false; // cleanup untuk avoid memory leak
    setIsLoading(true);
    setError(null);

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json() as Promise<T>;
      })
      .then(result => {
        if (!cancelled) setData(result);
      })
      .catch(err => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; }; // cleanup function
  }, [url]);

  return { data, isLoading, error };
}

// Component jadi bersih — hanya presentasi
function ProductList() {
  const { data: products, isLoading, error } = useFetch<Product[]>("/api/products");

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!products) return null;
  return <div>{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
}

// Hook yang sama bisa dipakai di component lain:
function FeaturedProducts() {
  const { data, isLoading } = useFetch<Product[]>("/api/products/featured");
  // ...
}`,
        },
        {
          label: "Contoh custom hooks yang umum dipakai",
          code: `// ── useLocalStorage: persist state ke localStorage ──
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setStoredValue = (newValue: T | ((prev: T) => T)) => {
    const valueToStore = newValue instanceof Function ? newValue(value) : newValue;
    setValue(valueToStore);
    localStorage.setItem(key, JSON.stringify(valueToStore));
  };

  return [value, setStoredValue] as const;
}

// Usage: persis seperti useState, tapi persistent!
const [theme, setTheme] = useLocalStorage("theme", "dark");
const [cart, setCart] = useLocalStorage<CartItem[]>("cart", []);

// ── useDebounce: delay eksekusi (untuk search) ──
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // cleanup saat value berubah lagi
  }, [value, delay]);

  return debouncedValue;
}

// Usage: tidak fetch setiap keystroke
function SearchProducts() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300); // tunggu 300ms setelah stop typing

  const { data } = useFetch(\`/api/products?q=\${debouncedQuery}\`);
  // fetch hanya dipanggil setelah user berhenti mengetik 300ms

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}`,
        },
      ],
      callout: {
        type: "info",
        title: "Aturan Custom Hooks",
        content:
          "1. Nama selalu diawali dengan 'use' (ini bukan pilihan — ini requirement React untuk hooks detection). 2. Boleh menggunakan hooks lain di dalamnya. 3. Bisa return apapun — object, array, function, atau tuple seperti useState. 4. Logic di dalam hook di-run setiap render component yang memakainya.",
      },
    },
    {
      id: "cc-file-structure",
      title: "Struktur File dan Folder",
      description:
        "Tidak ada aturan mutlak, tapi ada konvensi yang diadopsi industri. Struktur yang baik membuat kamu bisa menerka lokasi sebuah file tanpa perlu mencarinya.",
      examples: [
        {
          label: "Struktur project yang disarankan untuk Next.js",
          code: `// STRUKTUR YANG DIREKOMENDASIKAN:
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Route group — tidak masuk URL
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── settings/
│   └── api/               # API routes
│       └── products/
│           └── route.ts
│
├── components/
│   ├── ui/                # Reusable shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── dialog.tsx
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   └── features/          # Feature-specific components
│       ├── products/
│       │   ├── ProductCard.tsx
│       │   ├── ProductList.tsx
│       │   └── ProductFilter.tsx
│       └── cart/
│           ├── CartItem.tsx
│           └── CartSummary.tsx
│
├── hooks/                 # Custom hooks
│   ├── useAuth.ts
│   ├── useFetch.ts
│   └── useLocalStorage.ts
│
├── lib/                   # Utilities dan helpers
│   ├── utils.ts           # General utilities (cn, formatDate, dll)
│   ├── api.ts             # API client setup
│   └── validations.ts     # Zod schemas, validators
│
├── store/                 # State management (Zustand, Redux)
│   ├── useCartStore.ts
│   └── useUserStore.ts
│
├── types/                 # Global TypeScript types
│   ├── index.ts
│   ├── api.ts
│   └── models.ts
│
└── data/                  # Static data, constants
    └── navigation.ts`,
        },
      ],
      glossary: [
        {
          term: "Barrel Export",
          definition: "Pola menggunakan index.ts di dalam folder untuk mengexport semua yang ada di folder tersebut, sehingga import lebih bersih.",
          example: "// components/ui/index.ts\nexport * from './button';\nexport * from './input';\n\n// Usage:\nimport { Button, Input } from '@/components/ui'",
        },
        {
          term: "Co-location",
          definition: "Meletakkan file yang berkaitan dekat satu sama lain. Test file di samping component-nya, CSS module di folder yang sama.",
          example: "ProductCard.tsx, ProductCard.test.tsx, ProductCard.module.css — di folder yang sama",
        },
      ],
    },
  ],
  exercises: [
    {
      id: "cc-ex-1",
      number: 1,
      title: "Refactor Component yang Melanggar SRP",
      difficulty: "intermediate",
      description:
        "Component berikut melanggar Single Responsibility Principle — ia melakukan terlalu banyak hal sekaligus: fetch data, handle state, format tampilan, dan logika bisnis.\n\nRefactor menjadi:\n1. Custom hook useUserProfile untuk data fetching\n2. Component UserProfileHeader untuk avatar + nama\n3. Component UserStats untuk statistik\n4. Component utama UserProfilePage yang hanya compose keduanya",
      starterCode: [
        "// ❌ SEBELUM REFACTOR — terlalu banyak tanggung jawab",
        "function UserProfilePage({ userId }: { userId: number }) {",
        "  const [user, setUser] = useState(null);",
        "  const [posts, setPosts] = useState([]);",
        "  const [isLoading, setIsLoading] = useState(false);",
        "  const [error, setError] = useState(null);",
        "",
        "  useEffect(() => {",
        "    setIsLoading(true);",
        "    Promise.all([",
        "      fetch(`/api/users/${userId}`).then(r => r.json()),",
        "      fetch(`/api/users/${userId}/posts`).then(r => r.json())",
        "    ]).then(([userData, postsData]) => {",
        "      setUser(userData);",
        "      setPosts(postsData);",
        "    }).catch(setError).finally(() => setIsLoading(false));",
        "  }, [userId]);",
        "",
        "  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);",
        "  const joinDate = user ? new Date(user.createdAt).toLocaleDateString('id-ID') : '';",
        "",
        "  if (isLoading) return <div>Loading...</div>;",
        "  if (error) return <div>Error!</div>;",
        "  if (!user) return null;",
        "",
        "  return (",
        "    <div>",
        "      <img src={user.avatar} alt={user.name} />",
        "      <h1>{user.name}</h1>",
        "      <p>Bergabung: {joinDate}</p>",
        "      <div>",
        "        <span>{posts.length} posts</span>",
        "        <span>{totalLikes} likes</span>",
        "        <span>{user.followers} followers</span>",
        "      </div>",
        "    </div>",
        "  );",
        "}",
      ].join('\n'),
      hint: "Mulai dengan hook dulu. Hook return: { user, posts, isLoading, error }. Lalu pecah JSX menjadi dua sub-components. Component utama hanya compose.",
      solution: {
        code: [
          "// ── 1. Custom Hook — semua data fetching di sini ──",
          "function useUserProfile(userId: number) {",
          "  const [user, setUser] = useState<User | null>(null);",
          "  const [posts, setPosts] = useState<Post[]>([]);",
          "  const [isLoading, setIsLoading] = useState(false);",
          "  const [error, setError] = useState<string | null>(null);",
          "",
          "  useEffect(() => {",
          "    let cancelled = false;",
          "    setIsLoading(true);",
          "    setError(null);",
          "",
          "    Promise.all([",
          "      fetch(`/api/users/${userId}`).then(r => {",
          "        if (!r.ok) throw new Error('Gagal load user');",
          "        return r.json() as Promise<User>;",
          "      }),",
          "      fetch(`/api/users/${userId}/posts`).then(r => r.json() as Promise<Post[]>),",
          "    ])",
          "      .then(([userData, postsData]) => {",
          "        if (!cancelled) { setUser(userData); setPosts(postsData); }",
          "      })",
          "      .catch(err => { if (!cancelled) setError(err.message); })",
          "      .finally(() => { if (!cancelled) setIsLoading(false); });",
          "",
          "    return () => { cancelled = true; };",
          "  }, [userId]);",
          "",
          "  return { user, posts, isLoading, error };",
          "}",
          "",
          "// ── 2. Sub-component: Header ──",
          "interface UserProfileHeaderProps {",
          "  name: string;",
          "  avatar: string;",
          "  joinDate: string;",
          "}",
          "function UserProfileHeader({ name, avatar, joinDate }: UserProfileHeaderProps) {",
          "  return (",
          "    <div className='flex items-center gap-4'>",
          "      <img src={avatar} alt={name} className='w-16 h-16 rounded-full' />",
          "      <div>",
          "        <h1 className='text-xl font-bold'>{name}</h1>",
          "        <p className='text-gray-500'>Bergabung: {joinDate}</p>",
          "      </div>",
          "    </div>",
          "  );",
          "}",
          "",
          "// ── 3. Sub-component: Stats ──",
          "interface UserStatsProps {",
          "  postCount: number;",
          "  totalLikes: number;",
          "  followerCount: number;",
          "}",
          "function UserStats({ postCount, totalLikes, followerCount }: UserStatsProps) {",
          "  return (",
          "    <div className='flex gap-6'>",
          "      <Stat label='Posts' value={postCount} />",
          "      <Stat label='Likes' value={totalLikes} />",
          "      <Stat label='Followers' value={followerCount} />",
          "    </div>",
          "  );",
          "}",
          "",
          "// ── 4. Component utama — hanya compose ──",
          "function UserProfilePage({ userId }: { userId: number }) {",
          "  const { user, posts, isLoading, error } = useUserProfile(userId);",
          "",
          "  if (isLoading) return <Spinner />;",
          "  if (error) return <ErrorMessage message={error} />;",
          "  if (!user) return null;",
          "",
          "  const joinDate = new Date(user.createdAt).toLocaleDateString('id-ID');",
          "  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);",
          "",
          "  return (",
          "    <div className='space-y-6'>",
          "      <UserProfileHeader",
          "        name={user.name}",
          "        avatar={user.avatar}",
          "        joinDate={joinDate}",
          "      />",
          "      <UserStats",
          "        postCount={posts.length}",
          "        totalLikes={totalLikes}",
          "        followerCount={user.followers}",
          "      />",
          "    </div>",
          "  );",
          "}",
        ].join('\n'),
        explanation:
          "Setelah refactor, setiap unit punya satu tanggung jawab. useUserProfile hanya peduli tentang data. UserProfileHeader hanya peduli tampilan header. UserStats hanya peduli tampilan stats. Component utama hanya menyusun (compose) ketiganya. Jika domain data berubah — hanya hook yang perlu diubah. Jika UI berubah — hanya sub-component yang diubah.",
        bestPractices: [
          "Custom hook untuk semua data fetching — pisahkan dari presentasi",
          "Sub-component menerima data sebagai props — pure display, tidak fetch sendiri",
          "cancelled flag di useEffect untuk avoid setState setelah unmount (memory leak)",
          "Typed props untuk semua sub-component — auto-dokumentasi",
          "Component utama hanya compose sub-components — tidak ada logic di sini",
        ],
      },
    },
  ],
};

export default data;
