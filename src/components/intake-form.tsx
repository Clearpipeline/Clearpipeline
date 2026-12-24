"use client";

import { FormEvent, useState } from "react";
import { NICHES, validateLeadRequest, type FieldErrors } from "@/lib/validate";

const initial = {
  agencyName: "",
  websiteUrl: "",
  workEmail: "",
  niche: "",
  notes: "",
  companyWebsite: "",
};

export function IntakeForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmedEmail, setConfirmedEmail] = useState("");

  function update(name: keyof typeof initial, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const local = validateLeadRequest(values);
    if (!local.ok) {
      setErrors(local.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        errors?: FieldErrors;
        error?: string;
      };
      if (!response.ok || !payload.ok) {
        if (payload.errors) setErrors(payload.errors);
        setFormError(payload.error ?? "Please check the form and try again.");
        return;
      }
      setConfirmedEmail(local.data.workEmail);
    } catch {
      setFormError("We could not send that request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedEmail) {
    return (
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-8" role="status">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--teal)]">Request received</p>
        <h3 className="mt-3 font-serif text-3xl tracking-tight text-[var(--ink)]">Your 5 free leads are in queue</h3>
        <p className="mt-4 max-w-xl text-base leading-7 text-[var(--slate)]">
          We will research verified decision-makers for your niche and send personalized openers to{" "}
          <span className="font-medium text-[var(--ink)]">{confirmedEmail}</span> within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="agencyName"
          label="Agency Name"
          value={values.agencyName}
          error={errors.agencyName}
          onChange={(value) => update("agencyName", value)}
          autoComplete="organization"
        />
        <Field
          id="websiteUrl"
          label="Website URL"
          value={values.websiteUrl}
          error={errors.websiteUrl}
          onChange={(value) => update("websiteUrl", value)}
          autoComplete="url"
          placeholder="youragency.com"
        />
        <Field
          id="workEmail"
          label="Work Email"
          type="email"
          value={values.workEmail}
          error={errors.workEmail}
          onChange={(value) => update("workEmail", value)}
          autoComplete="email"
        />
        <div>
          <label htmlFor="niche" className="block text-sm font-medium text-[var(--ink)]">
            Target Client Niche
          </label>
          <select
            id="niche"
            name="niche"
            value={values.niche}
            onChange={(event) => update("niche", event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-[var(--ink)] outline-none focus:border-[var(--teal)]"
          >
            <option value="">Select a niche</option>
            {NICHES.map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </select>
          {errors.niche ? <p className="mt-2 text-sm text-[#9b2c2c]">{errors.niche}</p> : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="notes" className="block text-sm font-medium text-[var(--ink)]">
          Notes <span className="font-normal text-[var(--muted)]">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={values.notes}
          onChange={(event) => update("notes", event.target.value)}
          placeholder="Geography, company size, or services you want to lead with."
          className="mt-2 w-full rounded-xl border border-[var(--line)] bg-white px-3 py-3 text-[var(--ink)] outline-none focus:border-[var(--teal)]"
        />
        {errors.notes ? <p className="mt-2 text-sm text-[#9b2c2c]">{errors.notes}</p> : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => update("companyWebsite", event.target.value)}
        />
      </div>

      {formError ? <p className="mt-4 text-sm text-[#9b2c2c]">{formError}</p> : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm leading-6 text-[var(--muted)]">
          We use this information only to prepare your sample leads and follow up about delivery.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--teal)] px-6 text-sm font-medium text-white hover:bg-[var(--teal-deep)] disabled:opacity-60"
        >
          {submitting ? "Sending request…" : "Request Your 5 Free Leads"}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[var(--ink)]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-[var(--ink)] outline-none focus:border-[var(--teal)]"
      />
      {error ? <p className="mt-2 text-sm text-[#9b2c2c]">{error}</p> : null}
    </div>
  );
}
