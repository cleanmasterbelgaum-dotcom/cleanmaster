"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { business, navLinks, services } from "@/lib/site";
import ServiceIcon from "./ServiceIcon";

// Icon colours match the service cards (full class strings so Tailwind can detect them).
const iconTones = ["bg-sky-700", "bg-emerald-700", "bg-amber-700", "bg-violet-700", "bg-indigo-700", "bg-cyan-700", "bg-rose-700", "bg-teal-700"];

const SERVICES_HREF = "/#services";
const HIGHLIGHT = ["ring-4", "ring-brand-500", "ring-offset-2"];

// Scrolls to a service card on the homepage and briefly highlights it.
function scrollToServiceCard(slug) {
  const card = document.getElementById(`service-${slug}`);
  if (!card) return false;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add(...HIGHLIGHT);
  window.setTimeout(() => card.classList.remove(...HIGHLIGHT), 1600);
  return true;
}

export default function Header() {
  const [open, setOpen] = useState(false); // mobile menu
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  // Dropdown items keep their real /services/... URL (crawlable, opens in a new tab normally),
  // but a plain click scrolls to the matching card on the homepage instead of opening the page.
  const onServiceClick = (e, slug) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    closeAll();
    if (pathname === "/" && scrollToServiceCard(slug)) return;
    router.push(`/#service-${slug}`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, servicesOpen]);

  // Close the desktop dropdown when clicking anywhere outside it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [servicesOpen]);

  const closeAll = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-line shadow-[0_1px_12px_rgba(11,37,69,0.06)]" : "border-transparent"
      }`}
    >
      <div aria-hidden="true" className="h-1 bg-linear-to-r from-brand-600 via-cyan-400 to-emerald-400" />
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${business.name} home`}>
          <Image src="/images/logo.png" alt="Clean Master Facility Services logo" width={52} height={45} priority className="h-11 w-auto" />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-extrabold tracking-tight text-navy-900">Clean Master</span>
            <span className="block text-[11px] font-medium text-muted">Facility Services</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((l) =>
              l.href === SERVICES_HREF ? (
                <li key={l.href} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand-600 ${
                      servicesOpen ? "text-brand-600" : "text-slate-600"
                    }`}
                  >
                    {l.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>

                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute top-full left-1/2 mt-4 w-[540px] -translate-x-1/2 rounded-2xl border border-line bg-white p-3 shadow-[0_24px_60px_-20px_rgba(11,37,69,0.35)]"
                  >
                    <ul className="grid grid-cols-2 gap-1">
                      {services.map((s, i) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            onClick={(e) => onServiceClick(e, s.slug)}
                            className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-brand-50"
                          >
                            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white ${iconTones[i % iconTones.length]}`}>
                              <ServiceIcon name={s.icon} className="h-4 w-4" />
                            </span>
                            <span className="text-sm font-semibold text-navy-900">{s.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={SERVICES_HREF}
                      onClick={closeAll}
                      className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-brand-50 py-2.5 text-[13px] font-semibold text-brand-600 transition-colors hover:bg-brand-100"
                    >
                      View all services
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <a href={l.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">
                    {l.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={business.phoneHref} data-location="header" className="btn-primary hidden px-4 py-2.5 sm:inline-flex">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={business.phoneHref}
            data-location="header_mobile"
            aria-label={`Call ${business.phoneDisplay}`}
            className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white sm:hidden"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-navy-900 lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <ul className="container-x flex flex-col py-2">
          {navLinks.map((l) =>
            l.href === SERVICES_HREF ? (
              <li key={l.href}>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  className="flex w-full items-center justify-between py-3 text-[15px] font-medium text-navy-900"
                >
                  {l.label}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <ul id="mobile-services" hidden={!mobileServicesOpen} className="mb-2 space-y-0.5 border-l-2 border-brand-100 pl-3">
                  {services.map((s, i) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} onClick={(e) => onServiceClick(e, s.slug)} className="flex items-center gap-2.5 rounded-lg py-2 text-sm font-medium text-navy-800">
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-white ${iconTones[i % iconTones.length]}`}>
                          <ServiceIcon name={s.icon} className="h-3.5 w-3.5" />
                        </span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={l.href}>
                <a href={l.href} onClick={closeAll} className="block py-3 text-[15px] font-medium text-navy-900">
                  {l.label}
                </a>
              </li>
            )
          )}
          <li className="pt-2 pb-3">
            <a href="/#contact" onClick={closeAll} data-track="quote" data-location="mobile_menu" className="btn-primary w-full">
              Get a Free Quote
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
