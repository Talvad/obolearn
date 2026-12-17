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
      <header className="sticky top-0 z-50 border-b border-border bg-bg-primary/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Brand + Browse */}
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-white shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5">
                  Ob
                </span>
                <span className="font-heading text-xl font-semibold tracking-tight text-text-primary">
                  Obo<span className="text-primary italic">Learn</span>
                </span>
              </Link>
              <Link
                href="/courses"
                className={`hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === "/courses"
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-text-secondary hover:text-primary hover:bg-bg-tertiary"
                }`}
              >
                Browse
              </Link>
            </div>

            {/* Right: Avatar / Auth */}
            <div className="flex items-center gap-3">
              {user ? (
                <UserMenu user={user} />
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/auth/login"
                    className="hidden sm:block px-4 py-2 text-sm font-medium text-text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="rounded-lg border border-primary bg-primary px-5 py-2 text-white font-medium shadow-sm hover:bg-primary-hover transition-colors"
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
