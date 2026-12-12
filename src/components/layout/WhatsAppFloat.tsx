import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/lib/contacto";

export function WhatsAppFloat() {
  const whatsappUrl = getWhatsappUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 items-center justify-center gap-2 rounded-full bg-green-600 px-4 text-white shadow-lg transition-transform hover:scale-105 hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 sm:px-5"
    >
      <MessageCircle className="h-6 w-6 flex-shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
