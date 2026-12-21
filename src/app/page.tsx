import { CallToAction } from "@/components/call-to-action";
import { Audiences } from "@/components/home/audiences";
import { Founder } from "@/components/home/founder";
import { Hero } from "@/components/home/hero";
import { callsToAction } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Audiences />
      <Founder />
      <CallToAction {...callsToAction.home} flush />
    </>
  );
}
