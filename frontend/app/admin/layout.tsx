import { Suspense } from "react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg-secondary">
      {/* Admin top bar */}
      <header className="border-b border-border-strong bg-text-primary text-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link
                href="/admin"
                className="font-heading text-lg font-semibold tracking-tight focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Admin Studio
              </Link>
              <nav
                className="flex items-center gap-4 text-sm"
                aria-label="Admin"
              >
                <Link
                  href="/admin"
                  className="font-mono text-xs uppercase tracking-wider text-bg-primary/90 underline-offset-4 hover:underline"
                >
                  Courses
                </Link>
              </nav>
            </div>
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-wider text-bg-primary/80 underline-offset-4 hover:text-bg-primary hover:underline"
            >
              ← Back to site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Auth check happens inside each page inside a Suspense boundary */}
        {children}
      </main>
    </div>
  );
}
