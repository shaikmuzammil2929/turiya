"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Bell, Menu, MessageSquare, Search, ShoppingCart, X } from "lucide-react";
import { useStore } from "../context/StoreContext";

interface TuriyaHeaderProps {
  showBack?: boolean;
  showTagline?: boolean;
}

export function TuriyaHeader({
  showBack = false,
}: TuriyaHeaderProps) {
  const { cartCount, showToast, openChat, siteSettings } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          height: scrolled ? 68 : 78,
          backgroundColor: scrolled
            ? "rgba(5, 4, 3, 0.96)"
            : "rgba(5, 4, 3, 1)",
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 26,
          mass: 0.8,
        }}
        className={`fixed inset-x-0 top-0 z-50 w-full backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_rgba(0,0,0,0.65)]" : ""
        }`}
      >
        {/* Main Header Row */}
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-3.5 sm:px-6">
          {/* Left: Hamburger/Back + Turiya Logo & "Crafted for Generations" */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {showBack && !isHome ? (
              <motion.button
                whileTap={{ scale: 0.88 }}
                transition={{ type: "spring", stiffness: 450, damping: 20 }}
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="flex h-10 w-10 shrink-0 items-center justify-start text-[#eac462] hover:opacity-90"
              >
                <ArrowLeft className="h-7 w-7" strokeWidth={1.8} />
              </motion.button>
            ) : (
              <motion.button
                whileTap={{ scale: 0.88 }}
                transition={{ type: "spring", stiffness: 450, damping: 20 }}
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 shrink-0 items-center justify-start text-[#eac462] hover:opacity-90"
              >
                <Menu className="h-7 w-7" strokeWidth={1.8} />
              </motion.button>
            )}

            {/* Logo beside Left + Crafted for Generations below */}
            <motion.div
              animate={{ scale: scrolled ? 0.92 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="flex flex-col items-start justify-center"
            >
              <Link to="/" className="flex flex-col items-start">
                <img
                  src={siteSettings.logo || "/turiya-logo.png"}
                  alt="Turiya"
                  className="h-10 w-auto object-contain select-none sm:h-11"
                />
                <span className="-mt-0.5 font-serif-luxury text-[10px] italic tracking-wide text-[#e8d5b0] sm:text-[11px]">
                  {siteSettings.tagline || "Crafted for Generations"}
                </span>
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-4 pl-6 text-sm font-medium whitespace-nowrap text-[#e9dcc4] lg:flex">
              {[
                { label: "Home", to: "/" },
                { label: "Categories", to: "/categories" },
                { label: "Shop Now", to: "/shop" },
                { label: "My Orders", to: "/orders" },
                { label: "My Addresses", to: "/addresses" },
                { label: "Support", to: "/support" },
                { label: "Account", to: "/account" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`transition hover:text-[#f8d86b] ${
                    pathname === link.to ? "text-[#f8d86b]" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Search, Bell, Cart */}
          <div className="flex items-center gap-3.5 sm:gap-5">
            <motion.button
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 450, damping: 20 }}
              onClick={() => navigate("/shop")}
              aria-label="Search"
              className="text-[#eac462] hover:opacity-90"
            >
              <Search className="h-6 w-6" strokeWidth={1.8} />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 450, damping: 20 }}
              onClick={() =>
                showToast("New festive offer: 15% OFF on Handloom Sarees!")
              }
              aria-label="Notifications"
              className="relative text-[#eac462] hover:opacity-90"
            >
              <Bell className="h-6 w-6" strokeWidth={1.8} />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#ef4444] ring-2 ring-[#050403]" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.88 }}
              transition={{ type: "spring", stiffness: 450, damping: 20 }}
              onClick={() => navigate("/cart")}
              aria-label="Cart"
              className="relative text-[#eac462] hover:opacity-90"
            >
              <ShoppingCart className="h-6 w-6" strokeWidth={1.8} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ef4444] px-1 text-[11px] font-bold leading-none text-white ring-2 ring-[#050403]"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Bottom Metallic Gold Wave Curve */}
        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-[11px] left-0 h-[20px] w-full sm:-bottom-[14px] sm:h-[26px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="turiyaGoldWave"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#9d6412" />
              <stop offset="18%" stopColor="#f9de7a" />
              <stop offset="38%" stopColor="#d49a24" />
              <stop offset="62%" stopColor="#ffe589" />
              <stop offset="84%" stopColor="#c98e1e" />
              <stop offset="100%" stopColor="#8c540b" />
            </linearGradient>
          </defs>
          <path
            d="M0,34 C190,6 370,8 590,26 C810,44 1030,4 1240,14 C1340,19 1400,28 1440,34 L1440,42 C1400,36 1340,27 1240,22 C1030,12 810,52 590,34 C370,16 190,14 0,42 Z"
            fill="url(#turiyaGoldWave)"
          />
        </svg>
      </motion.header>

      {/* Slide-out Navigation Drawer (Portal + Body Scroll Lock for stiff, overlap-free mobile UX) */}
      {drawerOpen &&
        createPortal(
          <div className="fixed inset-0 z-[120] flex overflow-hidden overscroll-none">
            <div
              className="fixed inset-0 bg-black/75"
              onClick={() => setDrawerOpen(false)}
            />
            <aside className="relative z-10 flex h-dvh w-72 max-w-[82vw] flex-col justify-between overflow-y-auto overscroll-contain border-r border-[#e6b34c]/30 bg-[#0e0803] p-5 shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-[#e6b34c]/20 pb-4">
                  <div className="flex flex-col items-start">
                    <img
                      src="/turiya-logo.png"
                      alt="Turiya"
                      className="h-9 w-auto"
                    />
                    <span className="-mt-0.5 font-serif-luxury text-[10px] italic text-[#e8d5b0]">
                      Crafted for Generations
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                    className="rounded-full p-1.5 text-[#f3c861] hover:bg-[#f3c861]/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="mt-5 flex flex-col gap-1.5">
                  {[
                    { label: "Home", to: "/" },
                    { label: "Categories", to: "/categories" },
                    { label: "Shop Now", to: "/shop" },
                    { label: "My Orders", to: "/orders" },
                    { label: "My Addresses", to: "/addresses" },
                    { label: "Support", to: "/support" },
                    { label: "My Cart", to: "/cart" },
                    { label: "Account", to: "/account" },
                    { label: "Our Heritage Story", to: "/story" },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setDrawerOpen(false)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        pathname === item.to
                          ? "gold-pill-gradient text-[#1a1005]"
                          : "text-[#f5ebd6] hover:bg-[#e6b34c]/10 hover:text-[#f3c861]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="mt-4 rounded-xl border border-[#e6b34c]/25 bg-[#1b1108] p-4 text-xs text-[#d6c6aa]">
                <p className="font-semibold text-[#f3c861]">Need Assistance?</p>
                <p className="mt-1">Connect live with Turiya Support</p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openChat();
                  }}
                  className="gold-pill-gradient mt-2.5 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a1005]"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> Chat Now
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}
