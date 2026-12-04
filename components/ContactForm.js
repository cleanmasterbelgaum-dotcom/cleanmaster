"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { business, services, whatsappLink } from "@/lib/site";
import { EVENTS, trackEvent } from "@/lib/tracking";

const initial = { name: "", phone: "", service: "", location: "", message: "", company: "" };
const PHONE_RE = /^(\+?91)?0?[6-9]\d{9}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!PHONE_RE.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Please enter a valid 10-digit mobile number.";
  if (!v.service) e.service = "Please select a service.";
  if (v.location.trim().length < 2) e.location = "Please enter your area or location.";
  return e;
}

function Field({ id, label, error, children, optional }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-navy-900">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

// `idPrefix` keeps element ids unique when the form is rendered twice (page section + popup).
// `compact` tightens spacing for the popup version of the form.
export default function ContactForm({ defaultService = "", idPrefix = "", compact = false }) {
  const fid = (k) => `${idPrefix}${k}`;
  const [values, setValues] = useState({ ...initial, service: defaultService });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);

  // "Get a quote" links elsewhere on the page can pre-select the service.
  useEffect(() => {
    const onSelect = (e) => {
      if (services.some((s) => s.title === e.detail)) setValues((v) => ({ ...v, service: e.detail }));
    };
    window.addEventListener("cm:select-service", onSelect);
    return () => window.removeEventListener("cm:select-service", onSelect);
  }, []);

  const update = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        trackEvent(EVENTS.FORM_SUBMIT, { form_name: "quote_request", service: values.service });
        setStatus("success");
        setValues({ ...initial });
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(
        data.error === "not_configured" || data.error === "delivery_failed"
          ? "We couldn't send your enquiry online right now."
          : "Please check the highlighted fields and try again."
      );
      setStatus("error");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const waText = `Hi Clean Master, I would like a quote.\nName: ${values.name}\nService: ${values.service}\nLocation: ${values.location}${
    values.message ? `\nDetails: ${values.message}` : ""
  }`;

  if (status === "success") {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-bold text-navy-900">Thank you! Your enquiry has been sent.</h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Our team will contact you shortly. For urgent requirements, call us on{" "}
          <a href={business.phoneHref} data-location="form_success" className="font-semibold text-brand-600">
            {business.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
          Send another enquiry
        </button>
      </div>
    );
  }

  const invalid = (k) => (errors[k] ? true : undefined);
  const describedBy = (k) => (errors[k] ? `${fid(k)}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={`grid grid-cols-2 [&>*]:min-w-0 ${compact ? "gap-3 [&_.field]:py-2" : "gap-x-3 gap-y-3.5 sm:gap-4"}`} aria-label="Request a free quote">
      <Field id={fid("name")} label="Full Name" error={errors.name}>
        <input id={fid("name")} name="name" type="text" autoComplete="name" className="field" placeholder="Your name"
          value={values.name} onChange={update("name")} aria-invalid={invalid("name")} aria-describedby={describedBy("name")} required />
      </Field>

      <Field id={fid("phone")} label="Phone Number" error={errors.phone}>
        <input id={fid("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="Mobile number"
          value={values.phone} onChange={update("phone")} aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} required />
      </Field>

      <Field id={fid("service")} label="Service Required" error={errors.service}>
        <div className="relative">
          <select id={fid("service")} name="service" className="field appearance-none pr-9"
            value={values.service} onChange={update("service")} aria-invalid={invalid("service")} aria-describedby={describedBy("service")} required>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Other">Other</option>
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        </div>
      </Field>

      <Field id={fid("location")} label="Location" error={errors.location}>
        <input id={fid("location")} name="location" type="text" autoComplete="address-level2" className="field" placeholder="Your area"
          value={values.location} onChange={update("location")} aria-invalid={invalid("location")} aria-describedby={describedBy("location")} required />
      </Field>

      <div className="col-span-2">
        <Field id={fid("message")} label="Message" optional>
          <textarea id={fid("message")} name="message" rows={compact ? 2 : 3} className="field resize-none" placeholder="Tell us about the space or any specific requirements"
            value={values.message} onChange={update("message")} maxLength={1000} />
        </Field>
      </div>

      {/* Honeypot for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fid("company")}>Company</label>
        <input id={fid("company")} name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={update("company")} />
      </div>

      {status === "error" && serverError ? (
        <div role="alert" className="flex gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800 col-span-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-medium">{serverError}</p>
            <p className="mt-1 text-red-700">
              Please{" "}
              <a href={business.phoneHref} data-location="form_error" className="font-semibold underline">call {business.phoneDisplay}</a>{" "}
              or{" "}
              <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" data-location="form_error" className="font-semibold underline">
                send these details on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="col-span-2">
        <button type="submit" disabled={status === "submitting"} className={`btn-primary w-full disabled:cursor-wait disabled:opacity-70 ${compact ? "py-2.5" : "py-3.5"}`}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" /> Request a Free Quote
            </>
          )}
        </button>
        <p className="mt-2.5 text-center text-xs text-muted">We only use your details to respond to your enquiry.</p>
      </div>
    </form>
  );
}
