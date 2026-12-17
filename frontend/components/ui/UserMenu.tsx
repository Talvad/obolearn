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
import { useRouter } from "next/navigation";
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
import { signOutAndRedirect } from "@/lib/auth/cognito";

const HOVER_CLOSE_DELAY_MS = 180;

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
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);
  const closedByHover = useRef(false);
  const ignoreNextClose = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && ignoreNextClose.current) {
      ignoreNextClose.current = false;
      return;
    }
    cancelClose();
    if (!nextOpen) {
      openedByHover.current = false;
    }
    setOpen(nextOpen);
  };

  const scheduleClose = (event: React.PointerEvent) => {
    // Only auto-close on pointer leave when the menu was opened via mouse hover.
    if (event.pointerType !== "mouse" || !openedByHover.current) return;
    cancelClose();
    closeTimer.current = setTimeout(() => {
      openedByHover.current = false;
      closedByHover.current = true;
      setOpen(false);
    }, HOVER_CLOSE_DELAY_MS);
  };

  // Clear any pending timer when the menu unmounts.
  useEffect(() => cancelClose, []);

  const handleTriggerPointerEnter = (event: React.PointerEvent) => {
    // Touch and pen taps should not trigger the hover behaviour.
    if (event.pointerType !== "mouse") return;
    cancelClose();
    if (!open) {
      openedByHover.current = true;
      setOpen(true);
    }
  };

  const handleTriggerPointerDown = (event: React.PointerEvent) => {
    if (event.button === 0 && !event.ctrlKey && openedByHover.current) {
      // Pin a hover-opened menu open when clicked instead of immediately toggling it closed.
      openedByHover.current = false;
      if (open) {
        ignoreNextClose.current = true;
      }
    }
  };

  const handleContentPointerEnter = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") {
      cancelClose();
    }
  };

  const handleSignOut = () => {
    void signOutAndRedirect(router);
  };

  const displayName = user.name?.trim() || user.email;
  const initial = displayName.charAt(0).toUpperCase();
  const isAdmin = user.groups.includes("admin");

  return (
    <Menu modal={false} open={open} onOpenChange={handleOpenChange}>
      <MenuTrigger asChild>
        <button
          ref={triggerRef}
          type="button"
          aria-label="Open user menu"
          onPointerEnter={handleTriggerPointerEnter}
          onPointerLeave={scheduleClose}
          onPointerDown={handleTriggerPointerDown}
          className="group flex items-center gap-2 rounded-[2px] border border-border bg-bg-primary p-1 pr-2.5 transition-colors hover:border-border-strong hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 data-[state=open]:border-border-strong data-[state=open]:bg-bg-secondary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-border bg-primary-light font-mono text-xs font-bold text-primary">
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
        onPointerEnter={handleContentPointerEnter}
        onPointerLeave={scheduleClose}
        onCloseAutoFocus={(event) => {
          if (closedByHover.current) {
            closedByHover.current = false;
            event.preventDefault();
          }
        }}
        onPointerDownOutside={(event) => {
          const target = event.detail.originalEvent.target;
          if (target instanceof Node && triggerRef.current?.contains(target)) {
            event.preventDefault();
          }
        }}
      >
        <MenuLabel>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-border bg-primary-light font-mono text-xs font-bold text-primary">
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

        <MenuItem variant="destructive" onSelect={handleSignOut}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
