"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { enroll } from "@/lib/api/client";
import { Button } from "@/components/ui/Button";

interface EnrollButtonProps {
  courseId: string;
  token: string | null;
}

export function EnrollButton({ courseId, token }: EnrollButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  if (!token) {
    return (
      <a
        href={`/auth/login?redirect=/courses/${courseId}`}
        className="press inline-flex items-center justify-center gap-2 rounded-[2px] border-2 border-ink bg-forest px-6 py-3 text-cream font-semibold shadow-print-sm hover:shadow-print transition-all"
      >
        Sign in to enroll
      </a>
    );
  }

  const handleEnroll = () => {
    setError("");
    startTransition(async () => {
      try {
        await enroll(courseId, token);
        router.push(`/courses/${courseId}/lessons`);
        router.refresh();
      } catch {
        setError("Could not enroll. Please try again.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        size="lg"
        className="w-full"
        onClick={handleEnroll}
        loading={isPending}
      >
        Enroll for free
      </Button>
      {error && <p className="text-sm text-terracotta">{error}</p>}
    </div>
  );
}
