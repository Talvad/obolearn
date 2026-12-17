import { forwardRef } from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "success" | "warning" | "error";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

const variantClasses: Record<string, string> = {
  default: "bg-primary text-white border border-primary",
  secondary: "bg-bg-tertiary text-text-secondary border border-border",
  success: "bg-success-light text-success border border-success/20",
  warning: "bg-warning/10 text-warning border border-warning/20",
  error: "bg-error-light text-error border border-error/20",
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-1 text-[11px]",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { children, variant = "secondary", size = "md", className = "", icon, ...props },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center gap-1.5 rounded-[2px] font-mono uppercase tracking-wider ${variantClasses[variant]} ${sizeClasses[size]} font-semibold ${className}`}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    );
  },
);
Badge.displayName = "Badge";
