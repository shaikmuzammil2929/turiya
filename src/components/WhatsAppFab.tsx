import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/turiyaData";

export function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Turiya!%20I%20need%20help%20with%20an%20order.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-4 bottom-24 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-2 ring-white/20 transition hover:scale-110 active:scale-95 lg:bottom-6 lg:right-6"
    >
      <MessageCircle className="h-7 w-7 fill-current" />
    </a>
  );
}
