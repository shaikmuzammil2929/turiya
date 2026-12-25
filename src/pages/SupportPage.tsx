import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Headphones,
  Info,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Package,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Ticket,
  Truck,
  Upload,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import { OrderItem } from "../data/turiyaData";
import { useStore } from "../context/StoreContext";

const ISSUE_TILES = [
  { id: "Cancel Order", label: "Cancel Order", icon: XCircle },
  { id: "Return Order", label: "Return Order", icon: RotateCcw },
  { id: "Damaged Item", label: "Damaged Item", icon: Package },
  { id: "Replace Item", label: "Replace Item", icon: RefreshCw },
  { id: "Refund Status", label: "Refund Status", icon: Wallet },
  { id: "Delivery Issue", label: "Delivery Issue", icon: Truck },
  { id: "Product Query", label: "Product Query", icon: Info },
  { id: "Other Query", label: "Other Query", icon: MoreHorizontal },
];

const CANCEL_REASONS = [
  "Ordered by mistake",
  "Found a better price or alternate product",
  "Delivery taking longer than expected",
  "Need to change delivery address",
  "Other reason",
];

export function SupportPage() {
  const navigate = useNavigate();
  const {
    defaultAddress,
    orders,
    tickets,
    openChat,
    cancelOrder,
    reorderOrder,
    createTicket,
  } = useStore();

  const [panel, setPanel] = useState<
    "main" | "recent-orders" | "cancel" | "raise-ticket" | "my-tickets"
  >("main");

  // Cancel Order state
  const [selectedCancelOrder, setSelectedCancelOrder] =
    useState<OrderItem | null>(null);
  const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);

  // Raise a Ticket state
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "Order Related Help",
    orderId: orders[0]?.id || "",
    description: "",
    attachmentName: "",
  });

  const eligibleCancelOrders = orders.filter(
    (o) => o.status !== "Delivered" && o.status !== "Cancelled"
  );

  const handleIssueClick = (issueId: string) => {
    if (issueId === "Cancel Order") {
      setPanel("cancel");
    } else {
      setTicketForm((prev) => ({
        ...prev,
        category: issueId,
        subject: `${issueId} Assistance`,
      }));
      setPanel("raise-ticket");
    }
  };

  const handleReorder = (order: OrderItem) => {
    const ok = reorderOrder(order);
    if (ok) navigate("/cart");
  };

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketForm.subject.trim() || !ticketForm.description.trim()) return;
    createTicket({
      subject: ticketForm.subject.trim(),
      category: ticketForm.category,
      orderId: ticketForm.orderId || undefined,
      description: ticketForm.description.trim(),
      attachmentName: ticketForm.attachmentName || undefined,
      customerName: defaultAddress?.fullName || "Priya Reddy",
    });
    setTicketForm({
      subject: "",
      category: "Order Related Help",
      orderId: orders[0]?.id || "",
      description: "",
      attachmentName: "",
    });
    setPanel("my-tickets");
  };

  return (
    <div className="min-h-screen bg-[#0c0703] pb-14 text-[#faf6ed]">
      {/* Deliver-to Top Bar (matching image copy 42.png) */}
      <div className="border-b border-[#e6b34c]/20 bg-[#140c05] px-4 py-2.5">
        <div className="mx-auto flex max-w-4xl items-center gap-2 text-xs text-[#e9dcc4] sm:text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-[#f3c861]" />
          <span className="truncate">
            Deliver to{" "}
            <strong className="text-[#f9e28c]">
              {defaultAddress
                ? `${defaultAddress.area}, ${defaultAddress.city} – ${defaultAddress.pincode}`
                : "Tellapur, Hyderabad – 502032"}
            </strong>
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-3.5 pt-5 sm:px-6">
        {/* Heading */}
        <div className="mb-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => (panel === "main" ? navigate(-1) : setPanel("main"))}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6b34c]/40 bg-[#180f07] text-[#f3c861] transition hover:bg-[#e6b34c]/15"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
              Support
            </h1>
            <p className="text-xs text-[#d9ccb4] sm:text-sm">
              We&apos;re here to help you with your orders and queries.
            </p>
          </div>
        </div>

        {panel === "main" && (
          <div className="space-y-4">
            {/* 1. Query on Recent Orders */}
            <button
              type="button"
              onClick={() => setPanel("recent-orders")}
              className="turiya-card-cream flex w-full items-center justify-between rounded-2xl border border-[#e6b34c]/45 p-4 text-left text-[#1a1005] shadow-lg transition hover:brightness-[0.98]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5dfab] text-[#8a5d19]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold sm:text-base">
                    Query on Recent Orders
                  </p>
                  <p className="text-xs text-[#6e5c42]">
                    Select an order for Cancel, Reorder or quick support
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-[#8a5d19]" />
            </button>

            {/* 2. Chat with Support */}
            <div className="turiya-card-cream flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6b34c]/45 p-4 text-[#1a1005] shadow-lg">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5dfab] text-[#8a5d19]">
                  <Headphones className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold sm:text-base">
                    Chat with Support
                  </p>
                  <p className="text-xs text-[#6e5c42]">
                    Get real-time help for your queries
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={openChat}
                className="inline-flex items-center gap-2 rounded-full bg-[#57340d] px-5 py-2.5 text-xs font-bold text-[#f9e28c] shadow transition hover:bg-[#3e2408] active:scale-95"
              >
                <MessageSquare className="h-4 w-4" /> Start Chat
              </button>
            </div>

            {/* 3. Choose an Issue (4x2 Grid) */}
            <div className="pt-2">
              <h2 className="mb-3 font-serif-luxury text-lg font-bold text-[#f9e28c] sm:text-xl">
                Choose an Issue
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {ISSUE_TILES.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleIssueClick(id)}
                    className="turiya-card-cream flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#e6b34c]/40 p-4 text-center text-[#1a1005] shadow transition hover:-translate-y-0.5 hover:border-[#c98b18]"
                  >
                    <Icon className="h-5 w-5 text-[#5c4318]" />
                    <span className="text-xs font-bold">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Raise a Ticket */}
            <button
              type="button"
              onClick={() => setPanel("raise-ticket")}
              className="flex w-full items-center justify-between rounded-2xl border border-purple-400/35 bg-gradient-to-r from-[#241633] to-[#1a1026] p-4 text-left shadow-lg transition hover:brightness-110"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-400/20 text-purple-300">
                  <Ticket className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">
                    Raise a Ticket
                  </p>
                  <p className="text-xs text-purple-200/80">
                    Create a support complaint and track the status
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-purple-300" />
            </button>

            {/* 5. My Tickets */}
            <button
              type="button"
              onClick={() => setPanel("my-tickets")}
              className="flex w-full items-center justify-between rounded-2xl border border-sky-400/35 bg-gradient-to-r from-[#112236] to-[#0c1826] p-4 text-left shadow-lg transition hover:brightness-110"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-400/20 text-sky-300">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">
                    My Tickets ({tickets.length})
                  </p>
                  <p className="text-xs text-sky-200/80">
                    View and track your raised tickets
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-sky-300" />
            </button>
          </div>
        )}

        {/* Query on Recent Orders / Reorder */}
        {panel === "recent-orders" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-luxury text-xl font-bold text-[#f9e28c]">
                Recent Orders — Reorder or Get Help
              </h2>
              <button
                type="button"
                onClick={() => setPanel("main")}
                className="text-xs font-bold text-[#f3c861] underline"
              >
                ← Back to Support
              </button>
            </div>
            {orders.map((order) => (
              <div
                key={order.id}
                className="turiya-card-cream flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e6b34c]/45 p-4 text-[#1a1005]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={order.image}
                    alt={order.productName}
                    className="h-16 w-16 rounded-xl border border-[#e6d7bd] bg-white object-contain p-1"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#8a5d19]">
                      {order.id} • {order.status}
                    </p>
                    <p className="text-sm font-bold">{order.productName}</p>
                    <p className="text-xs text-[#6e5c42]">
                      ₹{order.price.toLocaleString("en-IN")} • Qty: {order.qty}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a1005] shadow"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Reorder
                  </button>
                  {order.status !== "Delivered" &&
                    order.status !== "Cancelled" && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCancelOrder(order);
                          setPanel("cancel");
                        }}
                        className="rounded-full border border-rose-500 px-4 py-2 text-xs font-bold text-rose-700"
                      >
                        Cancel Order
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cancel Order Flow */}
        {panel === "cancel" && (
          <div className="turiya-card-cream rounded-3xl border border-[#e6b34c]/45 p-6 text-[#1a1005] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e6d7bd] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold">
                Cancel an Eligible Order
              </h2>
              <button
                type="button"
                onClick={() => setPanel("main")}
                className="text-xs font-bold text-[#8a5d19] underline"
              >
                ← Back
              </button>
            </div>
            <p className="mt-2 text-xs text-[#6e5c42]">
              Note: Already delivered orders cannot be cancelled.
            </p>

            {eligibleCancelOrders.length === 0 ? (
              <p className="py-8 text-center text-sm font-semibold text-[#6e5c42]">
                No eligible orders available for cancellation.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {eligibleCancelOrders.map((order) => {
                  const isSel = selectedCancelOrder?.id === order.id;
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => setSelectedCancelOrder(order)}
                      className={`flex w-full items-center justify-between rounded-2xl border-2 p-3.5 text-left transition ${
                        isSel
                          ? "border-[#c98b18] bg-[#fff3cc]"
                          : "border-[#e6d7bd] bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={order.image}
                          alt={order.productName}
                          className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#8a5d19]">
                            {order.id} • {order.status}
                          </p>
                          <p className="text-sm font-bold">
                            {order.productName}
                          </p>
                          <p className="text-xs text-[#6e5c42]">
                            ₹{order.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}

                {selectedCancelOrder && (
                  <div className="mt-4 space-y-3 border-t border-[#e6d7bd] pt-4">
                    <label className="block text-xs font-bold uppercase text-[#5c4318]">
                      Select Cancellation Reason
                    </label>
                    <select
                      value={cancelReason}
                      onChange={(e) => setCancelReason(e.target.value)}
                      className="w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                    >
                      {CANCEL_REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setConfirmCancelOpen(true)}
                      className="w-full rounded-full bg-rose-600 py-3 text-sm font-bold text-white shadow transition hover:bg-rose-700"
                    >
                      Request Cancellation for {selectedCancelOrder.id}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Raise a Ticket / Complaint Form */}
        {panel === "raise-ticket" && (
          <form
            onSubmit={handleSubmitTicket}
            className="turiya-card-cream rounded-3xl border border-[#e6b34c]/45 p-6 text-[#1a1005] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#e6d7bd] pb-3">
              <h2 className="font-serif-luxury text-xl font-bold">
                Raise a Support Ticket / Complaint
              </h2>
              <button
                type="button"
                onClick={() => setPanel("main")}
                className="text-xs font-bold text-[#8a5d19] underline"
              >
                ← Back
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#5c4318]">
                  Complaint Subject *
                </label>
                <input
                  type="text"
                  required
                  value={ticketForm.subject}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, subject: e.target.value })
                  }
                  placeholder="Briefly describe your issue"
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#5c4318]">
                    Complaint Category
                  </label>
                  <select
                    value={ticketForm.category}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, category: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                  >
                    <option>Order Related Help</option>
                    <option>Payment Related Help</option>
                    <option>Return Order</option>
                    <option>Damaged Item</option>
                    <option>Replace Item</option>
                    <option>Refund Status</option>
                    <option>Delivery Issue</option>
                    <option>Product Query</option>
                    <option>Other Query</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#5c4318]">
                    Order ID (Optional)
                  </label>
                  <select
                    value={ticketForm.orderId}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, orderId: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                  >
                    <option value="">Not applicable</option>
                    {orders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id} — {o.productName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#5c4318]">
                  Complaint Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={ticketForm.description}
                  onChange={(e) =>
                    setTicketForm({
                      ...ticketForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Share full details so our team can resolve this quickly..."
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#5c4318]">
                  Image Attachment (Optional)
                </label>
                <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#c98b18] bg-white px-4 py-3 text-xs font-semibold text-[#5c4318]">
                  <Upload className="h-4 w-4 text-[#8a5d19]" />
                  <span>
                    {ticketForm.attachmentName || "Choose an image file..."}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setTicketForm({
                          ...ticketForm,
                          attachmentName: f.name,
                        });
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="gold-pill-gradient w-full rounded-full py-3.5 text-sm font-bold text-[#1a1005] shadow-lg"
              >
                Submit Complaint
              </button>
            </div>
          </form>
        )}

        {/* My Tickets Tracker */}
        {panel === "my-tickets" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-luxury text-xl font-bold text-[#f9e28c]">
                My Tickets ({tickets.length})
              </h2>
              <button
                type="button"
                onClick={() => setPanel("main")}
                className="text-xs font-bold text-[#f3c861] underline"
              >
                ← Back to Support
              </button>
            </div>
            {tickets.map((t) => (
              <div
                key={t.id}
                className="turiya-card-cream rounded-2xl border border-[#e6b34c]/45 p-4 text-[#1a1005] shadow"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#8a5d19]">
                    {t.id} • {t.category}
                    {t.orderId ? ` • ${t.orderId}` : ""}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      t.status === "Resolved" || t.status === "Closed"
                        ? "bg-emerald-100 text-emerald-800"
                        : t.status === "In Progress"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-sky-100 text-sky-800"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold">{t.subject}</p>
                <p className="mt-1 text-xs text-[#4f381b]">{t.description}</p>
                {t.adminNote && (
                  <p className="mt-2 rounded-lg bg-[#f4e8d1] px-3 py-1.5 text-xs font-medium text-[#5c4318]">
                    <strong>Admin Note:</strong> {t.adminNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Popup for Order Cancellation */}
      {confirmCancelOpen && selectedCancelOrder && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-sm rounded-3xl border border-[#e6b34c]/50 bg-[#160e06] p-6 text-[#faf6ed] shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-luxury text-lg font-bold text-[#f9e28c]">
                Confirm Cancellation
              </h3>
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(false)}
                className="text-[#eac462]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-[#dfd2bc]">
              Are you sure you want to cancel order{" "}
              <strong className="text-white">{selectedCancelOrder.id}</strong> (
              {selectedCancelOrder.productName})?
            </p>
            <p className="mt-1 text-xs text-[#9c8e77]">
              Reason: {cancelReason}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(false)}
                className="flex-1 rounded-full border border-[#e6b34c]/40 py-2.5 text-xs font-bold text-[#f3c861]"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelOrder(selectedCancelOrder.id, cancelReason);
                  setConfirmCancelOpen(false);
                  setSelectedCancelOrder(null);
                  setPanel("main");
                  navigate("/orders");
                }}
                className="flex-1 rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
