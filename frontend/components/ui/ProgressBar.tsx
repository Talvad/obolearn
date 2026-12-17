import { forwardRef } from "react";

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

const sizeClasses: Record<string, string> = {
  sm: "h-1.5",
  md: "h-2",
  lg: "h-2.5",
};

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ value, className = "", label, size = "md", showValue = false }, ref) => {
    const clamped = Math.min(100, Math.max(0, value));
    const width = `${clamped}%`;

    return (
      <div
        ref={ref}
        className={`w-full ${className}`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? `${clamped}% complete`}
      >
        {label && (
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">{label}</span>
            {showValue && (
              <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                {clamped}%
              </span>
            )}
          </div>
        )}
        <div
          className={`w-full bg-bg-tertiary rounded-none overflow-hidden border border-border ${sizeClasses[size]}`}
        >
          <div
            className={`bg-primary h-full transition-all duration-500 ease-out ${sizeClasses[size]}`}
            style={{ width }}
          />
        </div>
      </div>
    );
  },
);
ProgressBar.displayName = "ProgressBar";
