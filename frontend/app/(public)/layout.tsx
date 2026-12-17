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

export default function PublicLayout({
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
      <footer className="border-t border-border bg-bg-primary py-8 text-center text-sm text-text-muted">
        © 2025 OboLearn. All rights reserved.
      </footer>
    </>
  );
}
