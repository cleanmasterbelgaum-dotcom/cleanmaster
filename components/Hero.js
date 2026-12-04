import Image from "next/image";
import { ArrowRight, Building2, MapPin, Phone, Sparkles, UserCheck } from "lucide-react";
import { business } from "@/lib/site";

const trust = [
  { icon: Building2, text: "Homes, offices & commercial spaces", tone: "bg-sky-100 text-sky-700" },
  { icon: UserCheck, text: "Monthly housekeeping staff", tone: "bg-emerald-100 text-emerald-700" },
  { icon: MapPin, text: "Local team based in Belagavi", tone: "bg-amber-100 text-amber-700" },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-sky-50"
    >
      {/* Background photo: decorative, so empty alt. Overlay keeps the text readable. */}
      <Image
        src="/images/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-navy-950/85 via-navy-900/55 to-transparent max-lg:bg-navy-950/70"
      />

      <div className="container-x relative grid items-center gap-10 py-10 sm:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-14">
        {/* White text on the navy wash; a soft shadow on the heading and paragraph keeps them crisp over the photo. */}
        <div>
          <p className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Professional Cleaning Services
          </p>
          <h1 id="hero-title" className="mt-4 text-[2rem] leading-[1.15] font-extrabold tracking-tight text-white [text-shadow:0_2px_10px_rgba(7,26,51,0.45)] sm:text-[2.6rem] lg:text-[3rem]">
            Professional Cleaning Services in <span className="text-cyan-300">Belgaum</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed font-medium text-white/90 [text-shadow:0_1px_6px_rgba(7,26,51,0.5)] sm:text-base">
            Experience spotless homes and workplaces with Clean Master Facility Services. We provide professional deep cleaning, house cleaning,
            sofa cleaning, carpet cleaning, office cleaning and water tank cleaning services.
          </p>

          <div className="mt-7 flex gap-2.5 sm:gap-3">
            <a href="#contact" data-track="quote" data-location="hero" className="btn-primary flex-1 px-3 text-[13px] sm:flex-none sm:px-6 sm:text-sm">
              Get a Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={business.phoneHref} data-location="hero" className="btn-outline flex-1 px-3 text-[13px] shadow-sm sm:flex-none sm:px-6 sm:text-sm">
              <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {/* Short label on mobile so both buttons fit on one line. */}
              <span className="sm:hidden">Call Now</span>
              <span className="hidden sm:inline">Call {business.phoneDisplay}</span>
            </a>
          </div>

          <ul className="mt-8 hidden flex-wrap gap-2.5 sm:flex">
            {trust.map(({ icon: Icon, text, tone }) => (
              <li
                key={text}
                className="flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-3.5 pl-1.5 text-[13px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm"
              >
                <span className={`grid h-7 w-7 place-items-center rounded-full ${tone}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          {/* Square photo; the "Spotless results" and "Serving Belagavi" badges are part of the image itself. */}
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(11,37,69,0.5)] ring-4 ring-white lg:ml-auto lg:max-w-[500px]">
            <Image
              src="/images/hero-staff.png"
              alt="Clean Master team member in uniform cleaning an office wall in Belagavi"
              fill
              priority
              sizes="(min-width: 1024px) 500px, (min-width: 640px) 448px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
