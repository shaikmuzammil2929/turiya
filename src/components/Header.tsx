import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Bell, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../data/turiyaData";

interface HeaderProps {
  showBack?: boolean;
  showTagline?: boolean;
}

export function Header({ showBack = false, showTagline = false }: HeaderProps) {
  const { cartCount, showToast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = location.pathname === "/";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-[#090502] transform-gpu will-change-transform shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 pt-2 pb-1 sm:px-6">
          {/* Left: Menu or Back */}
          <div className="flex items-center gap-2">
            {showBack && !isHome ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#f3c861] transition hover:bg-[#f3c861]/10 active:scale-95"
              >
                <ArrowLeft className="h-6 w-6 stroke-[2.2]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#f3c861] transition hover:bg-[#f3c861]/10 active:scale-95"
              >
                <Menu className="h-6 w-6 stroke-[2.2]" />
              </button>
            )}

            {/* Desktop Nav Links */}
            <nav className="hidden items-center gap-5 pl-4 text-sm font-medium text-[#e9dcc4] lg:flex">
              <Link
                to="/"
                className={`transition hover:text-[#f3c861] ${
                  location.pathname === "/" ? "text-[#f3c861]" : ""
                }`}
              >
                Home
              </Link>
              <Link
                to="/categories"
                className={`transition hover:text-[#f3c861] ${
                  location.pathname === "/categories" ? "text-[#f3c861]" : ""
                }`}
              >
                Categories
              </Link>
              <Link
                to="/shop"
                className={`transition hover:text-[#f3c861] ${
                  location.pathname === "/shop" ? "text-[#f3c861]" : ""
                }`}
              >
                Shop Now
              </Link>
              <Link
                to="/orders"
                className={`transition hover:text-[#f3c861] ${
                  location.pathname === "/orders" ? "text-[#f3c861]" : ""
                }`}
              >
                My Orders
              </Link>
              <Link
                to="/account"
                className={`transition hover:text-[#f3c861] ${
                  location.pathname === "/account" ? "text-[#f3c861]" : ""
                }`}
              >
                Account
              </Link>
            </nav>
          </div>

          {/* Center: Turiya Gold Logo */}
          <Link
            to="/"
            className="flex flex-col items-center justify-center focus:outline-none"
          >
            <img
              src="/turiya-logo.png"
              alt="Turiya"
              className="h-11 w-auto object-contain sm:h-13"
            />
            {showTagline && (
              <span className="mt-0.5 font-serif-luxury text-[11px] italic tracking-wide text-[#e8d5b0]">
                Crafted for Generations.
              </span>
            )}
          </Link>

          {/* Right: Search, Bell, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate("/shop")}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#f3c861] transition hover:bg-[#f3c861]/10 active:scale-95"
            >
              <Search className="h-5 w-5 stroke-[2.2]" />
            </button>

            <button
              type="button"
              onClick={() =>
                showToast("New festive offer: 15% OFF on Handloom Sarees!")
              }
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#f3c861] transition hover:bg-[#f3c861]/10 active:scale-95"
            >
              <Bell className="h-5 w-5 stroke-[2.2]" />
              <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-600 ring-2 ring-[#090502]" />
            </button>

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#f3c861] transition hover:bg-[#f3c861]/10 active:scale-95"
            >
              <ShoppingCart className="h-5 w-5 stroke-[2.2]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white ring-2 ring-[#090502]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Sweeping Gold Wave Border (matching image copy 24.png) */}
        <div className="relative h-4 w-full overflow-hidden bg-[#090502]">
          <svg
            viewBox="0 0 1440 32"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="turiyaWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9d6d1b" />
                <stop offset="22%" stopColor="#fbe38e" />
                <stop offset="50%" stopColor="#e6b34c" />
                <stop offset="78%" stopColor="#fbe38e" />
                <stop offset="100%" stopColor="#9d6d1b" />
              </linearGradient>
            </defs>
            <path
              d="M0,26 C240,2 480,6 720,18 C960,30 1200,4 1440,14 L1440,21 C1200,11 960,35 720,23 C480,11 240,7 0,31 Z"
              fill="url(#turiyaWave)"
            />
          </svg>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 flex-col justify-between border-r border-[#e6b34c]/30 bg-[#120b05] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#e6b34c]/20 pb-4">
                <img
                  src="/turiya-logo.png"
                  alt="Turiya"
                  className="h-10 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full p-1.5 text-[#f3c861] hover:bg-[#f3c861]/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-2">
                {[
                  { label: "Home", to: "/" },
                  { label: "Categories", to: "/categories" },
                  { label: "Shop Now", to: "/shop" },
                  { label: "My Orders", to: "/orders" },
                  { label: "My Cart", to: "/cart" },
                  { label: "Account", to: "/account" },
                  { label: "Our Heritage Story", to: "/story" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      location.pathname === item.to
                        ? "gold-pill-gradient text-[#1a1005]"
                        : "text-[#f5ebd6] hover:bg-[#e6b34c]/10 hover:text-[#f3c861]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="rounded-xl border border-[#e6b34c]/25 bg-[#1b1108] p-4 text-xs text-[#d6c6aa]">
              <p className="font-semibold text-[#f3c861]">Need Assistance?</p>
              <p className="mt-1">WhatsApp: {WHATSAPP_DISPLAY}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-semibold text-[#25D366] underline"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
