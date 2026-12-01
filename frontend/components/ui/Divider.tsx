import { forwardRef } from "react";

interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", className = "" }, ref) => {
    const baseClasses = "bg-line";

    if (orientation === "horizontal") {
      return (
        <div
          ref={ref}
          className={`${baseClasses} h-[2px] w-full ${className}`}
          role="separator"
          aria-orientation="horizontal"
        />
      );
    }

    return (
      <div
        ref={ref}
        className={`${baseClasses} w-[2px] h-full ${className}`}
        role="separator"
        aria-orientation="vertical"
      />
    );
  },
);
Divider.displayName = "Divider";
