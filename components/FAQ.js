import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import SectionHeading from "./SectionHeading";

// Native <details> accordion: accessible, crawlable and needs no client JavaScript.
export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-linear-to-b from-sky-50 to-white">
      <div className="container-x max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-xl border-l-4 border-cyan-500 bg-white px-5 shadow-sm open:border-brand-600 open:shadow-md" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[15px] font-semibold text-navy-900">{f.q}</h3>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-100 text-cyan-700 transition-transform duration-200 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
