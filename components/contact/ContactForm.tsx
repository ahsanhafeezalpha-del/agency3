"use client";

import * as React from "react";
import { CheckCircle2, Send, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

/* ------------------------------------------------------------------ */
/* ContactForm — floating labels, validation, success toast.           */
/* ------------------------------------------------------------------ */

const services = [
  "Web Design",
  "Web Development",
  "Brand Identity",
  "Growth Marketing",
  "Product Engineering",
  "Cloud & Infrastructure",
  "Not sure yet",
];

const budgets = [
  "$10k–$25k",
  "$25k–$50k",
  "$50k–$100k",
  "$100k+",
  "Not sure yet",
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.message.trim()) errors.message = "Tell us a little about your project.";
  else if (values.message.trim().length < 20)
    errors.message = "A sentence or two more helps us respond well.";
  return errors;
}

/* Floating-label field */
function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  autoComplete,
  required,
  className,
}: {
  id: keyof FormState;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
  required?: boolean;
  className?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className={`group relative ${className ?? ""}`}>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        placeholder=" "
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="peer h-14 w-full rounded-md border border-border bg-background px-4 pt-5 text-base text-text-primary transition-[border-color,box-shadow] duration-200 placeholder:text-transparent focus:border-brand focus:outline-none focus:shadow-focus"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-text-muted transition-all duration-200 ease-out-quart peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-brand">
            *
          </span>
        )}
      </label>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/* Floating-label select */
function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  className,
}: {
  id: keyof FormState;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  className?: string;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer h-14 w-full appearance-none rounded-md border border-border bg-background px-4 pb-1 pt-5 text-base text-text-primary transition-[border-color,box-shadow] duration-200 focus:border-brand focus:outline-none focus:shadow-focus"
      >
        <option value="" disabled>
          {" "}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-text-muted peer-focus:text-brand"
      >
        {label}
      </label>
      {/* chevron */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Errors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [toast, setToast] = React.useState(false);

  const set = (key: keyof FormState) => (v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // focus first invalid field for accessibility
      const first = Object.keys(next)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      // In production, POST to your CRM / email provider or a Next.js route handler.
      // Here we simulate a network round-trip.
      await new Promise((r) => setTimeout(r, 700));
      setToast(true);
      setValues(initialState);
      setErrors({});
      // auto-dismiss toast
      setTimeout(() => setToast(false), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Project inquiry form">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" required />
          <Field id="email" label="Work email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" required />
          <Field id="company" label="Company" value={values.company} onChange={set("company")} autoComplete="organization" className="sm:col-span-2" />
          <SelectField id="service" label="Service needed" value={values.service} onChange={set("service")} options={services} />
          <SelectField id="budget" label="Budget range" value={values.budget} onChange={set("budget")} options={budgets} />
        </div>

        <div className="group relative">
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            placeholder=" "
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={(e) => set("message")(e.target.value)}
            className="peer w-full resize-y rounded-md border border-border bg-background px-4 pb-4 pt-6 text-base text-text-primary transition-[border-color,box-shadow] duration-200 placeholder:text-transparent focus:border-brand focus:outline-none focus:shadow-focus"
          />
          <label
            htmlFor="message"
            className="pointer-events-none absolute left-4 top-4 text-base text-text-muted transition-all duration-200 ease-out-quart peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium"
          >
            Tell us about your project
            <span aria-hidden="true" className="ml-0.5 text-brand">
              *
            </span>
          </label>
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1.5 text-xs font-medium text-danger">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-text-muted">
            <span aria-hidden="true" className="text-brand">*</span> Required. We reply within one business day.
          </p>
          <Button type="submit" size="lg" loading={submitting}>
            {submitting ? "Sending…" : "Send message"}
            {!submitting && <Send className="h-4 w-4" aria-hidden="true" />}
          </Button>
        </div>
      </form>

      {/* Success toast */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:justify-end">
        {toast && (
          <div
            role="status"
            className="pointer-events-auto flex max-w-sm items-start gap-3 rounded-lg border border-success-soft bg-elevated p-4 shadow-elevated animate-fade-up"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-text-primary">Message sent</p>
              <p className="mt-0.5 text-sm text-text-secondary">
                Thanks — we've got it. Our team will be in touch within one business day.
              </p>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToast(false)}
              className="rounded-md p-1 text-text-muted transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
