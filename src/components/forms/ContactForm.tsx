"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [notified, setNotified] = useState(false);

  function handleChange(field: keyof ContactFormValues) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setNotified(false);
      if (Object.keys(errors).length > 0) {
        setErrors(validateContactForm(next));
      }
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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

    setNotified(true);
  }

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-brand-forest/10 sm:p-8">
      <h2 className="font-heading text-2xl font-semibold text-brand-charcoal">
        Prepare a message
      </h2>
      <p className="mt-2 text-sm text-brand-forest">
        Online messaging is not available yet, so this form cannot send your
        message. You can still fill in your details to prepare your catering or
        event enquiry.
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

        {notified && (
          <p
            role="alert"
            className="rounded-lg border border-brand-forest/25 bg-brand-light/40 px-4 py-3 text-sm text-brand-forest"
          >
            Your message has not been sent — online messaging is not available
            yet on CaterPro. Please check back later.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            Fields marked with <span className="text-brand-orange">*</span> are
            required.
          </p>
          <Button type="submit" size="lg">
            Send message
            <SendIcon />
          </Button>
        </div>
      </form>
    </div>
  );
}
