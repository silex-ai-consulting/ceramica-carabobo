import { MessageCircleMore } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/commerce";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink("Hola, quiero información comercial sobre Cerámica Carabobo.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-carabobo text-white shadow-[0_20px_60px_rgba(148,0,3,0.35)] transition hover:scale-[1.03] hover:bg-[#b10004]"
    >
      <MessageCircleMore className="h-6 w-6" />
    </a>
  );
}
