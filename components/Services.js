import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { services } from "@/lib/site";
import ServiceIcon from "./ServiceIcon";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Bubbles from "./Bubbles";

// One colour per card for the icon box (full class strings so Tailwind can detect them).
const tones = [
  { card: "bg-sky-700" },
  { card: "bg-emerald-700" },
  { card: "bg-amber-700" },
  { card: "bg-violet-700" },
  { card: "bg-indigo-700" },
  { card: "bg-cyan-700" },
  { card: "bg-rose-700" },
  { card: "bg-teal-700" },
];

// Optional background photo per service card (keyed by slug). Add more entries to give other cards a photo.
// `overlay` is a light wash on the text side only, so the photo stays clear on the right and the black text stays readable.
const cardImages = {
  "deep-cleaning": {
    src: "/images/card-deep-cleaning.png",
    overlay: "from-sky-50/95 via-white/70 to-transparent",
  },
  "home-cleaning": {
    src: "/images/card-home-cleaning.png",
    overlay: "from-emerald-50/95 via-white/70 to-transparent",
  },
  "sofa-cleaning": {
    src: "/images/card-sofa-cleaning.png",
    overlay: "from-amber-50/95 via-white/70 to-transparent",
  },
  "carpet-cleaning": {
    src: "/images/card-carpet-cleaning.png",
    overlay: "from-violet-50/95 via-white/70 to-transparent",
  },
  "office-cleaning": {
    src: "/images/card-office-cleaning.png",
    overlay: "from-indigo-50/95 via-white/70 to-transparent",
  },
  "water-tank-cleaning": {
    src: "/images/card-water-tank-cleaning.png",
    overlay: "from-cyan-50/95 via-white/70 to-transparent",
  },
  "commercial-cleaning": {
    src: "/images/card-commercial-cleaning.png",
    overlay: "from-rose-50/95 via-white/70 to-transparent",
  },
  housekeeping: {
    src: "/images/card-housekeeping.png",
    overlay: "from-teal-50/95 via-white/70 to-transparent",
  },
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section relative overflow-hidden bg-white">
      <Bubbles tone="aqua" />
      <div className="container-x relative">
        <SectionHeading
          id="services-title"
          eyebrow="Our Services"
          title="Our Professional Cleaning Services"
          text="Residential and commercial cleaning services in Belgaum, planned around your space and requirements."
        />

        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const t = tones[i % tones.length];
            const bg = cardImages[s.slug];
            return (
              <article
                key={s.slug}
                id={`service-${s.slug}`}
                className={`group relative isolate flex min-h-42 scroll-mt-24 flex-col overflow-hidden rounded-xl p-5 text-slate-900 ring-1 ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-14px_rgba(11,37,69,0.45)] ${t.card} ${bg ? "[text-shadow:0_0_6px_rgba(255,255,255,0.9)]" : ""}`}
              >
                {bg ? (
                  <>
                    <Image
                      src={bg.src}
                      alt=""
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                      className="-z-10 object-cover object-right"
                    />
                    <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-linear-to-r ${bg.overlay}`} />
                  </>
                ) : null}
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white shadow-sm ${t.card}`}
                  >
                    <ServiceIcon name={s.icon} />
                  </span>
                  <h3 className="text-[15px] font-bold text-slate-950">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed font-medium text-slate-800">{s.short}</p>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-bold text-slate-950 hover:underline"
                >
                  Learn more<span className="sr-only"> about {s.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}

          <div className="flex min-h-42 flex-col rounded-xl bg-navy-900 p-5 text-white">
            <p className="text-[15px] font-bold">Need something specific?</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              We also handle glass cleaning, machine floor scrubbing, floor acid wash and cleaning at height.
            </p>
            <a
              href="#contact"
              data-track="quote"
              data-location="services_card"
              className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13px] font-semibold text-white hover:text-brand-100"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              Ask for a custom quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
