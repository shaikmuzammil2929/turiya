import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  ChevronRight,
  Headphones,
  MapPin,
  Package,
  RefreshCw,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

type StatusFilter = "All" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

export function OrdersPage() {
  const navigate = useNavigate();
  const { orders, reorderOrder, cancelOrder, showToast } = useStore();
  const [filter, setFilter] = useState<StatusFilter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus =
        filter === "All" ||
        (filter === "Processing"
          ? o.status === "Pending" ||
            o.status === "Confirmed" ||
            o.status === "Processing" ||
            o.status === "Packed"
          : filter === "Shipped"
          ? o.status === "Shipped" || o.status === "Out for Delivery"
          : o.status === filter);
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.productName.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [orders, filter, query]);

  const statusBadge = (status: string) => {
    if (status === "Delivered") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="h-3.5 w-3.5" /> Delivered
        </span>
      );
    }
    if (status === "Shipped" || status === "Out for Delivery") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
          <Truck className="h-3.5 w-3.5" /> {status}
        </span>
      );
    }
    if (status === "Cancelled") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
          <XCircle className="h-3.5 w-3.5" /> Cancelled
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
        <RefreshCw className="h-3.5 w-3.5" /> {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-4 text-[#faf6ed] sm:px-6 sm:py-6">
      <div className="mx-auto max-w-4xl">
        {/* Search */}
        <div className="flex items-center gap-2 rounded-full border border-[#e6b34c]/50 bg-[#faf6ed] px-4 py-2.5 text-[#1c1308] shadow-md">
          <Search className="h-5 w-5 shrink-0 text-[#5c4318]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your orders by Order ID, Product, Category..."
            className="w-full bg-transparent text-sm font-medium text-[#1c1308] placeholder-[#6e5c42] focus:outline-none"
          />
        </div>

        {/* Title */}
        <div className="mt-5 flex items-center justify-center gap-2.5">
          <Package className="h-6 w-6 text-[#f3c861]" />
          <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
            My Orders
          </h1>
        </div>

        {/* Status Filter Pills */}
        <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { label: "All Orders", value: "All" },
              { label: "Processing", value: "Processing" },
              { label: "Shipped", value: "Shipped" },
              { label: "Delivered", value: "Delivered" },
              { label: "Cancelled", value: "Cancelled" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                filter === tab.value
                  ? "gold-pill-gradient text-[#1a1005] shadow"
                  : "border border-[#e6b34c]/50 bg-[#180f07] text-[#f3c861]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="mt-5 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#e6b34c]/30 bg-[#160e06] p-8 text-center">
              <p className="font-serif-luxury text-lg text-[#f3c861]">
                No orders found in this filter.
              </p>
            </div>
          ) : (
            filtered.map((order) => {
              return (
                <div
                  key={order.id}
                  className="turiya-card-cream overflow-hidden rounded-2xl border border-[#e6b34c]/50 p-4 text-[#1a1005] shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6d7bd] pb-2 text-xs">
                    <span className="font-bold text-[#1a1005]">
                      Order ID: {order.id}
                    </span>
                    <span className="text-[#6e5c42]">
                      Placed on: {order.placedOn}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/product/${order.productId}`}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#e6d7bd] bg-white p-1"
                      >
                        <img
                          src={order.image}
                          alt={order.productName}
                          className="h-full w-full object-contain"
                        />
                      </Link>
                      <div>
                        <Link
                          to={`/product/${order.productId}`}
                          className="text-sm font-bold text-[#1a1005] hover:text-[#9e6d1c] sm:text-base"
                        >
                          {order.productName}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#6e5c42]">
                          Qty: {order.qty} • {order.deliveryAddress}
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[#b84a14]">
                          ₹{order.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row items-center justify-between gap-2 sm:flex-col sm:items-end">
                      {statusBadge(order.status)}

                      {order.status === "Delivered" && (
                        <button
                          type="button"
                          onClick={() => {
                            if (reorderOrder(order)) navigate("/cart");
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#b88224] bg-white px-4 py-1.5 text-xs font-bold text-[#1a1005] shadow-xs transition hover:bg-[#faf6ed]"
                        >
                          <RefreshCw className="h-3.5 w-3.5" /> Reorder
                        </button>
                      )}

                      {(order.status === "Shipped" ||
                        order.status === "Out for Delivery") && (
                        <button
                          type="button"
                          onClick={() =>
                            showToast(
                              `Order ${order.id} is ${order.status} — arriving soon!`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#b88224] bg-white px-4 py-1.5 text-xs font-bold text-[#1a1005] shadow-xs transition hover:bg-[#faf6ed]"
                        >
                          <MapPin className="h-3.5 w-3.5" /> Track Order
                        </button>
                      )}

                      {(order.status === "Pending" ||
                        order.status === "Confirmed" ||
                        order.status === "Processing" ||
                        order.status === "Packed") && (
                        <button
                          type="button"
                          onClick={() => cancelOrder(order.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-white px-4 py-1.5 text-xs font-bold text-rose-700 shadow-xs transition hover:bg-rose-50"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Need Help Card */}
        <div className="turiya-card-cream mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/50 p-4 text-[#1a1005] shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e6b34c]/20 text-[#8a5d19]">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1a1005]">
                Need Help with your Order?
              </p>
              <p className="text-xs text-[#6e5c42]">
                Get support for order, delivery or returns.
              </p>
            </div>
          </div>

          <Link
            to="/support"
            className="inline-flex items-center gap-1 rounded-full bg-[#1a1005] px-4 py-2 text-xs font-bold text-[#f9e28c] shadow transition hover:bg-[#321e0a]"
          >
            Support Center <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
