import { MessageCircle, Phone } from "lucide-react";
import { business, whatsappLink } from "@/lib/site";

// Mobile: sticky bottom bar with Call + WhatsApp. Desktop: a single floating WhatsApp button.
export default function FloatingActions() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 backdrop-blur lg:hidden">
        <a href={business.phoneHref} data-location="sticky_mobile" className="btn bg-navy-900 py-3 text-white">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          data-location="sticky_mobile"
          className="btn bg-whatsapp py-3 text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        data-location="floating_desktop"
        aria-label="Chat with Clean Master on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden h-13 w-13 place-items-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 lg:grid"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </>
  );
}
