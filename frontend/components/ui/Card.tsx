import { forwardRef } from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outline";
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = "default", padding = "md", className = "", children, ...props },
    ref,
  ) => {
    const baseClasses = "rounded-[2px] border border-border bg-bg-primary";

    const variantClasses = {
      default: "shadow-sharp-muted",
      elevated:
        "border-border-strong shadow-sharp-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-sharp transition-all duration-150",
      outline: "bg-transparent border border-border-strong",
    };

    const paddingClasses = {
      none: "",
      sm: "p-3",
      md: "p-5",
      lg: "p-8",
    };

    return (
      <div
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);
Card.displayName = "Card";
