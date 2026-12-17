"use client";

/**
 * UserMenu — Avatar dropdown for the signed-in user.
 *
 * Click the avatar to open (keyboard and touch friendly). On devices with a
 * mouse the menu also opens on hover and closes shortly after the pointer
 * leaves both the trigger and the panel.
 *
 * Contents: name/email, Dashboard, Admin (admins only), Sign out.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuLabel,
} from "@/components/ui/Menu";

const HOVER_CLOSE_DELAY_MS = 160;

interface UserMenuProps {
  user: {
    userId: string;
    email: string;
    name?: string;
    groups: string[];
  };
}

export function UserMenu({ user }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), HOVER_CLOSE_DELAY_MS);
  };

  // Clear any pending timer when the menu unmounts.
  useEffect(() => cancelClose, []);

  const handleHoverOpen = (event: React.PointerEvent) => {
    // Touch and pen taps should not trigger the hover behaviour.
    if (event.pointerType === "mouse") openMenu();
  };

  const displayName = user.name?.trim() || user.email;
  const initial = displayName.charAt(0).toUpperCase();
  const isAdmin = user.groups.includes("admin");

  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger asChild>
        <button
          type="button"
          aria-label="Open user menu"
          onPointerEnter={handleHoverOpen}
          onPointerLeave={scheduleClose}
          className="group flex items-center gap-2 rounded-full border border-border bg-bg-primary p-1 pr-2.5 transition-colors hover:border-primary/30 hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 data-[state=open]:border-primary/30 data-[state=open]:bg-bg-secondary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
            {initial}
          </span>
          <ChevronDown
            className="h-4 w-4 text-text-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </button>
      </MenuTrigger>

      <MenuContent
        align="end"
        alignOffset={-4}
        className="w-64"
        onPointerEnter={openMenu}
        onPointerLeave={scheduleClose}
      >
        <MenuLabel>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text-primary">
                {displayName}
              </p>
              {user.name ? (
                <p className="truncate text-xs font-normal text-text-muted">
                  {user.email}
                </p>
              ) : null}
            </div>
          </div>
        </MenuLabel>

        <MenuSeparator />

        <MenuItem asChild>
          <Link href="/dashboard">
            <LayoutDashboard className="h-4 w-4 text-primary" aria-hidden="true" />
            Dashboard
          </Link>
        </MenuItem>

        {isAdmin ? (
          <MenuItem asChild>
            <Link href="/admin">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Admin
            </Link>
          </MenuItem>
        ) : null}

        <MenuSeparator />

        <MenuItem asChild variant="destructive">
          <Link href="/auth/logout">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Link>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
