"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2Icon, LogInIcon, UserPlusIcon } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { FieldError } from "@/components/forms/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { resolvePostAuthPath, roleFromUser } from "@/lib/auth/session";
import {
  MIN_PASSWORD_LENGTH,
  validateRegisterForm,
} from "@/lib/validations/auth";
import { useAuth } from "@/providers/AuthProvider";
import type { AuthFormErrors, RegisterFormValues } from "@/types/auth";

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const hasRedirectedRef = useRef(false);

  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<AuthFormErrors<RegisterFormValues>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  useEffect(() => {
    if (isLoading || !isAuthenticated || hasRedirectedRef.current) return;
    hasRedirectedRef.current = true;
    router.replace(resolvePostAuthPath(null, user?.role ?? null));
  }, [isLoading, isAuthenticated, user, router]);

  function handleChange(field: keyof RegisterFormValues) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setFormError(null);
      if (Object.keys(errors).length > 0) {
        setErrors(validateRegisterForm(next));
      }
    };
  }

  function focusFirstInvalid() {
    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const validation = validateRegisterForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      focusFirstInvalid();
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await authClient.signUp.email({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      if (error) {
        setFormError(
          getAuthErrorMessage(
            error,
            "We couldn't create your account right now. Please try again."
          )
        );
        return;
      }

      if (data?.token) {
        hasRedirectedRef.current = true;
        router.replace(resolvePostAuthPath(null, roleFromUser(data.user)));
        return;
      }

      setAccountCreated(true);
    } catch {
      setFormError(
        "Something went wrong while creating your account. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (accountCreated) {
    return (
      <AuthCard
        title="Account created"
        description="Your CaterPro account has been created."
        footer={
          <>
            Already registered?{" "}
            <Link
              href="/login"
              className="font-medium text-brand-orange underline-offset-2 hover:underline"
            >
              Sign in
            </Link>
          </>
        }
      >
        <div
          role="status"
          className="flex flex-col gap-4 rounded-lg border border-brand-forest/20 bg-brand-light/40 px-4 py-4"
        >
          <p className="flex items-start gap-2 text-sm text-brand-forest">
            <CheckCircle2Icon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            You can now sign in with your email and password to start using
            CaterPro.
          </p>
          <Button
            type="button"
            size="lg"
            className="w-full"
            onClick={() => router.replace("/login")}
          >
            Continue to login
            <LogInIcon />
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Create your account"
      description="Join CaterPro to book catering packages for your events."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-brand-orange underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form
        ref={formRef}
        noValidate
        aria-label="Registration form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-name"
            className="text-sm font-medium text-brand-charcoal"
          >
            Name{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
          />
          <FieldError id="register-name-error" message={errors.name} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-email"
            className="text-sm font-medium text-brand-charcoal"
          >
            Email{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "register-email-error" : undefined
            }
          />
          <FieldError id="register-email-error" message={errors.email} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-password"
            className="text-sm font-medium text-brand-charcoal"
          >
            Password{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
            value={values.password}
            onChange={handleChange("password")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "register-password-error" : undefined
            }
          />
          <FieldError id="register-password-error" message={errors.password} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-confirm-password"
            className="text-sm font-medium text-brand-charcoal"
          >
            Confirm password{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            placeholder="Re-enter your password"
            value={values.confirmPassword}
            onChange={handleChange("confirmPassword")}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "register-confirm-password-error"
                : undefined
            }
          />
          <FieldError
            id="register-confirm-password-error"
            message={errors.confirmPassword}
          />
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {formError}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full bg-brand-forest text-white hover:bg-brand-forest/85"
        >
          {submitting ? "Creating account..." : "Create account"}
          <UserPlusIcon />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Fields marked with <span className="text-brand-orange">*</span> are
          required.
        </p>
      </form>
    </AuthCard>
  );
}
