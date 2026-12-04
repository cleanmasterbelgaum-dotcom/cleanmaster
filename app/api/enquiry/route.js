import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { services } from "@/lib/site";

export const runtime = "nodejs";

// Receives enquiry form submissions and emails them via Gmail SMTP
// (SMTP_USER / SMTP_PASS / ENQUIRY_TO_EMAIL). Optionally also forwards them to
// ENQUIRY_WEBHOOK_URL. If neither is configured, it returns 503 so the form
// never shows a fake success message.

const serviceTitles = new Set([...services.map((s) => s.title), "Other"]);

function clean(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function sendEmail(data) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS.replace(/\s/g, "");
  const to = process.env.ENQUIRY_TO_EMAIL || user;
  const port = Number(process.env.SMTP_PORT || 465);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Location", data.location],
    ["Message", data.message || "-"],
  ];
  const submitted = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nSubmitted: ${submitted}`;
  const html = `<h2 style="font-family:Arial,sans-serif">New enquiry from website</h2>
<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="font-weight:bold;border:1px solid #ddd;background:#f6f8fa">${k}</td><td style="border:1px solid #ddd">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("")}</table>
<p style="font-family:Arial,sans-serif;color:#888;font-size:12px">Submitted: ${submitted}</p>`;

  await transporter.sendMail({
    from: `"Clean Master Website" <${user}>`,
    to,
    subject: `New Enquiry: ${data.service} - ${data.name}`,
    text,
    html,
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field: real visitors never fill it in.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });

  const data = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20).replace(/[\s-]/g, ""),
    service: clean(body.service, 80),
    location: clean(body.location, 120),
    message: clean(body.message, 1000),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!/^(\+?91)?0?[6-9]\d{9}$/.test(data.phone)) errors.phone = "Please enter a valid 10-digit mobile number.";
  if (!serviceTitles.has(data.service)) errors.service = "Please select a service.";
  if (data.location.length < 2) errors.location = "Please enter your area or location.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const emailEnabled = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!emailEnabled && !webhook) {
    console.warn("[enquiry] SMTP and ENQUIRY_WEBHOOK_URL are not set; submission was not delivered.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    if (emailEnabled) await sendEmail(data);
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "landing-page", submittedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    }
  } catch (err) {
    console.error("[enquiry] delivery failed:", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
