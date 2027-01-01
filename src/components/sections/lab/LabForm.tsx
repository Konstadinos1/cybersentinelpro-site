"use client";

import { useId, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LAB_MESSAGE_MIN, MESSAGE_MAX } from "@/lib/lead-limits";
import { trackEvent } from "@/lib/track-event";
import {
  ConsentFields,
  ContactFields,
  EMPTY_CONTACT,
  issuesToFieldErrors,
  readUtm,
  submitLead,
  type ContactValues,
  type FieldErrors,
} from "../forms";
import { TrackedLink } from "../TrackedLink";
import { LabSection } from "./LabSection";

const HTTP_CREATED = 201;
const HTTP_BAD_REQUEST = 400;
const HTTP_TOO_MANY = 429;
const TEXTAREA_ROWS = 6;

type LabFormCopy = Dictionary["lab"]["form"];
type FormsCopy = Dictionary["forms"];
type LeadStatus = "idle" | "sending" | "sent";

interface LabFormProps {
  locale: Locale;
  copy: LabFormCopy;
  forms: FormsCopy;
  privacyHref: string;
}

export function LabForm({ locale, copy, forms, privacyHref }: LabFormProps) {
  return (
    <LabSection id="propose" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <LabFormAside copy={copy} locale={locale} />
        <LabFormPanel locale={locale} copy={copy} forms={forms} privacyHref={privacyHref} />
      </div>
    </LabSection>
  );
}

/** The routes for a visitor who is not ready to describe a process yet. */
function LabFormAside({ copy, locale }: { copy: LabFormCopy; locale: Locale }) {
  return (
    <div>
      <p className="text-mist">{copy.processHint}</p>
      <h3 className="mt-10 text-xl font-semibold">{copy.asideTitle}</h3>
      <p className="mt-3 text-mist">{copy.diagnosticBody}</p>
      <TrackedLink href={`/${locale}#diagnostic`} target="diagnostic" className="btn-secondary mt-4">
        {copy.diagnosticCta}
      </TrackedLink>
      <div className="mt-6">
        <TrackedLink href={`/${locale}#sandbox`} target="sandbox" className="text-ice underline underline-offset-2">
          {copy.sandboxCta}
        </TrackedLink>
      </div>
    </div>
  );
}

/** Owns the form state and the submit path; the server's issues become inline messages. */
function useLabLeadSubmit(locale: Locale, message: string, copy: LabFormCopy, forms: FormsCopy) {
  const [contact, setContact] = useState<ContactValues>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<LeadStatus>("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const response = await submitLead({ source: "lab", locale, ...contact, message, utm: readUtm() });
    trackEvent("lead_submit", { source: "lab", status: response.status });
    if (response.status === HTTP_CREATED) return setStatus("sent");
    setStatus("idle");
    if (response.status !== HTTP_BAD_REQUEST) {
      const form = response.status === HTTP_TOO_MANY ? forms.errors.rate_limited : forms.errors.generic;
      return setErrors({ form });
    }
    const fieldErrors = issuesToFieldErrors(response.body.issues, forms);
    // The shared `message` error only covers the upper bound; a short proposal needs its own.
    if (fieldErrors.message && message.length <= MESSAGE_MAX) fieldErrors.message = copy.errorTooShort;
    setErrors(fieldErrors);
  }

  return { contact, setContact, errors, status, submit };
}

function ProcessField({
  id,
  value,
  error,
  copy,
  requiredMark,
  onChange,
}: {
  id: string;
  value: string;
  error?: string;
  copy: LabFormCopy;
  requiredMark: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {copy.processLabel} <span className="text-mist">({requiredMark})</span>
      </label>
      <textarea
        id={id}
        name="message"
        rows={TEXTAREA_ROWS}
        minLength={LAB_MESSAGE_MIN}
        maxLength={MESSAGE_MAX}
        required
        placeholder={copy.processPlaceholder}
        className="field"
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} data-field-error="message" className="text-sm text-breach">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function LabFormPanel({ locale, copy, forms, privacyHref }: LabFormProps) {
  const processId = useId();
  const [message, setMessage] = useState("");
  const { contact, setContact, errors, status, submit } = useLabLeadSubmit(locale, message, copy, forms);

  if (status === "sent") {
    return (
      <div className="panel rounded-lg p-6 sm:p-8" data-lab-success>
        <h3 className="text-2xl font-semibold">{copy.successTitle}</h3>
        <p role="status" className="mt-3 text-mist">
          {copy.successBody}
        </p>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={submit} className="panel space-y-5 rounded-lg p-6 sm:p-8" data-lab-form>
      <ProcessField id={processId} value={message} error={errors.message} copy={copy} requiredMark={forms.requiredMark} onChange={setMessage} />
      <ContactFields values={contact} errors={errors} copy={forms} onChange={(patch) => setContact((current) => ({ ...current, ...patch }))} />
      <ConsentFields values={contact} errors={errors} copy={forms} privacyHref={privacyHref} onChange={(patch) => setContact((current) => ({ ...current, ...patch }))} />
      {errors.form ? (
        <p role="alert" className="text-sm text-breach">
          {errors.form}
        </p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={status === "sending"}>
        {status === "sending" ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
