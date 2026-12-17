"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth/cognito";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Alert } from "@/components/ui/Alert";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await signIn(email, password);
      if (!result.success) {
        setError(result.error ?? "Sign in failed");
        return;
      }

      const idToken = result.session!.getIdToken().getJwtToken();
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: idToken }),
      });

      router.push(redirect);
      router.refresh();
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-secondary bg-arch-grid px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-border-strong bg-text-primary font-mono text-sm font-bold text-bg-primary shadow-sharp-sm">
              OB
            </span>
            <span className="font-heading text-2xl font-semibold tracking-tight text-text-primary">
              Obo<span className="italic text-primary">Learn</span>
            </span>
          </Link>
          <h1 className="text-3xl font-heading font-semibold text-text-primary">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Sign in to continue learning
          </p>
        </div>

        {error && <Alert type="error" message={error} className="mb-6" />}

        <div className="rounded-[2px] border border-border-strong bg-bg-primary p-8 shadow-sharp">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            <div className="flex items-center justify-end">
              <Link
                href="/auth/forgot-password"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" loading={isPending}>
              Sign in
            </Button>

            <p className="text-center text-sm text-text-muted pt-2 border-t border-border">
              <span className="block mt-4">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth/register"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Create one
                </Link>
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
