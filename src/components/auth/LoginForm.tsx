"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeOffIcon, LogInIcon } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import {
  GoogleSignInButton,
  OrDivider,
} from "@/components/auth/GoogleSignInButton";
import { FieldError } from "@/components/forms/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/client";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import { resolvePostAuthPath, roleFromUser } from "@/lib/auth/session";
import { validateLoginForm } from "@/lib/validations/auth";
import { useAuth } from "@/providers/AuthProvider";
import type { AuthFormErrors, LoginFormValues } from "@/types/auth";

type LoginFormProps = {
  redirectTo?: string | null;
};

const initialValues: LoginFormValues = {
  email: "",
  password: "",
};

function googleCallbackPath(redirectTo: string | null | undefined): string {
  const safeRedirect =
    redirectTo && redirectTo.startsWith("/") && !redirectTo.startsWith("//")
      ? redirectTo
      : null;

  return safeRedirect
    ? `/login?redirectTo=${encodeURIComponent(safeRedirect)}`
    : "/login";
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const hasRedirectedRef = useRef(false);

  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthFormErrors<LoginFormValues>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isLoading || !isAuthenticated || hasRedirectedRef.current) return;
    hasRedirectedRef.current = true;
    router.replace(resolvePostAuthPath(redirectTo, user?.role ?? null));
  }, [isLoading, isAuthenticated, user, redirectTo, router]);

  function handleChange(field: keyof LoginFormValues) {
    return (event: ChangeEvent<HTMLInputElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setFormError(null);
      if (Object.keys(errors).length > 0) {
        setErrors(validateLoginForm(next));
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

    const validation = validateLoginForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      focusFirstInvalid();
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: values.email.trim(),
        password: values.password,
      });

      if (error) {
        setFormError(
          getAuthErrorMessage(
            error,
            "We couldn't sign you in right now. Please try again."
          )
        );
        return;
      }

      hasRedirectedRef.current = true;
      router.replace(
        resolvePostAuthPath(redirectTo, roleFromUser(data?.user ?? null))
      );
    } catch {
      setFormError(
        "Something went wrong while signing you in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to manage your bookings, packages and events."
      footer={
        <>
          New to CaterPro?{" "}
          <Link
            href="/register"
            className="font-medium text-brand-orange underline-offset-2 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form
        ref={formRef}
        noValidate
        aria-label="Login form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="text-sm font-medium text-brand-charcoal"
          >
            Email{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
          />
          <FieldError id="login-email-error" message={errors.email} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="text-sm font-medium text-brand-charcoal"
          >
            Password{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </label>
          <div className="relative">
            <Input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Your password"
              value={values.password}
              onChange={handleChange("password")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              className="pr-10"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-brand-charcoal"
            >
              {showPassword ? (
                <EyeOffIcon aria-hidden="true" className="size-4" />
              ) : (
                <EyeIcon aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          <FieldError id="login-password-error" message={errors.password} />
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
          {submitting ? "Signing in..." : "Sign in"}
          <LogInIcon />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Fields marked with <span className="text-brand-orange">*</span> are
          required.
        </p>
      </form>

      <div className="mt-5 flex flex-col gap-3">
        <OrDivider />
        <GoogleSignInButton
          callbackPath={googleCallbackPath(redirectTo)}
          onError={setFormError}
          disabled={submitting}
        />
      </div>
    </AuthCard>
  );
}
