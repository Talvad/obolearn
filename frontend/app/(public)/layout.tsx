import { Suspense } from "react";
import Header from "@/components/ui/Header";

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-primary/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-border-strong bg-text-primary font-mono text-xs font-bold text-bg-primary">
          OB
        </span>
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
      <footer className="border-t border-border bg-bg-primary py-8 text-center font-mono text-xs uppercase tracking-wider text-text-muted">
        © 2026 OboLearn — All rights reserved
      </footer>
    </>
  );
}
