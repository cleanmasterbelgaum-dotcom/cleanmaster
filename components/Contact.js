import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { business, fullAddress, whatsappLink } from "@/lib/site";
import ContactForm from "./ContactForm";
import Bubbles from "./Bubbles";

export default function Contact({ defaultService, title = "Get a Free Quote for Professional Cleaning Services" }) {
  const items = [
    { icon: Phone, label: "Call us", value: business.phoneDisplay, href: business.phoneHref },
    { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: MapPin, label: "Visit us", value: fullAddress },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative overflow-hidden bg-linear-to-br from-cyan-50 via-white to-emerald-50">
      <Bubbles tone="aqua" />
      <div className="container-x relative">
        <div className="overflow-hidden rounded-2xl border border-line shadow-[0_24px_60px_-30px_rgba(11,37,69,0.3)] lg:grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative overflow-hidden bg-linear-to-br from-navy-900 via-brand-600 to-cyan-700 p-6 text-white sm:p-8 lg:p-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-100 uppercase">Contact Us</p>
            <h2 id="contact-title" className="mt-2 text-2xl leading-tight font-bold tracking-tight sm:text-[1.7rem]">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Share a few details and our team will get back to you with a quote. Prefer to talk? Call or WhatsApp us directly.
            </p>

            <ul className="mt-7 space-y-4">
              {items.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/15 text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block text-xs text-cyan-100">{label}</span>
                    {href ? (
                      <a href={href} data-location="contact_panel" className="font-medium break-words text-white hover:text-brand-100">
                        {value}
                      </a>
                    ) : (
                      <address className="leading-relaxed font-medium not-italic">{value}</address>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-location="contact_panel"
              className="btn mt-8 w-full bg-whatsapp text-white hover:brightness-110 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="bg-white p-6 sm:p-8 lg:p-10">
            <ContactForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
