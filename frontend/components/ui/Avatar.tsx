import { forwardRef } from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses: Record<string, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-14 w-14 text-lg",
};

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = "md", className = "" }, ref) => {
    const getInitials = (fullName: string): string => {
      const parts = fullName.trim().split(" ");
      if (parts.length === 0) return "";
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (
        parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
      ).toUpperCase();
    };

    return (
      <div
        ref={ref}
        className={`inline-flex items-center justify-center rounded-[2px] border border-border-strong bg-bg-secondary font-heading font-semibold text-text-primary text-center ${sizeClasses[size]} ${className}`}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name || "User avatar"}
            className="h-full w-full rounded-[2px] object-cover"
          />
        ) : name ? (
          <span>{getInitials(name)}</span>
        ) : (
          <svg
            className="h-1/2 w-1/2 mx-auto text-text-muted"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )}
      </div>
    );
  },
);
Avatar.displayName = "Avatar";
