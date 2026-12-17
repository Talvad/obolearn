"use client";

/**
 * HeaderClient — Client-side interactivity for the LMS header.
 *
 * Layout:
 *   Left: Brand + Browse link
 *   Right: Avatar (click → dropdown with Dashboard / Admin / Sign out)
 *   Unauthenticated: Sign in + Get started buttons
 */

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileMenuToggle } from "@/components/ui/MobileMenuToggle";
import { UserMenu } from "@/components/ui/UserMenu";
import { MobileNav } from "@/components/ui/MobileNav";

interface HeaderClientProps {
  user: {
    userId: string;
    email: string;
    name?: string;
    groups: string[];
  } | null;
}

export function HeaderClient({ user }: HeaderClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg-primary/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Brand + Browse */}
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-border-strong bg-text-primary font-mono text-xs font-bold tracking-tighter text-bg-primary shadow-sharp-sm transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  OB
                </span>
                <span className="font-heading text-xl font-semibold tracking-tight text-text-primary">
                  Obo<span className="text-primary italic">Learn</span>
                </span>
              </Link>
              <nav className="hidden lg:flex items-center gap-2" aria-label="Main">
                <Link
                  href="/courses"
                  className={`px-3 py-1.5 rounded-[2px] text-sm font-medium transition-colors border ${
                    pathname === "/courses"
                      ? "border-border-strong bg-bg-tertiary text-text-primary"
                      : "border-transparent text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
                  }`}
                >
                  Browse
                </Link>
                {user ? (
                  <Link
                    href="/dashboard"
                    className={`px-3 py-1.5 rounded-[2px] text-sm font-medium transition-colors border ${
                      pathname === "/dashboard"
                        ? "border-border-strong bg-bg-tertiary text-text-primary"
                        : "border-transparent text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
                    }`}
                  >
                    Dashboard
                  </Link>
                ) : null}
              </nav>
            </div>

            {/* Right: Avatar / Auth */}
            <div className="flex items-center gap-3">
              {user ? (
                <UserMenu user={user} />
              ) : (
                <div className="flex items-center gap-2.5">
                  <Link
                    href="/auth/login"
                    className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="rounded-[2px] border border-border-strong bg-primary px-5 py-2 text-sm text-white font-semibold shadow-sharp-sm hover:bg-primary-hover transition-colors"
                  >
                    Get started
                  </Link>
                </div>
              )}

              <MobileMenuToggle
                isOpen={isMenuOpen}
                onToggle={() => setIsMenuOpen((v) => !v)}
              />
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        user={user}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
