import { MIN_PASSWORD_LENGTH } from "@/lib/validations/auth";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "The email or password you entered is incorrect.",
  INVALID_PASSWORD: "The password you entered is incorrect.",
  USER_NOT_FOUND: "We couldn't find an account for those details.",
  CREDENTIAL_ACCOUNT_NOT_FOUND: "We couldn't find an account for those details.",
  EMAIL_NOT_VERIFIED:
    "Please verify your email address before signing in.",
  USER_ALREADY_EXISTS:
    "An account with this email already exists. Try signing in instead.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "An account with this email already exists. Try signing in instead.",
  PASSWORD_TOO_SHORT: `Please use at least ${MIN_PASSWORD_LENGTH} characters.`,
  INVALID_EMAIL: "Please enter a valid email address.",
  VALIDATION_ERROR: "Please check your details and try again.",
  SESSION_EXPIRED: "Your session has expired. Please sign in again.",
  SESSION_NOT_FRESH: "Please sign in again to continue.",
  FAILED_TO_CREATE_USER:
    "We couldn't create your account right now. Please try again.",
  FAILED_TO_CREATE_SESSION:
    "We couldn't start your session right now. Please try again.",
  PROVIDER_NOT_FOUND:
    "Google sign-in isn't available right now. Please sign in with your email and password instead.",
  INVALID_CALLBACK_URL:
    "Google sign-in couldn't return to CaterPro. Please try again or sign in with your email and password.",
};

type ErrorRecord = Record<string, unknown>;

function asRecord(value: unknown): ErrorRecord | null {
  return value && typeof value === "object" ? (value as ErrorRecord) : null;
}

function readString(record: ErrorRecord | null, key: string): string | null {
  const value = record?.[key];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export function getAuthErrorMessage(error: unknown, fallback: string): string {
  const record = asRecord(error);
  if (!record) return fallback;

  const body = asRecord(record.error) ?? record;
  const code = readString(body, "code") ?? readString(record, "code");
  if (code && AUTH_ERROR_MESSAGES[code]) {
    return AUTH_ERROR_MESSAGES[code];
  }

  const message = readString(body, "message") ?? readString(record, "message");
  if (message) {
    return message;
  }

  const status =
    typeof record.status === "number"
      ? record.status
      : typeof body.status === "number"
        ? body.status
        : null;

  if (status === 401) {
    return "The email or password you entered is incorrect.";
  }
  if (status === 409) {
    return "An account with this email already exists. Try signing in instead.";
  }
  if (status !== null && status >= 500) {
    return "The authentication service is unavailable right now. Please try again later.";
  }
  if (status !== null && status >= 400) {
    return "We couldn't complete that request. Please check your details and try again.";
  }

  return fallback;
}
