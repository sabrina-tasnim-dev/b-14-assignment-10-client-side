"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BriefcaseBusinessIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  LoaderCircleIcon,
  LogInIcon,
  UserIcon,
  UserPlusIcon,
} from "lucide-react";
import { cn } from "cn";
import { AuthCard } from "@/components/auth/AuthCard";
import {
  GoogleSignInButton,
  OrDivider,
} from "@/components/auth/GoogleSignInButton";
import { FieldError } from "@/components/forms/FieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DuplicateManagerApplicationError,
  submitManagerApplication,
} from "@/lib/api/managerApplications";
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

type RegisterFormProps = {
  redirectTo?: string | null;
};

type RegisterAccountType = "customer" | "manager";

type ManagerApplicationState =
  | { phase: "submitting" }
  | { phase: "success"; message: string }
  | { phase: "duplicate"; message: string }
  | { phase: "error"; message: string };

export function RegisterForm({ redirectTo }: RegisterFormProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const hasRedirectedRef = useRef(false);

  const safeRedirectTo =
    redirectTo &&
    redirectTo.startsWith("/") &&
    !redirectTo.startsWith("//")
      ? redirectTo
      : null;

  const loginHref = safeRedirectTo
    ? `/login?redirectTo=${encodeURIComponent(safeRedirectTo)}`
    : "/login";

  const googleCallbackPath = safeRedirectTo
    ? `/register?redirectTo=${encodeURIComponent(safeRedirectTo)}`
    : "/register";

  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [accountType, setAccountType] =
    useState<RegisterAccountType>("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<AuthFormErrors<RegisterFormValues>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  const [createdAsManager, setCreatedAsManager] = useState(false);
  const [postAuthPath, setPostAuthPath] = useState<string | null>(null);
  const [managerApplication, setManagerApplication] =
    useState<ManagerApplicationState | null>(null);

  useEffect(() => {
    if (isLoading || !isAuthenticated || hasRedirectedRef.current) return;

    hasRedirectedRef.current = true;

    const destination =
      user?.role === "customer" ? safeRedirectTo : null;

    router.replace(
      resolvePostAuthPath(destination, user?.role ?? null)
    );
  }, [isLoading, isAuthenticated, user, safeRedirectTo, router]);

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

      const newRole = roleFromUser(data?.user);

      const signedInPath = data?.token
        ? resolvePostAuthPath(
            accountType === "customer" && newRole === "customer"
              ? safeRedirectTo
              : null,
            newRole
          )
        : null;

      if (accountType === "manager") {
        hasRedirectedRef.current = true;
        setCreatedAsManager(true);
        setPostAuthPath(signedInPath);
        setAccountCreated(true);
        setManagerApplication({ phase: "submitting" });

        try {
          const message = await submitManagerApplication();
          setManagerApplication({ phase: "success", message });
        } catch (applicationError) {
          const message =
            applicationError instanceof Error && applicationError.message
              ? applicationError.message
              : "We couldn't submit your manager application right now.";

          setManagerApplication({
            phase:
              applicationError instanceof DuplicateManagerApplicationError
                ? "duplicate"
                : "error",
            message,
          });
        }

        return;
      }

      if (signedInPath) {
        hasRedirectedRef.current = true;
        router.replace(signedInPath);
        return;
      }

      if (safeRedirectTo) {
        setPostAuthPath(loginHref);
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
              href={loginHref}
              className="font-medium text-brand-orange underline-offset-2 hover:underline"
            >
              Sign in
            </Link>
          </>
        }
      >
        <div
          role="status"
          aria-busy={
            createdAsManager && managerApplication?.phase === "submitting"
          }
          className="flex flex-col gap-4 rounded-lg border border-brand-forest/20 bg-brand-light/40 px-4 py-4"
        >
          <p className="flex items-start gap-2 text-sm text-brand-forest">
            {createdAsManager && managerApplication?.phase !== "success" ? (
              <LoaderCircleIcon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 animate-spin"
              />
            ) : (
              <CheckCircle2Icon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0"
              />
            )}

            {createdAsManager
              ? managerApplication?.phase === "success"
                ? "Your account is active as a Customer. A CaterPro administrator must approve your manager application before your role changes."
                : "Your CaterPro account has been created."
              : "You can now sign in with your email and password to start using CaterPro."}
          </p>

          {createdAsManager &&
            managerApplication?.phase === "submitting" && (
              <p className="text-xs text-muted-foreground">
                Submitting your manager application…
              </p>
            )}

          {createdAsManager &&
            managerApplication?.phase === "success" && (
              <p className="text-xs text-muted-foreground">
                {managerApplication.message} — your application is pending
                review.
              </p>
            )}

          {createdAsManager &&
            managerApplication?.phase === "duplicate" && (
              <p className="text-xs text-muted-foreground">
                {managerApplication.message}. A CaterPro administrator will
                review your existing application.
              </p>
            )}

          {createdAsManager &&
            managerApplication?.phase === "error" && (
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                We couldn&apos;t submit your manager application:{" "}
                {managerApplication.message}. Sign in with your new account
                and apply again — your registration is already complete, so
                you don&apos;t need to create another account.
              </p>
            )}

          <Button
            type="button"
            size="lg"
            className="w-full"
            disabled={submitting}
            onClick={() => router.replace(postAuthPath ?? "/login")}
          >
            {postAuthPath && !postAuthPath.startsWith("/login")
              ? "Go to dashboard"
              : "Continue to login"}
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
            href={loginHref}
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
          <p
            id="register-account-type-label"
            className="text-sm font-medium text-brand-charcoal"
          >
            Register as{" "}
            <span aria-hidden="true" className="text-brand-orange">
              *
            </span>
          </p>

          <div
            role="group"
            aria-labelledby="register-account-type-label"
            aria-describedby={
              accountType === "manager"
                ? "register-account-type-hint"
                : undefined
            }
            className="grid grid-cols-2 gap-2"
          >
            <button
              type="button"
              onClick={() => setAccountType("customer")}
              aria-pressed={accountType === "customer"}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-lg border px-3 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                accountType === "customer"
                  ? "border-brand-forest bg-brand-forest text-white"
                  : "border-brand-forest/20 bg-white text-brand-charcoal hover:bg-brand-light/50"
              )}
            >
              <UserIcon aria-hidden="true" className="size-4" />
              <span className="text-xs font-medium sm:text-sm">
                Register as Customer
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAccountType("manager")}
              aria-pressed={accountType === "manager"}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-lg border px-3 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                accountType === "manager"
                  ? "border-brand-forest bg-brand-forest text-white"
                  : "border-brand-forest/20 bg-white text-brand-charcoal hover:bg-brand-light/50"
              )}
            >
              <BriefcaseBusinessIcon aria-hidden="true" className="size-4" />
              <span className="text-xs font-medium sm:text-sm">
                Apply as Manager
              </span>
            </button>
          </div>

          {accountType === "manager" && (
            <p
              id="register-account-type-hint"
              className="text-xs text-muted-foreground"
            >
              You&apos;ll create a Customer account. A CaterPro administrator
              approves manager access.
            </p>
          )}
        </div>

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

          <div className="relative">
            <Input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
              value={values.password}
              onChange={handleChange("password")}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "register-password-error" : undefined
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

          <div className="relative">
            <Input
              id="register-confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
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
              className="pr-10"
            />

            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              aria-pressed={showConfirmPassword}
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-brand-charcoal"
            >
              {showConfirmPassword ? (
                <EyeOffIcon aria-hidden="true" className="size-4" />
              ) : (
                <EyeIcon aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>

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
          {submitting
            ? "Creating account..."
            : accountType === "manager"
              ? "Apply as Manager"
              : "Create account"}
          <UserPlusIcon />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Fields marked with <span className="text-brand-orange">*</span> are
          required.
        </p>
      </form>

      <div className="mt-5 flex flex-col gap-3">
        <OrDivider />

        <GoogleSignInButton
          callbackPath={googleCallbackPath}
          onError={setFormError}
          disabled={submitting}
        />

        {accountType === "manager" && (
          <p className="text-center text-xs text-muted-foreground">
            Google sign-up always creates a Customer account.
          </p>
        )}
      </div>
    </AuthCard>
  );
}