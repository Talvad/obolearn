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
        className="fixed inset-0 z-40 bg-text-primary/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-bg-primary border-r border-border-strong shadow-sharp"
        aria-label="Mobile navigation"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-border-strong bg-text-primary font-mono text-xs font-bold text-bg-primary">
              OB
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
        <nav className="p-5 space-y-2" aria-label="Mobile navigation">
          <Link
            href="/courses"
            onClick={onClose}
            className={`block px-3 py-2.5 rounded-[2px] border text-sm font-medium transition-colors ${
              pathname === "/courses"
                ? "border-border-strong bg-bg-tertiary text-text-primary"
                : "border-transparent text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
            }`}
          >
            Browse
          </Link>
          {user ? (
            <div className="pt-3 mt-3 border-t border-border space-y-1">
              <Link
                href="/dashboard"
                onClick={onClose}
                className="block px-3 py-2.5 rounded-[2px] text-sm font-medium text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
              >
                Dashboard
              </Link>
              {user.groups.includes("admin") && (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="block px-3 py-2.5 rounded-[2px] text-sm font-medium text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full text-left block px-3 py-2.5 rounded-[2px] text-sm font-medium text-error hover:bg-error-light transition-colors cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="pt-4 mt-4 border-t border-border space-y-2.5">
              <Link
                href="/auth/login"
                onClick={onClose}
                className="block px-3 py-2.5 rounded-[2px] text-sm font-medium text-text-primary text-center border border-border-strong hover:bg-bg-tertiary transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                onClick={onClose}
                className="block px-3 py-2.5 rounded-[2px] border border-border-strong text-sm font-semibold text-white text-center bg-primary shadow-sharp-sm hover:bg-primary-hover transition-colors"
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
