import { ExternalLink, Quote, Star } from "lucide-react";
import { business, reviews } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const hasReviews = reviews.length > 0;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section bg-linear-to-b from-amber-50 to-orange-50">
      <div className="container-x">
        <SectionHeading
          id="reviews-title"
          eyebrow="Google Reviews"
          title="What Our Customers Say"
          text={hasReviews ? "Excerpts from reviews customers have left for Clean Master on Google." : "Customer reviews will appear here soon."}
        />

        {hasReviews ? (
          <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-xl border-t-4 border-amber-400 bg-white p-5 shadow-[0_10px_30px_-18px_rgba(11,37,69,0.35)]">
                <div className="flex items-center justify-between">
                  <Stars rating={r.rating} />
                  <Quote className="h-5 w-5 text-amber-300" aria-hidden="true" />
                </div>
                <blockquote className="mt-3 text-[15px] leading-relaxed text-navy-900">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-auto flex items-center gap-2.5 pt-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-brand-600 to-cyan-500 text-xs font-bold text-white" aria-hidden="true">
                    {r.name.charAt(0)}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-navy-900">{r.name}</span>
                    <span className="block text-xs text-muted">Google review</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        ) : (
          <div className="mx-auto mt-10 max-w-lg rounded-xl border-2 border-dashed border-amber-300 bg-white/70 p-8 text-center text-sm text-muted">
            Verified Google reviews can be added in <code className="text-navy-900">lib/site.js</code>.
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href={business.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-navy-900"
          >
            Read all reviews
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
