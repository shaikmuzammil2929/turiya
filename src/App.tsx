import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { StoreProvider, useStore } from "./context/StoreContext";
import { TuriyaSplashWeb } from "./components/TuriyaSplashWeb";
import { TuriyaHeader } from "./components/TuriyaHeader";
import { TuriyaFooter } from "./components/TuriyaFooter";
import { Footer } from "./components/Footer";
import { SupportChatModal } from "./components/SupportChatModal";
import { FloatingCartWidget } from "./components/FloatingCartWidget";
import { HomePage } from "./pages/HomePage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { ShopPage } from "./pages/ShopPage";
import { OrdersPage } from "./pages/OrdersPage";
import { AccountPage } from "./pages/AccountPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { StoryPage } from "./pages/StoryPage";
import { PolicyPage } from "./pages/PolicyPage";
import { AdminPage } from "./pages/AdminPage";
import { MyAddressesPage } from "./pages/MyAddressesPage";
import { SupportPage } from "./pages/SupportPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;
  return (
    <div className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#e6b34c] bg-[#1a1005]/95 px-5 py-2.5 text-xs font-bold text-[#f9e28c] shadow-2xl backdrop-blur-md sm:text-sm">
      {toastMessage}
    </div>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/staff");

  if (isAdmin) {
    return (
      <>
        <ScrollToTop />
        <ToastBanner />
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/staff" element={<AdminPage />} />
        </Routes>
      </>
    );
  }

  const isProductDetail = pathname.startsWith("/product/");
  const showBack =
    pathname === "/categories" ||
    pathname === "/shop" ||
    isProductDetail ||
    pathname === "/cart" ||
    pathname === "/checkout" ||
    pathname === "/addresses" ||
    pathname === "/support" ||
    pathname === "/story" ||
    pathname.startsWith("/policy");

  return (
    <div className="flex min-h-dvh w-full flex-col overflow-x-clip bg-[#050403]">
      <ScrollToTop />
      <TuriyaHeader showBack={showBack} showTagline={isProductDetail} />
      <ToastBanner />

      <main className="w-full flex-1 pt-[88px] sm:pt-[96px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/addresses" element={<MyAddressesPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/policy/:type" element={<PolicyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/staff" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
      <FloatingCartWidget />
      <SupportChatModal />
      <TuriyaFooter />
    </div>
  );
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <StoreProvider>
      <BrowserRouter>
        {showSplash ? (
          <TuriyaSplashWeb onFinish={() => setShowSplash(false)} />
        ) : (
          <AppShell />
        )}
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
