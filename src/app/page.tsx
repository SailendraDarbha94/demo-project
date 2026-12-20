import { About } from "@/components/home/about";
import { CallToAction } from "@/components/home/cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ProgramsSection } from "@/components/home/programs-section";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProgramsSection />
      <HowItWorks />
      <About />
      <Testimonials />
      <CallToAction />
    </>
  );
}
