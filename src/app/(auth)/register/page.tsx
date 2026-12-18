import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Create a CaterPro account to book catering packages for your events.",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-brand-cream px-4 py-12">
      <RegisterForm />
    </div>
  );
}
