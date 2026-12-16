import { Suspense } from "react";
import type { Metadata } from "next";
import { SignupForm } from "@/features/auth/AuthForms";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = { title: "Create Account" };

export default function SignupPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <SignupForm />
    </Suspense>
  );
}
