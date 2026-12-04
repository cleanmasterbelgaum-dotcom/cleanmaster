import { business, fullAddress } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Clean Master Facility Services collects and uses the information you share through this website.",
  alternates: { canonical: "/privacy-policy" },
};

// NOTE: Generic starting point. Have it reviewed against your actual data practices before publishing.
export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy-900">Privacy Policy</h1>
        <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-navy-900">
          <p>
            This policy explains how {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles the information you provide when you use this website.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you submit an enquiry, we collect the details you enter: your name, phone number, the service you need, your location and any message
            you include. If analytics or advertising tools are enabled, they may collect anonymous usage data such as pages visited and buttons clicked.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your details only to respond to your enquiry, prepare a quote and provide the services you request. We do not sell your personal
            information.
          </p>
          <h2>Cookies and analytics</h2>
          <p>
            This website may use Google Tag Manager, Google Analytics and Google Ads to understand how visitors use the site and to measure enquiries.
            These services may set cookies. You can control cookies through your browser settings.
          </p>
          <h2>Contact</h2>
          <p>
            For any questions about this policy or your data, contact us at{" "}
            <a href={`mailto:${business.email}`} className="font-medium text-brand-600">{business.email}</a>, call{" "}
            <a href={business.phoneHref} className="font-medium text-brand-600">{business.phoneDisplay}</a>, or write to us at {fullAddress}.
          </p>
        </div>
      </div>
    </section>
  );
}
