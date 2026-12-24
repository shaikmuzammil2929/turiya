import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  FileText,
  Gift,
  Heart,
  Leaf,
  Minus,
  Plus,
  Ruler,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Sprout,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { PRODUCTS } from "../data/turiyaData";
import { useStore } from "../context/StoreContext";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const gallery = product.gallery.length ? product.gallery : [product.image];

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>("desc");

  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
  const liked = wishlist.includes(product.id);

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate("/checkout");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.subtitle,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      showToast("Product link copied to clipboard!");
    }
  };

  const trustIcons = [Leaf, ShieldCheck, Sprout, Gift];

  return (
    <div className="min-h-screen bg-[#faf6ed] pb-28 text-[#1a1005] lg:pb-12">
      <div className="mx-auto max-w-6xl px-3.5 pt-4 sm:px-6 sm:pt-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Vertical Thumbnails + Grand Main Showcase (matching image copy 5.png) */}
          <div className="lg:col-span-6">
            <div className="flex gap-3">
              {/* Vertical Thumbnails */}
              <div className="flex w-16 shrink-0 flex-col gap-2.5 sm:w-20">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    className={`aspect-square overflow-hidden rounded-xl border-2 bg-white p-1 transition ${
                      activeImg === idx
                        ? "border-[#c98d28] shadow-md ring-2 ring-[#e6b34c]/40"
                        : "border-[#e6d7bd] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#e6b34c]/40 bg-white shadow-xl">
                <div className="aspect-[4/4] w-full sm:aspect-[5/4]">
                  <img
                    src={gallery[activeImg] || product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-3"
                  />
                </div>

                {/* Heart & Share */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to wishlist"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1a1005] shadow-md transition hover:scale-105"
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        liked ? "fill-red-600 text-red-600" : ""
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share product"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1a1005] shadow-md transition hover:scale-105"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>

                {/* Counter Pill */}
                <span className="absolute right-3 bottom-3 rounded-full bg-[#1a1005]/80 px-3 py-1 text-xs font-bold text-[#f9e28c]">
                  {activeImg + 1} / {gallery.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Details, Pricing, Trust Badges & Accordions */}
          <div className="lg:col-span-6">
            <h1 className="font-serif-luxury text-2xl font-bold leading-snug text-[#1a1005] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-[#5c4318]">{product.subtitle}</p>

            {/* Rating & Stock */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-0.5 text-[#e69b12]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#1a1005]">
                {product.rating}{" "}
                <span className="font-normal text-[#6e5c42]">
                  ({product.reviewsCount} Reviews)
                </span>
              </span>
              <span className="text-[#d6c6aa]">|</span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> In Stock
              </span>
            </div>

            {/* Price + Qty Stepper */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#e6d7bd] py-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold text-[#b84a14]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-lg text-[#7d7061] line-through">
                  ₹{product.mrp.toLocaleString("en-IN")}
                </span>
                {discountPct > 0 && (
                  <span className="rounded-lg bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                    {discountPct}% OFF
                  </span>
                )}
              </div>

              <div className="flex items-center rounded-xl border border-[#d4c2a3] bg-white shadow-xs">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-[#1a1005] hover:bg-[#faf6ed]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-9 text-center text-sm font-bold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-[#1a1005] hover:bg-[#faf6ed]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 4 Trust Badges */}
            <div className="mt-5 grid grid-cols-4 gap-2 rounded-2xl border border-[#e6d7bd] bg-white p-3 text-center shadow-xs">
              {product.highlights.map((label, idx) => {
                const Icon = trustIcons[idx % trustIcons.length];
                return (
                  <div
                    key={label}
                    className="flex flex-col items-center justify-center gap-1.5 px-1"
                  >
                    <Icon className="h-6 w-6 text-[#8a5d19]" />
                    <span className="text-[11px] font-medium leading-tight text-[#3f2c12]">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Accordions */}
            <div className="mt-5 space-y-2.5">
              {[
                {
                  key: "desc",
                  title: "Product Description",
                  icon: FileText,
                  body: product.description,
                },
                {
                  key: "dims",
                  title: "Dimensions & Material",
                  icon: Ruler,
                  body: product.dimensionsMaterial,
                },
                {
                  key: "deliv",
                  title: "Delivery & Returns",
                  icon: Truck,
                  body: product.deliveryReturns,
                },
              ].map((sec) => {
                const Icon = sec.icon;
                const isOpen = openSection === sec.key;
                return (
                  <div
                    key={sec.key}
                    className="overflow-hidden rounded-xl border border-[#e6d7bd] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSection(isOpen ? null : sec.key)
                      }
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-bold text-[#1a1005]">
                        <Icon className="h-4 w-4 text-[#8a5d19]" />
                        {sec.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#5c4318] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#f0e6d2] px-4 py-3 text-sm leading-relaxed text-[#4f381b]">
                        {sec.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Action Buttons */}
            <div className="mt-6 hidden gap-4 lg:flex">
              <button
                type="button"
                onClick={() => addToCart(product, qty)}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#b88224] bg-white py-3.5 text-sm font-bold text-[#1a1005] shadow transition hover:bg-[#faf6ed] active:scale-95"
              >
                <ShoppingCart className="h-5 w-5" /> Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#57340d] to-[#2e1a05] py-3.5 text-sm font-bold text-[#f9e28c] shadow-lg transition hover:brightness-110 active:scale-95"
              >
                <Zap className="h-5 w-5 fill-[#f3c861] text-[#f3c861]" /> Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA Bar (matching image copy 5.png) */}
      <div className="fixed inset-x-0 bottom-[74px] z-30 border-t border-[#e6d7bd] bg-[#faf6ed]/95 px-3.5 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md gap-3">
          <button
            type="button"
            onClick={() => addToCart(product, qty)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#b88224] bg-white py-3 text-sm font-bold text-[#1a1005] shadow active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" /> Add to Cart
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#57340d] to-[#2e1a05] py-3 text-sm font-bold text-[#f9e28c] shadow-lg active:scale-95"
          >
            <Zap className="h-4 w-4 fill-[#f3c861] text-[#f3c861]" /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
