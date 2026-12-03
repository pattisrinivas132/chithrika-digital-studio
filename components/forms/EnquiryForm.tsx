"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { enquiryServiceOptions } from "@/data/services";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type Status = "idle" | "opening" | "whatsapp_ready" | "error";

interface EnquiryFormProps {
  whatsappUrl?: string;
  defaultService?: string;
}

const inputClass =
  "mt-2 block min-h-12 w-full rounded-sm border border-bronze bg-ivory px-4 py-3 text-base text-charcoal placeholder:text-ink-soft/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze aria-invalid:border-[#8a2b1f]";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-charcoal">
        {label}
        {optional && <span className="ml-2 font-normal text-ink-soft">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#8a2b1f]">
          {error}
        </p>
      )}
    </div>
  );
}

function read(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

export function EnquiryForm({ whatsappUrl, defaultService }: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string>();

  const [inboxStatus, setInboxStatus] = useState("");
  const lastRequest = useRef({ details: "", id: "" });
  async function sendCopy(input: EnquiryInput) {
    const details = JSON.stringify(input);
    if (lastRequest.current.details !== details) lastRequest.current = { details, id: crypto.randomUUID() };
    setInboxStatus("Sending a copy to the studio…");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, consent: true, id: lastRequest.current.id }) });
      setInboxStatus(response.ok ? "A copy was sent to the studio inbox." : "The inbox copy could not be saved. You can still send your message in WhatsApp.");
    } catch {
      setInboxStatus("The inbox copy could not be saved. You can still send your message in WhatsApp.");
    }
  }

  const aria = (key: keyof EnquiryInput) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const input: EnquiryInput = {
      name: read(data, "name"),
      phone: read(data, "phone"),
      email: read(data, "email"),
      service: read(data, "service"),
      date: read(data, "date"),
      location: read(data, "location"),
      message: read(data, "message"),
      website: read(data, "website"),
    };

    setInboxStatus("");
    const found = validateEnquiry(input);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setStatus("idle");
      return;
    }

    // Honeypot filled: silently stop and do not open an external destination.
    if (input.website.trim()) return;

    if (data.get("consent") === "on") void sendCopy(input);

    const serviceLabel = enquiryServiceOptions.find((option) => option.value === input.service)?.label ?? input.service;
    const message = [
      "Hello Chithrika Digital Studio, I'd like to enquire.",
      `Name: ${input.name.trim()}`,
      `Phone: ${input.phone.trim()}`,
      ...(input.email.trim() ? [`Email: ${input.email.trim()}`] : []),
      `Service: ${serviceLabel}`,
      ...(input.date ? [`Preferred date: ${input.date}`] : []),
      ...(input.location.trim() ? [`Location: ${input.location.trim()}`] : []),
      `Message: ${input.message.trim()}`,
    ].join("\n");

    try {
      const messageUrl = createWhatsAppUrl(message, whatsappUrl);
      setSubmittedWhatsAppUrl(messageUrl);
      setStatus("opening");
      // Keep this call in the submit gesture so browsers do not block the new tab.
      window.open(messageUrl, "_blank", "noopener,noreferrer");
      window.setTimeout(() => setStatus("whatsapp_ready"), 250);
    } catch {
      setSubmittedWhatsAppUrl(undefined);
      setStatus("error");
    }
  }

  const disabled = status === "opening";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div role="status" aria-live="polite" className="max-[391px]:mr-10">
        {status === "idle" && (
          <p className="border border-bronze/60 bg-beige/60 p-4 text-sm leading-relaxed text-charcoal">
            Your message opens in WhatsApp. Review the details and tap Send there to deliver your enquiry.
          </p>
        )}
        {status === "opening" && (
          <p className="border border-bronze/60 bg-beige/60 p-4 text-sm leading-relaxed text-charcoal">
            Opening WhatsApp with your enquiry…
          </p>
        )}
        {status === "whatsapp_ready" && submittedWhatsAppUrl && (
          <p className="border border-bronze/60 bg-beige/60 p-4 text-sm leading-relaxed text-charcoal">
            Your enquiry is ready for WhatsApp. If it did not open automatically, use this link. Review the message and tap Send to deliver it.{" "}
            <a href={submittedWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              Open WhatsApp with your details
            </a>
          </p>
        )}
        {status === "error" && (
          <p className="border border-[#8a2b1f] bg-ivory p-4 text-sm leading-relaxed text-[#8a2b1f]">
            {!submittedWhatsAppUrl
              ? "The WhatsApp destination is not configured with a safe HTTP or HTTPS URL. Please contact the studio directly."
              : "Your browser could not open WhatsApp. You can still open your message here: "}
            {submittedWhatsAppUrl && (
              <>
                <a href={submittedWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                  Open your prefilled message
                </a>{" "}
                and tap Send.
              </>
            )}
          </p>
        )}
      </div>

      <Field id="name" label="Full name" error={errors.name}>
        <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} {...aria("name")} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={inputClass} {...aria("phone")} />
        </Field>
        <Field id="email" label="Email address" optional error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} />
        </Field>
      </div>

      <Field id="service" label="Photography service" error={errors.service}>
        <select id="service" name="service" required defaultValue={defaultService ?? ""} className={cn(inputClass, "enquiry-service-select pr-11")} {...aria("service")}>
          <option value="" disabled>Choose a service</option>
          {enquiryServiceOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="date" label="Preferred date" optional error={errors.date}>
          <input id="date" name="date" type="date" className={inputClass} {...aria("date")} />
        </Field>
        <Field id="location" label="Location" optional error={errors.location}>
          <input id="location" name="location" type="text" autoComplete="off" className={inputClass} {...aria("location")} />
        </Field>
      </div>

      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows={5} required className={cn(inputClass, "resize-y")} {...aria("message")} />
      </Field>

      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="consent" className="mt-1 size-4 shrink-0" />
        Also send my details to the studio’s enquiry inbox so the team can follow up.
      </label>
      {inboxStatus && <p role="status" className="text-sm font-medium">{inboxStatus}</p>}

      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex min-h-12 w-full items-center justify-center bg-charcoal px-8 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-bronze disabled:cursor-not-allowed disabled:bg-ink-soft sm:w-auto"
      >
        {status === "opening"
          ? "Opening…"
          : status === "whatsapp_ready" || (status === "error" && submittedWhatsAppUrl)
            ? "Open WhatsApp Again"
            : "Send via WhatsApp"}
      </button>
    </form>
  );
}
