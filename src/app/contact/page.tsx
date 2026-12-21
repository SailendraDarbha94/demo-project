import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/contact-details";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { Faq } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui";
import { contactPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPage.lede,
};

export default function ContactPage() {
  return (
    <>
      <PageHero title={contactPage.title} lede={contactPage.lede} />

      <section className="py-12 lg:py-22">
        <Container className="grid gap-11 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <ContactDetails />

          <div
            id="enquiry"
            className="flex scroll-mt-6 flex-col gap-5 rounded-[20px] border border-line bg-white p-5 lg:gap-7 lg:rounded-3xl lg:p-10"
          >
            <h2 className="font-serif text-[26px] font-semibold leading-[1.12] tracking-[-0.01em] text-ink lg:text-[32px]">
              {contactPage.formTitle}
            </h2>
            <EnquiryForm />
          </div>
        </Container>
      </section>

      <Faq />
    </>
  );
}
