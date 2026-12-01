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
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-slate-900 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-sm font-bold">
              Ob
            </div>
            <span>OboLearn</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Verify your email
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-slate-400">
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

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-indigo-500/10 border border-gray-200 dark:border-slate-700 p-8">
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

            <Button
              type="submit"
              className="w-full shadow-lg shadow-indigo-500/30"
              loading={isPending}
            >
              Verify email
            </Button>

            <p className="text-center text-sm text-gray-600 dark:text-slate-400">
              Didn&apos;t get a code?{" "}
              <button
                type="button"
                onClick={handleResend}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
              >
                Resend
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
