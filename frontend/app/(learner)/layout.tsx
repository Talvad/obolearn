import { Suspense } from "react";
import Header from "@/components/ui/Header";

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center">
        <span className="font-heading text-xl font-semibold text-text-primary">
          Obo<span className="italic text-primary">Learn</span>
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
