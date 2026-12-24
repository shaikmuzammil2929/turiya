import { Link, useLocation } from "react-router-dom";
import { Home, LayoutGrid, Package, ShoppingCart, User } from "lucide-react";

export function BottomNav() {
  const { pathname } = useLocation();

  const isHome = pathname === "/";
  const isCategories = pathname === "/categories";
  const isShop = pathname === "/shop";
  const isOrders = pathname === "/orders";
  const isAccount = pathname === "/account";

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6b34c]/35 bg-[#090502]/98 backdrop-blur-md lg:hidden"
    >
      {/* Subtle gold horizon glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#f8d778] to-transparent opacity-80" />

      <div className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-1.5 pb-2">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 transition ${
            isHome
              ? "gold-pill-gradient text-[#1a1005] shadow-md"
              : "text-[#f3c861]"
          }`}
        >
          <Home className="h-5 w-5 stroke-[2.2]" />
          <span className="mt-0.5 text-[11px] font-semibold">Home</span>
        </Link>

        {/* Categories */}
        <Link
          to="/categories"
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 transition ${
            isCategories
              ? "gold-pill-gradient text-[#1a1005] shadow-md"
              : "text-[#f3c861]"
          }`}
        >
          <LayoutGrid className="h-5 w-5 stroke-[2.2]" />
          <span className="mt-0.5 text-[11px] font-semibold">Categories</span>
        </Link>

        {/* Center Raised Shop Now */}
        <Link
          to="/shop"
          className="-mt-6 flex flex-col items-center justify-center"
        >
          <div
            className={`flex h-13 w-13 items-center justify-center rounded-full border-2 shadow-lg transition ${
              isShop
                ? "border-[#fff2b2] gold-pill-gradient scale-105 text-[#1a1005]"
                : "border-[#f9df86] gold-pill-gradient text-[#1a1005]"
            }`}
          >
            <ShoppingCart className="h-6 w-6 stroke-[2.3]" />
          </div>
          <span
            className={`mt-1 text-[11px] font-semibold ${
              isShop ? "text-[#f9df86]" : "text-[#e9dcc4]"
            }`}
          >
            Shop Now
          </span>
        </Link>

        {/* My Orders */}
        <Link
          to="/orders"
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 transition ${
            isOrders
              ? "gold-pill-gradient text-[#1a1005] shadow-md"
              : "text-[#f3c861]"
          }`}
        >
          <Package className="h-5 w-5 stroke-[2.2]" />
          <span className="mt-0.5 text-[11px] font-semibold">My Orders</span>
        </Link>

        {/* Account */}
        <Link
          to="/account"
          className={`flex flex-col items-center justify-center rounded-xl py-1.5 transition ${
            isAccount
              ? "gold-pill-gradient text-[#1a1005] shadow-md"
              : "text-[#f3c861]"
          }`}
        >
          <User className="h-5 w-5 stroke-[2.2]" />
          <span className="mt-0.5 text-[11px] font-semibold">Account</span>
        </Link>
      </div>
    </nav>
  );
}
