import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action";
import { ArrowRightIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Delivery } from "@/components/programs/delivery";
import { ProgramGroups } from "@/components/programs/program-groups";
import { WhyAscend } from "@/components/programs/why-ascend";
import { ButtonLink } from "@/components/ui";
import { callsToAction, programsPage, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description: programsPage.lede,
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero title={programsPage.title} lede={programsPage.lede}>
        <ButtonLink href={site.contactHref} variant="accent">
          Request a Program
          <ArrowRightIcon className="size-[18px]" />
        </ButtonLink>
      </PageHero>
      <ProgramGroups />
      <Delivery />
      <WhyAscend />
      <CallToAction {...callsToAction.programs} tone="light" />
    </>
  );
}
