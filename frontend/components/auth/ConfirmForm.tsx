"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { confirmSignUp, resendConfirmationCode } from "@/lib/auth/cognito";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Alert } from "@/components/ui/Alert";

export function ConfirmForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") ?? "";

  const [email, setEmail] = useState(emailParam);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const result = await confirmSignUp(email, code);
      if (!result.success) {
        setError(result.error ?? "Confirmation failed");
        return;
      }
      router.push("/auth/login?confirmed=1");
    });
  };

  const handleResend = async () => {
    const result = await resendConfirmationCode(email);
    if (result.success) setResent(true);
    else setError(result.error ?? "Could not resend code");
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
          <h1 className="font-heading text-3xl font-semibold text-text-primary">
            Verify your email
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            We sent a 6-digit code to {emailParam || "your email"}
          </p>
        </div>

        {error && <Alert type="error" message={error} className="mb-6" />}
        {resent && (
          <Alert
            type="success"
            message="Code resent — check your email."
            className="mb-6"
          />
        )}

        <div className="rounded-[2px] border border-border-strong bg-bg-primary p-8 shadow-sharp">
          <form onSubmit={handleSubmit} className="space-y-5">
            {!emailParam && (
              <Input
                id="email"
                type="email"
                label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            )}

            <Input
              id="code"
              type="text"
              label="Verification code"
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              inputMode="numeric"
              maxLength={6}
              autoComplete="one-time-code"
            />

            <Button type="submit" className="w-full" loading={isPending}>
              Verify email
            </Button>

            <p className="text-center text-sm text-text-muted pt-2 border-t border-border">
              <span className="block mt-4">
                Didn&apos;t get a code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-semibold text-primary underline-offset-4 hover:underline cursor-pointer"
                >
                  Resend
                </button>
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
