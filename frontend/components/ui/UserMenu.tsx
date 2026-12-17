"use client";

/**
 * UserMenu — Client component for the user profile dropdown.
 */

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface UserMenuProps {
  user: {
    userId: string;
    email: string;
    name?: string;
    groups: string[];
  };
}

export function UserMenu({ user }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex items-center gap-3">
      <div className="hidden md:flex flex-col items-end">
        <span className="text-sm font-medium text-text-primary">
          {user.name || user.email}
        </span>
        <span className="overline text-primary">
          {user.groups.includes("admin") ? "Admin" : "Learner"}
        </span>
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="User profile menu"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <div
          className="h-8 w-8 rounded-full border border-border bg-bg-secondary flex items-center justify-center font-heading text-sm font-bold text-text-primary"
          aria-hidden="true"
        >
          {user.name?.charAt(0).toUpperCase() ||
            user.email.charAt(0).toUpperCase()}
        </div>
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-bg-primary shadow-lg z-50">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-medium text-text-primary">
              {user.name || user.email}
            </p>
            <p className="text-xs text-text-muted">{user.email}</p>
          </div>
          <div className="py-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-2 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-primary transition-colors"
            >
              <span className="h-5 w-5 flex items-center justify-center rounded bg-primary/10 text-primary">
                📊
              </span>
              Dashboard
            </Link>
            {user.groups.includes("admin") && (
              <Link
                href="/admin"
                className="flex items-center gap-3 px-4 py-2 text-sm text-text-secondary hover:bg-bg-tertiary hover:text-primary transition-colors"
              >
                <span className="h-5 w-5 flex items-center justify-center rounded bg-primary/10 text-primary">
                  ⚙️
                </span>
                Admin
              </Link>
            )}
            <Link
              href="/auth/logout"
              className="flex items-center gap-3 px-4 py-2 text-sm text-error hover:bg-error/5 hover:text-error transition-colors"
            >
              <span className="h-5 w-5 flex items-center justify-center rounded bg-error/10 text-error">
                🚪
              </span>
              Sign out
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
