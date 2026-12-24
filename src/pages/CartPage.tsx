import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function CartPage() {
  const {
    cart,
    cartTotal,
    updateCartQty,
    removeFromCart,
    placeOrder,
    clearCart,
  } = useStore();
  const navigate = useNavigate();

  const deliveryFee = cartTotal >= 499 || cartTotal === 0 ? 0 : 49;
  const grandTotal = cartTotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    placeOrder(cart);
    clearCart();
    navigate("/orders");
  };

  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-6 text-[#faf6ed] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <ShoppingBag className="h-6 w-6 text-[#f3c861]" />
          <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
            Your Cart
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-3xl border border-[#e6b34c]/30 bg-[#160e06] p-10 text-center shadow-xl">
            <p className="font-serif-luxury text-xl text-[#f3c861]">
              Your Turiya cart is empty
            </p>
            <p className="mt-2 text-sm text-[#d9ccb4]">
              Explore authentic Etikoppaka crafts, pure groceries, and handloom
              clothing.
            </p>
            <Link
              to="/shop"
              className="gold-pill-gradient mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#1a1005]"
            >
              Start Shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="turiya-card-cream flex items-center gap-3.5 rounded-2xl border border-[#e6b34c]/45 p-3.5 text-[#1a1005] shadow"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white p-1"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                  <div className="flex-1">
                    <Link
                      to={`/product/${product.id}`}
                      className="text-sm font-bold text-[#1a1005] hover:text-[#9e6d1c]"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-base font-extrabold text-[#b84a14]">
                      ₹{(product.price * quantity).toLocaleString("en-IN")}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-[#d4c2a3] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(product.id, quantity - 1)
                          }
                          className="p-1.5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(product.id, quantity + 1)
                          }
                          className="p-1.5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-rose-600 hover:text-rose-800"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#e6b34c]/40 bg-[#160e06] p-6 shadow-xl">
                <h2 className="font-serif-luxury text-xl font-bold text-[#f9e28c]">
                  Order Summary
                </h2>
                <div className="mt-4 space-y-2.5 text-sm text-[#e9dcc4]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="text-emerald-400">
                      {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#e6b34c]/25 pt-3 text-base font-bold text-white">
                    <span>Total</span>
                    <span className="text-[#f3c861]">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="gold-pill-gradient mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold text-[#1a1005] shadow-lg transition active:scale-95"
                >
                  Place Order <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
