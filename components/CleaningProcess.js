import { CalendarCheck, FileText, MessageSquareText, PhoneCall } from "lucide-react";
import Reveal from "./Reveal";
import Image from "next/image";

const steps = [
  { icon: PhoneCall, title: "Contact Our Team", text: "Call, WhatsApp or send us an enquiry.", tone: "text-sky-600" },
  { icon: MessageSquareText, title: "Discuss Your Cleaning Needs", text: "Tell us about your space and requirements.", tone: "text-emerald-600" },
  { icon: FileText, title: "Get Your Service Quote", text: "Receive a clear quote for the work.", tone: "text-amber-600" },
  { icon: CalendarCheck, title: "Enjoy a Cleaner Space", text: "Our team cleans at the scheduled time.", tone: "text-violet-600" },
];

export default function CleaningProcess() {
  return (
    <section aria-labelledby="process-title" className="section relative isolate overflow-hidden bg-sky-700 text-white">
      {/* Decorative background photo; the navy tint keeps the white text readable while the photo shows through. */}
      <Image src="/images/process-bg.png" alt="" fill sizes="100vw" quality={90} className="-z-10 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-navy-900/65 via-navy-900/40 to-navy-900/60" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-white uppercase">How It Works</p>
          <h2 id="process-title" className="mt-2 text-2xl font-bold tracking-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.45)] sm:text-3xl">
            Our Simple Cleaning Process
          </h2>
        </div>
        {/* Mobile/tablet: 2x2 glass cards. Desktop: open row joined by a dashed line. */}
        <Reveal as="ol" className="relative mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden border-t-2 border-dashed border-white/40 lg:block" />
          {steps.map(({ icon: Icon, title, text, tone }, i) => (
            <li
              key={title}
              className="relative rounded-xl bg-white/12 p-4 text-center ring-1 ring-white/25 backdrop-blur-md lg:bg-transparent lg:p-0 lg:ring-0 lg:backdrop-blur-none"
            >
              <span className={`relative mx-auto grid h-11 w-11 place-items-center rounded-full bg-white shadow-lg lg:h-14 lg:w-14 ${tone}`}>
                <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" strokeWidth={1.9} />
                <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-amber-400 text-[10px] lg:h-6 lg:w-6 lg:text-[11px] font-extrabold text-navy-900">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-3 text-[13px] leading-snug font-bold sm:text-[15px] lg:mt-4 [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed font-medium text-white sm:text-sm [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">{text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
