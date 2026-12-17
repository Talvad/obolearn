import { ButtonHTMLAttributes, forwardRef } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants: Record<string, string> = {
  default: "bg-primary text-white hover:bg-primary-hover",
  outline: "border border-border text-foreground hover:bg-surface",
  ghost: "text-muted-soft hover:bg-surface hover:text-foreground",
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
        className={`${variants[variant]} ${sizes[size]} rounded-md flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
        {...props}
      >
        {icon}
      </button>
    );
  },
);
IconButton.displayName = "IconButton";
