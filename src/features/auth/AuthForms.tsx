"use client";

/**
 * Modular authentication forms (Login, Sign Up with Email Verification,
 * Google OAuth, Forgot Password, and Reset Password) preserving ?next= redirects.
 */

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Mail } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { isSupabaseConfigured } from "@/config/env";
import { createSupabaseBrowserClient } from "@/lib/db/supabase-browser";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/lib/validation/schemas";

function getSafeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/account";
  return raw;
}

function GoogleAuthButton({ nextPath }: { nextPath: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogle = async () => {
    if (!isSupabaseConfigured()) {
      setError("Add your Supabase keys to .env.local to enable Google sign-in.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (oauthError) {
        setError(oauthError.message);
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start Google sign-in.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="outline"
        fullWidth
        isLoading={loading}
        onClick={handleGoogle}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.72 4.34-5.27 4.34-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.16 14.69 3.2 12.17 3.2 7.21 3.2 3.2 7.21 3.2 12.15s4.01 8.95 8.97 8.95c5.18 0 8.61-3.64 8.61-8.77 0-.59-.06-1.04-.15-1.23Z"
          />
        </svg>
        Continue with Google
      </Button>
      {error && <p className="text-xs font-medium text-burgundy">{error}</p>}
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNext(searchParams.get("next"));
  const isCheckoutRedirect = nextPath.startsWith("/checkout");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    searchParams.get("error") === "verification_failed"
      ? "That verification link expired or was already used. Please sign in or request a new link."
      : null
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details.");
      return;
    }

    if (!isSupabaseConfigured()) {
      setError("Add your Supabase URL and anon key to .env.local to sign in.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-burgundy">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-black/65">
          Sign in to your Afrilo account to view orders and continue shopping.
        </p>
      </div>

      {isCheckoutRedirect && (
        <div className="rounded-[var(--radius-control)] bg-blush px-4 py-3 text-xs leading-relaxed text-burgundy">
          Sign in or create an account to complete checkout—your shopping bag stays
          intact and merges automatically.
        </div>
      )}

      <GoogleAuthButton nextPath={nextPath} />

      <div className="relative flex items-center justify-center">
        <span className="h-px w-full bg-[var(--border-subtle)]" />
        <span className="absolute bg-white px-3 text-[11px] uppercase tracking-[0.14em] text-black/45">
          or email
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-burgundy underline underline-offset-4 hover:text-black"
          >
            Forgot password?
          </Link>
        </div>

        {error && <p className="text-xs font-medium text-burgundy">{error}</p>}

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
          Sign In
        </Button>
      </form>

      <p className="text-center text-xs text-black/65">
        New to Afrilo?{" "}
        <Link
          href={`/signup?next=${encodeURIComponent(nextPath)}`}
          className="font-semibold text-burgundy underline underline-offset-4 hover:text-black"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeNext(searchParams.get("next"));
  const isCheckoutRedirect = nextPath.startsWith("/checkout");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = signupSchema.safeParse({ fullName, email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }

    if (!isSupabaseConfigured()) {
      setError("Add your Supabase URL and anon key to .env.local to create an account.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          emailRedirectTo,
          data: { full_name: parsed.data.fullName },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (data.session) {
        router.push(nextPath);
        router.refresh();
      } else {
        setVerificationSent(true);
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account.");
      setLoading(false);
    }
  };

  if (verificationSent) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush text-burgundy">
          <Mail className="h-6 w-6" />
        </span>
        <h1 className="font-heading text-2xl font-extrabold text-burgundy">
          Verify your email
        </h1>
        <p className="text-sm leading-relaxed text-black/75">
          We sent a verification link to <strong>{email}</strong>. Click the link in
          your inbox to activate your account and return directly to{" "}
          <strong>{isCheckoutRedirect ? "checkout" : "your dashboard"}</strong> with
          your bag intact.
        </p>
        <Link
          href={`/login?next=${encodeURIComponent(nextPath)}`}
          className="mt-2 text-xs font-semibold text-burgundy underline underline-offset-4"
        >
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-burgundy">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-black/65">
          Track orders, save delivery addresses, and sync your wishlist across devices.
        </p>
      </div>

      {isCheckoutRedirect && (
        <div className="rounded-[var(--radius-control)] bg-blush px-4 py-3 text-xs leading-relaxed text-burgundy">
          Your shopping bag is saved and will carry right into checkout after you sign up.
        </div>
      )}

      <GoogleAuthButton nextPath={nextPath} />

      <div className="relative flex items-center justify-center">
        <span className="h-px w-full bg-[var(--border-subtle)]" />
        <span className="absolute bg-white px-3 text-[11px] uppercase tracking-[0.14em] text-black/45">
          or email
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Full Name"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Amara Okafor"
          required
        />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        <Input
          label="Password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          helperText="Minimum 8 characters. Email verification is required."
          required
        />

        {error && <p className="text-xs font-medium text-burgundy">{error}</p>}

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs text-black/65">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(nextPath)}`}
          className="font-semibold text-burgundy underline underline-offset-4 hover:text-black"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email.");
      return;
    }

    if (!isSupabaseConfigured()) {
      setError("Add your Supabase keys to .env.local to send reset emails.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        parsed.data.email,
        { redirectTo }
      );
      if (resetError) {
        setError(resetError.message);
        setLoading(false);
        return;
      }
      setSent(true);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send reset email.");
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush text-burgundy">
          <Check className="h-6 w-6" />
        </span>
        <h1 className="font-heading text-2xl font-extrabold text-burgundy">
          Check your inbox
        </h1>
        <p className="text-sm text-black/75">
          If an account exists for <strong>{email}</strong>, a password reset link
          is on its way.
        </p>
        <Link
          href="/login"
          className="mt-2 text-xs font-semibold text-burgundy underline underline-offset-4"
        >
          Return to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-burgundy">
          Reset password
        </h1>
        <p className="mt-1.5 text-sm text-black/65">
          Enter your email and we&apos;ll send a secure link to choose a new password.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
        {error && <p className="text-xs font-medium text-burgundy">{error}</p>}
        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
          Send Reset Link
        </Button>
      </form>

      <p className="text-center text-xs text-black/65">
        Remembered it?{" "}
        <Link
          href="/login"
          className="font-semibold text-burgundy underline underline-offset-4"
        >
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your passwords.");
      return;
    }

    if (!isSupabaseConfigured()) {
      setError("Add your Supabase keys to .env.local to update your password.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: updateError } = await supabase.auth.updateUser({
        password: parsed.data.password,
      });
      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }
      router.push("/account?passwordUpdated=1");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update password.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-burgundy">
          Choose a new password
        </h1>
        <p className="mt-1.5 text-sm text-black/65">
          Enter a strong password of at least 8 characters for your Afrilo account.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="New Password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        {error && <p className="text-xs font-medium text-burgundy">{error}</p>}
        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
          Update Password
        </Button>
      </form>
    </div>
  );
}
