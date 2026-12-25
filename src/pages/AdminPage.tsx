import React, { useState } from "react";
import { MessageSquare, Package, Send, ShieldCheck, Users } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function AdminPage() {
  const { chatMessages, sendAdminReply, inquiries, orders } = useStore();
  const [reply, setReply] = useState("");

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    sendAdminReply(reply);
    setReply("");
  };

  return (
    <div className="min-h-screen bg-[#0c0703] px-3.5 py-6 text-[#faf6ed] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="gold-pill-gradient flex h-11 w-11 items-center justify-center rounded-2xl text-[#1a1005]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-[#f9e28c] sm:text-3xl">
              Turiya Admin Panel
            </h1>
            <p className="text-xs text-[#d9ccb4]">
              Live Customer Chat Session, Inquiries &amp; Order Management
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Live Customer Chat Session */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#e6b34c]/40 bg-[#160e06] shadow-xl lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#e6b34c]/25 bg-[#090502] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-5 w-5 text-[#f3c861]" />
                <h2 className="font-serif-luxury text-lg font-bold text-white">
                  Active Customer Chat Session
                </h2>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-bold text-emerald-400">
                Live
              </span>
            </div>

            <div className="max-h-96 flex-1 space-y-3 overflow-y-auto p-5">
              {chatMessages.map((msg) => {
                const isAdmin = msg.sender === "admin";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isAdmin ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm ${
                        isAdmin
                          ? "gold-pill-gradient font-medium text-[#1a1005]"
                          : "border border-[#e6b34c]/30 bg-[#1f140a] text-[#f5ebd6]"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[10px] text-[#9c8e77]">
                      {isAdmin ? "Admin (You)" : "Customer"} • {msg.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleReply}
              className="flex items-center gap-2 border-t border-[#e6b34c]/25 bg-[#090502] p-3.5"
            >
              <input
                type="text"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Reply to customer in this session..."
                className="flex-1 rounded-full border border-[#e6b34c]/35 bg-[#180f07] px-4 py-2.5 text-sm text-white placeholder-[#8b7d65] focus:border-[#f3c861] focus:outline-none"
              />
              <button
                type="submit"
                className="gold-pill-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-[#1a1005] shadow"
              >
                <Send className="h-3.5 w-3.5" /> Reply
              </button>
            </form>
          </div>

          {/* Inquiries & Orders Overview */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#e6b34c]/35 bg-[#160e06] p-5 shadow-xl">
              <div className="flex items-center gap-2 border-b border-[#e6b34c]/20 pb-3">
                <Users className="h-5 w-5 text-[#f3c861]" />
                <h2 className="font-serif-luxury text-lg font-bold text-white">
                  Recent Inquiries ({inquiries.length})
                </h2>
              </div>
              {inquiries.length === 0 ? (
                <p className="mt-4 text-xs text-[#9c8e77]">
                  No form inquiries submitted yet in this session.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-[#e6b34c]/25 bg-[#1f140a] p-3 text-xs"
                    >
                      <div className="flex justify-between font-bold text-[#f3c861]">
                        <span>{inq.name}</span>
                        <span>{inq.phone}</span>
                      </div>
                      <p className="mt-1 text-[#e9dcc4]">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#e6b34c]/35 bg-[#160e06] p-5 shadow-xl">
              <div className="flex items-center gap-2 border-b border-[#e6b34c]/20 pb-3">
                <Package className="h-5 w-5 text-[#f3c861]" />
                <h2 className="font-serif-luxury text-lg font-bold text-white">
                  Recent Orders ({orders.length})
                </h2>
              </div>
              <div className="mt-3 space-y-2.5">
                {orders.slice(0, 4).map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between rounded-xl border border-[#e6b34c]/20 bg-[#1f140a] px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#f9e28c]">{o.id}</p>
                      <p className="line-clamp-1 text-[#d9ccb4]">
                        {o.productName}
                      </p>
                    </div>
                    <span className="font-bold text-emerald-400">
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
