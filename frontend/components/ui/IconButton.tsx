import { ButtonHTMLAttributes, forwardRef } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variants: Record<string, string> = {
  default: "bg-ink text-cream hover:bg-forest",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-cream",
  ghost: "text-ink-soft hover:bg-ink/5 hover:text-ink",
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
        className={`${variants[variant]} ${sizes[size]} rounded-[2px] flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${className}`}
        {...props}
      >
        {icon}
      </button>
    );
  },
);
IconButton.displayName = "IconButton";
