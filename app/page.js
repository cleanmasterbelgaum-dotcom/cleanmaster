import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import CleaningProcess from "@/components/CleaningProcess";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { JsonLd, faqSchema, localBusinessSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema()} />
      <Hero />
      <Services />
      <WhyChooseUs />
      <About />
      <CleaningProcess />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
