import { ButtonHTMLAttributes, forwardRef } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants: Record<string, string> = {
  default: "bg-primary text-white hover:bg-primary-hover",
  outline: "border border-border text-text-primary hover:bg-bg-tertiary",
  ghost: "text-text-muted hover:bg-bg-tertiary hover:text-text-primary",
};

const sizes: Record<string, string> = {
  sm: "h-8 w-8 p-1.5",
  md: "h-10 w-10 p-2",
  lg: "h-12 w-12 p-2.5",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { icon, variant = "default", size = "md", className = "", ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={`${variants[variant]} ${sizes[size]} rounded-[2px] flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${className}`}
        {...props}
      >
        {icon}
      </button>
    );
  },
);
IconButton.displayName = "IconButton";
