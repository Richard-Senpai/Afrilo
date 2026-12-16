import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/AuthForms";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <Suspense fallback={<Skeleton className="h-80 w-full" />}>
      <LoginForm />
    </Suspense>
  );
}
