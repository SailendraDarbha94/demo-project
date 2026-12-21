"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode, type SubmitEvent } from "react";
import { formatOptions, site } from "@/lib/content";
import { audienceOptions } from "@/lib/programs";
import { buttonClasses } from "../ui";

const fieldClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-[15px] leading-normal text-ink placeholder:text-muted/70 focus:border-brand lg:text-base";

function Field({
  label,
  htmlFor,
  required = false,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink lg:text-[15px]">
        {label}
        {required && (
          <span aria-hidden="true" className="text-[#c2410c]">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function AudienceSelect({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <select
      id="enquiry-audience"
      name="audience"
      defaultValue={defaultValue}
      className={fieldClass}
    >
      <option value="">Select audience</option>
      {audienceOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

/**
 * The "Request this program" links on the Programs page add `?audience=...`
 * so the menu opens on that audience. Anything else in the URL is ignored.
 */
function AudienceSelectFromUrl() {
  const requested = useSearchParams().get("audience");
  const match = audienceOptions.find((option) => option.value === requested);
  return <AudienceSelect key={match?.value ?? "none"} defaultValue={match?.value} />;
}

/**
 * Enquiry form. There is no server behind it yet: sending opens the visitor's
 * own email app with the enquiry written out and addressed to
 * `site.contact.emailAddress`. Swap `handleSubmit` for a real form service
 * when one is chosen.
 */
export function EnquiryForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const name = value("name");
    const organisation = value("organisation");
    const audience = audienceOptions.find((option) => option.value === value("audience"));
    const format = value("format");
    const message = value("message");

    const lines = [
      `Name: ${name}`,
      ...(organisation ? [`Organisation: ${organisation}`] : []),
      `Phone: ${value("phone")}`,
      `Email: ${value("email")}`,
      ...(audience ? [`Audience: ${audience.label}`] : []),
      ...(format ? [`Preferred format: ${format}`] : []),
      ...(message ? ["", ...message.split(/\r?\n/)] : []),
    ];
    const subject = organisation
      ? `Program enquiry from ${name}, ${organisation}`
      : `Program enquiry from ${name}`;

    window.location.assign(
      `mailto:${site.contact.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`,
    );
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-5">
      <Field label="Name" htmlFor="enquiry-name" required>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          className={fieldClass}
        />
      </Field>
      <Field label="Organisation" htmlFor="enquiry-organisation">
        <input
          id="enquiry-organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          placeholder="School, college or company"
          className={fieldClass}
        />
      </Field>
      <Field label="Phone" htmlFor="enquiry-phone" required>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="Your phone number"
          className={fieldClass}
        />
      </Field>
      <Field label="Email" htmlFor="enquiry-email" required>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="your@email.com"
          className={fieldClass}
        />
      </Field>
      <Field label="Audience" htmlFor="enquiry-audience">
        <Suspense fallback={<AudienceSelect />}>
          <AudienceSelectFromUrl />
        </Suspense>
      </Field>
      <Field label="Preferred Format" htmlFor="enquiry-format">
        <select id="enquiry-format" name="format" defaultValue="" className={fieldClass}>
          <option value="">Select format</option>
          {formatOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message" htmlFor="enquiry-message" className="sm:col-span-2">
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          placeholder="Tell us about your group and what you want them to gain..."
          className={fieldClass}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:col-span-2">
        <button type="submit" className={buttonClasses({ className: "w-full cursor-pointer" })}>
          Send Enquiry
        </button>
        <p role="status" className="text-center text-[13px] leading-normal text-muted lg:text-sm">
          {opened ? (
            <>
              Your email app should now be open with your enquiry ready to send. If nothing
              opened, write to{" "}
              <a
                href={`mailto:${site.contact.emailAddress}`}
                className="font-medium text-brand underline"
              >
                {site.contact.email}
              </a>{" "}
              or call{" "}
              <a href={site.contact.phoneHref} className="font-medium text-brand underline">
                {site.contact.phone}
              </a>
              .
            </>
          ) : (
            "Sending opens your email app with the enquiry filled in."
          )}
        </p>
      </div>
    </form>
  );
}
