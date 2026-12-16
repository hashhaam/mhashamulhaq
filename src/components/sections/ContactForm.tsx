"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { submitContact } from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";
import {
  contactSchema,
  type ContactActionState,
  type ContactField,
  type ContactFormValues,
} from "@/lib/contact";
import { allIndustryOptions, industryOtherMaxLength, parseIndustryParam } from "@/lib/data/industry-options";
import { site } from "@/lib/site";

const fieldClass = "contact-field";
const labelClass = "contact-label";

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  budget: "",
  message: "",
  industry: "",
  industryOther: "",
  website: "",
};

export function ContactForm() {
  const { form } = site.contact;
  const [result, setResult] = useState<ContactActionState | null>(null);
  const [isPending, startTransition] = useTransition();
  const submission = useRef<{ payload: string; id: string } | null>(null);
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
    setValue,
    watch,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });
  const industry = watch("industry");

  // Preselect a validated ?industry= value from industry-specific calls to action.
  useEffect(() => {
    const preset = parseIndustryParam(new URLSearchParams(window.location.search).get("industry"));
    if (preset) setValue("industry", preset);
  }, [setValue]);

  const onSubmit = handleSubmit((values) => {
    const payload = JSON.stringify(values);
    if (submission.current?.payload !== payload) {
      submission.current = { payload, id: crypto.randomUUID() };
    }
    const { id } = submission.current;
    setResult(null);

    startTransition(async () => {
      let response: ContactActionState;
      try {
        response = await submitContact(values, id);
      } catch {
        setResult({ status: "error", message: form.error });
        return;
      }

      if (response.fieldErrors) {
        Object.entries(response.fieldErrors).forEach(([field, messages]) => {
          const message = messages?.[0];
          if (message) {
            setError(field as ContactField, { type: "server", message });
          }
        });
      }

      setResult(response);

      if (response.status === "success") {
        submission.current = null;
        reset(defaultValues);
      }
    });
  });

  const fieldError = (field: ContactField) => {
    const message = errors[field]?.message;

    return message ? (
      <p id={`contact-${field}-error`} className="mt-2 text-[12px] text-accent-text">
        {message}
      </p>
    ) : null;
  };

  return (
    <form onSubmit={onSubmit} noValidate className="contact-form frost">
      <p className="eyebrow">{form.eyebrow}</p>

      <div className="contact-grid">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {form.fields.name.label}
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder={form.fields.name.placeholder}
            className={fieldClass}
            disabled={isPending}
            {...register("name")}
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {form.fields.email.label}
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder={form.fields.email.placeholder}
            className={fieldClass}
            disabled={isPending}
            {...register("email")}
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor="contact-company" className={labelClass}>
            {form.fields.company.label}
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            placeholder={form.fields.company.placeholder}
            className={fieldClass}
            disabled={isPending}
            {...register("company")}
          />
          {fieldError("company")}
        </div>

        <div>
          <label htmlFor="contact-budget" className={labelClass}>
            {form.fields.budget.label}
          </label>
          <select
            id="contact-budget"
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "contact-budget-error" : undefined}
            className={fieldClass}
            disabled={isPending}
            {...register("budget")}
          >
            <option value="">{form.fields.budget.placeholder}</option>
            {form.fields.budget.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldError("budget")}
        </div>
      </div>

      <div className="contact-grid">
        <div>
          <label htmlFor="contact-industry" className={labelClass}>
            {form.fields.industry.label}
          </label>
          <select
            id="contact-industry"
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "contact-industry-error" : undefined}
            className={fieldClass}
            disabled={isPending}
            {...register("industry")}
          >
            <option value="">{form.fields.industry.placeholder}</option>
            {allIndustryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldError("industry")}
        </div>

        {industry === "other" && (
          <div>
            <label htmlFor="contact-industryOther" className={labelClass}>
              {form.fields.industryOther.label}
            </label>
            <input
              id="contact-industryOther"
              type="text"
              maxLength={industryOtherMaxLength}
              aria-invalid={Boolean(errors.industryOther)}
              aria-describedby={errors.industryOther ? "contact-industryOther-error" : undefined}
              placeholder={form.fields.industryOther.placeholder}
              className={fieldClass}
              disabled={isPending}
              {...register("industryOther")}
            />
            {fieldError("industryOther")}
          </div>
        )}
      </div>

      <div className="contact-message">
        <label htmlFor="contact-message" className={labelClass}>
          {form.fields.message.label}
        </label>
        <textarea
          id="contact-message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder={form.fields.message.placeholder}
          className={fieldClass}
          disabled={isPending}
          {...register("message")}
        />
        {fieldError("message")}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">{form.fields.website.label}</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          placeholder={form.fields.website.placeholder}
          {...register("website")}
        />
      </div>

      <div className="contact-submit">
        <Button type="submit" className="button primary" disabled={isPending}>
          {isPending ? form.submitting : form.submit}
        </Button>
        <p>{form.note}</p>
      </div>

      {result && (
        <p
          role={result.status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`contact-result is-${result.status}`}
        >
          {result.message}
        </p>
      )}
    </form>
  );
}
