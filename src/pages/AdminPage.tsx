import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  BarChart3,
  Boxes,
  CheckCircle2,
  CreditCard,
  FolderTree,
  Headphones,
  Layers,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import {
  OrderStatus,
  Product,
  TicketStatus,
} from "../data/turiyaData";

type AdminSection =
  | "dashboard"
  | "customers"
  | "categories"
  | "subcategories"
  | "products"
  | "orders"
  | "payments"
  | "support"
  | "chat"
  | "complaints"
  | "addresses"
  | "inventory"
  | "reports"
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

export function AdminPage() {
  const navigate = useNavigate();
  const {
    categories,
    subcategories,
    products,
    orders,
    addresses,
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

  // Category Form
  const [catForm, setCatForm] = useState({
    name: "",
    description: "",
    image: "/images/cat-groceries.png",
    sortOrder: categories.length + 1,
  });

  // Subcategory Form
  const [subForm, setSubForm] = useState({
    categoryId: categories[0]?.id || "groceries",
    name: "",
    description: "",
    image: "/images/prod-groceries.png",
    sortOrder: 1,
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

  // Chat Reply
  const [reply, setReply] = useState("");
  const [chatSearch, setChatSearch] = useState("");
  const [chatFilter, setChatFilter] = useState<"all" | "open" | "resolved">("all");

  // Ticket Admin Note
  const [ticketNotes, setTicketNotes] = useState<Record<string, string>>({});

  // Metrics
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "Cancelled")
        .reduce((sum, o) => sum + o.price, 0),
    [orders]
  );
  const pendingOrders = orders.filter(
    (o) =>
      o.status === "Pending" ||
      o.status === "Confirmed" ||
      o.status === "Processing" ||
      o.status === "Packed"
  ).length;
  const deliveredOrders = orders.filter((o) => o.status === "Delivered").length;
  const cancelledOrders = orders.filter((o) => o.status === "Cancelled").length;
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
    { id: "customers", label: "Customer Management", icon: Users },
    { id: "categories", label: "Category Management", icon: FolderTree },
    { id: "subcategories", label: "Subcategory Management", icon: Layers },
    { id: "products", label: "Product Management", icon: ShoppingBag },
    { id: "orders", label: "Order Management", icon: Package },
    { id: "payments", label: "Payment Management", icon: CreditCard },
    { id: "support", label: "Support Management", icon: Headphones },
    {
      id: "chat",
      label: "Chat Management",
      icon: MessageSquare,
      badge: unreadAdminCount || undefined,
    },
    {
      id: "complaints",
      label: "Complaint Management",
      icon: AlertTriangle,
      badge: pendingComplaints || undefined,
    },
    { id: "addresses", label: "Address Management", icon: MapPin },
    { id: "inventory", label: "Inventory Management", icon: Boxes },
    { id: "reports", label: "Reports and Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleSelectSection = (id: AdminSection) => {
    setSection(id);
    setSidebarOpen(false);
    if (id === "chat") markAdminChatRead();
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
      sortOrder: Number(catForm.sortOrder) || categories.length + 1,
    });
    setCatForm({
      name: "",
      description: "",
      image: "/images/cat-groceries.png",
      sortOrder: categories.length + 2,
    });
  };

  const handleAddSubcategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subForm.name.trim()) return;
    addSubcategory({
      categoryId: subForm.categoryId,
      name: subForm.name.trim(),
      description: subForm.description.trim() || `${subForm.name} collection`,
      image: subForm.image,
      active: true,
      sortOrder: Number(subForm.sortOrder) || 1,
    });
    setSubForm({ ...subForm, name: "", description: "" });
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    sendAdminReply(reply);
    setReply("");
  };

  return (
    <div className="min-h-screen bg-[#0c0703] text-[#faf6ed]">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Admin Sidebar (15 Modules) */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 shrink-0 flex-col justify-between border-r border-[#e6b34c]/25 bg-[#090502] pt-20 pb-24 transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 lg:pt-6 lg:pb-6 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="overflow-y-auto px-3.5">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2.5">
                <div className="gold-pill-gradient flex h-9 w-9 items-center justify-center rounded-xl text-[#1a1005]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif-luxury text-base font-bold text-[#f9e28c]">
                    Turiya Admin
                  </p>
                  <p className="text-[10px] text-[#9c8e77]">Control Center</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="text-[#eac462] lg:hidden"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSection(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      active
                        ? "gold-pill-gradient text-[#1a1005] shadow"
                        : "text-[#dfd2bc] hover:bg-[#e6b34c]/10 hover:text-[#f3c861]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-[#1a1005] text-[#f9e28c]"
                            : "bg-red-600 text-white"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  showToast("Signed out of Admin Panel");
                  navigate("/");
                }}
                className="mt-2 flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Admin Content */}
        <div className="min-w-0 flex-1 px-3.5 py-5 sm:px-6 lg:py-7">
          {/* Top Mobile Bar */}
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#e6b34c]/20 pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6b34c]/40 bg-[#160e06] text-[#f3c861] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-serif-luxury text-xl font-bold text-[#f9e28c] sm:text-2xl">
                  {sidebarItems.find((i) => i.id === section)?.label}
                </h1>
                <p className="text-xs text-[#9c8e77]">
                  Real-time synchronized with Turiya Storefront
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-full border border-[#e6b34c]/50 px-4 py-1.5 text-xs font-bold text-[#f3c861] transition hover:bg-[#e6b34c] hover:text-[#1a1005]"
            >
              View Storefront →
            </button>
          </div>

          {/* 1. DASHBOARD */}
          {section === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  { label: "Total Customers", value: customers.length },
                  { label: "Total Orders", value: orders.length },
                  { label: "Total Products", value: products.length },
                  { label: "Total Categories", value: categories.length },
                  {
                    label: "Total Revenue",
                    value: `₹${totalRevenue.toLocaleString("en-IN")}`,
                  },
                  { label: "Pending Orders", value: pendingOrders },
                  { label: "Delivered Orders", value: deliveredOrders },
                  { label: "Cancelled Orders", value: cancelledOrders },
                  {
                    label: "Active Support Chats",
                    value: chatResolved ? 0 : 1,
                  },
                  { label: "Pending Complaints", value: pendingComplaints },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4 shadow"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9c8e77]">
                      {kpi.label}
                    </p>
                    <p className="mt-1.5 font-serif-luxury text-2xl font-bold text-[#f9e28c]">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Recent Transactions */}
                <div className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5">
                  <h2 className="font-serif-luxury text-lg font-bold text-white">
                    Recent Transactions
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {orders.slice(0, 5).map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between rounded-xl border border-[#e6b34c]/20 bg-[#1d1208] px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#f3c861]">
                            {o.id} • {o.customerName}
                          </p>
                          <p className="text-[#9c8e77]">
                            {o.paymentMethod} • {o.placedOn}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-white">
                            ₹{o.price.toLocaleString("en-IN")}
                          </p>
                          <p className="text-[10px] text-emerald-400">
                            {o.paymentStatus}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Customer Registrations */}
                <div className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5">
                  <h2 className="font-serif-luxury text-lg font-bold text-white">
                    Recent Customer Registrations
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {customers.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between rounded-xl border border-[#e6b34c]/20 bg-[#1d1208] px-3.5 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#f3c861]">{c.name}</p>
                          <p className="text-[#9c8e77]">
                            {c.email} • {c.city}
                          </p>
                        </div>
                        <span className="text-[#d9ccb4]">{c.joinedOn}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. CUSTOMER MANAGEMENT */}
          {section === "customers" && (
            <div className="space-y-3">
              {customers.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4 text-xs"
                >
                  <div>
                    <p className="text-sm font-bold text-[#f9e28c]">
                      {c.name} ({c.id})
                    </p>
                    <p className="text-[#d9ccb4]">
                      {c.phone} • {c.email} • {c.city}
                    </p>
                    <p className="mt-1 text-[#9c8e77]">
                      Orders: {c.totalOrders} • Total Spent: ₹
                      {c.totalSpent.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCustomerActive(c.id)}
                    className={`rounded-full px-4 py-1.5 font-bold ${
                      c.active
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    {c.active ? "Active" : "Blocked"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 3. CATEGORY MANAGEMENT */}
          {section === "categories" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5 sm:grid-cols-2"
              >
                <h2 className="font-serif-luxury text-lg font-bold text-[#f9e28c] sm:col-span-2">
                  Add New Category
                </h2>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm({ ...catForm, name: e.target.value })
                  }
                  placeholder="Category Name"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-4 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm({ ...catForm, description: e.target.value })
                  }
                  placeholder="Short Description"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-4 py-2.5 text-sm text-white"
                />
                <select
                  value={catForm.image}
                  onChange={(e) =>
                    setCatForm({ ...catForm, image: e.target.value })
                  }
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-4 py-2.5 text-sm text-white"
                >
                  <option value="/images/cat-groceries.png">Groceries Artwork</option>
                  <option value="/images/cat-wooden.png">Etikoppaka Wooden Artwork</option>
                  <option value="/images/cat-clothing.png">Clothing Artwork</option>
                  <option value="/images/story-purity.png">Heritage Artwork</option>
                </select>
                <button
                  type="submit"
                  className="gold-pill-gradient inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a1005]"
                >
                  <Plus className="h-4 w-4" /> Add Category
                </button>
              </form>

              <div className="space-y-3">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-14 w-14 rounded-xl bg-white object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#f9e28c]">{c.name}</p>
                        <p className="text-xs text-[#9c8e77]">{c.description}</p>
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
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {c.active ? "Active" : "Inactive"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(c.id)}
                        className="rounded-full p-2 text-rose-400 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SUBCATEGORY MANAGEMENT */}
          {section === "subcategories" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddSubcategory}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5 sm:grid-cols-3"
              >
                <h2 className="font-serif-luxury text-lg font-bold text-[#f9e28c] sm:col-span-3">
                  Add Subcategory
                </h2>
                <select
                  value={subForm.categoryId}
                  onChange={(e) =>
                    setSubForm({ ...subForm, categoryId: e.target.value })
                  }
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-4 py-2.5 text-sm text-white"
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
                  placeholder="Subcategory Name (e.g., Kids)"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-4 py-2.5 text-sm text-white"
                />
                <button
                  type="submit"
                  className="gold-pill-gradient inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a1005]"
                >
                  <Plus className="h-4 w-4" /> Add Subcategory
                </button>
              </form>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {subcategories.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-4 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#f9e28c]">{sub.name}</p>
                      <p className="text-[#9c8e77]">
                        Parent:{" "}
                        {categories.find((c) => c.id === sub.categoryId)?.name ||
                          sub.categoryId}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateSubcategory(sub.id, { active: !sub.active })
                        }
                        className={`rounded-full px-3 py-1 font-bold ${
                          sub.active
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {sub.active ? "Active" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSubcategory(sub.id)}
                        className="p-1.5 text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. PRODUCT MANAGEMENT */}
          {section === "products" && (
            <div className="space-y-6">
              <form
                onSubmit={handleSaveProduct}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5 sm:grid-cols-3"
              >
                <h2 className="font-serif-luxury text-lg font-bold text-[#f9e28c] sm:col-span-3">
                  {editingProdId ? "Edit Product" : "Add New Product"}
                </h2>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, name: e.target.value })
                  }
                  placeholder="Product Name"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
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
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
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
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                >
                  {subcategories
                    .filter((s) => s.categoryId === prodForm.category)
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
                  placeholder="Original Price (MRP)"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="number"
                  value={prodForm.price}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, price: Number(e.target.value) })
                  }
                  placeholder="Selling Price"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="number"
                  value={prodForm.stock}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, stock: Number(e.target.value) })
                  }
                  placeholder="Available Stock"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={prodForm.brand}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, brand: e.target.value })
                  }
                  placeholder="Brand"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  value={prodForm.sizeOrWeight}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, sizeOrWeight: e.target.value })
                  }
                  placeholder="Size / Weight"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                />
                <select
                  value={prodForm.image}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, image: e.target.value })
                  }
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="/images/prod-groceries.png">Groceries Image</option>
                  <option value="/images/prod-ganesha.png">Ganesha Idol Image</option>
                  <option value="/images/prod-couple.png">Couple Doll Image</option>
                  <option value="/images/prod-saree.png">Saree Image</option>
                  <option value="/images/prod-jars.png">Wooden Jars Image</option>
                  <option value="/images/prod-kurta.png">Kurta Set Image</option>
                </select>
                <textarea
                  rows={2}
                  value={prodForm.description}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, description: e.target.value })
                  }
                  placeholder="Product Description"
                  className="rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3.5 py-2 text-sm text-white sm:col-span-2"
                />
                <button
                  type="submit"
                  className="gold-pill-gradient inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-[#1a1005]"
                >
                  <Plus className="h-4 w-4" />
                  {editingProdId ? "Update Product" : "Add Product"}
                </button>
              </form>

              <div className="space-y-2.5">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-3.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-12 w-12 rounded-xl bg-white object-contain p-1"
                      />
                      <div>
                        <p className="font-bold text-[#f9e28c]">{p.name}</p>
                        <p className="text-[#9c8e77]">
                          {p.category} → {p.subcategory} • ₹{p.price} (MRP ₹{p.mrp})
                          • Stock: {p.stock}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(p.id, { featured: !p.featured })
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-bold ${
                          p.featured
                            ? "bg-amber-400/20 text-amber-300"
                            : "bg-white/10 text-[#9c8e77]"
                        }`}
                      >
                        <Star className="h-3 w-3" /> Featured
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(p.id, { active: !p.active })
                        }
                        className={`rounded-full px-3 py-1 font-bold ${
                          p.active
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {p.active ? "Active" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => startEditProduct(p)}
                        className="rounded-full p-1.5 text-[#f3c861] hover:bg-[#e6b34c]/15"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        className="rounded-full p-1.5 text-rose-400 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. ORDER MANAGEMENT */}
          {section === "orders" && (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6b34c]/15 pb-2">
                    <span className="font-bold text-[#f9e28c]">
                      {o.id} • {o.customerName} ({o.customerPhone})
                    </span>
                    <span className="text-[#9c8e77]">{o.placedOn}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">
                        {o.productName} × {o.qty} — ₹
                        {o.price.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-0.5 text-[#d9ccb4]">
                        Address: {o.deliveryAddress}
                      </p>
                      <p className="mt-0.5 text-[#9c8e77]">
                        Payment: {o.paymentMethod} ({o.paymentStatus})
                      </p>
                      {o.cancellationReason && (
                        <p className="mt-1 font-semibold text-rose-400">
                          Cancellation Reason: {o.cancellationReason}
                        </p>
                      )}
                    </div>
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.id, e.target.value as OrderStatus)
                      }
                      className="rounded-xl border border-[#e6b34c]/40 bg-[#0c0703] px-3 py-2 text-xs font-bold text-[#f9e28c]"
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

          {/* 7. PAYMENT MANAGEMENT */}
          {section === "payments" && (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#f9e28c]">
                      {o.id} — {o.customerName}
                    </p>
                    <p className="text-[#9c8e77]">
                      Method: {o.paymentMethod} • Date: {o.placedOn}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">
                      ₹{o.price.toLocaleString("en-IN")}
                    </p>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        o.paymentStatus === "Paid"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : o.paymentStatus === "Refunded"
                          ? "bg-rose-500/20 text-rose-300"
                          : "bg-amber-500/20 text-amber-300"
                      }`}
                    >
                      {o.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 8 & 10. SUPPORT / COMPLAINT MANAGEMENT */}
          {(section === "support" || section === "complaints") && (
            <div className="space-y-4">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[#f9e28c]">
                      {t.id} • {t.customerName} • {t.category}
                      {t.orderId ? ` (${t.orderId})` : ""}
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
                      className="rounded-xl border border-[#e6b34c]/40 bg-[#0c0703] px-3 py-1.5 text-xs font-bold text-[#f9e28c]"
                    >
                      {TICKET_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">{t.subject}</p>
                  <p className="mt-1 text-[#d9ccb4]">{t.description}</p>
                  {t.attachmentName && (
                    <p className="mt-1 text-[11px] text-sky-300">
                      Attachment: {t.attachmentName}
                    </p>
                  )}
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={ticketNotes[t.id] ?? t.adminNote ?? ""}
                      onChange={(e) =>
                        setTicketNotes({ ...ticketNotes, [t.id]: e.target.value })
                      }
                      placeholder="Add admin resolution note..."
                      className="flex-1 rounded-xl border border-[#e6b34c]/30 bg-[#0c0703] px-3 py-2 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateTicketStatus(
                          t.id,
                          "Resolved",
                          ticketNotes[t.id] || "Resolved by Turiya Admin"
                        )
                      }
                      className="gold-pill-gradient rounded-xl px-4 py-2 text-xs font-bold text-[#1a1005]"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
              ))}

              {inquiries.length > 0 && (
                <div className="rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-4">
                  <h3 className="font-serif-luxury text-base font-bold text-[#f9e28c]">
                    Website Inquiry Submissions ({inquiries.length})
                  </h3>
                  <div className="mt-3 space-y-2">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl bg-[#1d1208] p-3 text-xs"
                      >
                        <p className="font-bold text-white">
                          {inq.name} • {inq.phone}
                        </p>
                        <p className="mt-1 text-[#d9ccb4]">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 9. CHAT MANAGEMENT */}
          {section === "chat" && (
            <div className="flex flex-col overflow-hidden rounded-3xl border border-[#e6b34c]/40 bg-[#160e06] shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6b34c]/25 bg-[#090502] px-5 py-4">
                <div>
                  <h2 className="font-serif-luxury text-lg font-bold text-white">
                    Priya Reddy • Active Support Chat
                  </h2>
                  <p className="text-xs text-[#9c8e77]">
                    Messages sync instantly with customer&apos;s Chat window
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={chatSearch}
                    onChange={(e) => setChatSearch(e.target.value)}
                    placeholder="Search messages..."
                    className="rounded-full border border-[#e6b34c]/30 bg-[#180f07] px-3 py-1 text-xs text-white"
                  />
                  <select
                    value={chatFilter}
                    onChange={(e) =>
                      setChatFilter(e.target.value as typeof chatFilter)
                    }
                    className="rounded-full border border-[#e6b34c]/30 bg-[#180f07] px-3 py-1 text-xs text-[#f9e28c]"
                  >
                    <option value="all">All</option>
                    <option value="open">Open</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setChatResolvedStatus(!chatResolved)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                      chatResolved
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "gold-pill-gradient text-[#1a1005]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {chatResolved ? "Reopen Chat" : "Mark Resolved"}
                  </button>
                </div>
              </div>

              <div className="max-h-96 space-y-3 overflow-y-auto p-5">
                {chatMessages
                  .filter((m) =>
                    chatSearch
                      ? m.text.toLowerCase().includes(chatSearch.toLowerCase())
                      : true
                  )
                  .map((msg) => {
                    const isAdmin = msg.sender === "admin";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isAdmin ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm ${
                            isAdmin
                              ? "gold-pill-gradient font-medium text-[#1a1005]"
                              : "border border-[#e6b34c]/30 bg-[#1f140a] text-[#f5ebd6]"
                          }`}
                        >
                          <p>{msg.text}</p>
                          {msg.attachmentName && (
                            <p className="mt-1 text-[10px] underline">
                              Attachment: {msg.attachmentName}
                            </p>
                          )}
                        </div>
                        <span className="mt-1 text-[10px] text-[#9c8e77]">
                          {isAdmin ? "Admin (You)" : "Customer"} • {msg.timestamp}
                        </span>
                      </div>
                    );
                  })}
              </div>

              <form
                onSubmit={handleReply}
                className="flex items-center gap-2 border-t border-[#e6b34c]/25 bg-[#090502] p-3.5"
              >
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Reply to customer..."
                  className="flex-1 rounded-full border border-[#e6b34c]/35 bg-[#180f07] px-4 py-2.5 text-sm text-white placeholder-[#8b7d65] focus:border-[#f3c861] focus:outline-none"
                />
                <button
                  type="submit"
                  className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-[#1a1005] shadow"
                >
                  <Send className="h-3.5 w-3.5" /> Reply
                </button>
              </form>
            </div>
          )}

          {/* 11. ADDRESS MANAGEMENT */}
          {section === "addresses" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {addresses.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-4 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#f9e28c]">
                      {a.label} ({a.type})
                    </span>
                    {a.isDefault && (
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-white">
                    {a.fullName} • {a.mobile}
                  </p>
                  <p className="mt-1 text-[#9c8e77]">
                    {a.houseFlat}, {a.streetAddress}, {a.area}, {a.city} –{" "}
                    {a.pincode}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 12. INVENTORY MANAGEMENT */}
          {section === "inventory" && (
            <div className="space-y-2.5">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-3.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#f9e28c]">{p.name}</p>
                    <p className="text-[#9c8e77]">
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
                      className="rounded-lg border border-[#e6b34c]/40 px-2.5 py-1 font-bold"
                    >
                      -
                    </button>
                    <span className="min-w-12 text-center font-bold text-white">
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
                      className="rounded-lg border border-[#e6b34c]/40 px-2.5 py-1 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 13. REPORTS & ANALYTICS */}
          {section === "reports" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {categories.map((c) => {
                const count = products.filter((p) => p.category === c.id).length;
                const rev = orders
                  .filter((o) => o.category === c.id && o.status !== "Cancelled")
                  .reduce((s, o) => s + o.price, 0);
                return (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-5"
                  >
                    <p className="font-serif-luxury text-lg font-bold text-[#f9e28c]">
                      {c.name}
                    </p>
                    <p className="mt-2 text-xs text-[#d9ccb4]">
                      Products: <strong>{count}</strong>
                    </p>
                    <p className="mt-1 text-sm font-bold text-emerald-400">
                      Revenue: ₹{rev.toLocaleString("en-IN")}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* 14. SETTINGS */}
          {section === "settings" && (
            <div className="rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] p-6">
              <h2 className="font-serif-luxury text-lg font-bold text-[#f9e28c]">
                Storefront &amp; Admin Settings
              </h2>
              <p className="mt-2 text-sm text-[#d9ccb4]">
                Store Name: <strong>Turiya — Crafted for Generations</strong>
              </p>
              <p className="mt-1 text-sm text-[#d9ccb4]">
                Support Email: <strong>support@turiya.in</strong>
              </p>
              <p className="mt-1 text-sm text-[#d9ccb4]">
                Real-Time Store Sync: <strong className="text-emerald-400">Enabled</strong>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
