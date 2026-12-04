import { BadgeCheck, Building2, ShieldCheck, SlidersHorizontal } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Professional Cleaning Solutions",
    text: "A trained team and the right equipment for detailed, thorough results.",
    tone: "bg-sky-500",
    bar: "bg-sky-500",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Cleaning Services",
    text: "Clear communication and dependable service from enquiry to completion.",
    tone: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Cleaning",
    text: "One team for homes, apartments, offices, schools and commercial premises.",
    tone: "bg-amber-500",
    bar: "bg-amber-500",
  },
  {
    icon: SlidersHorizontal,
    title: "Customized Cleaning Requirements",
    text: "Services planned around your space, schedule and specific needs.",
    tone: "bg-violet-500",
    bar: "bg-violet-500",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section bg-linear-to-b from-emerald-50 to-cyan-50">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why Choose Us" title="Why Choose Clean Master?" />
        {/* Mobile: horizontal swipe row with snap (next card peeks in). Tablet/desktop: regular grid. */}
        <Reveal className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {benefits.map(({ icon: Icon, title, text, tone, bar }) => (
            <div
              key={title}
              className="relative w-[78%] shrink-0 snap-start overflow-hidden rounded-xl bg-white p-5 shadow-[0_10px_30px_-18px_rgba(11,37,69,0.35)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${bar}`} />
              <span className={`grid h-11 w-11 place-items-center rounded-xl text-white shadow-sm ${tone}`}>
                <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={2} />
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-navy-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
