import { Suspense } from "react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grain min-h-screen bg-paper">
      {/* Admin top bar */}
      <header className="border-b-2 border-ink bg-forest text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link
                href="/admin"
                className="font-display text-lg font-semibold tracking-tight focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
              >
                Admin Panel
              </Link>
              <nav
                className="flex items-center gap-4 text-sm"
                aria-label="Admin"
              >
                <Link
                  href="/admin"
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  Courses
                </Link>
              </nav>
            </div>
            <Link
              href="/"
              className="text-sm font-semibold text-cream/90 underline-offset-4 hover:underline"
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
