import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "press inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold tracking-wide focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-forest text-cream border-2 border-ink shadow-print-sm hover:shadow-print hover:bg-forest-deep",
        secondary:
          "bg-cream text-ink border-2 border-ink shadow-print-sm hover:shadow-print hover:bg-paper-soft",
        danger:
          "bg-terracotta text-cream border-2 border-ink shadow-print-sm hover:shadow-print hover:brightness-95",
        ghost:
          "text-ink underline-offset-4 hover:underline hover:bg-ink/5 border-2 border-transparent",
        outline:
          "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-cream disabled:hover:bg-transparent disabled:hover:text-ink",
      },
      size: {
        sm: "px-3 py-1.5 text-xs uppercase tracking-wider",
        md: "px-5 py-2.5 text-sm",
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
            className="animate-spin h-5 w-5"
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
