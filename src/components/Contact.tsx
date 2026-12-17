"use client";

import React, { useState } from "react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const { contact, fullName, identity, location, linkedinUrl, contactFormEndpoint } =
    profileData;

  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<"info" | "success" | "error" | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (form: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusKind("error");
      setStatusMessage("Please review the highlighted fields before continuing.");
      return;
    }

    if (!contactFormEndpoint) {
      setStatusKind("info");
      setStatusMessage(
        "Your details passed validation. Direct form delivery is not yet connected to a backend endpoint — configure contactFormEndpoint in src/data/profile.ts or reach out directly via LinkedIn."
      );
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch(contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setValues(initialValues);
      setStatusKind("success");
      setStatusMessage("Thank you. Your inquiry has been transmitted.");
    } catch {
      setStatusKind("error");
      setStatusMessage(
        "Unable to deliver the message right now. Please connect via LinkedIn instead."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(linkedinUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-28 lg:py-36 border-b border-hairline bg-charcoal"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          description={contact.supportingCopy}
          align="split"
        />

        <div id="contact-heading" className="sr-only">
          {contact.heading}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-8">
            <div className="border border-hairline bg-card p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-eyebrow text-muted">
                  Executive Contact Card
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-ink">
                  {fullName}
                </h3>
                <p className="mt-1 text-sm text-silver">{identity}</p>
                <p className="mt-1 text-sm text-muted">{location}</p>
              </div>

              <div className="border-t border-hairline pt-6 space-y-3">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between border border-ink bg-ink px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-highlight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>Connect on LinkedIn</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={handleCopyProfileLink}
                  className="flex w-full items-center justify-between border border-hairline bg-charcoal px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-silver transition-colors hover:border-ink hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>
                    {copied ? "LinkedIn URL Copied" : "Copy LinkedIn Profile Link"}
                  </span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="4.5"
                      y="4.5"
                      width="7.5"
                      height="7.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M9.5 4.5V2H2V9.5H4.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              {contact.closingStatement}
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-hairline bg-card p-7 sm:p-9 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                <p className="font-display text-base font-medium text-ink">
                  Send an Inquiry
                </p>
                {!contactFormEndpoint ? (
                  <span className="text-[10px] uppercase tracking-eyebrow text-muted">
                    Frontend Validation Mode
                  </span>
                ) : null}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-silver mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your full name"
                    className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-silver">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.14em] text-silver mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="name@organization.com"
                    className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-silver">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-medium uppercase tracking-[0.14em] text-silver mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Business intelligence, MIS reporting, or collaboration"
                  className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-silver">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.14em] text-silver mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share the context of your inquiry..."
                  className="w-full resize-y border border-hairline bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-silver">{errors.message}</p>
                ) : null}
              </div>

              {statusMessage ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={[
                    "border px-4 py-3.5 text-xs leading-relaxed",
                    statusKind === "success"
                      ? "border-ink/50 bg-elevated text-ink"
                      : "border-hairline bg-obsidian text-silver",
                  ].join(" ")}
                >
                  {statusMessage}
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center border border-ink bg-ink px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-highlight disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {isSubmitting
                    ? "Sending..."
                    : contactFormEndpoint
                      ? "Send Message"
                      : "Validate Inquiry"}
                </button>

                {!contactFormEndpoint ? (
                  <p className="text-[11px] text-muted">
                    Backend endpoint not configured — connects cleanly once{" "}
                    <code className="text-silver">contactFormEndpoint</code> is set.
                  </p>
                ) : null}
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
