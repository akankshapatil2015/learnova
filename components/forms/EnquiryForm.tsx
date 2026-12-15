"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import {
  ENQUIRY_FIELDS,
  HONEYPOT_FIELD,
  MESSAGE_MAX_LENGTH,
  readEnquiryForm,
  validateEnquiry,
  validateEnquiryField,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry/schema";
import Button from "../common/Button";
import FormField from "../common/FormField";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle" };

function errorsFrom(state: EnquiryState): EnquiryErrors {
  return state.status === "error" ? (state.errors ?? {}) : {};
}

function focusFirstInvalid(form: HTMLFormElement | null, errors: EnquiryErrors) {
  const first = ENQUIRY_FIELDS.find((field) => errors[field]);
  if (!first || !form) return;
  const control = form.elements.namedItem(first);
  if (control instanceof HTMLElement) control.focus();
}

export default function EnquiryForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Errors shown under fields. Set by client validation on submit, replaced by the
  // server's answer when it arrives, and cleared field by field as the user fixes them.
  // Seeded from `state` because without JavaScript the page is rendered with the server's answer already in it.
  const [errors, setErrors] = useState<EnquiryErrors>(() => errorsFrom(state));
  const [handledState, setHandledState] = useState(state);
  if (state !== handledState) {
    setHandledState(state);
    setErrors(errorsFrom(state));
  }

  useEffect(() => {
    if (state.status === "error" && state.errors) focusFirstInvalid(formRef.current, state.errors);
  }, [state]);

  // React resets the form after every action; refill it with the user's input when the server rejects it.
  const values = state.status === "error" ? state.values : {};

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const result = validateEnquiry(readEnquiryForm(new FormData(event.currentTarget)));
    if (result.success) {
      setErrors({});
      return; // let the Server Action run
    }
    event.preventDefault();
    setErrors(result.errors);
    focusFirstInvalid(event.currentTarget, result.errors);
  }

  function revalidate(field: EnquiryField, value: string) {
    // Only re-check a field once it has been flagged, so nobody is told off mid-typing.
    if (!errors[field]) return;
    setErrors((current) => ({ ...current, [field]: validateEnquiryField(field, value) }));
  }

  const announcement = state.status === "idle" ? "" : state.message;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-form-heading"
      aria-busy={pending}
      className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl sm:p-7"
    >
      <h3 id="enquiry-form-heading" className="text-xl font-bold">Speak with our Advisor</h3>
      <p className="mt-1 text-sm text-slate-600">
        Fields marked <span aria-hidden>*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <FormField name="name" label="Full name" required error={errors.name}>
          {(props) => (
            <input
              {...props}
              autoComplete="name"
              defaultValue={values.name}
              onChange={(event) => revalidate("name", event.target.value)}
            />
          )}
        </FormField>

        <FormField name="email" label="Work email" required error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@company.com"
              defaultValue={values.email}
              onChange={(event) => revalidate("email", event.target.value)}
            />
          )}
        </FormField>

        <FormField name="company" label="Company" required error={errors.company} className="sm:col-span-2">
          {(props) => (
            <input
              {...props}
              autoComplete="organization"
              defaultValue={values.company}
              onChange={(event) => revalidate("company", event.target.value)}
            />
          )}
        </FormField>

        <FormField name="message" label="Training needs" error={errors.message} className="sm:col-span-2">
          {({ className, ...props }) => (
            <textarea
              {...props}
              rows={4}
              maxLength={MESSAGE_MAX_LENGTH}
              placeholder="Team size, topics, timelines…"
              defaultValue={values.message}
              onChange={(event) => revalidate("message", event.target.value)}
              className={cn(className, "resize-none")}
            />
          )}
        </FormField>
      </div>

      {/* Honeypot: off-screen and out of the tab order and accessibility tree, so only bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor={`field-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input id={`field-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={pending} className="mt-5 w-full">
        {pending ? "Sending…" : "Enquire Now"}
      </Button>

      {/* Always rendered so screen readers announce changes to its content. */}
      <p
        role="status"
        className={cn(
          "mt-3 min-h-5 text-sm font-semibold",
          state.status === "success" ? "text-green-700" : "text-red-700",
        )}
      >
        {announcement}
      </p>
    </form>
  );
}
