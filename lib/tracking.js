// Conversion tracking helpers. Events go to window.dataLayer, which Google Tag Manager reads.
// In GTM, create Custom Event triggers for these event names and attach your
// Google Ads conversion / GA4 tags to them. No IDs are hard-coded here.

export const EVENTS = {
  FORM_SUBMIT: "generate_lead",
  PHONE_CLICK: "phone_click",
  WHATSAPP_CLICK: "whatsapp_click",
  QUOTE_CLICK: "quote_cta_click",
  EMAIL_CLICK: "email_click",
};

export function trackEvent(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
