"use client";

import { useState, type FormEvent } from "react";

import { profile, contact } from "@/lib/data";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE_LENGTH = 2000;

interface ContactFormProps {
  dark?: boolean;
}

export default function ContactForm({ dark = false }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "opening" | "success">("idle");

  const inputClass = dark
    ? "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 min-h-[44px] font-body-md text-body-md text-white placeholder:text-white/40 outline-none transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-white/30"
    : "w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 min-h-[44px] font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-primary";

  const labelClass = dark
    ? "ml-0.5 font-label-caps text-label-caps text-white/50"
    : "ml-0.5 font-label-caps text-label-caps text-secondary";

  const errorClass = dark
    ? "ml-0.5 font-label-caps text-label-caps text-red-400"
    : "ml-0.5 font-label-caps text-label-caps text-error";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please tell me about your project.";
    } else if (message.trim().length < 10) {
      nextErrors.message = "Please include a few more details.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const params = new URLSearchParams({
      subject: `Portfolio inquiry from ${name.trim()}`,
      body: `Hi Dhanjeet,\n\n${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`,
    });
    const mailto = `mailto:${profile.email}?${params.toString()}`;

    setStatus("opening");
    window.setTimeout(() => {
      const anchor = document.createElement("a");
      anchor.href = mailto;
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }, 50);

    setStatus("success");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "opening" && (
        <p
          role="status"
          className={`flex items-center rounded-lg border px-4 py-3 min-h-[44px] font-body-md text-body-md ${
            dark
              ? "border-white/15 bg-white/5 text-white/80"
              : "border-tertiary/30 bg-tertiary-container/10 text-on-surface"
          }`}
        >
          Opening your email client… If nothing opens, email me directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="ml-1 font-semibold text-primary"
          >
            {profile.email}
          </a>
          .
        </p>
      )}
      {status === "success" && (
        <div
          role="status"
          className={`flex items-center justify-between rounded-lg border px-4 py-3 min-h-[44px] font-body-md text-body-md ${
            dark
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-emerald-200 bg-emerald-50 text-on-surface"
          }`}
        >
          <span>
            Your email client should be opening. If nothing happens, email me
            directly at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-semibold text-primary"
            >
              {profile.email}
            </a>
            .
          </span>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              dark
                ? "text-emerald-400 hover:bg-emerald-500/15"
                : "text-emerald-600 hover:bg-emerald-100"
            }`}
            aria-label="Dismiss message"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${inputClass} ${
              errors.name
                ? dark
                  ? "border-red-400 focus:ring-red-400"
                  : "border-error focus:ring-error"
                : ""
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputClass} ${
              errors.email
                ? dark
                  ? "border-red-400 focus:ring-red-400"
                  : "border-error focus:ring-error"
                : ""
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Tell me about your project goals..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} ${
            errors.message
              ? dark
                ? "border-red-400 focus:ring-red-400"
                : "border-error focus:ring-error"
              : ""
          }`}
        />
        <div className="flex items-center justify-between">
          {errors.message && (
            <p id="contact-message-error" className={errorClass}>
              {errors.message}
            </p>
          )}
          <span
            className={`ml-auto font-label-caps text-label-caps ${
              message.length > MAX_MESSAGE_LENGTH * 0.9
                ? dark
                  ? "text-red-400"
                  : "text-error"
                : dark
                  ? "text-white/30"
                  : "text-on-surface-variant/60"
            }`}
          >
            {message.length}/{MAX_MESSAGE_LENGTH}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "opening"}
        className={`w-full rounded-lg py-3.5 min-h-[48px] font-label-caps text-label-caps font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
          dark
            ? "bg-white text-[#0f172a] hover:bg-white/90"
            : "bg-primary text-on-primary shadow-sm shadow-primary/15 hover:bg-primary-dark"
        }`}
      >
        {status === "opening"
          ? "Opening email client…"
          : dark
            ? contact.cta
            : contact.cta}
      </button>
    </form>
  );
}
