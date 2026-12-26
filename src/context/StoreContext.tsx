import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AddressItem,
  CategoryItem,
  CUSTOMER_REVIEWS,
  CustomerRecord,
  HERO_SLIDES,
  INITIAL_ADDRESSES,
  INITIAL_CATEGORIES,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SUBCATEGORIES,
  INITIAL_TICKETS,
  OrderItem,
  OrderStatus,
  Product,
  ReviewItem,
  SubcategoryItem,
  SUPPORT_EMAIL,
  SupportTicket,
  TicketStatus,
  WHATSAPP_DISPLAY,
} from "../data/turiyaData";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  active: boolean;
}

export interface HeroBanner {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  category: string;
}

export interface WebsiteSettings {
  logo: string;
  tagline: string;
  footerAddress: string;
  supportEmail: string;
  phoneDisplay: string;
  instagramUrl: string;
  facebookUrl: string;
  copyrightText: string;
  privacyPolicyText: string;
  privacyPolicyFile?: string;
  termsConditionsText: string;
  termsConditionsFile?: string;
  refundReturnPolicyText: string;
  refundReturnPolicyFile?: string;
  heroBanners: HeroBanner[];
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "STF-01",
    name: "Ramesh Kumar",
    email: "ramesh@turiya.in",
    role: "Super Admin",
    permissions: [
      "dashboard",
      "categories",
      "products",
      "inventory",
      "orders",
      "customers",
      "payments",
      "offers",
      "clothing",
      "support",
      "reviews",
      "reports",
      "staff",
      "settings",
    ],
    active: true,
  },
  {
    id: "STF-02",
    name: "Kavitha Devi",
    email: "kavitha@turiya.in",
    role: "Support Lead",
    permissions: ["dashboard", "orders", "support", "reviews"],
    active: true,
  },
  {
    id: "STF-03",
    name: "Suresh Babu",
    email: "suresh@turiya.in",
    role: "Inventory Manager",
    permissions: ["dashboard", "categories", "products", "inventory", "clothing"],
    active: true,
  },
];

const INITIAL_SETTINGS: WebsiteSettings = {
  logo: "/turiya-logo.png",
  tagline: "Crafted for Generations",
  footerAddress: "Hyderabad & Etikoppaka, Andhra Pradesh, India",
  supportEmail: SUPPORT_EMAIL,
  phoneDisplay: WHATSAPP_DISPLAY,
  instagramUrl: "https://instagram.com",
  facebookUrl: "",
  copyrightText: "© 2026 TURIYA. All rights reserved.",
  privacyPolicyText:
    "Turiya respects your privacy and protects your personal contact and delivery information. We only collect details necessary to fulfill your orders and provide customer support.",
  termsConditionsText:
    "All Turiya products—including Etikoppaka wooden crafts, daily groceries, and handloom clothing—undergo strict quality checks prior to dispatch.",
  refundReturnPolicyText:
    "We offer a 7-day hassle-free replacement or full refund for any damaged item, unworn handloom clothing with tags, or quality issues in groceries.",
  heroBanners: HERO_SLIDES,
};

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  sender: "customer" | "admin";
  text: string;
  attachmentName?: string;
  timestamp: string;
  readByAdmin?: boolean;
}

export interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = "turiya_store_v3";

interface PersistedState {
  categories: CategoryItem[];
  subcategories: SubcategoryItem[];
  products: Product[];
  orders: OrderItem[];
  addresses: AddressItem[];
  tickets: SupportTicket[];
  customers: CustomerRecord[];
  chatMessages: ChatMessage[];
  chatResolved: boolean;
  inquiries: InquiryRecord[];
  reviews: ReviewItem[];
  staff: StaffMember[];
  siteSettings: WebsiteSettings;
  cart: { productId: string; quantity: number }[];
  wishlist: string[];
}

function nowTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function loadInitial(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
        return {
          categories: parsed.categories || INITIAL_CATEGORIES,
          subcategories: parsed.subcategories || INITIAL_SUBCATEGORIES,
          products: parsed.products || INITIAL_PRODUCTS,
          orders: parsed.orders || INITIAL_ORDERS,
          addresses: parsed.addresses || INITIAL_ADDRESSES,
          tickets: parsed.tickets || INITIAL_TICKETS,
          customers: parsed.customers || INITIAL_CUSTOMERS,
          chatMessages: parsed.chatMessages || [
            {
              id: "msg-welcome",
              sender: "admin",
              text: "Namaste! Welcome to Turiya Concierge. How can we assist you today?",
              timestamp: "Just now",
              readByAdmin: true,
            },
          ],
          chatResolved: Boolean(parsed.chatResolved),
          inquiries: parsed.inquiries || [],
          reviews: parsed.reviews || CUSTOMER_REVIEWS,
          staff: parsed.staff || INITIAL_STAFF,
          siteSettings: parsed.siteSettings
            ? { ...INITIAL_SETTINGS, ...parsed.siteSettings }
            : INITIAL_SETTINGS,
          cart: parsed.cart || [
            { productId: "etikoppaka-ganesha", quantity: 1 },
            { productId: "daily-groceries-combo", quantity: 1 },
            { productId: "traditional-cotton-saree", quantity: 1 },
          ],
          wishlist: parsed.wishlist || ["etikoppaka-ganesha", "traditional-cotton-saree"],
        };
      }
    }
  } catch {
    // fallback to defaults
  }
  return {
    categories: INITIAL_CATEGORIES,
    subcategories: INITIAL_SUBCATEGORIES,
    products: INITIAL_PRODUCTS,
    orders: INITIAL_ORDERS,
    addresses: INITIAL_ADDRESSES,
    tickets: INITIAL_TICKETS,
    customers: INITIAL_CUSTOMERS,
    chatMessages: [
      {
        id: "msg-welcome",
        sender: "admin",
        text: "Namaste! Welcome to Turiya Concierge. How can we assist you today?",
        timestamp: "Just now",
        readByAdmin: true,
      },
    ],
    chatResolved: false,
    inquiries: [],
    reviews: CUSTOMER_REVIEWS,
    staff: INITIAL_STAFF,
    siteSettings: INITIAL_SETTINGS,
    cart: [
      { productId: "etikoppaka-ganesha", quantity: 1 },
      { productId: "daily-groceries-combo", quantity: 1 },
      { productId: "traditional-cotton-saree", quantity: 1 },
    ],
    wishlist: ["etikoppaka-ganesha", "traditional-cotton-saree"],
  };
}

interface StoreContextValue {
  categories: CategoryItem[];
  subcategories: SubcategoryItem[];
  products: Product[];
  orders: OrderItem[];
  addresses: AddressItem[];
  defaultAddress: AddressItem | undefined;
  tickets: SupportTicket[];
  customers: CustomerRecord[];
  cart: CartItem[];
  wishlist: string[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: (
    items: CartItem[],
    meta?: {
      customerName?: string;
      customerPhone?: string;
      deliveryAddress?: string;
      paymentMethod?: string;
    }
  ) => string;
  cancelOrder: (orderId: string, reason?: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorderOrder: (order: OrderItem) => boolean;
  // Category CRUD
  addCategory: (cat: Omit<CategoryItem, "id">) => void;
  updateCategory: (id: string, patch: Partial<CategoryItem>) => void;
  deleteCategory: (id: string) => void;
  // Subcategory CRUD
  addSubcategory: (sub: Omit<SubcategoryItem, "id">) => void;
  updateSubcategory: (id: string, patch: Partial<SubcategoryItem>) => void;
  deleteSubcategory: (id: string) => void;
  // Product CRUD
  addProduct: (prod: Omit<Product, "id">) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  // Address CRUD
  addAddress: (addr: Omit<AddressItem, "id">) => AddressItem;
  updateAddress: (id: string, patch: Partial<AddressItem>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  // Tickets
  createTicket: (ticket: Omit<SupportTicket, "id" | "status" | "createdAt">) => SupportTicket;
  updateTicketStatus: (id: string, status: TicketStatus, adminNote?: string) => void;
  // Customers
  toggleCustomerActive: (id: string) => void;
  // Chat
  isChatOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  chatMessages: ChatMessage[];
  chatResolved: boolean;
  unreadAdminCount: number;
  sendCustomerMessage: (text: string, attachmentName?: string) => void;
  sendAdminReply: (text: string) => void;
  markAdminChatRead: () => void;
  setChatResolvedStatus: (resolved: boolean) => void;
  inquiries: InquiryRecord[];
  submitInquiry: (name: string, phone: string, message: string) => void;
  // Reviews, Staff & Website Settings
  reviews: ReviewItem[];
  addReview: (rev: Omit<ReviewItem, "id">) => void;
  updateReview: (id: string, patch: Partial<ReviewItem>) => void;
  deleteReview: (id: string) => void;
  staff: StaffMember[];
  addStaff: (st: Omit<StaffMember, "id">) => void;
  updateStaff: (id: string, patch: Partial<StaffMember>) => void;
  deleteStaff: (id: string) => void;
  siteSettings: WebsiteSettings;
  updateSiteSettings: (patch: Partial<WebsiteSettings>) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  cartCount: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitial);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  // Cross-tab synchronization
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const openChat = () => setIsChatOpen(true);
  const closeChat = () => setIsChatOpen(false);

  // Resolve cart items with live product prices & stock
  const cart: CartItem[] = state.cart
    .map((ci) => {
      const prod = state.products.find((p) => p.id === ci.productId);
      return prod ? { product: prod, quantity: ci.quantity } : null;
    })
    .filter((x): x is CartItem => Boolean(x));

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const defaultAddress =
    state.addresses.find((a) => a.isDefault) || state.addresses[0];

  const addToCart = (product: Product, qty = 1) => {
    if (!product.inStock || product.stock <= 0) {
      showToast(`"${product.shortName}" is currently out of stock`);
      return;
    }
    setState((prev) => {
      const existing = prev.cart.find((c) => c.productId === product.id);
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.productId === product.id
              ? { ...c, quantity: c.quantity + qty }
              : c
          )
        : [...prev.cart, { productId: product.id, quantity: qty }];
      return { ...prev, cart: nextCart };
    });
    showToast(`Added "${product.shortName}" to Cart`);
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.productId !== productId),
    }));
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.productId === productId ? { ...c, quantity: qty } : c
      ),
    }));
  };

  const clearCart = () => setState((prev) => ({ ...prev, cart: [] }));

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return {
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId],
      };
    });
  };

  const placeOrder: StoreContextValue["placeOrder"] = (items, meta) => {
    const newId = `#TY${Math.floor(12600 + Math.random() * 900)}`;
    const today = "25 Dec 2026";
    const addrText =
      meta?.deliveryAddress ||
      (defaultAddress
        ? `${defaultAddress.houseFlat}, ${defaultAddress.area}, ${defaultAddress.city} - ${defaultAddress.pincode}`
        : "Hyderabad, Telangana");

    const created: OrderItem[] = items.map((item, idx) => ({
      id: idx === 0 ? newId : `${newId}-${idx + 1}`,
      productId: item.product.id,
      productName: item.product.name,
      image: item.product.image,
      qty: item.quantity,
      price: item.product.price * item.quantity,
      placedOn: today,
      status: "Confirmed",
      category: item.product.category,
      customerName: meta?.customerName || defaultAddress?.fullName || "Priya Reddy",
      customerPhone: meta?.customerPhone || defaultAddress?.mobile || "+91 98765 43210",
      deliveryAddress: addrText,
      paymentMethod: meta?.paymentMethod || "UPI",
      paymentStatus: meta?.paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
    }));

    setState((prev) => ({
      ...prev,
      orders: [...created, ...prev.orders],
      products: prev.products.map((p) => {
        const bought = items.find((i) => i.product.id === p.id);
        if (!bought) return p;
        const nextStock = Math.max(0, p.stock - bought.quantity);
        return { ...p, stock: nextStock, inStock: nextStock > 0 };
      }),
    }));
    showToast(`Order ${newId} placed successfully!`);
    return newId;
  };

  const cancelOrder = (orderId: string, reason?: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId && o.status !== "Delivered"
          ? {
              ...o,
              status: "Cancelled",
              paymentStatus: o.paymentStatus === "Paid" ? "Refunded" : o.paymentStatus,
              cancellationReason: reason || "Customer requested cancellation",
            }
          : o
      ),
    }));
    showToast(`Order ${orderId} cancelled & Admin notified`);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
    showToast(`Order ${orderId} updated to ${status}`);
  };

  const reorderOrder = (order: OrderItem) => {
    const prod = state.products.find(
      (p) => p.id === order.productId && p.active && p.inStock && p.stock > 0
    );
    if (!prod) {
      showToast(`"${order.productName}" is currently unavailable.`);
      return false;
    }
    addToCart(prod, order.qty);
    return true;
  };

  // Category CRUD
  const addCategory = (cat: Omit<CategoryItem, "id">) => {
    const id = cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `cat-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      categories: [...prev.categories, { ...cat, id }],
    }));
    showToast(`Category "${cat.name}" created`);
  };

  const updateCategory = (id: string, patch: Partial<CategoryItem>) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
    showToast("Category updated");
  };

  const deleteCategory = (id: string) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
      subcategories: prev.subcategories.filter((s) => s.categoryId !== id),
    }));
    showToast("Category deleted");
  };

  // Subcategory CRUD
  const addSubcategory = (sub: Omit<SubcategoryItem, "id">) => {
    const id = `${sub.categoryId}-${sub.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    setState((prev) => ({
      ...prev,
      subcategories: [...prev.subcategories, { ...sub, id }],
    }));
    showToast(`Subcategory "${sub.name}" added`);
  };

  const updateSubcategory = (id: string, patch: Partial<SubcategoryItem>) => {
    setState((prev) => ({
      ...prev,
      subcategories: prev.subcategories.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
    showToast("Subcategory updated");
  };

  const deleteSubcategory = (id: string) => {
    setState((prev) => ({
      ...prev,
      subcategories: prev.subcategories.filter((s) => s.id !== id),
    }));
    showToast("Subcategory deleted");
  };

  // Product CRUD
  const addProduct = (prod: Omit<Product, "id">) => {
    const id = `${prod.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    setState((prev) => ({
      ...prev,
      products: [{ ...prod, id }, ...prev.products],
    }));
    showToast(`Product "${prod.name}" added`);
  };

  const updateProduct = (id: string, patch: Partial<Product>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    showToast("Product updated");
  };

  const deleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    showToast("Product deleted");
  };

  // Address CRUD
  const addAddress = (addr: Omit<AddressItem, "id">) => {
    const created: AddressItem = { ...addr, id: `addr-${Date.now()}` };
    setState((prev) => ({
      ...prev,
      addresses: [
        created,
        ...(addr.isDefault
          ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
          : prev.addresses),
      ],
    }));
    showToast("Address saved!");
    return created;
  };

  const updateAddress = (id: string, patch: Partial<AddressItem>) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => {
        if (a.id === id) return { ...a, ...patch };
        if (patch.isDefault) return { ...a, isDefault: false };
        return a;
      }),
    }));
    showToast("Address updated!");
  };

  const deleteAddress = (id: string) => {
    setState((prev) => {
      const remaining = prev.addresses.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return { ...prev, addresses: remaining };
    });
    showToast("Address removed");
  };

  const setDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
    }));
    showToast("Default delivery address updated");
  };

  // Tickets
  const createTicket: StoreContextValue["createTicket"] = (ticket) => {
    const created: SupportTicket = {
      ...ticket,
      id: `TKT-${Math.floor(2100 + Math.random() * 900)}`,
      status: "Open",
      createdAt: `25 Dec 2026 • ${nowTime()}`,
    };
    setState((prev) => ({
      ...prev,
      tickets: [created, ...prev.tickets],
    }));
    showToast(`Ticket ${created.id} submitted to Support`);
    return created;
  };

  const updateTicketStatus = (id: string, status: TicketStatus, adminNote?: string) => {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === id ? { ...t, status, ...(adminNote ? { adminNote } : {}) } : t
      ),
    }));
    showToast(`Ticket ${id} marked ${status}`);
  };

  const toggleCustomerActive = (id: string) => {
    setState((prev) => ({
      ...prev,
      customers: prev.customers.map((c) =>
        c.id === id ? { ...c, active: !c.active } : c
      ),
    }));
  };

  // Chat
  const sendCustomerMessage = (text: string, attachmentName?: string) => {
    const trimmed = text.trim();
    if (!trimmed && !attachmentName) return;
    const msg: ChatMessage = {
      id: `cust-${Date.now()}`,
      sender: "customer",
      text: trimmed || `Sent attachment: ${attachmentName}`,
      attachmentName,
      timestamp: nowTime(),
      readByAdmin: false,
    };
    setState((prev) => ({
      ...prev,
      chatResolved: false,
      chatMessages: [...prev.chatMessages, msg],
    }));
    showToast("Message sent to Turiya Support");
  };

  const sendAdminReply = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msg: ChatMessage = {
      id: `admin-${Date.now()}`,
      sender: "admin",
      text: trimmed,
      timestamp: nowTime(),
      readByAdmin: true,
    };
    setState((prev) => ({
      ...prev,
      chatMessages: [
        ...prev.chatMessages.map((m) => ({ ...m, readByAdmin: true })),
        msg,
      ],
    }));
  };

  const markAdminChatRead = () => {
    setState((prev) => ({
      ...prev,
      chatMessages: prev.chatMessages.map((m) => ({ ...m, readByAdmin: true })),
    }));
  };

  const setChatResolvedStatus = (resolved: boolean) => {
    setState((prev) => ({ ...prev, chatResolved: resolved }));
    showToast(resolved ? "Conversation marked Resolved" : "Conversation reopened");
  };

  const submitInquiry = (name: string, phone: string, message: string) => {
    const rec: InquiryRecord = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      message,
      submittedAt: nowTime(),
    };
    setState((prev) => ({
      ...prev,
      inquiries: [rec, ...prev.inquiries],
    }));
    showToast("Inquiry submitted to Turiya Admin Panel!");
  };

  // Reviews CRUD
  const addReview = (rev: Omit<ReviewItem, "id">) => {
    const created: ReviewItem = { ...rev, id: `rev-${Date.now()}` };
    setState((prev) => ({ ...prev, reviews: [created, ...prev.reviews] }));
    showToast("Review added!");
  };

  const updateReview = (id: string, patch: Partial<ReviewItem>) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
    showToast("Review updated!");
  };

  const deleteReview = (id: string) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
    showToast("Review deleted");
  };

  // Staff RBAC CRUD
  const addStaff = (st: Omit<StaffMember, "id">) => {
    const created: StaffMember = {
      ...st,
      id: `STF-${String(state.staff.length + 1).padStart(2, "0")}`,
    };
    setState((prev) => ({ ...prev, staff: [...prev.staff, created] }));
    showToast(`Staff member "${st.name}" created`);
  };

  const updateStaff = (id: string, patch: Partial<StaffMember>) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
    showToast("Staff permissions updated");
  };

  const deleteStaff = (id: string) => {
    setState((prev) => ({
      ...prev,
      staff: prev.staff.filter((s) => s.id !== id),
    }));
    showToast("Staff member removed");
  };

  // Website Settings
  const updateSiteSettings = (patch: Partial<WebsiteSettings>) => {
    setState((prev) => ({
      ...prev,
      siteSettings: { ...prev.siteSettings, ...patch },
    }));
    showToast("Website settings saved & synced!");
  };

  const unreadAdminCount = state.chatMessages.filter(
    (m) => m.sender === "customer" && !m.readByAdmin
  ).length;

  return (
    <StoreContext.Provider
      value={{
        categories: state.categories,
        subcategories: state.subcategories,
        products: state.products,
        orders: state.orders,
        addresses: state.addresses,
        defaultAddress,
        tickets: state.tickets,
        customers: state.customers,
        cart,
        wishlist: state.wishlist,
        searchQuery,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        reorderOrder,
        addCategory,
        updateCategory,
        deleteCategory,
        addSubcategory,
        updateSubcategory,
        deleteSubcategory,
        addProduct,
        updateProduct,
        deleteProduct,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        createTicket,
        updateTicketStatus,
        toggleCustomerActive,
        isChatOpen,
        openChat,
        closeChat,
        chatMessages: state.chatMessages,
        chatResolved: state.chatResolved,
        unreadAdminCount,
        sendCustomerMessage,
        sendAdminReply,
        markAdminChatRead,
        setChatResolvedStatus,
        inquiries: state.inquiries,
        submitInquiry,
        reviews: state.reviews,
        addReview,
        updateReview,
        deleteReview,
        staff: state.staff,
        addStaff,
        updateStaff,
        deleteStaff,
        siteSettings: state.siteSettings,
        updateSiteSettings,
        toastMessage,
        showToast,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
