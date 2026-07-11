import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/data/siteData";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-premium transition hover:-translate-y-1 hover:bg-[#17643f] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={25} />
    </a>
  );
}
