import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import Bubbles from "./Bubbles";

const points = ["Homes & apartments", "Offices & workplaces", "Schools & institutes", "Shops & industrial premises"];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative overflow-hidden bg-white">
      <Bubbles tone="aqua" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="order-2 pb-3 pl-3 lg:order-1">
          <div className="relative">
            <span aria-hidden="true" className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl bg-linear-to-br from-cyan-400 to-emerald-400" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_50px_-24px_rgba(11,37,69,0.35)]">
              <Image
                src="/images/team.jpeg"
                alt="Clean Master Facility Services cleaning and housekeeping staff in Belagavi"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.05}>
          <p className="eyebrow">About Us</p>
          <h2 id="about-title" className="h2">
            Your Trusted Cleaning Service Partner in Belgaum
          </h2>
          <p className="lead">
            Clean Master Facility Services is a Belagavi-based cleaning and housekeeping company. We provide cleaning solutions tailored to the
            needs of homes, offices and commercial spaces, from one-time deep cleaning to monthly housekeeping staff.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Our mission is to deliver cleaning and housekeeping services that meet and exceed our clients&rsquo; expectations, with a focus on
            quality, care and customer satisfaction.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm font-medium text-navy-800">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                  <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#contact" data-track="quote" data-location="about" className="btn-primary mt-7">
            Discuss Your Requirements
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
