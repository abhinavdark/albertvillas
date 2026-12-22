"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, AlertCircle } from "lucide-react";
import { COMPANY } from "@/data/site";
import type { Dictionary } from "@/data/i18n";

interface EnquiryFormProps {
  dict: Dictionary;
  defaultPathway?: "buy" | "rent" | "sell" | "manage";
  prefillSubject?: string;
  compact?: boolean;
}

export function EnquiryForm({
  dict,
  defaultPathway = "rent",
  prefillSubject = "",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pathway, setPathway] = useState<"buy" | "rent" | "sell" | "manage">(defaultPathway);
  const [message, setMessage] = useState(prefillSubject);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = dict.form.nameLabel;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = dict.form.emailLabel;
    if (message.trim().length < 10) next.message = dict.form.messageLabel;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setPrepared(false);
      return;
    }
    setPrepared(true);
  }

  const recipientEmail = pathway === "buy" || pathway === "sell" ? COMPANY.emailSales : COMPANY.emailRentals;
  const pathwayText =
    pathway === "buy"
      ? dict.form.pathwayBuy
      : pathway === "sell"
        ? dict.form.pathwaySell
        : pathway === "manage"
          ? dict.form.pathwayManage
          : dict.form.pathwayRent;

  const formattedBody = `${pathwayText}\n\n${dict.form.nameLabel}: ${name.trim()}\n${dict.form.emailLabel}: ${email.trim()}${
    phone.trim() ? `\n${dict.form.phoneLabel}: ${phone.trim()}` : ""
  }\n\n${message.trim()}`;

  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `Albert Villas — ${pathwayText}`,
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappHref = `https://wa.me/${COMPANY.phoneWhatsAppRaw}?text=${encodeURIComponent(
    formattedBody,
  )}`;

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {hasErrors ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-700/40 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{dict.form.validationError}</span>
        </div>
      ) : null}

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enq-name" className="mb-1.5 block text-xs font-medium text-ink-muted">
            {dict.form.nameLabel} *
          </label>
          <input
            id="enq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enq-name-err" : undefined}
            className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
          />
          {errors.name ? (
            <p id="enq-name-err" className="mt-1 text-xs text-red-800">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enq-email" className="mb-1.5 block text-xs font-medium text-ink-muted">
            {dict.form.emailLabel} *
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enq-email-err" : undefined}
            className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
          />
          {errors.email ? (
            <p id="enq-email-err" className="mt-1 text-xs text-red-800">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="enq-phone" className="mb-1.5 block text-xs font-medium text-ink-muted">
            {dict.form.phoneLabel}
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-pathway" className="mb-1.5 block text-xs font-medium text-ink-muted">
            {dict.form.pathwayLabel}
          </label>
          <select
            id="enq-pathway"
            value={pathway}
            onChange={(e) => setPathway(e.target.value as "buy" | "rent" | "sell" | "manage")}
            className="h-11 w-full border border-rule bg-chalk px-3 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="rent">{dict.form.pathwayRent}</option>
            <option value="buy">{dict.form.pathwayBuy}</option>
            <option value="sell">{dict.form.pathwaySell}</option>
            <option value="manage">{dict.form.pathwayManage}</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="mb-1.5 block text-xs font-medium text-ink-muted">
          {dict.form.messageLabel} *
        </label>
        <textarea
          id="enq-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enq-message-err" : undefined}
          className="w-full border border-rule bg-chalk px-3 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
        />
        {errors.message ? (
          <p id="enq-message-err" className="mt-1 text-xs text-red-800">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn-luxury inline-flex h-12 w-full items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-chalk hover:bg-navy-hover sm:w-auto"
      >
        {dict.form.submit}
      </button>

      {prepared ? (
        <div className="border border-navy/30 bg-stone/70 p-5 space-y-3" role="status">
          <h3 className="font-serif text-lg text-navy">{dict.form.pendingTitle}</h3>
          <p className="text-sm leading-relaxed text-ink-muted">{dict.form.pendingBody}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={mailtoHref}
              className="btn-luxury inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-chalk hover:bg-navy-hover"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{dict.form.openMailto}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury inline-flex h-11 items-center gap-2 rounded-full border border-navy bg-chalk px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-chalk"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{dict.form.openWhatsapp}</span>
            </a>
          </div>
        </div>
      ) : null}
    </form>
  );
}
