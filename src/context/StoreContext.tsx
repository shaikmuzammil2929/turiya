import React, { createContext, useContext, useState } from "react";
import { INITIAL_ORDERS, OrderItem, Product, PRODUCTS } from "../data/turiyaData";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  sender: "customer" | "admin";
  text: string;
  timestamp: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  message: string;
  submittedAt: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  placeOrder: (items: CartItem[]) => string;
  cancelOrder: (orderId: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  cartCount: number;
  cartTotal: number;
  // In-app live support chat & admin panel state
  isChatOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  chatMessages: ChatMessage[];
  sendCustomerMessage: (text: string) => void;
  sendAdminReply: (text: string) => void;
  inquiries: InquiryRecord[];
  submitInquiry: (name: string, phone: string, message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function nowTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[1], quantity: 1 },
    { product: PRODUCTS[2], quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<string[]>([
    "etikoppaka-ganesha",
    "traditional-cotton-saree",
  ]);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      sender: "admin",
      text: "Namaste! Welcome to Turiya Concierge. How can we assist you today?",
      timestamp: "Just now",
    },
  ]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const openChat = () => setIsChatOpen(true);
  const closeChat = () => setIsChatOpen(false);

  const sendCustomerMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msg: ChatMessage = {
      id: `cust-${Date.now()}`,
      sender: "customer",
      text: trimmed,
      timestamp: nowTime(),
    };
    setChatMessages((prev) => [...prev, msg]);
    showToast("Message sent to Turiya Admin Panel");
  };

  const sendAdminReply = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msg: ChatMessage = {
      id: `admin-${Date.now()}`,
      sender: "admin",
      text: trimmed,
      timestamp: nowTime(),
    };
    setChatMessages((prev) => [...prev, msg]);
  };

  const submitInquiry = (name: string, phone: string, message: string) => {
    const rec: InquiryRecord = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      phone,
      message,
      submittedAt: nowTime(),
    };
    setInquiries((prev) => [rec, ...prev]);
    showToast("Inquiry submitted to Turiya Admin Panel!");
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Added "${product.shortName}" to Cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const placeOrder = (items: CartItem[]) => {
    const newId = `#TY${Math.floor(12600 + Math.random() * 900)}`;
    const today = "24 Dec 2026";
    const created: OrderItem[] = items.map((item, idx) => ({
      id: idx === 0 ? newId : `${newId}-${idx + 1}`,
      productId: item.product.id,
      productName: item.product.name,
      image: item.product.image,
      qty: item.quantity,
      price: item.product.price * item.quantity,
      placedOn: today,
      status: "Processing",
      category: item.product.category,
    }));
    setOrders((prev) => [...created, ...prev]);
    showToast(`Order ${newId} placed successfully!`);
    return newId;
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "Returns" } : o))
    );
    showToast(`Order ${orderId} cancelled`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        searchQuery,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        placeOrder,
        cancelOrder,
        toastMessage,
        showToast,
        cartCount,
        cartTotal,
        isChatOpen,
        openChat,
        closeChat,
        chatMessages,
        sendCustomerMessage,
        sendAdminReply,
        inquiries,
        submitInquiry,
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
