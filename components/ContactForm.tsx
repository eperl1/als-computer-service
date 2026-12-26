"use client";

import { useState, type FormEvent } from "react";
import {
  BUSINESS,
  PREFERRED_OPTIONS,
  SERVICE_TYPES,
} from "@/lib/site-config";

interface FormState {
  name: string;
  contact: string;
  serviceType: string;
  preferredOption: string;
  message: string;
}

type FieldKey = "name" | "contact" | "message";
type FormErrors = Partial<Record<FieldKey, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  contact: "",
  serviceType: SERVICE_TYPES[0],
  preferredOption: PREFERRED_OPTIONS[0],
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Enter your name.";
    }

    const trimmedContact = values.contact.trim();
    if (!trimmedContact) {
      nextErrors.contact = "Enter a phone number or email address.";
    } else {
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
      const digitCount = trimmedContact.replace(/\D/g, "").length;
      if (!looksLikeEmail && digitCount < 7) {
        nextErrors.contact = "Enter a valid 7-or-10-digit phone number or email.";
      }
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Briefly describe the printer or computer problem (at least 10 characters).";
    }

    return nextErrors;
  }

  const allErrors = validate(form);
  const visibleErrors: FormErrors = {
    name: submittedOnce || touched.name ? allErrors.name : undefined,
    contact: submittedOnce || touched.contact ? allErrors.contact : undefined,
    message: submittedOnce || touched.message ? allErrors.message : undefined,
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedOnce(true);

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    setSubmitted(true);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setTouched({});
    setSubmittedOnce(false);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-none border-t-2 border-[#141413] bg-[#F1EFEA] p-6 sm:p-8"
      >
        <h3 className="font-serif text-xl font-semibold text-[#141413]">
          Service request received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
          Thank you, {form.name}. We have your details and will follow up shortly.
          If you need urgent same-day scheduling, call{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold tabular-nums text-[#141413] underline underline-offset-4"
          >
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>

        <dl className="mt-5 divide-y divide-[#D6D3CD] border-y border-[#D6D3CD] text-sm">
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#57534E]">Contact</dt>
            <dd className="font-medium text-[#141413]">{form.contact}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#57534E]">Service</dt>
            <dd className="font-medium text-[#141413]">{form.serviceType}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-[#57534E]">Option</dt>
            <dd className="font-medium text-[#141413]">{form.preferredOption}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-none border border-[#141413] bg-white px-4 py-2.5 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#FAF9F6]"
          >
            Send another request
          </button>
          <a
            href={BUSINESS.phoneHref}
            className="rounded-none bg-[#0F2942] px-4 py-2.5 text-sm font-semibold tabular-nums text-white transition-colors hover:bg-[#173A5C]"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }

  const baseInputClass =
    "w-full rounded-none border bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#57534E]/60 transition-colors focus:outline-none focus:ring-1";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-semibold text-[#141413]"
          >
            Name <span className="text-[#0F2942]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
            onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
            aria-invalid={Boolean(visibleErrors.name)}
            aria-describedby={
              visibleErrors.name ? "contact-name-error" : undefined
            }
            className={`${baseInputClass} ${
              visibleErrors.name
                ? "border-red-700 focus:border-red-700 focus:ring-red-700"
                : "border-[#D6D3CD] focus:border-[#0F2942] focus:ring-[#0F2942]"
            }`}
          />
          {visibleErrors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {visibleErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-info"
            className="mb-1.5 block text-sm font-semibold text-[#141413]"
          >
            Phone or Email <span className="text-[#0F2942]">*</span>
          </label>
          <input
            id="contact-info"
            name="contact"
            type="text"
            placeholder="613-555-0199 or email"
            value={form.contact}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, contact: e.target.value }))
            }
            onBlur={() => setTouched((prev) => ({ ...prev, contact: true }))}
            aria-invalid={Boolean(visibleErrors.contact)}
            aria-describedby={
              visibleErrors.contact ? "contact-info-error" : undefined
            }
            className={`${baseInputClass} ${
              visibleErrors.contact
                ? "border-red-700 focus:border-red-700 focus:ring-red-700"
                : "border-[#D6D3CD] focus:border-[#0F2942] focus:ring-[#0F2942]"
            }`}
          />
          {visibleErrors.contact && (
            <p
              id="contact-info-error"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {visibleErrors.contact}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="service-type"
            className="mb-1.5 block text-sm font-semibold text-[#141413]"
          >
            Service Type
          </label>
          <select
            id="service-type"
            name="serviceType"
            value={form.serviceType}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, serviceType: e.target.value }))
            }
            className={`${baseInputClass} border-[#D6D3CD] focus:border-[#0F2942] focus:ring-[#0F2942]`}
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="preferred-option"
            className="mb-1.5 block text-sm font-semibold text-[#141413]"
          >
            Preferred Option
          </label>
          <select
            id="preferred-option"
            name="preferredOption"
            value={form.preferredOption}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, preferredOption: e.target.value }))
            }
            className={`${baseInputClass} border-[#D6D3CD] focus:border-[#0F2942] focus:ring-[#0F2942]`}
          >
            {PREFERRED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-[#141413]"
        >
          Equipment &amp; Problem Details <span className="text-[#0F2942]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Printer or PC make/model, error code or symptoms, and preferred day/time..."
          value={form.message}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, message: e.target.value }))
          }
          onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
          aria-invalid={Boolean(visibleErrors.message)}
          aria-describedby={
            visibleErrors.message ? "contact-message-error" : undefined
          }
          className={`${baseInputClass} ${
            visibleErrors.message
              ? "border-red-700 focus:border-red-700 focus:ring-red-700"
              : "border-[#D6D3CD] focus:border-[#0F2942] focus:ring-[#0F2942]"
          }`}
        />
        {visibleErrors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {visibleErrors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-none bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#173A5C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
        >
          Send Service Request
        </button>

        <p className="text-xs text-[#57534E]">
          Direct email:{" "}
          <a
            href={BUSINESS.emailHref}
            className="font-medium text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:decoration-[#141413]"
          >
            {BUSINESS.email}
          </a>
        </p>
      </div>
    </form>
  );
}
