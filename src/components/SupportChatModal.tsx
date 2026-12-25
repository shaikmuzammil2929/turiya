import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, Paperclip, Send, ShieldCheck, X } from "lucide-react";
import { useStore } from "../context/StoreContext";

const QUICK_PROMPTS = [
  "Track my recent order",
  "Bulk Etikoppaka gifting inquiry",
  "Daily grocery subscription details",
];

export function SupportChatModal() {
  const {
    isChatOpen,
    closeChat,
    chatMessages,
    chatResolved,
    sendCustomerMessage,
  } = useStore();
  const [input, setInput] = useState("");
  const [attachment, setAttachment] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isChatOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isChatOpen, chatMessages]);

  if (!isChatOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !attachment) return;
    sendCustomerMessage(input, attachment || undefined);
    setInput("");
    setAttachment("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4">
      <div className="flex h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-[#e6b34c]/45 bg-[#120b05] text-[#faf6ed] shadow-2xl sm:h-[600px] sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e6b34c]/30 bg-[#090502] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="gold-pill-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#1a1005]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-base font-bold text-[#f9e28c]">
                Turiya Live Support
              </h3>
              <p className="flex items-center gap-1 text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {chatResolved
                  ? "Marked Resolved (reply to reopen)"
                  : "Connected to Admin Panel"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            className="rounded-full p-1.5 text-[#eac462] hover:bg-[#e6b34c]/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {chatMessages.map((msg) => {
            const isCust = msg.sender === "customer";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  isCust ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow ${
                    isCust
                      ? "gold-pill-gradient rounded-br-sm font-medium text-[#1a1005]"
                      : "rounded-bl-sm border border-[#e6b34c]/30 bg-[#1b1108] text-[#f5ebd6]"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.attachmentName && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded bg-black/15 px-2 py-0.5 text-[10px]">
                      <Paperclip className="h-3 w-3" /> {msg.attachmentName}
                    </span>
                  )}
                </div>
                <span className="mt-1 px-1 text-[10px] text-[#9c8e77]">
                  {isCust ? "You" : "Turiya Admin"} • {msg.timestamp}
                </span>
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        {/* Quick Prompts */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-[#e6b34c]/15 px-4 py-2">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendCustomerMessage(q)}
              className="shrink-0 rounded-full border border-[#e6b34c]/40 bg-[#1a1007] px-3 py-1 text-[11px] font-medium text-[#f3c861] transition hover:bg-[#e6b34c]/15"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Admin Panel Shortcut */}
        <div className="flex items-center justify-between bg-[#0c0703] px-4 py-1.5 text-[11px] text-[#9c8e77]">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#e6b34c]" />
            Session synced with Admin
          </span>
          <Link
            to="/admin"
            onClick={closeChat}
            className="font-semibold text-[#f3c861] underline"
          >
            Open Admin Panel →
          </Link>
        </div>

        {/* Attachment preview */}
        {attachment && (
          <div className="flex items-center justify-between bg-[#1b1108] px-4 py-1 text-xs text-[#f3c861]">
            <span>Attached: {attachment}</span>
            <button type="button" onClick={() => setAttachment("")}>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 border-t border-[#e6b34c]/25 bg-[#090502] p-3"
        >
          <label
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e6b34c]/30 text-[#eac462] hover:bg-[#e6b34c]/10"
            title="Attach image"
          >
            <Paperclip className="h-4 w-4" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setAttachment(f.name);
              }}
            />
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 rounded-full border border-[#e6b34c]/35 bg-[#180f07] px-4 py-2.5 text-sm text-white placeholder-[#8b7d65] focus:border-[#f3c861] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="gold-pill-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1a1005] shadow transition active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
