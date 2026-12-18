"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

type ContactFormStatus = "idle" | "notice" | "sent" | "failed";

type ContactFormProps = {
  onSubmit?: (values: ContactFormValues) => void | Promise<void>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUPPORT_EMAIL = siteConfig.footer.contact.email;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name = "Please enter at least 2 characters.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < 10) {
    errors.message = "Please enter at least 10 characters.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-xs text-destructive">
      {message}
    </p>
  );
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field: keyof ContactFormValues) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setStatus("idle");
      if (Object.keys(errors).length > 0) {
        setErrors(validateContactForm(next));
      }
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      return;
    }

    if (!onSubmit) {
      setStatus("notice");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setStatus("sent");
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10 sm:p-8">
      <h2 className="font-heading text-2xl font-semibold text-brand-charcoal">
        Send a message
      </h2>
      <p className="mt-2 text-sm text-brand-forest">
        Fill in the form below and our team will get back to you.
      </p>

      <form
        ref={formRef}
        noValidate
        aria-label="Contact form"
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium text-brand-charcoal"
            >
              Name{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-brand-charcoal"
            >
              Email{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-subject"
            className="text-sm font-medium text-brand-charcoal"
          >
            Subject{" "}
            <span className="text-xs font-normal text-muted-foreground">
              (optional)
            </span>
          </label>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            autoComplete="off"
            placeholder="What is your message about?"
            value={values.subject}
            onChange={handleChange("subject")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-brand-charcoal"
          >
            Message{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your event, question or partnership enquiry"
            value={values.message}
            onChange={handleChange("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
          />
          <FieldError id="contact-message-error" message={errors.message} />
        </div>

        {status === "notice" && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            We couldn&apos;t send your message because online messaging
            isn&apos;t available yet. Please email us directly at{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium underline underline-offset-2"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        )}

        {status === "failed" && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            Something went wrong while sending your message. Please try again
            or email us at{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium underline underline-offset-2"
            >
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        )}

        {status === "sent" && (
          <p
            role="status"
            className="rounded-lg border border-brand-forest/20 bg-brand-light/40 px-4 py-3 text-sm text-brand-forest"
          >
            Thanks — your message has been sent. We&apos;ll get back to you
            soon.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            Fields marked with <span className="text-brand-orange">*</span> are
            required.
          </p>
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? "Sending..." : "Send message"}
            <SendIcon />
          </Button>
        </div>
      </form>
    </div>
  );
}
