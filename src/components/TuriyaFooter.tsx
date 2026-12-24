"use client";

import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, LayoutGrid, Package, ShoppingCart, User } from "lucide-react";

export type TuriyaTab = "home" | "categories" | "shop" | "orders" | "account";

export function TuriyaFooter() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeTab: TuriyaTab =
    pathname === "/categories"
      ? "categories"
      : pathname === "/shop"
      ? "shop"
      : pathname === "/orders"
      ? "orders"
      : pathname === "/account"
      ? "account"
      : "home";

  const handleSelect = (tab: TuriyaTab) => {
    const routes: Record<TuriyaTab, string> = {
      home: "/",
      categories: "/categories",
      shop: "/shop",
      orders: "/orders",
      account: "/account",
    };
    navigate(routes[tab]);
  };

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-50 w-full bg-[#050403] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgba(0,0,0,0.8)] lg:hidden"
    >
      {/* Top Metallic Gold Wave Curve */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-[16px] left-0 h-[18px] w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="turiyaFooterWave"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#8c540b" />
            <stop offset="22%" stopColor="#f5d162" />
            <stop offset="50%" stopColor="#ffe896" />
            <stop offset="78%" stopColor="#d49a24" />
            <stop offset="100%" stopColor="#8c540b" />
          </linearGradient>
        </defs>
        <path
          d="M0,10 C220,30 480,32 720,32 C960,32 1220,30 1440,10 L1440,36 L0,36 Z"
          fill="#050403"
        />
        <path
          d="M0,8 C220,28 480,30 720,30 C960,30 1220,28 1440,8 L1440,13 C1220,33 960,35 720,35 C480,35 220,33 0,13 Z"
          fill="url(#turiyaFooterWave)"
        />
      </svg>

      {/* Nav Items Row */}
      <div className="mx-auto grid h-[76px] w-full max-w-lg grid-cols-5 items-end px-1.5 pb-2">
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex flex-col items-center justify-center focus:outline-none"
        >
          <motion.div
            whileTap={{ scale: 0.92 }}
            className={`flex h-[56px] w-full max-w-[64px] flex-col items-center justify-center rounded-2xl transition-all duration-200 ${
              activeTab === "home"
                ? "bg-gradient-to-b from-[#ffe073] via-[#f2c13c] to-[#c98b16] text-[#0b0804] shadow-[0_4px_14px_rgba(242,193,60,0.35)]"
                : "text-[#eac462]"
            }`}
          >
            <Home
              className="h-5 w-5"
              strokeWidth={activeTab === "home" ? 2.2 : 1.8}
              fill={activeTab === "home" ? "currentColor" : "none"}
            />
            <span
              className={`mt-1 whitespace-nowrap text-[10px] leading-none sm:text-[11px] ${
                activeTab === "home"
                  ? "font-bold text-[#0b0804]"
                  : "font-medium text-white"
              }`}
            >
              Home
            </span>
          </motion.div>
        </button>

        {/* 2. Categories */}
        <button
          type="button"
          onClick={() => handleSelect("categories")}
          className="flex flex-col items-center justify-center focus:outline-none"
        >
          <motion.div
            whileTap={{ scale: 0.92 }}
            className={`flex h-[56px] w-full max-w-[64px] flex-col items-center justify-center rounded-2xl transition-all duration-200 ${
              activeTab === "categories"
                ? "bg-gradient-to-b from-[#ffe073] via-[#f2c13c] to-[#c98b16] text-[#0b0804] shadow-[0_4px_14px_rgba(242,193,60,0.35)]"
                : "text-[#eac462]"
            }`}
          >
            <LayoutGrid className="h-5 w-5" strokeWidth={1.8} />
            <span
              className={`mt-1 whitespace-nowrap text-[10px] leading-none sm:text-[11px] ${
                activeTab === "categories"
                  ? "font-bold text-[#0b0804]"
                  : "font-medium text-white"
              }`}
            >
              Categories
            </span>
          </motion.div>
        </button>

        {/* 3. Center Elevated Shop Now */}
        <button
          type="button"
          onClick={() => handleSelect("shop")}
          className="relative flex h-[56px] flex-col items-center justify-end pb-1.5 focus:outline-none"
        >
          <motion.div
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            className="absolute -top-[34px] flex h-[56px] w-[56px] items-center justify-center rounded-full border-2 border-[#ffe999]/70 bg-gradient-to-b from-[#ffe47e] via-[#f0bc36] to-[#c48312] text-[#0b0804] shadow-[0_6px_18px_rgba(240,188,54,0.45)]"
          >
            <ShoppingCart className="h-6 w-6" strokeWidth={2.2} />
          </motion.div>
          <span className="whitespace-nowrap text-[10px] font-semibold leading-none text-white sm:text-[11px]">
            Shop Now
          </span>
        </button>

        {/* 4. My Orders */}
        <button
          type="button"
          onClick={() => handleSelect("orders")}
          className="flex flex-col items-center justify-center focus:outline-none"
        >
          <motion.div
            whileTap={{ scale: 0.92 }}
            className={`flex h-[56px] w-full max-w-[64px] flex-col items-center justify-center rounded-2xl transition-all duration-200 ${
              activeTab === "orders"
                ? "bg-gradient-to-b from-[#ffe073] via-[#f2c13c] to-[#c98b16] text-[#0b0804] shadow-[0_4px_14px_rgba(242,193,60,0.35)]"
                : "text-[#eac462]"
            }`}
          >
            <Package className="h-5 w-5" strokeWidth={1.8} />
            <span
              className={`mt-1 whitespace-nowrap text-[10px] leading-none sm:text-[11px] ${
                activeTab === "orders"
                  ? "font-bold text-[#0b0804]"
                  : "font-medium text-white"
              }`}
            >
              My Orders
            </span>
          </motion.div>
        </button>

        {/* 5. Account */}
        <button
          type="button"
          onClick={() => handleSelect("account")}
          className="flex flex-col items-center justify-center focus:outline-none"
        >
          <motion.div
            whileTap={{ scale: 0.92 }}
            className={`flex h-[56px] w-full max-w-[64px] flex-col items-center justify-center rounded-2xl transition-all duration-200 ${
              activeTab === "account"
                ? "bg-gradient-to-b from-[#ffe073] via-[#f2c13c] to-[#c98b16] text-[#0b0804] shadow-[0_4px_14px_rgba(242,193,60,0.35)]"
                : "text-[#eac462]"
            }`}
          >
            <User className="h-5 w-5" strokeWidth={1.8} />
            <span
              className={`mt-1 whitespace-nowrap text-[10px] leading-none sm:text-[11px] ${
                activeTab === "account"
                  ? "font-bold text-[#0b0804]"
                  : "font-medium text-white"
              }`}
            >
              Account
            </span>
          </motion.div>
        </button>
      </div>
    </nav>
  );
}
