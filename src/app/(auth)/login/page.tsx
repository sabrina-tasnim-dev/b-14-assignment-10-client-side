import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to your CaterPro account to manage bookings, packages and events.",
};

export default async function LoginPage({
  searchParams,
}: PageProps<"/login">) {
  const params = await searchParams;
  const redirect =
    typeof params.redirectTo === "string" ? params.redirectTo : null;

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-brand-cream px-4 py-12">
      <LoginForm redirectTo={redirect} />
    </div>
  );
}
