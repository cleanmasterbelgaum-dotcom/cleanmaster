"use client";

import { useEffect } from "react";
import { EVENTS, trackEvent } from "@/lib/tracking";

// One delegated listener tracks every phone, WhatsApp, email and quote CTA click on the page,
// so the rest of the components can stay server-rendered.
export default function TrackingListener() {
  useEffect(() => {
    function onClick(e) {
      const el = e.target.closest?.("a, button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const location = el.dataset.location || "unknown";

      if (href.startsWith("tel:")) {
        trackEvent(EVENTS.PHONE_CLICK, { link_location: location });
      } else if (href.includes("wa.me/")) {
        trackEvent(EVENTS.WHATSAPP_CLICK, { link_location: location });
      } else if (href.startsWith("mailto:")) {
        trackEvent(EVENTS.EMAIL_CLICK, { link_location: location });
      } else if (el.dataset.track === "quote") {
        trackEvent(EVENTS.QUOTE_CLICK, { link_location: location, service: el.dataset.service || "" });
      }

      // Service "Get a quote" links pre-select the service in the enquiry form.
      if (el.dataset.service) {
        window.dispatchEvent(new CustomEvent("cm:select-service", { detail: el.dataset.service }));
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
