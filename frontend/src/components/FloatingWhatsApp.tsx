import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/firmConfig';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with XTREME LAW on WhatsApp to request a consultation"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-white/20 transition-all duration-200 hover:bg-[#0F7A6D] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline tracking-wide">WhatsApp Consultation</span>
    </a>
  );
}
