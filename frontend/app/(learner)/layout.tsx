import { Suspense } from "react";
import { Header } from "@/components/ui/Header";

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper-soft/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center">
        <span className="font-display text-xl font-semibold text-ink">
          Obo<span className="italic text-terracotta">Learn</span>
        </span>
      </div>
    </header>
  );
}

export default function LearnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main className="flex-1">{children}</main>
    </>
  );
}
