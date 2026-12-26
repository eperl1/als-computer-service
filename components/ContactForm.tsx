"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Phone, Send, AlertCircle } from "lucide-react";
import {
  BUSINESS,
  IS_PREVIEW,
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

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  contact: "",
  serviceType: SERVICE_TYPES[0],
  preferredOption: PREFERRED_OPTIONS[0],
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    const trimmedContact = values.contact.trim();
    if (!trimmedContact) {
      nextErrors.contact = "Please enter a phone number or email address.";
    } else {
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
      const digitCount = trimmedContact.replace(/\D/g, "").length;
      const looksLikePhone = digitCount >= 7;
      if (!looksLikeEmail && !looksLikePhone) {
        nextErrors.contact = "Please enter a valid phone number or email address.";
      }
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Please briefly describe the issue or equipment (at least 10 characters).";
    }

    return nextErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900">
              {IS_PREVIEW ? "Request Preview Received" : "Service Request Sent"}
            </h3>
            {IS_PREVIEW ? (
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                <strong className="font-semibold text-slate-900">
                  Preview Mode:
                </strong>{" "}
                On the live site, this request goes directly to{" "}
                <a
                  href={BUSINESS.emailHref}
                  className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800"
                >
                  {BUSINESS.email}
                </a>
                .
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                Thank you, {form.name}. Your request has been received and we will
                follow up shortly.
              </p>
            )}

            <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900 mb-1.5">Request Summary</p>
              <ul className="space-y-1">
                <li>
                  <span className="text-slate-500">Name:</span> {form.name}
                </li>
                <li>
                  <span className="text-slate-500">Contact:</span> {form.contact}
                </li>
                <li>
                  <span className="text-slate-500">Service:</span> {form.serviceType}
                </li>
                <li>
                  <span className="text-slate-500">Preference:</span>{" "}
                  {form.preferredOption}
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Send Another Request
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Sarah Tremblay"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
              errors.name
                ? "border-red-400 focus:border-red-500"
                : "border-slate-300 focus:border-blue-700"
            }`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone or Email */}
        <div>
          <label
            htmlFor="contact-info"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Phone or Email <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-info"
            name="contact"
            type="text"
            placeholder="613-555-0199 or you@example.com"
            value={form.contact}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, contact: e.target.value }));
              if (errors.contact)
                setErrors((prev) => ({ ...prev, contact: undefined }));
            }}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? "contact-info-error" : undefined}
            className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
              errors.contact
                ? "border-red-400 focus:border-red-500"
                : "border-slate-300 focus:border-blue-700"
            }`}
          />
          {errors.contact && (
            <p
              id="contact-info-error"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.contact}
            </p>
          )}
        </div>

        {/* Service Type */}
        <div>
          <label
            htmlFor="service-type"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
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
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Option */}
        <div>
          <label
            htmlFor="preferred-option"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Preferred Service Option
          </label>
          <select
            id="preferred-option"
            name="preferredOption"
            value={form.preferredOption}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, preferredOption: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
          >
            {PREFERRED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-slate-800"
        >
          How can we help? <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell us your printer or computer model, the symptoms you are seeing, and your preferred time..."
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message)
              setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${
            errors.message
              ? "border-red-400 focus:border-red-500"
              : "border-slate-300 focus:border-blue-700"
          }`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Request Service Call
        </button>

        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          Or email{" "}
          <a
            href={BUSINESS.emailHref}
            className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-blue-700"
          >
            {BUSINESS.email}
          </a>
        </p>
      </div>
    </form>
  );
}
