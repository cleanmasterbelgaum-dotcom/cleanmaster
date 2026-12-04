import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import { business, services } from "@/lib/site";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/lib/schema";
import ServiceIcon from "@/components/ServiceIcon";
import Contact from "@/components/Contact";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const title = service.keyword;
  const description = `${service.short} Contact Clean Master Facility Services in Belagavi for a free quote.`;
  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${title} | Clean Master`, description, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <section className="border-b border-line bg-brand-50/60">
        <div className="container-x py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/" className="hover:text-brand-600">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
              <li><Link href="/#services" className="hover:text-brand-600">Services</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
              <li aria-current="page" className="font-medium text-navy-900">{service.title}</li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
                <ServiceIcon name={service.icon} className="h-6 w-6" />
              </span>
              <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-navy-900 sm:text-4xl">{service.keyword}</h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">{service.intro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" data-track="quote" data-location="service_page" data-service={service.title} className="btn-primary px-6">
                  Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={business.phoneHref} data-location="service_page" className="btn-outline px-6">
                  <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" /> Call {business.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-base font-bold text-navy-900">What we cover</h2>
              <ul className="mt-4 space-y-2.5">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy-800">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line pt-4 text-xs text-muted">The exact scope is confirmed with you before the work begins.</p>
            </div>
          </div>
        </div>
      </section>

      <Contact defaultService={service.title} title={`Get a Free Quote for ${service.title}`} />

      <section aria-labelledby="other-services" className="pb-16">
        <div className="container-x">
          <h2 id="other-services" className="text-lg font-bold text-navy-900">Other cleaning services in Belgaum</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card flex items-center gap-3 p-4 text-sm font-semibold text-navy-900 transition-colors hover:border-brand-500 hover:text-brand-600"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-600">
                    <ServiceIcon name={s.icon} className="h-4 w-4" />
                  </span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
