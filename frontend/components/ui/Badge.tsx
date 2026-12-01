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
  green:
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800",
  yellow:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800",
  gray: "bg-gray-100 text-gray-800 dark:bg-slate-800 dark:text-slate-300 border-gray-200 dark:border-slate-700",
  blue: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  red: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  indigo:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  purple:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  pink: "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300 border-pink-200 dark:border-pink-800",
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
  lg: "px-3 py-1 text-sm",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { children, color = "gray", size = "md", className = "", icon, ...props },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={`inline-flex items-center gap-1.5 rounded-lg border ${colorClasses[color]} ${sizeClasses[size]} font-medium ${className}`}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>
    );
  },
);
Badge.displayName = "Badge";
