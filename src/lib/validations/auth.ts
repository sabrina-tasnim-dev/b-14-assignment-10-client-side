import type {
  AuthFormErrors,
  LoginFormValues,
  RegisterFormValues,
} from "@/types/auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MIN_PASSWORD_LENGTH = 8;

export function validateLoginForm(
  values: LoginFormValues
): AuthFormErrors<LoginFormValues> {
  const errors: AuthFormErrors<LoginFormValues> = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Please enter your password.";
  }

  return errors;
}

export function validateRegisterForm(
  values: RegisterFormValues
): AuthFormErrors<RegisterFormValues> {
  const errors: AuthFormErrors<RegisterFormValues> = {};
  const name = values.name.trim();
  const email = values.email.trim();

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

  if (!values.password) {
    errors.password = "Please create a password.";
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Please use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
