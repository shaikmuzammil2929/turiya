import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Maharashtra",
  "Kerala",
  "Delhi",
  "Gujarat",
  "West Bengal",
  "Uttar Pradesh",
];

export function CheckoutPage() {
  const { cart, cartTotal, placeOrder, clearCart, showToast } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("priya.reddy@okicici");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const deliveryFee = cartTotal >= 499 || cartTotal === 0 ? 0 : 49;
  const grandTotal = cartTotal + deliveryFee;

  const handleStep1Continue = () => {
    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.pincode.trim()
    ) {
      showToast("Please fill all required shipping details (*)");
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmOrder = () => {
    if (cart.length === 0) {
      showToast("Your cart is empty.");
      navigate("/shop");
      return;
    }
    placeOrder(cart);
    clearCart();
    navigate("/orders");
  };

  const paymentOptions: {
    id: PaymentMethod;
    label: string;
    icon: typeof Wallet;
  }[] = [
    { id: "upi", label: "UPI", icon: Wallet },
    { id: "card", label: "Credit / Debit Card", icon: CreditCard },
    { id: "netbanking", label: "Net Banking", icon: Building2 },
    { id: "cod", label: "Cash on Delivery", icon: Truck },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#170e05] via-[#0f0803] to-[#080401] px-3.5 pb-14 pt-6 text-[#1a1005] sm:px-6">
      {/* Ambient gold glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#e6b34c]/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Grand Checkout Header */}
        <div className="mb-7 text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#e6b34c] sm:w-32" />
            <h1 className="font-serif-luxury text-3xl font-bold tracking-wide text-[#f9de7a] sm:text-4xl">
              Checkout
            </h1>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#e6b34c] sm:w-32" />
          </div>
          <p className="mt-1.5 text-xs text-[#e9dcc4] sm:text-sm">
            Complete your purchase with ease
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Main Checkout Card */}
          <div className="rounded-3xl border border-[#e6b34c]/45 bg-[#fffdf8] p-5 shadow-2xl sm:p-8 lg:col-span-8">
            {/* 3-Step Stepper */}
            <div className="mb-7 flex items-center justify-between px-2 sm:px-8">
              {[
                { num: 1, label: "Shipping" },
                { num: 2, label: "Payment" },
                { num: 3, label: "Review" },
              ].map((s, idx) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <div key={s.num} className="flex flex-1 items-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (s.num < step) setStep(s.num as 1 | 2 | 3);
                      }}
                      className="flex flex-col items-center gap-1.5 focus:outline-none"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${
                          isActive || isDone
                            ? "bg-gradient-to-b from-[#f5c754] to-[#c98b18] text-white shadow"
                            : "border-2 border-[#d6c29f] bg-white text-[#6e5c42]"
                        }`}
                      >
                        {isDone ? <Check className="h-4 w-4" /> : s.num}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? "text-[#1a1005]" : "text-[#6e5c42]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                    {idx < 2 && (
                      <div
                        className={`mx-2 -mt-5 h-[2px] flex-1 ${
                          step > s.num ? "bg-[#c98b18]" : "bg-[#e3d4b8]"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {step === 1 && (
              <>
                {/* Shipping Details */}
                <div className="flex items-center gap-2.5 border-b border-[#efe4cf] pb-3">
                  <Truck className="h-5 w-5 text-[#1a1005]" />
                  <h2 className="font-serif-luxury text-xl font-bold text-[#1a1005]">
                    Shipping Details
                  </h2>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#c98b18] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="Enter mobile number"
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#c98b18] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="House No, Street, Area"
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#c98b18] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      City <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      placeholder="Enter city"
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#c98b18] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      State <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) =>
                        setForm({ ...form, state: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] focus:border-[#c98b18] focus:outline-none"
                    >
                      <option value="">Select State</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      Pincode <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) =>
                        setForm({ ...form, pincode: e.target.value })
                      }
                      placeholder="Enter pincode"
                      className="mt-1.5 w-full rounded-xl border border-[#dfd2bc] bg-white px-3.5 py-2.5 text-sm text-[#1a1005] placeholder-[#9c8e77] focus:border-[#c98b18] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mt-7 flex items-center gap-2.5 border-b border-[#efe4cf] pb-3">
                  <CreditCard className="h-5 w-5 text-[#1a1005]" />
                  <h2 className="font-serif-luxury text-xl font-bold text-[#1a1005]">
                    Payment Method
                  </h2>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {paymentOptions.map((opt) => {
                    const Icon = opt.icon;
                    const selected = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-3 text-left text-xs font-bold transition ${
                          selected
                            ? "border-[#c98b18] bg-[#fff8e6] text-[#1a1005] shadow-sm"
                            : "border-[#e6d7bd] bg-white text-[#3f2c12] hover:border-[#c98b18]/60"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0 text-[#8a5d19]" />
                          <span className="leading-tight">{opt.label}</span>
                        </span>
                        {selected && (
                          <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#c98b18] text-white">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#efe4cf] pt-5">
                  <Link
                    to="/cart"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5c4318] transition hover:text-[#1a1005]"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back to Cart
                  </Link>

                  <button
                    type="button"
                    onClick={handleStep1Continue}
                    className="gold-pill-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-[#1a1005] shadow-lg transition hover:brightness-105 active:scale-95"
                  >
                    Continue to Payment <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-serif-luxury text-xl font-bold text-[#1a1005]">
                  Confirm Payment ({paymentOptions.find((p) => p.id === paymentMethod)?.label})
                </h2>

                {paymentMethod === "upi" && (
                  <div>
                    <label className="block text-xs font-semibold text-[#3f2c12]">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="mt-1.5 w-full max-w-md rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                    />
                  </div>
                )}

                {paymentMethod === "cod" && (
                  <p className="rounded-xl border border-[#e6d7bd] bg-[#faf6ed] p-4 text-sm text-[#3f2c12]">
                    Pay with cash or UPI upon delivery at{" "}
                    <strong>
                      {form.address}, {form.city} - {form.pincode}
                    </strong>
                    .
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#efe4cf] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5c4318]"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back to Shipping
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="gold-pill-gradient inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-[#1a1005] shadow-lg"
                  >
                    Review Order <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                  <h2 className="font-serif-luxury text-xl font-bold text-[#1a1005]">
                    Review &amp; Place Order
                  </h2>
                </div>

                <div className="rounded-2xl border border-[#e6d7bd] bg-[#faf6ed] p-4 text-sm text-[#3f2c12]">
                  <p className="font-bold text-[#1a1005]">Delivering to:</p>
                  <p className="mt-1">
                    {form.fullName} • {form.phone}
                  </p>
                  <p>
                    {form.address}, {form.city}, {form.state} - {form.pincode}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#efe4cf] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5c4318]"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="gold-pill-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-[#1a1005] shadow-lg transition active:scale-95"
                  >
                    Place Order (₹{grandTotal.toLocaleString("en-IN")})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Order Summary Card */}
          <div className="turiya-card-cream rounded-3xl border border-[#e6b34c]/45 p-5 text-[#1a1005] shadow-2xl sm:p-6 lg:col-span-4">
            <div className="flex items-center gap-2.5 border-b border-[#e6d7bd] pb-3">
              <ShoppingBag className="h-5 w-5 text-[#1a1005]" />
              <h2 className="font-serif-luxury text-xl font-bold text-[#1a1005]">
                Order Summary
              </h2>
            </div>

            {cart.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#6e5c42]">
                Your cart is empty.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#e6d7bd] bg-white p-1">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="line-clamp-2 text-xs font-bold leading-snug text-[#1a1005] sm:text-sm">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-[#b84a14]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#6e5c42]">
                      Qty: {quantity}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 space-y-2 border-t border-[#e6d7bd] pt-4 text-sm">
              <div className="flex justify-between text-[#4f381b]">
                <span>Subtotal</span>
                <span className="font-semibold">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-[#4f381b]">
                <span>Delivery</span>
                <span className="font-bold text-emerald-700">
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#e6d7bd] pt-3 text-base font-bold text-[#1a1005]">
                <span>Total</span>
                <span className="text-xl font-extrabold text-[#b84a14]">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#e6d7bd] bg-[#f7eedc] px-3 py-2.5 text-xs font-medium text-[#3f2c12]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1a1005]" />
              <span>Your information is secure and encrypted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
