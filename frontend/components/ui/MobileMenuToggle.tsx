"use client";

/**
 * MobileMenuToggle — Client component for the mobile hamburger button.
 */

import { Button } from "@/components/ui/Button";

interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileMenuToggle({ isOpen, onToggle }: MobileMenuToggleProps) {
  return (
    <Button
      size="sm"
      variant="ghost"
      className="lg:hidden"
      onClick={onToggle}
      aria-label={isOpen ? "Close main menu" : "Open main menu"}
      aria-expanded={isOpen}
    >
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
          d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
        />
      </svg>
    </Button>
  );
}
