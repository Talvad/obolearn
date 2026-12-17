"use client";

/**
 * MobileNav — Client component for the full-screen mobile navigation overlay.
 *
 * Layout:
 *   Top: Brand + Browse
 *   Bottom section: Dashboard / Admin / Sign out (or Sign in / Get started)
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { signOutAndRedirect } from "@/lib/auth/cognito";

interface MobileNavProps {
  user: {
    userId: string;
    email: string;
    name?: string;
    groups: string[];
  } | null;
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileNav({
  user,
  isOpen,
  onClose,
  pathname,
}: MobileNavProps) {
  const router = useRouter();

  if (!isOpen) return null;

  const handleSignOut = () => {
    onClose();
    void signOutAndRedirect(router);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-y-0 left-0 z-50 w-full max-w-md bg-bg-primary border-r border-border shadow-xl transform transition-transform duration-300 translate-x-0"
        aria-label="Mobile navigation"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          <Link href="/" onClick={onClose} className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-white shadow-sm">
              Ob
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight text-text-primary">
              Obo<span className="text-primary italic">Learn</span>
            </span>
          </Link>
          <Button size="sm" variant="ghost" onClick={onClose} aria-label="Close menu">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </Button>
        </div>
        <nav className="p-6 space-y-4" aria-label="Mobile navigation">
          <Link
            href="/courses"
            onClick={onClose}
            className={`block px-3 py-3 rounded-xl font-medium transition-colors ${
              pathname === "/courses"
                ? "bg-primary/10 text-primary"
                : "text-text-secondary hover:bg-bg-tertiary hover:text-primary"
            }`}
          >
            Browse
          </Link>
          {user ? (
            <div className="pt-4 border-t border-border">
              <Link
                href="/dashboard"
                onClick={onClose}
                className="block px-3 py-3 rounded-xl font-medium text-text-secondary hover:bg-bg-tertiary hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              {user.groups.includes("admin") && (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="block px-3 py-3 rounded-xl font-medium text-text-secondary hover:bg-bg-tertiary hover:text-primary transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full text-left block px-3 py-3 rounded-xl font-medium text-error hover:bg-error/5 hover:text-error transition-colors"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-border space-y-3">
              <Link
                href="/auth/login"
                onClick={onClose}
                className="block px-3 py-3 rounded-xl font-medium text-text-primary text-center border border-border hover:bg-bg-tertiary transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                onClick={onClose}
                className="block px-3 py-3 rounded-xl font-medium text-white text-center bg-primary hover:bg-primary-hover transition-colors"
              >
                Get started
              </Link>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
