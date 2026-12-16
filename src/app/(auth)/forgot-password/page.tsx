import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/features/auth/AuthForms";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
