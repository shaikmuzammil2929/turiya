import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

export function FloatingCartWidget() {
  const {
    cart,
    cartCount,
    cartTotal,
    updateCartQty,
    removeFromCart,
  } = useStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Hide on cart, checkout, and admin pages
  if (
    cartCount === 0 ||
    pathname === "/cart" ||
    pathname === "/checkout" ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  const isProductDetail = pathname.startsWith("/product/");

  return (
    <>
      {/* Floating / Hanging Cart Pill Icon */}
      <motion.button
        key={cartCount}
        initial={{ scale: 0.85, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 420, damping: 20 }}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="View added cart products"
        className={`fixed right-3.5 z-40 flex items-center gap-2.5 rounded-full border-2 border-[#fff2b2] bg-gradient-to-r from-[#ffe27a] via-[#f0bc36] to-[#c78614] py-2 pl-2.5 pr-3.5 text-[#1a0d04] shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition hover:brightness-105 lg:bottom-6 lg:right-6 ${
          isProductDetail ? "bottom-36" : "bottom-24"
        }`}
      >
        {/* Mini Stacked Thumbnails of Added Products */}
        <div className="flex -space-x-2">
          {cart.slice(0, 3).map(({ product }) => (
            <img
              key={product.id}
              src={product.image}
              alt={product.shortName}
              className="h-8 w-8 rounded-full border-2 border-[#1a0d04] bg-white object-contain p-0.5"
            />
          ))}
        </div>

        <div className="flex flex-col items-start text-left leading-none">
          <span className="flex items-center gap-1 text-xs font-extrabold">
            <ShoppingCart className="h-3.5 w-3.5 stroke-[2.5]" />
            {cartCount} {cartCount === 1 ? "Item" : "Items"}
          </span>
          <span className="mt-0.5 text-[11px] font-bold text-[#3d2105]">
            ₹{cartTotal.toLocaleString("en-IN")}
          </span>
        </div>
      </motion.button>

      {/* Selected Products Cart Drawer / Modal */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="flex max-h-[82dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-[#e6b34c]/50 bg-[#120b05] text-[#faf6ed] shadow-2xl sm:rounded-3xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#e6b34c]/25 bg-[#090502] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="gold-pill-gradient flex h-9 w-9 items-center justify-center rounded-full text-[#1a1005]">
                    <ShoppingBag className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-lg font-bold text-[#f9e28c]">
                      Your Selected Products ({cartCount})
                    </h3>
                    <p className="text-[11px] text-[#d9ccb4]">
                      Subtotal: ₹{cartTotal.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close cart preview"
                  className="rounded-full p-1.5 text-[#f3c861] hover:bg-[#e6b34c]/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Added Products List */}
              <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="turiya-card-cream flex items-center gap-3 rounded-2xl border border-[#e6b34c]/40 p-3 text-[#1a1005] shadow"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setOpen(false)}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#e6d7bd] bg-white p-1"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => setOpen(false)}
                        className="line-clamp-1 text-xs font-bold text-[#1a1005] hover:text-[#8a5d19] sm:text-sm"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-sm font-extrabold text-[#b84a14]">
                        ₹{(product.price * quantity).toLocaleString("en-IN")}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-[#d4c2a3] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(product.id, quantity - 1)
                            }
                            className="p-1"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(product.id, quantity + 1)
                            }
                            className="p-1"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label="Remove item"
                          className="p-1 text-rose-600 hover:text-rose-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex gap-2.5 border-t border-[#e6b34c]/25 bg-[#090502] p-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/cart");
                  }}
                  className="flex-1 rounded-full border border-[#e6b34c] py-2.5 text-xs font-bold text-[#f3c861]"
                >
                  View Full Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/checkout");
                  }}
                  className="gold-pill-gradient inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-[#1a1005] shadow"
                >
                  Checkout <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
