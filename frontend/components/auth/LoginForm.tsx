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

      // Store the ID token in a cookie via the API route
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
    <div className="grain flex min-h-screen items-center justify-center bg-paper px-4 py-12">
      <div className="reveal w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 mb-4 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[2px] border-2 border-ink bg-forest font-display text-base font-bold text-cream shadow-print-sm">
              Ob
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-ink">
              Obo<span className="italic text-terracotta">Learn</span>
            </span>
          </Link>
          <h1 className="font-display text-3xl font-semibold text-ink">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Sign in to continue learning
          </p>
        </div>

        {error && <Alert type="error" message={error} className="mb-6" />}

        <div className="rounded-[4px] border-2 border-ink bg-cream p-8 shadow-print">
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
                className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" loading={isPending}>
              Sign in
            </Button>

            <p className="text-center text-sm text-ink-soft pt-2 border-t-2 border-line">
              <span className="block mt-4">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth/register"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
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
