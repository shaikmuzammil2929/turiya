import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Crown,
  Download,
  Eye,
  FolderTree,
  Headphones,
  LayoutDashboard,
  LayoutGrid,
  List,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  Pencil,
  Percent,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  Truck,
  Upload,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import {
  OrderStatus,
  Product,
  ReviewItem,
  TicketStatus,
} from "../data/turiyaData";

type AdminSection =
  | "dashboard"
  | "categories"
  | "products"
  | "orders"
  | "customers"
  | "payments"
  | "offers"
  | "groceries-mgmt"
  | "wooden-mgmt"
  | "clothing"
  | "support"
  | "reviews"
  | "settings";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const TICKET_STATUSES: TicketStatus[] = [
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
];

const SALES_POINTS: Record<"Week" | "Month" | "Year", { label: string; value: number }[]> = {
  Week: [
    { label: "Mon", value: 17000 },
    { label: "Tue", value: 23500 },
    { label: "Wed", value: 20200 },
    { label: "Thu", value: 25800 },
    { label: "Fri", value: 32540 },
    { label: "Sat", value: 31200 },
    { label: "Sun", value: 24900 },
  ],
  Month: [
    { label: "W1", value: 78000 },
    { label: "W2", value: 92400 },
    { label: "W3", value: 108500 },
    { label: "W4", value: 121350 },
  ],
  Year: [
    { label: "Q1", value: 280000 },
    { label: "Q2", value: 340000 },
    { label: "Q3", value: 395000 },
    { label: "Q4", value: 465000 },
  ],
};

const PRESET_IMAGES = [
  "/images/prod-groceries.png",
  "/images/prod-ganesha.png",
  "/images/prod-couple.png",
  "/images/prod-saree.png",
  "/images/prod-jars.png",
  "/images/prod-kurta.png",
  "/images/cat-groceries.png",
  "/images/cat-wooden.png",
  "/images/cat-clothing.png",
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isStaffPortal = location.pathname.startsWith("/staff");
  const {
    categories,
    subcategories,
    products,
    orders,
    tickets,
    customers,
    chatMessages,
    chatResolved,
    unreadAdminCount,
    reviews,
    siteSettings,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    createTicket,
    updateTicketStatus,
    toggleCustomerActive,
    sendAdminReply,
    markAdminChatRead,
    setChatResolvedStatus,
    addReview,
    updateReview,
    deleteReview,
    updateSiteSettings,
    showToast,
  } = useStore();

  const [section, setSection] = useState<AdminSection>(
    isStaffPortal ? "orders" : "dashboard"
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState<
    "Today" | "Last 7 Days" | "This Month" | "This Year" | "Custom"
  >("Last 7 Days");
  const [customDate, setCustomDate] = useState("2026-12-27");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [salesPeriod, setSalesPeriod] = useState<"Week" | "Month" | "Year">("Week");

  // Screen-specific filter & view states (matching blueprint layouts)
  const [catViewMode, setCatViewMode] = useState<"grid" | "list">("grid");
  const [catStatusFilter, setCatStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [catSearch, setCatSearch] = useState("");
  const [prodViewMode, setProdViewMode] = useState<"grid" | "list">("list");
  const [prodCatFilter, setProdCatFilter] = useState("all");
  const [prodStatusFilter, setProdStatusFilter] = useState<"all" | "active" | "low" | "out">("all");
  const [prodSearch, setProdSearch] = useState("");
  const [custTab, setCustTab] = useState<"all" | "active" | "blocked">("all");
  const [custPeriod, setCustPeriod] = useState("This Month");
  const [custTypeFilter, setCustTypeFilter] = useState("all");
  const [custSearch, setCustSearch] = useState("");
  const [orderPeriod, setOrderPeriod] = useState("All Dates");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [orderPaymentFilter, setOrderPaymentFilter] = useState("all");
  const [orderLocationFilter, setOrderLocationFilter] = useState("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderPage, setOrderPage] = useState(1);
  const [orderPerPage, setOrderPerPage] = useState(5);
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [payTab, setPayTab] = useState<"all" | "Paid" | "Pending" | "Refunded">("all");
  const [payMethodFilter, setPayMethodFilter] = useState<string>("all");
  const [payPeriodFilter, setPayPeriodFilter] = useState<string>("This Month");
  const [payCustomDate, setPayCustomDate] = useState<string>("");
  const [paySearch, setPaySearch] = useState("");
  const [supportFilterTab, setSupportFilterTab] = useState<string>("all");
  const [supportPeriod, setSupportPeriod] = useState("All Time");
  const [supportCatFilter, setSupportCatFilter] = useState("all");
  const [supportPriorityFilter, setSupportPriorityFilter] = useState("all");
  const [supportSearch, setSupportSearch] = useState("");
  const [revProductFilter, setRevProductFilter] = useState("all");
  const [revRatingFilter, setRevRatingFilter] = useState("all");
  const [revSearch, setRevSearch] = useState("");
  const [viewDetailModal, setViewDetailModal] = useState<{
    title: string;
    rows: { label: string; value: string }[];
  } | null>(null);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [adminTicketForm, setAdminTicketForm] = useState({
    customerName: "Priya Reddy",
    category: "Order Related Help",
    orderId: orders[0]?.id || "",
    subject: "",
    description: "",
  });
  const [settingsTab, setSettingsTab] = useState<"banner" | "footer" | "social" | "policies" | "general">("banner");

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  // Past uploaded images library (persisted in localStorage)
  const [pastUploads, setPastUploads] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("turiya_admin_uploads");
      return saved ? JSON.parse(saved) : PRESET_IMAGES;
    } catch {
      return PRESET_IMAGES;
    }
  });

  const rememberUpload = (dataUrl: string) => {
    setPastUploads((prev) => {
      const next = [dataUrl, ...prev.filter((u) => u !== dataUrl)].slice(0, 24);
      try {
        localStorage.setItem("turiya_admin_uploads", JSON.stringify(next));
      } catch {
        // ignore quota
      }
      return next;
    });
  };

  // Category & Subcategory Forms
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState({
    name: "",
    description: "",
    image: "/images/cat-groceries.png",
  });
  const [subForm, setSubForm] = useState({
    categoryId: categories[0]?.id || "groceries",
    name: "",
    image: "/images/cat-clothing.png",
  });

  // Product Modal & Form (Multiple Photos)
  const [prodModalOpen, setProdModalOpen] = useState(false);
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState({
    name: "",
    description: "",
    category: categories[0]?.id || "groceries",
    subcategory: "essentials",
    gallery: ["/images/prod-groceries.png"] as string[],
    mrp: 599,
    price: 499,
    stock: 25,
    sizeOrWeight: "1 Unit",
    brand: "Turiya",
    featured: true,
    active: true,
  });

  const [coupons, setCoupons] = useState([
    { code: "TURIYA10", discount: "10% OFF", minOrder: 499, active: true },
    { code: "FESTIVE15", discount: "15% OFF", minOrder: 999, active: true },
    { code: "CRAFT100", discount: "₹100 OFF", minOrder: 799, active: true },
  ]);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [editingCouponCode, setEditingCouponCode] = useState<string | null>(null);
  const [newCoupon, setNewCoupon] = useState({ code: "", discount: "", minOrder: 499 });
  const [mgmtSubFilter, setMgmtSubFilter] = useState<string>("all");

  // Reviews Modal / Form
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    city: "",
    product: "Etikoppaka Ganesha Idol",
    rating: 5,
    quote: "",
  });

  // Policy inline editing state
  const [editingPolicyKey, setEditingPolicyKey] = useState<string | null>(null);

  // Website Settings Banner Form
  const [editingBannerId, setEditingBannerId] = useState<string | null>(null);
  const [bannerForm, setBannerForm] = useState({
    eyebrow: "",
    title: "",
    subtitle: "",
    cta: "Shop Now",
    category: categories[0]?.id || "wooden",
    image: "/hero-wooden.png",
  });

  // Chat & Tickets
  const [reply, setReply] = useState("");
  const [ticketNotes, setTicketNotes] = useState<Record<string, string>>({});

  // Metrics
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "Cancelled")
        .reduce((sum, o) => sum + o.price, 0),
    [orders]
  );
  const lowStockCount = products.filter((p) => p.stock <= 18).length;
  const activeOrdersCount = orders.filter(
    (o) => o.status !== "Delivered" && o.status !== "Cancelled"
  ).length;
  const pendingComplaints = tickets.filter(
    (t) => t.status === "Open" || t.status === "In Progress"
  ).length;

  const sidebarItems: {
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "categories", label: "Categories", icon: FolderTree },
    { id: "products", label: "Products", icon: ShoppingBag },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingCart,
      badge: activeOrdersCount || undefined,
    },
    { id: "customers", label: "Customers", icon: Users },
    { id: "payments", label: "Payments & Transactions", icon: CreditCard },
    { id: "offers", label: "Offers & Coupons", icon: Percent },
    { id: "groceries-mgmt", label: "Groceries Management", icon: ShoppingBag },
    { id: "wooden-mgmt", label: "Etikoppaka Wooden", icon: Package },
    { id: "clothing", label: "Clothing Management", icon: Shirt },
    {
      id: "support",
      label: "Customer Support",
      icon: Headphones,
      badge: unreadAdminCount + pendingComplaints || undefined,
    },
    { id: "reviews", label: "Ratings & Reviews", icon: Star },
    { id: "settings", label: "Website Settings", icon: Settings },
  ];

  const handleSelectSection = (id: AdminSection) => {
    setSection(id);
    setMgmtSubFilter("all");
    setSidebarOpen(false);
    if (id === "support") markAdminChatRead();
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    if (editingCatId) {
      updateCategory(editingCatId, {
        name: catForm.name.trim(),
        shortName: catForm.name.trim(),
        description: catForm.description.trim() || "Turiya Curated Collection",
        image: catForm.image,
        homeImage: catForm.image,
      });
      setEditingCatId(null);
    } else {
      addCategory({
        name: catForm.name.trim(),
        shortName: catForm.name.trim(),
        description: catForm.description.trim() || "Turiya Curated Collection",
        image: catForm.image,
        homeImage: catForm.image,
        active: true,
        sortOrder: categories.length + 1,
      });
    }
    setCatForm({ name: "", description: "", image: "/images/cat-groceries.png" });
    setCatModalOpen(false);
  };

  const handleAddSubcategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subForm.name.trim()) return;
    addSubcategory({
      categoryId: subForm.categoryId,
      name: subForm.name.trim(),
      description: `${subForm.name} collection`,
      image: subForm.image,
      active: true,
      sortOrder: subcategories.length + 1,
    });
    setSubForm({ ...subForm, name: "" });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;
    const primaryImage = prodForm.gallery[0] || "/images/prod-groceries.png";
    const pct = Math.round(((prodForm.mrp - prodForm.price) / prodForm.mrp) * 100);
    const payload: Omit<Product, "id"> = {
      name: prodForm.name.trim(),
      shortName: prodForm.name.trim(),
      subtitle: `${prodForm.brand} • ${prodForm.sizeOrWeight}`,
      category: prodForm.category,
      subcategory: prodForm.subcategory,
      price: Number(prodForm.price),
      mrp: Number(prodForm.mrp),
      discountBadge: pct >= 5 ? `${pct}% OFF` : undefined,
      rating: 4.8,
      reviewsCount: 42,
      inStock: Number(prodForm.stock) > 0,
      stock: Number(prodForm.stock),
      brand: prodForm.brand,
      sizeOrWeight: prodForm.sizeOrWeight,
      featured: prodForm.featured,
      active: prodForm.active,
      image: primaryImage,
      gallery: prodForm.gallery.length ? prodForm.gallery : [primaryImage],
      description: prodForm.description.trim() || prodForm.name.trim(),
      dimensionsMaterial: `Brand: ${prodForm.brand} | Size/Weight: ${prodForm.sizeOrWeight}`,
      deliveryReturns: "Fast pan-India dispatch within 24 hours.",
      highlights: [
        "100% Authentic",
        "Quality Checked",
        "Eco-Friendly Pack",
        "Direct Sourcing",
      ],
    };

    if (editingProdId) {
      updateProduct(editingProdId, payload);
      setEditingProdId(null);
    } else {
      addProduct(payload);
    }
    setProdForm({
      ...prodForm,
      name: "",
      description: "",
      gallery: ["/images/prod-groceries.png"],
      mrp: 599,
      price: 499,
      stock: 25,
    });
    setProdModalOpen(false);
  };

  const openNewProductModal = (defaultCategory?: string) => {
    const cat = defaultCategory || categories[0]?.id || "groceries";
    const firstSub = subcategories.find((s) => s.categoryId === cat)?.id || "";
    setEditingProdId(null);
    setProdForm({
      name: "",
      description: "",
      category: cat,
      subcategory: firstSub,
      gallery: ["/images/prod-groceries.png"],
      mrp: 599,
      price: 499,
      stock: 25,
      sizeOrWeight: "1 Unit",
      brand: "Turiya",
      featured: true,
      active: true,
    });
    setProdModalOpen(true);
  };

  const startEditProduct = (p: Product) => {
    setEditingProdId(p.id);
    setProdForm({
      name: p.name,
      description: p.description,
      category: p.category,
      subcategory: p.subcategory,
      gallery: p.gallery && p.gallery.length > 0 ? p.gallery : [p.image],
      mrp: p.mrp,
      price: p.price,
      stock: p.stock,
      sizeOrWeight: p.sizeOrWeight,
      brand: p.brand,
      featured: p.featured,
      active: p.active,
    });
    setProdModalOpen(true);
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    sendAdminReply(reply);
    setReply("");
  };

  const statusPill = (status: OrderStatus) => {
    const map: Record<OrderStatus, string> = {
      Delivered: "bg-emerald-500 text-white",
      "Out for Delivery": "bg-sky-500 text-white",
      Shipped: "bg-sky-600 text-white",
      Packed: "bg-amber-400 text-[#1a1005]",
      Processing: "bg-amber-500 text-[#1a1005]",
      Confirmed: "bg-emerald-600 text-white",
      Pending: "bg-stone-300 text-[#1a1005]",
      Cancelled: "bg-rose-600 text-white",
    };
    return (
      <span
        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
          map[status] || "bg-stone-200 text-[#1a1005]"
        }`}
      >
        {status}
      </span>
    );
  };

  // Chart SVG calculations
  const chartData = SALES_POINTS[salesPeriod];
  const maxVal = Math.max(...chartData.map((d) => d.value), 1);
  const chartW = 520;
  const chartH = 170;
  const coords = chartData.map((d, i) => ({
    x: (i / Math.max(1, chartData.length - 1)) * (chartW - 40) + 20,
    y: chartH - 22 - (d.value / maxVal) * (chartH - 46),
    ...d,
  }));
  const linePath = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x},${pt.y}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x},${
    chartH - 18
  } L${coords[0].x},${chartH - 18} Z`;

  return (
    <div className="flex min-h-dvh w-full overflow-x-clip bg-gradient-to-br from-[#fbf4e4] via-[#f6ebd2] to-[#edd9ae] text-[#1f1206]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Espresso-Gold Sidebar (matching reference image) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between bg-gradient-to-b from-[#1a0d04] via-[#110802] to-[#0a0401] text-[#f5e7cb] shadow-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Turiya Logo */}
        <div className="flex items-center justify-between border-b border-[#e6b34c]/25 px-4 py-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex flex-col items-start text-left"
          >
            <img
              src="/turiya-logo.png"
              alt="Turiya"
              className="h-10 w-auto object-contain"
            />
            <span className="-mt-0.5 font-serif-luxury text-[10px] italic text-[#f3c861]">
              Crafted for Generations
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-[#f3c861] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Nav Items */}
        <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-[#ffe27a] via-[#f0bc36] to-[#c78614] text-[#1a0d04] shadow-md"
                    : "text-[#ebd9b8] hover:bg-[#e6b34c]/15 hover:text-[#ffe27a]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-[#1a0d04]" : "text-[#e6b34c]"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-[#ef4444] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Tagline & Storefront Exit */}
        <div className="border-t border-[#e6b34c]/25 bg-gradient-to-r from-[#2e1806] to-[#170b02] p-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e6b34c]/40 bg-[#120802] py-2 text-xs font-bold text-[#f9de7a] transition hover:bg-[#e6b34c] hover:text-[#1a0d04]"
          >
            <LogOut className="h-3.5 w-3.5" /> Back to Storefront
          </button>
        </div>
      </aside>

      {/* Right Main Canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-30 border-b border-[#d6b67c]/50 bg-[#fbf4e4]/95 px-4 py-3 backdrop-blur-sm sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c99b44]/40 bg-white text-[#2a1707] shadow-xs lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <h1 className="flex items-center gap-2 font-serif-luxury text-xl font-bold text-[#241305] sm:text-2xl">
                  <BarChart3 className="h-5 w-5 text-[#8f5b12]" />
                  {sidebarItems.find((i) => i.id === section)?.label}
                </h1>
                <p className="text-[11px] text-[#6d4f28] sm:text-xs">
                  Welcome back! Here&apos;s what&apos;s happening with your Turiya
                  store today.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
              <div className="flex items-center gap-2 rounded-full border border-[#d6b67c] bg-white py-1 pl-1.5 pr-3 shadow-xs">
                <img
                  src="/images/avatar-priya.png"
                  alt="Turiya Admin"
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="text-xs font-bold text-[#241305]">
                  {isStaffPortal ? "Staff" : "Admin"}
                </span>
              </div>

              {/* Interactive Calendar Date Picker (Hidden on Settings, Offers, Categories, Products, Dashboard, Groceries, Etikoppaka, Clothing & Reviews) */}
              {section !== "settings" &&
                section !== "offers" &&
                section !== "categories" &&
                section !== "products" &&
                section !== "dashboard" &&
                section !== "groceries-mgmt" &&
                section !== "wooden-mgmt" &&
                section !== "clothing" &&
                section !== "reviews" && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setCalendarOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-bold text-[#241305] shadow-xs transition hover:border-[#c98b18]"
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                  <span className="whitespace-nowrap">
                    {dateRange === "Custom" ? customDate : dateRange}
                  </span>
                  <ChevronDown className="h-3 w-3 shrink-0 text-[#6d4f28]" />
                </button>

                {calendarOpen && (
                  <>
                    <div
                      onClick={() => setCalendarOpen(false)}
                      className="fixed inset-0 z-40 bg-black/25 sm:hidden"
                    />
                    <div className="fixed inset-x-4 top-28 z-50 rounded-2xl border-2 border-[#d6b67c] bg-white p-3.5 text-xs text-[#241305] shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-72">
                      <div className="mb-2 flex items-center justify-between">
                        <p className="font-bold text-[#8f5b12]">
                          Select Date / Range
                        </p>
                        <button
                          type="button"
                          onClick={() => setCalendarOpen(false)}
                          className="rounded-full p-1 text-[#6d4f28] hover:bg-[#fbf4e4] sm:hidden"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          [
                            "Today",
                            "Last 7 Days",
                            "This Month",
                            "This Year",
                          ] as const
                        ).map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setDateRange(preset);
                              if (preset === "This Month") setSalesPeriod("Month");
                              else if (preset === "This Year") setSalesPeriod("Year");
                              else setSalesPeriod("Week");
                              setCalendarOpen(false);
                            }}
                            className={`rounded-xl px-2.5 py-2 font-bold transition ${
                              dateRange === preset
                                ? "bg-[#351e09] text-[#f9de7a]"
                                : "bg-[#fbf4e4] text-[#5c3a12] hover:bg-[#f3e3be]"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      <div className="mt-3 border-t border-[#efe4cf] pt-2.5">
                        <label className="block text-[11px] font-bold text-[#5c3a12]">
                          Pick Specific Date:
                        </label>
                        <input
                          type="date"
                          value={customDate}
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setDateRange("Custom");
                            setSalesPeriod("Week");
                            setCalendarOpen(false);
                          }}
                          className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-[#fbf4e4] px-2.5 py-2 text-xs font-semibold text-[#241305]"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Body */}
        <main className="flex-1 p-3.5 sm:p-6">
          {/* 1. DASHBOARD */}
          {section === "dashboard" && (
            <div className="space-y-5">
              {/* 5 Espresso-Gold KPI Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  {
                    label: "Total Revenue",
                    value: `₹${totalRevenue.toLocaleString("en-IN")}`,
                    delta: "12%",
                    up: true,
                    icon: TrendingUp,
                    iconBg: "bg-emerald-600",
                  },
                  {
                    label: "Total Orders",
                    value: orders.length,
                    delta: "8%",
                    up: true,
                    icon: ShoppingCart,
                    iconBg: "bg-amber-500",
                  },
                  {
                    label: "Total Customers",
                    value: customers.length,
                    delta: "14%",
                    up: true,
                    icon: Users,
                    iconBg: "bg-amber-400",
                  },
                  {
                    label: "Total Products",
                    value: products.length,
                    delta: "6%",
                    up: true,
                    icon: Package,
                    iconBg: "bg-amber-500",
                  },
                  {
                    label: "Low Stock",
                    value: lowStockCount,
                    delta: "Alert",
                    up: false,
                    icon: AlertTriangle,
                    iconBg: "bg-red-600",
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="relative overflow-hidden rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] via-[#241305] to-[#120902] p-4 text-center text-white shadow-lg"
                    >
                      <div
                        className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full ${kpi.iconBg} text-white shadow`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <p className="mt-2 text-xs font-medium text-[#e8d5b0]">
                        {kpi.label}
                      </p>
                      <p className="mt-0.5 font-serif-luxury text-xl font-bold text-white sm:text-2xl">
                        {kpi.value}
                      </p>
                      <p
                        className={`mt-1 inline-flex items-center gap-0.5 text-[11px] font-bold ${
                          kpi.up ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {kpi.up ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )}
                        {kpi.delta}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Middle Row: Sales Overview (8 cols) + Quick Actions & Manage Categories (4 cols) */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Sales Overview */}
                <div className="rounded-3xl border-2 border-[#d9a74a]/70 bg-gradient-to-br from-[#351e09] via-[#1f1004] to-[#120902] p-4 text-white shadow-xl sm:p-5 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="flex items-center gap-2 font-serif-luxury text-lg font-bold text-[#f9de7a]">
                      <BarChart3 className="h-5 w-5" /> Sales Overview
                    </h2>
                    <div className="flex items-center gap-1 rounded-full bg-[#120802] p-1 text-xs">
                      {(["Week", "Month", "Year"] as const).map((period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => setSalesPeriod(period)}
                          className={`rounded-full px-3 py-1 font-bold transition ${
                            salesPeriod === period
                              ? "bg-[#f3c861] text-[#1a0d04]"
                              : "text-[#d9ccb4] hover:text-white"
                          }`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
                    {/* Left Cream Summary Card */}
                    <div className="rounded-2xl bg-gradient-to-b from-[#fff3cf] to-[#f4d78b] p-4 text-[#1f1206] shadow md:col-span-4">
                      <p className="text-xs font-bold text-[#5c3a12]">
                        Total Sales
                      </p>
                      <p className="mt-1 font-serif-luxury text-2xl font-extrabold text-[#1f1206]">
                        ₹{(totalRevenue + 375000).toLocaleString("en-IN")}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-emerald-700">
                        ↑ 16% vs last {salesPeriod.toLowerCase()}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-[#c99b44]/30 pt-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[#5c3a12]">Total Orders</span>
                          <span className="font-bold">{orders.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#5c3a12]">New Customers</span>
                          <span className="font-bold">{customers.length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#5c3a12]">Avg. Order</span>
                          <span className="font-bold">
                            ₹
                            {Math.round(
                              totalRevenue / Math.max(1, orders.length)
                            ).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Interactive Gold SVG Area Chart */}
                    <div className="flex flex-col justify-between rounded-2xl border border-[#e6b34c]/25 bg-[#120802]/70 p-3 md:col-span-8">
                      <svg
                        viewBox={`0 0 ${chartW} ${chartH}`}
                        className="h-44 w-full overflow-visible"
                      >
                        <defs>
                          <linearGradient
                            id="salesAreaGrad"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#f9de7a"
                              stopOpacity="0.45"
                            />
                            <stop
                              offset="100%"
                              stopColor="#f9de7a"
                              stopOpacity="0.02"
                            />
                          </linearGradient>
                        </defs>
                        {[0.25, 0.5, 0.75].map((r) => (
                          <line
                            key={r}
                            x1={10}
                            y1={chartH * r}
                            x2={chartW - 10}
                            y2={chartH * r}
                            stroke="#e6b34c"
                            strokeOpacity="0.15"
                            strokeDasharray="4 4"
                          />
                        ))}
                        <path d={areaPath} fill="url(#salesAreaGrad)" />
                        <path
                          d={linePath}
                          fill="none"
                          stroke="#ffe175"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {coords.map((pt, idx) => (
                          <g key={pt.label}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={idx === Math.floor(coords.length / 2) ? 6 : 4.5}
                              fill="#fff3b8"
                              stroke="#c98b18"
                              strokeWidth="2"
                            />
                            <text
                              x={pt.x}
                              y={chartH - 3}
                              textAnchor="middle"
                              fill="#e8d5b0"
                              fontSize="11"
                            >
                              {pt.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right Column: Quick Actions + Manage Categories */}
                <div className="space-y-4 lg:col-span-4">
                  {/* Quick Actions */}
                  <div className="rounded-3xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#351e09] to-[#170b02] p-4 text-white shadow-xl">
                    <h2 className="font-serif-luxury text-base font-bold text-[#f9de7a]">
                      ⚡ Quick Actions
                    </h2>
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectSection("products");
                          openNewProductModal();
                        }}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#fff8e6] p-3 text-center text-[#1f1206] shadow transition hover:scale-[1.03]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                          <Plus className="h-4 w-4" />
                        </span>
                        <span className="text-[11px] font-bold leading-tight">
                          Add Product
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectSection("categories")}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#fff8e6] p-3 text-center text-[#1f1206] shadow transition hover:scale-[1.03]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3d230b] text-[#f9de7a]">
                          <LayoutGrid className="h-4 w-4" />
                        </span>
                        <span className="text-[11px] font-bold leading-tight">
                          Add Category
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectSection("orders")}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#fff8e6] p-3 text-center text-[#1f1206] shadow transition hover:scale-[1.03]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8f5b12] text-white">
                          <ShoppingCart className="h-4 w-4" />
                        </span>
                        <span className="text-[11px] font-bold leading-tight">
                          Manage Orders
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Manage Categories Preview */}
                  <div className="rounded-3xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#351e09] to-[#170b02] p-4 text-white shadow-xl">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif-luxury text-base font-bold text-[#f9de7a]">
                        Manage Categories
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectSection("categories")}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#f9de7a] hover:underline"
                      >
                        View All <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {categories.slice(0, 3).map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleSelectSection("categories")}
                          className="overflow-hidden rounded-xl bg-[#fff8e6] p-1.5 text-center text-[#1f1206] shadow transition hover:scale-[1.03]"
                        >
                          <img
                            src={c.homeImage}
                            alt={c.name}
                            className="aspect-square w-full rounded-lg bg-white object-contain p-1"
                          />
                          <p className="mt-1 truncate text-[10px] font-bold">
                            {c.shortName}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Recent Orders + Business Analytics */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Recent Orders Table */}
                <div className="rounded-3xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#351e09] to-[#170b02] p-4 text-white shadow-xl sm:p-5 lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif-luxury text-base font-bold text-[#f9de7a]">
                      Recent Orders
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleSelectSection("orders")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#f9de7a] hover:underline"
                    >
                      View All <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[440px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#e6b34c]/25 text-[#f3c861]">
                          <th className="py-2 pr-2">Order ID</th>
                          <th className="py-2 pr-2">Customer</th>
                          <th className="py-2 pr-2">Amount</th>
                          <th className="py-2 pr-2">Status</th>
                          <th className="py-2">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e6b34c]/15">
                        {orders.slice(0, 5).map((o) => (
                          <tr key={o.id}>
                            <td className="py-2.5 pr-2 font-bold text-[#f9de7a]">
                              {o.id}
                            </td>
                            <td className="py-2.5 pr-2">{o.customerName}</td>
                            <td className="py-2.5 pr-2 font-bold">
                              ₹{o.price.toLocaleString("en-IN")}
                            </td>
                            <td className="py-2.5 pr-2">
                              {statusPill(o.status)}
                            </td>
                            <td className="py-2.5 text-[#d9ccb4]">
                              {o.placedOn}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Business Analytics */}
                <div className="rounded-3xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#351e09] to-[#170b02] p-4 text-white shadow-xl sm:p-5 lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif-luxury text-base font-bold text-[#f9de7a]">
                      Business Analytics
                    </h2>
                    <span className="rounded-full border border-[#e6b34c]/40 bg-[#120802] px-3 py-1 text-[11px] font-semibold text-[#f9de7a]">
                      {dateRange === "Custom" ? customDate : dateRange}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      {
                        label: "Total Sales",
                        val: `₹${(totalRevenue + 375000).toLocaleString("en-IN")}`,
                        delta: "↑ 16%",
                        ok: true,
                        icon: ShoppingBag,
                        bg: "bg-emerald-600",
                      },
                      {
                        label: "Discounts",
                        val: "₹32,540",
                        delta: "↑ 10%",
                        ok: true,
                        icon: Tag,
                        bg: "bg-[#6b3c10]",
                      },
                      {
                        label: "Refunds",
                        val: `₹${orders
                          .filter((o) => o.paymentStatus === "Refunded")
                          .reduce((s, o) => s + o.price, 0)
                          .toLocaleString("en-IN")}`,
                        delta: "↓ 4%",
                        ok: false,
                        icon: AlertTriangle,
                        bg: "bg-emerald-700",
                      },
                      {
                        label: "Net Profit",
                        val: `₹${(totalRevenue + 320000).toLocaleString("en-IN")}`,
                        delta: "↑ 18%",
                        ok: true,
                        icon: TrendingUp,
                        bg: "bg-[#8f5b12]",
                      },
                    ].map((b) => {
                      const Icon = b.icon;
                      return (
                        <div
                          key={b.label}
                          className="rounded-2xl bg-[#fff8e6] p-3 text-center text-[#1f1206] shadow"
                        >
                          <span
                            className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full ${b.bg} text-white`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <p className="mt-2 text-sm font-extrabold sm:text-base">
                            {b.val}
                          </p>
                          <p className="text-[11px] font-semibold text-[#5c3a12]">
                            {b.label}
                          </p>
                          <p
                            className={`mt-1 text-[11px] font-bold ${
                              b.ok ? "text-emerald-700" : "text-rose-600"
                            }`}
                          >
                            {b.delta}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. CATEGORIES & SUBCATEGORIES (BLUEPRINT: 57 & 58 IN TURIYA COLORS) */}
          {section === "categories" && (() => {
            const filteredCats = categories.filter((c) => {
              const matchStatus =
                catStatusFilter === "all" ||
                (catStatusFilter === "active" ? c.active : !c.active);
              const matchSearch =
                !catSearch.trim() ||
                c.name.toLowerCase().includes(catSearch.toLowerCase());
              return matchStatus && matchSearch;
            });
            const activeCount = categories.filter((c) => c.active).length;
            const inactiveCount = categories.length - activeCount;

            return (
              <div className="space-y-5 pb-20">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Total Categories", val: categories.length, tone: "text-[#f9de7a]" },
                    { label: "Total Products", val: products.length, tone: "text-white" },
                    { label: "Active Categories", val: activeCount, tone: "text-emerald-400" },
                    { label: "Inactive Categories", val: inactiveCount, tone: "text-rose-400" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                    >
                      <p className="text-[11px] font-semibold text-[#e8d5b0]">
                        {k.label}
                      </p>
                      <p className={`mt-1 font-serif-luxury text-2xl font-bold ${k.tone}`}>
                        {k.val}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Controls Row: Grid/List + Status + Search + Add */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex overflow-hidden rounded-full border border-[#d6b67c] bg-white">
                      <button
                        type="button"
                        onClick={() => setCatViewMode("grid")}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold ${
                          catViewMode === "grid"
                            ? "bg-[#351e09] text-[#f9de7a]"
                            : "text-[#241305]"
                        }`}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" /> Grid
                      </button>
                      <button
                        type="button"
                        onClick={() => setCatViewMode("list")}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold ${
                          catViewMode === "list"
                            ? "bg-[#351e09] text-[#f9de7a]"
                            : "text-[#241305]"
                        }`}
                      >
                        <List className="h-3.5 w-3.5" /> List
                      </button>
                    </div>

                    <select
                      value={catStatusFilter}
                      onChange={(e) =>
                        setCatStatusFilter(e.target.value as typeof catStatusFilter)
                      }
                      className="rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-bold text-[#241305]"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  <div className="flex flex-1 items-center gap-2 sm:max-w-xs">
                    <div className="flex flex-1 items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3 py-1.5">
                      <Search className="h-3.5 w-3.5 text-[#8f5b12]" />
                      <input
                        type="text"
                        value={catSearch}
                        onChange={(e) => setCatSearch(e.target.value)}
                        placeholder="Search categories..."
                        className="w-full bg-transparent text-xs focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setCatForm({
                          name: "",
                          description: "",
                          image: "/images/cat-groceries.png",
                        });
                        setCatModalOpen(true);
                      }}
                      className="gold-pill-gradient shrink-0 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a0d04] shadow"
                    >
                      + Add Category
                    </button>
                  </div>
                </div>

                {/* Add Subcategory Card */}
                <form
                  onSubmit={handleAddSubcategory}
                  className="space-y-3 rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs"
                >
                  <h2 className="font-serif-luxury text-base font-bold text-[#241305]">
                    Add Subcategory (Syncs to Storefront)
                  </h2>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <select
                      value={subForm.categoryId}
                      onChange={(e) =>
                        setSubForm({ ...subForm, categoryId: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      value={subForm.name}
                      onChange={(e) =>
                        setSubForm({ ...subForm, name: e.target.value })
                      }
                      placeholder="Subcategory Name (e.g., Kids, Spices)"
                      className="w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="gold-pill-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-bold text-[#1a0d04]"
                    >
                      <Plus className="h-4 w-4" /> Add Subcategory
                    </button>
                  </div>
                </form>

                {/* Category Cards (Grid or List with Photos) */}
                <div
                  className={
                    catViewMode === "grid"
                      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                      : "space-y-3"
                  }
                >
                  {filteredCats.map((c) => {
                    const subs = subcategories.filter((s) => s.categoryId === c.id);
                    const prodCount = products.filter((p) => p.category === c.id).length;
                    return (
                      <div
                        key={c.id}
                        className="overflow-hidden rounded-2xl border-2 border-[#d6b67c] bg-white shadow-sm"
                      >
                        <div className="relative h-36 w-full overflow-hidden bg-[#fbf4e4]">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="h-full w-full object-cover object-right"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <span className="absolute bottom-2.5 left-3 rounded-full bg-[#351e09]/90 px-3 py-0.5 text-[11px] font-bold text-[#f9de7a]">
                            {prodCount} Products
                          </span>
                        </div>

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif-luxury text-lg font-bold text-[#241305]">
                                {c.name}
                              </p>
                              <p className="line-clamp-1 text-xs text-[#6d4f28]">
                                {c.description}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() =>
                                updateCategory(c.id, { active: !c.active })
                              }
                              className={`rounded-full px-3 py-1 font-bold ${
                                c.active
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {c.active ? "Active" : "Inactive"}
                            </button>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingCatId(c.id);
                                  setCatForm({
                                    name: c.name,
                                    description: c.description,
                                    image: c.image,
                                  });
                                  setCatModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold text-[#8f5b12]"
                              >
                                <Pencil className="h-3 w-3" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteCategory(c.id)}
                                className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700"
                              >
                                <Trash2 className="h-3 w-3" /> Delete
                              </button>
                            </div>
                          </div>

                          {subs.length > 0 && (
                            <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-[#f0e3c8] pt-3">
                              {subs.map((sub) => (
                                <div
                                  key={sub.id}
                                  className="flex flex-col items-center rounded-xl border border-[#e6d7bd] bg-[#fbf4e4] p-1.5 text-center text-[10px] font-semibold"
                                >
                                  <img
                                    src={sub.image}
                                    alt={sub.name}
                                    className="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
                                  />
                                  <span className="mt-1 line-clamp-1 text-[#241305]">
                                    {sub.name}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => deleteSubcategory(sub.id)}
                                    className="text-[9px] font-bold text-rose-600"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {catViewMode === "grid" && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setCatForm({
                          name: "",
                          description: "",
                          image: "/images/cat-groceries.png",
                        });
                        setCatModalOpen(true);
                      }}
                      className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#c98b18] bg-[#fffdf8] p-6 text-center transition hover:bg-[#fbf4e4]"
                    >
                      <span className="gold-pill-gradient flex h-12 w-12 items-center justify-center rounded-full text-[#1a0d04] shadow">
                        <Plus className="h-6 w-6" />
                      </span>
                      <p className="mt-3 font-serif-luxury text-base font-bold text-[#241305]">
                        Add New Category
                      </p>
                      <p className="mt-1 text-xs text-[#6d4f28]">
                        Create a category with photo to organize products
                      </p>
                    </button>
                  )}
                </div>

                {/* Floating Hanging + New Category Button */}
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatForm({
                      name: "",
                      description: "",
                      image: "/images/cat-groceries.png",
                    });
                    setCatModalOpen(true);
                  }}
                  className="gold-pill-gradient fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#fff2b2] px-5 py-3.5 text-sm font-bold text-[#1a0d04] shadow-2xl transition hover:scale-105 active:scale-95"
                >
                  <Plus className="h-5 w-5 stroke-[2.5]" /> New Category
                </button>
              </div>
            );
          })()}

          {/* 3 & 11. PRODUCTS, GROCERIES, WOODEN & CLOTHING MANAGEMENT (WITH SEPARATE KIDS/WOMEN/MEN TABS) */}
          {(section === "products" ||
            section === "clothing" ||
            section === "groceries-mgmt" ||
            section === "wooden-mgmt") && (() => {
            const activeCatScope =
              section === "clothing"
                ? "clothing"
                : section === "groceries-mgmt"
                ? "groceries"
                : section === "wooden-mgmt"
                ? "wooden"
                : null;
            const scopeSubs = activeCatScope
              ? subcategories
                  .filter((s) => s.categoryId === activeCatScope && s.active)
                  .sort((a, b) => a.sortOrder - b.sortOrder)
              : [];
            const scopedProducts = products.filter((p) => {
              if (activeCatScope && p.category !== activeCatScope) return false;
              if (mgmtSubFilter !== "all" && p.subcategory !== mgmtSubFilter)
                return false;
              return true;
            });

            const displayProducts = scopedProducts.filter((p) => {
              const matchCat =
                prodCatFilter === "all" || p.category === prodCatFilter;
              const matchStatus =
                prodStatusFilter === "all" ||
                (prodStatusFilter === "active"
                  ? p.active && p.stock > 0
                  : prodStatusFilter === "low"
                  ? p.stock > 0 && p.stock <= 18
                  : p.stock <= 0);
              const q = prodSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.subcategory.toLowerCase().includes(q);
              return matchCat && matchStatus && matchQ;
            });

            return (
            <div className="space-y-4 pb-20">
              {/* 4 KPI Cards (Blueprint 59 & 60 in Turiya Colors) */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Total Products", val: scopedProducts.length, tone: "text-[#f9de7a]" },
                  { label: "Active", val: scopedProducts.filter((p) => p.active && p.stock > 0).length, tone: "text-emerald-400" },
                  { label: "Low Stock", val: scopedProducts.filter((p) => p.stock > 0 && p.stock <= 18).length, tone: "text-amber-400" },
                  { label: "Out of Stock", val: scopedProducts.filter((p) => p.stock <= 0).length, tone: "text-rose-400" },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                  >
                    <p className="text-[11px] font-semibold text-[#e8d5b0]">
                      {k.label}
                    </p>
                    <p className={`mt-1 font-serif-luxury text-2xl font-bold ${k.tone}`}>
                      {k.val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Filter & View Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex overflow-hidden rounded-full border border-[#d6b67c] bg-white">
                    <button
                      type="button"
                      onClick={() => setProdViewMode("grid")}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold ${
                        prodViewMode === "grid"
                          ? "bg-[#351e09] text-[#f9de7a]"
                          : "text-[#241305]"
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" /> Grid
                    </button>
                    <button
                      type="button"
                      onClick={() => setProdViewMode("list")}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold ${
                        prodViewMode === "list"
                          ? "bg-[#351e09] text-[#f9de7a]"
                          : "text-[#241305]"
                      }`}
                    >
                      <List className="h-3.5 w-3.5" /> List
                    </button>
                  </div>

                  {!activeCatScope && (
                    <select
                      value={prodCatFilter}
                      onChange={(e) => setProdCatFilter(e.target.value)}
                      className="rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-bold text-[#241305]"
                    >
                      <option value="all">All Categories</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  )}

                  <select
                    value={prodStatusFilter}
                    onChange={(e) =>
                      setProdStatusFilter(e.target.value as typeof prodStatusFilter)
                    }
                    className="rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-bold text-[#241305]"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="low">Low Stock</option>
                    <option value="out">Out of Stock</option>
                  </select>
                </div>

                <div className="flex w-full items-center gap-2 sm:w-auto sm:max-w-xs sm:flex-1">
                  <div className="flex flex-1 items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3 py-1.5">
                    <Search className="h-3.5 w-3.5 text-[#8f5b12]" />
                    <input
                      type="text"
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder="Search products..."
                      className="w-full bg-transparent text-xs focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openNewProductModal(activeCatScope || undefined)
                    }
                    className="gold-pill-gradient shrink-0 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a0d04] shadow"
                  >
                    + Add Product
                  </button>
                </div>
              </div>

              {/* 3-Column Subcategory Cards with Related Pics (123 / 456 / 789) */}
              {scopeSubs.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                  <button
                    type="button"
                    onClick={() => setMgmtSubFilter("all")}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 p-2.5 text-center transition ${
                      mgmtSubFilter === "all"
                        ? "border-[#c98b18] bg-[#351e09] text-[#f9de7a] shadow"
                        : "border-[#d6b67c] bg-white text-[#241305]"
                    }`}
                  >
                    <img
                      src={
                        categories.find((c) => c.id === activeCatScope)
                          ?.homeImage || "/images/prod-groceries.png"
                      }
                      alt="All"
                      className="h-12 w-12 rounded-xl bg-white object-contain p-1"
                    />
                    <span className="mt-1.5 text-[11px] font-bold leading-tight">
                      All (
                      {
                        products.filter((p) => p.category === activeCatScope)
                          .length
                      }
                      )
                    </span>
                  </button>
                  {scopeSubs.map((sub) => {
                    const cnt = products.filter(
                      (p) =>
                        p.category === activeCatScope &&
                        p.subcategory === sub.id
                    ).length;
                    const active = mgmtSubFilter === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setMgmtSubFilter(sub.id)}
                        className={`flex flex-col items-center justify-center rounded-2xl border-2 p-2.5 text-center transition ${
                          active
                            ? "border-[#c98b18] bg-[#351e09] text-[#f9de7a] shadow"
                            : "border-[#d6b67c] bg-white text-[#241305] hover:border-[#c98b18]/60"
                        }`}
                      >
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="h-12 w-12 rounded-xl bg-white object-contain p-1"
                        />
                        <span className="mt-1.5 line-clamp-1 text-[11px] font-bold leading-tight">
                          {sub.name} ({cnt})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                className={
                  prodViewMode === "grid"
                    ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                    : "space-y-2.5"
                }
              >
                {displayProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 text-xs shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-14 w-14 rounded-xl border border-[#f0e3c8] object-contain p-1"
                        />
                        <div>
                          <p className="font-bold text-[#241305]">{p.name}</p>
                          <p className="text-[#6d4f28]">
                            {p.category} → {p.subcategory} • ₹{p.price} (MRP ₹
                            {p.mrp}) • Stock: {p.stock} •{" "}
                            {p.gallery?.length || 1} photo(s)
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateProduct(p.id, { featured: !p.featured })
                          }
                          className={`rounded-full px-3 py-1 font-bold ${
                            p.featured
                              ? "bg-amber-100 text-amber-800"
                              : "bg-stone-100 text-stone-600"
                          }`}
                        >
                          Featured
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateProduct(p.id, { active: !p.active })
                          }
                          className={`rounded-full px-3 py-1 font-bold ${
                            p.active
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {p.active ? "Active" : "Hidden"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setViewDetailModal({
                              title: p.name,
                              rows: [
                                { label: "Category", value: `${p.category} → ${p.subcategory}` },
                                { label: "Price / MRP", value: `₹${p.price} / ₹${p.mrp}` },
                                { label: "Stock", value: `${p.stock} units` },
                                { label: "Brand", value: p.brand },
                                { label: "Size / Weight", value: p.sizeOrWeight },
                                { label: "Status", value: p.active ? "Active" : "Hidden" },
                              ],
                            })
                          }
                          aria-label="View product"
                          className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-white px-2.5 py-1 font-bold text-[#5c3a12]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditProduct(p)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold text-[#8f5b12]"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Floating Hanging + New Product Button */}
              <button
                type="button"
                onClick={() =>
                  openNewProductModal(activeCatScope || undefined)
                }
                className="gold-pill-gradient fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#fff2b2] px-5 py-3.5 text-sm font-bold text-[#1a0d04] shadow-2xl transition hover:scale-105 active:scale-95"
              >
                <Plus className="h-5 w-5 stroke-[2.5]" /> New Product
              </button>
            </div>
            );
          })()}

          {/* 5. ORDERS MANAGEMENT (REFERENCE BLUEPRINT IN TURIYA COLORS + MOBILE VIEW + /STAFF SUPPORT) */}
          {section === "orders" && (() => {
            const getCity = (addr: string) => {
              const parts = addr.split(",").map((s) => s.trim()).filter(Boolean);
              return parts.length >= 2 ? parts[parts.length - 2] : parts[0] || "Hyderabad";
            };
            const getInitials = (name: string) =>
              name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

            const locationsList = Array.from(new Set(orders.map((o) => getCity(o.deliveryAddress))));
            const paymentMethodsList = Array.from(new Set(orders.map((o) => o.paymentMethod)));

            const pendingCnt = orders.filter((o) => o.status === "Pending" || o.status === "Confirmed").length;
            const processingCnt = orders.filter((o) => o.status === "Processing" || o.status === "Packed").length;
            const ofdCnt = orders.filter((o) => o.status === "Out for Delivery" || o.status === "Shipped").length;
            const deliveredCnt = orders.filter((o) => o.status === "Delivered").length;
            const cancelledCnt = orders.filter((o) => o.status === "Cancelled").length;

            const filteredOrders = orders.filter((o) => {
              const matchStatus =
                orderStatusFilter === "all" || o.status === orderStatusFilter;
              const matchPay =
                orderPaymentFilter === "all" || o.paymentMethod === orderPaymentFilter;
              const matchLoc =
                orderLocationFilter === "all" || getCity(o.deliveryAddress) === orderLocationFilter;
              const matchDate =
                orderPeriod === "All Dates" ||
                orderPeriod === "This Month" ||
                orderPeriod === "Last 7 Days" ||
                (orderPeriod === "Today" && o.status === "Pending");
              const q = orderSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                o.id.toLowerCase().includes(q) ||
                o.customerName.toLowerCase().includes(q) ||
                o.customerPhone.toLowerCase().includes(q) ||
                o.productName.toLowerCase().includes(q);
              return matchStatus && matchPay && matchLoc && matchDate && matchQ;
            });

            const totalPages = Math.max(1, Math.ceil(filteredOrders.length / orderPerPage));
            const safePage = Math.min(orderPage, totalPages);
            const startIdx = (safePage - 1) * orderPerPage;
            const pagedOrders = filteredOrders.slice(startIdx, startIdx + orderPerPage);

            const exportOrdersCsv = () => {
              const rows = [
                ["Order ID", "Customer", "Phone", "Product", "Qty", "Amount", "Payment", "Location", "Date", "Status"],
                ...filteredOrders.map((o) => [
                  o.id,
                  o.customerName,
                  o.customerPhone,
                  o.productName.replace(/,/g, " "),
                  String(o.qty),
                  String(o.price),
                  o.paymentMethod,
                  getCity(o.deliveryAddress),
                  o.placedOn,
                  o.status,
                ]),
              ];
              const csv = rows.map((r) => r.join(",")).join("\n");
              const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "turiya-orders-report.csv";
              a.click();
              URL.revokeObjectURL(url);
              showToast("Orders exported as CSV");
            };

            const statusBadgeCls = (st: OrderStatus) =>
              st === "Delivered"
                ? "bg-emerald-100 text-emerald-700"
                : st === "Cancelled"
                ? "bg-rose-100 text-rose-700"
                : st === "Out for Delivery" || st === "Shipped"
                ? "bg-sky-100 text-sky-700"
                : st === "Processing" || st === "Packed"
                ? "bg-amber-100 text-amber-800"
                : "bg-[#fbf4e4] text-[#8f5b12]";

            return (
              <div className="space-y-4">
                {/* Breadcrumb & Header Banner */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs">
                  <div>
                    <p className="text-[11px] font-semibold text-[#8f5b12]">
                      <button
                        type="button"
                        onClick={() => setSection("dashboard")}
                        className="hover:underline"
                      >
                        {isStaffPortal ? "Staff Portal" : "Home"}
                      </button>{" "}
                      / Orders
                    </p>
                    <h2 className="mt-0.5 font-serif-luxury text-xl font-bold text-[#241305] sm:text-2xl">
                      Orders Management
                    </h2>
                    <p className="text-xs text-[#6d4f28]">
                      Track, manage and process Turiya customer orders efficiently.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-[#e6b34c]/40 bg-[#fbf4e4] px-3.5 py-2">
                    <Truck className="h-5 w-5 text-[#8f5b12]" />
                    <div className="text-xs">
                      <p className="font-bold text-[#241305]">Live Dispatch</p>
                      <p className="text-[11px] text-[#6d4f28]">
                        {orders.length} synced orders
                      </p>
                    </div>
                  </div>
                </div>

                {/* 6 Espresso-Gold KPI Cards */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  {[
                    { label: "Total Orders", val: orders.length, icon: ShoppingCart, tone: "text-[#f9de7a]" },
                    { label: "Pending", val: pendingCnt, icon: Clock, tone: "text-amber-300" },
                    { label: "Processing", val: processingCnt, icon: Package, tone: "text-amber-400" },
                    { label: "Out for Delivery", val: ofdCnt, icon: Truck, tone: "text-sky-300" },
                    { label: "Delivered", val: deliveredCnt, icon: CheckCircle2, tone: "text-emerald-400" },
                    { label: "Cancelled", val: cancelledCnt, icon: XCircle, tone: "text-rose-400" },
                  ].map((k) => {
                    const Icon = k.icon;
                    return (
                      <div
                        key={k.label}
                        className="flex items-center gap-2.5 rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3 text-white shadow"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f9de7a]/15">
                          <Icon className={`h-4 w-4 ${k.tone}`} />
                        </div>
                        <div className="min-w-0">
                          <p className={`font-serif-luxury text-lg font-bold leading-tight ${k.tone}`}>
                            {k.val}
                          </p>
                          <p className="truncate text-[10px] font-semibold text-[#e8d5b0]">
                            {k.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Status Pill Tabs */}
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    { id: "all", label: "All Orders", icon: ShoppingCart },
                    { id: "Pending", label: "Pending", icon: Clock },
                    { id: "Processing", label: "Processing", icon: Package },
                    { id: "Packed", label: "Packed", icon: ShoppingBag },
                    { id: "Out for Delivery", label: "Out for Delivery", icon: Truck },
                    { id: "Delivered", label: "Delivered", icon: CheckCircle2 },
                    { id: "Cancelled", label: "Cancelled", icon: XCircle },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = orderStatusFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setOrderStatusFilter(tab.id);
                          setOrderPage(1);
                        }}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                          active
                            ? "bg-[#351e09] text-[#f9de7a] shadow"
                            : "border border-[#d6b67c] bg-white text-[#241305] hover:bg-[#fbf4e4]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Search + Filter Dropdowns + Export Toolbar */}
                <div className="grid grid-cols-1 gap-2 rounded-2xl border border-[#d6b67c] bg-white p-3 shadow-xs sm:grid-cols-2 lg:grid-cols-12">
                  <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-2 lg:col-span-4">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => {
                        setOrderSearch(e.target.value);
                        setOrderPage(1);
                      }}
                      placeholder="Search by order ID, customer, mobile..."
                      className="w-full bg-transparent text-xs focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-2.5 py-2 text-xs font-bold text-[#241305] lg:col-span-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <select
                      value={orderPeriod}
                      onChange={(e) => {
                        setOrderPeriod(e.target.value);
                        setOrderPage(1);
                      }}
                      className="w-full bg-transparent focus:outline-none"
                    >
                      <option value="All Dates">All Dates</option>
                      <option value="Today">Today</option>
                      <option value="Last 7 Days">Last 7 Days</option>
                      <option value="This Month">This Month</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-2.5 py-2 text-xs font-bold text-[#241305] lg:col-span-2">
                    <CreditCard className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <select
                      value={orderPaymentFilter}
                      onChange={(e) => {
                        setOrderPaymentFilter(e.target.value);
                        setOrderPage(1);
                      }}
                      className="w-full bg-transparent focus:outline-none"
                    >
                      <option value="all">All Payment Methods</option>
                      {paymentMethodsList.map((pm) => (
                        <option key={pm} value={pm}>
                          {pm}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-2.5 py-2 text-xs font-bold text-[#241305] lg:col-span-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <select
                      value={orderLocationFilter}
                      onChange={(e) => {
                        setOrderLocationFilter(e.target.value);
                        setOrderPage(1);
                      }}
                      className="w-full bg-transparent focus:outline-none"
                    >
                      <option value="all">All Locations</option>
                      {locationsList.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2 lg:col-span-2">
                    <select
                      value={orderStatusFilter}
                      onChange={(e) => {
                        setOrderStatusFilter(e.target.value);
                        setOrderPage(1);
                      }}
                      className="min-w-0 flex-1 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-2.5 py-2 text-xs font-bold text-[#241305] focus:outline-none"
                    >
                      <option value="all">All Status</option>
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={exportOrdersCsv}
                      className="gold-pill-gradient inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-[#1a0d04] shadow"
                    >
                      <Download className="h-3.5 w-3.5" /> Export
                    </button>
                  </div>
                </div>

                {/* Desktop Table View (Reference Blueprint in Turiya Palette) */}
                <div className="hidden overflow-hidden rounded-2xl border border-[#d6b67c] bg-white shadow-xs lg:block">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#efe4cf] bg-[#fbf4e4] text-[11px] font-bold text-[#5c3a12]">
                        <tr>
                          <th className="p-3">
                            <input
                              type="checkbox"
                              checked={
                                pagedOrders.length > 0 &&
                                pagedOrders.every((o) => selectedOrderIds.includes(o.id))
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedOrderIds(pagedOrders.map((o) => o.id));
                                } else {
                                  setSelectedOrderIds([]);
                                }
                              }}
                              aria-label="Select all orders"
                              className="h-3.5 w-3.5 accent-[#8f5b12]"
                            />
                          </th>
                          <th className="p-3">Order ID</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Items</th>
                          <th className="p-3">Order Amount</th>
                          <th className="p-3">Payment</th>
                          <th className="p-3">Location</th>
                          <th className="p-3">Order Date</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f3ead8]">
                        {pagedOrders.map((o) => {
                          const city = getCity(o.deliveryAddress);
                          const isEditing = editingOrderId === o.id;
                          return (
                            <tr key={o.id} className="hover:bg-[#fbf4e4]/50">
                              <td className="p-3">
                                <input
                                  type="checkbox"
                                  checked={selectedOrderIds.includes(o.id)}
                                  onChange={(e) =>
                                    setSelectedOrderIds((prev) =>
                                      e.target.checked
                                        ? [...prev, o.id]
                                        : prev.filter((id) => id !== o.id)
                                    )
                                  }
                                  aria-label={`Select ${o.id}`}
                                  className="h-3.5 w-3.5 accent-[#8f5b12]"
                                />
                              </td>
                              <td className="p-3 font-bold text-[#241305]">
                                {o.id}
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-2.5">
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#351e09] text-[11px] font-bold text-[#f9de7a]">
                                    {getInitials(o.customerName)}
                                  </span>
                                  <div>
                                    <p className="font-bold text-[#241305]">
                                      {o.customerName}
                                    </p>
                                    <p className="text-[11px] text-[#6d4f28]">
                                      {o.customerPhone}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <img
                                    src={o.image}
                                    alt={o.productName}
                                    className="h-9 w-9 rounded-lg border border-[#f0e3c8] object-contain p-0.5"
                                  />
                                  <div>
                                    <p className="max-w-[140px] truncate font-semibold text-[#241305]">
                                      {o.productName}
                                    </p>
                                    <span className="rounded-full bg-[#fbf4e4] px-2 py-0.5 text-[10px] font-bold text-[#8f5b12]">
                                      Qty {o.qty}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3 font-bold text-[#b84a14]">
                                ₹{o.price.toLocaleString("en-IN")}
                              </td>
                              <td className="p-3">
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#dfd2bc] bg-[#fbf4e4] px-2.5 py-1 text-[11px] font-bold text-[#5c3a12]">
                                  <CreditCard className="h-3 w-3 text-[#8f5b12]" />
                                  {o.paymentMethod}
                                </span>
                              </td>
                              <td className="p-3">
                                <span className="inline-flex items-center gap-1 text-[#5c3a12]">
                                  <MapPin className="h-3 w-3 text-[#8f5b12]" />
                                  {city}
                                </span>
                              </td>
                              <td className="p-3 text-[#6d4f28]">
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="h-3 w-3 text-[#8f5b12]" />
                                  {o.placedOn}
                                </span>
                              </td>
                              <td className="p-3">
                                {isEditing ? (
                                  <select
                                    value={o.status}
                                    onChange={(e) => {
                                      updateOrderStatus(o.id, e.target.value as OrderStatus);
                                      setEditingOrderId(null);
                                    }}
                                    className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-2.5 py-1 text-[11px] font-bold text-[#241305]"
                                  >
                                    {ORDER_STATUSES.map((st) => (
                                      <option key={st} value={st}>
                                        {st}
                                      </option>
                                    ))}
                                  </select>
                                ) : (
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${statusBadgeCls(
                                      o.status
                                    )}`}
                                  >
                                    {o.status}
                                  </span>
                                )}
                              </td>
                              <td className="p-3">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setViewDetailModal({
                                        title: `Order ${o.id}`,
                                        rows: [
                                          { label: "Customer", value: `${o.customerName} (${o.customerPhone})` },
                                          { label: "Product", value: `${o.productName} × ${o.qty}` },
                                          { label: "Amount", value: `₹${o.price.toLocaleString("en-IN")}` },
                                          { label: "Payment", value: `${o.paymentMethod} (${o.paymentStatus})` },
                                          { label: "Status", value: o.status },
                                          { label: "Address", value: o.deliveryAddress },
                                        ],
                                      })
                                    }
                                    aria-label="View order details"
                                    className="rounded-full border border-[#d6b67c] bg-[#fbf4e4] p-1.5 text-[#5c3a12]"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingOrderId(isEditing ? null : o.id)
                                    }
                                    aria-label="Edit order status"
                                    className="rounded-full border border-[#d6b67c] bg-[#fbf4e4] p-1.5 text-[#8f5b12]"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      updateOrderStatus(o.id, "Cancelled");
                                      showToast(`Order ${o.id} marked Cancelled`);
                                    }}
                                    aria-label="Cancel order"
                                    className="rounded-full bg-rose-100 p-1.5 text-rose-700"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Mobile Card View (Zero Horizontal Overflow) */}
                <div className="space-y-3 lg:hidden">
                  {pagedOrders.map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-[#d6b67c] bg-white p-3.5 text-xs shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3c8] pb-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#351e09] text-[10px] font-bold text-[#f9de7a]">
                            {getInitials(o.customerName)}
                          </span>
                          <div>
                            <p className="font-bold text-[#8f5b12]">
                              {o.id} • {o.customerName}
                            </p>
                            <p className="text-[10px] text-[#6d4f28]">
                              {o.customerPhone} • {getCity(o.deliveryAddress)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${statusBadgeCls(
                            o.status
                          )}`}
                        >
                          {o.status}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start gap-3">
                        <img
                          src={o.image}
                          alt={o.productName}
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#f0e3c8] object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#241305] break-words">
                            {o.productName}
                          </p>
                          <p className="mt-0.5 font-bold text-[#b84a14]">
                            Qty: {o.qty} • ₹{o.price.toLocaleString("en-IN")} • {o.paymentMethod}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#6d4f28]">
                            {o.placedOn}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f0e3c8] pt-2.5">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            updateOrderStatus(o.id, e.target.value as OrderStatus)
                          }
                          className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-2.5 py-1.5 text-xs font-bold text-[#241305]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setViewDetailModal({
                                title: `Order ${o.id}`,
                                rows: [
                                  { label: "Customer", value: `${o.customerName} (${o.customerPhone})` },
                                  { label: "Product", value: `${o.productName} × ${o.qty}` },
                                  { label: "Amount", value: `₹${o.price.toLocaleString("en-IN")}` },
                                  { label: "Payment", value: `${o.paymentMethod} (${o.paymentStatus})` },
                                  { label: "Status", value: o.status },
                                  { label: "Address", value: o.deliveryAddress },
                                ],
                              })
                            }
                            aria-label="View order details"
                            className="rounded-full border border-[#d6b67c] bg-[#fbf4e4] p-2 text-[#5c3a12]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateOrderStatus(o.id, "Cancelled");
                              showToast(`Order ${o.id} marked Cancelled`);
                            }}
                            aria-label="Cancel order"
                            className="rounded-full bg-rose-100 p-2 text-rose-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white px-4 py-3 text-xs shadow-xs">
                  <p className="font-semibold text-[#6d4f28]">
                    Showing {filteredOrders.length === 0 ? 0 : startIdx + 1} –{" "}
                    {Math.min(startIdx + orderPerPage, filteredOrders.length)} of{" "}
                    {filteredOrders.length} orders
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
                      className="rounded-lg border border-[#d6b67c] p-1.5 text-[#5c3a12] disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                      <button
                        key={pg}
                        type="button"
                        onClick={() => setOrderPage(pg)}
                        className={`h-7 min-w-7 rounded-lg px-2 font-bold ${
                          safePage === pg
                            ? "bg-[#351e09] text-[#f9de7a]"
                            : "border border-[#d6b67c] text-[#241305]"
                        }`}
                      >
                        {pg}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setOrderPage((p) => Math.min(totalPages, p + 1))}
                      className="rounded-lg border border-[#d6b67c] p-1.5 text-[#5c3a12] disabled:opacity-40"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <select
                    value={orderPerPage}
                    onChange={(e) => {
                      setOrderPerPage(Number(e.target.value));
                      setOrderPage(1);
                    }}
                    className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1.5 font-bold text-[#241305]"
                  >
                    <option value={5}>5 per page</option>
                    <option value={10}>10 per page</option>
                    <option value={20}>20 per page</option>
                  </select>
                </div>
              </div>
            );
          })()}

          {/* 6. CUSTOMERS (THIS MONTH, CUSTOMER TYPE, CALENDAR, LOYAL/VIP/REPEAT ICONS & EYE/PENCIL/DELETE) */}
          {section === "customers" && (() => {
            const getCustomerType = (ordersCnt: number, spent: number) => {
              if (spent >= 3000) return { label: "VIP", icon: Award, cls: "bg-purple-100 text-purple-800" };
              if (ordersCnt >= 3) return { label: "Loyal", icon: Crown, cls: "bg-amber-100 text-amber-800" };
              if (ordersCnt >= 2) return { label: "Repeat", icon: RefreshCw, cls: "bg-emerald-100 text-emerald-800" };
              return { label: "New", icon: UserPlus, cls: "bg-sky-100 text-sky-800" };
            };

            const filteredCusts = customers.filter((c) => {
              const tier = getCustomerType(c.totalOrders, c.totalSpent).label;
              const matchTab =
                custTab === "all" ||
                (custTab === "active" ? c.active : !c.active);
              const matchType =
                custTypeFilter === "all" || tier === custTypeFilter;
              const q = custSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                c.name.toLowerCase().includes(q) ||
                c.phone.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q);
              return matchTab && matchType && matchQ;
            });
            const activeCusts = customers.filter((c) => c.active).length;
            const repeatBuyers = customers.filter((c) => c.totalOrders >= 2).length;

            return (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Total Customers", val: customers.length },
                    { label: "Active Members", val: activeCusts },
                    { label: "Repeat Buyers", val: repeatBuyers },
                    { label: "Loyal & VIP", val: customers.filter((c) => c.totalSpent >= 2000).length },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                    >
                      <p className="text-[11px] font-semibold text-[#e8d5b0]">
                        {k.label}
                      </p>
                      <p className="mt-1 font-serif-luxury text-2xl font-bold text-[#f9de7a]">
                        {k.val}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tabs + Search */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex gap-1.5">
                    {(["all", "active", "blocked"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCustTab(t)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize ${
                          custTab === t
                            ? "bg-[#351e09] text-[#f9de7a]"
                            : "border border-[#d6b67c] bg-white text-[#241305]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-1 items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 sm:max-w-xs">
                    <Search className="h-3.5 w-3.5 text-[#8f5b12]" />
                    <input
                      type="text"
                      value={custSearch}
                      onChange={(e) => setCustSearch(e.target.value)}
                      placeholder="Search customers..."
                      className="w-full bg-transparent text-xs focus:outline-none"
                    />
                  </div>
                </div>

                {/* Calendar (This Month), Customer Type, All Status Dropdowns */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 text-xs font-bold text-[#241305]">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <select
                      value={custPeriod}
                      onChange={(e) => setCustPeriod(e.target.value)}
                      className="w-full bg-transparent focus:outline-none"
                    >
                      <option>This Month</option>
                      <option>Last 7 Days</option>
                      <option>All Time</option>
                    </select>
                  </div>

                  <select
                    value={custTypeFilter}
                    onChange={(e) => setCustTypeFilter(e.target.value)}
                    aria-label="Customer Type"
                    className="rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 text-xs font-bold text-[#241305]"
                  >
                    <option value="all">Customer Type: All</option>
                    <option value="VIP">VIP</option>
                    <option value="Loyal">Loyal</option>
                    <option value="Repeat">Repeat</option>
                    <option value="New">New</option>
                  </select>

                  <select
                    value={custTab}
                    onChange={(e) => setCustTab(e.target.value as typeof custTab)}
                    aria-label="All Status"
                    className="rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 text-xs font-bold text-[#241305]"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>

                <div className="space-y-2.5">
                  {filteredCusts.map((c) => {
                    const tier = getCustomerType(c.totalOrders, c.totalSpent);
                    const TierIcon = tier.icon;
                    return (
                      <div
                        key={c.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#351e09] font-serif-luxury text-sm font-bold text-[#f9de7a]">
                            {c.name[0]}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-bold text-[#241305]">
                                {c.name} ({c.id})
                              </p>
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${tier.cls}`}
                              >
                                <TierIcon className="h-3 w-3" /> {tier.label}
                              </span>
                            </div>
                            <p className="text-[#6d4f28]">
                              {c.phone} • {c.email} • {c.city}
                            </p>
                            <p className="mt-0.5 text-[11px] font-semibold text-[#5c3a12]">
                              {c.totalOrders} Orders • ₹
                              {c.totalSpent.toLocaleString("en-IN")} Spent
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleCustomerActive(c.id)}
                            className={`rounded-full px-3 py-1 font-bold ${
                              c.active
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {c.active ? "Active" : "Blocked"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setViewDetailModal({
                                title: `${c.name} (${c.id})`,
                                rows: [
                                  { label: "Tier", value: tier.label },
                                  { label: "Phone", value: c.phone },
                                  { label: "Email", value: c.email },
                                  { label: "City", value: c.city },
                                  { label: "Total Orders", value: String(c.totalOrders) },
                                  { label: "Total Spent", value: `₹${c.totalSpent.toLocaleString("en-IN")}` },
                                ],
                              })
                            }
                            aria-label="View customer"
                            className="rounded-full border border-[#d6b67c] bg-white p-2 text-[#5c3a12]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              toggleCustomerActive(c.id);
                              showToast(`Updated ${c.name} status`);
                            }}
                            aria-label="Edit customer"
                            className="rounded-full border border-[#d6b67c] bg-[#fbf4e4] p-2 text-[#8f5b12]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* 8. PAYMENTS & TRANSACTIONS (BLUEPRINT: 63 & 64 IN TURIYA COLORS) */}
          {section === "payments" && (() => {
            const paidTotal = orders
              .filter((o) => o.paymentStatus === "Paid")
              .reduce((s, o) => s + o.price, 0);
            const refundTotal = orders
              .filter((o) => o.paymentStatus === "Refunded")
              .reduce((s, o) => s + o.price, 0);
            const filteredPay = orders.filter((o) => {
              const matchTab = payTab === "all" || o.paymentStatus === payTab;
              const matchMethod =
                payMethodFilter === "all" ||
                o.paymentMethod.toLowerCase().includes(payMethodFilter.toLowerCase());
              const q = paySearch.trim().toLowerCase();
              const matchQ =
                !q ||
                o.id.toLowerCase().includes(q) ||
                o.customerName.toLowerCase().includes(q) ||
                o.paymentMethod.toLowerCase().includes(q);
              return matchTab && matchMethod && matchQ;
            });

            const exportCsv = () => {
              const rows = [
                ["Transaction ID", "Order ID", "Customer", "Amount", "Method", "Status", "Date"],
                ...filteredPay.map((o, idx) => [
                  `TXN${89456320 + idx}`,
                  o.id,
                  o.customerName,
                  String(o.price),
                  o.paymentMethod,
                  o.paymentStatus === "Paid" ? "Successful" : o.paymentStatus,
                  o.placedOn,
                ]),
              ];
              const csv = rows.map((r) => r.join(",")).join("\n");
              const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "turiya-payments-report.csv";
              a.click();
              URL.revokeObjectURL(url);
              showToast("Payments report exported!");
            };

            return (
              <div className="space-y-5">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Total Payments", val: `₹${totalRevenue.toLocaleString("en-IN")}`, delta: "↑ 18.5%", ok: true },
                    { label: "Successful Payments", val: `₹${paidTotal.toLocaleString("en-IN")}`, delta: "↑ 17.8%", ok: true },
                    { label: "Refunds", val: `₹${refundTotal.toLocaleString("en-IN")}`, delta: "↓ 6.2%", ok: false },
                    { label: "Total Transactions", val: orders.length, delta: "Live", ok: true },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                    >
                      <p className="text-[11px] font-semibold text-[#e8d5b0]">
                        {k.label}
                      </p>
                      <p className="mt-1 font-serif-luxury text-xl font-bold text-[#f9de7a] sm:text-2xl">
                        {k.val}
                      </p>
                      <p
                        className={`mt-0.5 text-[10px] font-bold ${
                          k.ok ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {k.delta}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tabs + Export Button */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "all", label: "All Transactions" },
                        { id: "Paid", label: "Successful" },
                        { id: "Pending", label: "Pending" },
                        { id: "Refunded", label: "Refunds" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setPayTab(t.id)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                          payTab === t.id
                            ? "bg-[#351e09] text-[#f9de7a] shadow"
                            : "border border-[#d6b67c] bg-white text-[#241305]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={exportCsv}
                    className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a0d04] shadow transition hover:brightness-105"
                  >
                    <Download className="h-3.5 w-3.5" /> Export Report
                  </button>
                </div>

                {/* Search + Calendar + All Status + All Methods Dropdowns */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
                  <div className="flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 lg:col-span-5">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <input
                      type="text"
                      value={paySearch}
                      onChange={(e) => setPaySearch(e.target.value)}
                      placeholder="Search by transaction ID, order ID, customer..."
                      className="w-full bg-transparent text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-bold text-[#241305] lg:col-span-3">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                    <select
                      value={payPeriodFilter}
                      onChange={(e) => setPayPeriodFilter(e.target.value)}
                      className="w-full bg-transparent focus:outline-none"
                    >
                      <option>This Month</option>
                      <option>Last 7 Days</option>
                      <option>Today</option>
                      <option>All Time</option>
                    </select>
                    <input
                      type="date"
                      value={payCustomDate}
                      onChange={(e) => setPayCustomDate(e.target.value)}
                      aria-label="Filter by date"
                      className="w-6 shrink-0 bg-transparent text-[11px] focus:outline-none"
                    />
                  </div>

                  <select
                    value={payTab}
                    onChange={(e) => setPayTab(e.target.value as typeof payTab)}
                    aria-label="All Status"
                    className="rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 text-xs font-bold text-[#241305] lg:col-span-2"
                  >
                    <option value="all">All Status</option>
                    <option value="Paid">Successful</option>
                    <option value="Pending">Pending</option>
                    <option value="Refunded">Refunded</option>
                  </select>

                  <select
                    value={payMethodFilter}
                    onChange={(e) => setPayMethodFilter(e.target.value)}
                    aria-label="All Methods"
                    className="rounded-full border border-[#d6b67c] bg-white px-3.5 py-2 text-xs font-bold text-[#241305] lg:col-span-2"
                  >
                    <option value="all">All Methods</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Credit / Debit Card</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Cash">Cash on Delivery</option>
                  </select>
                </div>

                {/* Desktop Table View */}
                <div className="hidden overflow-x-auto rounded-2xl border border-[#d6b67c] bg-white shadow-sm md:block">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#efe4cf] bg-[#fbf4e4] text-[#5c3a12]">
                      <tr>
                        <th className="px-4 py-3 font-bold">Transaction ID</th>
                        <th className="px-4 py-3 font-bold">Order ID</th>
                        <th className="px-4 py-3 font-bold">Customer</th>
                        <th className="px-4 py-3 font-bold">Amount</th>
                        <th className="px-4 py-3 font-bold">Payment Method</th>
                        <th className="px-4 py-3 font-bold">Status</th>
                        <th className="px-4 py-3 font-bold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f5ecda]">
                      {filteredPay.map((o, idx) => (
                        <tr key={o.id} className="hover:bg-[#fffaf0]">
                          <td className="px-4 py-3 font-semibold text-[#5c3a12]">
                            TXN{89456320 + idx}
                          </td>
                          <td className="px-4 py-3 font-bold text-[#8f5b12]">
                            {o.id}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#351e09] text-[10px] font-bold text-[#f9de7a]">
                                {o.customerName[0]}
                              </span>
                              <span className="font-semibold text-[#241305]">
                                {o.customerName}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-extrabold text-[#b84a14]">
                            ₹{o.price.toLocaleString("en-IN")}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#4f381b]">
                            {o.paymentMethod}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                o.paymentStatus === "Paid"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : o.paymentStatus === "Refunded"
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {o.paymentStatus === "Paid"
                                ? "Successful"
                                : o.paymentStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#6d4f28]">
                            {o.placedOn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="space-y-2.5 md:hidden">
                  {filteredPay.map((o, idx) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 text-xs shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#351e09] font-serif-luxury text-sm font-bold text-[#f9de7a]">
                          {o.customerName[0]}
                        </span>
                        <div>
                          <p className="font-bold text-[#241305]">
                            {o.customerName}
                          </p>
                          <p className="text-[11px] text-[#8f5b12]">
                            {o.id} • TXN{89456320 + idx}
                          </p>
                          <p className="text-[11px] text-[#6d4f28]">
                            {o.paymentMethod} • {o.placedOn}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-extrabold text-[#b84a14]">
                          ₹{o.price.toLocaleString("en-IN")}
                        </p>
                        <span
                          className={`mt-0.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            o.paymentStatus === "Paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : o.paymentStatus === "Refunded"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {o.paymentStatus === "Paid"
                            ? "Successful"
                            : o.paymentStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 9. OFFERS & COUPONS (EDIT, DELETE & HANGING ADD COUPON BUTTON) */}
          {section === "offers" && (
            <div className="space-y-4 pb-20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#6d4f28]">
                  Manage {coupons.length} active promotional coupons
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCouponCode(null);
                    setNewCoupon({ code: "", discount: "", minOrder: 499 });
                    setCouponModalOpen(true);
                  }}
                  className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-[#1a0d04] shadow"
                >
                  <Plus className="h-4 w-4" /> Add Coupon
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {coupons.map((cp) => (
                  <div
                    key={cp.code}
                    className="flex flex-col justify-between rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="text-base font-extrabold text-[#8f5b12]">
                          {cp.code}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setCoupons((prev) =>
                              prev.map((x) =>
                                x.code === cp.code
                                  ? { ...x, active: !x.active }
                                  : x
                              )
                            )
                          }
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            cp.active
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {cp.active ? "Active" : "Paused"}
                        </button>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#241305]">
                        {cp.discount}
                      </p>
                      <p className="text-xs text-[#6d4f28]">
                        Min Order: ₹{cp.minOrder}
                      </p>
                    </div>

                    <div className="mt-3 flex gap-2 border-t border-[#f0e3c8] pt-2.5 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCouponCode(cp.code);
                          setNewCoupon({
                            code: cp.code,
                            discount: cp.discount,
                            minOrder: cp.minOrder,
                          });
                          setCouponModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold text-[#8f5b12]"
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCoupons((prev) =>
                            prev.filter((x) => x.code !== cp.code)
                          );
                          showToast(`Coupon ${cp.code} deleted`);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hanging + Add Coupon Button */}
              <button
                type="button"
                onClick={() => {
                  setEditingCouponCode(null);
                  setNewCoupon({ code: "", discount: "", minOrder: 499 });
                  setCouponModalOpen(true);
                }}
                className="gold-pill-gradient fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#fff2b2] px-5 py-3.5 text-sm font-bold text-[#1a0d04] shadow-2xl transition hover:scale-105 active:scale-95"
              >
                <Plus className="h-5 w-5 stroke-[2.5]" /> Add Coupon
              </button>
            </div>
          )}

          {/* 12. CUSTOMER SUPPORT (BLUEPRINT 67 & 68 IN TURIYA COLORS) */}
          {section === "support" && (() => {
            const getTicketPriority = (t: (typeof tickets)[number]) =>
              t.category === "Payment Related Help" || t.category === "Cancel Order"
                ? "High"
                : t.status === "Open"
                ? "Medium"
                : "Low";
            const resolvedCnt = tickets.filter(
              (t) => t.status === "Resolved" || t.status === "Closed"
            ).length;
            const inProgCnt = tickets.filter(
              (t) => t.status === "In Progress"
            ).length;
            const openCnt = tickets.filter((t) => t.status === "Open").length;
            const categoriesList = Array.from(new Set(tickets.map((t) => t.category)));
            const filteredTickets = tickets.filter((t) => {
              const matchTab =
                supportFilterTab === "all" || t.status === supportFilterTab;
              const matchCat =
                supportCatFilter === "all" || t.category === supportCatFilter;
              const prio = getTicketPriority(t);
              const matchPrio =
                supportPriorityFilter === "all" || prio === supportPriorityFilter;
              const matchPeriod =
                supportPeriod === "All Time" ||
                supportPeriod === "This Month" ||
                supportPeriod === "Last 7 Days" ||
                (supportPeriod === "Today" && t.status === "Open");
              const q = supportSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                t.id.toLowerCase().includes(q) ||
                t.subject.toLowerCase().includes(q) ||
                t.customerName.toLowerCase().includes(q);
              return matchTab && matchCat && matchPrio && matchPeriod && matchQ;
            });

            const exportSupportCSV = () => {
              const rows = [
                ["Ticket ID", "Customer", "Category", "Priority", "Order ID", "Status", "Subject"],
                ...filteredTickets.map((t) => [
                  t.id,
                  t.customerName,
                  t.category,
                  getTicketPriority(t),
                  t.orderId || "-",
                  t.status,
                  t.subject.replace(/,/g, " "),
                ]),
              ];
              const csv = rows.map((r) => r.join(",")).join("\n");
              const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `turiya-support-tickets.csv`;
              a.click();
              URL.revokeObjectURL(url);
              showToast("Support report exported as CSV");
            };

            return (
              <div className="space-y-6">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Total Tickets", val: tickets.length, tone: "text-[#f9de7a]" },
                    { label: "Resolved", val: resolvedCnt, tone: "text-emerald-400" },
                    { label: "In Progress", val: inProgCnt, tone: "text-amber-400" },
                    { label: "Open", val: openCnt, tone: "text-rose-400" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                    >
                      <p className="text-[11px] font-semibold text-[#e8d5b0]">
                        {k.label}
                      </p>
                      <p className={`mt-1 font-serif-luxury text-2xl font-bold ${k.tone}`}>
                        {k.val}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Live Support Chat */}
                <div className="flex flex-col overflow-hidden rounded-3xl border border-[#d6b67c] bg-white shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3c8] bg-[#351e09] px-5 py-3.5 text-white">
                    <div>
                      <p className="font-bold text-[#f9de7a]">
                        Priya Reddy • Live Support Session
                      </p>
                      <p className="text-[11px] text-[#e8d5b0]">
                        Synced directly with Customer Chat &amp; Issue Tickets
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setChatResolvedStatus(!chatResolved)}
                      className="gold-pill-gradient inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#1a0d04]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {chatResolved ? "Reopen" : "Mark Resolved"}
                    </button>
                  </div>

                  <div className="max-h-72 space-y-3 overflow-y-auto bg-[#fbf4e4] p-4">
                    {chatMessages.map((msg) => {
                      const isAdmin = msg.sender === "admin";
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            isAdmin ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-[82%] rounded-2xl px-4 py-2 text-sm shadow-xs ${
                              isAdmin
                                ? "bg-[#351e09] text-[#f9de7a]"
                                : "border border-[#d6b67c] bg-white text-[#1f1206]"
                            }`}
                          >
                            {msg.text}
                          </div>
                          <span className="mt-1 text-[10px] text-[#6d4f28]">
                            {isAdmin ? "Admin" : "Customer"} • {msg.timestamp}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <form
                    onSubmit={handleReply}
                    className="flex gap-2 border-t border-[#f0e3c8] bg-white p-3"
                  >
                    <input
                      type="text"
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      placeholder="Reply to customer..."
                      className="flex-1 rounded-full border border-[#dfd2bc] px-4 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#1a0d04]"
                    >
                      <Send className="h-3.5 w-3.5" /> Reply
                    </button>
                  </form>
                </div>

                {/* Filter & Search Tickets */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {["all", "Open", "In Progress", "Resolved"].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setSupportFilterTab(st)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                            supportFilterTab === st
                              ? "bg-[#351e09] text-[#f9de7a]"
                              : "border border-[#d6b67c] bg-[#fbf4e4] text-[#241305]"
                          }`}
                        >
                          {st === "all" ? "All Status" : st}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={exportSupportCSV}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3.5 py-1.5 text-xs font-bold text-[#5c3a12] hover:bg-[#f0e3c8]"
                      >
                        <Download className="h-3.5 w-3.5" /> Export Report
                      </button>
                      <button
                        type="button"
                        onClick={() => setTicketModalOpen(true)}
                        className="gold-pill-gradient shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a0d04] shadow"
                      >
                        <Plus className="h-3.5 w-3.5" /> Create Ticket
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5">
                      <Search className="h-3.5 w-3.5 text-[#8f5b12]" />
                      <input
                        type="text"
                        value={supportSearch}
                        onChange={(e) => setSupportSearch(e.target.value)}
                        placeholder="Search tickets..."
                        className="w-full bg-transparent text-xs focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-2.5 py-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8f5b12]" />
                      <select
                        value={supportPeriod}
                        onChange={(e) => setSupportPeriod(e.target.value)}
                        className="w-full bg-transparent text-xs font-bold text-[#241305] focus:outline-none"
                      >
                        <option value="All Time">All Time</option>
                        <option value="This Month">This Month</option>
                        <option value="Last 7 Days">Last 7 Days</option>
                        <option value="Today">Today</option>
                      </select>
                    </div>
                    <select
                      value={supportCatFilter}
                      onChange={(e) => setSupportCatFilter(e.target.value)}
                      className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5 text-xs font-bold text-[#241305] focus:outline-none"
                    >
                      <option value="all">All Categories</option>
                      {categoriesList.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={supportPriorityFilter}
                      onChange={(e) => setSupportPriorityFilter(e.target.value)}
                      className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5 text-xs font-bold text-[#241305] focus:outline-none"
                    >
                      <option value="all">All Priority</option>
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>
                  </div>
                </div>

                {/* Issue-Related Tickets Shown Directly Under Support Chat */}
                <div className="space-y-3">
                  <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                    Issue-Related Tickets ({filteredTickets.length}) — Click
                    Resolve &amp; Send Answer
                  </h2>
                  {filteredTickets.map((t) => {
                    const prio = getTicketPriority(t);
                    return (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[#8f5b12]">
                            {t.id} • {t.customerName} • {t.category}
                            {t.orderId ? ` • Order ${t.orderId}` : ""}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              prio === "High"
                                ? "bg-rose-100 text-rose-700"
                                : prio === "Medium"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {prio} Priority
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setViewDetailModal({
                                title: `Support Ticket ${t.id}`,
                                rows: [
                                  { label: "Customer", value: t.customerName },
                                  { label: "Category", value: t.category },
                                  { label: "Priority", value: prio },
                                  { label: "Order ID", value: t.orderId || "N/A" },
                                  { label: "Status", value: t.status },
                                  { label: "Subject", value: t.subject },
                                  { label: "Description", value: t.description },
                                  { label: "Admin Note", value: t.adminNote || "Pending response" },
                                ],
                              })
                            }
                            aria-label={`View ${t.id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-2.5 py-1 font-bold text-[#5c3a12]"
                          >
                            <Eye className="h-3 w-3" /> View
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateTicketStatus(t.id, "In Progress", ticketNotes[t.id] || "Reviewing your request.");
                              showToast(`Ticket ${t.id} marked In Progress`);
                            }}
                            aria-label={`Edit ${t.id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-2.5 py-1 font-bold text-[#8f5b12]"
                          >
                            <Pencil className="h-3 w-3" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              updateTicketStatus(t.id, "Closed", "Closed by Admin");
                              showToast(`Ticket ${t.id} closed`);
                            }}
                            aria-label={`Close ${t.id}`}
                            className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 font-bold text-rose-700"
                          >
                            <Trash2 className="h-3 w-3" /> Close
                          </button>
                          <select
                            value={t.status}
                            onChange={(e) =>
                              updateTicketStatus(
                                t.id,
                                e.target.value as TicketStatus,
                                ticketNotes[t.id]
                              )
                            }
                            className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold"
                          >
                            {TICKET_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <p className="mt-2 text-sm font-bold text-[#241305]">
                        {t.subject}
                      </p>
                      <p className="mt-1 text-[#6d4f28]">{t.description}</p>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={ticketNotes[t.id] ?? t.adminNote ?? ""}
                          onChange={(e) =>
                            setTicketNotes({
                              ...ticketNotes,
                              [t.id]: e.target.value,
                            })
                          }
                          placeholder="Type your answer for the customer..."
                          className="flex-1 rounded-xl border border-[#dfd2bc] px-3 py-2"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const answer =
                              (ticketNotes[t.id] || "").trim() ||
                              "Issue resolved by Turiya Support.";
                            updateTicketStatus(t.id, "Resolved", answer);
                            sendAdminReply(`[Ticket ${t.id} Resolved] ${answer}`);
                          }}
                          className="gold-pill-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 font-bold text-[#1a0d04]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Resolve &amp;
                          Send Answer
                        </button>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* 13. RATINGS & REVIEWS (BLUEPRINT 69 IN TURIYA COLORS + HANGING BUTTON) */}
          {section === "reviews" && (() => {
            const avgRating = (
              reviews.reduce((s, r) => s + r.rating, 0) /
              Math.max(1, reviews.length)
            ).toFixed(1);
            const fiveStarCount = reviews.filter((r) => r.rating === 5).length;
            const reviewProducts = Array.from(new Set(reviews.map((r) => r.product)));
            const filteredReviews = reviews.filter((r) => {
              const matchProd =
                revProductFilter === "all" || r.product === revProductFilter;
              const matchRating =
                revRatingFilter === "all" || r.rating === Number(revRatingFilter);
              const q = revSearch.trim().toLowerCase();
              const matchQ =
                !q ||
                r.name.toLowerCase().includes(q) ||
                r.product.toLowerCase().includes(q) ||
                r.quote.toLowerCase().includes(q);
              return matchProd && matchRating && matchQ;
            });

            const exportReviewsCSV = () => {
              const rows = [
                ["Reviewer", "City", "Product", "Rating", "Review"],
                ...filteredReviews.map((r) => [
                  r.name,
                  r.city,
                  r.product,
                  String(r.rating),
                  r.quote.replace(/,/g, " "),
                ]),
              ];
              const csv = rows.map((r) => r.join(",")).join("\n");
              const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "turiya-customer-reviews.csv";
              a.click();
              URL.revokeObjectURL(url);
              showToast("Reviews exported as CSV");
            };

            return (
              <div className="space-y-5 pb-20">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "Average Rating", val: `★ ${avgRating}` },
                    { label: "Total Reviews", val: reviews.length },
                    { label: "5 ★ Ratings", val: fiveStarCount },
                    { label: "Products Reviewed", val: reviewProducts.length },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-2xl border-2 border-[#d9a74a]/70 bg-gradient-to-b from-[#3d230b] to-[#120902] p-3.5 text-white shadow"
                    >
                      <p className="text-[11px] font-semibold text-[#e8d5b0]">
                        {k.label}
                      </p>
                      <p className="mt-1 font-serif-luxury text-2xl font-bold text-[#f9de7a]">
                        {k.val}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Rating Breakdown + Ratings Trend SVG Chart */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs">
                    <p className="font-serif-luxury text-base font-bold text-[#241305]">
                      Rating Breakdown
                    </p>
                    <div className="mt-3 space-y-2">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const cnt = reviews.filter((r) => r.rating === star).length;
                        const pct = Math.round((cnt / Math.max(1, reviews.length)) * 100);
                        return (
                          <div key={star} className="flex items-center gap-3 text-xs">
                            <span className="w-10 font-bold text-[#5c3a12]">
                              {star} ★
                            </span>
                            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#f3ead8]">
                              <div
                                style={{ width: `${pct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-[#f5c754] to-[#c98b18]"
                              />
                            </div>
                            <span className="w-14 text-right font-semibold text-[#6d4f28]">
                              {cnt} ({pct}%)
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#d6b67c] bg-gradient-to-b from-[#3d230b] to-[#120902] p-4 text-white shadow-xs">
                    <div className="flex items-center justify-between">
                      <p className="font-serif-luxury text-base font-bold text-[#f9de7a]">
                        Ratings Trend
                      </p>
                      <span className="rounded-full bg-[#f9de7a]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#f9de7a]">
                        Avg ★ {avgRating} / 5.0
                      </span>
                    </div>
                    <svg viewBox="0 0 320 110" className="mt-3 h-28 w-full">
                      <defs>
                        <linearGradient id="revTrendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f9de7a" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#f9de7a" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M15,75 Q65,68 115,48 T215,34 T305,22 L305,100 L15,100 Z"
                        fill="url(#revTrendGrad)"
                      />
                      <path
                        d="M15,75 Q65,68 115,48 T215,34 T305,22"
                        fill="none"
                        stroke="#f9de7a"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      {[
                        { x: 15, y: 75, lbl: "Jul" },
                        { x: 75, y: 60, lbl: "Aug" },
                        { x: 135, y: 45, lbl: "Sep" },
                        { x: 195, y: 36, lbl: "Oct" },
                        { x: 255, y: 28, lbl: "Nov" },
                        { x: 305, y: 22, lbl: "Dec" },
                      ].map((pt) => (
                        <g key={pt.lbl}>
                          <circle cx={pt.x} cy={pt.y} r="4" fill="#f9de7a" />
                          <text
                            x={pt.x}
                            y="106"
                            textAnchor="middle"
                            fill="#e8d5b0"
                            fontSize="9"
                          >
                            {pt.lbl}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>

                {/* Filter Toolbar + Export + Add New Review */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#6d4f28]">
                      Showing {filteredReviews.length} of {reviews.length} customer reviews synced to Home Page
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={exportReviewsCSV}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3.5 py-2 text-xs font-bold text-[#5c3a12] hover:bg-[#f0e3c8]"
                      >
                        <Download className="h-3.5 w-3.5" /> Export
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingReviewId(null);
                          setReviewForm({
                            name: "",
                            city: "",
                            product: "Etikoppaka Ganesha Idol",
                            rating: 5,
                            quote: "",
                          });
                          setReviewModalOpen(true);
                        }}
                        className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#1a0d04] shadow"
                      >
                        <Plus className="h-4 w-4" /> Add New Review
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <div className="flex items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5">
                      <Search className="h-3.5 w-3.5 text-[#8f5b12]" />
                      <input
                        type="text"
                        value={revSearch}
                        onChange={(e) => setRevSearch(e.target.value)}
                        placeholder="Search reviewer or product..."
                        className="w-full bg-transparent text-xs focus:outline-none"
                      />
                    </div>
                    <select
                      value={revProductFilter}
                      onChange={(e) => setRevProductFilter(e.target.value)}
                      className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5 text-xs font-bold text-[#241305] focus:outline-none"
                    >
                      <option value="all">All Products</option>
                      {reviewProducts.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <select
                      value={revRatingFilter}
                      onChange={(e) => setRevRatingFilter(e.target.value)}
                      className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4]/60 px-3 py-1.5 text-xs font-bold text-[#241305] focus:outline-none"
                    >
                      <option value="all">All Ratings</option>
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                    </select>
                  </div>
                </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredReviews.map((r: ReviewItem) => (
                  <div
                    key={r.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-[#241305]">
                          {r.name} ({r.city})
                        </p>
                        <span className="text-xs font-bold text-amber-600">
                          ★ {r.rating}.0
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#8f5b12]">
                        {r.product}
                      </p>
                      <p className="mt-2 text-xs italic text-[#4f381b]">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-[#f0e3c8] pt-2.5 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setViewDetailModal({
                            title: `Review by ${r.name}`,
                            rows: [
                              { label: "Reviewer", value: `${r.name} (${r.city})` },
                              { label: "Product", value: r.product },
                              { label: "Rating", value: `★ ${r.rating}.0 / 5.0` },
                              { label: "Comment", value: r.quote },
                            ],
                          })
                        }
                        aria-label={`View review ${r.id}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold text-[#5c3a12]"
                      >
                        <Eye className="h-3 w-3" /> View
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingReviewId(r.id);
                          setReviewForm({
                            name: r.name,
                            city: r.city,
                            product: r.product,
                            rating: r.rating,
                            quote: r.quote,
                          });
                          setReviewModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 font-bold text-[#8f5b12]"
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReview(r.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 font-bold text-rose-700"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hanging + Add New Review Button */}
              <button
                type="button"
                onClick={() => {
                  setEditingReviewId(null);
                  setReviewForm({
                    name: "",
                    city: "",
                    product: "Etikoppaka Ganesha Idol",
                    rating: 5,
                    quote: "",
                  });
                  setReviewModalOpen(true);
                }}
                className="gold-pill-gradient fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-[#fff2b2] px-5 py-3.5 text-sm font-bold text-[#1a0d04] shadow-2xl transition hover:scale-105 active:scale-95"
              >
                <Plus className="h-5 w-5 stroke-[2.5]" /> Add New Review
              </button>
            </div>
            );
          })()}

          {/* 17. WEBSITE SETTINGS (BLUEPRINT 71 TABS IN TURIYA COLORS) */}
          {section === "settings" && (
            <div className="space-y-5">
              {/* Settings Tabs + Preview Website Button */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="no-scrollbar flex flex-wrap gap-2">
                  {(
                    [
                      { id: "banner", label: "Banner" },
                      { id: "footer", label: "Footer" },
                      { id: "social", label: "Social Media" },
                      { id: "policies", label: "Policies" },
                      { id: "general", label: "General Settings" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSettingsTab(t.id)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                        settingsTab === t.id
                          ? "bg-[#351e09] text-[#f9de7a] shadow"
                          : "border border-[#d6b67c] bg-white text-[#241305]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="gold-pill-gradient rounded-full px-4 py-2 text-xs font-bold text-[#1a0d04] shadow"
                >
                  Preview Website →
                </button>
              </div>

              {/* Tab 1: General Settings (Logo & Brand Tagline) */}
              {settingsTab === "general" && (
              <div className="rounded-2xl border border-[#d6b67c] bg-white p-5 shadow">
                <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                  Logo &amp; Brand Tagline
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <div className="rounded-xl bg-[#090502] p-3">
                    <img
                      src={siteSettings.logo}
                      alt="Site Logo"
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <label className="gold-pill-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a0d04]">
                    <Upload className="h-3.5 w-3.5" /> Upload New Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await compressImageFile(f);
                        updateSiteSettings({ logo: url });
                      }}
                    />
                  </label>
                  <input
                    type="text"
                    value={siteSettings.tagline}
                    onChange={(e) =>
                      updateSiteSettings({ tagline: e.target.value })
                    }
                    placeholder="Tagline"
                    className="flex-1 rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              )}

              {/* 2. Hero Banners (Edit, Delete & Upload New) */}
              {settingsTab === "banner" && (
              <div className="rounded-2xl border border-[#d6b67c] bg-white p-5 shadow">
                <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                  Hero Banners (Edit, Delete &amp; Upload New)
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!bannerForm.title.trim()) return;
                    if (editingBannerId) {
                      updateSiteSettings({
                        heroBanners: siteSettings.heroBanners.map((b) =>
                          b.id === editingBannerId
                            ? { ...b, ...bannerForm }
                            : b
                        ),
                      });
                      setEditingBannerId(null);
                    } else {
                      updateSiteSettings({
                        heroBanners: [
                          ...siteSettings.heroBanners,
                          { ...bannerForm, id: `banner-${Date.now()}` },
                        ],
                      });
                    }
                    setBannerForm({
                      eyebrow: "",
                      title: "",
                      subtitle: "",
                      cta: "Shop Now",
                      category: categories[0]?.id || "wooden",
                      image: "/hero-wooden.png",
                    });
                  }}
                  className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                >
                  <input
                    type="text"
                    value={bannerForm.eyebrow}
                    onChange={(e) =>
                      setBannerForm({ ...bannerForm, eyebrow: e.target.value })
                    }
                    placeholder="Eyebrow (e.g. Authentic)"
                    className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={bannerForm.title}
                    onChange={(e) =>
                      setBannerForm({ ...bannerForm, title: e.target.value })
                    }
                    placeholder="Banner Title"
                    className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={bannerForm.subtitle}
                    onChange={(e) =>
                      setBannerForm({ ...bannerForm, subtitle: e.target.value })
                    }
                    placeholder="Subtitle"
                    className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-3 py-2 text-xs font-bold text-[#5c3a12]">
                    <Upload className="h-3.5 w-3.5" /> Upload Banner Pic
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await compressImageFile(f);
                        setBannerForm((prev) => ({ ...prev, image: url }));
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    className="gold-pill-gradient rounded-xl py-2 text-sm font-bold text-[#1a0d04] sm:col-span-2"
                  >
                    {editingBannerId ? "Update Banner" : "+ Upload New Banner"}
                  </button>
                </form>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {siteSettings.heroBanners.map((b) => (
                    <div
                      key={b.id}
                      className="overflow-hidden rounded-xl border border-[#e6d7bd] bg-[#fbf4e4]"
                    >
                      <img
                        src={b.image}
                        alt={b.title}
                        className="h-28 w-full object-cover"
                      />
                      <div className="p-3 text-xs">
                        <p className="font-bold text-[#241305]">
                          {b.title.replace("\n", " ")}
                        </p>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBannerId(b.id);
                              setBannerForm({
                                eyebrow: b.eyebrow,
                                title: b.title,
                                subtitle: b.subtitle,
                                cta: b.cta,
                                category: b.category,
                                image: b.image,
                              });
                            }}
                            className="rounded-full border border-[#d6b67c] bg-white px-2.5 py-0.5 font-bold text-[#8f5b12]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateSiteSettings({
                                heroBanners: siteSettings.heroBanners.filter(
                                  (x) => x.id !== b.id
                                ),
                              })
                            }
                            className="rounded-full bg-rose-100 px-2.5 py-0.5 font-bold text-rose-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              )}

              {/* 3. Footer Address, Mail, Phone, Social Media & Copyright */}
              {(settingsTab === "footer" || settingsTab === "social") && (
              <div className="rounded-2xl border border-[#d6b67c] bg-white p-5 shadow">
                <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                  Footer Address, Email, Social Media &amp; Copyrights
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#5c3a12]">
                      Footer Address
                    </label>
                    <input
                      type="text"
                      value={siteSettings.footerAddress}
                      onChange={(e) =>
                        updateSiteSettings({ footerAddress: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c3a12]">
                      Support Email
                    </label>
                    <input
                      type="email"
                      value={siteSettings.supportEmail}
                      onChange={(e) =>
                        updateSiteSettings({ supportEmail: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c3a12]">
                      Instagram Link
                    </label>
                    <input
                      type="url"
                      value={siteSettings.instagramUrl}
                      onChange={(e) =>
                        updateSiteSettings({ instagramUrl: e.target.value })
                      }
                      placeholder="https://instagram.com/..."
                      className="mt-1 w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c3a12]">
                      Facebook Link
                    </label>
                    <input
                      type="url"
                      value={siteSettings.facebookUrl}
                      onChange={(e) =>
                        updateSiteSettings({ facebookUrl: e.target.value })
                      }
                      placeholder="https://facebook.com/..."
                      className="mt-1 w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5c3a12]">
                      Copyrights Reserved By
                    </label>
                    <input
                      type="text"
                      value={siteSettings.copyrightText}
                      onChange={(e) =>
                        updateSiteSettings({ copyrightText: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#dfd2bc] px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
              )}

              {/* 4. Policies (Edit & Delete Only — No Upload Document overlap) */}
              {settingsTab === "policies" && (
              <div className="rounded-2xl border border-[#d6b67c] bg-white p-5 shadow">
                <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                  Policies (Privacy, Terms &amp; Conditions, Refund &amp; Return)
                </h2>
                <div className="mt-4 space-y-4">
                  {[
                    {
                      label: "Privacy Policy",
                      textKey: "privacyPolicyText" as const,
                    },
                    {
                      label: "Terms & Conditions",
                      textKey: "termsConditionsText" as const,
                    },
                    {
                      label: "Refund & Return Policy",
                      textKey: "refundReturnPolicyText" as const,
                    },
                  ].map((pol) => {
                    const isEditing = editingPolicyKey === pol.textKey;
                    return (
                      <div
                        key={pol.textKey}
                        className="rounded-xl border border-[#e6d7bd] bg-[#fbf4e4] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#241305]">
                            {pol.label}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingPolicyKey(isEditing ? null : pol.textKey)
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#d6b67c] bg-white px-3 py-1 text-[11px] font-bold text-[#8f5b12]"
                            >
                              <Pencil className="h-3 w-3" />
                              {isEditing ? "Save" : "Edit"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                updateSiteSettings({ [pol.textKey]: "" });
                                showToast(`${pol.label} cleared`);
                              }}
                              className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-bold text-rose-700"
                            >
                              <Trash2 className="h-3 w-3" /> Delete
                            </button>
                          </div>
                        </div>

                        {isEditing ? (
                          <textarea
                            rows={3}
                            value={siteSettings[pol.textKey]}
                            onChange={(e) =>
                              updateSiteSettings({ [pol.textKey]: e.target.value })
                            }
                            className="mt-2 w-full rounded-xl border border-[#c98b18] bg-white px-3 py-2 text-xs focus:outline-none"
                          />
                        ) : (
                          <p className="mt-2 text-xs leading-relaxed text-[#4f381b]">
                            {siteSettings[pol.textKey] || "No policy text set."}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ADD / EDIT REVIEW POPUP MODAL */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 sm:p-5">
          <div className="w-full max-w-lg rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold text-[#241305]">
                {editingReviewId ? "Edit Review" : "Add New Review"}
              </h2>
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!reviewForm.name.trim() || !reviewForm.quote.trim()) return;
                if (editingReviewId) {
                  updateReview(editingReviewId, {
                    name: reviewForm.name.trim(),
                    initial: reviewForm.name.trim()[0].toUpperCase(),
                    city: reviewForm.city.trim() || "India",
                    product: reviewForm.product.trim(),
                    rating: Number(reviewForm.rating),
                    quote: reviewForm.quote.trim(),
                  });
                  setEditingReviewId(null);
                } else {
                  addReview({
                    name: reviewForm.name.trim(),
                    initial: reviewForm.name.trim()[0].toUpperCase(),
                    city: reviewForm.city.trim() || "India",
                    product: reviewForm.product.trim(),
                    rating: Number(reviewForm.rating),
                    quote: reviewForm.quote.trim(),
                  });
                }
                setReviewModalOpen(false);
              }}
              className="mt-4 space-y-3"
            >
              <input
                type="text"
                required
                value={reviewForm.name}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, name: e.target.value })
                }
                placeholder="Customer Name *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={reviewForm.city}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, city: e.target.value })
                  }
                  placeholder="City"
                  className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
                <select
                  value={reviewForm.rating}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      rating: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={reviewForm.product}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, product: e.target.value })
                }
                placeholder="Product Name"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                value={reviewForm.quote}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, quote: e.target.value })
                }
                placeholder="Customer review text *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              />
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="flex-1 rounded-full border border-[#d6b67c] py-3 text-sm font-bold text-[#5c3a12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-pill-gradient flex-1 rounded-full py-3 text-sm font-bold text-[#1a0d04] shadow-lg"
                >
                  {editingReviewId ? "Update Review" : "Save Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW / EDIT PRODUCT MODAL (Multiple Photo Upload + Past Uploaded Pics) */}
      {prodModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 sm:p-5">
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold text-[#241305]">
                {editingProdId ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setProdModalOpen(false)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.name}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, name: e.target.value })
                    }
                    placeholder="Enter product name"
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={prodForm.brand}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, brand: e.target.value })
                    }
                    placeholder="Turiya"
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Main Category
                  </label>
                  <select
                    value={prodForm.category}
                    onChange={(e) => {
                      const cat = e.target.value;
                      const firstSub =
                        subcategories.find((s) => s.categoryId === cat)?.id || "";
                      setProdForm({
                        ...prodForm,
                        category: cat,
                        subcategory: firstSub,
                      });
                    }}
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Subcategory
                  </label>
                  <select
                    value={prodForm.subcategory}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, subcategory: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                  >
                    {subcategories
                      .filter((s) => s.categoryId === prodForm.category)
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Original Price (MRP)
                  </label>
                  <input
                    type="number"
                    value={prodForm.mrp}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, mrp: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Selling Price
                  </label>
                  <input
                    type="number"
                    value={prodForm.price}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, price: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Stock Qty
                  </label>
                  <input
                    type="number"
                    value={prodForm.stock}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, stock: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5c3a12]">
                    Size / Weight
                  </label>
                  <input
                    type="text"
                    value={prodForm.sizeOrWeight}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, sizeOrWeight: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Product Description
                </label>
                <textarea
                  rows={2}
                  value={prodForm.description}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, description: e.target.value })
                  }
                  placeholder="Describe material, craftsmanship, or ingredients..."
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2 text-sm"
                />
              </div>

              {/* Multiple Photo Upload */}
              <div className="rounded-2xl border border-[#e6d7bd] bg-[#fbf4e4] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#241305]">
                    Product Photos ({prodForm.gallery.length} selected)
                  </span>
                  <label className="gold-pill-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a0d04] shadow">
                    <Upload className="h-3.5 w-3.5" /> Upload Multiple Photos
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        if (files.length === 0) return;
                        const urls = await Promise.all(
                          files.map((f) => compressImageFile(f))
                        );
                        urls.forEach(rememberUpload);
                        setProdForm((prev) => ({
                          ...prev,
                          gallery: [...prev.gallery, ...urls],
                        }));
                        showToast(`${urls.length} photo(s) uploaded!`);
                      }}
                    />
                  </label>
                </div>

                {/* Selected Photos Preview */}
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {prodForm.gallery.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative h-16 w-16 overflow-hidden rounded-xl border-2 border-[#c98b18] bg-white p-0.5"
                    >
                      <img
                        src={imgUrl}
                        alt={`Selected ${idx + 1}`}
                        className="h-full w-full object-contain"
                      />
                      {idx === 0 && (
                        <span className="absolute bottom-0 inset-x-0 bg-[#1a0d04]/80 text-center text-[9px] font-bold text-[#f9de7a]">
                          Main
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setProdForm((prev) => ({
                            ...prev,
                            gallery: prev.gallery.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                {/* Past Uploaded Pics Gallery */}
                <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#6d4f28]">
                  Past Uploaded Pics (Tap to add/select)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {pastUploads.map((url, idx) => {
                    const isPicked = prodForm.gallery.includes(url);
                    return (
                      <button
                        key={`past-prod-${idx}`}
                        type="button"
                        onClick={() => {
                          if (!isPicked) {
                            setProdForm((prev) => ({
                              ...prev,
                              gallery: [...prev.gallery, url],
                            }));
                          }
                        }}
                        className={`h-12 w-12 overflow-hidden rounded-lg border-2 bg-white p-0.5 transition ${
                          isPicked
                            ? "border-emerald-600 ring-2 ring-emerald-400/50"
                            : "border-[#dfd2bc] hover:border-[#c98b18]"
                        }`}
                      >
                        <img
                          src={url}
                          alt={`Past upload ${idx + 1}`}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodForm.featured}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, featured: e.target.checked })
                    }
                  />
                  Featured on Home Page
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodForm.active}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, active: e.target.checked })
                    }
                  />
                  Active in Storefront
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setProdModalOpen(false)}
                  className="flex-1 rounded-full border border-[#d6b67c] py-3 text-sm font-bold text-[#5c3a12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-pill-gradient flex-1 rounded-full py-3 text-sm font-bold text-[#1a0d04] shadow-lg"
                >
                  {editingProdId ? "Update Product" : "Save New Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW / EDIT CATEGORY MODAL (Photo Upload + Past Uploaded Pics) */}
      {catModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 sm:p-5">
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold text-[#241305]">
                {editingCatId ? "Edit Category" : "Add New Category"}
              </h2>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm({ ...catForm, name: e.target.value })
                  }
                  placeholder="e.g., Handcrafted Pottery"
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Description
                </label>
                <input
                  type="text"
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm({ ...catForm, description: e.target.value })
                  }
                  placeholder="Short description shown on Categories page"
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              {/* Category Photo Upload + Past Uploaded Pics */}
              <div className="rounded-2xl border border-[#e6d7bd] bg-[#fbf4e4] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#241305]">
                    Category Photo
                  </span>
                  <label className="gold-pill-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a0d04] shadow">
                    <Upload className="h-3.5 w-3.5" /> Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await compressImageFile(file);
                        rememberUpload(url);
                        setCatForm((prev) => ({ ...prev, image: url }));
                        showToast("Category photo uploaded!");
                      }}
                    />
                  </label>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={catForm.image}
                    alt="Selected category"
                    className="h-16 w-24 rounded-xl border-2 border-[#c98b18] bg-white object-cover"
                  />
                  <span className="text-xs text-[#6d4f28]">
                    Selected category cover
                  </span>
                </div>

                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#6d4f28]">
                  Past Uploaded Pics
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {pastUploads.map((url, idx) => (
                    <button
                      key={`past-cat-${idx}`}
                      type="button"
                      onClick={() => setCatForm({ ...catForm, image: url })}
                      className={`h-12 w-12 overflow-hidden rounded-lg border-2 bg-white p-0.5 ${
                        catForm.image === url
                          ? "border-emerald-600 ring-2 ring-emerald-400/50"
                          : "border-[#dfd2bc]"
                      }`}
                    >
                      <img
                        src={url}
                        alt={`Past category ${idx + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="flex-1 rounded-full border border-[#d6b67c] py-3 text-sm font-bold text-[#5c3a12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-pill-gradient flex-1 rounded-full py-3 text-sm font-bold text-[#1a0d04] shadow-lg"
                >
                  {editingCatId ? "Update Category" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* CREATE TICKET POPUP MODAL */}
      {ticketModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 sm:p-5">
          <div className="w-full max-w-lg rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold text-[#241305]">
                Create Support Ticket
              </h2>
              <button
                type="button"
                onClick={() => setTicketModalOpen(false)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!adminTicketForm.subject.trim() || !adminTicketForm.description.trim()) return;
                createTicket({
                  customerName: adminTicketForm.customerName.trim() || "Priya Reddy",
                  category: adminTicketForm.category,
                  orderId: adminTicketForm.orderId || undefined,
                  subject: adminTicketForm.subject.trim(),
                  description: adminTicketForm.description.trim(),
                });
                setAdminTicketForm({
                  customerName: "Priya Reddy",
                  category: "Order Related Help",
                  orderId: orders[0]?.id || "",
                  subject: "",
                  description: "",
                });
                setTicketModalOpen(false);
              }}
              className="mt-4 space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={adminTicketForm.customerName}
                  onChange={(e) =>
                    setAdminTicketForm({ ...adminTicketForm, customerName: e.target.value })
                  }
                  placeholder="Customer Name *"
                  className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
                <select
                  value={adminTicketForm.category}
                  onChange={(e) =>
                    setAdminTicketForm({ ...adminTicketForm, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                >
                  <option>Order Related Help</option>
                  <option>Payment Related Help</option>
                  <option>Delivery Issue</option>
                  <option>Damaged Item</option>
                  <option>Refund Status</option>
                  <option>Product Query</option>
                </select>
              </div>

              <select
                value={adminTicketForm.orderId}
                onChange={(e) =>
                  setAdminTicketForm({ ...adminTicketForm, orderId: e.target.value })
                }
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              >
                <option value="">No Linked Order</option>
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.id} — {o.productName}
                  </option>
                ))}
              </select>

              <input
                type="text"
                required
                value={adminTicketForm.subject}
                onChange={(e) =>
                  setAdminTicketForm({ ...adminTicketForm, subject: e.target.value })
                }
                placeholder="Ticket Subject *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              />

              <textarea
                rows={3}
                required
                value={adminTicketForm.description}
                onChange={(e) =>
                  setAdminTicketForm({ ...adminTicketForm, description: e.target.value })
                }
                placeholder="Issue description *"
                className="w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTicketModalOpen(false)}
                  className="flex-1 rounded-full border border-[#d6b67c] py-3 text-sm font-bold text-[#5c3a12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-pill-gradient flex-1 rounded-full py-3 text-sm font-bold text-[#1a0d04] shadow-lg"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT COUPON POPUP MODAL */}
      {couponModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 sm:p-5">
          <div className="w-full max-w-md rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold text-[#241305]">
                {editingCouponCode ? "Edit Coupon" : "Add New Coupon"}
              </h2>
              <button
                type="button"
                onClick={() => setCouponModalOpen(false)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCoupon.code.trim()) return;
                const upper = newCoupon.code.trim().toUpperCase();
                if (editingCouponCode) {
                  setCoupons((prev) =>
                    prev.map((x) =>
                      x.code === editingCouponCode
                        ? {
                            ...x,
                            code: upper,
                            discount: newCoupon.discount || "10% OFF",
                            minOrder: Number(newCoupon.minOrder) || 0,
                          }
                        : x
                    )
                  );
                  showToast(`Coupon ${upper} updated`);
                } else {
                  setCoupons((prev) => [
                    {
                      code: upper,
                      discount: newCoupon.discount || "10% OFF",
                      minOrder: Number(newCoupon.minOrder) || 0,
                      active: true,
                    },
                    ...prev,
                  ]);
                  showToast(`Coupon ${upper} created`);
                }
                setCouponModalOpen(false);
              }}
              className="mt-4 space-y-3"
            >
              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Coupon Code *
                </label>
                <input
                  type="text"
                  required
                  value={newCoupon.code}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, code: e.target.value })
                  }
                  placeholder="e.g., TURIYA20"
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Discount *
                </label>
                <input
                  type="text"
                  required
                  value={newCoupon.discount}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, discount: e.target.value })
                  }
                  placeholder="e.g., 20% OFF or ₹150 OFF"
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#5c3a12]">
                  Minimum Order (₹)
                </label>
                <input
                  type="number"
                  value={newCoupon.minOrder}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      minOrder: Number(e.target.value),
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCouponModalOpen(false)}
                  className="flex-1 rounded-full border border-[#d6b67c] py-3 text-sm font-bold text-[#5c3a12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-pill-gradient flex-1 rounded-full py-3 text-sm font-bold text-[#1a0d04] shadow-lg"
                >
                  {editingCouponCode ? "Update Coupon" : "Save Coupon"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewDetailModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-3xl border-2 border-[#e6b34c]/60 bg-[#fffdf8] p-5 text-[#1f1206] shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#efe4cf] pb-3">
              <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                {viewDetailModal.title}
              </h2>
              <button
                type="button"
                onClick={() => setViewDetailModal(null)}
                className="rounded-full p-1.5 text-[#5c3a12] hover:bg-[#f0e3c8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              {viewDetailModal.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 rounded-xl border border-[#efe4cf] bg-[#fbf4e4]/60 px-3.5 py-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-bold text-[#8f5b12]">{row.label}</span>
                  <span className="font-semibold text-[#241305] sm:text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setViewDetailModal(null)}
              className="gold-pill-gradient mt-5 w-full rounded-full py-2.5 text-sm font-bold text-[#1a0d04] shadow"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
