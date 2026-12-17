import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[2px] font-medium tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "border border-border-strong bg-primary text-white hover:bg-primary-hover shadow-sharp-sm hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-sharp active:translate-x-0 active:translate-y-0 active:shadow-none focus-visible:ring-primary",
        secondary:
          "bg-bg-tertiary text-text-primary border border-border hover:border-border-strong hover:bg-bg-primary focus-visible:ring-primary",
        outline:
          "border border-border-strong bg-bg-primary text-text-primary hover:bg-bg-tertiary focus-visible:ring-primary",
        ghost:
          "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary focus-visible:ring-primary",
        danger:
          "border border-border-strong bg-error text-white hover:bg-error/90 shadow-sharp-sm focus-visible:ring-error",
        success:
          "border border-border-strong bg-success text-white hover:bg-success/90 shadow-sharp-sm focus-visible:ring-success",
      },
      size: {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, loading, disabled, children, ...props },
    ref,
  ) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4 mr-2"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
