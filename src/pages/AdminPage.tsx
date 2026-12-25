import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bell,
  Boxes,
  Calendar,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  FolderTree,
  Headphones,
  Home,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Pencil,
  Percent,
  Plus,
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
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import {
  CUSTOMER_REVIEWS,
  HERO_SLIDES,
  OrderStatus,
  Product,
  TicketStatus,
} from "../data/turiyaData";

type AdminSection =
  | "dashboard"
  | "categories"
  | "products"
  | "inventory"
  | "orders"
  | "customers"
  | "delivery"
  | "payments"
  | "offers"
  | "banners"
  | "clothing"
  | "support"
  | "reviews"
  | "notifications"
  | "reports"
  | "staff"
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

export function AdminPage() {
  const navigate = useNavigate();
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
    inquiries,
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
    updateTicketStatus,
    toggleCustomerActive,
    sendAdminReply,
    markAdminChatRead,
    setChatResolvedStatus,
    showToast,
  } = useStore();

  const [section, setSection] = useState<AdminSection>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 7 Days");
  const [salesPeriod, setSalesPeriod] = useState<"Week" | "Month" | "Year">("Week");
  const [supportTab, setSupportTab] = useState<"chat" | "tickets">("chat");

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

  // Category & Subcategory Forms
  const [catForm, setCatForm] = useState({
    name: "",
    description: "",
    image: "/images/cat-groceries.png",
  });
  const [subForm, setSubForm] = useState({
    categoryId: categories[0]?.id || "groceries",
    name: "",
  });

  // Product Form
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState({
    name: "",
    description: "",
    category: categories[0]?.id || "groceries",
    subcategory: "essentials",
    image: "/images/prod-groceries.png",
    mrp: 599,
    price: 499,
    stock: 25,
    sizeOrWeight: "1 Unit",
    brand: "Turiya",
    featured: true,
    active: true,
  });

  // Offers, Staff, Notifications local state
  const [coupons, setCoupons] = useState([
    { code: "TURIYA10", discount: "10% OFF", minOrder: 499, active: true },
    { code: "FESTIVE15", discount: "15% OFF", minOrder: 999, active: true },
    { code: "CRAFT100", discount: "₹100 OFF", minOrder: 799, active: true },
  ]);
  const [newCoupon, setNewCoupon] = useState({ code: "", discount: "", minOrder: 499 });

  const [staffList] = useState([
    { id: "STF-01", name: "Ramesh Kumar", role: "Store Manager", status: "Active" },
    { id: "STF-02", name: "Kavitha Devi", role: "Support Lead", status: "Active" },
    { id: "STF-03", name: "Suresh Babu", role: "Dispatch Coordinator", status: "Active" },
  ]);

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
    { id: "inventory", label: "Inventory", icon: Boxes },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingCart,
      badge: activeOrdersCount || undefined,
    },
    { id: "customers", label: "Customers", icon: Users },
    { id: "delivery", label: "Delivery Management", icon: Truck },
    { id: "payments", label: "Payments & Transactions", icon: CreditCard },
    { id: "offers", label: "Offers & Coupons", icon: Percent },
    { id: "banners", label: "Home Page & Banners", icon: Home },
    { id: "clothing", label: "Clothing Management", icon: Shirt },
    {
      id: "support",
      label: "Customer Support",
      icon: Headphones,
      badge: unreadAdminCount + pendingComplaints || undefined,
    },
    { id: "reviews", label: "Ratings & Reviews", icon: Star },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
    { id: "staff", label: "Staff Management", icon: UserCheck },
    { id: "settings", label: "Website Settings", icon: Settings },
  ];

  const handleSelectSection = (id: AdminSection) => {
    setSection(id);
    setSidebarOpen(false);
    if (id === "support") markAdminChatRead();
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    addCategory({
      name: catForm.name.trim(),
      shortName: catForm.name.trim(),
      description: catForm.description.trim() || "Turiya Curated Collection",
      image: catForm.image,
      homeImage: catForm.image,
      active: true,
      sortOrder: categories.length + 1,
    });
    setCatForm({ name: "", description: "", image: "/images/cat-groceries.png" });
  };

  const handleAddSubcategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subForm.name.trim()) return;
    addSubcategory({
      categoryId: subForm.categoryId,
      name: subForm.name.trim(),
      description: `${subForm.name} collection`,
      image: "/images/cat-clothing.png",
      active: true,
      sortOrder: subcategories.length + 1,
    });
    setSubForm({ ...subForm, name: "" });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;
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
      image: prodForm.image,
      gallery: [prodForm.image],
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
      mrp: 599,
      price: 499,
      stock: 25,
    });
  };

  const startEditProduct = (p: Product) => {
    setEditingProdId(p.id);
    setProdForm({
      name: p.name,
      description: p.description,
      category: p.category,
      subcategory: p.subcategory,
      image: p.image,
      mrp: p.mrp,
      price: p.price,
      stock: p.stock,
      sizeOrWeight: p.sizeOrWeight,
      brand: p.brand,
      featured: p.featured,
      active: p.active,
    });
    setSection("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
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

            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => handleSelectSection("notifications")}
                aria-label="Admin notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#d6b67c] bg-white text-[#4f2e0d] shadow-xs"
              >
                <Bell className="h-4 w-4" />
                {(unreadAdminCount > 0 || pendingComplaints > 0) && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                    {unreadAdminCount + pendingComplaints}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-2 rounded-full border border-[#d6b67c] bg-white py-1 pl-1.5 pr-3 shadow-xs">
                <img
                  src="/images/avatar-priya.png"
                  alt="Admin"
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="text-xs font-bold text-[#241305]">Admin</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#6d4f28]" />
              </div>

              <button
                type="button"
                onClick={() =>
                  setDateRange((prev) =>
                    prev === "Last 7 Days" ? "This Month" : "Last 7 Days"
                  )
                }
                className="hidden items-center gap-1.5 rounded-xl border border-[#d6b67c] bg-white px-3 py-1.5 text-xs font-semibold text-[#241305] shadow-xs sm:inline-flex"
              >
                <Calendar className="h-3.5 w-3.5 text-[#8f5b12]" />
                {dateRange}
              </button>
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
                        onClick={() => handleSelectSection("products")}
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
                      This Month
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

          {/* 2. CATEGORIES & SUBCATEGORIES */}
          {section === "categories" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <form
                  onSubmit={handleAddCategory}
                  className="space-y-3 rounded-2xl border border-[#d6b67c] bg-white p-5 shadow"
                >
                  <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                    Add Main Category
                  </h2>
                  <input
                    type="text"
                    required
                    value={catForm.name}
                    onChange={(e) =>
                      setCatForm({ ...catForm, name: e.target.value })
                    }
                    placeholder="Category Name"
                    className="w-full rounded-xl border border-[#dfd2bc] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={catForm.description}
                    onChange={(e) =>
                      setCatForm({ ...catForm, description: e.target.value })
                    }
                    placeholder="Description"
                    className="w-full rounded-xl border border-[#dfd2bc] px-4 py-2.5 text-sm"
                  />
                  <select
                    value={catForm.image}
                    onChange={(e) =>
                      setCatForm({ ...catForm, image: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd2bc] px-4 py-2.5 text-sm"
                  >
                    <option value="/images/cat-groceries.png">Groceries Artwork</option>
                    <option value="/images/cat-wooden.png">Wooden Craft Artwork</option>
                    <option value="/images/cat-clothing.png">Clothing Artwork</option>
                  </select>
                  <button
                    type="submit"
                    className="gold-pill-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a0d04]"
                  >
                    <Plus className="h-4 w-4" /> Add Category
                  </button>
                </form>

                <form
                  onSubmit={handleAddSubcategory}
                  className="space-y-3 rounded-2xl border border-[#d6b67c] bg-white p-5 shadow"
                >
                  <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                    Add Subcategory (Syncs to Storefront)
                  </h2>
                  <select
                    value={subForm.categoryId}
                    onChange={(e) =>
                      setSubForm({ ...subForm, categoryId: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#dfd2bc] px-4 py-2.5 text-sm"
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
                    className="w-full rounded-xl border border-[#dfd2bc] px-4 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="gold-pill-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a0d04]"
                  >
                    <Plus className="h-4 w-4" /> Add Subcategory
                  </button>
                </form>
              </div>

              <div className="space-y-3">
                {categories.map((c) => {
                  const subs = subcategories.filter(
                    (s) => s.categoryId === c.id
                  );
                  return (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-[#d6b67c] bg-white p-4 shadow"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="h-14 w-14 rounded-xl object-cover"
                          />
                          <div>
                            <p className="font-bold text-[#241305]">{c.name}</p>
                            <p className="text-xs text-[#6d4f28]">
                              {c.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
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
                          <button
                            type="button"
                            onClick={() => deleteCategory(c.id)}
                            className="p-1.5 text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      {subs.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-[#f0e3c8] pt-3">
                          {subs.map((sub) => (
                            <span
                              key={sub.id}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b67c] bg-[#fbf4e4] px-3 py-1 text-xs font-semibold"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  updateSubcategory(sub.id, {
                                    active: !sub.active,
                                  })
                                }
                                className={
                                  sub.active ? "text-[#241305]" : "line-through opacity-50"
                                }
                              >
                                {sub.name}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteSubcategory(sub.id)}
                                className="text-rose-600"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3 & 11. PRODUCTS & CLOTHING MANAGEMENT */}
          {(section === "products" || section === "clothing") && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveProduct}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-[#d6b67c] bg-white p-5 shadow sm:grid-cols-3"
              >
                <h2 className="font-serif-luxury text-lg font-bold text-[#241305] sm:col-span-3">
                  {editingProdId
                    ? "Edit Product"
                    : section === "clothing"
                    ? "Add Clothing Product (Kids / Women / Men)"
                    : "Add New Product"}
                </h2>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, name: e.target.value })
                  }
                  placeholder="Product Name"
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                />
                <select
                  value={section === "clothing" ? "clothing" : prodForm.category}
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
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={prodForm.subcategory}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, subcategory: e.target.value })
                  }
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                >
                  {subcategories
                    .filter(
                      (s) =>
                        s.categoryId ===
                        (section === "clothing" ? "clothing" : prodForm.category)
                    )
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
                <input
                  type="number"
                  value={prodForm.mrp}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, mrp: Number(e.target.value) })
                  }
                  placeholder="MRP"
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="number"
                  value={prodForm.price}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, price: Number(e.target.value) })
                  }
                  placeholder="Selling Price"
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="number"
                  value={prodForm.stock}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, stock: Number(e.target.value) })
                  }
                  placeholder="Stock"
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                />
                <select
                  value={prodForm.image}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, image: e.target.value })
                  }
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                >
                  <option value="/images/prod-groceries.png">Groceries Image</option>
                  <option value="/images/prod-ganesha.png">Ganesha Idol Image</option>
                  <option value="/images/prod-couple.png">Couple Doll Image</option>
                  <option value="/images/prod-saree.png">Saree Image</option>
                  <option value="/images/prod-jars.png">Wooden Jars Image</option>
                  <option value="/images/prod-kurta.png">Kurta Set Image</option>
                </select>
                <input
                  type="text"
                  value={prodForm.sizeOrWeight}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, sizeOrWeight: e.target.value })
                  }
                  placeholder="Size / Weight"
                  className="rounded-xl border border-[#dfd2bc] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="gold-pill-gradient inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a0d04]"
                >
                  <Plus className="h-4 w-4" />
                  {editingProdId ? "Update Product" : "Add Product"}
                </button>
              </form>

              <div className="space-y-2.5">
                {products
                  .filter((p) =>
                    section === "clothing" ? p.category === "clothing" : true
                  )
                  .map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 text-xs shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-12 w-12 rounded-xl border border-[#f0e3c8] object-contain p-1"
                        />
                        <div>
                          <p className="font-bold text-[#241305]">{p.name}</p>
                          <p className="text-[#6d4f28]">
                            {p.category} → {p.subcategory} • ₹{p.price} (MRP ₹
                            {p.mrp}) • Stock: {p.stock}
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
                          onClick={() => startEditProduct(p)}
                          className="p-1.5 text-[#8f5b12]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(p.id)}
                          className="p-1.5 text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 4. INVENTORY */}
          {section === "inventory" && (
            <div className="space-y-2.5">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-3.5 text-xs shadow-xs"
                >
                  <div>
                    <p className="font-bold text-[#241305]">{p.name}</p>
                    <p className="text-[#6d4f28]">
                      {p.category} → {p.subcategory}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateProduct(p.id, {
                          stock: Math.max(0, p.stock - 1),
                          inStock: Math.max(0, p.stock - 1) > 0,
                        })
                      }
                      className="rounded-lg border border-[#d6b67c] px-2.5 py-1 font-bold"
                    >
                      -
                    </button>
                    <span className="min-w-14 text-center font-bold">
                      {p.stock} units
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateProduct(p.id, {
                          stock: p.stock + 1,
                          inStock: true,
                        })
                      }
                      className="rounded-lg border border-[#d6b67c] px-2.5 py-1 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5 & 7. ORDERS & DELIVERY MANAGEMENT */}
          {(section === "orders" || section === "delivery") && (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3c8] pb-2">
                    <span className="font-bold text-[#8f5b12]">
                      {o.id} • {o.customerName} ({o.customerPhone})
                    </span>
                    <span className="text-[#6d4f28]">{o.placedOn}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#241305]">
                        {o.productName} × {o.qty} — ₹
                        {o.price.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-0.5 text-[#6d4f28]">
                        Delivery Address: {o.deliveryAddress}
                      </p>
                      {o.cancellationReason && (
                        <p className="mt-1 font-bold text-rose-600">
                          Cancellation Reason: {o.cancellationReason}
                        </p>
                      )}
                    </div>
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.id, e.target.value as OrderStatus)
                      }
                      className="rounded-xl border border-[#d6b67c] bg-[#fbf4e4] px-3 py-2 text-xs font-bold text-[#241305]"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. CUSTOMERS */}
          {section === "customers" && (
            <div className="space-y-3">
              {customers.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                >
                  <div>
                    <p className="text-sm font-bold text-[#241305]">
                      {c.name} ({c.id})
                    </p>
                    <p className="text-[#6d4f28]">
                      {c.phone} • {c.email} • {c.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCustomerActive(c.id)}
                    className={`rounded-full px-4 py-1.5 font-bold ${
                      c.active
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {c.active ? "Active" : "Blocked"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 8. PAYMENTS & TRANSACTIONS */}
          {section === "payments" && (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                >
                  <div>
                    <p className="font-bold text-[#241305]">
                      {o.id} — {o.customerName}
                    </p>
                    <p className="text-[#6d4f28]">
                      {o.paymentMethod} • {o.placedOn}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">
                      ₹{o.price.toLocaleString("en-IN")}
                    </p>
                    <span className="font-bold text-emerald-700">
                      {o.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 9. OFFERS & COUPONS */}
          {section === "offers" && (
            <div className="space-y-5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCoupon.code.trim()) return;
                  setCoupons([
                    ...coupons,
                    {
                      code: newCoupon.code.toUpperCase(),
                      discount: newCoupon.discount || "10% OFF",
                      minOrder: newCoupon.minOrder,
                      active: true,
                    },
                  ]);
                  setNewCoupon({ code: "", discount: "", minOrder: 499 });
                  showToast("Coupon created!");
                }}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-[#d6b67c] bg-white p-5 shadow sm:grid-cols-4"
              >
                <input
                  type="text"
                  required
                  value={newCoupon.code}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, code: e.target.value })
                  }
                  placeholder="Coupon Code"
                  className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  value={newCoupon.discount}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, discount: e.target.value })
                  }
                  placeholder="Discount (e.g. 20% OFF)"
                  className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  value={newCoupon.minOrder}
                  onChange={(e) =>
                    setNewCoupon({
                      ...newCoupon,
                      minOrder: Number(e.target.value),
                    })
                  }
                  placeholder="Min Order ₹"
                  className="rounded-xl border border-[#dfd2bc] px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="gold-pill-gradient rounded-xl py-2 text-sm font-bold text-[#1a0d04]"
                >
                  + Add Coupon
                </button>
              </form>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {coupons.map((cp) => (
                  <div
                    key={cp.code}
                    className="rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs"
                  >
                    <p className="text-base font-extrabold text-[#8f5b12]">
                      {cp.code}
                    </p>
                    <p className="text-sm font-bold text-[#241305]">
                      {cp.discount}
                    </p>
                    <p className="text-xs text-[#6d4f28]">
                      Min Order: ₹{cp.minOrder}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. HOME PAGE & BANNERS */}
          {section === "banners" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HERO_SLIDES.map((s) => (
                <div
                  key={s.id}
                  className="overflow-hidden rounded-2xl border border-[#d6b67c] bg-white shadow"
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="text-xs font-bold text-[#8f5b12]">
                      {s.eyebrow}
                    </p>
                    <p className="font-serif-luxury text-base font-bold text-[#241305]">
                      {s.title.replace("\n", " ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 12. CUSTOMER SUPPORT (LIVE CHAT + TICKETS) */}
          {section === "support" && (
            <div className="space-y-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSupportTab("chat")}
                  className={`rounded-full px-5 py-2 text-xs font-bold ${
                    supportTab === "chat"
                      ? "gold-pill-gradient text-[#1a0d04]"
                      : "border border-[#d6b67c] bg-white text-[#241305]"
                  }`}
                >
                  Live Chat ({chatMessages.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSupportTab("tickets")}
                  className={`rounded-full px-5 py-2 text-xs font-bold ${
                    supportTab === "tickets"
                      ? "gold-pill-gradient text-[#1a0d04]"
                      : "border border-[#d6b67c] bg-white text-[#241305]"
                  }`}
                >
                  Tickets &amp; Complaints ({tickets.length})
                </button>
              </div>

              {supportTab === "chat" ? (
                <div className="flex flex-col overflow-hidden rounded-3xl border border-[#d6b67c] bg-white shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3c8] bg-[#351e09] px-5 py-3.5 text-white">
                    <div>
                      <p className="font-bold text-[#f9de7a]">
                        Priya Reddy • Live Support Session
                      </p>
                      <p className="text-[11px] text-[#e8d5b0]">
                        Synced directly with Customer Chat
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

                  <div className="max-h-80 space-y-3 overflow-y-auto bg-[#fbf4e4] p-4">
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
              ) : (
                <div className="space-y-3">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#8f5b12]">
                          {t.id} • {t.customerName} • {t.category}
                        </span>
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
                      <p className="mt-2 text-sm font-bold">{t.subject}</p>
                      <p className="mt-1 text-[#6d4f28]">{t.description}</p>
                      <div className="mt-3 flex gap-2">
                        <input
                          type="text"
                          value={ticketNotes[t.id] ?? t.adminNote ?? ""}
                          onChange={(e) =>
                            setTicketNotes({
                              ...ticketNotes,
                              [t.id]: e.target.value,
                            })
                          }
                          placeholder="Add admin note..."
                          className="flex-1 rounded-xl border border-[#dfd2bc] px-3 py-1.5"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateTicketStatus(
                              t.id,
                              "Resolved",
                              ticketNotes[t.id] || "Resolved by Admin"
                            )
                          }
                          className="gold-pill-gradient rounded-xl px-4 py-1.5 font-bold text-[#1a0d04]"
                        >
                          Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 13. RATINGS & REVIEWS */}
          {section === "reviews" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CUSTOMER_REVIEWS.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[#d6b67c] bg-white p-4 shadow-xs"
                >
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
              ))}
            </div>
          )}

          {/* 14. NOTIFICATIONS */}
          {section === "notifications" && (
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs">
                <p className="font-bold text-[#241305]">
                  {orders.length} orders recorded • {pendingComplaints} open
                  tickets • {inquiries.length} inquiries
                </p>
              </div>
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                >
                  <p className="font-bold text-[#8f5b12]">
                    Inquiry from {inq.name} ({inq.phone})
                  </p>
                  <p className="mt-1 text-[#241305]">{inq.message}</p>
                </div>
              ))}
            </div>
          )}

          {/* 15. REPORTS & ANALYTICS */}
          {section === "reports" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {categories.map((c) => {
                const count = products.filter(
                  (p) => p.category === c.id
                ).length;
                const rev = orders
                  .filter(
                    (o) => o.category === c.id && o.status !== "Cancelled"
                  )
                  .reduce((s, o) => s + o.price, 0);
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-[#d6b67c] bg-white p-5 shadow-xs"
                  >
                    <p className="font-serif-luxury text-lg font-bold text-[#241305]">
                      {c.name}
                    </p>
                    <p className="mt-2 text-xs text-[#6d4f28]">
                      Products: <strong>{count}</strong>
                    </p>
                    <p className="mt-1 text-base font-bold text-emerald-700">
                      Revenue: ₹{rev.toLocaleString("en-IN")}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* 16. STAFF MANAGEMENT */}
          {section === "staff" && (
            <div className="space-y-3">
              {staffList.map((st) => (
                <div
                  key={st.id}
                  className="flex items-center justify-between rounded-2xl border border-[#d6b67c] bg-white p-4 text-xs shadow-xs"
                >
                  <div>
                    <p className="text-sm font-bold text-[#241305]">
                      {st.name} ({st.id})
                    </p>
                    <p className="text-[#6d4f28]">{st.role}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
                    {st.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* 17. WEBSITE SETTINGS */}
          {section === "settings" && (
            <div className="rounded-2xl border border-[#d6b67c] bg-white p-6 shadow-xs">
              <h2 className="font-serif-luxury text-lg font-bold text-[#241305]">
                Turiya Website Settings
              </h2>
              <div className="mt-4 space-y-2 text-sm text-[#4f381b]">
                <p>
                  Brand: <strong>Turiya — Crafted for Generations</strong>
                </p>
                <p>
                  Support Email: <strong>support@turiya.in</strong>
                </p>
                <p>
                  Storefront Sync:{" "}
                  <strong className="text-emerald-700">Active</strong>
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
