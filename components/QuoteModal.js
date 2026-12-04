"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import ContactForm from "./ContactForm";

// Opens the enquiry form in a popup whenever a "quote" CTA (any element with data-track="quote") is clicked.
// The CTA's href="#contact" stays as a no-JavaScript fallback; tracking is still handled by TrackingListener.
export default function QuoteModal() {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("");
  const [session, setSession] = useState(0); // remounts the form so each opening starts fresh

  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = e.target.closest?.('[data-track="quote"]');
      if (!el) return;
      e.preventDefault();
      setService(el.dataset.service || "");
      setSession((n) => n + 1);
      setOpen(true);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quote-modal-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        // Clicking the dimmed backdrop (outside the panel) closes the popup.
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm"
    >
      {open ? (
        <div className="relative">
          <div className="bg-linear-to-r from-navy-900 via-brand-600 to-cyan-700 px-5 py-3.5 pr-14 text-white">
            <h2 id="quote-modal-title" className="text-lg font-bold tracking-tight">
              Get a Free Quote
            </h2>
            <p className="mt-0.5 text-xs text-white/85">Share a few details and our team will get back to you.</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-5">
            <ContactForm key={session} defaultService={service} idPrefix="modal-" compact />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
