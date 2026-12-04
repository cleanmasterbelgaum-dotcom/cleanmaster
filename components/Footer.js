import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { business, fullAddress, navLinks, services } from "@/lib/site";

function SocialIcon({ type }) {
  // Simple brand glyphs (Lucide no longer ships brand icons).
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pb-20 text-slate-300 lg:pb-0">
      <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-brand-600 via-cyan-400 to-emerald-400" />
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label={`${business.name} home`}>
            <span className="rounded-lg bg-white p-1.5">
              <Image src="/images/logo.png" alt="Clean Master Facility Services logo" width={52} height={45} className="h-10 w-auto" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-white">Clean Master</span>
              <span className="block text-xs text-slate-400">Facility Services</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Professional cleaning and housekeeping services for homes, offices and commercial spaces in Belgaum (Belagavi), Karnataka.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { type: "facebook", href: business.social.facebook, label: "Clean Master on Facebook" },
              { type: "instagram", href: business.social.instagram, label: "Clean Master on Instagram" },
            ].map((s) => (
              <a
                key={s.type}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-slate-300 transition-colors hover:bg-brand-600 hover:text-white"
              >
                <SocialIcon type={s.type} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Cleaning services">
          <h2 className="text-sm font-semibold text-white">Our Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.title.replace(" Services", "")}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <a href={business.phoneHref} data-location="footer" className="hover:text-white">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <a href={`mailto:${business.email}`} data-location="footer" className="break-all hover:text-white">
                {business.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
              <address className="leading-relaxed not-italic">{fullAddress}</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <Link href="/privacy-policy" className="hover:text-slate-300">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
