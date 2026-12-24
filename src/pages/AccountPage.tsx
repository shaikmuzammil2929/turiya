import { Link } from "react-router-dom";
import {
  Camera,
  ChevronRight,
  Coins,
  CreditCard,
  Edit3,
  Headphones,
  Heart,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Star,
  Ticket,
  User,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
import { WHATSAPP_NUMBER } from "../data/turiyaData";

export function AccountPage() {
  const { orders, wishlist, showToast } = useStore();

  const menuItems = [
    {
      icon: User,
      title: "My Profile",
      subtitle: "View and update your personal details",
      action: () => showToast("Profile details are up to date."),
    },
    {
      icon: MapPin,
      title: "Saved Addresses",
      subtitle: "Manage your delivery addresses",
      action: () => showToast("Default address: Jubilee Hills, Hyderabad"),
    },
    {
      icon: CreditCard,
      title: "Payment Methods",
      subtitle: "UPI, Cards, Net Banking & More",
      action: () => showToast("UPI & Cards enabled for instant checkout"),
    },
    {
      icon: Ticket,
      title: "My Coupons",
      subtitle: "View available offers and discounts",
      action: () => showToast("Active code: TURIYA10 for 10% OFF!"),
    },
    {
      icon: Heart,
      title: "Wishlist",
      subtitle: "Your saved favorite products",
      to: "/shop",
    },
    {
      icon: Star,
      title: "My Reviews & Ratings",
      subtitle: "View and manage your product reviews",
      to: "/",
    },
    {
      icon: Headphones,
      title: "Help & Support",
      subtitle: "Get help, track issues or raise a request",
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-5 text-[#faf6ed] sm:px-6 sm:py-8">
      <div className="mx-auto max-w-3xl">
        {/* Profile Header (Grand Luxury Look) */}
        <div className="relative overflow-hidden rounded-3xl border border-[#e6b34c]/45 bg-gradient-to-br from-[#1f1409] via-[#140c05] to-[#0c0703] p-5 shadow-[0_12px_36px_rgba(0,0,0,0.6)] sm:p-6">
          <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#e6b34c]/10 blur-2xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="rounded-full bg-gradient-to-tr from-[#9d6412] via-[#f9de7a] to-[#c98e1e] p-[3px] shadow-[0_0_22px_rgba(230,179,76,0.45)]">
                  <img
                    src="/images/avatar-priya.png"
                    alt="Priya Reddy"
                    className="h-20 w-20 rounded-full border-2 border-[#120b05] object-cover sm:h-22 sm:w-22"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => showToast("Avatar photo updated")}
                  aria-label="Update profile photo"
                  className="gold-pill-gradient absolute -right-0.5 -bottom-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#120b05] text-[#1a1005] shadow-md transition hover:scale-110"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>

              <div>
                <span className="inline-block rounded-full border border-[#e6b34c]/40 bg-[#e6b34c]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3c861]">
                  Gold Member
                </span>
                <h1 className="mt-1 font-serif-luxury text-xl font-bold text-white sm:text-2xl">
                  Priya Reddy
                </h1>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#e9dcc4] sm:text-sm">
                  <Phone className="h-3.5 w-3.5 text-[#f3c861]" /> +91 98765 43210
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#e9dcc4] sm:text-sm">
                  <Mail className="h-3.5 w-3.5 text-[#f3c861]" />{" "}
                  priya.reddy@gmail.com
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => showToast("Edit profile mode")}
              className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a1005] shadow-md transition hover:brightness-105 active:scale-95"
            >
              <Edit3 className="h-3.5 w-3.5" /> Edit Profile
            </button>
          </div>
        </div>

        {/* 4-Stat Summary Bar */}
        <div className="mt-4 grid grid-cols-4 divide-x divide-[#e6b34c]/25 rounded-2xl border border-[#e6b34c]/35 bg-[#160e06] py-3.5 text-center shadow-lg">
          <Link to="/orders" className="px-1 transition hover:opacity-80">
            <Package className="mx-auto h-5 w-5 text-[#f3c861]" />
            <p className="mt-1 text-[11px] text-[#d9ccb4]">My Orders</p>
            <p className="text-sm font-bold text-white">{orders.length}</p>
          </Link>
          <Link to="/shop" className="px-1 transition hover:opacity-80">
            <Heart className="mx-auto h-5 w-5 text-[#f3c861]" />
            <p className="mt-1 text-[11px] text-[#d9ccb4]">Wishlist</p>
            <p className="text-sm font-bold text-white">{wishlist.length}</p>
          </Link>
          <div className="px-1">
            <Ticket className="mx-auto h-5 w-5 text-[#f3c861]" />
            <p className="mt-1 text-[11px] text-[#d9ccb4]">My Coupons</p>
            <p className="text-sm font-bold text-white">3</p>
          </div>
          <div className="px-1">
            <Coins className="mx-auto h-5 w-5 text-[#f3c861]" />
            <p className="mt-1 text-[11px] text-[#d9ccb4]">My Rewards</p>
            <p className="text-sm font-bold text-white">250 Pts</p>
          </div>
        </div>

        {/* Menu List */}
        <div className="mt-5 space-y-2.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="turiya-card-cream flex items-center justify-between rounded-2xl border border-[#e6b34c]/40 px-4 py-3.5 text-[#1a1005] shadow transition hover:brightness-[0.98]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5dfab] text-[#7a4f10]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1005]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#6e5c42]">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-[#8a5d19]" />
              </div>
            );

            if (item.to) {
              return (
                <Link key={item.title} to={item.to} className="block">
                  {inner}
                </Link>
              );
            }
            if (item.href) {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              );
            }
            return (
              <button
                key={item.title}
                type="button"
                onClick={item.action}
                className="block w-full text-left"
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => showToast("You are signed in as Priya Reddy.")}
            className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border border-[#e6b34c]/60 bg-[#160e06] py-3.5 text-sm font-bold text-white shadow-lg transition hover:border-red-500 hover:text-red-400"
          >
            <LogOut className="h-4 w-4 text-red-500" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
