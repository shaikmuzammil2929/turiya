import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { WHATSAPP_NUMBER } from "../data/turiyaData";

export function WhatsAppFab() {
  const { pathname } = useLocation();
  const isProductDetail = pathname.startsWith("/product/");

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Turiya!%20I%20need%20help%20with%20an%20order.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className={`fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-2 ring-white/25 transition hover:scale-110 active:scale-95 lg:bottom-6 lg:right-6 ${
        isProductDetail ? "bottom-36" : "bottom-24"
      }`}
    >
      <MessageCircle className="h-6 w-6 fill-current" />
    </a>
  );
}
