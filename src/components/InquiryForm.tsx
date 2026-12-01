"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  interestOptions,
  limits,
  roleOptions,
  stageOptions,
  validateInquiry,
  type FieldErrors,
  type InquiryPayload,
} from "@/lib/inquiry";
import Icon from "./Icon";

type Status = "idle" | "submitting" | "success" | "error";

export default function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: InquiryPayload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      organization: String(fd.get("organization") ?? ""),
      role: String(fd.get("role") ?? ""),
      interest: String(fd.get("interest") ?? ""),
      stage: String(fd.get("stage") ?? ""),
      message: String(fd.get("message") ?? ""),
      acknowledgement: fd.get("acknowledgement") === "on",
      website: String(fd.get("website") ?? ""),
      elapsed: Date.now() - startedAt.current,
    };

    const found = validateInquiry(payload);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: FieldErrors };
      if (res.ok) {
        setStatus("success");
        form.reset();
        setMessageLength(0);
      } else {
        if (data.errors) setErrors(data.errors);
        setServerMessage(data.message ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setServerMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="card flex flex-col items-start gap-5 p-10 outline-none"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-ivory">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="font-serif text-3xl">Thank you — your inquiry has been received.</h3>
        <p className="text-ink/75">
          A member of our team will review your message and follow up by email. If you&apos;d like to choose a time
          now, you can also schedule a consultation below.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#schedule" className="text-sm font-medium text-forest-900 underline decoration-gold-500 underline-offset-4">
            Schedule a consultation
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-medium text-ink/70 underline decoration-forest-900/20 underline-offset-4 hover:text-forest-900"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof InquiryPayload) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-[#8A2A1C]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof InquiryPayload) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card p-7 sm:p-10" aria-labelledby="inquiry-heading">
      <h2 id="inquiry-heading" className="font-serif text-3xl sm:text-4xl">
        Business inquiry
      </h2>
      <p className="mt-3 text-ink/70">
        Tell us about your practice and what you&apos;re looking for. Fields marked with{" "}
        <span aria-hidden className="text-gold-700">*</span>
        <span className="sr-only">an asterisk</span> are required.
      </p>

      <div className="mt-6 flex gap-3 rounded-xl border border-gold-500/40 bg-gold-100/60 p-4 text-sm leading-relaxed text-forest-900">
        <Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
        <p>
          <strong className="font-semibold">Please do not include patient information.</strong> This form is for
          business inquiries only. Do not share patient names, dates of birth, diagnoses, claim numbers, or any other
          protected health information (PHI).
        </p>
      </div>

      {status === "error" && serverMessage && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-xl border border-[#8A2A1C]/30 bg-[#8A2A1C]/[0.05] p-4 text-sm text-[#8A2A1C] outline-none"
        >
          {serverMessage}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            Full name <span aria-hidden className="text-gold-700">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={limits.name} className="field" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email address <span aria-hidden className="text-gold-700">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={limits.email} className="field" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="label">
            Phone <span className="font-normal text-ink/50">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={limits.phone} className="field" {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="organization" className="label">
            Practice or organization <span className="font-normal text-ink/50">(optional)</span>
          </label>
          <input id="organization" name="organization" type="text" autoComplete="organization" maxLength={limits.organization} className="field" {...aria("organization")} />
          {err("organization")}
        </div>
        <div>
          <label htmlFor="role" className="label">
            Your role <span className="font-normal text-ink/50">(optional)</span>
          </label>
          <select id="role" name="role" defaultValue="" className="field" {...aria("role")}>
            <option value="">Select one</option>
            {roleOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("role")}
        </div>
        <div>
          <label htmlFor="stage" className="label">
            Practice stage <span className="font-normal text-ink/50">(optional)</span>
          </label>
          <select id="stage" name="stage" defaultValue="" className="field" {...aria("stage")}>
            <option value="">Select one</option>
            {stageOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("stage")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="interest" className="label">
            Primary area of interest <span aria-hidden className="text-gold-700">*</span>
          </label>
          <select id="interest" name="interest" defaultValue="" required className="field" {...aria("interest")}>
            <option value="" disabled>
              Select a service
            </option>
            {interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">
            How can we help? <span aria-hidden className="text-gold-700">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={limits.message}
            onChange={(e) => setMessageLength(e.target.value.length)}
            className="field resize-y"
            {...aria("message")}
          />
          <p className="mt-2 text-right text-xs text-ink/50" aria-live="polite">
            {messageLength}/{limits.message}
          </p>
          {err("message")}
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="acknowledgement"
              name="acknowledgement"
              type="checkbox"
              required
              className="mt-1 h-5 w-5 shrink-0 rounded border-forest-900/30 accent-forest-900"
              {...aria("acknowledgement")}
            />
            <label htmlFor="acknowledgement" className="text-sm leading-relaxed text-ink/80">
              I confirm this message contains no patient information or protected health information, and I agree to
              the handling of my contact details as described in the{" "}
              <Link href="/privacy-policy" className="text-forest-900 underline decoration-gold-500 underline-offset-4">
                Privacy Policy
              </Link>
              . <span aria-hidden className="text-gold-700">*</span>
            </label>
          </div>
          {err("acknowledgement")}
        </div>
      </div>

      <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-900 px-8 py-4 text-[0.95rem] font-medium tracking-wide text-ivory transition-colors duration-300 hover:bg-forest-700 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send inquiry <Icon name="arrow" className="h-4 w-4" strokeWidth={1.6} />
            </>
          )}
        </button>
        <p className="flex items-center gap-2 text-xs text-ink/55">
          <Icon name="lock" className="h-4 w-4" /> Sent securely over an encrypted connection.
        </p>
      </div>
    </form>
  );
}
