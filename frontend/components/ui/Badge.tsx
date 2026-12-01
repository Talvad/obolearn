import { forwardRef } from "react";

interface BadgeProps {
  children: React.ReactNode;
  color?:
    | "green"
    | "yellow"
    | "gray"
    | "blue"
    | "red"
    | "indigo"
    | "purple"
    | "pink";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: React.ReactNode;
}

const colorClasses: Record<string, string> = {
  green: "bg-forest text-cream border-ink",
  yellow: "bg-gold text-cream border-ink",
  gray: "bg-paper-soft text-ink-soft border-line",
  blue: "bg-forest text-cream border-ink",
  red: "bg-terracotta text-cream border-ink",
  indigo: "bg-forest text-cream border-ink",
  purple: "bg-gold text-cream border-ink",
  pink: "bg-terracotta text-cream border-ink",
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-1 text-[11px]",
  lg: "px-3 py-1 text-xs",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { children, color = "gray", size = "md", className = "", icon, ...props },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center gap-1.5 rounded-[2px] border ${colorClasses[color]} ${sizeClasses[size]} font-semibold uppercase tracking-wider ${className}`}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    );
  },
);
Badge.displayName = "Badge";
