import type { Metadata } from "next";
import { Story } from "@/components/about/story";
import { Team } from "@/components/about/team";
import { Values } from "@/components/about/values";
import { CallToAction } from "@/components/call-to-action";
import { PageHero } from "@/components/page-hero";
import { aboutPage, callsToAction } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: aboutPage.lede,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title={aboutPage.title} lede={aboutPage.lede} />
      <Story />
      <Values />
      <Team />
      <CallToAction {...callsToAction.about} tone="light" />
    </>
  );
}
